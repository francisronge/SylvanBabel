import{aY as Ut,aZ as On,a_ as $f,a$ as Gt,q as ye,b0 as Ct,b1 as At,K as G,b2 as jn,b3 as Rs,b4 as nl,b5 as lt,a as nt,b6 as In,M as br,b7 as kn,b8 as tt,b9 as Ia,ba as Ht,bb as Cn,_ as yp,bc as _i,bd as wi,be as Bi,bf as Mr,bg as Un,bh as bn,g as fs,bi as Zt,e as ro,R as dr,H as Bt,W as Lo,f as ss,bj as _n,bk as vt,bl as Oa,bm as za,bn as Dn,bo as ac,bp as lc,bq as $r,br as Fa,bs as Co,bt as _s,bu as hr,bv as mo,bw as dh,U as ts,S as pr,bx as bp,by as Xi,bz as ff,bA as il,bB as Mp,b as oo,bC as Sp,bD as wp,bE as Tp,bF as hh,bG as _p,bH as Fi,C as us,bI as ph,Z as Ep}from"./index-D0q7zw2k.js";import{c as Hi}from"./cancellation-C1NoID6E.js";import{b as Ap,e as mh,L as Rp,S as ao,s as Pp,C as Lp,f as Go,g as ai,R as go,h as gh,i as Cp,j as eu,l as Np,k as Dp,m as Ip,n as Op,o as tu,r as zp,q as Fp}from"./Library-CkTrNob3.js";import"./book-open-BEk51gHs.js";import"./WritingPen-dxejseWJ.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const uf="187",Up=0,nu=1,kp=2,_a=1,Bp=2,eo=3,oi=0,En=1,dn=2,as=0,lo=1,Sr=2,iu=3,su=4,vh=5,ar=100,Hp=101,Gp=102,Vp=103,Wp=104,Xp=200,qp=201,Zp=202,Yp=203,xh=204,yh=205,jp=206,Jp=207,Kp=208,Qp=209,$p=210,em=211,tm=212,nm=213,im=214,cc=0,Ua=1,fc=2,vo=3,uc=4,dc=5,hc=6,pc=7,bh=0,sm=1,rm=2,Gi=0,Mh=1,Sh=2,wh=3,Th=4,_h=5,Eh=6,Ah=7,ru="attached",om="detached",Rh=300,wr=301,xo=302,ml=303,gl=304,Cs=1e3,Si=1001,ka=1002,nn=1003,Ph=1004,to=1005,Wt=1006,Ea=1007,Zn=1008,Tn=1009,Lh=1010,Ch=1011,yo=1012,df=1013,li=1014,Yn=1015,Jn=1016,hf=1017,pf=1018,Tr=1020,Nh=35902,Dh=35899,Ih=1021,sl=1022,Bn=1023,ds=1026,rs=1027,mf=1028,gf=1029,Ns=1030,vf=1031,xf=1033,Aa=33776,Ra=33777,Pa=33778,La=33779,mc=35840,gc=35841,vc=35842,xc=35843,yc=36196,bc=37492,Mc=37496,Sc=37488,wc=37489,Ba=37490,Tc=37491,_c=37808,Ec=37809,Ac=37810,Rc=37811,Pc=37812,Lc=37813,Cc=37814,Nc=37815,Dc=37816,Ic=37817,Oc=37818,zc=37819,Fc=37820,Uc=37821,kc=36492,Bc=36494,Hc=36495,Gc=36283,Vc=36284,Ha=36285,Wc=36286,bo=2300,Mo=2301,vl=2302,ou=2303,au=2400,lu=2401,cu=2402,am=2500,lm=0,Oh=1,Xc=2,cm=3200,qc=0,fm=1,is="",pn="srgb",Vn="srgb-linear",Ga="linear",Dt="srgb",xl=7680,um=519,dm=512,hm=513,pm=514,yf=515,mm=516,gm=517,zh=518,Fh=519,Uh=35044,_r=35048,fu="300 es",ri=2e3,So=2001;function vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ym(){const i=wo("canvas");return i.style.display="block",i}const uu={};function Va(...i){const e="THREE."+i.shift();console.log(e,...i)}function kh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mr(...i){const e=i.join(" ");e in uu||(uu[e]=!0,$e(...i))}function bm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Mm={[cc]:cc,[fc]:hc,[uc]:uc,[vo]:dc,[Ua]:Ua,[hc]:fc,[pc]:pc,[dc]:vo};class Fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let du=1234567;const co=Math.PI/180,Er=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function bf(i,e){return(i%e+e)%e}function Sm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wm(i,e,t){return i!==e?(t-i)/(e-i):0}function fo(i,e,t){return(1-t)*i+t*e}function Tm(i,e,t,n){return fo(i,e,1-Math.exp(-t*n))}function _m(i,e=1){return e-Math.abs(bf(i,e*2)-e)}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pm(i,e){return i+Math.random()*(e-i)}function Lm(i){return i*(.5-Math.random())}function Cm(i){i!==void 0&&(du=i);let e=du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nm(i){return i*co}function Dm(i){return i*Er}function Im(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),f=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*f,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*p,c*h,a*l);break;case"YXY":i.set(c*h,a*f,c*p,a*l);break;case"ZYZ":i.set(c*p,c*h,a*f,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(i,e){if(e.constructor===Float32Array)return i;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sf(i,e){if(e.constructor===Float32Array)return i;const t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Fm={DEG2RAD:co,RAD2DEG:Er,generateUUID:Ai,clamp:bt,euclideanModulo:bf,mapLinear:Sm,inverseLerp:wm,lerp:fo,damp:Tm,pingpong:_m,smoothstep:Em,smootherstep:Am,randInt:Rm,randFloat:Pm,randFloatSpread:Lm,seededRandom:Cm,degToRad:Nm,radToDeg:Dm,isPowerOfTwo:Im,ceilPowerOfTwo:Om,floorPowerOfTwo:Bh,setQuaternionFromProperEuler:zm,normalize:Sf,denormalize:Mf},Yf=class Yf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yf.prototype.isVector2=!0;let ct=Yf;class Tt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],f=n[s+2],d=n[s+3],u=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];if(d!==v||c!==u||l!==h||f!==p){let m=c*u+l*h+f*p+d*v;m<0&&(u=-u,h=-h,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){const y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,c=c*g+u*a,l=l*g+h*a,f=f*g+p*a,d=d*g+v*a}else{c=c*g+u*a,l=l*g+h*a,f=f*g+p*a,d=d*g+v*a;const y=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=y,l*=y,f*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],f=n[s+3],d=r[o],u=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+f*d+c*h-l*u,e[t+1]=c*p+f*u+l*d-a*h,e[t+2]=l*p+f*h+a*u-c*d,e[t+3]=f*p-a*d-c*u-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(s/2),d=a(r/2),u=c(n/2),h=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"YXZ":this._x=u*f*d+l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"ZXY":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d-u*h*p;break;case"ZYX":this._x=u*f*d-l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d+u*h*p;break;case"YZX":this._x=u*f*d+l*h*p,this._y=l*h*d+u*f*p,this._z=l*f*p-u*h*d,this._w=l*f*d-u*h*p;break;case"XZY":this._x=u*f*d-l*h*p,this._y=l*h*d-u*f*p,this._z=l*f*p+u*h*d,this._w=l*f*d+u*h*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=n+a+d;if(u>0){const h=.5/Math.sqrt(u+1);this._w=.25/h,this._x=(f-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(f-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=n*f+o*a+s*l-r*c,this._y=s*f+o*c+r*a-n*l,this._z=r*f+o*l+n*c-s*a,this._w=o*f-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){const l=Math.acos(a),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const jf=class jf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),f=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*f,this.y=n+c*f+a*l-r*d,this.z=s+c*d+r*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jf.prototype.isVector3=!0;let O=jf;const yl=new O,hu=new Tt,Jf=class Jf{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const f=this.elements;return f[0]=e,f[1]=s,f[2]=a,f[3]=t,f[4]=r,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],d=n[7],u=n[2],h=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],S=s[4],b=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*v+a*y+c*w,r[3]=o*m+a*S+c*T,r[6]=o*g+a*b+c*x,r[1]=l*v+f*y+d*w,r[4]=l*m+f*S+d*T,r[7]=l*g+f*b+d*x,r[2]=u*v+h*y+p*w,r[5]=u*m+h*S+p*T,r[8]=u*g+h*b+p*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-n*r*f+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=f*o-a*l,u=a*c-f*r,h=l*r-o*c,p=t*d+n*u+s*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(s*l-f*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(f*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=h*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jf.prototype.isMatrix3=!0;let mt=Jf;const bl=new mt,pu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Um(){const i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===is?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}const St=Um();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class km{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=wo("canvas")),Ws.width=e.width,Ws.height=e.height;const s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bm=0;class wf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let Hm=0;const Sl=new O;class rn extends Fs{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=Si,s=Si,r=Wt,o=Zn,a=Bn,c=Tn,l=rn.DEFAULT_ANISOTROPY,f=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ai(),this.name="",this.source=new wf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Rh;rn.DEFAULT_ANISOTROPY=1;const Kf=class Kf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],h=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,b=(h+1)/2,w=(g+1)/2,T=(f+u)/4,x=(d+v)/4,M=(p+m)/4;return S>b&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-v)/y,this.z=(u-f)/y,this.w=Math.acos((l+h+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kf.prototype.isVector4=!0;let ot=Kf;class Gm extends Fs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wf(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Gm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Hh extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vm extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const tl=class tl{constructor(e,t,n,s,r,o,a,c,l,f,d,u,h,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,f,d,u,h,p,v,m)}set(e,t,n,s,r,o,a,c,l,f,d,u,h,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=f,g[10]=d,g[14]=u,g[3]=h,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Xs.setFromMatrixColumn(e,0).length(),r=1/Xs.setFromMatrixColumn(e,1).length(),o=1/Xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=o*f,h=o*d,p=a*f,v=a*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=h+p*l,t[5]=u-v*l,t[9]=-a*c,t[2]=v-u*l,t[6]=p+h*l,t[10]=o*c}else if(e.order==="YXZ"){const u=c*f,h=c*d,p=l*f,v=l*d;t[0]=u+v*a,t[4]=p*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*f,t[9]=-a,t[2]=h*a-p,t[6]=v+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*f,h=c*d,p=l*f,v=l*d;t[0]=u-v*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*f,t[9]=v-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*f,h=o*d,p=a*f,v=a*d;t[0]=c*f,t[4]=p*l-h,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=h*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,h=o*l,p=a*c,v=a*l;t[0]=c*f,t[4]=v-u*d,t[8]=p*d+h,t[1]=d,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=o*c,h=o*l,p=a*c,v=a*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+v,t[5]=o*f,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*f,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wm,e,Xm)}lookAt(e,t,n){const s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Zi.crossVectors(n,zn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Zi.crossVectors(n,zn)),Zi.normalize(),Vo.crossVectors(zn,Zi),s[0]=Zi.x,s[4]=Vo.x,s[8]=zn.x,s[1]=Zi.y,s[5]=Vo.y,s[9]=zn.y,s[2]=Zi.z,s[6]=Vo.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],d=n[5],u=n[9],h=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],S=n[7],b=n[11],w=n[15],T=s[0],x=s[4],M=s[8],z=s[12],E=s[1],P=s[5],U=s[9],C=s[13],R=s[2],D=s[6],H=s[10],V=s[14],Y=s[3],N=s[7],q=s[11],J=s[15];return r[0]=o*T+a*E+c*R+l*Y,r[4]=o*x+a*P+c*D+l*N,r[8]=o*M+a*U+c*H+l*q,r[12]=o*z+a*C+c*V+l*J,r[1]=f*T+d*E+u*R+h*Y,r[5]=f*x+d*P+u*D+h*N,r[9]=f*M+d*U+u*H+h*q,r[13]=f*z+d*C+u*V+h*J,r[2]=p*T+v*E+m*R+g*Y,r[6]=p*x+v*P+m*D+g*N,r[10]=p*M+v*U+m*H+g*q,r[14]=p*z+v*C+m*V+g*J,r[3]=y*T+S*E+b*R+w*Y,r[7]=y*x+S*P+b*D+w*N,r[11]=y*M+S*U+b*H+w*q,r[15]=y*z+S*C+b*V+w*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],h=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=c*h-l*u,S=a*h-l*d,b=a*u-c*d,w=o*h-l*f,T=o*u-c*f,x=o*d-a*f;return t*(v*y-m*S+g*b)-n*(p*y-m*w+g*T)+s*(p*S-v*w+g*x)-r*(p*b-v*T+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],f=e[10];return t*(o*f-a*l)-n*(r*f-a*c)+s*(r*l-o*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],h=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,S=t*c-s*o,b=t*l-r*o,w=n*c-s*a,T=n*l-r*a,x=s*l-r*c,M=f*v-d*p,z=f*m-u*p,E=f*g-h*p,P=d*m-u*v,U=d*g-h*v,C=u*g-h*m,R=y*C-S*U+b*P+w*E-T*z+x*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/R;return e[0]=(a*C-c*U+l*P)*D,e[1]=(s*U-n*C-r*P)*D,e[2]=(v*x-m*T+g*w)*D,e[3]=(u*T-d*x-h*w)*D,e[4]=(c*E-o*C-l*z)*D,e[5]=(t*C-s*E+r*z)*D,e[6]=(m*b-p*x-g*S)*D,e[7]=(f*x-u*b+h*S)*D,e[8]=(o*U-a*E+l*M)*D,e[9]=(n*E-t*U-r*M)*D,e[10]=(p*T-v*b+g*y)*D,e[11]=(d*b-f*T-h*y)*D,e[12]=(a*z-o*P-c*M)*D,e[13]=(t*P-n*z+s*M)*D,e[14]=(v*S-p*w-m*y)*D,e[15]=(f*w-d*S+u*y)*D,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,f=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,f*a+n,f*c-s*o,0,l*c-s*a,f*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,f=o+o,d=a+a,u=r*l,h=r*f,p=r*d,v=o*f,m=o*d,g=a*d,y=c*l,S=c*f,b=c*d,w=n.x,T=n.y,x=n.z;return s[0]=(1-(v+g))*w,s[1]=(h+b)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(h-b)*T,s[5]=(1-(u+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(p+S)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length();const a=Xs.set(s[4],s[5],s[6]).length(),c=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$n.copy(this);const l=1/o,f=1/a,d=1/c;return $n.elements[0]*=l,$n.elements[1]*=l,$n.elements[2]*=l,$n.elements[4]*=f,$n.elements[5]*=f,$n.elements[6]*=f,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ri,c=!1){const l=this.elements,f=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===So)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ri,c=!1){const l=this.elements,f=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),h=-(n+s)/(n-s);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===ri)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===So)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};tl.prototype.isMatrix4=!0;let Oe=tl;const Xs=new O,$n=new Oe,Wm=new O(0,0,0),Xm=new O(1,1,1),Zi=new O,Vo=new O,zn=new O,gu=new Oe,vu=new Tt;class Rn{constructor(e=0,t=0,n=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,h),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qm=0;const xu=new O,qs=new Tt,Li=new Oe,Wo=new O,Br=new O,Zm=new O,Ym=new Tt,yu=new O(1,0,0),bu=new O(0,1,0),Mu=new O(0,0,1),Su={type:"added"},jm={type:"removed"},Zs={type:"childadded",child:null},wl={type:"childremoved",child:null};class Xt extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xt.DEFAULT_UP.clone();const e=new O,t=new Rn,n=new Tt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new mt}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wo.copy(e):Wo.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Br,Wo,this.up):Li.lookAt(Wo,Br,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Li),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jm),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Ym,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),d=o(e.shapes),u=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Xt.DEFAULT_UP=new O(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hn extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jm={type:"move"};class Tl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),h=.02,p=.005;l.inputState.pinching&&u>h+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=h-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Vh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=bf(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=pn){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pn){const n=Vh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pn){return St.workingToColorSpace(xn.copy(this),e),Math.round(bt(xn.r*255,0,255))*65536+Math.round(bt(xn.g*255,0,255))*256+Math.round(bt(xn.b*255,0,255))}getHexString(e=pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(xn.copy(this),t);const n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=f<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=pn){St.workingToColorSpace(xn.copy(this),e);const t=xn.r,n=xn.g,s=xn.b;return e!==pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Xo);const n=fo(Yi.h,Xo.h,t),s=fo(Yi.s,Xo.s,t),r=fo(Yi.l,Xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ht;ht.NAMES=Vh;class ls extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new O,Ci=new O,El=new O,Ni=new O,Ys=new O,js=new O,wu=new O,Al=new O,Rl=new O,Pl=new O,Ll=new ot,Cl=new ot,Nl=new ot;class ii{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ci.subVectors(n,t),El.subVectors(e,t);const o=ei.dot(ei),a=ei.dot(Ci),c=ei.dot(El),l=Ci.dot(Ci),f=Ci.dot(El),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,h=(l*c-a*f)*u,p=(o*f-a*c)*u;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ll.setScalar(0),Cl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ll,r.x),o.addScaledVector(Cl,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ci.subVectors(e,t),ei.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),ei.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return ii.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ys.subVectors(s,n),js.subVectors(r,n),Al.subVectors(e,n);const c=Ys.dot(Al),l=js.dot(Al);if(c<=0&&l<=0)return t.copy(n);Rl.subVectors(e,s);const f=Ys.dot(Rl),d=js.dot(Rl);if(f>=0&&d<=f)return t.copy(s);const u=c*d-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return o=c/(c-f),t.copy(n).addScaledVector(Ys,o);Pl.subVectors(e,r);const h=Ys.dot(Pl),p=js.dot(Pl);if(p>=0&&h<=p)return t.copy(r);const v=h*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(js,a);const m=f*p-h*d;if(m<=0&&d-f>=0&&h-p>=0)return wu.subVectors(r,s),a=(d-f)/(d-f+(h-p)),t.copy(s).addScaledVector(wu,a);const g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Ys,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class gn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ti):ti.fromBufferAttribute(r,o),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hr),Zo.subVectors(this.max,Hr),Js.subVectors(e.a,Hr),Ks.subVectors(e.b,Hr),Qs.subVectors(e.c,Hr),ji.subVectors(Ks,Js),Ji.subVectors(Qs,Ks),xs.subVectors(Js,Qs);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-xs.z,xs.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,xs.z,0,-xs.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-xs.y,xs.x,0];return!Dl(t,Js,Ks,Qs,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,Js,Ks,Qs,Zo))?!1:(Yo.crossVectors(ji,Ji),t=[Yo.x,Yo.y,Yo.z],Dl(t,Js,Ks,Qs,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new O,new O,new O,new O,new O,new O,new O,new O],ti=new O,qo=new gn,Js=new O,Ks=new O,Qs=new O,ji=new O,Ji=new O,xs=new O,Hr=new O,Zo=new O,Yo=new O,ys=new O;function Dl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ys.fromArray(i,r);const a=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),c=e.dot(ys),l=t.dot(ys),f=n.dot(ys);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const en=new O,jo=new ct;let Km=0;class _t extends Fs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXY(t,jo.x,jo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.array)}}class Wh extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Xh extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class mn extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Qm=new gn,Gr=new O,Il=new O;class Kn{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Il)),this.expandByPoint(Gr.copy(e.center).sub(Il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let $m=0;const Xn=new Oe,Ol=new Xt,$s=new O,Fn=new gn,Vr=new gn,fn=new O;class ln extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?Xh:Wh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Fn.min,Vr.min),Fn.expandByPoint(fn),fn.addVectors(Fn.max,Vr.max),Fn.expandByPoint(fn)):(Fn.expandByPoint(Vr.min),Fn.expandByPoint(Vr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)fn.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(e,l),fn.add($s)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],c=[],l=new Uint8Array(n.count);for(let z=0;z<n.count;z++)a[z]=new O,c[z]=new O;const f=new O,d=new O,u=new O,h=new ct,p=new ct,v=new ct,m=new O,g=new O;function y(z,E,P){l[z]=l[E]=l[P]=1,f.fromBufferAttribute(n,z),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),h.fromBufferAttribute(r,z),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,P),d.sub(f),u.sub(f),p.sub(h),v.sub(h);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(U),a[z].add(m),a[E].add(m),a[P].add(m),c[z].add(g),c[E].add(g),c[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let z=0,E=S.length;z<E;++z){const P=S[z],U=P.start,C=P.count;for(let R=U,D=U+C;R<D;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const b=new O,w=new O,T=new O,x=new O;function M(z){T.fromBufferAttribute(s,z),x.copy(T);const E=a[z];b.copy(E),b.sub(T.multiplyScalar(T.dot(E))).normalize(),w.crossVectors(x,E);const U=w.dot(c[z])<0?-1:1;o.setXYZW(z,b.x,b.y,b.z,U)}for(let z=0,E=n.count;z<E;++z)l[z]&&M(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,h=n.count;u<h;u++)n.setXYZ(u,0,0,0);const s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,f=new O,d=new O;if(e)for(let u=0,h=e.count;u<h;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,h=t.count;u<h;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),f.subVectors(o,r),d.subVectors(s,r),f.cross(d),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){const l=a.array,f=a.itemSize,d=a.normalized,u=new l.constructor(c.length*f);let h=0,p=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*f;for(let g=0;g<f;g++)u[p++]=l[h++]}return new _t(u,f,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ln,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let f=0,d=l.length;f<d;f++){const u=l[f],h=e(u,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){const h=l[d];f.push(h.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const f=s[l];this.setAttribute(l,f.clone(t))}const r=e.morphAttributes;for(const l in r){const f=[],d=r[l];for(let u=0,h=d.length;u<h;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,f=o.length;l<f;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class eg{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Tu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Tu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Sn=new O;class Tf{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new _t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tf(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sf(e,this.data.array)}}const zl=new O,tg=new O,ng=new mt;class zi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=zl.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ng.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ig=0;class Ti extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=lo,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=yh,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=vo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=um,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ht().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ii=new O,Fl=new O,Jo=new O,Ko=new O;class No{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fl.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),Ko.copy(this.origin).sub(Fl);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Jo),a=Ko.dot(this.direction),c=-Ko.dot(Jo),l=Ko.lengthSq(),f=Math.abs(1-o*o);let d,u,h,p;if(f>0)if(d=o*c-a,u=o*a-c,p=r*f,d>=0)if(u>=-p)if(u<=p){const v=1/f;d*=v,u*=v,h=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),h=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),h=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fl).addScaledVector(Jo,u),h}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,o=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,o=(e.min.y-u.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){const o=this.origin,a=this.direction,c=a.x,l=a.y,f=a.z,d=e.x-o.x,u=e.y-o.y,h=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,b=Math.abs(c),w=Math.abs(l),T=Math.abs(f);let x,M,z,E,P,U,C,R,D,H,V,Y;if(b>=w&&b>=T?(z=c,U=d,D=p,Y=g,c>=0?(x=l,M=f,E=u,P=h,C=v,R=m,H=y,V=S):(x=f,M=l,E=h,P=u,C=m,R=v,H=S,V=y)):w>=T?(z=l,U=u,D=v,Y=y,l>=0?(x=f,M=c,E=h,P=d,C=m,R=p,H=S,V=g):(x=c,M=f,E=d,P=h,C=p,R=m,H=g,V=S)):(z=f,U=h,D=m,Y=S,f>=0?(x=c,M=l,E=d,P=u,C=p,R=v,H=g,V=y):(x=l,M=c,E=u,P=d,C=v,R=p,H=y,V=g)),z===0)return null;const N=x/z,q=M/z,J=1/z,he=E-N*U,me=P-q*U,W=C-N*D,j=R-q*D,k=H-N*Y,ne=V-q*Y,Q=k*j-ne*W,ve=he*ne-me*k,Ue=W*me-j*he;if(s){if(Q<0||ve<0||Ue<0)return null}else if((Q<0||ve<0||Ue<0)&&(Q>0||ve>0||Ue>0))return null;const te=Q+ve+Ue;if(te===0)return null;const xe=J*(Q*U+ve*D+Ue*Y);return(te>0?xe<0:xe>0)?null:this.at(xe/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class os extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _u=new Oe,bs=new No,Qo=new Kn,Eu=new O,$o=new O,ea=new O,ta=new O,Ul=new O,na=new O,Au=new O,ia=new O;class Pt extends Xt{constructor(e=new ln,t=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const f=a[c],d=r[c];f!==0&&(Ul.fromBufferAttribute(d,e),o?na.addScaledVector(Ul,f):na.addScaledVector(Ul.sub(t),f))}t.add(na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),bs.copy(e.ray).recast(e.near),!(Qo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Qo,Eu)===null||bs.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),bs.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),S=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=y,w=S;b<w;b+=3){const T=a.getX(b),x=a.getX(b+1),M=a.getX(b+2);s=sa(this,g,e,n,l,f,d,T,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=sa(this,o,e,n,l,f,d,y,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=o[m.materialIndex],y=Math.max(m.start,h.start),S=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let b=y,w=S;b<w;b+=3){const T=b,x=b+1,M=b+2;s=sa(this,g,e,n,l,f,d,T,x,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=p,g=v;m<g;m+=3){const y=m,S=m+1,b=m+2;s=sa(this,o,e,n,l,f,d,y,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function sg(i,e,t,n,s,r,o,a){let c;if(e.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===oi,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ia);return l<t.near||l>t.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,$o),i.getVertexPosition(c,ea),i.getVertexPosition(l,ta);const f=sg(i,e,t,n,$o,ea,ta,Au);if(f){const d=new O;ii.getBarycoord(Au,$o,ea,ta,d),s&&(f.uv=ii.getInterpolatedAttribute(s,a,c,l,d,new ct)),r&&(f.uv1=ii.getInterpolatedAttribute(r,a,c,l,d,new ct)),o&&(f.normal=ii.getInterpolatedAttribute(o,a,c,l,d,new O),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new O,materialIndex:0};ii.getNormal($o,ea,ta,u.normal),f.face=u,f.barycoord=d}return f}const Wr=new ot,Ru=new ot,Pu=new ot,rg=new ot,Lu=new Oe,ra=new O,kl=new Kn,Cu=new Oe,Bl=new No;class og extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(s),e.ray.intersectsSphere(kl)!==!1&&(Cu.copy(s).invert(),Bl.copy(e.ray).applyMatrix4(Cu),!(this.boundingBox!==null&&Bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===om?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Ru.fromBufferAttribute(s.attributes.skinIndex,e),Pu.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Wr.copy(t),t.set(0,0,0,0)):(Wr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Pu.getComponent(r);if(o!==0){const a=Ru.getComponent(r);Lu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(rg.copy(Wr).applyMatrix4(Lu),o)}}return t.isVector4&&(t.w=Wr.w),t.applyMatrix4(this.bindMatrixInverse)}}class qh extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class _f extends rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=nn,f=nn,d,u){super(null,o,a,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nu=new Oe,ag=new Oe;class Ef{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:ag;Nu.multiplyMatrices(a,t[r]),Nu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ef(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new _f(t,e,e,Bn,Yn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&($e("Skeleton: No bone found with UUID:",r),o=new qh),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Ds extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new Oe,Du=new Oe,oa=[],Iu=new gn,lg=new Oe,Xr=new Pt,qr=new Kn;class Do extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Iu.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Iu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),qr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Du.multiplyMatrices(n,er),Xr.matrixWorld=Du,Xr.raycast(e,oa);for(let o=0,a=oa.length;o<a;o++){const c=oa[o];c.instanceId=r,c.object=this,t.push(c)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _f(new Float32Array(s*this.count),s,this.count,mf,Yn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ms=new Kn,cg=new ct(.5,.5),aa=new O;class hs{constructor(e=new zi,t=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],h=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],S=r[13],b=r[14],w=r[15];if(s[0].setComponents(l-o,h-f,g-p,w-y).normalize(),s[1].setComponents(l+o,h+f,g+p,w+y).normalize(),s[2].setComponents(l+a,h+d,g+v,w+S).normalize(),s[3].setComponents(l-a,h-d,g-v,w-S).normalize(),n)s[4].setComponents(c,u,m,b).normalize(),s[5].setComponents(l-c,h-u,g-m,w-b).normalize();else if(s[4].setComponents(l-c,h-u,g-m,w-b).normalize(),t===ri)s[5].setComponents(l+c,h+u,g+m,w+b).normalize();else if(t===So)s[5].setComponents(c,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(e){Ms.center.set(0,0,0);const t=cg.distanceTo(e.center);return Ms.radius=.7071067811865476+t,Ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ou=new Oe;class Af{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Af().copy(this)}}class Zh extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wa=new O,Xa=new O,zu=new Oe,Zr=new No,la=new Kn,Hl=new O,Fu=new O;class Rf extends Xt{constructor(e=new ln,t=new Zh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wa.fromBufferAttribute(t,s-1),Xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new mn(n,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(s),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;zu.copy(s).invert(),Zr.copy(e.ray).applyMatrix4(zu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=l){const g=f.getX(v),y=f.getX(v+1),S=ca(this,e,Zr,c,g,y,v);S&&t.push(S)}if(this.isLineLoop){const v=f.getX(p-1),m=f.getX(h),g=ca(this,e,Zr,c,v,m,p-1);g&&t.push(g)}}else{const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,m=p-1;v<m;v+=l){const g=ca(this,e,Zr,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=ca(this,e,Zr,c,p-1,h,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ca(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Wa.fromBufferAttribute(a,s),Xa.fromBufferAttribute(a,r),t.distanceSqToSegment(Wa,Xa,Hl,Fu)>n)return;Hl.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Hl);if(!(l<e.near||l>e.far))return{distance:l,point:Fu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Uu=new O,ku=new O;class fg extends Rf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uu.fromBufferAttribute(t,s),ku.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(ku);e.setAttribute("lineDistance",new mn(n,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ug extends Rf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Yh extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bu=new Oe,Zc=new No,fa=new Kn,ua=new O;class jh extends Xt{constructor(e=new ln,t=new Yh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;Bu.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(Bu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let p=u,v=h;p<v;p++){const m=l.getX(p);ua.fromBufferAttribute(d,m),Hu(ua,m,c,s,e,t,this)}}else{const u=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=u,v=h;p<v;p++)ua.fromBufferAttribute(d,p),Hu(ua,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Hu(i,e,t,n,s,r,o){const a=Zc.distanceSqToPoint(i);if(a<t){const c=new O;Zc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Jh extends rn{constructor(e=[],t=wr,n,s,r,o,a,c,l,f){super(e,t,n,s,r,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dg extends rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends rn{constructor(e,t,n=li,s,r,o,a=nn,c=nn,l,f=ds,d=1){if(f!==ds&&f!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Kh extends ps{constructor(e,t=li,n=wr,s,r,o=nn,a=nn,c,l=ds){const f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qh extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Io extends ln{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],f=[],d=[];let u=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mn(l,3)),this.setAttribute("normal",new mn(f,3)),this.setAttribute("uv",new mn(d,2));function p(v,m,g,y,S,b,w,T,x,M,z){const E=b/x,P=w/M,U=b/2,C=w/2,R=T/2,D=x+1,H=M+1;let V=0,Y=0;const N=new O;for(let q=0;q<H;q++){const J=q*P-C;for(let he=0;he<D;he++){const me=he*E-U;N[v]=me*y,N[m]=J*S,N[g]=R,l.push(N.x,N.y,N.z),N[v]=0,N[m]=0,N[g]=T>0?1:-1,f.push(N.x,N.y,N.z),d.push(he/x),d.push(1-q/M),V+=1}}for(let q=0;q<M;q++)for(let J=0;J<x;J++){const he=u+J+D*q,me=u+J+D*(q+1),W=u+(J+1)+D*(q+1),j=u+(J+1)+D*q;c.push(he,me,j),c.push(me,W,j),Y+=6}a.addGroup(h,Y,z),h+=Y,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Pf extends ln{constructor(e=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=bt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],f=1/t,d=new O,u=new ct,h=new O,p=new O,v=new O;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(p)}for(let y=0;y<=t;y++){const S=n+y*f*s,b=Math.sin(S),w=Math.cos(S);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*b,d.y=e[T].y,d.z=e[T].x*w,o.push(d.x,d.y,d.z),u.x=y/t,u.y=T/(e.length-1),a.push(u.x,u.y);const x=c[3*T+0]*b,M=c[3*T+1],z=c[3*T+0]*w;l.push(x,M,z)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const b=S+y*e.length,w=b,T=b+e.length,x=b+e.length+1,M=b+1;r.push(w,T,M),r.push(x,M,T)}this.setIndex(r),this.setAttribute("position",new mn(o,3)),this.setAttribute("uv",new mn(a,2)),this.setAttribute("normal",new mn(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pf(e.points,e.segments,e.phiStart,e.phiLength)}}class Ei extends ln{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,f=c+1,d=e/a,u=t/c,h=[],p=[],v=[],m=[];for(let g=0;g<f;g++){const y=g*u-o;for(let S=0;S<l;S++){const b=S*d-r;p.push(b,-y,0),v.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){const S=y+l*g,b=y+l*(g+1),w=y+1+l*(g+1),T=y+1+l*g;h.push(S,b,T),h.push(b,w,T)}this.setIndex(h),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Lf extends ln{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const f=[],d=new O,u=new O,h=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],S=g/n,b=o+S*a,w=e*Math.cos(b),T=Math.sqrt(e*e-w*w);let x=0;g===0&&o===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){const z=M/t,E=s+z*r;d.x=-T*Math.cos(E),d.y=w,d.z=T*Math.sin(E),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(z+x,1-S),y.push(l++)}f.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const S=f[g][y+1],b=f[g][y],w=f[g+1][y],T=f[g+1][y+1];(g!==0||o>0)&&h.push(S,b,T),(g!==n-1||c<Math.PI)&&h.push(b,w,T)}this.setIndex(h),this.setAttribute("position",new mn(p,3)),this.setAttribute("normal",new mn(v,3)),this.setAttribute("uv",new mn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Gu(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){const e={};for(let t=0;t<i.length;t++){const n=Ar(i[t]);for(const s in n)e[s]=n[s]}return e}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const pg={clone:Ar,merge:wn};var mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zt extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vg extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Cf extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ci extends Cf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class e0 extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xg extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function yg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function bg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Lr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Mg extends Lr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:r=e,a=2*t-n;break;case cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:o=e,c=2*n-t;break;case cu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,h=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-h)*m+(1.5+h)*v+.5*p,b=h*m-h*v;for(let w=0;w!==a;++w)r[w]=g*o[f+w]+y*o[l+w]+S*o[c+w]+b*o[d+w];return r}}class Sg extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(n-t)/(s-t),d=1-f;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*f;return r}}class wg extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Tg extends Lr{interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this.inTangents,d=this.outTangents;if(!f||!d){const p=(n-t)/(s-t),v=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*p;return r}const u=a*2,h=e-1;for(let p=0;p!==a;++p){const v=o[l+p],m=o[c+p],g=h*u+p*2,y=d[g],S=d[g+1],b=e*u+p*2,w=f[b],T=f[b+1],x=Eg(n,t,y,w,s);r[p]=t0(x,v,S,T,m)}return r}}function t0(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _g(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Eg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){const a=t0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;const c=_g(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}class fi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),no(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Tg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bo:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case ou:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bo;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return ou}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;no(this.settings)&&(Wu(this.settings.inTangents,e),Wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;no(this.settings)&&(Xu(this.settings.inTangents,e),Xu(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){dt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xm(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(s)c=!0;else{const d=a*n,u=d-n,h=d+n;for(let p=0;p!==n;++p){const v=t[d+p];if(v!==t[u+p]||v!==t[h+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const d=a*n,u=o*n;for(let h=0;h!==n;++h)t[u+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Xu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Mo;class Cr extends fi{constructor(e,t,n){super(e,t,n)}}Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=bo;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;class n0 extends fi{constructor(e,t,n,s){super(e,t,n,s)}}n0.prototype.ValueTypeName="color";class To extends fi{constructor(e,t,n,s){super(e,t,n,s)}}To.prototype.ValueTypeName="number";class Ag extends Lr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let f=l+a;l!==f;l+=4)Tt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class _o extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ag(this.times,this.values,this.getValueSize(),e)}}_o.prototype.ValueTypeName="quaternion";_o.prototype.InterpolantFactoryMethodSmooth=void 0;class Nr extends fi{constructor(e,t,n){super(e,t,n)}}Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=bo;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class qa extends fi{constructor(e,t,n,s){super(e,t,n,s)}}qa.prototype.ValueTypeName="vector";class Rg{constructor(e="",t=-1,n=[],s=am){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lg(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const f=yg(c);c=Vu(c,1,f),l=Vu(l,1,f),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new To(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],f=l.name.match(r);if(f&&f.length>1){const d=f[1];let u=s[d];u||(s[d]=u=[]),u.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Pg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return To;case"vector":case"vector2":case"vector3":case"vector4":return qa;case"color":return n0;case"quaternion":return _o;case"bool":case"boolean":return Cr;case"string":return Nr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Pg(i.type);if(i.times===void 0){const n=[],s=[];bg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),no(i.settings)&&(t.settings={inTangents:ns(i.settings.inTangents,Float32Array),outTangents:ns(i.settings.outTangents,Float32Array)}),t}const Ui={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(qu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!qu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qu(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Cg{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){const d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){const h=l[d],p=l[d+1];if(h.global&&(h.lastIndex=0),h.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ng=new Cg;class Dr{constructor(e){this.manager=e!==void 0?e:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Dr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Oi={};class Dg extends Error{constructor(e,t){super(e),this.response=t}}class i0 extends Dr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ui.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=Oi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=u?parseInt(u):0,p=h!==0;let v=0;const m=new ReadableStream({start(g){y();function y(){d.read().then(({done:S,value:b})=>{if(S)g.close();else{v+=b.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:h});for(let T=0,x=f.length;T<x;T++){const M=f[T];M.onProgress&&M.onProgress(w)}g.enqueue(b),y()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Dg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,h=new TextDecoder(u);return l.arrayBuffer().then(p=>h.decode(p))}}}).then(l=>{Ui.add(`file:${e}`,l);const f=Oi[e];delete Oi[e];for(let d=0,u=f.length;d<u;d++){const h=f[d];h.onLoad&&h.onLoad(l)}}).catch(l=>{const f=Oi[e];if(f===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let d=0,u=f.length;d<u;d++){const h=f[d];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const tr=new WeakMap;class Ig extends Dr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=tr.get(o);d===void 0&&(d=[],tr.set(o,d)),d.push({onLoad:t,onError:s})}return o}const a=wo("img");function c(){f(),t&&t(this);const d=tr.get(this)||[];for(let u=0;u<d.length;u++){const h=d[u];h.onLoad&&h.onLoad(this)}tr.delete(this),r.manager.itemEnd(e)}function l(d){f(),s&&s(d),Ui.remove(`image:${e}`);const u=tr.get(this)||[];for(let h=0;h<u.length;h++){const p=u[h];p.onError&&p.onError(d)}tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class s0 extends Dr{constructor(e){super(e)}load(e,t,n,s){const r=new rn,o=new Ig(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Nf extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Gl=new Oe,Zu=new O,Yu=new O;class Df{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===So||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Gl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const da=new O,ha=new Tt,hi=new O;class r0 extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(da,ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,ha,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(da,ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,ha,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new O,ju=new ct,Ju=new ct;class Qt extends r0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,ju,Ju),t.subVectors(Ju,ju)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Og extends Df{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Er*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class zg extends Nf{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Og}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Fg extends Df{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}}class Ug extends Nf{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ol extends r0{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kg extends Df{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bg extends Nf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new kg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class uo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Vl=new WeakMap;class Hg extends Dr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ui.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Vl.has(o)===!0?(s&&s(Vl.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ui.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Vl.set(c,l),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const nr=-90,ir=1;class Yc extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(nr,ir,e,t);s.layers=this.layers,this.add(s);const r=new Qt(nr,ir,e,t);r.layers=this.layers,this.add(r);const o=new Qt(nr,ir,e,t);o.layers=this.layers,this.add(o);const a=new Qt(nr,ir,e,t);a.layers=this.layers,this.add(a);const c=new Qt(nr,ir,e,t);c.layers=this.layers,this.add(c);const l=new Qt(nr,ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Gg extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const If="\\[\\]\\.:\\/",Vg=new RegExp("["+If+"]","g"),Of="[^"+If+"]",Wg="[^"+If.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",Of),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Of),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Of),jg=new RegExp("^"+Xg+qg+Zg+Yg+"$"),Jg=["material","materials","bones","map"];class Kg{constructor(e,t,n){const s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){const t=jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=Kg;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Ku(i,e,t,n){const s=Qg(n);switch(t){case Ih:return i*e;case mf:return i*e/s.components*s.byteLength;case gf:return i*e/s.components*s.byteLength;case Ns:return i*e*2/s.components*s.byteLength;case vf:return i*e*2/s.components*s.byteLength;case sl:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case xf:return i*e*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case mc:case vc:return Math.max(i,8)*Math.max(e,8)/2;case yc:case bc:case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mc:case Ba:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kc:case Bc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ha:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qg(i){switch(i){case Tn:case Lh:return{byteLength:1,components:1};case yo:case Ch:case Jn:return{byteLength:2,components:1};case hf:case pf:return{byteLength:2,components:4};case li:case df:case Yn:return{byteLength:4,components:1};case Nh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uf}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function o0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $g(i){const e=new WeakMap;function t(a,c){const l=a.array,f=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const f=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,f);else{d.sort((h,p)=>h.start-p.start);let u=0;for(let h=1;h<d.length;h++){const p=d[u],v=d[h];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let h=0,p=d.length;h<p;h++){const v=d[h];i.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var e1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t1=`#ifdef USE_ALPHAHASH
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
#endif`,n1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o1=`#ifdef USE_AOMAP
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
#endif`,a1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,c1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h1=`#ifdef USE_IRIDESCENCE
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
#endif`,p1=`#ifdef USE_BUMPMAP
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
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w1=`#define PI 3.141592653589793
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
} // validated`,T1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P1="gl_FragColor = linearToOutputTexel( gl_FragColor );",L1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B1=`#ifdef USE_GRADIENTMAP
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
}`,H1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J1=`PhysicalMaterial material;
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
#endif`,K1=`uniform sampler2D dfgLUT;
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
}`,Q1=`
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cv=`#if defined( USE_POINTS_UV )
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
#endif`,fv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hv=`#if defined( USE_MORPHCOLORS )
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
#endif`,pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mv=`#ifdef USE_MORPHTARGETS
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
#endif`,gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_v=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Av=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uv=`float getShadowMask() {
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
}`,kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Yv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ex=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,hx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,vx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,yx=`#define NORMAL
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
}`,bx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,wx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,Ex=`#define TOON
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
}`,Ax=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,Cx=`uniform float rotation;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:e1,alphahash_pars_fragment:t1,alphamap_fragment:n1,alphamap_pars_fragment:i1,alphatest_fragment:s1,alphatest_pars_fragment:r1,aomap_fragment:o1,aomap_pars_fragment:a1,batching_pars_vertex:l1,batching_vertex:c1,begin_vertex:f1,beginnormal_vertex:u1,bsdfs:d1,iridescence_fragment:h1,bumpmap_pars_fragment:p1,clipping_planes_fragment:m1,clipping_planes_pars_fragment:g1,clipping_planes_pars_vertex:v1,clipping_planes_vertex:x1,color_fragment:y1,color_pars_fragment:b1,color_pars_vertex:M1,color_vertex:S1,common:w1,defaultnormal_vertex:T1,displacementmap_pars_vertex:_1,displacementmap_vertex:E1,emissivemap_fragment:A1,emissivemap_pars_fragment:R1,colorspace_fragment:P1,colorspace_pars_fragment:L1,envmap_fragment:C1,envmap_common_pars_fragment:N1,envmap_pars_fragment:D1,envmap_pars_vertex:I1,envmap_physical_pars_fragment:X1,envmap_vertex:O1,fog_vertex:z1,fog_pars_vertex:F1,fog_fragment:U1,fog_pars_fragment:k1,gradientmap_pars_fragment:B1,lightmap_pars_fragment:H1,lights_lambert_fragment:G1,lights_lambert_pars_fragment:V1,lights_pars_begin:W1,lights_toon_fragment:q1,lights_toon_pars_fragment:Z1,lights_phong_fragment:Y1,lights_phong_pars_fragment:j1,lights_physical_fragment:J1,lights_physical_pars_fragment:K1,lights_fragment_begin:Q1,lights_fragment_maps:$1,lights_fragment_end:ev,lightprobes_pars_fragment:tv,logdepthbuf_fragment:nv,logdepthbuf_pars_fragment:iv,logdepthbuf_pars_vertex:sv,logdepthbuf_vertex:rv,map_fragment:ov,map_pars_fragment:av,map_particle_fragment:lv,map_particle_pars_fragment:cv,metalnessmap_fragment:fv,metalnessmap_pars_fragment:uv,morphinstance_vertex:dv,morphcolor_vertex:hv,morphnormal_vertex:pv,morphtarget_pars_vertex:mv,morphtarget_vertex:gv,normal_fragment_begin:vv,normal_fragment_maps:xv,normal_pars_fragment:yv,normal_pars_vertex:bv,normal_vertex:Mv,normalmap_pars_fragment:Sv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:_v,iridescence_pars_fragment:Ev,opaque_fragment:Av,packing:Rv,premultiplied_alpha_fragment:Pv,project_vertex:Lv,dithering_fragment:Cv,dithering_pars_fragment:Nv,roughnessmap_fragment:Dv,roughnessmap_pars_fragment:Iv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:zv,shadowmap_vertex:Fv,shadowmask_pars_fragment:Uv,skinbase_vertex:kv,skinning_pars_vertex:Bv,skinning_vertex:Hv,skinnormal_vertex:Gv,specularmap_fragment:Vv,specularmap_pars_fragment:Wv,tonemapping_fragment:Xv,tonemapping_pars_fragment:qv,transmission_fragment:Zv,transmission_pars_fragment:Yv,uv_pars_fragment:jv,uv_pars_vertex:Jv,uv_vertex:Kv,worldpos_vertex:Qv,background_vert:$v,background_frag:ex,backgroundCube_vert:tx,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:fx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:hx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:vx,meshmatcap_frag:xx,meshnormal_vert:yx,meshnormal_frag:bx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:wx,meshphysical_frag:Tx,meshtoon_vert:_x,meshtoon_frag:Ex,points_vert:Ax,points_frag:Rx,shadow_vert:Px,shadow_frag:Lx,sprite_vert:Cx,sprite_frag:Nx},ze={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},yi={basic:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:wn([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:wn([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:wn([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:wn([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:wn([ze.lights,ze.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:wn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const pa={r:0,b:0,g:0},Dx=new Oe,a0=new mt;a0.set(-1,0,0,0,1,0,0,0,1);function Ix(i,e,t,n,s,r){const o=new ht(0);let a=s===!0?0:1,c,l,f=null,d=0,u=null;function h(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const b=y.backgroundBlurriness>0;S=e.get(S,b)}return S}function p(y){let S=!1;const b=h(y);b===null?m(o,a):b&&b.isColor&&(m(b,1),S=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,S){const b=h(S);b&&b.isCubeTexture?(l===void 0&&(l=new Pt(new Io(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Ar(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(a0),l.material.toneMapped=St.getTransfer(b.colorSpace)!==Dt,(f!==b||d!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Pt(new Ei(2,2),new zt({name:"BackgroundMaterial",uniforms:Ar(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=St.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(pa,$h(i)),t.buffers.color.setClear(pa.r,pa.g,pa.b,S,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:v,dispose:g}}function Ox(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(P,U,C,R,D){let H=!1;const V=d(P,R,C,U);r!==V&&(r=V,l(r.object)),H=h(P,R,C,D),H&&p(P,R,C,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(P,U,C,R),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function f(P){return i.deleteVertexArray(P)}function d(P,U,C,R){const D=R.wireframe===!0;let H=n[U.id];H===void 0&&(H={},n[U.id]=H);const V=P.isInstancedMesh===!0?P.id:0;let Y=H[V];Y===void 0&&(Y={},H[V]=Y);let N=Y[C.id];N===void 0&&(N={},Y[C.id]=N);let q=N[D];return q===void 0&&(q=u(c()),N[D]=q),q}function u(P){const U=[],C=[],R=[];for(let D=0;D<t;D++)U[D]=0,C[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:C,attributeDivisors:R,object:P,attributes:{},index:null}}function h(P,U,C,R){const D=r.attributes,H=U.attributes;let V=0;const Y=C.getAttributes();for(const N in Y)if(Y[N].location>=0){const J=D[N];let he=H[N];if(he===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function p(P,U,C,R){const D={},H=U.attributes;let V=0;const Y=C.getAttributes();for(const N in Y)if(Y[N].location>=0){let J=H[N];J===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));const he={};he.attribute=J,J&&J.data&&(he.data=J.data),D[N]=he,V++}r.attributes=D,r.attributesNum=V,r.index=R}function v(){const P=r.newAttributes;for(let U=0,C=P.length;U<C;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){const C=r.newAttributes,R=r.enabledAttributes,D=r.attributeDivisors;C[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),D[P]!==U&&(i.vertexAttribDivisor(P,U),D[P]=U)}function y(){const P=r.newAttributes,U=r.enabledAttributes;for(let C=0,R=U.length;C<R;C++)U[C]!==P[C]&&(i.disableVertexAttribArray(C),U[C]=0)}function S(P,U,C,R,D,H,V){V===!0?i.vertexAttribIPointer(P,U,C,D,H):i.vertexAttribPointer(P,U,C,R,D,H)}function b(P,U,C,R){v();const D=R.attributes,H=C.getAttributes(),V=U.defaultAttributeValues;for(const Y in H){const N=H[Y];if(N.location>=0){let q=D[Y];if(q===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){const J=q.normalized,he=q.itemSize,me=e.get(q);if(me===void 0)continue;const W=me.buffer,j=me.type,k=me.bytesPerElement,ne=j===i.INT||j===i.UNSIGNED_INT||q.gpuType===df;if(q.isInterleavedBufferAttribute){const Q=q.data,ve=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,Ue=q.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)g(N.location+te,Q.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let te=0;te<N.locationSize;te++)m(N.location+te);i.bindBuffer(i.ARRAY_BUFFER,W);for(let te=0;te<N.locationSize;te++)S(N.location+te,he/N.locationSize,j,J,ve*k,(Ue+he/N.locationSize*te)*k,ne)}else{if(q.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)g(N.location+Q,q.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Q=0;Q<N.locationSize;Q++)S(N.location+Q,he/N.locationSize,j,J,he*k,he/N.locationSize*Q*k,ne)}}else if(V!==void 0){const J=V[Y];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}y()}function w(){z();for(const P in n){const U=n[P];for(const C in U){const R=U[C];for(const D in R){const H=R[D];for(const V in H)f(H[V].object),delete H[V];delete R[D]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;const U=n[P.id];for(const C in U){const R=U[C];for(const D in R){const H=R[D];for(const V in H)f(H[V].object),delete H[V];delete R[D]}}delete n[P.id]}function x(P){for(const U in n){const C=n[U];for(const R in C){const D=C[R];if(D[P.id]===void 0)continue;const H=D[P.id];for(const V in H)f(H[V].object),delete H[V];delete D[P.id]}}}function M(P){for(const U in n){const C=n[U],R=P.isInstancedMesh===!0?P.id:0,D=C[R];if(D!==void 0){for(const H in D){const V=D[H];for(const Y in V)f(V[Y].object),delete V[Y];delete D[H]}delete C[R],Object.keys(C).length===0&&delete n[U]}}}function z(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function zx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,f){f!==0&&(i.drawArraysInstanced(n,c,l,f),t.update(l,n,f))}function a(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,f);let u=0;for(let h=0;h<f;h++)u+=l[h];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const M=x===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Tn&&x!==Yn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const f=c(l);f!==l&&($e("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:T}}function Ux(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new zi,a=new mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const h=d.length!==0||u||n!==0||s;return s=u,n=d.length,h},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,h){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?f(null):l();else{const y=r?0:n,S=y*4;let b=g.clippingState||null;c.value=b,b=f(p,u,S,h);for(let w=0;w!==S;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(d,u,h,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=h+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=h;S!==v;++S,b+=4)o.copy(d[S]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class zf extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Io(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:as});r.uniforms.tEquirect.value=t;const o=new Pt(s,r),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Wt),new Yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Qu=256,kx=3,Bx=20,l0=256,c0=16,Hx=3,Gx=new O,Vx=new ht;class Za{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yc(1,10,null),this._boxMesh=new Pt(new Io(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=Gx}=r,c=this._renderer;this._setSize(o);const l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,h=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Vx));const m=new Yc(n,s,f);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=h,c.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qu,Bh(e))}_fromTexture(e,t){e.mapping===wr||e.mapping===xo?this._setSize(e.image.length===0?Qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=$u(e,!1,!1),n=Math.log2(e)-kx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$u(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===wr||e.mapping===xo?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wx(),this._integrationMaterial=Xx());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/c0);for(let o=0;o<=n;o++){const a=Za.lodToRoughness(o,n);if(o>n-Hx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const c=a>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=qx());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function $u(i,e,t){return new zf(i,{minFilter:Zn,generateMipmaps:e,type:Jn,colorSpace:Vn,depthBuffer:t})}function Oo(i,e,t){return new zt({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:En,blending:as,depthTest:!1,depthWrite:!1})}function Wx(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function Xx(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:c0}},`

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
	`)}function qx(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bx}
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
	`)}function ed(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Zx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,h=!1){return u==null?null:h?o(u):r(u)}function r(u){if(u&&u.isTexture){const h=u.mapping;if(h===ml||h===gl)if(e.has(u)){const p=e.get(u).texture;return a(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new zf(p.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const h=u.mapping,p=h===ml||h===gl,v=h===wr||h===xo;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Za(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const y=u.image;return p&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Za(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function a(u,h){return h===ml?u.mapping=wr:h===gl&&(u.mapping=xo),u}function c(u){let h=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&h++;return h===p}function l(u){const h=u.target;h.removeEventListener("dispose",l);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(u){const h=u.target;h.removeEventListener("dispose",f);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Yx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,e,t,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function f(p){const v=p.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Xh:Wh,b=new S(Math.ceil(y/3)*6,1),w=b.array;if(v!==null){const x=v.array;g=v.version;for(let M=0,z=0;M<y;M+=3){const E=x[M+0],P=x[M+1],U=x[M+2];w[z++]=E,w[z++]=P,w[z++]=P,w[z++]=U,w[z++]=U,w[z++]=E}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){const z=x+0,E=x+1,P=x+2;w[M++]=z,w[M++]=E,w[M++]=E,w[M++]=P,w[M++]=P,w[M++]=z}}b.version=g;const T=r.get(p);T&&e.remove(T),r.set(p,b)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(const p in s){const v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:f,getWireframeAttribute:u,dispose:h}}function Jx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function l(d,u,h){h!==0&&(i.drawElementsInstanced(n,u,r,d*o,h),t.update(u,n,h))}function f(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,h);let v=0;for(let m=0;m<h;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function Kx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Qx(i,e,t){const n=new WeakMap,s=new ot;function r(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let z=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",z)};u!==void 0&&u.texture.dispose();const h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;h===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*w*4*d),x=new Hh(T,b,w,d);x.type=Yn,x.needsUpdate=!0;const M=S*4;for(let E=0;E<d;E++){const P=m[E],U=g[E],C=y[E],R=b*w*4*E;for(let D=0;D<P.count;D++){const H=D*M;h===!0&&(s.fromBufferAttribute(P,D),T[R+H+0]=s.x,T[R+H+1]=s.y,T[R+H+2]=s.z,T[R+H+3]=0),p===!0&&(s.fromBufferAttribute(U,D),T[R+H+4]=s.x,T[R+H+5]=s.y,T[R+H+6]=s.z,T[R+H+7]=0),v===!0&&(s.fromBufferAttribute(C,D),T[R+H+8]=s.x,T[R+H+9]=s.y,T[R+H+10]=s.z,T[R+H+11]=C.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ct(b,w)},n.set(a,u),a.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];const p=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function $x(i,e,t,n,s){let r=new WeakMap;function o(l){const f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==f&&(h.update(),r.set(h,f))}return u}function a(){r=new WeakMap}function c(l){const f=l.target;f.removeEventListener("dispose",c),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:o,dispose:a}}const e2={[Mh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[wh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[_h]:"CUSTOM_TONE_MAPPING"};function t2(i,e,t,n,s,r){const o=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,c=null,l=null;const f=new ln;f.setAttribute("position",new mn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new mn([0,2,0,0,2,0],2));const d=new vg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(f,d),h=new ol(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,y=null,S=[],b=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),c!==null&&c.setSize(w,T);for(let x=0;x<S.length;x++){const M=S[x];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){S=w,b=S.length>0&&S[0].isRenderPass===!0;const T=o.width,x=o.height;S.length>0&&a===null&&(a=new sn(T,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(T,x,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));const M=s===!0&&S.some(z=>z.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new ps(T,x),r===!0&&(l.format=rs,l.type=Tr)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let z=0;z<S.length;z++){const E=S[z];E.setSize&&E.setSize(T,x),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,T){if(m||w.toneMapping===Gi&&S.length===0)return!1;if(y=T,T!==null){const x=T.width,M=T.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=Gi,!0},this.hasRenderPass=function(){return b},this.end=function(w,T){w.toneMapping=g,m=!0;let x=o,M=a;for(let z=0;z<S.length;z++){const E=S[z];E.enabled!==!1&&(E.render(w,M,x,T),E.needsSwap!==!1&&(x=M,M=M===a?c:a))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,d.defines={},St.getTransfer(p)===Dt&&(d.defines.SRGB_TRANSFER="");const z=e2[v];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(u,h),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}const f0=new rn,u0=new ps(1,1),d0=new Kh(1),h0=new Hh,p0=new Vm,m0=new Jh,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function Ir(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function al(i,e){let t=id[e];t===void 0&&(t=new Int32Array(e),id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function s2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function r2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function o2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;od.set(n),i.uniformMatrix2fv(this.addr,!1,od),an(t,n)}}function a2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),an(t,n)}}function l2(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),an(t,n)}}function c2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function f2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function u2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function d2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function h2(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function m2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function g2(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function ll(i){return i.version===0&&(i.compareFunction=Fh,i.needsUpdate=!0),i}function v2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ll(u0):r=f0,t.setTexture2D(e||r,s)}function x2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||p0,s)}function y2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ll(d0):r=m0,t.setTextureCube(e||r,s)}function b2(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||h0,s)}function M2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return f2;case 35668:case 35672:return u2;case 35669:case 35673:return d2;case 5125:return h2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return b2}}function S2(i,e){i.uniform1fv(this.addr,e)}function w2(i,e){const t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function T2(i,e){const t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function _2(i,e){const t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function E2(i,e){const t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A2(i,e){const t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R2(i,e){const t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function P2(i,e){i.uniform1iv(this.addr,e)}function L2(i,e){i.uniform2iv(this.addr,e)}function C2(i,e){i.uniform3iv(this.addr,e)}function N2(i,e){i.uniform4iv(this.addr,e)}function D2(i,e){i.uniform1uiv(this.addr,e)}function I2(i,e){i.uniform2uiv(this.addr,e)}function O2(i,e){i.uniform3uiv(this.addr,e)}function z2(i,e){i.uniform4uiv(this.addr,e)}function F2(i,e,t){const n=this.cache,s=e.length,r=al(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ll(u0):o=f0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function U2(i,e,t){const n=this.cache,s=e.length,r=al(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||p0,r[o])}function k2(i,e,t){const n=this.cache,s=e.length,r=al(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ll(d0):o=m0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function B2(i,e,t){const n=this.cache,s=e.length,r=al(t,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||h0,r[o])}function H2(i){switch(i){case 5126:return S2;case 35664:return w2;case 35665:return T2;case 35666:return _2;case 35674:return E2;case 35675:return A2;case 35676:return R2;case 5124:case 35670:return P2;case 35667:case 35671:return L2;case 35668:case 35672:return C2;case 35669:case 35673:return N2;case 5125:return D2;case 36294:return I2;case 36295:return O2;case 36296:return z2;case 35678:case 36198:case 36298:case 36306:case 35682:return F2;case 35679:case 36299:case 36307:return U2;case 35680:case 36300:case 36308:case 36293:return k2;case 36289:case 36303:case 36311:case 36292:return B2}}class G2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M2(t.type)}}class V2{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H2(t.type)}}class W2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function ad(i,e){i.seq.push(e),i.map[e.id]=e}function X2(i,e,t){const n=i.name,s=n.length;for(Wl.lastIndex=0;;){const r=Wl.exec(n),o=Wl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ad(t,l===void 0?new G2(a,i,e):new V2(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new W2(a),ad(t,d)),t=d}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);X2(a,c,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function ld(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const q2=37297;let Z2=0;function Y2(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const cd=new mt;function j2(i){St._getMatrix(cd,St.workingColorSpace,i);const e=`mat3( ${cd.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Y2(i.getShaderSource(e),a)}else return r}function J2(i,e){const t=j2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const K2={[Mh]:"Linear",[Sh]:"Reinhard",[wh]:"Cineon",[Th]:"ACESFilmic",[Eh]:"AgX",[Ah]:"Neutral",[_h]:"Custom"};function Q2(i,e){const t=K2[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ma=new O;function $2(){St.getLuminanceCoefficients(ma);const i=ma.x.toFixed(4),e=ma.y.toFixed(4),t=ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function t3(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function n3(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function io(i){return i!==""}function ud(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i3=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(i){return i.replace(i3,s3)}function s3(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jc(t)}const r3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hd(i){return i.replace(r3,o3)}function o3(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const a3={[_a]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function l3(i){return a3[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const c3={[xo]:"ENVMAP_MODE_REFRACTION"};function f3(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":c3[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const u3={[bh]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function d3(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":u3[i.combine]||"ENVMAP_BLENDING_NONE"}function h3(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=l3(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=f3(t),d=d3(t),u=e3(t),h=t3(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(io).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(io).join(`
`),m.length>0&&(m+=`
`)):(v=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Q2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,J2("linearToOutputTexel",t.outputColorSpace),$2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),o=jc(o),o=ud(o,t),o=dd(o,t),a=jc(a),a=ud(a,t),a=dd(a,t),o=hd(o),a=hd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+o,S=g+m+a,b=ld(s,s.VERTEX_SHADER,y),w=ld(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(E){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(w)||"",R=P.trim(),D=U.trim(),H=C.trim();let V=!0,Y=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{const N=fd(s,b,"vertex"),q=fd(s,w,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+N+`
`+q)}else R!==""?$e("WebGLProgram: Program Info Log:",R):(D===""||H==="")&&(Y=!1);Y&&(E.diagnostics={runnable:V,programLog:R,vertexShader:{log:D,prefix:v},fragmentShader:{log:H,prefix:m}})}s.deleteShader(b),s.deleteShader(w),x=new Ca(s,p),M=n3(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(p,q2)),z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}let p3=0;class m3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new g3(e),t.set(e,n)),n}}class g3{constructor(e){this.id=p3++,this.code=e,this.usedTimes=0}}function v3(i){return i===Ns||i===Ba||i===Ha}function x3(i,e,t,n,s,r){const o=new Gh,a=new m3,c=new Set,l=[],f=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,M,z,E,P,U){const C=E.fog,R=P.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=e.get(x.envMap||D,H),Y=u[x.type];let N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));const q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,J=q!==void 0?q.length:0;let he=0;R.morphAttributes.position!==void 0&&(he=1),R.morphAttributes.normal!==void 0&&(he=2),R.morphAttributes.color!==void 0&&(he=3);let me,W,j,k;if(Y){const De=yi[Y];me=De.vertexShader,W=De.fragmentShader}else{me=x.vertexShader,W=x.fragmentShader;const De=a.getVertexShaderStage(x),gt=a.getFragmentShaderStage(x);a.update(x,De,gt),j=De.id,k=gt.id}const ne=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),ve=P.isInstancedMesh===!0,Ue=P.isBatchedMesh===!0,te=!!x.map,xe=!!x.matcap,Ce=!!V,Se=Ce&&V.isPMREMTexture===!0,Le=!!x.aoMap,Ve=!!x.lightMap,Ye=!!x.bumpMap&&x.wireframe===!1,He=!!x.normalMap,st=!!x.displacementMap,Ze=!!x.emissiveMap,rt=!!x.metalnessMap,Pe=!!x.roughnessMap,Ne=x.anisotropy>0,B=x.clearcoat>0,it=x.diffuseRoughness>0,Ke=x.dispersion>0,Xe=x.retroreflectivity>0,de=x.iridescence>0,ft=x.sheen>0,Ge=x.transmission>0,qe=Ne&&!!x.anisotropyMap,L=B&&!!x.clearcoatMap,_=B&&!!x.clearcoatNormalMap,K=B&&!!x.clearcoatRoughnessMap,pe=it&&!!x.diffuseRoughnessMap,le=de&&!!x.iridescenceMap,Te=de&&!!x.iridescenceThicknessMap,Re=ft&&!!x.sheenColorMap,ce=ft&&!!x.sheenRoughnessMap,oe=!!x.specularMap,be=!!x.specularColorMap,F=!!x.specularIntensityMap,fe=Ge&&!!x.transmissionMap,ae=Ge&&!!x.thicknessMap,Me=!!x.gradientMap,we=!!x.alphaMap,Ae=x.alphaTest>0,We=!!x.alphaHash,pt=!!x.extensions;let _e=Gi;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_e=i.toneMapping);const ke=Se?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Je={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:me,fragmentShader:W,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ue,batchingColor:Ue&&P._colorsTexture!==null,instancing:ve,instancingColor:ve&&P.instanceColor!==null,instancingMorph:ve&&P.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:xe,envMap:Ce,envMapMode:Ce&&V.mapping,envMapPMREM:Se,envMapMaxLod:Se?ke.length-1:null,envMapSize:Se?ke[0].width:null,aoMap:Le,lightMap:Ve,bumpMap:Ye,normalMap:He,displacementMap:st,emissiveMap:Ze,normalMapObjectSpace:He&&x.normalMapType===fm,normalMapTangentSpace:He&&x.normalMapType===qc,packedNormalMap:He&&x.normalMapType===qc&&v3(x.normalMap.format),metalnessMap:rt,roughnessMap:Pe,anisotropy:Ne,anisotropyMap:qe,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:_,clearcoatRoughnessMap:K,diffuseRoughness:it,diffuseRoughnessMap:pe,dispersion:Ke,retroreflection:Xe,iridescence:de,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:ft,sheenColorMap:Re,sheenRoughnessMap:ce,specularMap:oe,specularColorMap:be,specularIntensityMap:F,transmission:Ge,transmissionMap:fe,thicknessMap:ae,gradientMap:Me,opaque:x.transparent===!1&&x.blending===lo&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Ae,alphaHash:We,combine:x.combine,mapUv:te&&h(x.map.channel),aoMapUv:Le&&h(x.aoMap.channel),lightMapUv:Ve&&h(x.lightMap.channel),bumpMapUv:Ye&&h(x.bumpMap.channel),normalMapUv:He&&h(x.normalMap.channel),displacementMapUv:st&&h(x.displacementMap.channel),emissiveMapUv:Ze&&h(x.emissiveMap.channel),metalnessMapUv:rt&&h(x.metalnessMap.channel),roughnessMapUv:Pe&&h(x.roughnessMap.channel),anisotropyMapUv:qe&&h(x.anisotropyMap.channel),clearcoatMapUv:L&&h(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&h(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&h(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&h(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&h(x.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&h(x.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&h(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&h(x.sheenRoughnessMap.channel),specularMapUv:oe&&h(x.specularMap.channel),specularColorMapUv:be&&h(x.specularColorMap.channel),specularIntensityMapUv:F&&h(x.specularIntensityMap.channel),transmissionMapUv:fe&&h(x.transmissionMap.channel),thicknessMapUv:ae&&h(x.thicknessMap.channel),alphaMapUv:we&&h(x.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(He||Ne),vertexNormals:!!R.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(te||we),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||R.attributes.normal===void 0&&He===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:he,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Dt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===En,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:pt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&x.extensions.multiDraw===!0||Ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Je.vertexUv1s=c.has(1),Je.vertexUv2s=c.has(2),Je.vertexUv3s=c.has(3),c.clear(),Je}function v(x){const M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(const z in x.defines)M.push(z),M.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){const M=u[x.type];let z;if(M){const E=yi[M];z=pg.clone(E.uniforms)}else z=x.uniforms;return z}function S(x,M){let z=f.get(M);return z!==void 0?++z.usedTimes:(z=new h3(i,M,x,s),l.push(z),f.set(M,z)),z}function b(x){if(--x.usedTimes===0){const M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),f.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:T}}function y3(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b3(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function md(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let h=0;return u.isInstancedMesh&&(h+=2),u.isSkinnedMesh&&(h+=1),h}function a(u,h,p,v,m,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:h,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=h,y.material=p,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function c(u,h,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);const S=a(u,h,p,v,m,g);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(u,h,p,v,m,g){const y=a(u,h,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function f(u,h){t.length>1&&t.sort(u||b3),n.length>1&&n.sort(h||md),s.length>1&&s.sort(h||md)}function d(){for(let u=e,h=i.length;u<h;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function M3(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new gd,i.set(n,[o])):s>=r.length?(o=new gd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ht};break;case"SpotLight":t={position:new O,direction:new O,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function w3(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let T3=0;function _3(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function E3(i){const e=new S3,t=w3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,r=new Oe,o=new Oe;function a(l){let f=0,d=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let h=0,p=0,v=0,m=0,g=0,y=0,S=0,b=0,w=0,T=0,x=0,M=0,z=0,E=0;l.sort(_3);for(let U=0,C=l.length;U<C;U++){const R=l[U],D=R.color,H=R.intensity,V=R.distance;let Y=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ns?Y=R.shadow.map.texture:Y=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=D.r*H,d+=D.g*H,u+=D.b*H;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],H);E++}else if(R.isSunLight){const N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=Y;const he=q.getViewportCount();for(let me=0;me<he;me++)n.sunShadowMatrix[v+me]=q.getMatrix(me),n.sunShadowCascade[v+me]=q._cascadeData[me];v+=he,p++}n.sun[h]=N,h++}else if(R.isDirectionalLight){const N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=N,m++}else if(R.isSpotLight){const N=e.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(D).multiplyScalar(H),N.distance=V,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[y]=N;const q=R.shadow;if(R.map&&(n.spotLightMap[M]=R.map,M++,q.updateMatrices(R),R.castShadow&&z++),n.spotLightMatrix[y]=q.matrix,R.castShadow){const J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[y]=J,n.spotShadowMap[y]=Y,x++}y++}else if(R.isRectAreaLight){const N=e.get(R);N.color.copy(D).multiplyScalar(H),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=N,S++}else if(R.isPointLight){const N=e.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const q=R.shadow,J=t.get(R);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[g]=J,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,T++}n.point[g]=N,g++}else if(R.isHemisphereLight){const N=e.get(R);N.skyColor.copy(R.color).multiplyScalar(H),N.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[b]=N,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=u;const P=n.hash;(P.sunLength!==h||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==S||P.hemiLength!==b||P.numSunShadows!==p||P.numDirectionalShadows!==w||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==E)&&(n.sun.length=h,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=E,P.sunLength=h,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=S,P.hemiLength=b,P.numSunShadows=p,P.numDirectionalShadows=w,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=E,n.version=T3++)}function c(l,f){let d=0,u=0,h=0,p=0,v=0,m=0;const g=f.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){const b=l[y];if(b.isSunLight){const w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),d++}else if(b.isDirectionalLight){const w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(b.isSpotLight){const w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){const w=n.point[h];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){const w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function vd(i){const e=new E3(i),t=[],n=[],s=[];function r(d){f.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function A3(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new vd(i),e.set(s,[a])):r>=o.length?(a=new vd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const R3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P3=`uniform sampler2D shadow_pass;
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
}`,L3=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],C3=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],xd=new Oe,Yr=new O,Xl=new O;function N3(i,e,t){let n=new hs;const s=new ct,r=new ct,o=new ot,a=new e0,c=new xg,l={},f=t.maxTextureSize,d={[oi]:En,[En]:oi,[dn]:dn},u=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:R3,fragmentShader:P3}),h=u.clone();h.defines.HORIZONTAL_PASS=1;const p=new ln;p.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let g=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Bp&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);const z=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(as),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const C=g!==this.type;C&&x.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=T.length;R<D;R++){const H=T[R],V=H.shadow;if(V===void 0){$e("WebGLShadowMap:",H,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Y=V.getFrameExtents();s.multiply(Y),r.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,V.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,V.mapSize.y=r.y));const N=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=N,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===eo){if(H.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new sn(s.x,s.y,{format:Ns,type:Jn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),V.map.texture.name=H.name+".shadowMap",V.map.depthTexture=new ps(s.x,s.y,Yn),V.map.depthTexture.name=H.name+".shadowMapDepth",V.map.depthTexture.format=ds,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn}else H.isPointLight?(V.map=new zf(s.x),V.map.depthTexture=new Kh(s.x,li)):(V.map=new sn(s.x,s.y),V.map.depthTexture=new ps(s.x,s.y,li)),V.map.depthTexture.name=H.name+".shadowMap",V.map.depthTexture.format=ds,this.type===_a?(V.map.depthTexture.compareFunction=N?zh:yf,V.map.depthTexture.minFilter=Wt,V.map.depthTexture.magFilter=Wt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);const q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();H.isPointLight!==!0&&V.updateMatrices(H,M);const J=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let he=0;he<q;he++){const me=V.getCamera(he);if(H.isPointLight){const W=V.camera,j=V.matrix,k=H.distance||W.far;k!==W.far&&(W.far=k,W.updateProjectionMatrix()),Yr.setFromMatrixPosition(H.matrixWorld),W.position.copy(Yr),Xl.copy(W.position),Xl.add(L3[he]),W.up.copy(C3[he]),W.lookAt(Xl),W.updateMatrixWorld(),j.makeTranslation(-Yr.x,-Yr.y,-Yr.z),xd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(xd,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,he),i.clear();else{he===0&&(i.setRenderTarget(V.map),i.clear());const W=V.getViewport(he);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),U.viewport(o)}n=V.getFrustum(he),b(x,M,me,H,J,this.type)}V.isPointLightShadow!==!0&&this.type===eo&&y(V,M),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(z,E,P)};function y(T,x){const M=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null?T.mapPass=new sn(s.x,s.y,{format:Ns,type:Jn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,u,v,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,h,v,null)}function S(T,x,M,z){let E=null;const P=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)E=P;else if(E=M.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=E.uuid,C=x.uuid;let R=l[U];R===void 0&&(R={},l[U]=R);let D=R[C];D===void 0&&(D=E.clone(),R[C]=D,x.addEventListener("dispose",w)),E=D}if(E.visible=x.visible,E.wireframe=x.wireframe,z===eo?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:d[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const U=i.properties.get(E);U.light=M}return E}function b(T,x,M,z,E,P){if(T.visible===!1)return;if(T.layers.test(E)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===eo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);const R=e.update(T),D=T.material;if(Array.isArray(D)){const H=R.groups;for(let V=0,Y=H.length;V<Y;V++){const N=H[V],q=D[N.materialIndex];if(q&&q.visible){const J=S(T,q,z,P);T.onBeforeShadow(i,T,x,M,R,J,N),i.renderBufferDirect(M,null,R,J,T,N),T.onAfterShadow(i,T,x,M,R,J,N)}}}else if(D.visible){const H=S(T,D,z,P);T.onBeforeShadow(i,T,x,M,R,H,null),i.renderBufferDirect(M,null,R,H,T,null),T.onAfterShadow(i,T,x,M,R,H,null)}}const C=T.children;for(let R=0,D=C.length;R<D;R++)b(C[R],x,M,z,E,P)}function w(T){T.target.removeEventListener("dispose",w);for(const M in l){const z=l[M],E=T.target.uuid;E in z&&(z[E].dispose(),delete z[E])}}}function D3(i,e){function t(){let F=!1;const fe=new ot;let ae=null;const Me=new ot(0,0,0,0);return{setMask:function(we){ae!==we&&!F&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){F=we},setClear:function(we,Ae,We,pt,_e){_e===!0&&(we*=pt,Ae*=pt,We*=pt),fe.set(we,Ae,We,pt),Me.equals(fe)===!1&&(i.clearColor(we,Ae,We,pt),Me.copy(fe))},reset:function(){F=!1,ae=null,Me.set(-1,0,0,0)}}}function n(){let F=!1,fe=!1,ae=null,Me=null,we=null;return{setReversed:function(Ae){if(fe!==Ae){const We=e.get("EXT_clip_control");Ae?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),fe=Ae;const pt=we;we=null,this.setClear(pt)}},getReversed:function(){return fe},setTest:function(Ae){Ae?Q(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(Ae){ae!==Ae&&!F&&(i.depthMask(Ae),ae=Ae)},setFunc:function(Ae){if(fe&&(Ae=Mm[Ae]),Me!==Ae){switch(Ae){case cc:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case vo:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case hc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,fe&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){F=!1,ae=null,Me=null,we=null,fe=!1}}}function s(){let F=!1,fe=null,ae=null,Me=null,we=null,Ae=null,We=null,pt=null,_e=null;return{setTest:function(ke){F||(ke?Q(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ke){fe!==ke&&!F&&(i.stencilMask(ke),fe=ke)},setFunc:function(ke,Je,De){(ae!==ke||Me!==Je||we!==De)&&(i.stencilFunc(ke,Je,De),ae=ke,Me=Je,we=De)},setOp:function(ke,Je,De){(Ae!==ke||We!==Je||pt!==De)&&(i.stencilOp(ke,Je,De),Ae=ke,We=Je,pt=De)},setLocked:function(ke){F=ke},setClear:function(ke){_e!==ke&&(i.clearStencil(ke),_e=ke)},reset:function(){F=!1,fe=null,ae=null,Me=null,we=null,Ae=null,We=null,pt=null,_e=null}}}const r=new t,o=new n,a=new s;let c={};const l=new WeakMap;let f={},d={},u={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,S=null,b=null,w=null,T=null,x=null,M=new ht(0,0,0),z=0,E=!1,P=null,U=null,C=null,R=null,D=null;const H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Y=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(N)[1]),V=Y>=1):N.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),V=Y>=2);let q=null,J={};const he=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),W=new ot().fromArray(he),j=new ot().fromArray(me);function k(F,fe,ae,Me){const we=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(F,Ae),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<ae;We++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(fe+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ae}const ne={};ne[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(vo),Ye(!1),He(nu),Q(i.CULL_FACE),Le(as);function Q(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function ve(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function Ue(F,fe){return u[F]!==fe?(i.bindFramebuffer(F,fe),u[F]=fe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=fe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function te(F,fe){let ae=p,Me=!1;if(F){ae=h.get(fe),ae===void 0&&(ae=[],h.set(fe,ae));const we=F.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,We=we.length;Ae<We;Ae++)ae[Ae]=i.COLOR_ATTACHMENT0+Ae;ae.length=we.length,Me=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ae)}function xe(F){return v!==F?(i.useProgram(F),v=F,!0):!1}const Ce={[ar]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[Gp]:i.FUNC_REVERSE_SUBTRACT};Ce[Vp]=i.MIN,Ce[Wp]=i.MAX;const Se={[Xp]:i.ZERO,[qp]:i.ONE,[Zp]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[$p]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[jp]:i.DST_ALPHA,[Yp]:i.ONE_MINUS_SRC_COLOR,[yh]:i.ONE_MINUS_SRC_ALPHA,[Qp]:i.ONE_MINUS_DST_COLOR,[Jp]:i.ONE_MINUS_DST_ALPHA,[em]:i.CONSTANT_COLOR,[tm]:i.ONE_MINUS_CONSTANT_COLOR,[nm]:i.CONSTANT_ALPHA,[im]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(F,fe,ae,Me,we,Ae,We,pt,_e,ke){if(F===as){m===!0&&(ve(i.BLEND),m=!1);return}if(m===!1&&(Q(i.BLEND),m=!0),F!==vh){if(F!==g||ke!==E){if((y!==ar||w!==ar)&&(i.blendEquation(i.FUNC_ADD),y=ar,w=ar),ke)switch(F){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case su:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",F);break}else switch(F){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case iu:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",F);break}S=null,b=null,T=null,x=null,M.set(0,0,0),z=0,g=F,E=ke}return}we=we||fe,Ae=Ae||ae,We=We||Me,(fe!==y||we!==w)&&(i.blendEquationSeparate(Ce[fe],Ce[we]),y=fe,w=we),(ae!==S||Me!==b||Ae!==T||We!==x)&&(i.blendFuncSeparate(Se[ae],Se[Me],Se[Ae],Se[We]),S=ae,b=Me,T=Ae,x=We),(pt.equals(M)===!1||_e!==z)&&(i.blendColor(pt.r,pt.g,pt.b,_e),M.copy(pt),z=_e),g=F,E=!1}function Ve(F,fe){F.side===dn?ve(i.CULL_FACE):Q(i.CULL_FACE);let ae=F.side===En;fe&&(ae=!ae),Ye(ae),F.blending===lo&&F.transparent===!1?Le(as):Le(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ze(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function He(F){F!==Up?(Q(i.CULL_FACE),F!==U&&(F===nu?i.cullFace(i.BACK):F===kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),U=F}function st(F){F!==C&&(V&&i.lineWidth(F),C=F)}function Ze(F,fe,ae){F?(Q(i.POLYGON_OFFSET_FILL),(R!==fe||D!==ae)&&(R=fe,D=ae,o.getReversed()&&(fe=-fe,ae=-ae),i.polygonOffset(fe,ae))):ve(i.POLYGON_OFFSET_FILL)}function rt(F){F?Q(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Pe(F){F===void 0&&(F=i.TEXTURE0+H-1),q!==F&&(i.activeTexture(F),q=F)}function Ne(F,fe,ae){ae===void 0&&(q===null?ae=i.TEXTURE0+H-1:ae=q);let Me=J[ae];Me===void 0&&(Me={type:void 0,texture:void 0},J[ae]=Me),(Me.type!==F||Me.texture!==fe)&&(q!==ae&&(i.activeTexture(ae),q=ae),i.bindTexture(F,fe||ne[F]),Me.type=F,Me.texture=fe)}function B(){const F=J[q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function Xe(){try{i.texSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function de(){try{i.texSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function qe(){try{i.texStorage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function L(){try{i.texStorage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function _(){try{i.texImage2D(...arguments)}catch(F){dt("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){dt("WebGLState:",F)}}function pe(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function le(F,fe){d[F]!==fe&&(i.pixelStorei(F,fe),d[F]=fe)}function Te(F){W.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),W.copy(F))}function Re(F){j.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function ce(F,fe){let ae=l.get(fe);ae===void 0&&(ae=new WeakMap,l.set(fe,ae));let Me=ae.get(F);Me===void 0&&(Me=i.getUniformBlockIndex(fe,F.name),i.uniformBlockBinding(fe,Me,Me),ae.set(F,Me))}function oe(F,fe,ae){const we=l.get(fe).get(F);c[we]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ae),c[we]=ae)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},q=null,J={},u={},c={},h=new WeakMap,p=[],v=null,m=!1,g=null,y=null,S=null,b=null,w=null,T=null,x=null,M=new ht(0,0,0),z=0,E=!1,P=null,U=null,C=null,R=null,D=null,W.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ve,bindFramebuffer:Ue,drawBuffers:te,useProgram:xe,setBlending:Le,setMaterial:Ve,setFlipSided:Ye,setCullFace:He,setLineWidth:st,setPolygonOffset:Ze,setScissorTest:rt,activeTexture:Pe,bindTexture:Ne,unbindTexture:B,compressedTexImage2D:it,compressedTexImage3D:Ke,texImage2D:_,texImage3D:K,pixelStorei:le,getParameter:pe,updateUBOMapping:ce,uniformBlockBinding:oe,texStorage2D:qe,texStorage3D:L,texSubImage2D:Xe,texSubImage3D:de,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ge,scissor:Te,viewport:Re,reset:be}}function I3(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,f=new WeakMap,d=new Set;let u;const h=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,_){return m?new OffscreenCanvas(L,_):wo("canvas")}function y(L,_,K){let pe=1;const le=qe(L);if((le.width>K||le.height>K)&&(pe=K/Math.max(le.width,le.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Te=Math.floor(pe*le.width),Re=Math.floor(pe*le.height);u===void 0&&(u=g(Te,Re));const ce=_?g(Te,Re):u;return ce.width=Te,ce.height=Re,ce.getContext("2d").drawImage(L,0,0,Te,Re),$e("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+Re+")."),ce}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function S(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,_,K,pe,le,Te=!1){if(L!==null){if(i[L]!==void 0)return i[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Re;pe&&(Re=e.get("EXT_texture_norm16"),Re||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=_;if(_===i.RED&&(K===i.FLOAT&&(ce=i.R32F),K===i.HALF_FLOAT&&(ce=i.R16F),K===i.UNSIGNED_BYTE&&(ce=i.R8),K===i.UNSIGNED_SHORT&&Re&&(ce=Re.R16_EXT),K===i.SHORT&&Re&&(ce=Re.R16_SNORM_EXT)),_===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.R8UI),K===i.UNSIGNED_SHORT&&(ce=i.R16UI),K===i.UNSIGNED_INT&&(ce=i.R32UI),K===i.BYTE&&(ce=i.R8I),K===i.SHORT&&(ce=i.R16I),K===i.INT&&(ce=i.R32I)),_===i.RG&&(K===i.FLOAT&&(ce=i.RG32F),K===i.HALF_FLOAT&&(ce=i.RG16F),K===i.UNSIGNED_BYTE&&(ce=i.RG8),K===i.UNSIGNED_SHORT&&Re&&(ce=Re.RG16_EXT),K===i.SHORT&&Re&&(ce=Re.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RG8UI),K===i.UNSIGNED_SHORT&&(ce=i.RG16UI),K===i.UNSIGNED_INT&&(ce=i.RG32UI),K===i.BYTE&&(ce=i.RG8I),K===i.SHORT&&(ce=i.RG16I),K===i.INT&&(ce=i.RG32I)),_===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),K===i.UNSIGNED_INT&&(ce=i.RGB32UI),K===i.BYTE&&(ce=i.RGB8I),K===i.SHORT&&(ce=i.RGB16I),K===i.INT&&(ce=i.RGB32I)),_===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),K===i.UNSIGNED_INT&&(ce=i.RGBA32UI),K===i.BYTE&&(ce=i.RGBA8I),K===i.SHORT&&(ce=i.RGBA16I),K===i.INT&&(ce=i.RGBA32I)),_===i.RGB&&(K===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGB16_EXT),K===i.SHORT&&Re&&(ce=Re.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),_===i.RGBA){const oe=Te?Ga:St.getTransfer(le);K===i.FLOAT&&(ce=i.RGBA32F),K===i.HALF_FLOAT&&(ce=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ce=oe===Dt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Re&&(ce=Re.RGBA16_EXT),K===i.SHORT&&Re&&(ce=Re.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(L,_){let K;return L?_===null||_===li||_===Tr?K=i.DEPTH24_STENCIL8:_===Yn?K=i.DEPTH32F_STENCIL8:_===yo&&(K=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===li||_===Tr?K=i.DEPTH_COMPONENT24:_===Yn?K=i.DEPTH_COMPONENT32F:_===yo&&(K=i.DEPTH_COMPONENT16),K}function M(L,_){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Wt?Math.log2(Math.max(_.width,_.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?_.mipmaps.length:1}function z(L){const _=new WeakRef(L);n.get(L).__ref=_,p.add(_),v.register(L,_,_)}function E(L){const _=n.get(L).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function P(L){C(L.target)}function U(L){R(L.target)}function C(L){L.removeEventListener("dispose",P),E(L),H(L),L.isVideoTexture&&f.delete(L),L.isHTMLTexture&&d.delete(L)}function R(L){L.removeEventListener("dispose",U),E(L),Y(L)}function D(){for(const L of p){const _=L.deref();_!==void 0&&(_.isRenderTarget===!0?R(_):C(_))}p.clear(),d.clear()}function H(L){const _=n.get(L);if(_.__webglInit===void 0)return;const K=L.source,pe=h.get(K);if(pe){const le=pe[_.__cacheKey];le.usedTimes--,le.usedTimes===0&&V(L),Object.keys(pe).length===0&&h.delete(K)}n.remove(L)}function V(L){const _=n.get(L);i.deleteTexture(_.__webglTexture);const K=L.source,pe=h.get(K);delete pe[_.__cacheKey],o.memory.textures--}function Y(L){const _=n.get(L);_.__depthDisposeCallback&&_.__depthDisposeCallback();const K=L.depthTexture;if(K&&K.renderTarget===L&&C(K),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(_.__webglFramebuffer[le]))for(let Te=0;Te<_.__webglFramebuffer[le].length;Te++)i.deleteFramebuffer(_.__webglFramebuffer[le][Te]);else i.deleteFramebuffer(_.__webglFramebuffer[le]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[le])}else{if(Array.isArray(_.__webglFramebuffer))for(let le=0;le<_.__webglFramebuffer.length;le++)i.deleteFramebuffer(_.__webglFramebuffer[le]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let le=0;le<_.__webglColorRenderbuffer.length;le++)_.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[le]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const pe=L.textures;for(let le=0,Te=pe.length;le<Te;le++){const Re=n.get(pe[le]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(pe[le])}n.remove(L)}let N=0;function q(){N=0}function J(){return N}function he(L){N=L}function me(){const L=N;return L>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function W(L){const _=[];return _.push(L.wrapS),_.push(L.wrapT),_.push(L.wrapR||0),_.push(L.magFilter),_.push(L.minFilter),_.push(L.anisotropy),_.push(L.internalFormat),_.push(L.format),_.push(L.type),_.push(L.generateMipmaps),_.push(L.mipmapsAutoUpdate),_.push(L.premultiplyAlpha),_.push(L.flipY),_.push(L.unpackAlignment),_.push(L.colorSpace),_.join()}function j(L,_){const K=n.get(L);if(L.isVideoTexture&&ft(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){const pe=L.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(K,L,_);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+_)}function k(L,_){const K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ve(K,L,_);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+_)}function ne(L,_){const K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){Ve(K,L,_);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+_)}function Q(L,_){const K=n.get(L);if(L.version>0&&K.__version!==L.version){Ye(K,L,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+_)}const ve={[Cs]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},Ue={[nn]:i.NEAREST,[Ph]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},te={[dm]:i.NEVER,[Fh]:i.ALWAYS,[hm]:i.LESS,[yf]:i.LEQUAL,[pm]:i.EQUAL,[zh]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function xe(L,_){if(_.type===Yn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Wt||_.magFilter===Ea||_.magFilter===to||_.magFilter===Zn||_.minFilter===Wt||_.minFilter===Ea||_.minFilter===to||_.minFilter===Zn)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ve[_.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ve[_.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ve[_.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ue[_.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ue[_.minFilter]),_.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==to&&_.minFilter!==Zn||_.type===Yn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ce(L,_){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,_.addEventListener("dispose",P),z(_));const pe=_.source;let le=h.get(pe);le===void 0&&(le={},h.set(pe,le));const Te=W(_);if(Te!==L.__cacheKey){le[Te]===void 0&&(le[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,K=!0),le[Te].usedTimes++;const Re=le[L.__cacheKey];Re!==void 0&&(le[L.__cacheKey].usedTimes--,Re.usedTimes===0&&V(_)),L.__cacheKey=Te,L.__webglTexture=le[Te].texture}return K}function Se(L,_,K){return Math.floor(Math.floor(L/K)/_)}function Le(L,_,K,pe){const Te=L.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,K,pe,_.data);else{Te.sort((F,fe)=>F.start-fe.start);let Re=0;for(let F=1;F<Te.length;F++){const fe=Te[Re],ae=Te[F],Me=fe.start+fe.count,we=Se(ae.start,_.width,4),Ae=Se(fe.start,_.width,4);ae.start<=Me+1&&we===Ae&&Se(ae.start+ae.count-1,_.width,4)===we?fe.count=Math.max(fe.count,ae.start+ae.count-fe.start):(++Re,Te[Re]=ae)}Te.length=Re+1;const ce=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let F=0,fe=Te.length;F<fe;F++){const ae=Te[F],Me=Math.floor(ae.start/4),we=Math.ceil(ae.count/4),Ae=Me%_.width,We=Math.floor(Me/_.width),pt=we,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ae,We,pt,_e,K,pe,_.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ve(L,_,K){let pe=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(pe=i.TEXTURE_3D);const le=Ce(L,_),Te=_.source;t.bindTexture(pe,L.__webglTexture,i.TEXTURE0+K);const Re=n.get(Te);if(Te.version!==Re.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const _e=St.getPrimaries(St.workingColorSpace),ke=_.colorSpace===is?null:St.getPrimaries(_.colorSpace),Je=_.colorSpace===is||_e===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let oe=y(_.image,!1,s.maxTextureSize);oe=Ge(_,oe);const be=r.convert(_.format,_.colorSpace),F=r.convert(_.type);let fe=T(_.internalFormat,be,F,_.normalized,_.colorSpace,_.isVideoTexture);xe(pe,_);let ae;const Me=_.mipmaps,we=_.isVideoTexture!==!0,Ae=Re.__version===void 0||le===!0,We=Te.dataReady,pt=M(_,oe);if(_.isDepthTexture)fe=x(_.format===rs,_.type),Ae&&(we?t.texStorage2D(i.TEXTURE_2D,1,fe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,fe,oe.width,oe.height,0,be,F,null));else if(_.isDataTexture)if(Me.length>0){we&&Ae&&t.texStorage2D(i.TEXTURE_2D,pt,fe,Me[0].width,Me[0].height);for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],we?We&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,F,ae.data):t.texImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,be,F,ae.data);_.generateMipmaps=!1}else we?(Ae&&t.texStorage2D(i.TEXTURE_2D,pt,fe,oe.width,oe.height),We&&Le(_,oe,be,F)):t.texImage2D(i.TEXTURE_2D,0,fe,oe.width,oe.height,0,be,F,oe.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){we&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,fe,Me[0].width,Me[0].height,oe.depth);for(let _e=0,ke=Me.length;_e<ke;_e++)if(ae=Me[_e],_.format!==Bn)if(be!==null)if(we){if(We)if(_.layerUpdates.size>0){const Je=Ku(ae.width,ae.height,_.format,_.type);for(const De of _.layerUpdates){const gt=ae.data.subarray(De*Je/ae.data.BYTES_PER_ELEMENT,(De+1)*Je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,De,ae.width,ae.height,1,be,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,be,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,fe,ae.width,ae.height,oe.depth,0,ae.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,ae.width,ae.height,oe.depth,be,F,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,fe,ae.width,ae.height,oe.depth,0,be,F,ae.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{we&&Ae&&t.texStorage2D(i.TEXTURE_2D,pt,fe,Me[0].width,Me[0].height);for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],_.format!==Bn?be!==null?we?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,ae.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?We&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ae.width,ae.height,be,F,ae.data):t.texImage2D(i.TEXTURE_2D,_e,fe,ae.width,ae.height,0,be,F,ae.data)}else if(_.isDataArrayTexture)if(we){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,fe,oe.width,oe.height,oe.depth),We)if(_.layerUpdates.size>0){const _e=Ku(oe.width,oe.height,_.format,_.type);for(const ke of _.layerUpdates){const Je=oe.data.subarray(ke*_e/oe.data.BYTES_PER_ELEMENT,(ke+1)*_e/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,oe.width,oe.height,1,be,F,Je)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,F,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,oe.width,oe.height,oe.depth,0,be,F,oe.data);else if(_.isData3DTexture)we?(Ae&&t.texStorage3D(i.TEXTURE_3D,pt,fe,oe.width,oe.height,oe.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,F,oe.data)):t.texImage3D(i.TEXTURE_3D,0,fe,oe.width,oe.height,oe.depth,0,be,F,oe.data);else if(_.isFramebufferTexture){if(Ae)if(we)t.texStorage2D(i.TEXTURE_2D,pt,fe,oe.width,oe.height);else{let _e=oe.width,ke=oe.height;for(let Je=0;Je<pt;Je++)t.texImage2D(i.TEXTURE_2D,Je,fe,_e,ke,0,be,F,null),_e>>=1,ke>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const _e=i.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),oe.parentNode!==_e){_e.appendChild(oe),d.add(_),_e.onpaint=ke=>{const Je=ke.changedElements;for(const De of d)Je.includes(De.image)&&(De.needsUpdate=!0)},_e.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{const Je=i.RGBA,De=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,De,gt,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(we&&Ae){const _e=qe(Me[0]);t.texStorage2D(i.TEXTURE_2D,pt,fe,_e.width,_e.height)}for(let _e=0,ke=Me.length;_e<ke;_e++)ae=Me[_e],we?We&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,be,F,ae):t.texImage2D(i.TEXTURE_2D,_e,fe,be,F,ae);_.generateMipmaps=!1}else if(we){if(Ae){const _e=qe(oe);t.texStorage2D(i.TEXTURE_2D,pt,fe,_e.width,_e.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,F,oe)}else t.texImage2D(i.TEXTURE_2D,0,fe,be,F,oe);S(_)&&_.mipmapsAutoUpdate===!0&&b(pe),Re.__version=Te.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function Ye(L,_,K){if(_.image.length!==6)return;const pe=Ce(L,_),le=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);const Te=n.get(le);if(le.version!==Te.__version||pe===!0){t.activeTexture(i.TEXTURE0+K);const Re=St.getPrimaries(St.workingColorSpace),ce=_.colorSpace===is?null:St.getPrimaries(_.colorSpace),oe=_.colorSpace===is||Re===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const be=_.isCompressedTexture||_.image[0].isCompressedTexture,F=_.image[0]&&_.image[0].isDataTexture,fe=[];for(let De=0;De<6;De++)!be&&!F?fe[De]=y(_.image[De],!0,s.maxCubemapSize):fe[De]=F?_.image[De].image:_.image[De],fe[De]=Ge(_,fe[De]);const ae=fe[0],Me=r.convert(_.format,_.colorSpace),we=r.convert(_.type);let Ae=T(_.internalFormat,Me,we,_.normalized,_.colorSpace);const We=_.isVideoTexture!==!0,pt=Te.__version===void 0||pe===!0,_e=le.dataReady;let ke=M(_,ae);xe(i.TEXTURE_CUBE_MAP,_);let Je;if(_.isDepthTexture){if(Ae=x(_.format===rs,_.type),pt)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ae.width,ae.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,ae.width,ae.height,0,Me,we,null)}else if(be){We&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ae,ae.width,ae.height);for(let De=0;De<6;De++){Je=fe[De].mipmaps;for(let gt=0;gt<Je.length;gt++){const Jt=Je[gt];_.format!==Bn?Me!==null?We?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,0,0,Jt.width,Jt.height,Me,Jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,Ae,Jt.width,Jt.height,0,Jt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,0,0,Jt.width,Jt.height,Me,we,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt,Ae,Jt.width,Jt.height,0,Me,we,Jt.data)}}}else{if(Je=_.mipmaps,We&&pt){Je.length>0&&ke++;const De=qe(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,Ae,De.width,De.height)}for(let De=0;De<6;De++)if(F){We?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,fe[De].width,fe[De].height,Me,we,fe[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,fe[De].width,fe[De].height,0,Me,we,fe[De].data);for(let gt=0;gt<Je.length;gt++){const Pn=Je[gt].image[De].image;We?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,0,0,Pn.width,Pn.height,Me,we,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,Ae,Pn.width,Pn.height,0,Me,we,Pn.data)}}else{We?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Me,we,fe[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,Me,we,fe[De]);for(let gt=0;gt<Je.length;gt++){const Jt=Je[gt];We?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,0,0,Me,we,Jt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,gt+1,Ae,Me,we,Jt.image[De])}}}S(_)&&_.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Te.__version=le.version,_.onUpdate&&_.onUpdate(_)}L.__version=_.version}function He(L,_,K,pe,le,Te){const Re=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),oe=T(K.internalFormat,Re,ce,K.normalized,K.colorSpace),be=n.get(_),F=n.get(K);if(F.__renderTarget=_,!be.__hasExternalTextures){const fe=Math.max(1,_.width>>Te),ae=Math.max(1,_.height>>Te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,oe,fe,ae,_.depth,0,Re,ce,null):t.texImage2D(le,Te,oe,fe,ae,0,Re,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),de(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,le,F.__webglTexture,0,Xe(_)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,le,F.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(L,_,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),_.depthBuffer){const pe=_.depthTexture,le=pe&&pe.isDepthTexture?pe.type:null,Te=x(_.stencilBuffer,le),Re=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(_),Te,_.width,_.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(_),Te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Te,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,L)}else{const pe=_.textures;for(let le=0;le<pe.length;le++){const Te=pe[le],Re=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),oe=T(Te.internalFormat,Re,ce,Te.normalized,Te.colorSpace);de(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(_),oe,_.width,_.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(_),oe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,oe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(L,_,K){const pe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(_.depthTexture);le.__renderTarget=_;const Te=pe?_.depthTexture.image[0]:_.depthTexture.image;(!le.__webglTexture||Te.width!==_.width||Te.height!==_.height)&&(Te.width=_.width,Te.height=_.height,_.depthTexture.needsUpdate=!0),pe?Q(_.depthTexture,0):j(_.depthTexture,0);const Re=le.__webglTexture,ce=Xe(_),oe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,be=_.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===ds)de(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Re,0);else if(_.depthTexture.format===rs)de(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,oe,Re,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,be,oe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(L){const _=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==L.depthTexture){const pe=L.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),pe){const le=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,pe.removeEventListener("dispose",le)};pe.addEventListener("dispose",le),_.__depthDisposeCallback=le}_.__boundDepthTexture=pe}if(L.depthTexture&&!_.__autoAllocateDepthBuffer)if(K)for(let pe=0;pe<6;pe++)Ze(_.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Ze(_.__webglFramebuffer[0],L,0):Ze(_.__webglFramebuffer,L,0);else if(K){_.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[pe]),_.__webglDepthbuffer[pe]===void 0)_.__webglDepthbuffer[pe]=i.createRenderbuffer(),st(_.__webglDepthbuffer[pe],L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=_.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),st(_.__webglDepthbuffer,L,!1);else{const le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(L,_,K){const pe=n.get(L);_!==void 0&&He(pe.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&rt(L)}function Ne(L){const _=L.texture,K=n.get(L),pe=n.get(_);L.addEventListener("dispose",U),z(L);const le=L.textures,Te=L.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=_.version,o.memory.textures++),Te){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(_.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let oe=0;oe<_.mipmaps.length;oe++)K.__webglFramebuffer[ce][oe]=i.createFramebuffer()}else K.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(_.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<_.mipmaps.length;ce++)K.__webglFramebuffer[ce]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ce=0,oe=le.length;ce<oe;ce++){const be=n.get(le[ce]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&de(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){const oe=le[ce];K.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);const be=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),fe=T(oe.internalFormat,be,F,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),ae=Xe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,fe,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),st(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),xe(i.TEXTURE_CUBE_MAP,_);for(let ce=0;ce<6;ce++)if(_.mipmaps.length>0)for(let oe=0;oe<_.mipmaps.length;oe++)He(K.__webglFramebuffer[ce][oe],L,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,oe);else He(K.__webglFramebuffer[ce],L,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);S(_)?b(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let ce=0,oe=le.length;ce<oe;ce++){const be=le[ce],F=n.get(be);let fe=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(fe=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,F.__webglTexture),xe(fe,be),He(K.__webglFramebuffer,L,be,i.COLOR_ATTACHMENT0+ce,fe,0),S(be)&&b(fe)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,pe.__webglTexture),xe(ce,_),_.mipmaps.length>0)for(let oe=0;oe<_.mipmaps.length;oe++)He(K.__webglFramebuffer[oe],L,_,i.COLOR_ATTACHMENT0,ce,oe);else He(K.__webglFramebuffer,L,_,i.COLOR_ATTACHMENT0,ce,0);S(_)?b(ce):_.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&rt(L)}function B(L){const _=L.textures;for(let K=0,pe=_.length;K<pe;K++){const le=_[K];if(S(le)&&le.mipmapsAutoUpdate===!0){const Te=w(L),Re=n.get(le).__webglTexture;t.bindTexture(Te,Re),b(Te),t.unbindTexture()}}}const it=[];function Ke(L){if(L.samples>0){if(de(L)===!1){const _=L.textures,K=L.width,pe=L.height;let le=i.COLOR_BUFFER_BIT;const Te=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(L),ce=_.length>1;if(ce)for(let be=0;be<_.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let be=0;be<_.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const F=n.get(_[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,pe,0,0,K,pe,le,i.NEAREST),c===!0&&(it.length=0,it.push(i.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&it.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,it))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let be=0;be<_.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[be]);const F=n.get(_[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){const _=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Xe(L){return Math.min(s.maxSamples,L.samples)}function de(L){const _=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function ft(L){const _=o.render.frame;f.get(L)!==_&&(f.set(L,_),L.update())}function Ge(L,_){const K=L.colorSpace,pe=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==Vn&&K!==is&&(St.getTransfer(K)===Dt?(pe!==Bn||le!==Tn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",K)),_}function qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=me,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=he,this.setTexture2D=j,this.setTexture2DArray=k,this.setTexture3D=ne,this.setTextureCube=Q,this.rebindTextures=Pe,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=de,this.dispose=D}function O3(i,e){function t(n,s=is){let r;const o=St.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===hf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===df)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===sl)return i.RGB;if(n===Bn)return i.RGBA;if(n===ds)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===mf)return i.RED;if(n===gf)return i.RED_INTEGER;if(n===Ns)return i.RG;if(n===vf)return i.RG_INTEGER;if(n===xf)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Pa||n===La)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===vc||n===xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===bc||n===Mc||n===Sc||n===wc||n===Ba||n===Tc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===bc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sc)return r.COMPRESSED_R11_EAC;if(n===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ba)return r.COMPRESSED_RG11_EAC;if(n===Tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===Ec||n===Ac||n===Rc||n===Pc||n===Lc||n===Cc||n===Nc||n===Dc||n===Ic||n===Oc||n===zc||n===Fc||n===Uc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kc||n===Bc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kc)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gc||n===Vc||n===Ha||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const z3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F3=`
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

}`;class U3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Qh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new zt({vertexShader:z3,fragmentShader:F3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k3 extends Fs{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,f=null,d=null,u=null,h=null,p=null;const v=typeof XRWebGLBinding<"u",m=new U3,g={},y=t.getContextAttributes();let S=null,b=null;const w=[],T=[],x=new ct;let M=null,z=null;const E=new Qt;E.viewport=new ot;const P=new Qt;P.viewport=new ot;const U=[E,P],C=new Gg;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=w[W];return j===void 0&&(j=new Tl,w[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=w[W];return j===void 0&&(j=new Tl,w[W]=j),j.getGripSpace()},this.getHand=function(W){let j=w[W];return j===void 0&&(j=new Tl,w[W]=j),j.getHandSpace()};function H(W){const j=T.indexOf(W.inputSource);if(j===-1)return;const k=w[j];k!==void 0&&(k.update(W.inputSource,W.frame,l||o),k.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<w.length;W++){const j=T[W];j!==null&&(T[W]=null,w[W].disconnect(j))}R=null,D=null,m.reset();for(const W in g)delete g[W];if(e.setRenderTarget(S),h=null,u=null,d=null,s=null,b=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),z!==null){const W=z.camera;W.fov=z.fov,W.zoom=z.zoom,W.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,ne=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=y.stencil?rs:ds,ne=y.stencil?Tr:li);const ve={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new sn(u.textureWidth,u.textureHeight,{format:Bn,type:Tn,depthTexture:new ps(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const k={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new sn(h.framebufferWidth,h.framebufferHeight,{format:Bn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let j=0;j<W.removed.length;j++){const k=W.removed[j],ne=T.indexOf(k);ne>=0&&(T[ne]=null,w[ne].disconnect(k))}for(let j=0;j<W.added.length;j++){const k=W.added[j];let ne=T.indexOf(k);if(ne===-1){for(let ve=0;ve<w.length;ve++)if(ve>=T.length){T.push(k),ne=ve;break}else if(T[ve]===null){T[ve]=k,ne=ve;break}if(ne===-1)break}const Q=w[ne];Q&&Q.connect(k)}}function N(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let j=W.near,k=W.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(k=m.depthFar)),C.near=P.near=E.near=j,C.far=P.far=E.far=k,(R!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,D=C.far),C.layers.mask=W.layers.mask|6,E.layers.mask=C.layers.mask&-5,P.layers.mask=C.layers.mask&-3;const ne=W.parent,Q=C.cameras;N(C,ne);for(let ve=0;ve<Q.length;ve++)N(Q[ve],ne);C.projectionMatrix.copy(E.projectionMatrix),C.projectionMatrixInverse.copy(E.projectionMatrixInverse),z===null&&W.isPerspectiveCamera&&(z={camera:W,fov:W.fov,zoom:W.zoom}),q(W,C,ne)};function q(W,j,k){k===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(k.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Er*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&h===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(W){return g[W]};let J=null;function he(W,j){if(f=j.getViewerPose(l||o),p=j,f!==null){const k=f.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let ne=!1;k.length!==C.cameras.length&&(C.cameras.length=0,ne=!0);for(let te=0;te<k.length;te++){const xe=k[te];let Ce=null;if(h!==null)Ce=h.getViewport(xe);else{const Le=d.getViewSubImage(u,xe);Ce=Le.viewport,te===0&&(e.setRenderTargetTextures(b,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(b))}let Se=U[te];Se===void 0&&(Se=new Qt,Se.layers.enable(te),Se.viewport=new ot,U[te]=Se),Se.matrix.fromArray(xe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(xe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),te===0&&(C.matrix.copy(Se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ne===!0&&C.cameras.push(Se)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();const te=d.getDepthInformation(k[0]);te&&te.isValid&&te.texture&&m.init(te,s.renderState)}if(Q&&Q.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let te=0;te<k.length;te++){const xe=k[te].camera;if(xe){let Ce=g[xe];Ce||(Ce=new Qh,g[xe]=Ce);const Se=d.getCameraImage(xe);Ce.sourceTexture=Se}}}}for(let k=0;k<w.length;k++){const ne=T[k],Q=w[k];ne!==null&&Q!==void 0&&Q.update(ne,j,l||o)}J&&J(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),p=null}const me=new o0;me.setAnimationLoop(he),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}}const B3=new Oe,g0=new mt;g0.set(-1,0,0,0,1,0,0,0,1);function H3(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,$h(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&h(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),S=y.envMap,b=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(B3.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(g0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G3(i,e,t,n){let s={},r={};function o(y,S){const b=S.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,S){let b=s[y.id];b===void 0&&(p(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",m));const w=S.program;n.updateUBOMapping(y,w);const T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){const S=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){const S=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,x=b.length;T<x;T++){const M=b[T];if(Array.isArray(M))for(let z=0,E=M.length;z<E;z++)f(M[z],T,z,w);else f(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,b,w){if(u(y,S,b,w)===!0){const T=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let z=0;z<x.length;z++){const E=x[z],P=v(E,!0);d(E,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,S,b){typeof y=="number"||typeof y=="boolean"?S[b]=y:y.isMatrix3?(S[b]=y.elements[0],S[b+1]=y.elements[1],S[b+2]=y.elements[2],S[b+3]=0,S[b+4]=y.elements[3],S[b+5]=y.elements[4],S[b+6]=y.elements[5],S[b+7]=0,S[b+8]=y.elements[6],S[b+9]=y.elements[7],S[b+10]=y.elements[8],S[b+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-b),b):y.toArray(S,b)}function u(y,S,b,w){const T=y.value,x=S+"_"+b;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);const M=w[x];let z=!1;for(let E=0;E<T.length;E++)h(T[E],M,E)===!0&&(z=!0);return z}return h(T,w,x)}function h(y,S,b){if(S[b]===void 0)return typeof y=="number"||typeof y=="boolean"?S[b]=y:ArrayBuffer.isView(y)?S[b]=y.slice():S[b]=y.clone(),!0;{const w=S[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){const S=y.uniforms;let b=0;const w=16;for(let x=0,M=S.length;x<M;x++){const z=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,P=z.length;E<P;E++){const U=z[E],C=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(S[x])||Array.isArray(U.value);let D=b;for(let V=0,Y=C.length;V<Y;V++){const N=C[V],q=v(N,R),J=b%w,he=J%q.boundary,me=J+he;b+=he,me!==0&&w-me<q.storage&&(b+=w-me),V===0&&(D=b),b+=q.storage}const H=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new H((b-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}const T=b%w;return T>0&&(b+=w-T),y.__size=b,y.__cache={},this}function v(y,S){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){const S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}const V3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function W3(){return pi===null&&(pi=new _f(V3,16,16,Ns,Jn),pi.name="DFG_LUT",pi.minFilter=Wt,pi.magFilter=Wt,pi.wrapS=Si,pi.wrapT=Si,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class X3{constructor(e={}){const{canvas:t=ym(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:h=Tn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const v=h,m=new Set([xf,vf,gf]),g=new Set([Tn,li,yo,Tr,hf,pf]),y=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let w=null,T=null;const x=[],M=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,U=null,C=null,R=null,D=null;this._outputColorSpace=pn;let H=0,V=0,Y=null,N=-1,q=null;const J=new ot,he=new ot;let me=null;const W=new ht(0);let j=0,k=t.width,ne=t.height,Q=1,ve=null,Ue=null;const te=new ot(0,0,k,ne),xe=new ot(0,0,k,ne);let Ce=!1;const Se=new hs,Le=new Af;let Ve=!1,Ye=!1;const He=new Oe,st=new O,Ze=new ot,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Ne(){return Y===null?Q:1}let B=n;function it(A,X){return t.getContext(A,X)}let Ke,Xe,de,ft,Ge,qe,L,_,K,pe,le,Te,Re,ce,oe,be,F,fe,ae,Me,we,Ae,We;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uf}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",De,!1),B===null){const X="webgl2";if(B=it(X,A),B===null)throw it(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(A){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),dt("WebGLRenderer: "+A.message),A}function pt(){Ke=new Yx(B),Ke.init(),we=new O3(B,Ke),Xe=new Fx(B,Ke,e,we),de=new D3(B,Ke),Xe.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),C=B.createFramebuffer(),R=B.createFramebuffer(),D=B.createFramebuffer(),ft=new Kx(B),Ge=new y3,qe=new I3(B,Ke,de,Ge,Xe,we,ft),L=new Zx(E),_=new $g(B),Ae=new Ox(B,_),K=new jx(B,_,ft,Ae),pe=new $x(B,K,_,Ae,ft),fe=new Qx(B,Xe,qe),oe=new Ux(Ge),le=new x3(E,L,Ke,Xe,Ae,oe),Te=new H3(E,Ge),Re=new M3,ce=new A3(Ke),F=new Ix(E,L,de,pe,p,c),be=new N3(E,pe,Xe),We=new G3(B,ft,Xe,de),ae=new zx(B,Ke,ft),Me=new Jx(B,Ke,ft),ft.programs=le.programs,E.capabilities=Xe,E.extensions=Ke,E.properties=Ge,E.renderLists=Re,E.shadowMap=be,E.state=de,E.info=ft}v!==Tn&&(z=new t2(v,t.width,t.height,a,s,r));const _e=new k3(E,B);this.xr=_e,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=Ke.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ke.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(k,ne,!1))},this.getSize=function(A){return A.set(k,ne)},this.setSize=function(A,X,re=!0){if(_e.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}k=A,ne=X,t.width=Math.floor(A*Q),t.height=Math.floor(X*Q),re===!0&&(t.style.width=A+"px",t.style.height=X+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(k*Q,ne*Q).floor()},this.setDrawingBufferSize=function(A,X,re){k=A,ne=X,Q=re,t.width=Math.floor(A*re),t.height=Math.floor(X*re),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===Tn){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(J)},this.getViewport=function(A){return A.copy(te)},this.setViewport=function(A,X,re,ee){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,X,re,ee),de.viewport(J.copy(te).multiplyScalar(Ne()).round())},this.getScissor=function(A){return A.copy(xe)},this.setScissor=function(A,X,re,ee){A.isVector4?xe.set(A.x,A.y,A.z,A.w):xe.set(A,X,re,ee),de.scissor(he.copy(xe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(A){de.setScissorTest(Ce=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){Ue=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,re=!0){let ee=0;if(A){let ie=!1;if(Y!==null){const I=Y.texture.format;ie=m.has(I)}if(ie){const I=Y.texture.type,Z=g.has(I),se=F.getClearColor(),$=F.getClearAlpha(),ue=se.r,Ee=se.g,Ie=se.b;Z?(y[0]=ue,y[1]=Ee,y[2]=Ie,y[3]=$,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=ue,S[1]=Ee,S[2]=Ie,S[3]=$,B.clearBufferiv(B.COLOR,0,S))}else ee|=B.COLOR_BUFFER_BIT}X&&(ee|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),F.dispose(),Re.dispose(),ce.dispose(),qe.dispose(),Ge.dispose(),L.dispose(),pe.dispose(),K.dispose(),Ae.dispose(),We.dispose(),le.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",Fr),_e.removeEventListener("sessionend",Fo),Ri.stop()};function ke(A){A.preventDefault(),Va("WebGLRenderer: Context Lost."),P=!0}function Je(){Va("WebGLRenderer: Context Restored."),P=!1;const A=ft.autoReset,X=be.enabled,re=be.autoUpdate,ee=be.needsUpdate,ie=be.type;pt(),ft.autoReset=A,be.enabled=X,be.autoUpdate=re,be.needsUpdate=ee,be.type=ie}function De(A){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){const X=A.target;X.removeEventListener("dispose",gt),Jt(X)}function Jt(A){Pn(A),Ge.remove(A)}function Pn(A){const X=Ge.get(A).programs;X!==void 0&&(X.forEach(function(re){le.releaseProgram(re)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,re,ee,ie,I){X===null&&(X=rt);const Z=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,se=Bo(A,X,re,ee,ie);de.setMaterial(ee,Z);let $=re.index,ue=1;if(ee.wireframe===!0){if($=K.getWireframeAttribute(re),$===void 0)return;ue=2}const Ee=re.drawRange,Ie=re.attributes.position;let ge=Ee.start*ue,Be=(Ee.start+Ee.count)*ue;I!==null&&(ge=Math.max(ge,I.start*ue),Be=Math.min(Be,(I.start+I.count)*ue)),$!==null?(ge=Math.max(ge,0),Be=Math.min(Be,$.count)):Ie!=null&&(ge=Math.max(ge,0),Be=Math.min(Be,Ie.count));const et=Be-ge;if(et<0||et===1/0)return;Ae.setup(ie,ee,se,re,$);let ut,Qe=ae;if($!==null&&(ut=_.get($),Qe=Me,Qe.setIndex(ut)),ie.isMesh)ee.wireframe===!0?(de.setLineWidth(ee.wireframeLinewidth*Ne()),Qe.setMode(B.LINES)):Qe.setMode(B.TRIANGLES);else if(ie.isLine){let at=ee.linewidth;at===void 0&&(at=1),de.setLineWidth(at*Ne()),ie.isLineSegments?Qe.setMode(B.LINES):ie.isLineLoop?Qe.setMode(B.LINE_LOOP):Qe.setMode(B.LINE_STRIP)}else ie.isPoints?Qe.setMode(B.POINTS):ie.isSprite&&Qe.setMode(B.TRIANGLES);if(ie.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Qe.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const at=ie._multiDrawStarts,Fe=ie._multiDrawCounts,Vt=ie._multiDrawCount,Mt=$?_.get($).bytesPerElement:1,ui=Ge.get(ee).currentProgram.getUniforms();for(let $t=0;$t<Vt;$t++)ui.setValue(B,"_gl_DrawID",$t),Qe.render(at[$t]/Mt,Fe[$t])}else if(ie.isInstancedMesh)Qe.renderInstances(ge,et,ie.count);else if(re.isInstancedBufferGeometry){const at=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Fe=Math.min(re.instanceCount,at);Qe.renderInstances(ge,et,Fe)}else Qe.render(ge,et)};function zr(A,X,re,ee){U!==null&&A.isNodeMaterial&&U.setObject(ee,A),Ve===!0&&oe.setState(A,re,!1),A.transparent===!0&&A.side===dn&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Qn(A,X,ee),A.side=oi,A.needsUpdate=!0,Qn(A,X,ee),A.side=dn):Qn(A,X,ee)}this.compile=function(A,X,re=null){re===null&&(re=A),U!==null&&U.renderStart(A,X,re),T=ce.get(re),T.init(X),M.push(T),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(T.pushLight(ie),ie.castShadow&&T.pushShadow(ie))}),A!==re&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(T.pushLight(ie),ie.castShadow&&T.pushShadow(ie))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ye=this.localClippingEnabled,Ve=oe.init(this.clippingPlanes,Ye),Ve===!0&&oe.setGlobalState(this.clippingPlanes,X),U!==null&&be.render(T.state.shadowsArray,re,X);const ee=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const I=ie.material;if(I)if(Array.isArray(I))for(let Z=0;Z<I.length;Z++){const se=I[Z];zr(se,re,X,ie),ee.add(se)}else zr(I,re,X,ie),ee.add(I)}),T=M.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(A,X,re=null){const ee=this.compile(A,X,re);return new Promise(ie=>{function I(){if(ee.forEach(function(Z){const $=Ge.get(Z).currentProgram;($===void 0||$.isReady())&&ee.delete(Z)}),ee.size===0){ie(A);return}setTimeout(I,10)}Ke.get("KHR_parallel_shader_compile")!==null?I():setTimeout(I,10)})};let Bs=null;function dl(A){Bs&&Bs(A)}function Fr(){Ri.stop()}function Fo(){Ri.start()}const Ri=new o0;Ri.setAnimationLoop(dl),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){Bs=A,_e.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},_e.addEventListener("sessionstart",Fr),_e.addEventListener("sessionend",Fo),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(A,X);const re=_e.enabled===!0&&_e.isPresenting===!0,ee=z!==null&&(Y===null||re)&&z.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(X),X=_e.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,X,Y),T=ce.get(A,M.length),T.init(X),T.state.textureUnits=qe.getTextureUnits(),M.push(T),He.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Le.setFromArrayCamera(X):Se.setFromProjectionMatrix(He,ri,X.reversedDepth),Ye=this.localClippingEnabled,Ve=oe.init(this.clippingPlanes,Ye),w=Re.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){const Z=E.xr.getDepthSensingMesh();Z!==null&&qi(Z,X,-1/0,E.sortObjects)}qi(A,X,0,E.sortObjects),w.finish(),U!==null&&U.updateLights(T.state.lightsArray),E.sortObjects===!0&&w.sort(ve,Ue),Pe=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Pe&&F.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&oe.beginShadows();const ie=T.state.shadowsArray;if(be.render(ie,A,X),Ve===!0&&oe.endShadows(),(ee&&z.hasRenderPass())===!1){const Z=w.opaque,se=w.transmissive;if(T.setupLights(),X.isArrayCamera){const $=X.cameras;if(se.length>0)for(let ue=0,Ee=$.length;ue<Ee;ue++){const Ie=$[ue];Hs(Z,se,A,Ie)}Pe&&F.render(A);for(let ue=0,Ee=$.length;ue<Ee;ue++){const Ie=$[ue];Ur(w,A,Ie,Ie.viewport)}}else se.length>0&&Hs(Z,se,A,X),Pe&&F.render(A),Ur(w,A,X)}Y!==null&&V===0&&(qe.updateMultisampleRenderTarget(Y),qe.updateRenderTargetMipmap(Y)),ee&&z.end(E),A.isScene===!0&&A.onAfterRender(E,A,X),Ae.resetDefaultState(),N=-1,q=null,M.pop(),M.length>0?(T=M[M.length-1],qe.setTextureUnits(T.state.textureUnits),Ve===!0&&oe.setGlobalState(E.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,U!==null&&U.renderEnd()};function qi(A,X,re,ee){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)re=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const Z=X.isArrayCamera?Le:Se;if(!A.frustumCulled||A.intersectsFrustum(Z)){ee&&Ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(He);const se=pe.update(A),$=A.material;$.visible&&w.push(A,se,$,re,Ze.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Z=X.isArrayCamera?Le:Se;if(!A.frustumCulled||A.intersectsFrustum(Z)){const se=pe.update(A),$=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ze.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Ze.copy(se.boundingSphere.center)),Ze.applyMatrix4(A.matrixWorld).applyMatrix4(He)),Array.isArray($)){const ue=se.groups;for(let Ee=0,Ie=ue.length;Ee<Ie;Ee++){const ge=ue[Ee],Be=$[ge.materialIndex];Be&&Be.visible&&w.push(A,se,Be,re,Ze.z,ge,X)}}else $.visible&&w.push(A,se,$,re,Ze.z,null,X)}}}const I=A.children;for(let Z=0,se=I.length;Z<se;Z++)qi(I[Z],X,re,ee)}function Ur(A,X,re,ee){const{opaque:ie,transmissive:I,transparent:Z}=A;T.setupLightsView(re),Ve===!0&&oe.setGlobalState(E.clippingPlanes,re),ee&&de.viewport(J.copy(ee)),ie.length>0&&Gs(ie,X,re),I.length>0&&Gs(I,X,re),Z.length>0&&Gs(Z,X,re),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Hs(A,X,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){const ge=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new sn(1,1,{generateMipmaps:!0,type:ge?Jn:Tn,minFilter:Zn,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const I=T.state.transmissionRenderTarget[ee.id],Z=ee.viewport||J;I.setSize(Z.z*E.transmissionResolutionScale,Z.w*E.transmissionResolutionScale);const se=E.getRenderTarget(),$=E.getActiveCubeFace(),ue=E.getActiveMipmapLevel();E.setRenderTarget(I),E.getClearColor(W),j=E.getClearAlpha(),j<1&&E.setClearColor(16777215,.5),E.clear(),Pe&&F.render(re);const Ee=E.toneMapping;E.toneMapping=Gi;const Ie=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),Ve===!0&&oe.setGlobalState(E.clippingPlanes,ee),Gs(A,re,ee),qe.updateMultisampleRenderTarget(I),qe.updateRenderTargetMipmap(I),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let Be=0,et=X.length;Be<et;Be++){const ut=X[Be],{object:Qe,geometry:at,material:Fe,group:Vt}=ut;if(Fe.side===dn&&Qe.layers.test(ee.layers)){const Mt=Fe.side;Fe.side=En,Fe.needsUpdate=!0,Uo(Qe,re,ee,at,Fe,Vt),Fe.side=Mt,Fe.needsUpdate=!0,ge=!0}}ge===!0&&(qe.updateMultisampleRenderTarget(I),qe.updateRenderTargetMipmap(I))}E.setRenderTarget(se,$,ue),E.setClearColor(W,j),Ie!==void 0&&(ee.viewport=Ie),E.toneMapping=Ee}function Gs(A,X,re){const ee=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,I=A.length;ie<I;ie++){const Z=A[ie],{object:se,geometry:$,group:ue}=Z;let Ee=Z.material;Ee.allowOverride===!0&&ee!==null&&(Ee=ee),se.layers.test(re.layers)&&Uo(se,X,re,$,Ee,ue)}}function Uo(A,X,re,ee,ie,I){U!==null&&ie.isNodeMaterial&&U.setObject(A,ie),A.onBeforeRender(E,X,re,ee,ie,I),A.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(E,X,re,ee,A,I),ie.transparent===!0&&ie.side===dn&&ie.forceSinglePass===!1?(ie.side=En,ie.needsUpdate=!0,E.renderBufferDirect(re,X,ee,ie,A,I),ie.side=oi,ie.needsUpdate=!0,E.renderBufferDirect(re,X,ee,ie,A,I),ie.side=dn):E.renderBufferDirect(re,X,ee,ie,A,I),A.onAfterRender(E,X,re,ee,ie,I)}function kr(A){let X=0;for(const re of A)re.texture!==null&&X++;return X}function Qn(A,X,re){X.isScene!==!0&&(X=rt);const ee=Ge.get(A),ie=T.state.lights,I=T.state.shadowsArray,Z=ie.state.version,se=le.getParameters(A,ie.state,I,X,re,T.state.lightProbeGridArray),$=le.getProgramCacheKey(se);let ue=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;const Ee=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=L.get(A.envMap||ee.environment,Ee),ee.envMapRotation=ee.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ue===void 0&&(A.addEventListener("dispose",gt),ue=new Map,ee.programs=ue,ee.programVariants=new Map);let Ie=ue.get($);if(Ie!==void 0){if(ee.currentProgram===Ie&&ee.lightsStateVersion===Z)return ko(A,se),Ie}else se.uniforms=le.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,re,se),A.onBeforeCompile(se,E),Ie=le.acquireProgram(se,$),ue.set($,Ie),ee.uniforms=se.uniforms;const ge=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ge.clippingPlanes=oe.uniform),ko(A,se),ee.needsLights=pl(A),ee.lightsStateVersion=Z,ee.needsLights&&(ge.ambientLightColor.value=ie.state.ambient,ge.lightProbe.value=ie.state.probe,ge.sunLights.value=ie.state.sun,ge.sunLightShadows.value=ie.state.sunShadow,ge.directionalLights.value=ie.state.directional,ge.directionalLightShadows.value=ie.state.directionalShadow,ge.spotLights.value=ie.state.spot,ge.spotLightShadows.value=ie.state.spotShadow,ge.rectAreaLights.value=ie.state.rectArea,ge.ltc_1.value=ie.state.rectAreaLTC1,ge.ltc_2.value=ie.state.rectAreaLTC2,ge.pointLights.value=ie.state.point,ge.pointLightShadows.value=ie.state.pointShadow,ge.hemisphereLights.value=ie.state.hemi,ge.sunShadowMatrix.value=ie.state.sunShadowMatrix,ge.sunShadowCascade.value=ie.state.sunShadowCascade,ge.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ge.spotLightMatrix.value=ie.state.spotLightMatrix,ge.spotLightMap.value=ie.state.spotLightMap,ge.pointShadowMatrix.value=ie.state.pointShadowMatrix),ee.numLightProbeGrids=kr(T.state.lightProbeGridArray),ee.currentProgram=Ie,ee.uniformsList=null,Ie}function hl(A,X,re,ee,ie){const I=Ge.get(A),Z=I.currentProgram.id+","+ee+","+ie;let se=I.programVariants.get(Z);return se===void 0?(se=Qn(A,X,re),I.programVariants.set(Z,se)):(I.currentProgram=se,I.uniformsList=null,I.outputColorSpace=ee,I.toneMapping=ie),se}function gs(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Ca.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ko(A,X){const re=Ge.get(A);re.outputColorSpace=X.outputColorSpace,re.batching=X.batching,re.batchingColor=X.batchingColor,re.instancing=X.instancing,re.instancingColor=X.instancingColor,re.instancingMorph=X.instancingMorph,re.skinning=X.skinning,re.morphTargets=X.morphTargets,re.morphNormals=X.morphNormals,re.morphColors=X.morphColors,re.morphTargetsCount=X.morphTargetsCount,re.numClippingPlanes=X.numClippingPlanes,re.numIntersection=X.numClipIntersection,re.vertexAlphas=X.vertexAlphas,re.vertexTangents=X.vertexTangents,re.toneMapping=X.toneMapping}function Bo(A,X,re,ee,ie){X.isScene!==!0&&(X=rt),qe.resetTextureUnits();const I=X.fog,Z=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,se=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:St.workingColorSpace,$=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,ue=L.get(ee.envMap||Z,$),Ee=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ie=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ge=!!re.morphAttributes.position,Be=!!re.morphAttributes.normal,et=!!re.morphAttributes.color;let ut=Gi;ee.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ut=E.toneMapping);const Qe=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,at=Qe!==void 0?Qe.length:0,Fe=Ge.get(ee),Vt=T.state.lights;if(Ve===!0&&(Ye===!0||A!==q)){const Nt=A===q&&ee.id===N;oe.setState(ee,A,Nt)}let Mt=!1,ui=!1;ee.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Vt.state.version||ie.isBatchedMesh&&Fe.batching===!1||!ie.isBatchedMesh&&Fe.batching===!0||ie.isBatchedMesh&&Fe.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Fe.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Fe.instancing===!1||!ie.isInstancedMesh&&Fe.instancing===!0||ie.isSkinnedMesh&&Fe.skinning===!1||!ie.isSkinnedMesh&&Fe.skinning===!0||ie.isInstancedMesh&&Fe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Fe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Fe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Fe.instancingMorph===!1&&ie.morphTexture!==null||Fe.envMap!==ue||ee.fog===!0&&Fe.fog!==I||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Ee||Fe.vertexTangents!==Ie||Fe.morphTargets!==ge||Fe.morphNormals!==Be||Fe.morphColors!==et||Fe.morphTargetsCount!==at||Fe.numLightProbeGrids!==kr(T.state.lightProbeGridArray)?Mt=!0:(Fe.outputColorSpace!==se||Fe.toneMapping!==ut)&&(ui=!0):(Mt=!0,Fe.__version=ee.version);let $t=Fe.currentProgram;(Mt===!0||ui===!0)&&($t=ui===!0?hl(ee,X,ie,se,ut):Qn(ee,X,ie),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,$t,Fe));let vs=!1,di=!1,Wn=!1;const Et=$t.getUniforms(),Kt=Fe.uniforms;if(de.useProgram($t.program)&&(vs=!0,di=!0,Wn=!0),ee.id!==N&&(N=ee.id,di=!0),vs||q!==A){de.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(B,"projectionMatrix",A.projectionMatrix),Et.setValue(B,"viewMatrix",A.matrixWorldInverse);const cn=Et.map.cameraPosition;cn!==void 0&&cn.setValue(B,st.setFromMatrixPosition(A.matrixWorld)),Xe.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,di=!0,Wn=!0)}if(Fe.needsLights&&(Vt.state.sunShadowMap.length>0&&Et.setValue(B,"sunShadowMap",Vt.state.sunShadowMap,qe),Vt.state.directionalShadowMap.length>0&&Et.setValue(B,"directionalShadowMap",Vt.state.directionalShadowMap,qe),Vt.state.spotShadowMap.length>0&&Et.setValue(B,"spotShadowMap",Vt.state.spotShadowMap,qe),Vt.state.pointShadowMap.length>0&&Et.setValue(B,"pointShadowMap",Vt.state.pointShadowMap,qe)),ie.isSkinnedMesh){Et.setOptional(B,ie,"bindMatrix"),Et.setOptional(B,ie,"bindMatrixInverse");const Nt=ie.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Et.setValue(B,"boneTexture",Nt.boneTexture,qe))}ie.isBatchedMesh&&(Et.setOptional(B,ie,"batchingTexture"),Et.setValue(B,"batchingTexture",ie._matricesTexture,qe),Et.setOptional(B,ie,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",ie._indirectTexture,qe),Et.setOptional(B,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",ie._colorsTexture,qe));const Mn=re.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&fe.update(ie,re,$t),(di||Fe.receiveShadow!==ie.receiveShadow)&&(Fe.receiveShadow=ie.receiveShadow,Et.setValue(B,"receiveShadow",ie.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(Kt.envMapIntensity.value=X.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=W3()),di){if(Et.setValue(B,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&Vs(Kt,Wn),I&&ee.fog===!0&&Te.refreshFogUniforms(Kt,I),Te.refreshMaterialUniforms(Kt,ee,Q,ne,T.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){const Nt=b;let cn=0;for(const Pi of T.state.lightProbeGridArray)Pi.texture!==null&&(Nt.textures[cn]=Pi.texture,Nt.min[cn]=Pi.boundingBox.min,Nt.max[cn]=Pi.boundingBox.max,Nt.resolution[cn]=Pi.resolution,cn++);for(const Pi in Nt)Nt[Pi].length=cn;Kt.probesSH.value=Nt.textures,Kt.probesMin.value=Nt.min,Kt.probesMax.value=Nt.max,Kt.probesResolution.value=Nt.resolution}Ca.upload(B,gs(Fe),Kt,qe)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ca.upload(B,gs(Fe),Kt,qe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(B,"center",ie.center),Et.setValue(B,"modelViewMatrix",ie.modelViewMatrix),Et.setValue(B,"normalMatrix",ie.normalMatrix),Et.setValue(B,"modelMatrix",ie.matrixWorld),ee.uniformsGroups!==void 0){const Nt=ee.uniformsGroups;for(let cn=0,Pi=Nt.length;cn<Pi;cn++){const Qf=Nt[cn];We.update(Qf,$t),We.bind(Qf,$t)}}return $t}function Vs(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function pl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,X,re){const ee=Ge.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=X,Ge.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const re=Ge.get(A);re.__webglFramebuffer=X,re.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,re=0){Y=A,H=X,V=re;let ee=null,ie=!1,I=!1;if(A){const se=Ge.get(A);if(se.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,se.__webglFramebuffer),J.copy(A.viewport),he.copy(A.scissor),me=A.scissorTest,de.viewport(J),de.scissor(he),de.setScissorTest(me),N=-1;return}else if(se.__webglFramebuffer===void 0)qe.setupRenderTarget(A);else if(se.__hasExternalTextures)qe.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ee=A.depthTexture;if(se.__boundDepthTexture!==Ee){if(Ee!==null&&Ge.has(Ee)&&(A.width!==Ee.image.width||A.height!==Ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(A)}}const $=A.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(I=!0);const ue=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ue[X])?ee=ue[X][re]:ee=ue[X],ie=!0):A.samples>0&&qe.useMultisampledRTT(A)===!1?ee=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(ue)?ee=ue[re]:ee=ue,J.copy(A.viewport),he.copy(A.scissor),me=A.scissorTest}else J.copy(te).multiplyScalar(Q).floor(),he.copy(xe).multiplyScalar(Q).floor(),me=Ce;if(re!==0&&(ee=C),de.bindFramebuffer(B.FRAMEBUFFER,ee)&&de.drawBuffers(A,ee),de.viewport(J),de.scissor(he),de.setScissorTest(me),ie){const se=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,se.__webglTexture,re)}else if(I){const se=X;for(let $=0;$<A.textures.length;$++){const ue=Ge.get(A.textures[$]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$,ue.__webglTexture,re,se)}}else if(A!==null&&re!==0){const se=Ge.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,se.__webglTexture,re)}N=-1};function Ho(A){const X=Ge.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Xe.textureFormatReadable(A.format),X.__typeReadable=Xe.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,re,ee,ie,I,Z,se=0){if(!(A&&A.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Z!==void 0&&($=$[Z],Array.isArray($)&&($=$[0])),$){de.bindFramebuffer(B.FRAMEBUFFER,$);try{const ue=A.textures[se],Ee=ue.format,Ie=ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+se);const ge=Ho(ue);if(ge.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ee&&re>=0&&re<=A.height-ie&&B.readPixels(X,re,ee,ie,we.convert(Ee),we.convert(Ie),I)}finally{const ue=Y!==null?Ge.get(Y).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(A,X,re,ee,ie,I,Z,se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Z!==void 0&&($=$[Z],Array.isArray($)&&($=$[0])),$)if(X>=0&&X<=A.width-ee&&re>=0&&re<=A.height-ie){de.bindFramebuffer(B.FRAMEBUFFER,$);const ue=A.textures[se],Ee=ue.format,Ie=ue.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+se);const ge=Ho(ue);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Be=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.bufferData(B.PIXEL_PACK_BUFFER,I.byteLength,B.STREAM_READ),B.readPixels(X,re,ee,ie,we.convert(Ee),we.convert(Ie),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const et=Y!==null?Ge.get(Y).__webglFramebuffer:null;de.bindFramebuffer(B.FRAMEBUFFER,et);const ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bm(B,ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Be),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,I),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Be),B.deleteSync(ut),I}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,re=0){const ee=Math.pow(2,-re),ie=Math.floor(A.image.width*ee),I=Math.floor(A.image.height*ee),Z=X!==null?X.x:0,se=X!==null?X.y:0;qe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,re,0,0,Z,se,ie,I),de.unbindTexture()},this.copyTextureToTexture=function(A,X,re=null,ee=null,ie=0,I=0){let Z,se,$,ue,Ee,Ie,ge,Be,et;const ut=A.isCompressedTexture?A.mipmaps[I]:A.image;if(re!==null)Z=re.max.x-re.min.x,se=re.max.y-re.min.y,$=re.isBox3?re.max.z-re.min.z:1,ue=re.min.x,Ee=re.min.y,Ie=re.isBox3?re.min.z:0;else{const Et=Math.pow(2,-ie);Z=Math.floor(ut.width*Et),se=Math.floor(ut.height*Et),A.isDataArrayTexture?$=ut.depth:A.isData3DTexture?$=Math.floor(ut.depth*Et):$=1,ue=0,Ee=0,Ie=0}ee!==null?(ge=ee.x,Be=ee.y,et=ee.z):(ge=0,Be=0,et=0);const Qe=we.convert(X.format),at=we.convert(X.type);let Fe;X.isData3DTexture?(qe.setTexture3D(X,0),Fe=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(qe.setTexture2DArray(X,0),Fe=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(X,0),Fe=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const Vt=de.getParameter(B.UNPACK_ROW_LENGTH),Mt=de.getParameter(B.UNPACK_IMAGE_HEIGHT),ui=de.getParameter(B.UNPACK_SKIP_PIXELS),$t=de.getParameter(B.UNPACK_SKIP_ROWS),vs=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,ut.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ut.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,ue),de.pixelStorei(B.UNPACK_SKIP_ROWS,Ee),de.pixelStorei(B.UNPACK_SKIP_IMAGES,Ie);const di=A.isDataArrayTexture||A.isData3DTexture,Wn=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const Et=Ge.get(A),Kt=Ge.get(X),Mn=Ge.get(Et.__renderTarget),Nt=Ge.get(Kt.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let cn=0;cn<$;cn++)di&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,ie,Ie+cn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.get(X).__webglTexture,I,et+cn)),B.blitFramebuffer(ue,Ee,ue+Z,Ee+se,ge,Be,ge+Z,Be+se,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||Ge.has(A)){const Et=Ge.get(A),Kt=Ge.get(X);de.bindFramebuffer(B.READ_FRAMEBUFFER,R),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,D);for(let Mn=0;Mn<$;Mn++)di?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.__webglTexture,ie,Ie+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,ie),Wn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.__webglTexture,I,et+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Kt.__webglTexture,I),ie!==0?B.blitFramebuffer(ue,Ee,ue+Z,Ee+se,ge,Be,ge+Z,Be+se,B.COLOR_BUFFER_BIT,B.NEAREST):Wn?B.copyTexSubImage3D(Fe,I,ge,Be,et+Mn,ue,Ee,Z,se):B.copyTexSubImage2D(Fe,I,ge,Be,ue,Ee,Z,se);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Wn?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Fe,I,ge,Be,et,Z,se,$,Qe,at,ut.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Fe,I,ge,Be,et,Z,se,$,Qe,ut.data):B.texSubImage3D(Fe,I,ge,Be,et,Z,se,$,Qe,at,ut):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,I,ge,Be,Z,se,Qe,at,ut.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,I,ge,Be,ut.width,ut.height,Qe,ut.data):B.texSubImage2D(B.TEXTURE_2D,I,ge,Be,Z,se,Qe,at,ut);de.pixelStorei(B.UNPACK_ROW_LENGTH,Vt),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),de.pixelStorei(B.UNPACK_SKIP_PIXELS,ui),de.pixelStorei(B.UNPACK_SKIP_ROWS,$t),de.pixelStorei(B.UNPACK_SKIP_IMAGES,vs),I===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&B.generateMipmap(Fe),de.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qe.setTextureCube(A,0):A.isData3DTexture?qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qe.setTexture2DArray(A,0):qe.setTexture2D(A,0),de.unbindTexture()},this.resetState=function(){H=0,V=0,Y=null,de.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}function yd(i,e){if(e===lm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xc||e===Oh){let t=i.getIndex();if(t===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Xc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function v0(i){const e=new Map,t=new Map,n=i.clone();return x0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function x0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)x0(i.children[n],e.children[n],t)}class y0 extends Dr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new J3(t)}),this.register(function(t){return new K3(t)}),this.register(function(t){return new Q3(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new ly(t)}),this.register(function(t){return new cy(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new j3(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new $3(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new Z3(t)}),this.register(function(t){return new bd(t,yt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new bd(t,yt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fy(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=uo.extractUrlBase(e);o=uo.resolveURL(l,this.path)}else o=uo.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new i0(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(f){t(f),r.manager.itemEnd(e)},a)}catch(f){a(f)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===b0){try{o[yt.KHR_BINARY_GLTF]=new uy(e)}catch(d){s&&s(d);return}r=JSON.parse(o[yt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Ty(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const d=this.pluginCallbacks[f](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){const d=r.extensionsUsed[f],u=r.extensionsRequired||[];switch(d){case yt.KHR_MATERIALS_UNLIT:o[d]=new Y3;break;case yt.KHR_DRACO_MESH_COMPRESSION:o[d]=new dy(r,this.dracoLoader);break;case yt.KHR_TEXTURE_TRANSFORM:o[d]=new hy;break;case yt.KHR_MESH_QUANTIZATION:o[d]=new py;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function q3(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function jt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const yt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Z3{constructor(e){this.parser=e,this.name=yt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const f=new ht(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],Vn);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bg(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ug(f),l.distance=d;break;case"spot":l=new zg(f),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),gi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Y3{constructor(){this.name=yt.KHR_MATERIALS_UNLIT}getMaterialType(){return os}extendParams(e,t,n){const s=[];e.color=new ht(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,pn))}return Promise.all(s)}}class j3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class J3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ct(r,r)}return Promise.all(s)}}class K3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class Q3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class $3{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class ey{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SHEEN}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new ht(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,pn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class ty{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class ny{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_VOLUME}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ht().setRGB(r[0],r[1],r[2],Vn),Promise.all(s)}}class iy{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_IOR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class sy{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new ht().setRGB(r[0],r[1],r[2],Vn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,pn)),Promise.all(s)}}class ry{constructor(e){this.parser=e,this.name=yt.EXT_MATERIALS_BUMP}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class oy{constructor(e){this.parser=e,this.name=yt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return jt(this.parser,e,this.name)!==null?ci:null}extendMaterialParams(e,t){const n=jt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class ay{constructor(e){this.parser=e,this.name=yt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class ly{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class cy{constructor(e){this.parser=e,this.name=yt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class bd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,f=s.count,d=s.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,d,u,s.mode,s.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(f*d);return o.decodeGltfBuffer(new Uint8Array(h),f,d,u,s.mode,s.filter),h})})}else return null}}class fy{constructor(e){this.name=yt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==qn.TRIANGLES&&l.mode!==qn.TRIANGLE_STRIP&&l.mode!==qn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(f=>(c[l]=f,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const f=l.pop(),d=f.isGroup?f.children:[f],u=l[0].count,h=[];for(const p of d){const v=new Oe,m=new O,g=new Tt,y=new O(1,1,1),S=new Do(p.geometry,p.material,u);for(let w=0;w<u;w++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,w),c.SCALE&&y.fromBufferAttribute(c.SCALE,w),S.setMatrixAt(w,v.compose(m,g,y));let b=null;for(const w in c)if(w==="_COLOR_0"){const T=c[w];S.instanceColor=new Ds(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(b===null){const x=S.geometry;b=new ln,b.name=x.name;for(const M in x.attributes)b.setAttribute(M,x.attributes[M]);for(const M in x.morphAttributes)b.morphAttributes[M]=x.morphAttributes[M];x.index!==null&&b.setIndex(x.index),b.morphTargetsRelative=x.morphTargetsRelative;for(const M of x.groups)b.addGroup(M.start,M.count,M.materialIndex);x.boundingBox!==null&&(b.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(b.boundingSphere=x.boundingSphere.clone()),b.drawRange.start=x.drawRange.start,b.drawRange.count=x.drawRange.count,b.userData=Object.assign({},x.userData),S.geometry=b}const T=c[w];b.setAttribute(w,new Ds(T.array,T.itemSize,T.normalized))}Xt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),h.push(S)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}}const b0="glTF",jr=12,Md={JSON:1313821514,BIN:5130562};class uy{constructor(e){this.name=yt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==b0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-jr,r=new DataView(e,jr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Md.JSON){const l=new Uint8Array(e,jr+o,a);this.content=n.decode(l)}else if(c===Md.BIN){const l=jr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class dy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=yt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const f in o){const d=Jc[f]||f.toLowerCase();a[d]=o[f]}for(const f in e.attributes){const d=Jc[f]||f.toLowerCase();if(o[f]!==void 0){const u=n.accessors[e.attributes[f]],h=vr[u.componentType];l[d]=h.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(f){return new Promise(function(d,u){s.decodeDracoFile(f,function(h){for(const p in h.attributes){const v=h.attributes[p],m=c[p];m!==void 0&&(v.normalized=m)}d(h)},a,l,Vn,u)})})}}class hy{constructor(){this.name=yt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class py{constructor(){this.name=yt.KHR_MESH_QUANTIZATION}}class M0 extends Lr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,f=s-t,d=(n-t)/f,u=d*d,h=u*d,p=e*l,v=p-l,m=-2*h+3*u,g=h-u,y=1-m,S=g-u+d;for(let b=0;b!==a;b++){const w=o[v+b+a],T=o[v+b+c]*f,x=o[p+b+a],M=o[p+b]*f;r[b]=y*w+S*T+m*x+g*M}return r}}const my=new Tt;class gy extends M0{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return my.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sd={9728:nn,9729:Wt,9984:Ph,9985:Ea,9986:to,9987:Zn},wd={33071:Si,33648:ka,10497:Cs},ql={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vy={CUBICSPLINE:void 0,LINEAR:Mo,STEP:bo},Zl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function xy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Cf({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),i.DefaultMaterial}function Ss(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function gi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function yy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,f=e.length;l<f;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,f=e.length;l<f;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(u)}if(s){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const f=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=f),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function by(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function My(i){let e;const t=i.extensions&&i.extensions[yt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yl(t.attributes):e=i.indices+":"+Yl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Yl(i.targets[n]);return e}function Yl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Kc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Sy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wy=new Oe;class Ty{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new q3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new s0(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Hg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new i0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ss(r,a,s),gi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,f]of o.children.entries())r(f,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[yt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(uo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=ql[s.type],a=vr[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new _t(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ql[s.type],l=vr[s.componentType],f=l.BYTES_PER_ELEMENT,d=f*c,u=s.byteOffset||0,h=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let v,m;if(h&&h!==d){const g=Math.floor(u/h),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let S=t.cache.get(y);S||(v=new l(a,g*h,s.count*h/f),S=new eg(v,h/f),t.cache.add(y,S)),m=new Tf(S,c,u%h/f,p)}else a===null?v=new l(s.count*c):v=new l(a,u,s.count*c),m=new _t(v,c,p);if(s.sparse!==void 0){const g=ql.SCALAR,y=vr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,w=new y(o[1],S,s.sparse.count*g),T=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new _t(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,M=w.length;x<M;x++){const z=w[x];if(m.setX(z,T[x*c]),c>=2&&m.setY(z,T[x*c+1]),c>=3&&m.setZ(z,T[x*c+2]),c>=4&&m.setW(z,T[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||a.name||"",f.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(f.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return f.magFilter=Sd[u.magFilter]||Wt,f.minFilter=Sd[u.minFilter]||Zn,f.wrapS=wd[u.wrapS]||Cs,f.wrapT=wd[u.wrapT]||Cs,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==nn&&f.minFilter!==Wt,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1,f;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)f=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(h,p){t.parse(u,h,p)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const h=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(c).then(function(u){return new Promise(function(h,p){let v=h;t.isImageBitmapLoader===!0&&(v=function(m){const g=new rn(m);g.needsUpdate=!0,h(g)}),t.load(uo.resolveURL(u,r.path),v,void 0,p)})})}const d=f.then(function(u){return l===!0&&a.revokeObjectURL(c),gi(u,o),u.userData.mimeType=o.mimeType||Sy(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[yt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[yt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[yt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Yh,Ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Zh,Ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Cf}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[yt.KHR_MATERIALS_UNLIT]){const d=s[yt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{const d=r.pbrMetallicRoughness||{};if(a.color=new ht(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Vn),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,pn)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=dn);const f=r.alphaMode||Zl.OPAQUE;if(f===Zl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,f===Zl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==os&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ct(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==os&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==os){const d=r.emissiveFactor;a.emissive=new ht().setRGB(d[0],d[1],d[2],Vn)}return r.emissiveTexture!==void 0&&o!==os&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pn)),Promise.all(l).then(function(){const d=new o(a);return r.name&&(d.name=r.name),gi(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ss(s,d,r),d})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[yt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Td(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],f=My(l),d=s[f];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[yt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Td(new ln,l,t),l.mode===qn.TRIANGLE_STRIP?u=u.then(h=>yd(h,Oh)):l.mode===qn.TRIANGLE_FAN&&(u=u.then(h=>yd(h,Xc))),s[f]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const f=o[c].material===void 0?xy(this.cache):this.getDependency("material",o[c].material);a.push(f)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){const l=c.slice(0,c.length-1),f=c[c.length-1],d=[];for(let h=0,p=f.length;h<p;h++){const v=f[h],m=o[h];let g;const y=l[h];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0){const S=r.isSkinnedMesh===!0,b=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&b?new og(v,y):new Pt(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===qn.LINES)g=new fg(v,y);else if(m.mode===qn.LINE_STRIP)g=new Rf(v,y);else if(m.mode===qn.LINE_LOOP)g=new ug(v,y);else if(m.mode===qn.POINTS)g=new jh(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&by(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),gi(g,r),m.extensions&&Ss(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let h=0,p=d.length;h<p;h++)t.associations.set(d[h],{meshes:e,primitives:h});if(d.length===1)return r.extensions&&Ss(s,d[0],r),d[0];const u=new Hn;r.extensions&&Ss(s,u,r),t.associations.set(u,{meshes:e});for(let h=0,p=d.length;h<p;h++)u.add(d[h]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Fm.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ol(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),gi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,f=o.length;l<f;l++){const d=o[l];if(d){a.push(d);const u=new Oe;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ef(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],f=[];for(let d=0,u=s.channels.length;d<u;d++){const h=s.channels[d],p=s.samplers[h.sampler],v=h.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",y)),l.push(p),f.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(f)]).then(function(d){const u=d[0],h=d[1],p=d[2],v=d[3],m=d[4],g=[];for(let S=0,b=u.length;S<b;S++){const w=u[S],T=h[S],x=p[S],M=v[S],z=m[S];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const E=n._createAnimationTracks(w,T,x,M,z);if(E)for(let P=0;P<E.length;P++)g.push(E[P])}const y=new Rg(r,void 0,g);return gi(y,s),y})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,f=a.length;l<f;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const f=l[0],d=l[1],u=l[2];u!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(u,wy)});for(let h=0,p=d.length;h<p;h++)f.add(d[h]);if(f.userData.pivot!==void 0&&d.length>0){const h=f.userData.pivot,p=d[0];f.pivot=new O().fromArray(h),f.position.x-=h[0],f.position.y-=h[1],f.position.z-=h[2],p.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let f;if(r.isBone===!0?f=new qh:l.length>1?f=new Hn:l.length===1?f=l[0]:f=new Xt,f!==l[0])for(let d=0,u=l.length;d<u;d++)f.add(l[d]);if(r.name&&(f.userData.name=r.name,f.name=o),gi(f,r),r.extensions&&Ss(n,f,r),r.matrix!==void 0){const d=new Oe;d.fromArray(r.matrix),f.applyMatrix4(d)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const d=s.associations.get(f);s.associations.set(f,{...d})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Hn;n.name&&(r.name=s.createUniqueName(n.name)),gi(r,n),n.extensions&&Ss(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let f=0,d=c.length;f<d;f++){const u=c[f];u.parent!==null?r.add(v0(u)):r.add(u)}const l=f=>{const d=new Map;for(const[u,h]of s.associations)(u instanceof Ti||u instanceof rn)&&d.set(u,h);return f.traverse(u=>{const h=s.associations.get(u);h!=null&&d.set(u,h)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];function l(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}Qi[r.path]===Qi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let f;switch(Qi[r.path]){case Qi.weights:f=To;break;case Qi.rotation:f=_o;break;case Qi.translation:case Qi.scale:f=qa;break;default:switch(n.itemSize){case 1:f=To;break;case 2:case 3:default:f=qa;break}break}const d=s.interpolation!==void 0?vy[s.interpolation]:Mo,u=this._getArrayFromAccessor(n);for(let h=0,p=c.length;h<p;h++){const v=new f(c[h]+"."+Qi[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Kc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof _o?gy:M0;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _y(i,e,t){const n=e.attributes,s=new gn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){const f=Kc(vr[a.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new O,c=new O;for(let l=0,f=r.length;l<f;l++){const d=r[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],h=u.min,p=u.max;if(h!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(p[2]))),u.normalized){const v=Kc(vr[u.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Kn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Td(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Jc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==Vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),gi(i,e),_y(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?yy(i,e.targets,t):i})}const qt={x:-Math.sin(On)*$f,y:Ut,z:Math.cos(On)*$f,pitch:0,yaw:-On},ga=1.856,Is=-.242,Os=lt/2,An=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),cs=(i,e,t)=>({x:ye(i.x,e.x,t),z:ye(i.z,e.z,t)});function _d(i,e=0){return{...nl(i,nt(e,-1.12,1.12),Ut,Ht-.851),yaw:-i*On,pitch:-.291}}function Qc(i){return{x:-.136,y:Ut,z:i*Os,yaw:-Math.PI/2,pitch:-.372}}function S0(i){return{x:-.406,y:Ut,z:i*Os,yaw:Math.PI/2,pitch:-.129}}function Ya(i,e){return{x:e?-.61:.792,y:Ut,z:i*Os+Cn,yaw:e?Math.PI/2:-Math.PI/2,pitch:e?-.406:-.172}}function jl(i,e=!1){const t=Math.atan2(i.x,i.z),n=Gt(qt.yaw,t),s=(n<0?-1:1)*.32*(1-G(Math.abs(n),.012,.55)),r=t+s,o=(tt-.102)/Rs(Math.sin(r),Math.cos(r));return{x:o*Math.sin(r),z:o*Math.cos(r),y:e?Ut+.043:Ut-.12,yaw:r,pitch:e?1.336:-1.306}}const Ey=(i,e,t)=>({...i,yaw:i.yaw+e,pitch:nt(i.pitch+t,-1.47,1.45)});function Na({x:i,z:e},t=.155){const n=e-Math.round(e/lt)*lt,s=Math.abs(n);if(s>Ia)return i<-.95+t||i>.93-t?!1:Math.hypot(i-jn,Os-s)>In+t;const r=Rs(i,n);return r>=tt+t&&r<=Ht-t}function Ay(i,e,t){const n=t*Math.cos(i.yaw)-e*Math.sin(i.yaw),s=-e*Math.cos(i.yaw)-t*Math.sin(i.yaw),r=Math.ceil(Math.hypot(n,s)/.045),o={...i};for(let a=0;a<r;a++){const c={x:o.x+n/r,z:o.z+s/r};if(Na(c,.211))Object.assign(o,c);else if(Na({x:c.x,z:o.z},.211))o.x=c.x;else if(Na({x:o.x,z:c.z},.211))o.z=c.z;else break}return o}function Ry(i,e){const t=An(i,e);if(t<.001)return[i,e];const n=nt(((i.x-e.x)*i.x+(i.z-e.z)*i.z)/(t*t)),s=cs(i,e,n);if(Math.hypot(s.x,s.z)>=ga)return[i,e];const r=Math.atan2(i.x,i.z),o=Math.atan2(e.x,e.z),a=Gt(r,o),c=Math.sign(a),l=p=>Math.acos(Math.min(1,ga/Math.hypot(p.x,p.z))),f=r+l(i)*c,d=r+a-l(e)*c,u=Math.ceil(Math.abs(f-d)*21)+1,h=[i];for(let p=0;p<=u;p++){const v=ye(f,d,p/u);h.push({x:Math.sin(v)*ga,z:Math.cos(v)*ga})}return h.push(e),h}function ja(i,e){const t=l=>Math.abs(l.z)>2.36?Math.sign(l.z):0,n=l=>({x:Is,z:l*2.19}),s=l=>({x:Is,z:l.z}),r=t(i),o=t(e),a=r?[i,s(i),n(r)]:[i],c=o?[n(o),s(e),e]:[e];if(r&&o&&r===o){const l=e.x-i.x,f=e.z-i.z,d=nt(((jn-i.x)*l+(r*Os-i.z)*f)/(l*l+f*f||1)),u=cs(i,e,d);return Math.hypot(jn-u.x,r*Os-u.z)>=In+.154?[i,e]:[i,s(i),s(e),e]}return[...a.slice(0,-1),...Ry(a.at(-1),c[0]),...c.slice(1)]}function Ff(i){let e=i.filter((r,o)=>!o||An(i[o-1],r)>1e-5);for(let r=0;r<4;r++){const o=[e[0]];for(let a=1;a<e.length;a++){const c=e[a-1],l=e[a],f=Math.min(.25,.32/An(c,l));o.push(cs(c,l,f),cs(c,l,1-f))}o.push(e.at(-1)),e=o}const t=[0];for(let r=1;r<e.length;r++)t.push(t.at(-1)+An(e[r-1],e[r]));const n=t.at(-1);function s(r){let o=0,a=e.length-1;const c=nt(r)*n;for(;o+1<a;){const l=o+a>>1;t[l]<c?o=l:a=l}return cs(e[o],e[a],(c-t[o])/(t[a]-t[o]||1))}return{at:s,length:n}}const w0=.17;function T0(i,e,t,n=.29,s=1){const r=.0246+t*.092-.122*Math.sin(n)-(.044+.021*t)*s,o=.033+t*(.024+.026*s)+.122*Math.cos(n),a=Math.sin(e),c=Math.cos(e);return{x:i.x-c*r+a*o,z:i.z+a*r+c*o,yaw:e+t*w0*s,lift:0,pitch:0}}const Ed=[[0,.073],[.124,.058],[.196,.041]],_0=i=>4*i*(1-i);function Py(i,e,t,n){const s=Gt(i.yaw,t.yaw),r=(v,m)=>({x:v.x-m*Math.sin(v.yaw),z:v.z-m*Math.cos(v.yaw)}),o=r(i,.072),a=r(t,.072),c=An(o,a);if(!c)return{x:0,z:0};let l=(a.z-o.z)/c,f=(o.x-a.x)/c;n*(-Math.cos(e.yaw)*l+Math.sin(e.yaw)*f)<0&&(l=-l,f=-f);const d=Ed.map(([v,m])=>({...r(e,v),r:m}));let u=0,h=0;for(let v=1;v<20;v++){const m=v/20,g=_0(m),y=i.yaw+s*m,S=Math.sin(y),b=Math.cos(y),w=cs(i,t,m);for(const[T,x]of Ed)for(const M of d){const z=w.x-T*S-M.x,E=w.z-T*b-M.z,P=(x+M.r)**2-(E*l-z*f)**2;if(P<=0)continue;const U=z*l+E*f,C=Math.sqrt(P);u=Math.max(u,(C-U)/g),h=Math.max(h,(C+U)/g)}}const p=nt(u>h+.09?-h:u,-.28,.28);return{x:l*p,z:f*p}}function Ad(i,e,t){const n=i.length-1,s=c=>(c+t)%2?-1:1,r=Array.from({length:n+2},(c,l)=>{const f=l-1;if(f<1)return e(0,s(f));if(f>=n-1)return e(1,s(f));const d=e(i[f],s(f)),u=e(i[f+1],s(f)),h=Gt(d.yaw,u.yaw),p=d.yaw+.5*h,v=.054*s(f)*G(Math.abs(h),.55,1.21),m=cs(d,u,.5);return{x:m.x-Math.cos(p)*v,z:m.z+Math.sin(p)*v,yaw:p,lift:0,pitch:0}});for(let c=2;c<=n;c++){const l=r[c-1],f=r[c],d=l.yaw+.5*Gt(l.yaw,f.yaw),u=-s(c)*Math.cos(d),h=s(c)*Math.sin(d),p=(l.x-f.x)*u+(l.z-f.z)*h,v=nt(p-.465,0,.186)*(c>2&&c<n?.5:1);c>2&&(l.x-=u*v,l.z-=h*v),c<n&&(f.x+=u*v,f.z+=h*v)}const o=Array.from({length:n},(c,l)=>Py(r[l],r[l+1],r[l+2],-s(l)));let a=0;for(const{x:c,z:l}of o)a+=c*c+l*l;for(let c=1;c<r.length;c++){const l=r[c-1],f=r[c],d=l.yaw+.5*Gt(l.yaw,f.yaw),u=s(c)*(-(l.x-f.x)*Math.cos(d)+(l.z-f.z)*Math.sin(d));a+=Math.min(0,u-.068)**2+8*Math.min(0,An(l,f)-.153)**2+.47*Math.max(0,u-.47)**2}return{prints:r,lead:t,arcs:o,cost:a}}function Rd(i,e,t,n){const s=c=>i*ye(c,t(c)/e,.23),r=Array.from({length:i+1},(c,l)=>{if(l===0)return 0;if(l===i)return 1;let f=0,d=1;for(let u=0;u<14;u++){const h=(f+d)/2;s(h)>l?d=h:f=h}return(f+d)/2}),o=Ad(r,n,1),a=Ad(r,n,0);return{...a.cost<o.cost?a:o,phase:s,last:i-1}}function Ly(i,e,t,n){const s=Math.max(2,Math.ceil(Math.max(i/.43,e/.6+1.12)));let r=Rd(s,e,t,n);if(s>3&&r.cost>.025){const d=Rd(s-1,e,t,n);d.cost<r.cost*.86&&(r=d)}const{prints:o,lead:a,arcs:c,phase:l,last:f}=r;return d=>{const u=l(nt(d)),h=Math.min(f,Math.floor(u)),p=nt((u-h-.012)/.976),v=br(p),m=o[h+1],g=o[h],y=o[h+2],S=G(An(g,y),.02,.72),b=Math.sin(Math.PI*p)**1.32*S,w={...cs(g,y,v),yaw:g.yaw+Gt(g.yaw,y.yaw)*v,lift:b,pitch:b*(.279-.413*v)},T=_0(v);w.x+=c[h].x*T,w.z+=c[h].z*T;const x=(h+a)%2?[w,m]:[m,w],M=ye(An(g,m),An(m,y),v);return{feet:x,phase:Math.PI*(u+a),span:M}}}function sr(i,e){const t=Rs(i.x,i.z),n=Rs(e.x,e.z),s=t<tt&&n<tt,r=s?i.y>e.y:t<n,[o,a]=r?[e,i]:[i,e],c=Gt(o.yaw,a.yaw),l=Math.atan2(o.x,o.z),f=Math.cos(l),d=-Math.sin(l),u=(a.x-o.x)*f+(a.z-o.z)*d,h=1-G(Math.hypot(o.x,o.z),1.58,1.91);return{seconds:Math.max(1.12,.32+An(i,e)/1.42,Math.hypot(c,e.pitch-i.pitch)*.51),sample(v){if(v<=0)return i;if(v>=1)return e;const m=r?1-v:v,g=s?G(m,0,.66):G(m,.151+.145*h,1),y=G(m,0,.919),S=s?G(m,.355,1):G(m,0,.622-.062*h),b=u*(G(m,0,.619)-g);return{x:ye(o.x,a.x,g)+b*f,z:ye(o.z,a.z,g)+b*d,y:ye(o.y,a.y,S),pitch:ye(o.pitch,a.pitch,y),yaw:o.yaw+c*y}}}}function E0(i,e){const t=nt(i);return t<e?t*t/(2*e*(1-e)):t>1-e?1-(1-t)**2/(2*e*(1-e)):(t-e/2)/(1-e)}function Pd(i){if(Math.abs(i.z)<2.36)return!1;const e=Math.sign(i.z);return[S0(e),Ya(e,!0),Ya(e,!1)].some(t=>An(i,t)<.025)}function A0(i,e,t){const n=t*Math.max(Os,t*i.z),s=ja(i,{x:Is,z:n}),r=ja({x:Is,z:n-t*lt},e);return[...s,...r.slice(1).map(o=>({x:o.x,z:o.z+t*lt}))]}function Cy(i,e){return R0(i,{...qt,z:qt.z+e*lt},e)}function R0(i,e,t=0){const n=Math.sign(e.z-i.z),s=n>0?Math.PI:0,r=Math.abs(i.z-e.z)>.84,o=r&&Pd(i),a=r&&Pd(e),c=t?qt:e,l=Math.abs(i.z)<2.36,f=Math.abs(c.z)<2.36,d=W=>W.x<-.6?-.113:.06,u=o?{x:d(i)-.084,z:i.z+n*.231}:i,h=a?{x:d(e),z:e.z-n*.56}:e,p=t?A0(u,c,t):ja(u,h);a&&(p.length>2&&p.at(-2).z===h.z&&p.splice(-2,1),p.push({x:h.x,z:e.z},e)),o&&p.unshift(i);const{at:v,length:m}=Ff(p),g=o&&a&&Math.abs(i.z-e.z)<2.1,y=t?1.21:a?1.17:.641,S=o?.772:.519,b=(W,j)=>Math.atan2(W.x-j.x,W.z-j.z),w=g?s+Gt(s,e.yaw)*.298:s,T=r?Gt(i.yaw,w):Gt(i.yaw,e.yaw),x=r?Gt(w,e.yaw):0,M=.432*Math.abs(T),z=.432*Math.abs(x),E=Math.max(M+z+.107,g?1.78:.7,.5*(S+y)+m/(1.68+.606*G(m,2,6)),Math.abs(Gt(i.yaw,e.yaw))*.436),P=Math.min(.42,S/E),U=Math.min(.479,y/E),C=1-(P+U)/2;function R(W){if(W<=0)return 0;if(W>=1)return m;const j=W,k=j<P?j*j/(2*P):j>1-U?C-(1-j)*(1-j)/(2*U):j-P/2;return m*k/C}const D=l?Math.min(2.33,.63+An(i,{x:Is,z:2.25*n})*.423):.815,H=f?Math.min(2.39,.71+An(c,{x:Is,z:-2.25*n})*.471):1.087,V=Math.max(M,Math.min(D,E-z-.077,E*(l?.721:.494))),Y=a?Math.min(g?.225:.246,E-V-z-.024):.043,N=Math.max(z,Math.min(H,E-V-Y-.019));function q(W){if(!r)return i.yaw+T*br(W);const j=i.yaw+T*G(W*E,0,V),k=G(W*E,E-N-Y,E-Y);if(!t)return j+x*k;const ne={x:qt.x*.459,z:t*lt+qt.z*.459},Q=b(v(R(W)/m),ne);return j+Gt(w,Q)*G(W*E,V,Math.max(V+.3,E-N*.63))}function J(W){const j=R(W),k=G(j,0,.486)*G(m-j,0,.602),ne=v((j+.61)/m),Q=v((j-.51)/m),ve=q(W),Ue=Gt(ve,b(Q,ne)),te=k*(.43+.57*G(j,.22,.92)),xe=Math.atan2(Math.sin(Ue),Math.max(.224,Math.cos(Ue)))*te;return{heading:ve+.637*Math.tanh(1.572*xe),course:ve+xe,weight:k}}const he=Ly(E,m,R,(W,j)=>{const{course:k,weight:ne}=J(W),Q=k-.29*(1-ne);return T0(v(R(W)/m),Q,j,q(W)-Q,1-ne)});function me(W){return{...J(W),...he(W)}}return{seconds:E,distance:R,stride:me,sample(W){if(W<=0)return i;if(W>=1)return e;const j=v(R(W)/m),{phase:k,weight:ne}=me(W),Q=G(W,0,Math.min(.48,1.23/E)),ve=G(W,1-Math.min(.52,1.06/E),1);return{...j,y:ye(ye(i.y,Ut,Q),e.y,ve)-.0093*ne*Math.cos(2*k),yaw:q(W),pitch:ye(ye(i.pitch,-.112,Q),e.pitch,ve)+.0021*ne*Math.sin(2*k-.36)}}}}const Ja=.49;function Ln(i,e){if(Math.max(Math.abs(i.z),Math.abs(e.z))>2.36&&An(i,e)>.056)return R0(i,e);const{at:t,length:n}=Ff(ja(i,e)),s=Gt(i.yaw,e.yaw),r=Math.hypot(s,e.pitch-i.pitch),o=1.53+.28*G(n,1,4),a=Math.max(.18,r*.46,Math.abs(e.y-i.y)*1.12,n<.01?0:Ja+n/o),c=Math.min(.46,Ja/a),l=p=>c*p*p*p*(1-.5*p)/(1-c);function f(p){return p<c?l(nt(p/c)):p>1-c?1-l(nt((1-p)/c)):(p-c/2)/(1-c)}const d=Math.min(1,(.67+.57*Math.abs(i.y-Ut))/a),u=Math.min(1,(.7+.59*Math.abs(e.y-Ut))/a),h=G(n,.58,2.18);return{seconds:a,distance:p=>f(p)*n,sample(p){if(p<=0)return i;if(p>=1)return e;const v=f(p),m=t(v),g=br(p),y=G(p,0,d),S=G(p,1-u,1),b=ye(ye(i.y,e.y,g),ye(ye(i.y,Ut,y),e.y,S),h),w=v*n,T=Math.PI*w/.764,x=G(w,0,.51)*G(n-w,0,.69)*G(n,.38,1.25);if(x){const M=t((w-.12)/n),z=t((w+.12)/n),E=z.x-M.x,P=z.z-M.z,U=x/(Math.hypot(E,P)||1),C=.016*Math.sin(T),R=-.0042*Math.sin(2*T);m.x+=U*(P*C+E*R),m.z+=U*(P*R-E*C)}return{...m,y:b-.012*x*Math.cos(2*T),yaw:i.yaw+s*g,pitch:ye(i.pitch,e.pitch,g)+.0021*x*Math.sin(2*T-.36)}}}}const $c=.92;function Ny(i){const e=Ln(qt,i),t=Math.abs(Gt(qt.yaw,i.yaw)),n=$c-.37+.119*G(t,.31,.746),s=Math.max(.93,e.seconds),r=.05*G(s,1.7,3),o=.29,a=(s+r*(Ja+o/2))/(1+r),c=n+a,l=.8,f={x:i.x-l*Math.sin(i.yaw),z:i.z-l*Math.cos(i.yaw),y:i.y+l*Math.tan(i.pitch)},d=.94*(1-G(t,1.08,2.3));return{seconds:c,sample(u){if(u>=1)return i;const h=u*c-n,p=h-Ja,v=nt(p/o),m=p>=o?p-o/2:o*v*v*v*(1-.5*v),g=nt((h+r*m)/s),y=e.sample(g),S=d*G(g,.014,.41);if(!S)return y;const b=Math.atan2(y.x-f.x,y.z-f.z),w=Math.atan2(f.y-y.y,An(f,y));return{...y,yaw:y.yaw+Gt(y.yaw,b)*S,pitch:ye(y.pitch,w,S)}}}}function Dy(i,e,t="stair"){const n=Qc(i),s=e>0,r=s?0:-Math.PI,o=t==="passage",a=o?r-e*Ct:n.yaw-e*Ct,c=.077,l=.83,f=c+l/2,d=1.429,u=.729;return{seconds:4.08,sample(h){const p=nt(h),v=E0((p-c)/l,.138),m=v*e*Ct,g=G(p,s?.139:.239,s?.458:.43)*(1-G(p,.57,s?.859:.812)),y=G(p,s?.135:.25,s?.38:.445)*(1-G(p,.555,.746)),S=G(p,0,.179),b=G(p,.803,1),w=G(v,0,.094)*G(1-v,0,.094)*(1-y),T=Math.PI*v*kn,x=.605-.492*y+.008*w*Math.sin(T),M=s?ye(.931,d,G(p,.137,.391)):ye(.843,d,G(p,.305,.477)),z=r-m-e*M,E=ye(n.yaw,z,S),P=a+e*.67,U=r-e*(Math.PI+d),C=ye(U,P,1-(1-nt((p-f)/(u-f)))**2),R=p<f?E:o?ye(C,a,G(p,u,1)):ye(E,a,G(p,.706,1)),D=ye(n.pitch,s?-.734:-1.008,G(p,0,.177)),H=ye(D,s?1.432:-1.491,g);return{x:ye(ye(n.x,jn-x*Math.cos(m),S),o?Is:n.x,b),z:n.z-Math.sin(m)*x*S*(1-b)-(o?e*.354*G(p,.858,1):0),y:Ut+At*e*v-.008*w*Math.cos(T),yaw:R,pitch:ye(H,o?-.149:n.pitch,G(p,.792,1))}}}}function Iy(i,e,t){const{at:n,length:s}=Ff(A0(i,e,t)),r={...e,z:e.z+t*lt},o=.38+s/2.77,a=t>0?Math.PI:0,c=Gt(i.yaw,a),l=Gt(a,e.yaw),f=d=>E0(d,.39/o)*s;return{seconds:o,distance:f,sample(d){if(d<=0)return i;if(d>=1)return r;const u=f(d),h=n(u/s),p=G(d,0,Math.min(.43,1.34/o)),v=G(d,1-Math.min(.43,1.34/o),1),m=Math.sin(Ct*u/.776)*.0068*p*(1-v);return{...h,y:ye(ye(i.y,Ut,p),e.y,v)+m,yaw:i.yaw+c*p+l*v,pitch:ye(ye(i.pitch,-.107,p),e.pitch,v)}}}}function Oy(i){const e=Math.atan2(i.x,i.z);return{x:1.961*Math.sin(e),y:Ut,z:1.961*Math.cos(e),yaw:e,pitch:-.394}}function zy(i){const e=m=>i.getObjectByName(m),t=e("root"),n=new O,s=new Tt,r=e("head"),o=e("neck02"),a=e("spine02"),c=e("spine04");i.updateMatrixWorld(!0);const l=["L","R"].map((m,g)=>{const y=g?-1:1,S=N=>e(N+"_"+m),b=S("upperleg01"),w=S("lowerleg01"),T=S("foot"),x=w.position.clone().add(S("upperleg02").position),M=T.position.clone().add(S("lowerleg02").position),z=Math.hypot(x.y,x.z),E=Math.hypot(M.y,M.z),P=Math.atan2(-x.z,-x.y),U=Math.atan2(-M.z,-M.y),C=new O().setFromMatrixPosition(b.matrixWorld),R=new O().setFromMatrixPosition(T.matrixWorld),D=S("upperarm01"),H=S("lowerarm01"),V=S("wrist"),Y=[[.152,.087,-.311,-.238],[.022,-.076,-.237,-.146],[-.049,-.177,-.217,-.117],[-.116,-.349,-.278,-.113]].map(([N,q,J,he],me)=>({pitch:N,yaw:q,bend:J,curl:he,root:S("finger"+(me+2)+"-1"),middle:S("finger"+(me+2)+"-2")}));return{socket:C,neutral:R,target:new O,twist:0,pitch:0,offset:x.x+M.x,pupil:S("eye"),sign:y,arm:D,elbow:H,wrist:V,fingers:Y,radius:S("lowerarm02"),forearmAxis:V.position.clone().normalize().negate(),thumb:S("finger1-1"),thumbJoint:S("finger1-2"),sole:new ot,hip:b,knee:w,ankle:T,a:z,b:E,h:P,k:U}}),f=new O,d=new O,u=new O(0,1,0),h=new Tt,p=new Rn;function v(m,g,y,S=0){var xe,Ce;const b=Math.sin(g*1.61-.28)+.23*Math.sin(g*3.38),w=Math.sin(g*.734),T=(y==null?void 0:y.weight)??0,x=(y==null?void 0:y.phase)??0,M=1-T,z=T*(2-T),E=G(S,0,.78)*M,P=G(S,.46,1.65)*(1-G(S,2.8,4.25))*M,U=Math.cos(x)*.083*T,C=(.26+.078*E)*M,R=((y==null?void 0:y.heading)??m.yaw)-C-U,D=(y==null?void 0:y.course)===void 0?0:Gt(y.heading,y.course),H=Gt(R,m.yaw),V=.12*C,Y=nt(-m.pitch-.124,-.51,.65),N=.014*Math.sin(g*1.78)+.017*b+.04*P+.021*(1-E)+.054*M,q=Math.round((m.y-Ut)/At)*At;i.rotation.y=Math.PI+R+D;const J=(.063+.015*E+.007*w)*M,he=.054*M+.012*E+.006*w*M;t.rotation.z=J,s.copy(t.quaternion).invert(),c.rotation.set(-.034*T,.224*H-.54*D+.019*M+V,he-J-.034*T*Math.sin(x)),a.rotation.set(.012*b+.092*T+.059*M+.012*P,.146*H-.46*D+.62*U+V+.129*M+.016*w,-he-.053*M+.008*w+.008*P),o.rotation.set(Y*.308-.009*b,.26*H-.23*U+.022*E-V-.078*M,-.021*w),r.rotation.set(Y*.493+N-.023*T,.363*H-.39*U+.013*E-V-.044+.016*M+.026*w-.054*P,-.049*M-.013*w+.019*P);const me=Math.cos(x-.15)*T,W=Math.cos(x-.46)*T,j=.037*T*Math.sin(x-.55),k=G(S,.53,1.26)*M,ne=.004*(b+w)*M;for(const Se of l){const{arm:Le,elbow:Ve,wrist:Ye,radius:He,forearmAxis:st,thumb:Ze,thumbJoint:rt,fingers:Pe,sign:Ne}=Se,B=(-.148+.015*Ne)*M+Ne*(ne+.138*me);Le.rotation.set(B+.019*(k-E),Ne*.128-.032*me,0),Ve.rotation.set((.039-.056*Ne)*M-.05*z+.11*Ne*W+.015*b,-Ne*.04,-(Ne*.121+.055)*M),He.quaternion.setFromAxisAngle(st,Ne*.174-.061*k+.103*W),Ye.rotation.set(-.077+.056*k+Ne*(.087*M+.054*W),-.104*Ne,Ne*(.023-.012*w)+.009*k);const it=-Ne*j+.017*b-.024*P+(.023*Ne-.011)*k;Ze.rotation.set(.036,.018*Ne,Ne*(.217-.25*it)),rt.rotation.set(0,-.093*Ne,Ne*(.159-.24*it));for(const Ke of Pe)Ke.root.rotation.set(Ke.pitch,-Ne*Ke.yaw,-Ne*(Ke.bend+it)),Ke.middle.rotation.z=-Ne*(Ke.curl+.72*it)}i.position.set(0,0,0),i.updateMatrixWorld(!0),f.setFromMatrixPosition(l[0].pupil.matrixWorld),d.setFromMatrixPosition(l[1].pupil.matrixWorld),f.lerp(d,.5),i.position.set(m.x-f.x,0,m.z-f.z);const Q=G((y==null?void 0:y.span)??0,.405,.694),ve=Math.cos(2*x);let Ue=nt(m.y-q-Ut,-.037,.028)-T*(.022+.009*ve+Q*(.033+.009*ve));Ue+=.013*M;const te=.008+.026*T;for(const[Se,Le]of l.entries()){const{target:Ve,neutral:Ye,socket:He,offset:st,a:Ze,b:rt,sign:Pe}=Le,Ne=(xe=y==null?void 0:y.feet)==null?void 0:xe[Se];if(Ne||!T){const Xe=Ne??T0(m,m.yaw-.29,Pe);Ve.set(Xe.x,Ye.y+.076*Xe.lift,Xe.z).sub(i.position).applyAxisAngle(u,-i.rotation.y),Le.twist=Gt(R+D,Xe.yaw),Le.pitch=Xe.pitch}else{const Xe=Math.max(0,-Math.sin(x)*Pe)*T;Ve.copy(Ye),Ve.z+=.242*Math.cos(x)*T*Pe,Ve.y+=.065*Xe,Le.twist=0,Le.pitch=.16*Xe}n.copy(He).sub(t.position).applyQuaternion(t.quaternion).add(t.position),Ve.sub(n);const B=(Ze+rt)**2+st*st-Ve.x**2-Ve.z**2,it=Ve.y+Math.sqrt(Math.max(.32,B))-.001,Ke=Math.max(0,te-Math.abs(it-Ue));Ue=Math.min(Ue,it)-Ke*Ke/(4*te)}i.position.y=q+Ue;for(const[Se,Le]of l.entries()){const{target:Ve,twist:Ye,pitch:He,hip:st,knee:Ze,ankle:rt,offset:Pe,a:Ne,b:B,h:it,k:Ke,sign:Xe}=Le,de=nt(Ye*.63,-.82,.82),ft=Math.max(0,Xe*Math.cos(x-.48))*z,Ge=Math.max(0,Xe*Ve.x),qe=Math.hypot(.024+.051*T+.021*ft,.48*Ge,.21*Math.sin(Ye-Xe*w0*M),.41*Math.max(0,Xe*D));Ve.applyAxisAngle(u,-de);const L=Ue-Ve.y,_=Ve.z,K=Math.sqrt(L*L+Ve.x**2-Pe**2),pe=Math.atan2(Ve.x,L)-Math.atan2(Pe,K),le=Math.max(0,Xe*pe),Te=((Ce=y==null?void 0:y.feet)==null?void 0:Ce[Se].lift)??0,Re=(.043+.048*z+.051*Te+.55*le+.005*E)*M;Le.arm.rotation.z=Xe*(qe+Re)+.034*M;const ce=Math.acos(nt((K*K+_*_-Ne*Ne-B*B)/(2*Ne*B),-1,1)),oe=Math.atan2(-_,K)-Math.atan2(B*Math.sin(ce),Ne+B*Math.cos(ce));st.rotation.set(oe-it,de,pe,"YZX"),Ze.rotation.x=ce-Ke+it,h.multiplyQuaternions(st.quaternion,Ze.quaternion).invert(),rt.quaternion.setFromEuler(p.set(He,Ye,0,"YXZ")).premultiply(h),st.quaternion.premultiply(s)}i.updateMatrixWorld(!0);for(const{ankle:Se,sole:Le}of l)f.set(0,-.061,-.049).applyMatrix4(Se.matrixWorld),d.set(0,-.061,.134).applyMatrix4(Se.matrixWorld),Le.set(f.x,f.z,d.x,d.z)}return{pose:v,left:l[0].sole,right:l[1].sole}}function Fy(){const i=new URL("data:application/gzip;base64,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",import.meta.url).href,e=atob(i.slice(i.indexOf(",")+1));return Uint8Array.from(e,t=>t.charCodeAt(0)).buffer}const Ld=`
  #include <common>
  #include <skinning_pars_vertex>
  void main(){
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>
    gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
  }
`;async function Uy(i){if(typeof DecompressionStream>"u"){const{gunzipSync:t}=await yp(async()=>{const{gunzipSync:n}=await import("./browser-CgWEcLu2.js");return{gunzipSync:n}},[]);return t(new Uint8Array(i)).slice().buffer}const e=new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(e).arrayBuffer()}async function ky(i,e){Hi(i);const t=await Uy(Fy());Hi(i);const{scene:n}=await new y0().parseAsync(t,""),s=n.getObjectByName("scholar");s.material.dispose();const r=zy(n),o=new zt({side:dn,vertexShader:Ld,fragmentShader:"void main(){gl_FragColor=vec4(.0045,.0085,.0075,0.);}"}),a=new zt({side:dn,vertexShader:Ld,colorWrite:!1,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"});s.material=o,s.frustumCulled=!1,s.geometry.boundingSphere&&(s.boundingSphere=s.geometry.boundingSphere.clone());function c(f,d,u,h=0){r.pose(f,d,u,h)}function l(){n.removeFromParent(),s.geometry.dispose(),s.skeleton.dispose(),o.dispose(),a.dispose()}return i!=null&&i.aborted&&(l(),Hi(i)),{root:n,body:s,shadow:a,pose:c,left:r.left,right:r.right,dispose:l}}function By({frustum:i,crop:e},t,n){let s=0,r=1,o=0,a=1;for(const c of i.planes){const l=c.normal,f=c.constant+l.x*Bi+l.y*(n+Mr)+l.z*t,d=l.z*_i,u=l.y*wi,h=.025;if(Math.abs(d)>1e-6){const p=.5-(f+.5*Math.abs(u))/d;d>0?s=Math.max(s,p-h):r=Math.min(r,p+h)}if(Math.abs(u)>1e-6){const p=.5-(f+.5*Math.abs(d))/u;u>0?o=Math.max(o,p-h):a=Math.min(a,p+h)}}return s>=r||o>=a?e.set(0,0,1,1):e.set(s,o,r-s,a-o)}function Hy(i,e,t,n,s){const r=n+Mr-e.y,o=t-e.z,a=s&&By(s,t,n),c=o+(((a==null?void 0:a.x)??0)-.5)*_i,l=r+(((a==null?void 0:a.y)??0)-.5)*wi;i.position.set(2*Bi-e.x,e.y,e.z),i.rotation.set(0,-Math.PI/2,0),i.near=e.x-Bi,i.far=40,i.projectionMatrix.makePerspective(c,c+((a==null?void 0:a.z)??1)*_i,l+((a==null?void 0:a.w)??1)*wi,l,i.near,i.far),i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.updateMatrixWorld()}const Gy=Array.from({length:10},(i,e)=>{const t=e*2.399963,n=Math.sqrt((e+.5)*.1),s=Math.cos(t)*n,r=Math.sin(t)*n;return`{vec4 nearby=texture2D(otherSide,through(uv+vec2(${(s*.00276).toFixed(7)},${(r*.00142).toFixed(7)})));diffused+=nearby;outward+=vec2(${s.toFixed(6)},${r.toFixed(6)})*nearby.a;}`}).join(`
    `),Vy=Array.from({length:8},(i,e)=>{const t=e*2.399963+.7;return`glow+=texture2D(otherSide,through(uv+vec2(${(Math.cos(t)*.0069).toFixed(7)},${(Math.sin(t)*.00355).toFixed(7)}))).a;`}).join(`
      `),Wy=`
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
    ${Gy}
    diffused*=.1;
    vec4 scene=mix(reflected,diffused,mix(.36,.79,min(reflected.a,diffused.a)));
    float remote=scene.a;
    vec3 reflection=scene.rgb*mix(vec3(1.,.98,.94),vec3(.76,.87,.82),remote);
    // The lamps behind the reader draw one thin line around the outline,
    // brightest on the shoulders and the side towards the gallery.
    float inside=1.-reflected.a;
    if(inside>.001){
      float glow=0.;
      ${Vy}
      float rim=inside*(.85*diffused.a+.055*glow);
      vec2 away=outward/max(length(outward),1e-4);
      reflection+=rim*(vec3(1.05,.68,.30)*(.20+.80*max(0.,dot(away,vec2(.62,.78))))
        +vec3(.38,.34,.19)*max(0.,dot(away,vec2(-.80,.60))));
    }
    float bevel=smoothstep(.013,.019,border)-smoothstep(.019,.029,border);
    if(bevel>0.){
      vec2 cut=uv+(.5-uv)*.042;
      reflection=mix(reflection,texture2D(otherSide,through(cut)).rgb,bevel*.63);
    }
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
`;function Xy(i,e,t,n){const r=new Oe().set(t/2,0,0,t/2,0,-n/2,0,n/2,0,0,1,0,0,0,0,1).multiply(e.projectionMatrix).multiply(e.matrixWorldInverse).multiply(i.matrixWorld).elements,o=wi*(.241-.018*G(65-e.fov,0,11)),a=r[7]*o+r[15];if(a<=e.near)return"scale(0)";const c=(r[4]*o+r[12])/a,l=(r[5]*o+r[13])/a,f=r[0]-c*r[3],d=r[1]-l*r[3],u=c*r[7]-r[4],h=l*r[7]-r[5],p=Math.min(_i/1536/a,t*.92/(800*Math.abs(f)));return"matrix("+[f*p,d*p,u*p,h*p,c,l].join(",")+")"}const P0={transparent:!0,vertexShader:`varying vec2 screen;
    void main(){screen=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:Wy};function qy(i){const e=new Qt,t=new ls,n=new Ei(2,2),s=new Pt(n,new zt({...P0,uniforms:{otherSide:{value:null},grain:{value:null},crop:{value:new ot(0,0,1,1)},windowUV:{value:new ot(1,1,.5,.5)},silvering:{value:1}}}));e.position.z=2,t.add(s);const r=new sn(1,1,{samples:4});return{link(){const o=i.getRenderTarget();try{i.setRenderTarget(r),i.compile(t,e)}finally{i.setRenderTarget(o)}},draw(){const o=i.getRenderTarget();try{i.setRenderTarget(r),i.render(t,e)}finally{i.setRenderTarget(o)}},dispose(){r.dispose(),s.material.dispose(),n.dispose()}}}function Zy(i,e,t,n){const s=new sn(1,1,{samples:2,resolveDepthBuffer:!1}),r=new Qt,o=new Qt(61,1,.13,6),a=new ls,c=new ps(768,768);c.compareFunction=yf,c.magFilter=c.minFilter=Wt;const l=new sn(768,768,{depthTexture:c}),{shaftShadow:f,shaftProjection:d,shaftSource:u,footsteps:h,leftSole:p,rightSole:v}=n.uniforms;i.initRenderTarget(l),f.value=c;const m={frustum:new hs,crop:new ot},g=new ot,y=new zt({...P0,uniforms:{otherSide:{value:s.texture},crop:{value:m.crop},grain:n.uniforms.leather,windowUV:{value:g},silvering:{value:1}}}),S=new Pt(new Ei(_i,wi),y);S.visible=!1,S.rotation.y=Math.PI/2,e.add(S);const{frustum:b}=m,w=new Oe,T=new gn,x=new O(.004,wi,_i),M=t.parentElement.style,z=new AbortController;let E,P=!1,U=!1,C,R=0;const D=new sn(1,1,{minFilter:Wt,depthBuffer:!1}),H=new ls;let V=!1,Y="";function N(){V&&(H.background=null,D.dispose(),V=!1,Y="")}function q(ne){const Q=Math.min(1.28,Math.max(.55,ne)),ve=Math.min(374e4,t.width*t.height*2.14),Ue=Math.max(1,Math.round(Math.sqrt(ve*Q))),te=Math.max(1,Math.floor(ve/Ue));return s.setSize(Ue,te),ve}function J(){if(s.width>1||!t.width||!t.height)return;const ne=i.getRenderTarget(),{x:Q,y:ve}=i.getSize(new ct);q(Q/ve);try{i.setRenderTarget(s),i.render(new ls,r)}finally{i.setRenderTarget(ne)}}function he(ne){const Q=i.getRenderTarget(),ve=ne.body.material;try{return i.setRenderTarget(l),i.compile(S,r,a),i.compile(ne.body,r,a),ne.body.material=ne.shadow,i.compileAsync(ne.body,o,a)}finally{ne.body.material=ve,i.setRenderTarget(Q)}}function me(ne){const Q=i.getRenderTarget(),ve=ne.body.material,{geometry:Ue}=ne.body,{start:te,count:xe}=Ue.drawRange,Ce=new sn(1,1,{samples:s.samples});try{Ue.setDrawRange(0,3),i.setRenderTarget(Ce),i.render(ne.body,r),i.setRenderTarget(l),ne.body.material=ne.shadow,i.render(ne.body,o)}finally{Ue.setDrawRange(te,xe),ne.body.material=ve,i.setRenderTarget(Q),Ce.dispose()}}async function W(){const{signal:ne}=z;let Q;try{if(Q=await ky(ne),ne.aborted||(await he(Q),ne.aborted))return;me(Q),a.add(Q.root),E=Q}catch(ve){ne.aborted||console.warn("Unable to draw the reader in the mirror.",ve)}finally{Q!==E&&(Q==null||Q.dispose())}}function j(){C&&(M.removeProperty("--on-glass"),C=void 0)}function k(ne,Q,ve,Ue,te,xe){S.visible=!1;const Ce=(ne.z<0?-1:1)*lt/2,Se=Math.round((ne.y-Ut)/At)*At,Le=Math.abs(ne.z-Ce),Ve=3.27;Le>Ve?(P=!1,U&&(s.setSize(1,1),s.scissorTest=!1,N(),U=!1)):s.width>1&&(U=!0),u.value.w=0,h.value.set(ne.x,Se,ne.z,0),((te==null?void 0:te.weight)===1||Le>Ve)&&(R=ve);const Ye=Ce+Cn;if(Ue||Le>Ve||ne.x<Bi+.046)return j(),!1;b.setFromProjectionMatrix(w.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse)),T.min.set(-1.86,Se,Ye-.61),T.max.set(-.74,Se+2.12,Ye+.61);const He=Math.abs(ne.y-Se-Ut)<.71&&b.intersectsBox(T);S.position.set(Bi,Se+Mr,Ce);const st=b.intersectsBox(T.setFromCenterAndSize(S.position,x));if(!P&&Le<lt/2-Ia&&(He||st)&&(P=!0,J()),st&&Hy(r,ne,Ce,Se,m),E&&(He||st)&&(E.pose(ne,ve,te,ve-R),p.value.copy(E.left),v.value.copy(E.right),h.value.w=1-G(Math.abs(ne.y-Se-Ut),.035,.15)),He){o.position.set(1.947,Se+2.276,Ye-.226),o.lookAt(-1.31,Se+.965,Ye),o.updateMatrixWorld();const Ge=(1-G(Le,2.02,2.96))*(1-G(Math.abs(ne.y-Se-Ut),.43,.71));if(u.value.set(o.position.x,o.position.y,o.position.z,Ge),d.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),E||xe){a.overrideMaterial=(E==null?void 0:E.shadow)??null,i.setRenderTarget(l);try{i.render(a,o),xe==null||xe(o)}finally{i.setRenderTarget(null),a.overrideMaterial=null}}}const Ze=!!E&&He&&Math.abs(ne.z-Ye)<.91;if(!st)return j(),Ze;S.updateMatrixWorld(),y.uniforms.silvering.value=(1-G(Le,2.65,Ve))*G(ne.x-Bi,.046,.224);const rt=q(Q.aspect);U=!0;const{width:Pe,height:Ne}=s,B=1-G(Le,1.02,2.16)*(1-Math.min(1,Math.sqrt(264e3/rt))),it=Math.round(Pe*B),Ke=Math.round(Ne*B);s.viewport.set(0,0,it,Ke),s.scissor.copy(s.viewport),s.scissorTest=B<1,g.set(it/Pe,Ke/Ne,.5/Pe,.5/Ne);const Xe=!te&&B===1&&Math.abs(ne.z-Ce)<.95&&ne.x<.25,de=Xe?[ne.x,ne.y,ne.z,ne.yaw,ne.pitch,Pe,Ne,m.crop.x,m.crop.y,m.crop.z,m.crop.w,n.uniforms.redRoom.value].join(","):"";i.setRenderTarget(s),Xe&&V&&Y===de?(H.background=D.texture,i.render(H,r)):(i.render(e,r),Xe?(i.setRenderTarget(null),D.setSize(Pe,Ne),i.initRenderTarget(D),i.copyTextureToTexture(s.texture,D.texture),Y=de,V=!0,i.setRenderTarget(s)):N()),E&&(i.autoClear=!1,i.render(a,r),i.autoClear=!0),i.setRenderTarget(null),S.visible=!0;const ft=Xy(S,Q,t.clientWidth,t.clientHeight);return ft!==C&&M.setProperty("--on-glass",ft),C=ft,Ze||!!E&&Le<1.32}return{resident:W,reflect:k,primeReflection:J,invalidate:N,dispose(){z.abort(),j(),N(),E==null||E.dispose(),l.dispose(),S.removeFromParent(),S.geometry.dispose(),s.dispose(),y.dispose()}}}const L0=`
vec3 developed(vec3 light) {
  vec3 over=max(light-.68,0.);
  vec3 shown=min(light,vec3(.68))+.32*(1.-exp(-over*3.125));
  float peak=max(light.r,max(light.g,light.b));
  float top=max(shown.r,max(shown.g,shown.b));
  shown=mix(shown,light*(top/max(peak,1e-4)),.62);
  return mix(shown,vec3(1.,.972,.90),.86*(1.-exp(-.34*max(peak-1.1,0.))));
}
`,Cd=5;function Yy(i){const e=i.extensions.has("EXT_color_buffer_float"),t=e?Jn:Tn,n=new sn(1,1,{samples:4,type:t,resolveDepthBuffer:!1,storeMultisampledDepthBuffer:!1}),s=()=>new sn(1,1,{minFilter:Wt,depthBuffer:!1,format:e?sl:Bn,type:t,internalFormat:e?"R11F_G11F_B10F":null}),r=s(),o=s(),a=Array.from({length:Cd},s),c=a.slice(1).map(s),l=new sn(1,1,{minFilter:Wt,depthBuffer:!1,type:t}),f=new ps(1,1,li);f.minFilter=f.magFilter=nn;const d=new sn(1,1,{depthTexture:f,stencilBuffer:!1}),u=new os({colorWrite:!1,side:dn}),h=new zt({depthTest:!0,depthWrite:!0,depthFunc:Ua,blending:as,uniforms:{colorMap:{value:l.texture},depthMap:{value:f}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D colorMap;
      uniform highp sampler2D depthMap;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(colorMap,p,0);
        gl_FragDepth=texelFetch(depthMap,p,0).r;
      }
    `}),p=new Pt(new Ei(2,2),h);p.frustumCulled=!1,p.renderOrder=-2,p.visible=!1;const v=new Oe;let m=!1,g=!1,y=0;function S(){!m&&!g||(m&&(l.dispose(),m=!1),g&&(d.dispose(),g=!1))}const b=new ls,w=new ol(-1,1,1,-1,0,1),T=i.getRenderTarget();i.initRenderTarget(r),b.background=r.texture;try{i.setRenderTarget(o),i.render(b,w)}finally{b.background=null,i.setRenderTarget(T)}const x={depthTest:!1,depthWrite:!1,blending:as,vertexShader:`
      varying vec2 v;
      void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}
    `},M=new zt({...x,uniforms:{source:{value:n.texture},radius:{value:new ct}},fragmentShader:`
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
    `}),z=new zt({...x,uniforms:{source:{value:n.texture},texel:{value:new ct},first:{value:!0}},fragmentShader:`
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
    `}),E=new zt({...x,uniforms:{near:{value:n.texture},far:{value:n.texture},texel:{value:new ct}},fragmentShader:`
      uniform sampler2D near,far;
      uniform vec2 texel;
      varying vec2 v;
      void main(){
        // Four bilinear taps at ±1/sqrt(2) texels match the variance of the
        // 9-tap 3x3 tent filter at half the texture reads.
        vec2 d=texel*.7071068;
        vec3 sum=texture2D(far,v+vec2(-d.x,-d.y)).rgb+texture2D(far,v+vec2(d.x,-d.y)).rgb
          +texture2D(far,v+vec2(-d.x,d.y)).rgb+texture2D(far,v+vec2(d.x,d.y)).rgb;
        gl_FragColor=vec4(texture2D(near,v).rgb+sum*.215,1.);
      }
    `}),P=new zt({...x,uniforms:{clearImage:{value:n.texture},soft:{value:o.texture},glare:{value:c[0].texture},focus:{value:0}},fragmentShader:`
      varying vec2 v;
      uniform sampler2D clearImage, soft, glare;
      uniform float focus;
      ${L0}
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
    `}),U=new Pt(new Ei(2,2),P);return U.frustumCulled=!1,b.add(U),{backdrop:p,compile(C,R,D){const H=i.getRenderTarget();try{return i.setRenderTarget(n),i.compileAsync(C,R,D)}finally{i.setRenderTarget(H)}},warmDepth(C,R){const D=i.getRenderTarget(),H=C.overrideMaterial;try{C.overrideMaterial=u,i.setRenderTarget(d),i.render(C,R)}finally{C.overrideMaterial=H,i.setRenderTarget(D)}},resize(C,R){var V;S(),n.setSize(C,R),r.setSize(Math.max(1,C>>2),Math.max(1,R>>2)),o.setSize(r.width,r.height);let D=C,H=R;for(const[Y,N]of a.entries())D=Math.max(1,D>>1),H=Math.max(1,H>>1),N.setSize(D,H),(V=c[Y])==null||V.setSize(D,H)},exposed:(C,R=0)=>m&&y===R&&v.equals(C.matrixWorld),still(C,R,D=!1,H,V=0){if(m&&(y!==V||!v.equals(R.matrixWorld))&&S(),m||(v.copy(R.matrixWorld),y=V,i.setRenderTarget(n),i.render(C,R),i.setRenderTarget(null),l.setSize(n.width,n.height),i.initRenderTarget(l),i.copyTextureToTexture(n.texture,l.texture),m=!0),D&&!g){d.setSize(n.width,n.height);const Y=H==null?void 0:H.map(q=>q.visible);if(H)for(const q of H)q.visible=!1;const N=C.overrideMaterial;C.overrideMaterial=u;try{i.setRenderTarget(d),i.render(C,R)}finally{i.setRenderTarget(null),C.overrideMaterial=N,H&&Y&&H.forEach((q,J)=>{q.visible=Y[J]})}g=!0}return l.texture},release:S,expose(C,R,D){i.setRenderTarget(n),i.render(C,R),D>0&&(U.material=M,M.uniforms.source.value=n.texture,M.uniforms.radius.value.set((3.7+D)/n.width,0),i.setRenderTarget(r),i.render(b,w),M.uniforms.source.value=r.texture,M.uniforms.radius.value.set(0,(3.7+D)/n.height),i.setRenderTarget(o),i.render(b,w)),U.material=z;let H=n;for(const V of a)z.uniforms.first.value=H===n,z.uniforms.source.value=H.texture,z.uniforms.texel.value.set(1/H.width,1/H.height),i.setRenderTarget(V),i.render(b,w),H=V;U.material=E;for(let V=Cd-2;V>=0;V--)E.uniforms.near.value=a[V].texture,E.uniforms.far.value=H.texture,E.uniforms.texel.value.set(1/H.width,1/H.height),i.setRenderTarget(c[V]),i.render(b,w),H=c[V];U.material=P,P.uniforms.focus.value=D,i.setRenderTarget(null)},compose(){i.render(b,w)},dispose(){S(),n.dispose(),d.dispose(),f.dispose(),u.dispose(),h.dispose(),p.geometry.dispose(),r.dispose(),o.dispose();for(const C of[...a,...c])C.dispose();M.dispose(),z.dispose(),E.dispose(),P.dispose(),U.geometry.dispose()}}}const jy=9.4;function Jy(i,e,t){e.position.copy(i.position),e.position.y=2*t-i.position.y,e.rotation.set(-i.rotation.x,i.rotation.y,-i.rotation.z,"YXZ"),e.updateMatrixWorld(!0),e.projectionMatrix.copy(i.projectionMatrix);const{elements:n}=e.projectionMatrix,s=new zi(new O(0,1,0),-t-.004).applyMatrix4(e.matrixWorldInverse),r=new ot(s.normal.x,s.normal.y,s.normal.z,s.constant),o=new ot((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]);return r.multiplyScalar(2/r.dot(o)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e}function Ky(i,e){const t=i.extensions.has("EXT_color_buffer_float"),n=new sn(1,1,{format:t?sl:Bn,type:t?Jn:Tn,internalFormat:t?"R11F_G11F_B10F":null,magFilter:Wt,minFilter:Zn,generateMipmaps:!0}),s=new Qt,r=new Qt;s.userData.sight=r;const{polish:o,polished:a}=e.uniforms;return{resize(c,l){n.setSize(Math.max(1,Math.round(c/2.6)),Math.max(1,Math.round(l/2.6)))},reflect(c,l){const f=Math.floor((l.position.y+.105)/At)*At,d=l.position.y-f,u=nt((d-.12)/.3)*nt((2.33-d)/.12);if(o.value=null,a.value.set(f,0,1,1),!u)return;const h=l.matrixWorld.elements,p=Math.tan(l.fov*Math.PI/360),v=p*l.aspect;if(-h[9]-Math.abs(h[1])*v-Math.abs(h[5])*p>=0)return;Jy(l,s,f),r.position.copy(s.position),r.quaternion.copy(s.quaternion),r.fov=l.fov,r.aspect=l.aspect,r.near=l.near,r.far=jy,r.updateProjectionMatrix(),r.updateMatrixWorld(!0);const m=i.getRenderTarget();try{i.setRenderTarget(n),i.render(c,s)}finally{i.setRenderTarget(m)}o.value=n.texture,a.value.set(f,u,n.width,n.height)},release(){o.value=null,a.value.y=0},dispose(){n.dispose()}}}const Jl=230;function Qy(i,e){const t=fs(7),n=new Float32Array(Jl*3),s=new Float32Array(Jl*3);for(let c=0;c<Jl;c++){const l=t()*Math.PI*2,f=(tt-.12)*Math.sqrt(t());n.set([f*Math.sin(l),t(),f*Math.cos(l)],c*3),s.set([t(),t(),t()],c*3)}const r=new ln;r.setAttribute("position",new _t(n,3)),r.setAttribute("nature",new _t(s,3));const o=new zt({transparent:!0,depthWrite:!1,blending:Sr,uniforms:{time:i,screen:e},vertexShader:`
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
    `}),a=new jh(r,o);return a.frustumCulled=!1,a.renderOrder=3,{dust:a,follow(c){a.position.set(0,Math.floor((c.y+.105)/At)*At,Math.round(c.z/lt)*lt)},dispose(){r.dispose(),o.dispose()}}}function $y(){const i=[],e=new hs,t=new Oe,n=new gn;function s(a,c){const l=new gn().setFromObject(a).expandByScalar(.05);c!==void 0&&(l.max.y=Math.max(c,l.max.y)),i.push({root:a,bounds:l})}function r(a,c,l){if(!e.intersectsBox(c))return!1;const f=c.min,d=c.max,u=a.position,h=u.z<f.z?f.z:d.z,p=u.z<f.z?d.z:f.z,v=u.z<f.z?1:-1,m=Math.floor((v*u.z+lt/2)/lt);for(let P=m;P*lt-Zt<v*h;P++)for(const U of[-Zt+.06,Zt-.06]){const C=v*(P*lt+U);if(v*(C-u.z)<=.1||v*(h-C)<=0)continue;const R=(C-u.z)/(h-u.z),D=(C-u.z)/(p-u.z),H=u.x+Math.min(R*(f.x-u.x),D*(f.x-u.x));if(!(l&&H<=Bi)&&(n.min.set(Math.max(-1.05,H),u.y+Math.min(R*(f.y-u.y),D*(f.y-u.y)),C),n.max.set(Math.min(1.05,u.x+Math.max(R*(d.x-u.x),D*(d.x-u.x))),u.y+Math.max(R*(d.y-u.y),D*(d.y-u.y)),C),n.isEmpty()||!e.intersectsBox(n)))return!1}const g=u.y<f.y?1:-1,y=g>0?f.y:d.y,S=g>0?d.y:f.y,b=Math.ceil(g*u.y/At)*At*g;if(g*(y-b)<=0||Math.abs(u.y-b)<.1||l)return!0;const w=(b-u.y)/(y-u.y),T=(b-u.y)/(S-u.y),x=u.x+Math.min(w*(f.x-u.x),T*(f.x-u.x)),M=u.x+Math.max(w*(d.x-u.x),T*(d.x-u.x)),z=u.z+Math.min(w*(f.z-u.z),T*(f.z-u.z)),E=u.z+Math.max(w*(d.z-u.z),T*(d.z-u.z));for(let P=Math.ceil((z-tt-.05)*2/lt);P*lt/2<=E+tt+.05;P++){const U=P%2?jn:0,C=P*lt/2,R=P%2?In+.05:1.66,D=P%2?In+.05:tt+.05;if(n.min.set(Math.max(U-R,x),b,Math.max(C-D,z)),n.max.set(Math.min(U+R,M),b,Math.min(C+D,E)),!n.isEmpty()&&e.intersectsBox(n))return!0}return!1}function o(a,c){e.setFromProjectionMatrix(t.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));for(const{root:l,bounds:f}of i)l.visible=r(a,f,c)}return{track:s,prepare:o}}const je={wood:0,brass:1,floor:2,leather:3,paper:4,foil:5,glass:6,shade:7,lamp:8,vellum:9,spine:10,cloth:11,soffit:12,feather:13,panelling:14,tread:15};class ms{constructor(){this.vertices=[],this.normals=[],this.colours=[],this.coordinates=[],this.indices=[],this.grids={},this.frame=new Oe,this.point=new O,this.axis=new O,this.edge=new O}place(e=0,t=0,n=0,s=0,r=0){return this.frame.makeRotationY(s),r&&this.frame.multiply(new Oe().makeRotationZ(r)),this.frame.setPosition(e,t,n),this}vertex([e,t,n],s,r,o,a,c){const l=this.point.set(e,t,n).applyMatrix4(this.frame);this.vertices.push(l.x,l.y,l.z),this.normals.push(s.x,s.y,s.z),this.colours.push((r>>16&255)/255,(r>>8&255)/255,(r&255)/255,o),this.coordinates.push(a,c)}quad(e,t,n,s,r,o=je.wood,a){const c=this.axis.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),l=this.edge.set(s[0]-e[0],s[1]-e[1],s[2]-e[2]),f=c.length(),d=l.length();c.cross(l).transformDirection(this.frame);const u=this.vertices.length/3,h=e[0]+e[2]*.7,p=e[1]-e[2],v=a??(f>=d?[[h,p],[h+f,p],[h+f,p+d],[h,p+d]]:[[p,h],[p,h+f],[p+d,h+f],[p+d,h]]);return this.vertex(e,c,r,o,...v[0]),this.vertex(t,c,r,o,...v[1]),this.vertex(n,c,r,o,...v[2]),this.vertex(s,c,r,o,...v[3]),this.indices.push(u,u+1,u+2,u,u+2,u+3),this}grid(e,t,n,s,r){const o=this.vertices.length/3;this.grids[o]={cols:e,rows:t};for(let a=0;a<=t;a++)for(let c=0;c<=e;c++){const l=c/e,f=a/t,[d,u,h]=r(l,f);if(this.vertex(d,this.axis.set(...u).transformDirection(this.frame),n,s,(h==null?void 0:h[0])??l,(h==null?void 0:h[1])??f),c&&a){const p=o+(a-1)*(e+1)+c-1;this.indices.push(p,p+1,p+e+2,p,p+e+2,p+e+1)}}}box(e,t,n,s,r,o,a,c=je.wood){const l=e-s/2,f=e+s/2,d=t-r/2,u=t+r/2,h=n+o/2,p=n-o/2;return this.quad([l,d,h],[f,d,h],[f,u,h],[l,u,h],a,c),this.quad([f,d,p],[l,d,p],[l,u,p],[f,u,p],a,c),this.quad([l,u,h],[f,u,h],[f,u,p],[l,u,p],a,c),this.quad([l,d,p],[f,d,p],[f,d,h],[l,d,h],a,c),this.quad([l,d,p],[l,d,h],[l,u,h],[l,u,p],a,c),this.quad([f,d,h],[f,d,p],[f,u,p],[f,u,h],a,c),this}lathe(e,t,n,s,r,o,a=12,c=!1){const l=f=>{const d=s[Math.max(0,f-1)],u=s[Math.min(s.length-1,f+1)];return[u[0]-d[0],d[1]-u[1]]};for(let f=1;f<s.length;f++){const[d,u]=s[f-1],[h,p]=s[f],v=[h-d,u-p],m=c?l(f-1):v,g=c?l(f):v,y=this.vertices.length/3;for(let S=0;S<=a;S++){const b=S*Ct/a,w=Math.sin(b),T=Math.cos(b);if(this.axis.set(w*m[0],m[1],T*m[0]).transformDirection(this.frame),this.vertex([e+w*u,t+d,n+T*u],this.axis,r,o,S/a,d),this.axis.set(w*g[0],g[1],T*g[0]).transformDirection(this.frame),this.vertex([e+w*p,t+h,n+T*p],this.axis,r,o,S/a,h),S){const x=y+(S-1)*2;this.indices.push(x,x+2,x+3,x,x+3,x+1)}}}return this}handrail(e,t,n,s,r,o,a,c,l,f=0){const d=s/Ct,u=Math.hypot(n,d),h=this.vertices.length/3;for(let p=0;p<=a;p++){const v=f+o+(Ct-o*2)*p/a,m=Math.sin(v),g=Math.cos(v);for(let y=0;y<=c;y++){const S=y*Ct/c,b=Math.cos(S),w=Math.sin(S),T=this.axis.set(-g*b-m*w*d/u,w*n/u,-m*b+g*w*d/u);if(this.vertex([e-n*g+r*T.x,t+d*v+r*T.y,-n*m+r*T.z],T,l,je.brass,v*u,S*r),p&&y){const x=h+(p-1)*(c+1)+y-1;this.indices.push(x,x+1,x+c+2,x,x+c+2,x+c+1)}}}}orb(e,t,n,s,r,o,a=12){const c=Array.from({length:a+1},(l,f)=>[-Math.cos(f*Math.PI/a)*s,Math.sin(f*Math.PI/a)*s]);return this.lathe(e,t,n,c,r,o,a*2)}bake(e){const t=new ln;return e&&(t.userData.chartEnd=this.indices.length,e(this)),t.userData.grids=this.grids,t.setAttribute("position",new _t(new Float32Array(this.vertices),3)),t.setAttribute("normal",new _t(new Float32Array(this.normals),3)),t.setAttribute("pigment",new _t(new Float32Array(this.colours),4)),t.setAttribute("uv",new _t(new Float32Array(this.coordinates),2)),t.setAttribute("illumination",new _t(new Float32Array(this.vertices.length/3*2),2)),t.setIndex(this.indices),t.computeBoundingSphere(),t}}const xr={gallery:[je.wood,je.floor,je.brass],hall:[je.wood,je.floor,je.brass,je.panelling],book:[je.spine,je.leather,je.paper]};function ef(i,e){const t=i.index.array,{pigment:n}=i.attributes,s=Array.from({length:e.length+1},()=>[]);for(let o=0;o<t.length;o+=3){const a=e.indexOf(Math.round(n.getW(t[o])));s[a<0?e.length:a].push(t[o],t[o+1],t[o+2])}i.setIndex(s.flat());let r=0;for(const[o,{length:a}]of s.entries())a&&i.addGroup(r,a,o),r+=a;return i}const bi=2048;function eb(i){var d;const e=[],t=new O,n=new O,s=new O;function r(u,h,p,v,m=70){const g=Math.max(2,Math.ceil(p*m)),y=Math.max(2,Math.ceil(v*m));e.push({group:u,first:h,x:0,y:0,w:g,h:y})}const o=i.map((u,h)=>{var S;const{position:p,pigment:v}=u.attributes,m=new Float32Array(p.count*2);u.setAttribute("illumination",new _t(m,2));const g=u.index.array,y=u.userData.chartEnd??g.length;for(let b=0;b<y;b+=6){const w=g[b],T=(S=u.userData.grids)==null?void 0:S[w];if(T)b+=6*(T.cols*T.rows-1);else if(g[b+1]!==w+1||g[b+5]!==w+3)continue;t.fromBufferAttribute(p,w),n.fromBufferAttribute(p,w+(T?T.cols:1)),s.fromBufferAttribute(p,w+(T?(T.cols+1)*T.rows:3));const x=t.distanceTo(n),M=t.distanceTo(s);x*M<.002||v.getW(w)===je.brass||r(h,w,x,M)}return m});for(let u=0;u<ro.length*dr;u++)r(-1,u,Lo*ss,Bt,144);const a=[];let c=1,l=1,f=0;e.sort((u,h)=>h.h-u.h||h.w-u.w);for(const u of e){if(c+u.w+2>bi&&(l+=f+2,c=1,f=0),l+u.h+1>bi)throw new Error("Gallery light map overflow.");if(u.x=c,u.y=l,c+=u.w+2,f=Math.max(f,u.h),u.group<0){a[u.first]=u;continue}const h=u.x/bi,p=u.y/bi,v=(u.x+u.w)/bi,m=(u.y+u.h)/bi,g=(d=i[u.group].userData.grids)==null?void 0:d[u.first],y=o[u.group];if(!g)y.set([h,p,v,p,v,m,h,m],u.first*2);else{let S=u.first*2;for(let b=0;b<=g.rows;b++)for(let w=0;w<=g.cols;w++)y[S++]=h+(v-h)*w/g.cols,y[S++]=p+(m-p)*b/g.rows}}return{charts:e,shelves:a}}const Wi=3679004,cl=7422250,ki=1133633,Eo=599841,un=11697213,Nd=14264420,si=9066796,{brass:Rt}=je,es=1.01;function Dd(i,e,t,n,s,r=!1){const o=[[-t*_n,e,-t],[t*_n,e,-t],[n*_n,e,-n],[-n*_n,e,-n]];i.quad(o[0],o[1],o[2],o[3],s,r?je.floor:je.wood)}const tb=[[.079,.013],[.092,.013],[.1,.0075],[.15,.0072],[.2,.0088],[.236,.0118],[.25,.0085]],nb=[[.248,.008],[.253,.0125],[.262,.0178],[.272,.0208],[.281,.0216],[.29,.0208],[.3,.0178],[.309,.0125],[.314,.008]],ib=[[.312,.0085],[.326,.0118],[.362,.0088],[.42,.0072],[.462,.0075],[.47,.0125],[.489,.0125]],sb=[[.079,.045],[.098,.045],[.106,.038],[.115,.031],[.13,.0275],[.146,.0285],[.156,.0275],[.166,.022],[.18,.0195]],rb=[[.41,.0195],[.424,.022],[.436,.0285],[.448,.031],[.459,.027],[.47,.0275],[.481,.036],[.49,.044]];function ob(i,e){const t=tt*_n*2;i.box(0,-.106,-tt,t+.015,At-vt,.032,Eo),i.box(0,.028,-tt,t+.04,.084,.082,ki),i.box(0,.073,-tt,t+.036,.011,.086,un,Rt),i.box(0,.509,-tt,t+.028,.04,.052,un,Rt),e?(i.box(0,-.166,-tt,t+.02,.014,.057,un,Rt),i.box(0,-.19,-tt,t+.04,.034,.082,ki),i.box(0,-.024,-tt,t+.022,.024,.066,cl),i.box(0,.536,-tt,t+.041,.022,.077,Wi),i.box(0,.48,-tt,t+.02,.02,.027,si,Rt),i.box(0,.16,-tt,t+.012,.015,.018,si,Rt)):i.box(0,.536,-tt,t+.041,.022,.077,Wi);for(let n=-4;n<4;n++){const s=n*t/8;e?n===-4||n===0?(i.lathe(s,0,-tt,sb,un,Rt,18,!0),i.lathe(s,0,-tt,[[.18,.0195],[.41,.0195]],un,Rt,10),i.lathe(s,0,-tt,rb,un,Rt,18,!0),i.lathe(s,0,-tt,[[.187,.022],[.397,.022]],ki,je.wood,8),n===-4&&(i.lathe(s,0,-tt,[[.52,.055],[.55,.055],[.569,.028],[.58,.03]],un,Rt),i.orb(s,.6,-tt,.044,1599573,je.glass,7),i.lathe(s,0,-tt,[[.63,.025],[.643,.01]],Nd,Rt))):(i.lathe(s,0,-tt,tb,si,Rt,10,!0),i.lathe(s,0,-tt,nb,Nd,Rt,14,!0),i.lathe(s,0,-tt,ib,si,Rt,10,!0)):(n%2===0&&i.box(s,.29,-tt,.021,.44,.018,si,Rt),n===-4&&i.orb(s,.6,-tt,.05,1599573,je.glass,4))}}function C0(i,e){const t=Ht*_n*2,n=Zt-Ht;for(let s=0;s<=dr;s++){const r=Oa+za*s;i.box(0,r-.018,-Zt+(n+.051)/2,t,.036,n+.051,cl),e&&(i.box(0,r-.016,-Ht+.051,t,.007,.007,un,Rt),i.box(0,r-.039,-Ht+.017,t,.01,.041,Wi),i.box(0,r-.002,-Ht+.05,t,.004,.008,9723961))}}function ab(){const i=new ms;return C0(i,!0),i.bake()}function lb(i,e){const t=Ht*_n*2;i.box(0,vt/2,-Zt+.009,Zt*_n*2+.012,vt,.02,1117705),i.box(0,.071,-Ht-.085,t,.142,.2,Eo),i.box(0,vt-.1,-Ht-.08,t,.2,.198,ki),e&&(i.box(0,.035,-Ht+.025,t,.065,.066,Wi),i.box(0,.069,-Ht+.028,t,.008,.052,si,Rt),i.box(0,vt-.068,-Ht,t,.074,.151,Wi),i.box(0,vt-.106,-Ht,t,.014,.12,un,Rt),i.box(0,vt-.013,-Ht,t,.025,.19,cl)),C0(i,e);for(const n of[-1,1]){const s=n*(t/2-.053);if(i.box(s,vt/2,-Ht-.065,.113,vt,.27,ki),e){i.box(s,1.19,-Ht+.074,.08,2.076,.011,Eo);for(let r=-1;r<=1;r++)i.box(s+r*.031,1.19,-Ht+.081,r===0?.018:.005,2.065,.009,r?un:ki,r?Rt:je.wood);for(const r of[.08,vt-.083])i.box(s,r,-Ht+.025,.168,.166,.158,Wi),i.box(s,r,-Ht+.1,.142,.122,.023,si,Rt),i.box(s,r,-Ht+.113,.117,.098,.012,ki)}}}function cb(i,e){const t=Zt*_n;for(const n of[-1,1]){const s=n*(es+t)/2;if(i.box(s,vt/2,-Zt+.057,t-es,vt,.116,ki),i.box(s,.08,-Zt+.13,t-es,.16,.061,Wi),i.box(n*(es+.034),1.09,-Zt+.088,.11,2.18,.17,cl),i.box(n*(es+.065),1.09,-Zt+.181,.013,2.18,.022,un,Rt),e){i.box(n*(es-.012),1.09,-Zt+.099,.028,2.18,.201,Wi);for(const[r,o]of[[.56,.671],[1.537,1.15]]){i.box(s,r,-Zt+.111,.368,o,.037,Eo);for(const a of[-1,1])i.box(s+a*.183,r,-Zt+.139,.014,o,.014,si,Rt),i.box(s,r+a*o/2,-Zt+.139,.382,.014,.014,si,Rt)}}}i.box(0,vt-.108,-Zt+.1,t*2,.22,.24,Eo),i.box(0,vt-.106,-Zt+.235,t*2,.082,.05,ki),i.box(0,vt-.218,-Zt+.102,es*2+.22,.022,.25,un,Rt)}function fb(i,e){for(const t of[-1,1]){const n=t*Un;if(i.orb(n,bn,0,.116,16772532,je.lamp,e?18:5),i.lathe(n,bn,0,[[.096,.055],[.137,.023],[.153,.011],[.45,.009],[.49,.061],[.51,.067]],si,Rt),e){const s=[[.085,.067],[.093,.071],[.105,.064],[.111,.047],[.137,.031],[.142,.019],[.165,.019]];i.lathe(n,bn,0,s,un,Rt,24),i.lathe(n,bn,0,[[-.157,.004],[-.132,.014],[-.125,.021],[-.12,.027],[-.109,.047]],un,Rt,16),i.lathe(n,bn,0,[[.203,.017],[.294,.017]],un,Rt),i.lathe(n,bn,0,[[.4,.023],[.455,.035],[.487,.088],[.492,.119],[.51,.119]],un,Rt,24);for(let r=0;r<6;r++){i.place(n,bn,0,On*r+.18);for(let o=0;o<14;o++){const a=(c,l)=>{const f=l*Math.PI/14;return[c*.0021,-.118*Math.cos(f),.118*Math.sin(f)]};i.quad(a(-1,o),a(1,o),a(1,o+1),a(-1,o+1),un,Rt)}i.quad([-.028,.107,.049],[0,.075,.091],[.028,.107,.049],[0,.136,.034],8226369,Rt)}i.place()}}}function Id(i){const e=new ms;for(let t=0;t<6;t++)e.place(0,0,0,-t*On),Dd(e,0,tt,Zt+.002,9463116,!0),Dd(e,vt,Zt+.002,tt,2117185),ob(e,i),i&&(e.box(0,.002,-tt-.114,(tt+.114)*2*_n,.003,.044,4139034),e.box(0,.004,-tt-.114,(tt+.114)*2*_n,.002,.009,un,Rt),e.box(0,vt-.023,-tt-.074,(tt+.074)*2*_n,.049,.12,Wi),e.box(0,vt-.053,-tt-.102,(tt+.102)*2*_n,.012,.052,si,Rt)),t%3?lb(e,i):cb(e,i);return e.place(),fb(e,i),e.bake()}const Uf=-.3,N0=.214,Es=(i,e=0)=>[.024*i+.039*i*Math.abs(i)+e,N0*i-e*.4,-.039*i+Math.abs(e)*.64];function D0(i,e=0){for(let n=0;n<12;n++){const s=n/12,r=(n+1)/12,o=(a,c)=>{const[l,f,d]=Es(a,c*(.0031-.00262*a));return[l,f,d+9e-4]};i.quad(o(s,-1),o(s,1),o(r,1),o(r,-1),15125656,je.feather,[[0,.5],[0,.5],[0,.5],[0,.5]])}for(const n of[-1,1]){const s=(r,o=!1)=>Es(r+.128*(1-r)*Math.min(1,(r-.202)*31),(n<0?-.0235:.0175)*Math.pow(Math.max(0,Math.sin(Math.PI*(r-.202)/.798)),.64)*(o?.49:1));for(let r=0;r<32;r++){const o=.202+.798*r/32,a=.202+.798*(r+1)/32;i.quad(Es(o),s(o),s(a,(r+n*3)%9===1),Es(a),n<0?13876614:15853267,je.feather,[[0,o],[1,o],[1,a],[0,a]])}}e&&ub(i,e)}function ub(i,e){const n=(r,o)=>{const a=o/8*Math.PI*2,[c,l,f]=Es(r),d=Math.min(1,Math.max(.12,(r-e)/.055)),u=(.0033-.0024*Math.max(0,r))*d;return[c+u*Math.cos(a),l,f+u*Math.sin(a)]},s=[e,e+.012,e+.03,e+.055,-.06,0,.1,.2,.32,.5];for(let r=1;r<s.length;r++)for(let o=0;o<8;o++){const a=s[r-1],c=s[r];i.quad(n(a,o+1),n(a,o),n(c,o),n(c,o+1),r<3?2364943:15125656,je.feather,[[0,.5],[0,.5],[0,.5],[0,.5]])}}const db=()=>Es(Uf),hb=i=>Es(Uf+i/N0);function pb(){const i=new ms;D0(i,Uf);const e={value:-1},t=new zt({side:dn,uniforms:{lip:e},vertexShader:`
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
    `}),n=new Pt(i.bake(),t);return n.matrixAutoUpdate=!1,n.visible=!1,{mesh:n,place(s,r){e.value=r,n.matrix.copy(s),n.matrixWorldNeedsUpdate=!0},dispose(){n.removeFromParent(),n.geometry.dispose(),t.dispose()}}}const va=1.098,vi=1592128,xa=796964,Od=1524537,hn=6502691,Yt=11367736,{brass:Lt,floor:zd}=je,ya=At/kn,rr=Ct/kn,ws=Fa*At/Ct;function It(i,e,t){return[jn-e*Math.cos(i),t,-Math.sin(i)*e]}function mb(i){const e=new ms;for(let t=0;t<kn;t++){const n=t*rr,s=t*ya,r=In,o=ac,a=4,c=f=>o+f*(r-o);e.grid(a,1,9723969,je.tread,(f,d)=>[It(n+rr*f,c(d),s),[0,1,0]]),e.quad(It(n,o,s),It(n,r,s),It(n,r,s-ya),It(n,o,s-ya),vi);const l=f=>s-ya*(1-f)-dh;e.grid(3,a,7490099,je.soffit,(f,d)=>{const u=n+d*rr,h=At/Ct;return[It(u,c(f),l(d)),[h*Math.sin(u),-c(f),-h*Math.cos(u)]]});for(const f of[o,r])e.grid(a,1,vi,je.wood,(d,u)=>{const h=n+d*rr,p=s+(l(d)-s)*u;return[It(h,f,p),[-Math.cos(h),0,-Math.sin(h)],[h*f,p]]}),e.grid(a,1,Yt,Lt,(d,u)=>{const h=n+d*rr,p=l(d)+.016*(1-u);return[It(h,f+(f===o?-.0015:.0015),p),[-Math.cos(h),0,-Math.sin(h)],[h*f,p]]});e.quad(It(n,o,s+.001),It(n,r,s+.001),It(n+.019,r,s+.001),It(n+.019,o,s+.001),Yt,Lt),e.quad(It(n-.001,o,s),It(n-.001,o,s-.018),It(n-.001,r,s-.018),It(n-.001,r,s),Yt,Lt);for(const f of[lc,$r]){const d=f===$r;if(d&&t===0)continue;const[u,,h]=It(n+Fa,f,s),p=s+ws;if(d&&(t===1||t===kn-1))e.lathe(u,p,h,[[-ws,.051],[.009-ws,.051],[.018-ws,.046],[.049,.043],[.079,.032],[.142,.03],[.192,.024],[.561,.024],[.608,.036],[.632,.03],[.709,.026],[.738,.04],[.766,.023]],Yt,Lt,18),e.lathe(u,p,h,[[.18,.025],[.202,.028],[.529,.028],[.574,.025]],vi,je.wood),e.orb(u,p+.78,h,.043,1799513,je.glass,8);else{const v=d?.026:.016;e.lathe(u,p,h,[[-ws,v],[.009-ws,v],[.017-ws,v*.82],[.052,.016],[.091,.013],[.24,.01],[.372,.0115],[.386,.011],[.394,.018],[.408,.0232],[.42,.0245],[.432,.0232],[.446,.018],[.454,.011],[.47,.0125],[.669,.011],[.693,.025]],Yt,Lt,12,!0)}}}for(const t of[lc,$r]){const n=t===$r?rr:0,s=n?Fa:0;e.handrail(jn,.699,t,At,.023,n,kn*5,12,12814403,s),e.handrail(jn,.634,t,At,.008,n,kn*3,6,10380855,s)}return e.bake()}function Fd(i,e,t,n,s,r){for(const o of[-1,1])i.box(e+o*(n/2+.04),t,r,.08,s+.16,.084,hn),i.box(e,t+o*(s/2+.04),r,n,.08,.084,hn),i.box(e+o*(n/2+.011),t,r+.05,.018,s+.052,.026,Yt,Lt),i.box(e,t+o*(s/2+.011),r+.05,n+.004,.018,.026,Yt,Lt),i.box(e+o*(n/2+.073),t,r+.044,.009,s+.151,.013,Yt,Lt),i.box(e,t+o*(s/2+.073),r+.044,n,.009,.013,Yt,Lt)}function gb(i){const e=new ms,t=lt/2-Zt,n=jn+In+.066,s=Dn-.09,r=1.055,o=t-.002,a=jn-In-.06,c=(u,h,p,v)=>e.quad([u,-.003,v],[h,-.003,v],[h,-.003,p],[u,-.003,p],5256220,Lt);c(a-.023,a+.023,-t,t);for(const u of[-1,1]){const h=u*o,p=u*(t+.025);c(s,n,Math.min(h,p),Math.max(h,p))}for(const u of[0,vt]){const h=In+.01;for(let g=0;g<48;g++){const y=g*Ct/48,S=(g+1)*Ct/48,b=w=>(In+.06)/Math.max(Math.abs(Math.cos(w)),Math.abs(Math.sin(w)));e.quad(It(y,h,u),It(S,h,u),It(S,b(S),u),It(y,b(y),u),u?Od:8873032,u?je.wood:zd),u||e.quad(It(y,h,.002),It(S,h,.002),It(S,h+.018,.002),It(y,h+.018,.002),Yt,Lt),u||e.quad(It(y,h,0),It(S,h,0),It(S,h,vt-At),It(y,h,vt-At),vi)}const p=a,v=u?je.wood:zd,m=u?Od:8873032;e.quad([s,u,o],[p,u,o],[p,u,-o],[s,u,-o],m,v);for(const g of[-1,1]){const y=(In+.06)*g,S=g<0?y:o*g,b=g<0?o*g:y;e.quad([p,u,S],[n,u,S],[n,u,b],[p,u,b],m,v)}}e.box(n,vt/2,0,.09,vt,2*t,1263165,je.panelling);const l=.407,f=Cn+l,d=Cn-l;for(const u of[-1,1])e.box((n+r)/2,vt/2,u*t,n-r,vt,.089,vi,je.panelling),e.box((Dn-.021-1.56)/2,vt/2,u*t,1.56+Dn-.021,vt,.083,xa),e.box(n-.05,.122,u*(t/2),.06,.24,t,hn),e.box(n-.05,.246,u*(t/2),.05,.014,t,Yt,Lt),e.box(r+.018,1.08,u*(t-.057),.04,2.16,.034,Yt,Lt);e.box(Dn-.054,vt/2,(d-t)/2,.108,vt,t+d,vi,je.panelling),e.box((va+n)/2,vt/2,d-.043,n-va+.052,vt,.086,vi,je.panelling),e.box(va+.055,vt/2,d-.046,.11,vt,.096,vi);for(const u of[-1,1]){const h=u<0?Dn:va;e.box(h+u*.051,vt/2,(f+t)/2,.101,vt,t-f,vi),e.box(h+u*.051,2.239,Cn,.101,.322,2*l,vi),e.box(h+u*.724,1.053,Cn,.072,2.135,.874,u<0?7688757:xa),e.box(h+u*.364,-.025,Cn,.736,.066,.885,hn),e.box(h+u*.364,2.102,Cn,.736,.062,.885,xa);for(const p of[-1,1])e.box(h+u*.362,1.04,Cn+p*(l+.022),.754,2.08,.06,xa);{e.place(h,0,Cn,-u*Math.PI/2),Fd(e,0,1.028,.806,2.04,.04);for(const p of[-1,1])e.box(.399*p,.059,-.33,.021,.12,.65,hn),e.box(.396*p,.125,-.33,.026,.009,.65,Yt,Lt),e.box(.361*p,1.02,-.671,.014,2.04,.015,hn);e.place()}}e.place(Dn,0,0,Math.PI/2);{Fd(e,0,Mr,_i,wi,.05);const u=_i/2,h=Mr-wi/2,p=h+wi;e.quad([-u,h,.048],[u,h,.048],[u,p,.048],[-u,p,.048],2445389,je.glass)}return e.bake(u=>{xb(u,n-.045,-t+.0445,d-.086),vb(u,t-.0415),yb(u)})}function ho(i,e,t,n){const s=(t-e)/n;for(let o=0;o<n;o++){const a=e+s*(o+.5);for(const[c,l]of[[.295,.875],[.928,2.249]]){const f=(v,m)=>{const g=s/2-.035-v,y=c+v,S=l-v;return[[a-g,y,m],[a+g,y,m],[a+g,S,m],[a-g,S,m]]},d=f(0,3e-4),u=f(.012,.009),h=f(.017,.009),p=f(.031,3e-4);for(let v=0;v<4;v++){const m=(v+1)%4;i.quad(d[v],d[m],u[m],u[v],1392951),i.quad(u[v],u[m],h[m],h[v],6640176,Lt),i.quad(h[v],h[m],p[m],p[v],798247)}}}const r=(e+t)/2;i.box(r,.901,.005,t-e,.024,.01,1720630),i.box(r,2.331,.006,t-e,.09,.012,hn),i.box(r,2.28,.006,t-e,.011,.011,9793600,Lt)}function vb(i,e,t){const n=_i/2+.081;i.place(Dn,0,0,Math.PI/2),ho(i,n,e,3),ho(i,-.924,-n,1);for(const[s,r]of[[n,e],[-.924,-n]]){const o=(s+r)/2;i.box(o,.122,.007,r-s,.24,.018,hn),i.box(o,.246,.005,r-s,.014,.018,Yt,Lt)}i.place()}function xb(i,e,t,n){i.place(e,0,0,-Math.PI/2),ho(i,t+.019,n-.019,5),i.place(0,0,t),ho(i,1.13,e-.014,2),i.place(0,0,n,Math.PI),ho(i,-e+.014,-1.211,2)}function yb(i){const e=Co,t=12751441;i.place(Dn,0,Cn,Math.PI/2),i.box(0,e-.032,-.399,.812,.064,.576,7357477),i.box(0,e-.021,-.111,.807,.007,.009,t,Lt),i.box(0,e-.056,-.113,.801,.012,.012,hn),i.box(0,e-.112,-.167,.757,.094,.054,5320474),i.box(0,e-.152,-.137,.723,.004,.006,Yt,Lt);for(const u of[-1,1])i.box(.343*u,e-.156,-.37,.055,.202,.451,hn),i.box(.335*u,1.538,-.677,.031,1.033,.03,hn),i.box(.311*u,1.538,-.678,.005,1.034,.028,Yt,Lt),i.box(.395*u,1.039,-.395,.011,.039,.555,hn),i.box(.393*u,1.06,-.393,.015,.004,.557,Yt,Lt);i.box(0,1.119,-.68,.658,.018,.024,hn),i.box(0,1.137,-.679,.63,.004,.022,Yt,Lt);const{foot:n,head:s,low:r,high:o,half:a}=_s,c=(u,h,p=0)=>[u,e+ye(r,o,h)+p,ye(n,s,h)],l=(u,h,p,v,m,g,y)=>i.quad(c(u,p,m),c(h,p,m),c(h,v,m),c(u,v,m),g,y);l(-a,a,0,1,0,7357477,je.wood),l(-a+.03,a-.03,.055,.945,.0012,1004094,je.leather);for(const u of[.012,.018]){const h=a-.03-u,p=.055+u/.4,v=.945-u/.4;for(const m of[-1,1])l(m*h-9e-4,m*h+9e-4,p,v,.0019,t,Lt);l(-h,h,p,p+.0045,.0019,t,Lt),l(-h,h,v-.0045,v,.0019,t,Lt)}i.quad([-a,e,n],[a,e,n],c(a,0),c(-a,0),hn),i.quad([a,e,s],[-a,e,s],c(-a,1),c(a,1),hn);for(const u of[-1,1]){const h=[[u*a,e,s],[u*a,e,n],c(u*a,0),c(u*a,1)];u>0&&h.reverse(),i.quad(...h,hn)}i.box(0,e+r+.006,n+.003,2*a,.026,.011,hn),i.box(0,e+r+.0195,n+.003,2*a-.004,.0015,.007,Yt,Lt);const f=e+hr;i.box(0,e+hr/2,(s-.687)/2,.79,hr,s+.687,6043680),i.box(0,f-.004,s+.002,.79,.004,.003,Yt,Lt);const d=mo;i.lathe(d.x,f,d.z,[[0,.047],[.006,.05],[.012,.048],[.015,.036]],Yt,Lt,16),i.lathe(d.x,f,d.z,[[.014,.035],[.019,.042],[.025,.044],[.063,.041],[.067,.038],[.081,.024]],731431,je.glass,10),i.lathe(d.x,f,d.z,[[.025,.045],[.027,.045],[.028,.044]],Yt,Lt,10),i.lathe(d.x,f,d.z,[[.062,.042],[.065,.042],[.066,.04]],Yt,Lt,10),i.lathe(d.x,f,d.z,[[.086,.019],[.086,0]],530457,je.shade,16),i.lathe(d.x,f,d.z,[[.08,.025],[.086,.024],[.088,.029],[.096,.029],[.096,.018],[.074,.016]],t,Lt,16),i.place(Dn+d.z,f+.083,Cn-d.x,Math.PI/2),D0(i)}const Ud=[7616042,2379325,7228209,6635820,2967867,1784115,4859173,4143153,8934193,4929059,1653554,6370085,3360832,4857889,2108720,9852979,7819307,6043682,5128228];function bb(i,e,t,n){const s=e/2,r=n/2,o=s-oo;i.box(0,0,0,2*o,t-.013,n-.023,14731160,je.paper);for(const a of[-1,1])i.box(a*(s-oo/2),0,-.004,oo,t,n-.008,1462852,je.leather);return i.box(0,0,r-.013,s*1.91,t-.008,.012,3351320,je.leather)}function I0(i,e,t,n,s,r){const o=e/2,a=n/2,c=r===0?[[0,0],[1,0]]:[[0,-.004],[.012,.001],[.025,0]];if(r){if(r>1)for(const d of[.13,.302,.608,.854])c.push([d-.019,0],[d-.008,.0022],[d+.008,.0022],[d+.019,0]);c.push([.975,0],[.988,.001],[1,-.004])}const l=[1,5,12][r];function f(d,u){const h=d/l*2-1;return[o*h,-.177+c[u][0]*t,a+c[u][1]-(r?.009*h*h:0)]}for(let d=1;d<c.length;d++)for(let u=0;u<l;u++){const h=c[d-1][0],p=c[d][0];i.quad(f(u,d-1),f(u+1,d-1),f(u+1,d),f(u,d),s,je.spine,[[u/l,h],[(u+1)/l,h],[(u+1)/l,p],[u/l,p]])}if(r)for(const d of[0,c.length-1])for(let u=0;u<l;u++){const h=f(u,d),p=f(u+1,d),v=[p[0],p[1],a-.015],m=[h[0],h[1],a-.015];d?i.quad(h,p,v,m,s,je.leather):i.quad(p,h,m,v,s,je.leather)}}function Mb(i){const e=new ms,t=Lo-.002;return i&&bb(e,t,Bt,Xi),I0(e,t,Bt,Xi,2379844,i),ef(e.bake(),xr.book)}function kd(i,e){const t=new Do(e,i,pr),n=new Ds(new Float32Array(pr*4),4);e.setAttribute("binding",n);const s=new Ds(new Float32Array(pr*4),4);return e.setAttribute("chart",s),{mesh:t,style:n,chart:s}}function ba(i,e,t,n=!1){const s=fs(410),r=Mp(),{mesh:o,style:a,chart:c}=kd(i.books,Mb(e)),l=new Map,f=[],d=new Xt;let u=0;for(const E of ro)for(let P=0;P<dr;P++){let U=0;for(let C=0;C<ss;C++){const R=s();(C===0||R>.54)&&(U=Ud[Math.floor(s()*Ud.length)]);const D=.82+s()*.39,H=(s()-.5)*.08,V=(s()-.5)*.006+(s()-.34)*.012,Y=(s()-s())*.008,N=nl(E,il(C),ff(P),Ht+Xi/2+V);d.position.set(N.x,N.y,N.z),d.rotation.set(0,-E*On+Y,0,"YXZ"),d.updateMatrix(),o.setMatrixAt(u,d.matrix);const q=t==null?void 0:t[ro.indexOf(E)*dr+P];q&&c.setXYZW(u,(q.x+q.w*C/ss)/bi,q.y/bi,q.w/ss/bi,q.h/bi);const J=r({wall:E,row:P,column:C});f.push(J),a.setXYZW(u,(U>>16)*(D+H)/255,(U>>8&255)*D/255,(U&255)*(D-H)/255,J),l.set(ts({wall:E,row:P,column:C}),u++)}}const h=e?ss*dr:pr,p=e?ro.map((E,P)=>{const U=D=>{const H=h*D.itemSize;return new Ds(D.array.subarray(P*H,(P+1)*H),D.itemSize)},C=o.geometry.clone();C.setAttribute("binding",U(a)),C.setAttribute("chart",U(c));const R=new Do(C,i.books,h);return R.instanceMatrix=U(o.instanceMatrix),R.computeBoundingSphere(),R.boundingSphere.radius+=.08,R}):[o],v=E=>{p[Math.floor(E/h)].instanceMatrix.needsUpdate=!0},m=o.instanceMatrix.array.slice(),g=new Map,y=a.array.slice(),S=f.slice();function b(){const E=new ms;I0(E,Lo-.002,Bt,Xi,2379844,e);const P=kd(i.glints??i.books,E.bake());return P.mesh.visible=!1,P.mesh.frustumCulled=!1,P.mesh.count=0,P}const w=n?b():void 0;let T;const x=E=>l.get(ts(E)),M=E=>{const P=x(E);o.setMatrixAt(P,g.has(P)?Bd(E,S[P]):new Oe().fromArray(m,P*16)),v(P)};function z(E){for(let P=0;P<pr;P++)a.setW(P,S[P]);for(const P of E)a.setW(x(P),-2);for(const P of p)P.geometry.attributes.binding.needsUpdate=!0}return{cases:p,reserve:z,glints:w==null?void 0:w.mesh,appearance(E){const P=x(E);return new ot(a.getX(P),a.getY(P),a.getZ(P),S[P])},lightAt(E){return new ot().fromBufferAttribute(c,x(E))},at(E){const P=x(E);return g.has(P)?Bd(E,S[P]):new Oe().fromArray(m,P*16)},fill(E,P){const U=Array.from(g.values());g.clear(),a.array.set(y);for(let C=0;C<S.length;C++)S[C]=f[C];for(let C=0;C<E.length;C++){const R=E[C],D=x(R),H=bp((P==null?void 0:P[C])??String(D)),V=fs(44441+H*357673),Y=.3+V()*.152;g.set(D,R),S[D]=128+H,a.setXYZW(D,.034+.068*V(),Y,Y*(.59+.28*V()),S[D])}for(const C of[...U,...E])M(C);if(w){const C=w.mesh;C.count=0;for(const R of g.keys()){const D=C.count++;C.instanceMatrix.copyAt(D,o.instanceMatrix,R),w.style.copyAt(D,a,R),w.chart.copyAt(D,c,R)}C.instanceMatrix.needsUpdate=w.style.needsUpdate=w.chart.needsUpdate=!0}z([])},pull(E,P){if(T&&M(T),E){const U=x(E);o.getMatrixAt(U,d.matrix),d.matrix.multiply(new Oe().makeTranslation(0,0,P)),o.setMatrixAt(U,d.matrix),v(U)}T=E}}}function Bd(i,e=128){const t=Sp(e),n=nl(i.wall,il(i.column),ff(i.row),Ht+Xi/2+t);return new Oe().compose(new O(n.x,n.y,n.z),new Tt().setFromAxisAngle(new O(0,1,0),-i.wall*On+.011*Math.sin(e)),new O(1,1,1))}const As=16,Ka=8;function Or(i,e){const t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{alpha:!1})}function Us(i){return O0(i.canvas)}function O0(i){const e=new dg(i);return e.minFilter=Zn,e.magFilter=Wt,e.anisotropy=4,e}function Sb(){const t=Or(1280,960);t.fillStyle="white",t.fillRect(0,0,4*320,2*480);for(let n=0;n<8;n++){t.save(),t.translate(n%4*320,Math.floor(n/4)*480),t.fillStyle="#432915",t.font='italic 12px "Crimson Pro", serif',t.textAlign="center",t.fillText("The Library of Babel",320/2,30),t.strokeStyle=t.fillStyle,wt(t,320/2,458,5);for(const r of[-1,1])kt(t,320/2+r*10,458,320/2+r*29,458,.75);t.fillRect(37,37,246,.75),t.fillStyle="#24170e",t.font='9.5px "Crimson Pro", serif';const s=mh("Babel",n+3).split(`
`);for(const[r,o]of s.entries())t.save(),t.translate(320/2,53+r*388/(Rp-1)),t.scale(252/t.measureText(o).width,1),t.fillText(o,0,0),t.restore();t.restore()}return Us(t)}function kt(i,e,t,n,s,r=1){i.lineWidth=r,i.beginPath(),i.moveTo(e,t),i.lineTo(n,s),i.stroke()}function wt(i,e,t,n,s=6,r=.38){i.beginPath();for(let o=0;o<=s*2;o++){const a=o/(s*2)*Ct,c=(o%2?r:1)*n;i.lineTo(e+Math.sin(a)*c,t-Math.cos(a)*c)}i.fill()}function tn(i,e,t,n,s,r=1,o=0){i.lineWidth=r,i.beginPath();for(let a=0;a<=s;a++){const c=a/s*Ct+o;i.lineTo(e+Math.sin(c)*n,t-Math.cos(c)*n)}i.closePath(),i.stroke()}function wb(){const e=Ap,t=Or(1856,e),n=fs(1717);let s=0,r=0;for(let o=0;o<e/2;o++){r||(r=6+Math.floor(n()*5),s=n()-.5);const a=155+63*s+(n()-.5)*81-(r===1?77:r===2?24:0);r--,t.fillStyle="rgb("+a+",0,0)",t.fillRect(0,o*2,1856,2),t.strokeStyle="rgba(35,0,0,.76)",kt(t,0,o*2,1856,o*2+1.24*(n()-.5),.88)}t.globalCompositeOperation="lighter";for(const[o,a]of[["#0000cb",2.75],["#00f400",0]]){t.save(),t.translate(1856/2+a,e/2+a),t.fillStyle=t.strokeStyle=o;for(const c of[-1,1]){for(const l of[136,151])kt(t,-1856/2+67,c*l,1856/2-67,c*l,4);for(const l of[1856/2-68,1856/2-83])kt(t,c*l,-151,c*l,151,4);for(let l=0;l<810;l+=28)wt(t,c*l,-167,4,6,.8),wt(t,c*l,167,4,6,.8);for(let l=0;l<2;l++){const f=c*(285+l*338);tn(t,f,0,27,6,4),wt(t,f,0,15);for(const d of[-1,1])kt(t,f+d*45,0,f+d*135,0,3),wt(t,f+d*149,0,7,4)}wt(t,810*c,0,29,8,.23)}tn(t,0,0,109,6,4),tn(t,0,0,96,6,3),tn(t,0,0,72,48,3),wt(t,0,0,61,8,.28),t.restore()}return Us(t)}function Tb(){const i=Or(As*96,Ka*384),e=fs(451),t=ao;i.fillStyle="#000",i.fillRect(0,0,i.canvas.width,i.canvas.height);for(let n=0;n<As*Ka;n++){i.save(),i.translate(n%As*96+48,Math.floor(n/As)*384),i.scale(.75,.75);const s=3+Math.floor(e()*6);i.fillStyle=i.strokeStyle="#f00";const r=e()<.54,o=wp[n-Tp],a=r||o!==void 0;for(const l of[23,72,202,360,447,489]){const f=e()*2+1;(!a||l<100||l>400)&&(kt(i,-55,l-4,55,l-4,f),kt(i,-55,l+4,55,l+4,1.5))}e()<.8&&(i.fillStyle="#00bf00",i.fillRect(-59,91,118,96),i.fillStyle="#f00",i.lineWidth=1.5,i.strokeRect(-46,98,92,82));const c=l=>Array.from({length:l},()=>t[Math.floor(e()*t.length)]).join("");if(i.textAlign="center",i.font='bold 21px "Crimson Pro", Georgia, serif',i.fillText(c(s),0,134,80),i.font="17px Georgia, serif",i.fillText(c(5),0,157,67),a){i.save(),i.translate(1,282),i.rotate(Math.PI/2),i.font='italic 27px "Crimson Pro", Georgia, serif';const l=r?c(10):"";i.fillText(o??l,0,7,136),i.restore()}else{const l=4+n%5;i.lineWidth=1.2,i.strokeRect(-44,221,88,121),n%3&&i.strokeRect(-38,227,76,109);for(const f of[-32,32])for(const d of[236,327])wt(i,f,d,7,4);tn(i,0,282,32,l,1.5),tn(i,0,282,28,l,1),wt(i,0,282,16,l,.32+e()*.35);for(const f of[48,404,468]){wt(i,0,f,9,l);for(const d of[-28,28])wt(i,d,f,5,4)}}n%4!==2&&(i.font="20px Georgia, serif",i.fillText(c(3),0,430)),i.restore()}return Us(i)}function kf(i,e){i.save(),i.scale(e,e),i.lineCap="round";const t=fs(701);function n(s,r,o,a,c,l){const f=(t()-.5)*.46,d=s+Math.sin(o)*a,u=r-Math.cos(o)*a,h=s+Math.sin(o+f)*a*.51,p=r-Math.cos(o+f)*a*.51;if(i.beginPath(),i.moveTo(s,r),i.quadraticCurveTo(h,p,d,u),i.lineWidth=1.22+c**1.78*(l?.39:.51),i.stroke(),c){const v=.35+t()*.32;for(const m of[-1,1])n(d,u,o*.78+m*v,a*(.62+t()*.18),c-1,l)}else l?wt(i,d,u,2.2,5):(i.beginPath(),i.ellipse(d,u,2.9,7.6,o,0,Ct),i.fill())}i.beginPath(),i.moveTo(-26,54),i.bezierCurveTo(-4,47,-14,12,-6,-21),i.lineTo(7,-18),i.bezierCurveTo(0,13,4,47,25,54),i.fill();for(const s of[-1,1])n(0,-5,s*1.03,48,5,!1),n(0,-14,s*.32,36,5,!1),n(0,47,Math.PI+s*1.27,38,4,!0),n(0,46,Math.PI+s*.62,37,4,!0),i.lineWidth=1.4,kt(i,s*21,54,s*136,54,1.5),wt(i,s*146,54,6,4);n(0,47,Math.PI,31,3,!0),i.restore()}function _b(i,e,t,n){i.save(),i.translate(e,t),i.scale(n/920,n/920),i.strokeStyle=i.fillStyle="#705433";for(const s of[-1,1])wt(i,0,372*s,13,6),kt(i,-186,372*s,-31,372*s,1.7),kt(i,31,372*s,186,372*s,1.7);tn(i,0,0,238,6,2.5),tn(i,0,0,223,6,1.4),tn(i,0,0,183,100,2);for(let s=0;s<6;s++)wt(i,0,208,6,6),i.rotate(Ct/6);i.fillStyle=i.strokeStyle="#285540",kf(i,1),i.restore()}function Hd(i){const e=i?1:8,t=i?320:200,n=Or(e*t,t*4);n.fillStyle="#000",n.fillRect(0,0,n.canvas.width,n.canvas.height);for(let s=0;s<e;s++){n.save(),n.translate((s+.5)*t,0),n.scale(t/320,t/320),n.strokeStyle=n.fillStyle="#f00";for(const a of[30,104,177,504,565,880,950,1162,1242])kt(n,-149,a-7,149,a-7,2),kt(n,-149,a,149,a,5);const r=5+s%4;for(const a of[62,531,914,1200])for(let c=-4;c<=4;c++)wt(n,c*31,a,c%3?6:10,r);n.lineWidth=3,n.strokeRect(-121,192,242,274),n.fillStyle="#005800",n.fillRect(-135,181,270,296),n.fillStyle="#ff0000",n.strokeRect(-114,200,228,259),i&&(n.textAlign="center",n.font='600 43px "Crimson Pro",Georgia,serif',n.fillText("Catalogue",0,311,215),n.font='italic 34px "Crimson Pro",Georgia,serif',n.fillText("of catalogues",0,369,201));for(const a of[245,412])wt(n,0,a,12,6);const o=[6,48,8,6,12,48,6,8][s];if(tn(n,0,722,128,o,4),tn(n,0,722,118,o,2),s%2){for(const a of[-1,1])for(const c of[592,850])wt(n,a*106,c,15,4);n.lineWidth=2,n.strokeRect(-137,573,274,295)}n.save(),n.translate(0,722),kf(n,.61),n.restore(),wt(n,0,1052,48,(s+3)%5+5,.31+s*.027),s%3&&tn(n,0,1052,56,o,3);for(const a of[-1,1])wt(n,a*84,1052,18,r+1);n.restore()}return Us(n)}function z0(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,s);for(let r=0;r<2;r++){i.save(),r&&i.transform(0,1,1,0,0,0),i.beginPath(),i.moveTo(4,4),i.bezierCurveTo(37,77,97,112,137,65),i.bezierCurveTo(172,19,110,5,98,30),i.bezierCurveTo(86,58,121,64,126,45),i.moveTo(65,73),i.bezierCurveTo(110,90,149,43,182,41),i.bezierCurveTo(200,39,224,51,231,70),i.moveTo(134,61),i.bezierCurveTo(190,0,264,25,296,25),i.lineWidth=2.7,i.stroke();for(let o=0;o<10;o++)i.save(),i.translate(34+o*12,47+Math.sin(o*.36)*32),i.rotate(-.63+o*.164),i.beginPath(),i.ellipse(1,-12,3.1,9,0,0,Ct),i.fill(),i.restore();wt(i,188,51,18,7),wt(i,222,41,8,4),wt(i,28,26,12,5),i.restore()}i.restore()}const F0=[{text:"Catalogue",y:-433,max:608,font:'600 132px "Crimson Pro", Georgia, serif'},{text:"of catalogues",y:493,max:555,font:'italic 80px "Crimson Pro", Georgia, serif'}];function Eb(i){i.save(),i.globalCompositeOperation="lighter",i.strokeStyle=i.fillStyle="#0000ff",i.lineJoin="round";for(const e of[-1,1]){for(const t of[-1,1])z0(i,e*422,t*678,-e,-t);for(const t of[27,32,65])tn(i,0,e*482,t,56,t===32?5:2);wt(i,0,e*482,29,8,.56);for(let t=0;t<24;t++){const n=t*Ct/24,s=Math.sin(n),r=Math.cos(n),o=t%3?54:78;kt(i,41*s,482*e+41*r,o*s,482*e+o*r,t%3?2:4)}for(const t of[-1,1])kt(i,91*t,482*e,226*t,482*e,3),wt(i,246*t,482*e,13,4);kt(i,0,e*568,0,e*647,3),wt(i,0,e*610,11,4)}for(const[e,t]of[[34,6],[45,2],[56,3],[88,5]])i.lineWidth=t,i.strokeRect(-512+e,-768+e,1024-2*e,1536-2*e);for(const[e,t]of[[350,3],[334,12],[316,3],[284,5]])tn(i,0,0,e,6,t);for(let e=0;e<6;e++){i.rotate(Ct/6),wt(i,0,-334,27,6,.58),wt(i,0,-379,9,4);for(let t=-8;t<=8;t++)wt(i,t*16,-260,t%3?3:7,4)}for(const e of[264,169,108,69]){i.globalAlpha=.29+.71*e/264,i.save(),i.scale(e/264,e/264),tn(i,0,0,264,6,9),tn(i,0,0,249,6,3),tn(i,0,0,183,6,5);for(let t=0;t<6;t++){i.save(),i.rotate((t+.5)*Ct/6);for(const n of[-1,1])kt(i,n*129,-222,n*86,-149,5),kt(i,n*113,-215,n*78,-155,2);if(t%3===1){kt(i,-61,-158,61,-158,3);for(const n of[32,45])i.beginPath(),i.moveTo(-n,-158),i.lineTo(-n,-178),i.bezierCurveTo(-n,-219,n,-219,n,-178),i.lineTo(n,-158),i.lineWidth=n===32?6:2,i.stroke()}else{for(let n=0;n<=5;n++){const s=161+n*10.3;kt(i,-s*.507,-s,s*.507,-s,2)}for(let n=-15;n<=15;n++)kt(i,n*5.09,-161,n*6.71,-212,.95)}i.restore()}i.restore()}i.globalAlpha=1,wt(i,0,0,24,4,.28);for(const e of[-1,1])for(const t of[-1,1]){for(let n=0;n<=20;n++){const s=.5+n*.019,r=332/Math.cos(s-Ct/12),o=r+32+(20-n)*3+(n%5===0?15:0);kt(i,t*Math.sin(s)*r,e*Math.cos(s)*r,t*Math.sin(s)*o,e*Math.cos(s)*o,n%5?1.5:3.5)}for(let n=0;n<6;n++)wt(i,t*(132+n*15),e*(382-n*10),n%2===0?3:6,4)}i.restore()}function Gd(i){const e=Or(1024,1536),t=fs(41);e.fillStyle="#000",e.fillRect(0,0,1024,1536),e.translate(512,768),e.strokeStyle="#005600";for(let s=-11;s<=11;s++)for(let r=-9;r<=9;r++){const o=r*66+s%2*33,a=s*58;tn(e,o,a,38.2,6,2),tn(e,o,a,28,6,.9)}e.strokeStyle=e.fillStyle="#ff0000";for(const[s,r]of[[31,4],[40,1.5],[54,2],[76,7],[87,2],[102,1]])e.lineWidth=r,e.strokeRect(-512+s,-768+s,1024-2*s,1536-2*s);for(const s of[-1,1]){for(let r=-32;r<=32;r++)wt(e,s*447,r*21,5,4,.7);for(let r=-21;r<=21;r++)wt(e,r*21,s*703,5,4,.7);for(const r of[-1,1])z0(e,s*422,r*678,-s,-r)}const n=[[288,6,4],[274,6,2],[251,6,1.5],[230,128,3],[220,128,1],[190,128,1.6]];for(const[s,r,o]of n)tn(e,0,0,s,r,o);for(let s=0;s<72;s++){if(e.save(),e.rotate(s*Ct/72),kt(e,0,-215,0,s%6?-205:-195,s%6?1.45:3.4),s%12===0){wt(e,0,-288,15,6);for(let r=0;r<9;r++){const o=36+Math.cos(r*.71)*9;kt(e,0,-302,0,-302-o,1.3),e.rotate(Ct/72)}}e.restore()}for(let s=0;s<260;s++){const r=(t()-.5)*731,o=(t()-.5)*804;Math.hypot(r,o)>312&&wt(e,r,o,1.2+t()*4.4,4)}if(e.save(),e.translate(0,15),kf(e,1.03),e.restore(),i){e.textAlign="center",e.fillStyle="#ff00ff";for(const s of F0)e.font=s.font,e.fillText(s.text,0,s.y,s.max);e.fillStyle="#ff0000";for(const s of[-1,1])kt(e,-228,533*s,228,533*s,2),wt(e,0,559*s,13,4)}else for(const s of[-1,1])wt(e,0,482*s,38,8),kt(e,-175,482*s,-56,482*s,2),kt(e,175,482*s,56,482*s,2);return i||Eb(e),Us(e)}async function Ab(i,e){Hi(e);const t=await new Promise(n=>{const s=new Worker(new URL("/SylvanBabel/play/assets/grain.worker-TnbACyUR.js",import.meta.url),{type:"module"});function r(a){e==null||e.removeEventListener("abort",o),s.terminate(),n(a)}function o(){r(null)}s.onmessage=({data:a})=>r(a),s.onerror=a=>{a.preventDefault(),o()},s.onmessageerror=o,e==null||e.addEventListener("abort",o,{once:!0});try{s.postMessage(i)}catch{o()}}).catch(()=>null);return e!=null&&e.aborted&&t&&t.maps.forEach(n=>n.close()),Hi(e),t}function Rb(i){const e=new rn(i);return e.needsUpdate=!0,e.addEventListener("dispose",()=>i.close()),e}async function Pb(i){const e=["timber","floor","calf","light","twill","skin","bounce"],t=await Ab(e,i);if(t)return t.maps.map(Rb);const n=new s0;return Promise.all(e.map(s=>n.loadAsync("/SylvanBabel/play/library/"+s+".webp")))}async function Lb(){await Promise.allSettled(["400","600","700","italic"].map(r=>document.fonts.load(r+' 16px "Crimson Pro"',"Catalogue of catalogues")));const i=Tb(),e=Gd(!0),t=Gd(!1);await new Promise(r=>setTimeout(r,0));const n=Hd(!0),s=Hd(!1);return{spines:i,front:e,boards:t,crimsonSpine:n,greenSpine:s,signaturesMap:Sb(),cut:wb()}}async function Cb(i){const[e,t]=await Promise.all([Pb(i),Lb()]),{spines:n,front:s,boards:r,crimsonSpine:o,greenSpine:a,signaturesMap:c,cut:l}=t,[f,d,u,h,p,v,m]=e;for(const E of[f,d,u,p,v])E.wrapS=E.wrapT=Cs,E.anisotropy=8;for(const E of[h,m])E.flipY=!1,E.generateMipmaps=!1,E.minFilter=Wt;const g=[...e,...Object.values(t)],y={signaturesMap:{value:c},pageEdges:{value:l},twill:{value:p},skin:{value:v},spineRed:{value:o},spineGreen:{value:a},visible:{value:h},irradiance:{value:m},timber:{value:f},floorGrain:{value:d},leather:{value:u},dies:{value:n},catalogue:{value:s},boards:{value:r},litBook:{value:new O(0,-100,0)},candle:{value:0},highlight:{value:new ot(0,0,0,0)},sparkle:{value:0},quillTaken:{value:!1},palmShadow:{value:new ot(0,0,0,0)},tipShadow:{value:new O},stillRoom:{value:null},overStill:{value:!1},freezeSpines:{value:!1},shaftShadow:{value:null},shaftProjection:{value:new Oe},shaftSource:{value:new ot},footsteps:{value:new ot},leftSole:{value:new ot},rightSole:{value:new ot},polish:{value:null},polished:{value:new ot(0,0,1,1)},headroom:{value:!0},screenSize:{value:new ct(1,1)},roomShift:{value:new O},redRoom:{value:0}},S=(E={},P=dn)=>new zt({vertexShader:Nb,fragmentShader:Ob,uniforms:y,defines:E,side:P,toneMapped:!1}),b=(E,P,U)=>[...E.map(C=>S({...P,ONLY:C},U)),S(P,U)],w=b(xr.gallery,{GALLERY:1},oi),T=b(xr.hall,{HALL:1}),x=b(xr.book,{BINDINGS:1},oi),M=S({BINDINGS:1,OVER_STILL:1},oi),z=S({READING:1});return M.depthTest=!1,M.depthWrite=!1,{solid:w,hall:T,books:x,glints:M,reading:z,uniforms:y,shader:S,textures:g,dispose(){for(const E of g)E.dispose();for(const E of[...w,...T,...x,M,z])E.dispose()}}}const Nb=`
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
#elif !defined(READING)
uniform bool quillTaken;
const int FEATHER = ${je.feather};
#endif
void main() {
  #if !defined(READING) && !defined(BINDINGS)
    if(quillTaken && int(pigment.a+.5)==FEATHER) { gl_Position=vec4(2.,2.,2.,1.); return; }
  #endif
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
`,Db=Object.entries(je).map(([i,e])=>"const int "+i.toUpperCase()+" = "+e+";").join(`
`),U0=`
vec4 lampHalo(vec2 point,float depth) {
  float scale=smoothstep(.12,1.,depth)*(1.-smoothstep(3.,10.,depth));
  float r=length(point);
  float halo=max(0.,exp(-r*9.)-.011);
  float core=.67*exp(-r*r*136.);
  return vec4(1.,.59,.216,scale*(halo*.56+core*.66));
}
`,k0=`
vec3 wellLight(float height){
  return mix(vec3(.310,.218,.102),vec3(1.05,.82,.45),smoothstep(14.,130.,height));
}
// Through the doorways the lamps of every gallery beyond add up the same way.
vec3 hallLight(float distance){
  return mix(vec3(.082,.112,.078),vec3(.80,.60,.30),smoothstep(20.,170.,distance));
}
`,Ib=Array.from({length:24},(i,e)=>{const t=e*2.39996,n=Math.sqrt((e+.5)/24);return`visible+=texture(shaftShadow,vec3(uv.xy+vec2(${(Math.cos(t)*n).toFixed(6)},${(Math.sin(t)*n).toFixed(6)})*radius,uv.z-.00014));`}).join(`
  `),Ob=`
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
#ifdef OVER_STILL
uniform sampler2D stillRoom;
#endif
uniform bool freezeSpines;
uniform vec4 palmShadow;
uniform vec3 tipShadow;
#endif
${Db}

#ifdef READING
${U0}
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
${Pp}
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
${L0}
${k0}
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
// Also returns normalized direction and attenuation so traced-light scaling
// can evaluate the unperturbed normal without rerunning specular math.
vec2 lampLight(vec3 L, vec3 V, vec3 N, float gloss, float metal, float fres, out vec3 l, out float atten){
  float d2 = dot(L,L);
  l=L*inversesqrt(max(d2,1e-12));
  vec3 h=normalize(l+V);
  float nh=max(dot(N,h),0.);
  float nl=max(dot(N,l),0.);
  float soft = .19+.81*nl;
  float width = mix(17.,148.,gloss);
  float spec=pow(nh,width)*(.24+1.9*gloss)+pow(nh,11.)*.105;
  atten=2.32/(d2+.85);
  return vec2(soft,spec*(.093+.14*fres+metal*.61))*atten;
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
float railPlane(vec2 p,vec2 v,vec2 n,inout float enter,inout float leave,inout vec2 face){
  float c=dot(p,n),m=dot(v,n);
  if(abs(m)<.0001)return abs(c)>${tt}?0.:1.;
  float s=sign(m);
  float t0=(-s*${tt}-c)/m,t1=(s*${tt}-c)/m;
  if(t0>enter){enter=t0;face=n;}
  leave=min(leave,t1);
  return 1.;
}
float railShade(vec3 q,float side){
  vec2 lamp=vec2(side*${Un},0.),p=q.xz,v=lamp-p;
  float enter=0.,leave=1.;
  vec2 face=vec2(0.,1.);
  if(railPlane(p,v,vec2(0.,1.),enter,leave,face)<.5)return 0.;
  if(railPlane(p,v,vec2(.8660254,.5),enter,leave,face)<.5)return 0.;
  if(railPlane(p,v,vec2(.8660254,-.5),enter,leave,face)<.5)return 0.;
  if(enter<=0.||enter>=leave)return 0.;
  float height=${bn}*enter;
  if(height>.62)return 0.;
  float soft=.004+.116*enter/(1.-enter);
  float along=dot(p+v*enter,vec2(face.y,-face.x));
  float slant=max(.35,abs(dot(normalize(v),face)));
  float gap=${tt*_n*2/8};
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
  vec2 index=vec2(mod(id,${As}.),${Ka-1}.-floor(id/${As}.));
  vec2 cells=vec2(${As}.,${Ka}.);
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
// Combine atan((reach-along)/miss)+atan(along/miss) via atan2 so each lamp
// needs one atan and no inner division.
float scattered(vec3 to,vec3 ray,float reach){
  float along=dot(to,ray);
  float miss2=max(dot(to,to)-along*along,0.)+.012;
  float miss=sqrt(miss2);
  return atan(reach*miss,miss2-(reach-along)*along)/miss;
}
vec3 litAir(vec3 eye,vec3 ray,float reach){
  float storey=floor((eye.y+.105)/${At})*${At}+${bn};
  float room=floor(eye.z/${lt}+.5)*${lt};
  float sum=scattered(vec3(${Un},storey,room)-eye,ray,reach)
    +scattered(vec3(-${Un},storey,room)-eye,ray,reach);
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
  ${Ib}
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
  #ifdef ONLY
    const int surface=ONLY;
  #else
    int surface=int(ink.a+.5);
  #endif
  float alpha=1.;
  #ifdef READING
    alpha=bindingWeight;
  #endif
  #ifdef OVER_STILL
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
  vec3 plain=n;
  vec3 toEye=cameraPosition-pos;
  float d=length(toEye);
  vec3 V=toEye/max(d,1e-6);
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
  #ifdef GALLERY
  else if(surface==WOOD || surface==GLASS || surface==FLOOR){
  #else
  else if(surface==WOOD || surface==GLASS || surface==FLOOR || surface==CLOTH || surface==SOFFIT || surface==TREAD || surface==PANELLING){
    // Quarter-sawn panels have vertical grain all around the stair.
    // Across a tapered tread the grain follows the front edge at its
    // actual width, including the narrower part beside the inner rail.
    if(surface==PANELLING)uvw=vec2(.67*local.y,1.31*dot(local.xz,abs(n.zx)));
    if(surface==TREAD || surface==SOFFIT){
      vec2 board=surface==TREAD?coords.yx:coords;
      float radius=mix(${ac},${In},board.x);
      float stepNo=surface==TREAD?local.y*${kn/At}:
        (local.y+${dh})*${kn/At}+1.-board.y;
      uvw=vec2(.79*radius+.231*stepNo,1.16*radius*(board.y-.5)*${Ct/kn}+.433*stepNo);
    }
  #endif
    // Three complete repeats between corresponding thresholds. Moving
    // the origin by one room must leave the floor underfoot unchanged.
    vec3 grain = surface==FLOOR ? texture2D(floorGrain,pos.xz*(3./${lt})).rgb : texture2D(timber,uvw).rgb;
    n=grainNormal(n,(grain.gb-.5)*(surface==FLOOR?1.32:.82));
    base*=.60+.79*grain.r;
  #ifndef GALLERY
    if(surface==PANELLING)base*=1.13-.30*grain.r;
    if(surface==TREAD){
      float joint=min(coords.y,1.-coords.y);
      ao*=.63+.37*smoothstep(.0,.079,joint);
      ao*=.72+.28*smoothstep(.0,.22,1.-coords.x);
      float radius=mix(${ac},${In},coords.y);
      float across=radius*(coords.x*${Ct/kn}-${Fa});
      float seat=length(vec2(across,radius-${lc}))-.016;
      if(local.y>.01) {
        float foot=local.y<${1.5*At/kn} || local.y>${At-1.5*At/kn}?.051:.026;
        seat=min(seat,length(vec2(across,radius-${$r}))-foot);
      }
      ao*=1.-.68*exp(-66.*max(seat,0.));
      float worn=exp(-sq(4.1*(coords.y-.52)))*smoothstep(.11,.28,coords.x);
      base+=vec3(.059,.049,.033)*worn;
    }
    gloss=surface==FLOOR?.37:surface==TREAD?.34:.18;
  #else
    gloss=surface==FLOOR?.37:.18;
  #endif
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
  #ifndef GALLERY
    if(surface==WOOD&&z>2.87&&norm.y*(gl_FrontFacing?1.:-1.)<-.9&&q.y>${vt-.02}){
      // The same plan runs on over the hall, around the mouth of the stair.
      vec2 cell;
      // Set so that the border halves the outer cells and misses their centres.
      float wall=honeycomb((local.xz+vec2(.052,0.))/.262,cell)*.262;
      float edge=min(min(local.x-(${Dn}),2.12-local.x),1.879-abs(local.z));
      float mouth=length(local.xz-vec2(${jn},0.))-${In};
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
  #endif
    if(surface==GLASS){
      metal=.54;
      gloss=.68+.26*grain.r;
    }
    if (surface==FLOOR) {
      float rim=smoothstep(${tt},1.49,rad);
      float wallAO=1.-smoothstep(2.11,2.56,rad);
      float door=(1.-smoothstep(.72,.94,x))*smoothstep(2.,2.5,z);
      ao=(.5+.5*rim)*mix(.41+.59*wallAO,1.,max(door,hall));
      ao*=1.-.25*exp(-sq((rad-1.36)*13.));
    } else ao*=edgeLight(q,rad,n);
  }
  #ifndef HALL
  else if(surface==LAMP){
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
  }
  #endif
  else if(surface==SHADE){
    base*=.24;
  }
  #ifndef GALLERY
  else if(surface==FEATHER) {
    float vane=coords.y*.91+coords.x*(.058-.035*coords.y);
    float barbs=sin(vane*1460.)*(1.-smoothstep(.0009,.0028,fwidth(vane)));
    base*=.94+.05*barbs+.022*sin(vane*61.+4.*coords.x)-.22*coords.x;
    gloss=.34;
  }
  #endif
  #endif
  #if defined(READING) || (!defined(GALLERY) && !defined(HALL))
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
  }
  #endif
  #ifndef GALLERY
  else
  #endif
  #endif
  #if defined(BINDINGS) || defined(READING) || (!defined(GALLERY) && !defined(HALL))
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
  } else
  #endif
  #ifndef GALLERY
  {
    vec3 grainPoint=local;
    #ifdef READING
      // The case is centred in the page block. The reading frame is
      // rotated a quarter turn with its origin on the rounded spine.
      if(surface==SPINE&&crimson<.5)grainPoint=vec3(local.z,local.y,${Xi/2}-local.x);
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
          #ifdef OVER_STILL
            gleam=spineGleam(dye.w,foil);
            if(overStill){
              if(gleam<.001)discard;
            }else glow+=gleam;
          #elif defined(BINDINGS)
            if(freezeSpines)alpha=0.;
            else glow+=spineGleam(dye.w,foil);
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
    #if defined(READING) || (!defined(BINDINGS) && !defined(GALLERY) && !defined(HALL))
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
      float above = mod(q.y-${Oa}+.001,${za});
      ao *= (.74+.26*smoothstep(0.,.1,above))*(1.-.45*smoothstep(.225,.369,above));
      ao *= 1.-.41*smoothstep(2.541,2.72,rad);
    #endif
  }
  #endif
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
  float omv=1.-sat(dot(n,V));
  float omv2=omv*omv;
  float fresnel=omv2*omv2;
  vec3 toEast=vec3(${Un}-q.x,-vy,-q.z), toWest=vec3(-${Un}-q.x,-vy,-q.z);
  vec3 lEast,lWest;
  float attenEast,attenWest;
  vec2 east=lampLight(toEast,V,n,gloss,metal,fresnel,lEast,attenEast);
  vec2 west=lampLight(toWest,V,n,gloss,metal,fresnel,lWest,attenWest);
  // The large faces carry light traced through the whole gallery, with its
  // soft shadows and the colour it picks up from the boards and the books.
  // The grain only tilts that light towards or away from the lamps.
  vec3 traced=vec3(0.);
  float mapped=0.;
  if(lightUV.x>0.){
    traced=texture2D(irradiance,lightUV).rgb;
    traced*=traced*2.;
    #ifndef READING
      float across=(.19+.81*max(dot(plain,lEast),0.))*attenEast
        +(.19+.81*max(dot(plain,lWest),0.))*attenWest;
      traced*=(east.x+west.x)/max(across,.001);
    #endif
    mapped=1.;
    #ifdef READING
      if(falling)mapped=1.-descent;
    #endif
  }
  #if !defined(READING) && !defined(BINDINGS)
  if(surface==FLOOR&&rad<2.9&&d<5.5){
    // A lamp on this side of the well shines on the board directly.
    float near=.88*(1.-smoothstep(3.6,5.5,d));
    if(q.x<.9&&east.y>.0004)east.y*=1.-near*railShade(q,1.);
    if(q.x>-.9&&west.y>.0004)west.y*=1.-near*railShade(q,-1.);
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
  float shaft = exp(-1.23*dot(axis.xz,axis.xz));
  float glint = .22+.78*max(0.,dot(n,normalize(axis+vec3(.0,.45,.0))));
  light+=corridor*base*vec3(.285,.236,.176)*(.68+volume.b*.7);
  light+=shaft*glint*(base*vec3(.87,.73,.61)*(1.-.69*metal)+metal*vec3(.041,.023,.015));
  if(metal>0.){
    float ms=sat(dot(n,normalize(normalize(axis+vec3(.0,.71,.0))+V)));
    ms*=ms;ms*=ms;ms*=ms;ms*=ms;ms*=ms;
    light+=metal*shaft*vec3(.57,.432,.276)*ms;
  }
  light+=base*vec3(.19,.077,.02)*exp(-sq(q.y-.2)*.85)*(.3+well);
  if(metal>0.)light+=base*metal*metalReflection(V,n)*(.51+.21*well+.18*hall);
  light+=fresnel*vec3(.056,.081,.075)*(.35+gloss);
  #if !defined(READING) && !defined(BINDINGS)
  // Metal has no colour of its own in shadow. Replace most of its painted
  // tone with the room it reflects, then let the globes run along it.
  if(surface==BRASS&&d<9.){
    vec3 r=reflect(-V,n);
    vec3 tint=mix(base/max(max(base.r,base.g),.001),vec3(1.,.82,.52),.42);
    vec3 mirrored=tint*(mix(galleryIn(r,well),passageIn(r),hall)*(.55+.45*openness)
      +vec3(1.,.80,.50)*2.1*(1.-hall)*globes(q,vy,r,34.,.55));
    mirrored+=vec3(.30,.235,.14)*(omv2*omv)*tint;
    light=mix(light,mirrored+light*.24,.80*(1.-smoothstep(4.,9.,d)));
  }
  // Rubbed lacquer on the emerald joinery and the walnut shelf edges.
  #ifdef GALLERY
  if(d<5.&&hall<.9&&(surface==WOOD||surface==GLASS)){
  #else
  if(d<5.&&hall<.9&&(surface==WOOD||surface==PANELLING||surface==GLASS)){
  #endif
    vec3 r=reflect(-V,normalize(mix(norm*sign(dot(norm,V)),n,.45)));
    float coat=(.045+.5*fresnel)*(surface==GLASS?3.2:1.)*(1.-smoothstep(3.2,5.,d));
    light+=vec3(1.,.79,.50)*coat*globes(q,vy,r,surface==GLASS?60.:19.,.5)*(1.-.7*hall);
  }
  #endif
  light*=mix(ao,sqrt(ao),mapped);
  #if !defined(READING) && !defined(BINDINGS)
  #ifndef GALLERY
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
  #endif
  if(surface==FLOOR && footsteps.w>0. && abs(pos.y-footsteps.y)<.035) {
    float shade=exp(-5.4*length(pos.xz-footsteps.xz));
    float contact=min(boot(pos.xz,leftSole),boot(pos.xz,rightSole));
    light*=1.-footsteps.w*(.58*exp(-sq(12.*contact))+.336*shade);
  }
  if(shaftSource.w>0. && pos.x<.31 && abs(pos.z-shaftSource.z)<1.54 && abs(pos.y-footsteps.y)<2.23){
    float shadow=footsteps.w>0.?footsteps.w*shaftSource.w*penumbra(pos):0.;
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
    #ifndef GALLERY
    vec2 jar=pos.xz-vec2(${Dn+mo.z},shaftSource.z+.226-${mo.x});
    float stand=pos.y-footsteps.y-${Co+hr};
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
    #endif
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
      // Normalized exp(-0.16 * i^2) weights for i = -3..3.
      float stepY=.0075/(1.+.2*d);
      vec3 seen=textureLod(polish,at,1.2).rgb*.23625426
        +(textureLod(polish,at+vec2(0.,stepY),1.2).rgb+textureLod(polish,at-vec2(0.,stepY),1.2).rgb)*.20132260
        +(textureLod(polish,at+vec2(0.,2.*stepY),1.2).rgb+textureLod(polish,at-vec2(0.,2.*stepY),1.2).rgb)*.12457508
        +(textureLod(polish,at+vec2(0.,3.*stepY),1.2).rgb+textureLod(polish,at-vec2(0.,3.*stepY),1.2).rgb)*.05597519;
      float coat=.09+.62*pow(1.-sat(V.y),3.4);
      light=mix(light,seen,here*coat);
    }
  }
  #endif
  if(candle>0.){
    vec3 toBook=pos-litBook;
    float bookD2=dot(toBook,toBook);
    if(bookD2<12.)light+=candle*vec3(.31,.048,.008)*exp(-2.7*sqrt(bookD2))*(.12+base);
  }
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
  if(surface==BRASS && abs(rad-${tt})<.09){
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
    #ifdef OVER_STILL
    if(overStill){
      vec3 added=graded(light+base*gleam*ao*fog*falloff,red)-graded(light,red);
      gl_FragColor=vec4(plate.rgb+added*(1.-plate.a),1.);
      return;
    }
    #endif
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
      vec3 board=(viewMatrix*vec4(pos,1.)).xyz;
      for(int side=-1;side<=1;side+=2){
        vec3 source=(viewMatrix*vec4(float(side)*${Un},${bn},0.,1.)).xyz;
        if(source.z>=board.z) {
          vec4 mist=lampHalo((board.xy*(source.z/board.z)-source.xy)/2.6,-source.z);
          light+=mist.rgb*mist.a;
        }
      }
    }
  #endif
  gl_FragColor=vec4(light,alpha);
}
`,zb=()=>new zt({transparent:!0,depthWrite:!1,blending:Sr,vertexShader:`
    varying vec2 coord;
    varying float depth;
    void main(){
      vec4 center=modelViewMatrix*vec4(0.,0.,0.,1.);
      depth=-center.z;
      if(depth<=.12||depth>=10.){ gl_Position=vec4(2.,2.,2.,1.); return; }
      center.xy+=position.xy*2.6;
      coord=uv-.5;
      gl_Position=projectionMatrix*center;
    }
  `,fragmentShader:`
    varying vec2 coord;
    varying float depth;
    ${U0}
    void main(){
      gl_FragColor=lampHalo(coord,depth);
    }
  `});function Da(i,e){i.position.set(e.x,e.y,e.z),i.rotation.set(e.pitch,e.yaw,0,"YXZ"),i.updateMatrixWorld()}function Fb(i,e){const t=$y(),n=new zt({side:En,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
      }
    `,fragmentShader:`
      varying vec3 direction;
      ${k0}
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
            float rail=(middle+float(side)*${tt})/ahead,wall=(middle+float(side)*${Zt})/ahead;
            vec2 q=eye.xy+ray.xy*rail;
            float soft=rail*.0016;
            float metal=(1.-smoothstep(.022,.022+soft,abs(q.y-.52)))*step(abs(q.x),${tt*_n});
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
        float steep=smoothstep(.56,.95,abs(ray.y));
        vec3 farEnd=steep<1.?galleries(ray):vec3(0.);
        vec3 shaft=vec3(0.);
        if(steep>0.){
          // The shaft goes on past the last storey that is built. Follow the ray
          // to the side it meets, and find the railing or the open floor there.
          vec2 p=vec2(cameraPosition.x,mod(cameraPosition.z+${lt/2},${lt})-${lt/2});
          float reach=1e4;
          for(int i=0;i<3;i++){
            float a=float(i)*${On};
            vec2 side=vec2(sin(a),cos(a));
            float m=dot(ray.xz,side);
            if(abs(m)>1e-5)reach=min(reach,(sign(m)*${tt}-dot(p,side))/m);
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
          shaft=mix(seen,wellLight(height),1.-exp(-.034*height));
        }
        gl_FragColor=vec4(mix(farEnd,shaft,steep),1.);
      }
    `}),s=new Pt(new Lf(42,32,24),n);s.frustumCulled=!1,s.renderOrder=1,i.add(s);const r=[s],o=Id(!0),a=Id(!1),c=gb(),l=mb(),{shelves:f}=eb([o,c,l]);for(const b of[o,a])ef(b,xr.gallery);for(const b of[c,l])ef(b,xr.hall);const d=ba(e,1,f,!0),u=ba(e,0,f),h=ba(e,1,f),p=ba(e,1,f),v=b=>b<0?h:p,m=zb(),g=new Ei,y=(b,w,T,x=!1)=>(b.position.set(0,w,T),i.add(b),t.track(b,x?w+bn+1.3:void 0),b),S=(b,w)=>{const T=b===0&&w===0,x=Math.abs(b)<=1&&Math.abs(w)<=2,M=new Hn;M.add(new Pt(x?o:a,e.solid));const z=T?d.cases:b===0&&Math.abs(w)===1?v(w).cases:void 0;if(z?M.add(...z):M.add(u.cases[0].clone()),x)for(const E of[-1,1]){const P=new Pt(g,m);P.position.set(E*Un,bn,0),M.add(P),r.push(P)}if(y(M,b*At,w*lt,x),z)for(const E of z)t.track(E)};for(let b=-3;b<=3;b++){const w=b===0?12:Math.abs(b)<=2?2:0;for(let M=-w;M<=w;M++)S(M,b);if(b===3)continue;const T=(b+.5)*lt,x=Math.abs(T)<lt?10:Math.abs(T)<2*lt?2:0;for(let M=-x;M<=x;M++)y(new Pt(l,e.hall),M*At,T),Math.abs(M)<=2&&y(new Pt(c,e.hall),M*At,T)}return{volumes:d,adjacent:v,light:m,distance:n,sight:t,nonDepth:r}}function Ub(i){const e=new Set;i.traverse(t=>{t instanceof Pt&&e.add(t.geometry),t instanceof Do&&t.dispose()});for(const t of e)t.dispose()}async function Kl(i,e){Hi(e);const t=i.getContext();if(!("fenceSync"in t))return;const n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n){t.flush();try{await new Promise(s=>{let r;function o(){window.clearTimeout(r),e==null||e.removeEventListener("abort",o),s()}const a=()=>{t.clientWaitSync(n,0,0)===t.TIMEOUT_EXPIRED?r=window.setTimeout(a,8):o()};e==null||e.addEventListener("abort",o,{once:!0}),a()})}finally{t.deleteSync(n)}if(Hi(e),t.isContextLost())throw new Error("The graphics context was lost.")}}async function kb(i,e){const t=new X3({canvas:i,antialias:!0,powerPreference:"low-power",alpha:!1}),n=new ls;n.background=new ht(198922);const s=new Qt(62,1,.013,44);n.add(s),Da(s,qt);const r=qy(t);let o;try{r.link(),o=await Cb(e);const C=Math.min(8,t.capabilities.getMaxAnisotropy());for(const D of o.textures)D.anisotropy=Math.min(D.anisotropy,C);let R=performance.now();for(const D of o.textures)Hi(e),t.initTexture(D),performance.now()-R>10&&(await new Promise(H=>setTimeout(H,0)),R=performance.now());await Kl(t,e),r.draw()}catch(C){throw r.dispose(),o==null||o.dispose(),t.dispose(),C}const a=new ls;n.add(a);const{volumes:c,adjacent:l,light:f,distance:d,sight:u,nonDepth:h}=Fb(a,o);n.onBeforeRender=a.onBeforeRender=(C,R,D)=>{a.visible&&u.prepare(D.userData.sight??D,D!==s)};const p=c.glints;p.renderOrder=-1,n.add(p);const{freezeSpines:v,stillRoom:m,overStill:g,screenSize:y}=o.uniforms,S=Qy(o.uniforms.sparkle,y);n.add(S.dust);const b=Yy(t),w=Ky(t,o);n.add(b.backdrop);const T=new Qt(62,1,.008,44),x=new ls,M=new Pt(ab(),new os({colorWrite:!1})),z=new Hn,E=[-1,1].map(C=>({mesh:new Pt(c.cases[0].geometry,M.material),offset:C}));for(const C of[M,...E.map(R=>R.mesh)])C.matrixAutoUpdate=!1,C.renderOrder=-1,z.add(C);z.visible=!1,x.add(z);const P=new O;function U(C,R,D){const H=_p(C,R,D);return P.x===C&&P.y===R&&P.z===H?!1:(P.set(C,R,H),s.aspect=C/R,s.fov=hh(s.aspect),s.updateProjectionMatrix(),t.setDrawingBufferSize(C,R,H),b.resize(i.width,i.height),w.resize(i.width,i.height),y.value.set(i.width,i.height),!0)}return{camera:s,scene:n,renderer:t,materials:o,volumes:c,adjacent:l,resize:U,actors:x,stage:T,invalidate:b.release,ready:(C,R)=>Promise.all([b.compile(C,s,n),t.compileAsync(R,T,x)]),async prepare(C,R){await Promise.all([b.compile(n,s),t.compileAsync(x,T),t.compileAsync(C,T,x)]),Hi(e);const D=t.getViewport(new ot),H=T.position.z,V=p.count;try{T.position.z=.45,t.setViewport(0,0,1,1),z.visible=!0,t.render(x,T),t.render(R,T),await Kl(t,e),t.render(C,T),w.reflect(a,s),b.warmDepth(a,s),b.backdrop.visible=p.visible=!0,p.count=1,b.expose(n,s,0),b.compose()}finally{w.release(),b.backdrop.visible=p.visible=!1,p.count=V,z.visible=!1,T.position.z=H,t.setViewport(D)}await Kl(t,e)},paint(C=0,R=!1,D,H=!1){if(z.visible=D!==void 0,D){M.matrix.makeRotationY(-D.wall*On).premultiply(s.matrixWorldInverse),M.matrixWorldNeedsUpdate=!0;for(const{mesh:N,offset:q}of E){const J=D.column+q;N.visible=J>=0&&J<ss,N.visible&&(N.matrix.multiplyMatrices(s.matrixWorldInverse,c.at({...D,column:J})),N.matrixWorldNeedsUpdate=!0)}}S.follow(s.position);const V=n.background,Y=o.uniforms.redRoom.value;try{if((!R||!b.exposed(s,Y))&&w.reflect(a,s),R){v.value=!0;const N=b.still(a,s,H,h,Y);m.value=N,v.value=!1,a.visible=!1,H?b.backdrop.visible=!0:n.background=N,g.value=!0,p.visible=p.count>0}else b.release();b.expose(n,s,C)}finally{w.release(),v.value=!1,m.value=null,b.backdrop.visible=!1,p.visible=g.value=!1,a.visible=!0,n.background=V}this.foreground()},foreground(){b.compose(),x.children.length>1&&(t.autoClear=!1,t.clearDepth(),o.uniforms.headroom.value=!1,t.render(x,T),o.uniforms.headroom.value=!0,t.autoClear=!0)},dispose(){M.geometry.dispose(),M.material.dispose(),Ub(n),b.dispose(),w.dispose(),S.dispose(),r.dispose(),o.dispose(),f.dispose(),d.dispose(),t.dispose()}}}function B0(i,e=0){const t=i.attributes.position.array,n=i.index.array,s=new Float32Array(t.length),r=new _t(s,3).setUsage(_r);return i.setAttribute("normal",r),e?Bb(t,r,e):()=>{s.fill(0);for(let o=0;o<n.length;o+=3){const a=3*n[o],c=3*n[o+1],l=3*n[o+2],f=t[l]-t[c],d=t[l+1]-t[c+1],u=t[l+2]-t[c+2],h=t[a]-t[c],p=t[a+1]-t[c+1],v=t[a+2]-t[c+2],m=d*v-u*p,g=u*h-f*v,y=f*p-d*h;s[a]+=m,s[a+1]+=g,s[a+2]+=y,s[c]+=m,s[c+1]+=g,s[c+2]+=y,s[l]+=m,s[l+1]+=g,s[l+2]+=y}for(let o=0;o<s.length;o+=3){const a=s[o],c=s[o+1],l=s[o+2],f=1/(Math.sqrt(a*a+c*c+l*l)||1);s[o]=f*a,s[o+1]=f*c,s[o+2]=f*l}r.needsUpdate=!0}}function Bb(i,e,t){const n=e.array,s=t*3;return()=>{for(let r=0;r<i.length;r+=s){const o=r+s-3,a=r===0,c=o+3===i.length;for(let l=r;l<o;l+=3){const f=c?l:l+s,d=l+3,u=a?l:d-s,h=a?l:l-s,p=l===r?o-3:l-3,v=c?l:p+s,m=i[f]-i[u],g=i[f+1]-i[u+1],y=i[f+2]-i[u+2],S=i[d]-i[v],b=i[d+1]-i[v+1],w=i[d+2]-i[v+2],T=i[u]-i[p],x=i[u+1]-i[p+1],M=i[u+2]-i[p+2],z=i[h]-i[v],E=i[h+1]-i[v+1],P=i[h+2]-i[v+2],U=g*w-y*b+x*P-M*E,C=y*S-m*w+M*z-T*P,R=m*b-g*S+T*E-x*z,D=1/(Math.sqrt(U*U+C*C+R*R)||1);n[l]=U*D,n[l+1]=C*D,n[l+2]=R*D}n[o]=n[r],n[o+1]=n[r+1],n[o+2]=n[r+2]}e.needsUpdate=!0}}const Hb=[[21,16,12,-1],[19,29,23,-1],[13,30,25,-1],[12.3,30.5,25.5,-.85],[12,31,26,0],[12.4,32,27,0],[14,32,27,0],[17,32.5,27.5,0],[21,33,28,0],[26,33.5,28.5,0],[27,34,29,0],[27,37.3,33.3,1],[28,38.5,34.5,1],[29,39,35,1],[33,39.5,35.5,1],[40,39.3,35.3,1],[48,38.9,34.9,1],[56,38.7,34.7,1],[64,38.8,34.8,1],[72,39.2,35.2,1],[80,39.7,35.7,1],[88,40.3,36.3,1],[95,40.9,36.9,1],[102,41.5,37.5,2],[109,42.1,38.1,2],[116,42.7,38.7,2],[123,43.3,39.3,2],[131,44,40,2],[138,44.6,40.6,2],[146,45.2,41.2,2],[155,45.9,41.9,2],[164,46.5,42.5,2],[173,47,43,2],[182,47.4,43.4,2],[191,47.8,43.8,2],[199,48.1,44.1,2],[207,48.4,44.4,2],[215,48.6,44.6,2],[222,48.8,44.8,2],[229,49,45,2],[235,49.1,45.1,2],[241,49.2,45.2,2],[246,49.4,45.4,2],[252,49.6,45.6,2],[257,49.8,45.8,2],[263,50,46,2],[269,50.2,46.2,2],[277,50.5,46.5,2],[285,50.9,46.9,2],[294,51.3,47.3,2],[303,51.8,47.8,2],[317,52.7,48.7,2],[334,54,50,2],[353,55.5,51.5,2],[381,57.5,53.5,2],[411,60,56,2],[448,63,59,2],[489,67,63,2],[544,73,69,2]],Vd=Hb.map(([i,e,t,n])=>{const s=G(i,34,158)*(1-.42*G(i,190,262)),r=n<=0?0:1.2+1.5*s+1.5*G(i,262,411),o=1-.15*G(i,96,230)-.1*G(i,270,430);return[i,e*o+r,t*o+.86*r,n]}),Gb=[[57,15,-1.5,1.25,3.4],[73,-22,2.3,1.35,4.4],[88,25,-.35,1.2,4.6],[104,-30,-2,1.5,5.8],[122,27,1.5,1.35,6],[141,-28,-.6,1.4,6.6],[163,33,2.7,1.45,6.6],[184,-29,.7,1.4,7],[208,28,-1.4,1.45,7.4],[233,-24,1.9,1.4,7.6],[259,23,.2,1.45,7.4],[289,-24,-2.2,1.5,6.6]],lr=Vd.flatMap((i,e)=>{const t=Vd[e+1];return i[0]>=88&&i[0]<317&&t[0]-i[0]>6?[i,i.map((n,s)=>(n+t[s])*.5)]:[i]}),yn=52,Ma=[48,64,80],ni={around:251,centre:65,halfWidth:19,halfLength:33,corner:8},H0=.21,G0=.008,V0=.112,Ft=(i,e)=>Math.exp(-((i/e)**2));function W0(i){return lr.map(([e,t,n,s])=>{const r=new Float32Array((yn+1)*5),o=e*.001;let a=0;const c=G(e,51,112)*(1-G(e,297,451)),l=G(e,92,109);for(let p=0;p<=yn;p++){const v=p*Ct/yn,m=Math.cos(v),g=Math.sin(v),y=-i*m,S=Math.abs(v-Math.PI/2),b=S*ni.around/Ct-ni.halfWidth,w=Math.abs(e-ni.centre)-ni.halfLength,T=Math.max(b,w,Math.SQRT1_2*(b+w+ni.corner)),x=G(e,28,34)*(2.87*G(T,3.8,-3.8)-.87*Ft(T-2.5,2.9)),M=l*(.47*Ft(S-.13,.09)-.56*Ft(S,.071)),z=.62*y+.785*g,E=.62*g-.785*y,P=E+.41-.0031*(e-83),U=1.45*c*G(z,.26,.93)*Ft(e-145,72),C=U*(2.69*Ft(P-.22,.293)-2.34*Ft(P,.176)),R=e-115+25*y+9*g*y,D=G(g,.48,.934)*(.76-.98*y),H=D*(2.44*Ft(R-13,13)-3.17*Ft(R,9.1)),V=G(z,.07,.77),Y=e-189-45*E+11*E*E,N=e-236+30*E+15*E*E,q=e-268-37*E,J=V*G(E,-.67,.35),he=V*G(E,.62,-.37),me=J*(Ft(Y,9.78)-.74*Ft(Y+16,15))+.92*he*(Ft(N,9.7)-.74*Ft(N-14,15))+.59*J*(Ft(q,11.5)-.66*Ft(q+17,16)),W=G(-g,.21,.84),j=e-168-34*y+17*y*y,k=W*(2.84*Ft(j+15,16)-3.51*Ft(j,9.2)),ne=G(y,.36,.89)*G(g,.49,-.21),Q=e-126+36*g+14*g*g,ve=ne*(2.65*Ft(Q-14,15)-2.67*Ft(Q,9.1)),Ue=c*(1.53*y*(1-4*g*g)+.86*g*(1-4*y*y)-.75*y*g),te=i*(v-Math.PI/2)+H0-G0*(e-12),xe=1.46*Ft(te-.17,.19)-1.08*Ft(te+.05,.11),Ce=.8*Math.sin(v*3)+xe*(1-G(e,19,27));let Se=0,Le=0;for(const[st,Ze,rt,Pe,Ne]of Gb){const B=Gt(rt,i*(v-Math.PI/2)),it=G(Math.abs(B),Pe,Pe*.3);if(!it)continue;const Ke=e-st-Ze*B,Xe=e<102?G(T,2,15):1;Se+=.62*Xe*it*Ne*(.74*Ft(Ke-11,10.5)-.86*Ft(Ke,7.6)),Le+=Xe*it*Ne*Ft(Ke,8.2)}const Ve=s>0?M+x+C+Ue+H+k+ve+Se:Ce;r[p*5]=.001*(t+Ve)*m;const Ye=s<=0?(.0021*y-.001+.0023*Ft(te-.29,.32))*(1-G(e,12,26)):(1-G(e,47,112))*(.0039*g+.0016*y);r[p*5+1]=(8e-4+9e-4*c)*Math.sin(-i*v*2+o*18)+Ye,r[p*5+2]=.001*(n+Ve)*g-.001,r[p*5+3]=me;const He=Math.hypot(r[p*5],r[p*5+1],r[p*5+2]);a=Math.max(a,He*(1-V0*Math.min(0,me))),r[p*5+4]=.093*U*Ft(P,.143)+.11*D*Ft(R,9.3)+.146*W*Ft(j,8.8)+.127*ne*Ft(Q,8.5)+.052*Le}const f=G(e,21,27)*(1-G(e,69,131)),d=ye(.26,.94,G(e,29,256)),u=1-G(e,67,131),h=s>0?.006*G(e,38,190)*(1-.5*G(e,300,448)):0;return{mm:e,width:o,pattern:r,ride:f,draw:u,slip:d,hang:h,radius:a+h}})}const Vb=W0(-1),Wb=W0(1);function Xb(i,e,t){const n=e.getAttribute("position"),s=e.getAttribute("normal"),r=[[4.6,-1.4],[5.1,.56],[4.91,1.48],[4.53,1.79],[4.12,1.73],[3.38,1.4],[2.85,1.28],[2.43,2.02],[1.72,2.45],[.89,2.79],[0,2.86]],o=new Pf(r.map(([v,m])=>new ct(v*.001,m*.001)),18),a=new zt({uniforms:{bookLight:t},vertexShader:`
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
      }`}),c=new Do(o,a,i.length);c.instanceMatrix.setUsage(_r);const l=new O,f=new O,d=new O,u=new O,h=new Oe;function p(){for(let v=0;v<i.length;v++){const m=i[v];l.fromBufferAttribute(n,m),f.fromBufferAttribute(s,m).negate(),u.fromBufferAttribute(n,m+yn+1).sub(l),d.crossVectors(f,u).normalize(),u.crossVectors(d,f),c.setMatrixAt(v,h.makeBasis(d,f,u).setPosition(l))}c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere()}return{studs:c,fasten:p,dispose(){c.dispose(),o.dispose(),a.dispose()}}}function qb(i,e,t){const n=e<0?Vb:Wb,s=[],r=[],o=[],a=new Float32Array((yn+1)*lr.length*3);for(let N=0;N<lr.length;N++)for(let q=0;q<=yn;q++)if(r.push(q/yn,lr[N][0]*.001,lr[N][3]),q===yn/4+e&&Ma.includes(lr[N][0])&&o.push(N*(yn+1)+q),q&&N){const J=(N-1)*(yn+1)+q-1;s.push(J,J+yn+1,J+1,J+1,J+yn+1,J+yn+2)}const c=new ln,l=new _t(a,3).setUsage(_r);c.setAttribute("position",l);const f=new _t(new Float32Array(a.length/3),1).setUsage(_r);c.setAttribute("occlusion",f),c.setAttribute("seam",new _t(new Float32Array(r),3)),c.setIndex(s);const d=B0(c,yn+1),u=new zt({side:dn,uniforms:{bookLight:t,grain:i.uniforms.twill,direction:{value:e}},vertexShader:`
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
        float around=(uvs.x-.25)*${ni.around/1e3};
        vec2 panel=vec2(around,uvs.y-${ni.centre/1e3});
        vec2 end=abs(panel)-vec2(${ni.halfWidth/1e3},${ni.halfLength/1e3});
        float edgeDistance=max(max(end.x,end.y),${Math.SQRT1_2}*(end.x+end.y+${ni.corner/1e3}));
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
        float lap=uvs.x-.25+${H0/Ct}-${G0*1e3/Ct}*(uvs.y-.012);
        float under=exp(-abs(lap)*86.);
        linen*=1.+.225*plain-.148*turnUnder-.39*under;
        linen+=vec3(.042,.044,.046)*exp(-abs(lap-.007)*148.);
        linen+=vec3(.053,.046,.047)*exp(-pow(abs(uvs.y-.013)*1030.,2.));
        linen*=1.-.66*smoothstep(.04,.77,-uvs.z);
        linen*=1.-vec3(.29,.36,.39)*exp(-max(0.,.027-uvs.y)*221.);
        vec3 colour=mix(wool,linen,shirt);
        // The fastenings sit a stitch to the outside of the seam.
        vec2 stud=vec2(around-${ni.around/(yn*1e3)},uvs.y-${Ma[0]/1e3});
        const float spacing=${(Ma[1]-Ma[0])/1e3};
        stud.y-=spacing*clamp(floor(stud.y/spacing+.5),0.,2.);
        colour*=lightOnCloth;
        colour*=1.-.72*exp(-pow(length(stud+vec2(.0006,-.0013))*157.,2.));
        gl_FragColor=vec4(colour,1.);
      }`}),h=new Pt(c,u),p=new gn,v=new Kn,m=new gn;h.intersectsFrustum=N=>p.isEmpty()||N.intersectsBox(p);const g=Xb(o,c,t);h.add(g.studs);const y=new O(0,-1,0),S=y.clone(),b=new O,w=new O,T=new O,x=new Tt,M=new Oe,z=new Tt,E=new Tt,P=new Tt,U=new Tt,C=new O,R=new O,D=new O,H=new O,V=new Tt;function Y(N,q,J,he){w.copy(N).normalize(),T.copy(q).normalize(),E.setFromUnitVectors(y,w).premultiply(J);const me=e*Math.PI/2,W=me+Gt(me,2*Math.atan2(E.y,E.w)),j=w.dot(T),k=G(j,.93,.06);D.subVectors(T,w),H.set(0,-1,0).applyQuaternion(h.getWorldQuaternion(V).invert());const ne=ye(.078,V0,k),Q=ye(-.0042,.0028,G(j,.995,.42)),ve=.072+.044*k,Ue=.257;P.setFromUnitVectors(y,w),E.setFromUnitVectors(w,T),C.copy(w),b.set(0,0,0);let te=0,xe=0;p.makeEmpty();for(const{mm:Ce,width:Se,pattern:Le,slip:Ve,ride:Ye,draw:He,hang:st,radius:Ze}of n){if(Se<=Ue-ve)b.copy(w).multiplyScalar(Se+Q*Ye+he*He),x.copy(P);else{const Pe=Math.min(1,(Se-Ue+ve)/(2*ve));U.identity().slerp(E,Pe),S.copy(w).applyQuaternion(U),b.addScaledVector(R.addVectors(C,S).normalize(),Se-xe),C.copy(S),x.multiplyQuaternions(U,P)}xe=Se,v.set(b,Ze).applyMatrix4(h.matrixWorld).getBoundingBox(m),p.union(m),z.setFromAxisAngle(y,ye(-e*.17,W-e*.58,Ve)),M.makeRotationFromQuaternion(x.multiply(z));const rt=M.elements;for(let Pe=0;Pe<=yn;Pe++){const Ne=Le[Pe*5],B=Le[Pe*5+1],it=Le[Pe*5+2],Ke=rt[0]*Ne+rt[4]*B+rt[8]*it,Xe=rt[1]*Ne+rt[5]*B+rt[9]*it,de=rt[2]*Ne+rt[6]*B+rt[10]*it;let ft=1,Ge=Le[Pe*5+4];if(Ce>116&&Ce<353){const L=G(Ke*D.x+Xe*D.y+de*D.z,-.041,.039),K=ne*(.28+.72*L)*Le[Pe*5+3];ft-=K,Ge+=K*2.6}f.array[te/3]=Ge;const qe=st&&st*G(Ke*H.x+Xe*H.y+de*H.z,-.006,.05);a[te++]=b.x+ft*Ke+qe*H.x,a[te++]=b.y+ft*Xe+qe*H.y,a[te++]=b.z+ft*de+qe*H.z}}l.needsUpdate=f.needsUpdate=!0,d(),g.fasten()}return{mesh:h,drape:Y,dispose(){g.dispose(),c.dispose(),u.dispose()}}}const Jr=.234,Ql=.317;function Zb(){const i=new O,e=new O,t=new O,n=new O,s=new O,r=new O,o=new O;function a(l,f){const d=nt((.092-l.dot(o))/f,-1,1),u=i.dot(o);u<d&&i.addScaledVector(o,-u).normalize().multiplyScalar(Math.sqrt(1-d*d)).addScaledVector(o,d),n.copy(l).addScaledVector(i,f)}function c(l,f,d,u,h=0,p=0,v=0,m=0){const g=G(Math.abs(f.x),.31,.82),y=Fi(0,-l.z-.485,.04);n.set(d*(.193+.041*g),-.237-.041*g,.062-y-.023*g),i.subVectors(n,l);const S=Jr+Ql-.007,b=S-Fi(0,S-Math.max(.18,i.length()),.1);i.normalize();const w=u.projectionMatrix.elements,T=G(u.aspect,.82,1.18),x=ye(m,1,T);o.set(d*(1-x),-x,(1-x)/w[0]+x/w[5]).normalize(),a(l,b);const M=(b*b+Jr**2-Ql**2)/(2*b),z=Math.sqrt(Math.max(0,Jr**2-M**2));if(r.copy(f).negate(),e.set(d*ye(.24,.78,g),-1,.1).normalize(),t.lerpVectors(r,e,.39).normalize(),t.addScaledVector(i,-t.dot(i)).normalize(),s.copy(l).addScaledVector(i,M).addScaledVector(t,z),h){t.subVectors(s,l).normalize().lerp(r,.74*h).normalize(),p&&d*t.x<0&&(t.x*=1-.41*p,t.normalize());const E=Fi(.065,.24-d*l.x,.13),P=Fi(.18,.335+l.y,.09);e.set(d*E,-P,.205).normalize();const U=Fi(.065,.25-r.distanceTo(t),.08),C=.86*Math.min(1,h)*G(l.y,-.36,-.175);if(t.lerp(e,C*U/Math.hypot(U,e.distanceTo(t))).normalize(),m){const R=ye(.174,.147,m)-.018*G(-f.z,.43,.74),D=(d*R-l.x)/Jr;t.x=ye(t.x,D,.78*m),t.normalize().lerp(r,ye(.16,.22,T)*m).normalize()}v&&t.addScaledVector(e.set(d*.087,-.121,-.042),v).normalize(),s.copy(l).addScaledVector(t,Jr),i.subVectors(n,s).normalize(),m&&(e.set(d*.224,-.275,.91),r.crossVectors(l,t).normalize(),e.addScaledVector(r,-.82*e.dot(r)),i.lerp(e.normalize(),m*.87).normalize()),p&&i.lerp(e.set(d*.225,-.266,.938),p).normalize(),v&&i.addScaledVector(e.set(d*.294,-.456,0),v).normalize(),a(s,Ql)}return{elbow:s,shoulder:n}}return c}const Yb=[new O(-.00548,.01836,-.0132),new O(-.00166,.01734,-.01413),new O(.00241,.0187,-.01257),new O(.00644,.01792,-.01197),new O(.00623,.01276,-.00904)],X0=`
  uniform mat4 front, back;
  const vec3 centre=vec3(.1145,0.,-.01575);
  const vec3 extent=vec3(.1145,.176,.02075);
  const vec3 key=normalize(vec3(-.61,.74,.59));
  varying vec3 base, local, normalAt, point, bed;
  varying float dorsal, occlusion, shadow;
`,jb=`
  #include <common>
  #include <skinning_pars_vertex>
  attribute vec3 color;
  ${X0}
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
`,Jb=`
  uniform sampler2D detail;
  ${X0}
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
`;async function Kb(i){const e=await fetch("/SylvanBabel/play/library/hand.glb",{signal:i});if(!e.ok)throw new Error("The hand model could not be loaded.");return new y0().parseAsync(await e.arrayBuffer(),"/SylvanBabel/play/library/")}function Qb(i,e){const t=Array.from({length:24},()=>new O(0,20,0)),n=Array.from({length:10},()=>new O(0,20,0)),s={detail:e.uniforms.skin,front:{value:new Oe},back:{value:new Oe},nearBook:{value:0},toShelf:{value:new Oe},fingers:{value:t},knuckles:{value:n},bookLight:{value:1},cuffLift:{value:0},towardElbow:{value:[new O,new O]}},r=new zt({uniforms:s,vertexShader:jb,fragmentShader:Jb});function o(l){const f=l?v0(i.scene):i.scene,d=f.getObjectByName("palm"),u=[];for(let U=1;U<=5;U++)for(let C=1;C<=3;C++)u.push(f.getObjectByName("digit"+U+"_"+C));d.material=r,d.boundingSphere=d.geometry.boundingSphere.clone();const h=new Hn;l&&(f.scale.x=-1);const p=l?-1:1,v=qb(e,p,s.bookLight);h.add(f,v.mesh);const m=l?[[-4.052,-4.402,-5.368],[3.435,.979,6.792],[-3.41,-.072,-1.783],[2.778,-.643,2.385],[1.709,-1.036,-2.773]].map((U,C)=>{const R=u[C*3],D=R.position.clone(),H=D.clone().addScaledVector(new O().fromArray(U),.001);return{base:R,rest:D,closed:H,length:D.length()}}):[];function g(U,C=0){for(const{base:R,rest:D,closed:H,length:V}of m)C?R.position.lerpVectors(D,H,C).setLength(V):R.position.copy(D);u.forEach((R,D)=>R.rotation.set(U[D*3]||0,U[D*3+1]||0,U[D*3+2]||0,"XYZ"))}const y=Zb(),S=d.skeleton.getBoneByName("forearm"),b=s.towardElbow.value[l?0:1],w=new O(0,-1,0),T=new O,x=new Tt,M=new Tt,z=new O;function E(U,C=0,R=0,D=0,H=0){h.getWorldPosition(z),h.getWorldQuaternion(x),T.set(0,1,0).applyQuaternion(x);const{elbow:V,shoulder:Y}=y(z,T,p,U,C,R,D,H);M.copy(x).invert(),Y.sub(V).applyQuaternion(M),V.sub(z).applyQuaternion(M),b.copy(V).normalize(),b.x*=p,S.quaternion.setFromUnitVectors(w,b),S.updateMatrixWorld();const N=.006*H;l&&(s.cuffLift.value=N),v.drape(V,Y,x,N)}function P(){const U=l?0:12,C=l?0:5;if(!h.visible){for(let R=U;R<U+12;R++)t[R].set(0,20,0);for(let R=C;R<C+5;R++)n[R].set(0,20,0);return}for(let R=0;R<5;R++){const D=t[U+R*2],H=t[U+R*2+1];D.setFromMatrixPosition(u[R*3+(R?0:1)].matrixWorld),H.copy(Yb[R]).applyMatrix4(u[R*3+2].matrixWorld),n[C+R].setFromMatrixPosition(u[R*3+(R?1:2)].matrixWorld)}t[U+10].setFromMatrixPosition(h.matrixWorld),t[U+11].lerpVectors(t[U+2],t[U+8],.5)}return{wrist:h,root:f,mesh:d,digit:u,articulate:g,cuff:v,reach:E,shadow:P}}const a=o(!0),c=o(!1);return{left:a,right:c,uniforms:s,contact(l,f,d=l){a.shadow(),c.shadow();const u=l.paint.uniforms;u.fingers.value=t,s.bookLight.value=u.bookLight.value,d.paint.uniforms.fingers.value=t,s.front.value.copy(l.front.matrixWorld).invert(),s.back.value.copy(d.back.matrixWorld).invert(),s.nearBook.value=1,f?s.toShelf.value.copy(f).invert():s.toShelf.value.makeTranslation(-2,0,0)},dispose(){for(const l of[a,c])l.wrist.removeFromParent(),l.cuff.dispose(),l.mesh.skeleton.dispose();r.dispose(),c.mesh.geometry.dispose()}}}const q0=Xi-gh,Z0=Bt/2,Wd=Z0-.006,$b=q0-.007,Y0=Math.PI/2-ai,j0=Math.PI/2/Y0,eM=.002,Xd=.014;function qd(i,e){const t=new ms,n=Z0,s=oo,r=q0,o=e?.002:.0016,a=e?6623504:678215,{foil:c,brass:l}=je;t.box(r*.5,0,s*.5,r-2*o,Bt-2*o,s-3e-4,a,je.leather);const f=(v,m,g)=>[[v,-n+m,g],[r-v,-n+m,g],[r-v,n-m,g],[v,n-m,g]],d=[f(o,o,0),f(0,0,o),f(0,0,s-o),f(o,o,s)];for(let v=1;v<d.length;v++){const m=d[v-1],g=d[v];for(let y=0;y<4;y++){const S=(y+1)%4;t.quad(m[y],m[S],g[S],g[y],a,je.leather)}}t.quad(...d[3],i?e?255:0:16711680,c,[[0,0],[1,0],[1,1],[0,1]]);const u=.0046;for(const v of[-1,1])t.box(r/2,v*(n-u),2e-5,r-.009,74e-5,55e-5,15448683,l),t.box(r/2+v*(r/2-u),0,2e-5,74e-5,Bt-.009,55e-5,15448683,l);for(const v of[.004,.007])t.box(v,0,s,86e-5,Bt-.003,69e-5,e?4919308:537645,je.leather);const h=t.bake(),p=new _t(new Float32Array(h.attributes.position.count*3),3);if(h.setAttribute("illumination",p),!i){h.scale(1,1,-1);const v=h.index.array;for(let m=0;m<v.length;m+=3){const g=v[m+2];v[m+2]=v[m+1],v[m+1]=g}for(let m=0;m<p.count;m++)p.setZ(m,-1)}return h}function tM(){const i=[],e=[],t=[],n=[];function s(o,a,c,l,f,d){const u=t.length/4;i.push({first:u,w:o,h:a,at:f});for(let h=0;h<=a;h++)for(let p=0;p<=o;p++)if(t.push((c>>16)/255,(c>>8&255)/255,(c&255)/255,l),n.push(p/o,(d==null?void 0:d[h])??h/a),p&&h){const v=u+(h-1)*(o+1)+p-1;e.push(v,v+1,v+o+2,v,v+o+2,v+o+1)}return u}function r(){const o=new Float32Array(t.length/4*3),a=new ln,c=new _t(o,3).setUsage(_r);a.setAttribute("position",c),a.setAttribute("pigment",new _t(new Float32Array(t),4)),a.setAttribute("uv",new _t(new Float32Array(n),2)),a.setAttribute("illumination",new _t(new Float32Array(o.length),3).setUsage(_r)),a.setIndex(e);const l=B0(a);return{geometry:a,update(){for(const{first:f,w:d,h:u,at:h}of i){let p=f*3;for(let v=0;v<=u;v++)for(let m=0;m<=d;m++,p+=3)h(m/d,v/u,o,p)}c.needsUpdate=!0,l(),a.computeBoundingSphere()}}}return{patch:s,bake:r}}function tf(i,e){const t=new Hn,n=new zt({vertexShader:i.reading.vertexShader,fragmentShader:i.reading.fragmentShader,defines:{READING:1,CATALOGUE:e},side:i.reading.side,uniforms:{...i.uniforms,bindingWeight:{value:1},impression:{value:null},written:{value:0},strokes:{value:Array.from({length:Lp+1},()=>new ot)},heading:{value:new O(0,1,.2)},spread:{value:null},inkWeight:{value:0},fan:{value:0},falling:{value:!1},tabView:{value:new O(0,0,1)},tabShadow:{value:Array.from({length:8},()=>new ot)},tabCount:{value:0},inRoom:{value:new Oe},amber:{value:new O},lightChart:{value:new ot},edition:{value:new ot(0,0,0,-1)},printed:{value:1},fingers:{value:Array.from({length:24},()=>new O(0,20,0))},bookLight:{value:1}}});e||(n.blending=vh);const s=new Pt(qd(!0,e),n),r=new Pt(qd(!1,e),n),o=new Hn;o.scale.z=r.scale.z=-1,o.add(r);const{patch:a,bake:c}=tM();let l=-1,f=0,d=1,u=0,h=0,p=0,v=0;const m=(Y,N,q,J,he)=>{Y[N]=p+d*q-u*he,Y[N+1]=J,Y[N+2]=v+u*q+d*he},g=e?6492432:1268808,y=[0,.012,.026,.097,.106,.11,.117,.13,.269,.28,.284,.293,.301,.596,.607,.612,.62,.628,.851,.862,.866,.874,.883,.974,.988,1];function S(Y,N,q,J,he=0){const me=Y*2-1,W=Math.round(N*(y.length-1)),k=(.0115+(W===0||W===y.length-1?-.003:W===1||W===y.length-2?.001:[5,10,15,20].includes(W)?.0028:[4,6,9,11,14,16,19,21].includes(W)?.0016:0)*(e?1.8:1))*(1-me*me*.8),ne=he*6e-4,Q=oo-.0025*he,ve=-(1-he)*k+ne*d-Q*u,Ue=(y[W]-.5)*(Bt-.0016*he);m(q,J,ve,Ue,me*(h+ne*u+Q*d))}a(24,y.length-1,g,je.spine,S,y);for(const Y of[0,1])a(1,y.length-1,g,je.leather,(N,q,J,he)=>S(Y,q,J,he,N),y),a(24,1,g,je.leather,(N,q,J,he)=>S(N,Y,J,he,q));const b=34e-5/Go,w=44,T=8;let x;for(const Y of[1,-1]){const N=(me,W,j,k,ne)=>{if(!me&&!e&&j<=3*b){m(k,ne,Cp(u),(W*2-1)*(Wd-.0013-.01*u),0);return}const Q=(.0093*Math.sin(Math.PI*Math.pow(me,.63))+.0013*Math.sin(3*Math.PI*me)-.016*Math.exp(-29*me))*u,ve=.0018*u*Math.sin(j*Math.PI*2+W)*Math.pow(me,7),Ue=.0055*d*d*(1-j*j),te=me*($b-u*(1-j)*.018-Ue)+ve,xe=(1-j)*(Go+Q)+eM*u*(1-j)*Math.sin(W*Math.PI)*me,Ce=(1-j)*(Xd+.016*d)*u,Se=e?0:j*h*u,Le=h-(Ce+Se)*Math.exp(-me*19),Ve=(W*2-1)*(Wd-(.0013+.01*u)*(1-j)+ve*.46);m(k,ne,te*d+xe*u,Ve,Y*(Le+te*u-xe*d))};Y===-1&&(x=N);const q=Y===1?16776960:0,J=Y===1?16711680:65280;a(w,T,J,je.vellum,(me,W,j,k)=>N(me,W,b*3,j,k));for(let me=0;me<3;me++){const W=(2-me)*b,j=Y>0?.16+.19*me:.082+.118*me,k=new Float32Array(3);a(w,T,me===2?q:J+85*(me+1),je.vellum,(ne,Q,ve,Ue)=>{!ne&&!Q&&N(0,0,W,k,0),N(ne,Q,W,ve,Ue);const te=n.uniforms.fan.value*j;if(!te)return;const xe=-Y*te*(.45+.49*ne+.083*Q+.079*Math.sin((ne+.23*Q)*Math.PI)),Ce=ve[Ue]-k[0],Se=ve[Ue+2]-k[2],Le=Math.cos(xe),Ve=Math.sin(xe);ve[Ue]+=Ce*(Le-1)-Se*Ve,ve[Ue+2]+=Ce*Ve+Se*(Le-1),ve[Ue+1]+=.0028*te*ne*ne*(Q-.55)})}const he=Array.from({length:15},(me,W)=>.5+Y*W/28);a(20,14,14203529,je.paper,(me,W,j,k)=>N(1,me,W,j,k),he);for(const me of[0,1])a(36,14,14730129,je.paper,(W,j,k,ne)=>N(W,me,j,k,ne),he)}const M=c(),z=new Pt(M.geometry,n);t.add(s,o,z),e&&(s.scale.y=o.scale.y=z.scale.y=us);const E=M.geometry.getAttribute("illumination");function P(Y,N=!1){const q=nt(Y,0,j0);q===l&&N===n.uniforms.falling.value||(n.uniforms.falling.value=N,l=q,f=Y0*l,d=Math.cos(f),u=Math.sin(f),n.uniforms.fan.value=N?.88*Math.sin(l*Math.PI):l>=1?0:Math.sin(l*Math.PI)**2,h=Go*d+Xd*u,p=gh*d,v=-Go*u,s.position.set(p-u*h,0,v+d*h),o.position.set(p+u*h,0,v-d*h),s.rotation.y=-2*f,M.update())}P(1);const U=s.position.clone(),C=M.geometry.attributes.position.array.slice();let R=NaN,D=NaN,H=NaN;function V(Y,N,q){const J=(Y.centre-N/2)/Y.unit,he=(q/2-Y.y)/Y.unit,me=(Y.fold-N/2)/Y.unit;if(J===R&&he===D&&me===H)return;R=J,D=he,H=me;const W=Bt*(e?us:1),j=Math.cos(ai),k=Math.sin(ai);for(let ne=0;ne<C.length;ne+=3){const Q=j*C[ne]-k*C[ne+2],ve=k*C[ne]+j*C[ne+2],Ue=C[ne+1]*z.scale.y,te=go/(go-ve);E.setXY(ne/3,.5+((Q+J)*te-me)/(2*.604*Bt),.5+((Ue+he)*te-he)/(.905*W))}E.needsUpdate=!0}return P(0),{group:t,front:s,back:o,openFront:U,paint:n,open:P,register:V,edge(Y,N,q){const J=new Float32Array(3);return x(Y,N,q,J,0),new O().fromArray(J).applyMatrix4(z.matrixWorld)},illuminate(Y){n.uniforms.bookLight.value=Y},dispose(){t.removeFromParent();for(const Y of[s.geometry,r.geometry,z.geometry])Y.dispose();n.dispose()}}}function fl(i,e){i.font=[e.fontStyle,e.fontWeight,e.fontSize,e.fontFamily].join(" "),i.letterSpacing=e.letterSpacing==="normal"?"0px":e.letterSpacing,i.fillStyle=e.color}function nM(i,e,t,n,s){const r=e.data;if(!r.trim())return;fl(i,n);const o=i.measureText("Mg"),a=(o.fontBoundingBoxAscent-o.fontBoundingBoxDescent)/2,c=Number(n.webkitLineClamp)||1/0,l=parseFloat(n.fontSize)*.54,f=n.direction==="rtl";i.direction=f?"rtl":"ltr",i.textAlign="start";let d=0;for(let u=1;u<=c&&d<r.length;u++){t.setStart(e,d);const h=Np(d,r.length,g=>{t.setEnd(e,g);const y=t.getClientRects();if(y.length<2)return!0;const S=w=>w.y+w.height/2,b=S(y[0]);return Array.from(y).every(w=>Math.abs(S(w)-b)<l)});if(h<=d)break;t.setEnd(e,h);const p=t.getBoundingClientRect();if(p.y+p.height/2>=s.bottom)break;const v=r.slice(d,h).replace(/\s+/g," ").trim(),m=Math.min(p.width,s.width);if(v&&m){const y=u===c&&h<r.length?Dp(i,v,m,!0):v;i.fillText(y,f?p.right:p.x,p.y+p.height/2+a,m)}d=h}}function Zd(i,e,t,n){const s=e.viewBox.baseVal,r=Math.min(t.width/s.width,t.height/s.height);i.save(),i.translate(t.x+(t.width-s.width*r)/2,t.y+(t.height-s.height*r)/2),i.scale(r,r);const o=e.querySelectorAll("text"),a=getComputedStyle(o[0]);fl(i,a),i.fillStyle=a.fill;for(const[c,l]of o.entries()){const f=(n==null?void 0:n[c])??l.textContent;i.save(),f===eu?i.textAlign="center":i.scale(s.width/i.measureText(f).width,1),i.fillText(f,f===eu?s.width/2:0,l.y.baseVal.getItem(0).value),i.restore()}i.restore()}function J0(i,e){i.beginPath(),i.rect(e.x,e.y,e.width,e.height),i.clip()}function iM(i){var o;const e=i.querySelectorAll("path[data-trajectory-geometry][mask]");if(e.length<2)return;const t=(o=e[0].parentElement)==null?void 0:o.parentElement,n=e[0].getAttribute("mask");if(!(t!=null&&t.matches("g:not([mask])"))||!n.startsWith("url(#")||!n.endsWith(")"))return;const s=i.getElementById(n.slice(5,-1));if(!(s!=null&&s.matches('mask[maskUnits="userSpaceOnUse"]'))||s.getAttribute("maskContentUnits")==="objectBoundingBox")return;let r=0;for(const a of t.children)if(!a.matches("defs")){if(!a.matches("g:not([mask]):not([transform])"))return;for(const c of a.children){if(!c.matches("path[data-trajectory-geometry]:not([transform])")||c.getAttribute("mask")!==n)return;r++}}if(r===e.length){for(const a of e)a.removeAttribute("mask");t.setAttribute("mask",n)}}function sM(i){const e=new Map;for(const n of i.querySelectorAll("[style]:not([class])")){const s=n.getAttribute("style");if(!s||/[{}]/.test(s))continue;let r=e.get(s);r||(r="ink"+e.size,e.set(s,r)),n.setAttribute("class",r),n.removeAttribute("style")}const t=document.createElementNS("http://www.w3.org/2000/svg","style");t.textContent=Array.from(e,([n,s])=>"."+s+"{"+n+"}").join(""),i.prepend(t)}function rM(i,e){const t=e.querySelectorAll("text"),n=[];for(const[s,r]of i.querySelectorAll("text").entries()){if(r.closest("defs,mask,clipPath"))continue;const o=r.getScreenCTM();if(!o)continue;const a=[r,...r.querySelectorAll("tspan")];for(const c of a){const l=c.firstChild;if(!(l instanceof Text)||!l.data.trim()||!c.getNumberOfChars())continue;const f=c.getStartPositionOfChar(0);n.push({text:l.data,style:c.style,matrix:o,start:f,rtl:c.getEndPositionOfChar(0).x<f.x})}t[s].remove()}return s=>{s.textRendering="geometricPrecision",s.textAlign="start";for(const{text:r,style:o,matrix:a,start:{x:c,y:l},rtl:f}of n)s.save(),s.transform(a.a,a.b,a.c,a.d,a.e,a.f),fl(s,o),s.direction=f?"rtl":"ltr",o.stroke!=="none"&&(s.lineJoin="round",s.strokeStyle=o.stroke,s.lineWidth=parseFloat(o.strokeWidth),s.globalAlpha=+o.strokeOpacity,s.strokeText(r,c,l)),o.fill!=="none"&&(s.fillStyle=o.fill,s.globalAlpha=+o.fillOpacity,s.fillText(r,c,l)),s.restore()}}async function oM(i,e,t,n,s){let r,o;if(e instanceof SVGSVGElement){const f=e.cloneNode(!0),d=e.closest(".lib-impression");d&&(o=rM(e,f),iM(f),sM(f)),f.setAttribute("width",String(Math.ceil(t.width*n))),f.setAttribute("height",String(Math.ceil(t.height*n))),f.setAttribute("color",getComputedStyle(e).color),r=new Image;const u="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(f));d!=null&&d.closest(".lib-folio[inert]")&&await new Promise(requestAnimationFrame),r.src=u}else r=e;await r.decode();const a=Math.min(t.width/r.naturalWidth,t.height/r.naturalHeight),c=r.naturalWidth*a,l=r.naturalHeight*a;i.save(),J0(i,s),i.drawImage(r,t.x+(t.width-c)/2,t.y+(t.height-l)/2,c,l),o==null||o(i),i.restore()}function Yd(i){const e=i.getBoundingClientRect(),t=1664,n=t/e.width,s=16*Math.round(e.height*n/16),r=document.createElement("canvas");r.width=t,r.height=s;const o=r.getContext("2d",{willReadFrequently:!0});if(o.scale(n,o.canvas.height/e.height),o.translate(-e.left,-e.top),i.closest(".is-single")&&!i.querySelector(":scope>.verso.lib-folded")){const f=i.querySelector(".lib-type"),d=Number(f==null?void 0:f.dataset.leaf);if(f&&d>1){const u=f.querySelector("svg"),h=u.getBoundingClientRect();h.x=e.left+(e.width/2-h.width)/2,Zd(o,u,h,mh(f.dataset.address,d-1).split(`
`))}else _b(o,e.left+e.width/4,e.top+e.height/2,e.width/2)}const a=new Range,c=[];function l(f,d){if(f.matches(".lib-curl,.lib-pen,.lib-write,.sr-only,select"))return;if(f.matches(".lib-record>.lib-leaf")){for(const p of f.children)l(p,d);return}const u=f.getBoundingClientRect();if(!u.height||!u.width||u.top>=d.bottom||u.bottom<=d.top||u.left>=d.right||u.right<=d.left)return;const h=getComputedStyle(f);if(h.visibility!=="hidden"){if(f instanceof HTMLImageElement||f instanceof SVGSVGElement){f instanceof SVGSVGElement&&f.closest(".lib-script")?Zd(o,f,u):c.push(oM(o,f,u,n,d));return}if(o.save(),h.overflow!=="visible"){const p=Math.max(d.x,u.x),v=Math.max(d.y,u.y);d=new DOMRect(p,v,Math.min(d.right,u.right)-p,Math.min(d.bottom,u.bottom)-v),J0(o,d)}f.matches(".lib-running i,.lib-leader,.lib-search")&&(o.fillStyle=f.matches(".lib-search")?"#69451d":"#794c2980",o.fillRect(u.x,u.bottom-1,u.width,1)),f instanceof HTMLInputElement&&f.type==="search"&&(fl(o,f.value?h:getComputedStyle(f,"::placeholder")),o.textBaseline="middle",o.fillText(f.value||f.placeholder,u.x,u.y+u.height/2,u.width));for(const p of f.childNodes)p instanceof Text?nM(o,p,a,h,u):p instanceof Element&&l(p,d);o.restore()}}return l(i,e),Promise.all(c).then(()=>o)}function aM(i){const e=new WeakMap;function t(a){const c=a.querySelector(".lib-record");if(!(c!=null&&c.querySelector(".lib-impression svg"))||c.querySelector("form"))return Yd(a);const l=a.getBoundingClientRect(),f=[l.width,l.height,innerWidth,innerHeight,a.closest(".is-single")!==null].join("/"),d=e.get(c);if(d){e.delete(c);const v=d.watch.takeRecords().length>0;if(d.watch.disconnect(),!v&&d.size===f)return d.image}const u=Yd(a),h=()=>{var v;p.disconnect(),((v=e.get(c))==null?void 0:v.watch)===p&&e.delete(c)},p=new MutationObserver(h);return u.catch(h),p.observe(c,{attributes:!0,childList:!0,characterData:!0,subtree:!0}),e.set(c,{size:f,image:u,watch:p}),u}let n;function s(a="",c=0,l=!1){var h;const f=(h=i.parentElement)==null?void 0:h.querySelector(".lib-folio");if(!f)return;const d=f.querySelector(".lib-spread"),u=f.querySelector(".lib-ribbons");f.style.transform=a,d&&(d.style.opacity=a?String(c):""),u&&(u.style.opacity=a&&l?"1":"")}function r(){var l;if(s(),!n)return;const{spread:a,inkWeight:c}=n.book.paint.uniforms;(l=a.value)==null||l.dispose(),a.value=null,c.value=0,n=void 0}async function o(a,c=!1){var u,h;if(n)return;const l=(u=i.parentElement)==null?void 0:u.querySelector(".lib-folio"),f=l==null?void 0:l.querySelector(".lib-spread");if(!l||!f||f.querySelector(".lib-tree [role=status]"))return;const d=n={book:a};try{const p=l.style.transform,v=f.querySelector("template[data-facing-page]"),m=(h=v==null?void 0:v.content.firstElementChild)==null?void 0:h.cloneNode(!0);let g;try{l.style.transform="none",l.dataset.printing="",m&&(v==null||v.before(m)),g=t(f)}finally{m==null||m.remove(),l.style.transform=p,delete l.dataset.printing}const y=await g;if(c&&n===d&&(await new Promise(requestAnimationFrame),await new Promise(requestAnimationFrame)),n===d){const S=Us(y);S.premultiplyAlpha=!0,a.paint.uniforms.spread.value=S}}catch{}}return{take:o,release:r,project:s}}const $i=20,so=4,$l=2*so;function lM(i){const e=Array.from({length:so},()=>new O),t=new zt({uniforms:{tails:{value:!1},tips:{value:e}},side:dn,vertexShader:`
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
      }`}),n=new ln,s=($i+1)*2*$l,r=new _t(new Float32Array(s*3),3),o=new _t(new Float32Array(s*4),4);n.setAttribute("position",r),n.setAttribute("cut",o);const a=new _t(new Float32Array(s*2),2);n.setAttribute("overlap",a);const c=[];for(let v=0;v<s;v+=2)v/2%($i+1)!==$i&&c.push(v,v+1,v+2,v+1,v+3,v+2);n.setIndex(c);const l=new Pt(n,t);l.frustumCulled=!1,l.visible=!1;const f=[],d=new gn;let u=!0;function h(v,m){f.length=0;const g=i.parentElement.querySelector(".lib-folio");if(!g)return;const y=g.querySelectorAll(".lib-ribbons button");if(m){g.style.transform="";for(const M of y)M.style.removeProperty("--tab-scale")}const S=i.getBoundingClientRect(),b=g.hasAttribute("inert"),w=b?S:g.getBoundingClientRect(),T=b?1:S.width/w.width,x=i.ownerDocument.createRange();for(const M of y){const z=M.getBoundingClientRect();x.selectNodeContents(M);const E=x.getBoundingClientRect(),P=v.single?z.height:z.width,U=P?nt((v.single?E.bottom-z.top:E.right-z.left)/P):1,C=new gn;C.min.set((z.left-w.left)*T-v.centre,(z.top-w.top)*T-v.y,0),C.max.set((z.right-w.left)*T-v.centre,(z.bottom-w.top)*T-v.y,0);const R=M.classList.contains("lib-negative")?2:M.classList.contains("lib-positive")?1:0;f.push({button:M,paper:C,start:0,end:0,low:0,high:0,cloth:R,nameEnd:U})}u=!1}function p(v,m,g,y,S,b,w,T){const x=b<1,M=g.single;u&&h(g,!!T);for(const k of f){d.copy(k.paper),T&&d.applyMatrix4(T);const{min:ne,max:Q}=d;k.start=M?ne.y+g.y:ne.x+g.centre,k.end=M?Q.y+g.y:Q.x+g.centre,k.low=M?ne.x+g.centre:ne.y+g.y,k.high=M?Q.x+g.centre:Q.y+g.y}const z=.5*S*m.projectionMatrix.elements[5];let E=0;const P=i.width/y,U=v.paint.uniforms,C=!M&&!w,R=g.paired&&f.length===$l;t.uniforms.tails.value=R;const D=k=>y*.5-z*k.x/k.z,H=M?D(v.edge(.024,0,0)):0,V=M?D(v.edge(.99,0,0)):0,Y=k=>ye(.024,.99,nt((k-H)/Math.max(1,V-H))),N=R&&!M,q=N?f[0].low:0,J=N?f[$l-1].high:0,he=N?Math.max(0,g.y-g.leafHeight*.44-q):0,me=N?Math.max(0,J-g.y-g.leafHeight*.305):0,W=k=>J>q?k+ye(he,-me,(k-q)/(J-q)):k;let j=0;for(const[k,ne]of f.entries()){const{button:Q,start:ve,end:Ue,low:te,high:xe,cloth:Ce}=ne,Le=((N?Math.max(xe,f[so+k%so].high):xe)-g.y)/g.leafHeight,Ye=.79+(w?0:M?.096*G(k/Math.max(1,f.length-1),.18,.93):.18*G(Le,-.11,.4)),He=(b-Ye)/Math.min(.111,1-Ye),st=G(He,0,.847);if(!st){Q.style.setProperty("--tab-ink","0");continue}const Ze=(te+xe)*.5,rt=M?0:nt(.5-(W(Ze)-g.y)/g.leafHeight),Pe=R&&k>=so,Ne=(xe-te)*(Pe?.408:R?.467:.5),B=M?nt(Ze-(Pe?7:1),H+Ne,V-Ne):Ze,it=(k+.7)/(f.length+.4),Ke=M?.17+.75*it:it*(C?.6:1),Xe=C?.032*G(Le,.24,.38):0,de=v.edge(M?Y(B):1,rt,Ke),ft=M?S*.5+z*de.y/de.z:D(de),Ge=M?Math.max(10,g.leafHeight*.023):R?11:5,qe=Math.min(ft-Ge,ve-2),L=Ue-qe,_=R?1.2:Math.min((xe-te)*.215,8),K=M?[B-Ne,B+Ne].map(oe=>Math.min(de.z,v.edge(Y(oe),0,Ke).z)):null,pe=qe+L*st;if(x){const oe=Math.max(1,Ue-ve),be=nt((pe-ve)/Math.min(oe,oe*ne.nameEnd+9));Q.style.setProperty("--tab-scale",String(be)),Q.style.setProperty("--tab-ink",String(G(be,.14,.56)))}else Q.style.removeProperty("--tab-scale"),Q.style.removeProperty("--tab-ink");const le=(xe-te)*.499;R&&!Pe&&e[k].set(Ze,le,pe);const Te=Math.max(0,pe-ft)*.5,Re=ft+Te,ce=U.tabShadow.value[j++];Te?ce.set(M?B:Re,S-(M?Re:Ze)-2.3,M?Ne:Te,M?Te:le).multiplyScalar(P):ce.set(-100,-100,0,0);for(let oe=0;oe<=$i;oe++){const be=oe===$i?L:(L-_)*oe/($i-1),F=qe+be*st,fe=nt((F-ft)/Math.max(1,Ue-ft)),ae=M?.041*fe*fe*(3-2*fe):.0024*Math.sin(fe*3.84)-.0036*fe*fe,Me=(F-ft)*(-de.z/z),we=M?G(F,ft-3,ve+7):G(Me,0,.071);for(let Ae=0;Ae<2;Ae++){const We=oe===$i?_:0,pt=ye(te+.65+We,xe-.65-We,Ae),_e=ye(M?B+(2*Ae-1)*Ne:W(pt),pt,we),ke=ye((K==null?void 0:K[Ae])??de.z,de.z,we)+ae+Xe*G(Me,0,.05),Je=-ke/z,De=M?_e:F,gt=M?F:_e;r.setXYZ(E,(De-y*.5)*Je,(S*.5-gt)*Je,ke),a.setXY(E,_e,Pe?F:0),o.setXYZW(E++,be,Ae,L,Ce)}}}U.tabCount.value=j,n.setDrawRange(0,$i*6*j),r.needsUpdate=o.needsUpdate=a.needsUpdate=!0,l.visible=E>0}return{mesh:l,place:p,invalidate(){u=!0},dispose(){n.dispose(),t.dispose(),l.removeFromParent()}}}const ec=new O(1,0,0),cM=new O(.59,1,.11).normalize(),fM=new O(0,0,1),jd=new O(Xi*.5,0,0),Ao=.557,Jd=Ao+2.41,K0=.116,nf=i=>K0*G(i,.067,1.14);function Kd(i,e=0){return{...i,pitch:i.pitch+(K0-nf(e-Ao))}}function Q0(i,e,t,n=0){const{lowered:s,distance:r=0,walking:o=0,cast:a=0}=t,c=r/.776*Math.PI,l=o*Math.sin(c),f=o*Math.sin(2*c-.5),d=Math.tan(e.fov*Math.PI/360),u=Math.max(.497,.208/d),h=Math.min(.243,.519*u*d*e.aspect),p=new O(-h+.012*l,-.182+.008*f,-u-.013*l),v=new Rn(-.39-.032*f,.72-.041*l,-.19-.029*l,"YXZ"),m=G(a,0,Ao),g=Math.sin(Math.PI*m);p.lerp(new O(-.122,.045,-.636),m),p.y+=g*.023,v.x=ye(v.x,-.255,m)+.092*g,v.y=ye(v.y,.261,m),v.z=ye(v.z,-.064,m)-.056*g,i.position.lerp(p,s),i.quaternion.slerp(new Tt().setFromEuler(v),s);const y=a-Ao;y<0&&y>-.183&&$0(i,y*G(y,-.183,0),n)}function uM(i){const e=i-Ao;return{slide:G(e,-.106,.106),open:G(e,0,.14),thumb:G(e,-.054,.102),index:G(e,-.029,.121),drawBack:G(e,0,.525),seconds:Math.max(0,e)}}function $0(i,e,t){const n=e,s=jd.clone().applyQuaternion(i.quaternion),r=new O(.122*n,-.62*n-4.905*Math.max(n,0)**2,-.474*n).applyAxisAngle(ec,-t);i.quaternion.premultiply(new Tt().setFromAxisAngle(cM,3.71*n)),i.quaternion.premultiply(new Tt().setFromAxisAngle(fM,1.58*n)),i.position.add(s).applyAxisAngle(ec,nf(n)),i.quaternion.premultiply(new Tt().setFromAxisAngle(ec,nf(n)));const o=jd.clone().applyQuaternion(i.quaternion);return i.position.add(r).sub(o),G(r.length(),.02,Bt*10)}function ks(i,e){const t=i.slice();for(const[n,s,r,o]of e)t.push(n,0,s,r,0,0,o,0,0);return t}function zo(i,e,t,n){return{position:new O().fromArray(i),rotation:new Tt().fromArray(e).normalize(),digits:ks(t,n)}}const dM=ks([-.045,-.227,-.411,.028,.064,.045,.127,-.195,.195],[[.156,-.156,-.061,-.018],[.087,.075,-.136,-.082],[.057,.209,-.29,-.117],[.085,.335,-.329,-.17]]),ep=zo([.011863,.072021,.108371],[-.258583,.052335,-.015415,.964447],[-.26865,-.34364,-.48926,.11246,.03347,-.11482,-.1642,.13247,.86507],[[.148247,-.236496,-.454268,-.119882],[.221876,.210957,-.753273,-.119944],[.009263,.428262,-.8377,-.737235],[.11,.389203,-.655,-.833856]]),tp=zo([-.023277,-.086142,.047618],[-.085791,.208934,-.450983,.863482],[-.36848,-.44826,.40535,.14117,-.33494,.29953,-.08298,-.19239,-.65107],[[.06966,-.19795,-.48034,-.41353],[-.30472,.17939,-.5366,-.08333],[-.68295,.33161,-.11437,-.0582],[-.77798,.3855,-.08274,-.059]]),hM=zo([.291634,-.128817,-.015356],[-.384574,.866997,-.169882,.267506],[-.40594,-.51,-.48427,-.10855,-.01954,.22411,.70773,-.56745,.13617],[[-.09555,-.0887,-.14375,-.14055],[-.3393,.09344,-.12518,-.0371],[-.51894,.17122,-.10422,-.01103],[-.64025,.23522,-.10521,.01911]]),pM=zo([.282301,-.141289,-14e-6],[-.319179,.837044,-.185998,.403593],[-.37062,-.24336,-.288,.27268,-.30943,.10057,.47653,-.2969,.42147],[[-.04597,-.26623,-.25653,-.2164],[-.43407,.05375,-.19464,-.05536],[-.565,.23788,-.3555,-.11713],[-.76845,.48738,-.30546,-.15787]]),mM=ks([.1228,-.6632,-.3694,.2275,-.1778,.3757,.5397,-.3287,.8382],[[-.3509,-.3727,-.5389,-.6537],[-.6406,.3156,-.6858,.3172],[-.6974,.1756,-1.1516,-.4287],[-.8614,.2296,-.744,-.5503]]),gM=new O(-.0207,.1112,-.0649),vM=new O(-.2882,.0291,.9571).normalize(),xM=new O(1,0,0);function Qd(i,e=0){const t=vM.clone().applyAxisAngle(xM,-e),n=new O(Math.cos(i),0,Math.sin(i));n.addScaledVector(t,-n.dot(t)).normalize();const s=new O().crossVectors(n,t);return new Oe().makeBasis(n,t,s).setPosition(gM).invert()}const tc={pitch:.1,height:.0352,digits:ks([-.0293,-.6066,-.6462,.0053,.0655,.1148,.5281,-.4055,.1357],[[.0778,-.1916,-.5325,-.0828],[.048,.0193,-.37,-.1224],[.0271,.1815,-.459,-.1103],[-.1286,.3544,-.3228,-.1326]])},ur=ks([-.162,-.48,-.61,-.078,.06,.143,.413,-.39,.201],[[-.11,-.19,-.26,-.155],[-.191,.112,-.344,-.175],[-.24,.29,-.435,-.195],[-.169,.475,-.398,-.175]]),yM=ks([.069,-.137,-.133,-.094,.012,.207,.062,-.071,.073],[[.125,-.21,-.19,-.119],[.105,-.034,-.245,-.126],[.044,.135,-.478,-.23],[-.074,.303,-.651,-.333]]),bM=ks([-.215,-.48,-.494,-.078,.06,.143,.413,-.39,.201],[[-.073,-.27,-.295,-.16],[-.166,.115,-.378,-.19],[-.24,.36,-.55,-.24],[-.295,.623,-.634,-.304]]),MM=zo([.09015,-.25058,-.00428],[.10499,-.93147,.344,.05476],[-.87387,-.21291,-.9009,-.22364,-.06854,.05136,1.77084,-.22433,.66867],[[-.66745,-.17405,.04322,.1761],[-.49789,.10627,-.10835,.02671],[-.47043,.22382,-.04667,.00829],[-.11821,.20876,-.03629,-.04974]]),SM=[0,1,2,9,18,27,36,3,5,6,8],wM=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[.073,-15.613,-5.541,78e-5,-.01396,-.00591,-.04346,.02334,.05925,.04294,.00199,.00793,.01346,-.0147,.0228,-.01334,-.01631],[.17,-33.157,-11.873,.0132,-.01562,-.00272,-.04806,.0603,.10398,.07855,.0313,.02259,.03381,-.01789,.04175,-.02693,-.02637],[.28,-51.15,-18.958,.02662,.00675,.05527,-.02974,.13443,.14412,.13192,.0737,.05841,.07692,-.01398,.06902,-.0346,-.00654],[.39,-65.11,-23.41,.0469,.027,.17143,.00909,.23728,.17888,.1815,.13031,.11597,.14021,-.01322,.1096,-.03736,.05442],[.487,-66.784,-20.632,.08229,.01227,.3173,.06311,.30956,.18629,.19254,.23034,.16423,.18913,-.02323,.14797,-.04388,.13781],[.555,-56.607,-9.466,.127,-.02185,.42759,.13518,.29989,.13351,.18794,.30169,.16995,.19458,-.03118,.15455,-.05323,.19914],[.614,-44.277,6.049,.17047,-.03028,.5102,.20881,.25842,.0643,.18047,.32003,.15759,.17936,-.03638,.14698,-.06065,.24026],[.665,-31.788,20.389,.20148,.02914,.53052,.25105,.24191,.0366,.16198,.26918,.13782,.15683,-.0362,.14264,-.05847,.25262],[.718,-13.737,31.062,.21395,.13728,.47024,.26047,.27169,.06495,.13232,.1537,.11175,.12878,-.02786,.14681,-.04307,.2363],[.768,5.129,34.183,.19772,.20587,.35938,.24116,.33268,.12974,.10116,.05471,.0857,.1016,-.01441,.15648,-.02053,.20151],[.817,19.176,30.196,.15336,.24372,.22943,.2246,.40071,.186,.07186,-.0215,.06172,.07633,.00973,.15638,.00665,.15262],[.858,22.344,23.796,.10891,.2263,.1584,.20145,.38637,.16775,.0504,-.04805,.04438,.05686,.02464,.12864,.01961,.11054],[.894,20.075,18.431,.07709,.18076,.11841,.1413,.31752,.13527,.03449,-.03833,.03155,.04111,.02003,.09909,.01894,.08045],[.922,17.261,14.787,.05823,.13903,.084,.06939,.251,.12623,.02394,-.01853,.02287,.02963,.0057,.08391,.01314,.06178],[.947,13.735,11.23,.04249,.0984,.05117,.01042,.18385,.11624,.01567,-.0012,.01575,.01988,-.00714,.06992,.00673,.04571],[.969,8.946,7.126,.02631,.05844,.02752,-.01106,.11252,.08145,.00898,.00501,.00954,.01154,-.0096,.04663,.00263,.02861],[.986,4.325,3.332,.01214,.02629,.01177,-.00858,.05181,.03957,.00402,.00351,.0045,.0052,-.00549,.02225,9e-4,.01332],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]];function sf(i,e){if(e<=0)return l=>i[0][l];if(e>=1)return l=>i[i.length-1][l];const t=i.findIndex(l=>l[0]>=e),n=i[Math.max(0,t-2)],s=i[t-1],r=i[t],o=i[Math.min(t+1,i.length-1)],a=r[0]-s[0],c=(e-s[0])/a;return l=>{const f=(r[l]-n[l])*a/(r[0]-n[0]),d=(o[l]-s[l])*a/(o[0]-s[0]);return s[l]+(r[l]-s[l])*c*c*(3-2*c)+c*(1-c)*((1-c)*f-c*d)}}function TM(i,e){if(e<=0||e>=1)return i;const t=sf(wM,e),n=i.digits.slice();return i.position.x-=t(1)*.001,i.position.z+=t(2)*.001,i.rotation.premultiply(new Tt().setFromEuler(new Rn(t(3),-t(4),-t(5)))),SM.forEach((s,r)=>{n[s]+=t(r+6)}),{...i,digits:n}}const _M=[0,1,2,3,4,5,6,7,8,9,11,12,15,18,20,21,24,27,29,30,33,36,38,39,42],Bf=[1,62.48,-147.149,.396,-.14639,.01037,.39903,.2808,.46261,.62578,-.0455,-.48697,.18447,.17836,-.48733,-1.03054,.138,-.34238,.33371,-.33259,-.09693,-.67601,.30603,-.4338,-.49759,-.171,.41082,.53745,-.60866,-.16858,.49203,.68745],EM=[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[.042969,.942,-5.541,-4.015,-.04548,-.04051,.01328,.05671,-.02014,-6e-5,-.02564,-.00803,.01,.01674,-.02782,-.03319,.05061,-.03239,.05251,.00289,.02864,-.05167,.07634,.00388,-.06929,-.11118,.04775,.05476,.05368,-.15106,.10637,.05275],[.129094,3.063,-17.118,-10.992,-.14225,-.11373,.02513,.1581,-.04324,.0214,-.07758,-.02028,.03944,.04785,-.08406,-.09836,.14624,-.08923,.14884,.00183,.125,-.15843,.19638,-.00153,-.16601,-.23353,.16066,.15728,.10756,-.33317,.26258,.15527],[.226582,6.074,-31.662,-15.269,-.24025,-.18127,.01266,.24959,-.02229,.08121,-.12942,-.0375,.07886,.07972,-.15848,-.19126,.23372,-.12726,.22231,-.02928,.23487,-.24259,.26052,-.04258,-.24607,-.21932,.29604,.26487,.06117,-.41004,.35902,.25798],[.328176,9.829,-48.7,-14.988,-.3028,-.22947,-.00397,.3309,.02593,.16305,-.15225,-.07898,.09712,.11123,-.25198,-.32083,.30944,-.13677,.25159,-.1083,.21562,-.26545,.25514,-.11833,-.28275,-.2283,.4057,.35537,-.08075,-.47203,.40113,.34455],[.384,12.249,-58.681,-13.126,-.32205,-.23579,-92e-5,.36382,.06774,.21949,-.15117,-.11754,.09746,.13079,-.31256,-.40697,.34925,-.14154,.25529,-.16597,.20595,-.29032,.25916,-.15095,-.2955,-.25095,.44558,.39528,-.17972,-.51095,.41148,.38298],[.42525,14.29,-66.232,-11.097,-.32964,-.23163,.00653,.38366,.10477,.26576,-.14404,-.15186,.09352,.14516,-.36045,-.47577,.37544,-.14845,.25464,-.21195,.19878,-.31597,.26266,-.17493,-.30669,-.26779,.46493,.42029,-.25657,-.53995,.41625,.40761],[.512499,19.481,-82.389,-5.401,-.32967,-.19965,.0348,.39959,.19298,.37215,-.12752,-.2351,.08045,.16369,-.46292,-.6253,.4209,-.17508,.2502,-.30945,.18174,-.39373,.26568,-.22952,-.34162,-.29779,.4787,.46041,-.4216,-.59845,.42339,.45058],[.599407,26.288,-97.839,.889,-.31221,-.14521,.0732,.32086,.29069,.50545,-.14602,-.32783,.08772,.17394,-.5655,-.77915,.45778,-.2134,.25738,-.38657,.16546,-.49045,.2604,-.29354,-.39495,-.32072,.46507,.48401,-.57067,-.64245,.43553,.48638],[.671824,32.544,-109.696,4.962,-.28969,-.09491,.11807,.26688,.35283,.57669,-.15154,-.4095,.07033,.15607,-.63097,-.89435,.45261,-.2517,.26371,-.42852,.14303,-.56849,.24311,-.35182,-.45727,-.3236,.43959,.49429,-.66727,-.66114,.4489,.51506],[.705,35.575,-114.711,6.28,-.27735,-.0729,.14071,.23526,.37023,.60446,-.16029,-.44585,.0677,.1441,-.65682,-.93722,.44242,-.26947,.26907,-.43869,.13021,-.60213,.2344,-.37661,-.48676,-.32201,.42741,.49777,-.69827,-.66405,.45486,.52882],[.740741,38.892,-119.789,7.186,-.26307,-.05085,.16704,.20528,.38005,.6261,-.16865,-.482,.06714,.1314,-.67368,-.97097,.42444,-.28783,.27569,-.44335,.11276,-.63307,.22455,-.40027,-.5178,-.31679,.41514,.50122,-.72124,-.66272,.46082,.54434],[.814719,45.907,-129.144,7.15,-.23195,-.01396,.22715,.17028,.38759,.64597,-.17623,-.52136,.08951,.11578,-.63416,-.97246,.36552,-.31925,.29154,-.43292,.06323,-.67144,.20722,-.43517,-.57523,-.28248,.39603,.50928,-.73313,-.63714,.47094,.57941],[.896,53.334,-137.744,4.836,-.1959,.00652,.30171,.1979,.41332,.65444,-.13587,-.52874,.13178,.12906,-.57689,-.97296,.2693,-.33844,.30761,-.39783,-.00215,-.68224,.2178,-.44858,-.58977,-.22817,.3952,.52168,-.69606,-.52923,.47952,.62378],[.967334,59.693,-144.273,1.883,-.16112,.01172,.36796,.24185,.43493,.64484,-.08681,-.50887,.17723,.15713,-.5261,-1.00862,.18105,-.3423,.32622,-.3537,-.06432,-.67687,.27331,-.44131,-.53927,-.18722,.40416,.53346,-.6372,-.30579,.48776,.66707],Bf],AM=[[0,34.066,-190.031,-36.841,.39898,-.01927,.14047,.40902,.20294,.25928,.20622,.04555,.11586,.02333,-.16913,-.9163,.12785,-.02916,.6811,.19748,.13788,-.22933,.9413,.20822,.30005,-.24725,.93375,.81912,.06383,-.07487,.78298,.94334],[.056407,33.649,-189.088,-34.13,.3562,-.01831,.16057,.37996,.2194,.29021,.17709,.01918,.12757,.03181,-.19541,-.92859,.11208,-.07791,.65486,.1646,.13146,-.27371,.91663,.17212,.23121,-.31333,.92706,.80603,.06343,-.2861,.7453,.92083],[.178425,33.162,-186.827,-28.112,.26031,-.01965,.19518,.33737,.24093,.34324,.1245,-.03898,.14487,.05361,-.24956,-.95417,.08776,-.14505,.60672,.09919,.12313,-.37865,.86579,.09511,.08795,-.43531,.89573,.77456,.02974,-.6375,.66637,.87301],[.316406,33.972,-183.347,-21.293,.14401,-.01848,.21996,.30826,.28044,.3992,.07726,-.10363,.15895,.08162,-.31605,-.98785,.06924,-.19214,.56588,.04463,.13357,-.48714,.81254,.0099,-.07359,-.51171,.83621,.73918,-.05995,-.82274,.58853,.82269],[.393,35.219,-180.855,-17.694,.08035,-.0153,.23219,.30344,.30857,.42756,.05829,-.13875,.16363,.09862,-.35426,-1.00903,.05985,-.21766,.54497,.01571,.14031,-.53623,.77737,-.03952,-.15806,-.52341,.79944,.72139,-.12293,-.87385,.55262,.79711],[.442422,36.345,-179.023,-15.457,.04182,-.01354,.24008,.3045,.32779,.44427,.04886,-.16189,.16515,.10947,-.37983,-1.02371,.05536,-.23056,.53144,-.00372,.14255,-.56323,.75083,-.07285,-.21214,-.51991,.77374,.70997,-.16643,-.89494,.53259,.78162],[.571893,40.479,-173.374,-9.979,-.04557,-.01144,.26287,.32034,.37874,.48102,.03364,-.22505,.16359,.13522,-.44922,-1.06465,.05388,-.24955,.49536,-.06031,.13718,-.61587,.6659,-.16561,-.3537,-.47206,.6978,.67864,-.28607,-.91478,.49285,.74526],[.631,42.887,-170.388,-7.789,-.07585,-.01054,.27576,.32773,.40276,.50172,.02842,-.25786,.16364,.14466,-.48364,-1.08411,.05899,-.25688,.47665,-.0904,.12317,-.63098,.61945,-.20977,-.41396,-.43524,.65929,.66241,-.33811,-.90412,.48177,.73141],[.697044,45.921,-166.758,-5.605,-.1018,-.00975,.29241,.33273,.42798,.52581,.02219,-.2971,.16423,.15248,-.52139,-1.10429,.06972,-.26428,.45421,-.12726,.09775,-.64191,.56227,-.25974,-.47445,-.38516,.61417,.6428,-.39314,-.87254,.47446,.71822],[.810098,51.802,-159.882,-2.573,-.12706,-.0077,.32701,.3185,.46361,.57247,-5e-5,-.36831,.17212,.15964,-.57155,-1.12503,.09456,-.2881,.41476,-.19753,.03622,-.65163,.45504,-.3431,-.54739,-.28689,.53477,.60595,-.4784,-.7473,.47317,.70159],[.928576,58.538,-152.017,-.612,-.13832,.00322,.36898,.27417,.4516,.61421,-.04962,-.44418,.19125,.1612,-.52991,-1.07454,.12675,-.32165,.36889,-.27974,-.04961,-.66092,.34766,-.41334,-.54578,-.20127,.45504,.56397,-.55942,-.449,.48296,.69163],[.966,60.626,-149.473,-.071,-.14232,.00713,.38418,.27356,.45281,.62148,-.05133,-.46931,.1899,.1685,-.51141,-1.05215,.13373,-.33255,.35128,-.30711,-.07551,-.66798,.323,-.42674,-.52387,-.18449,.43155,.5502,-.5851,-.30915,.48753,.68934],Bf],RM=[[0,60.749,-158.167,35.133,-.98444,-.08573,.25106,-.09989,-.1046,.8946,.02867,-.36838,.41437,.08127,-.32489,-1.51609,-.07855,.03856,-.02604,-.29362,-.5266,-.03157,.21671,.03662,-.69219,-.09667,.72333,.67904,-.88795,-.00372,.57226,.77486],[.122,62.563,-159.738,29.993,-.87934,-.13373,.30752,-.14643,.02309,.79248,.04826,-.29263,.26961,.06405,-.3269,-1.40259,-.00869,-.12396,.01368,-.41389,-.52511,-.14286,.27909,-.01149,-.6944,-.17317,.6846,.66841,-.76834,-.3566,.5567,.76304],[.233,63.962,-160.435,25.874,-.76807,-.14457,.33854,-.09625,.07607,.75953,.00832,-.30717,.22483,.03392,-.33197,-1.34734,.04608,-.22946,.09291,-.44154,-.4781,-.22824,.28477,-.0733,-.68813,-.20292,.6722,.66255,-.72371,-.45544,.54425,.75279],[.341,64.602,-160.157,21.675,-.66627,-.13479,.36125,-.04736,.11327,.74927,-.02152,-.33445,.21485,.03308,-.34652,-1.30097,.06562,-.31839,.16814,-.44201,-.42,-.28695,.25079,-.14571,-.68618,-.19388,.67345,.65942,-.70286,-.46307,.53393,.74329],[.452,64.912,-158.943,17.289,-.56727,-.11036,.37745,-.00152,.15831,.74834,-.03374,-.36083,.22044,.05487,-.37385,-1.2471,.06652,-.38949,.24172,-.40608,-.35831,-.33854,.19625,-.22677,-.68851,-.17623,.66395,.65111,-.68148,-.45681,.52452,.73369],[.569,64.984,-156.911,12.852,-.46584,-.07616,.38827,.05721,.22473,.75242,-.03011,-.38893,.22859,.09129,-.42731,-1.21481,.09093,-.41595,.29721,-.37121,-.2937,-.39877,.14267,-.31356,-.68864,-.1601,.63638,.63555,-.65318,-.45654,.51525,.72348],[.68,64.715,-154.533,8.987,-.37042,-.03962,.40124,.10258,.27931,.75511,-.03552,-.42666,.23867,.11704,-.4867,-1.18589,.09771,-.40683,.34053,-.32986,-.23457,-.46267,.1158,-.38821,-.68893,-.14814,.59444,.61479,-.62275,-.46227,.50727,.71379],[.78,64.511,-152.207,5.697,-.2922,-.01213,.40475,.16498,.33288,.75011,-.04431,-.46019,.24596,.13405,-.53502,-1.15529,.1055,-.38256,.34434,-.32771,-.18711,-.53417,.11203,-.43968,-.68001,-.13877,.5526,.59425,-.59784,-.46379,.50127,.70529],[.89,63.823,-149.637,2.715,-.21053,.00705,.40518,.22995,.37667,.723,-.06621,-.49455,.24584,.14725,-.55394,-1.10452,.12509,-.35562,.33429,-.33706,-.13252,-.60483,.17915,-.44583,-.63399,-.14745,.48552,.56274,-.58595,-.40536,.49616,.69626],Bf];function PM(i,e,t,n){const s=n?sf(RM,1-n):sf(t?AM:EM,e);i.position.x+=s(1)*.001,i.position.y+=s(2)*.001,i.position.z+=s(3)*.001;const r=new O(s(4),s(5),s(6)),o=r.length();i.rotation.premultiply(new Tt().setFromAxisAngle(r.normalize(),o));const a=i.digits.slice();return _M.forEach((c,l)=>{a[c]+=s(l+7)}),i.digits=a,i}const LM=[-.06134,-.11103,-.02233,-.04446,-.13186,-.01252,.05744,-.20121,-.03562];function $d(i,e){if(!e)return;const t=i.digits.slice();LM.forEach((n,s)=>{t[s]+=e*n}),i.digits=t}const Hf=.148,Gf=.085,ul=2.52,np=1.38,CM=1.97,NM=1.86,DM=1.86,Nn=.434,po=.012,Ps=.06,zs=i=>i*(.48+i*(.62-.1*i)),ip=i=>i-Hf*G(i,0,.56)-Gf*G(i,.783,1.26),sp=Hf+Gf+np,IM=np/ul,OM=i=>Nn*zs(ip(i*sp)/ul)/zs(IM),Rr=.874,Ls=.48,rp=(zs(Ls+1e-4)-zs(Ls-1e-4))/2e-4,op=Hf+Gf+ul*(Ls+(1-zs(Ls))/rp),zM=i=>{const e=ip(i*op)/ul;return e<Ls?zs(e):Math.min(1,zs(Ls)+rp*(e-Ls))};function FM(i,e){const t=i/e,n=.468,s=.084,r=e===1?.162:0,o=Math.max(.062,.166-.05*t),a=t*(e-Ps)+n+s+r+o;return{seconds:a,at(c){if(c===0)return e;const l=a*(1-c);if(l<=n)return Ps*l/n;let f=l-n+Ps*t;const d=nt((l-n)/(.176*t+s));return f-=s*d*(2-d),f-=o*G(f,.092*t,.215*t+o),f-=r*G(f,.617*t,.914*t+r),f/t}}}const Gn=(i,e,t)=>new Tt().setFromEuler(new Rn(i,e,t,"YXZ")),Vf=(i,e=!1)=>{const t=i.position.clone(),n=i.rotation.clone();return e&&(t.x*=-1,n.y*=-1,n.z*=-1),{position:t,rotation:n,digits:i.digits}};function ap(i,e,t){return{position:i.position.clone().lerp(e.position,t),rotation:i.rotation.clone().slerp(e.rotation,t),digits:i.digits.map((n,s)=>ye(n,e.digits[s],t))}}function Wf(i,e){return i.position.applyQuaternion(e),i.rotation.premultiply(e),i}const lp=Gn(0,-Math.PI/2,0),rf=i=>Wf(Vf(i,!0),lp);function Qa(i,e){i.wrist.position.copy(e.position),i.wrist.quaternion.copy(e.rotation),i.articulate(e.digits,e.cup)}const of=.116,eh=.122,th=.166,UM=.286,kM=(i,e)=>G(i,.009,e?Ps:of),cp=i=>.09*G(-i,.14,.26);function BM(i,e){const t=Vf(ep,!0);if(i<of){const n=nt((i+.032)/.125),s=(1-n)**3*(1+3*n+6*n**2),r=1-G(i,-.016,.101),o=1-G(i,.06,of),a=1-G(i,.026,.093);t.position.x-=.162*s+.018*r+.047*a,t.position.y-=(.639+cp(e))*s+.019*o*(1+o),t.position.z+=.184*r+(.052-.235*e)*s+.019*a,t.rotation.premultiply(Gn(-.24*s+.066*a,-.237*a,-.13*s+.042*a));const c=G(i,.046,.086),l=G(i,.051,.092),f=t.digits.map((d,u)=>ye(dM[u],d,u>=27?l:c));for(let d=0;d<2;d++)f[9+9*d]+=(.074*o-.265*s)*c,f[12+9*d]+=((.471+.066*d)*o-.48*s)*c;t.digits=f}return Wf(t,lp)}function HM(i,e,t){const n=1-G(e,-.014,Ps);i.position.x-=.203*(1-(1-n)**2*(1-.46*n)),i.position.y-=(.551+cp(t)-.088*G(t,0,.46))*n,i.position.z-=.17*n,i.rotation.premultiply(new Tt().setFromEuler(new Rn(-.18*n,.124*n,-.372*n,"YZX")));const s=G(n,.04,.52);return i.digits=i.digits.map((r,o)=>ye(r,ur[o],s)),i}function GM(i,e,t,n){if(n===1)return rf(tp);if(!e&&i<=th)return BM(i,t);const s=e?G(i,.104,.208):G(i,th,UM),r=e?s+(.25+.5*s)*s*(1-s):s,o=PM(rf(ep),r,e,n);return t>.22&&(o.position.y-=.034*(1-n)*(e?r:G(i,.213,.293))),e&&i<Ps?HM(o,i,t):(o.cup=G(r,.075,1)*(1-n),o)}const nh=i=>1-G(i,.868,.983);function fp(i,e,t=0,n=.068){const s=ap(hM,e?MM:pM,i);e||(s.position.y-=n*i,i=0);const r=Math.sin(i*Math.PI),o=G(t,0,.08);return s.digits[0]-=.108*o+.15*r,s.digits[2]+=.063*o+.026*r,s.position.z+=.0315-.0076*r,s.position.x+=.071*r,s.position.y-=.057*r,s}const af=i=>i?.31:.303;function up(i,e,t,n=!1,s){const r=s??1-G(i,af(t),.561),o=G(i,n?.851:Rr,.992),a=fp(o,n,r);if(a.position.add(e.back.position),s===void 0&&!t){const c=G(r,.077,.58);a.position.x+=.101*G(r,0,.444)+.038*r+.041*c,a.position.y-=(.36+.197*r)*r-.106*c}else a.position.x+=.128*G(r,0,.47)+.049*r,a.position.y-=(.366+.148*r)*r;if(a.position.z+=.129*G(r,.27,1)-.016*G(r,0,.21),a.rotation.premultiply(Gn(-.36*r,-.37*r,.41*r)),s===void 0&&r>.068){const c=G(r,.068,t?.48:.46),l=G(r,.072,t?.39:.38);for(let f=0;f<a.digits.length;f++){const d=f<18?c:l;a.digits[f]=ye(a.digits[f],bM[f],d)}a.digits[2]+=.067*c,a.digits[0]-=.044*c,t?(a.position.x-=.025*c,a.position.y+=.023*c,a.rotation.premultiply(Gn(0,0,.14*c)),a.rotation.multiply(Gn(.04*c,.558*c,.11*c))):a.rotation.multiply(Gn(-.113*c,.842*c,-.073*c))}return a}function ih(i,e,t){const n=Vf(fp(e,t,0,.042),!0);return Wf(n,Gn(0,2*ai,0)),n.position.add(i.openFront),n}function dp(i,e,t,n,s,r=!1,o=1){if(!t)return GM(i,n,s,o);if(t===1){const l=r?G(i,Rr,.992):G(i,.91,.998);return ih(e,l,r)}const a=rf(tp),c=ap(a,ih(e,0,r),t);return TM(c,t)}function mi(i,e=0,t=!1){const n=G(e,t?.13:.177,t?.338:.381),s=ye(.565,.791,n),r=ff(i.row),o=G(r,1.73,2)*(1-n),a=nt(r+ye(.136,.083,n),.56,1.748)+.02*o,c=t?.098*G(e,.075,.204)*(1-G(e,.244,.399)):.132*G(e,.101,.264)*(1-G(e,.295,Nn)),l=ye(.196,.034,n)+c,f=nl(i.wall,il(i.column)+l,a,Ht-s),d=Math.atan2(l-ye(.022,.008,n),s)-i.wall*On,u=Math.atan2(r-a+ye(.058,.047,n)+.047*o,Math.hypot(s,l));return{...f,yaw:d,pitch:u}}function VM(i,e,t){if(t)return new Oe().copy(i.matrixWorldInverse).multiply(t).multiply(new Oe().makeTranslation(0,0,Xi/2)).multiply(new Oe().makeRotationY(Math.PI/2));const n=ph(e),s=new Oe().makeRotationY(Math.PI/2-e.wall*On);return s.setPosition(n.x,n.y,n.z),s.premultiply(i.matrixWorldInverse)}function WM(i,e=0,t=0){const n=nt(.316*i.aspect/.95,.218,.316),s=Bt*us/(2*n*Math.tan(i.fov*Math.PI/360)),r=.126*Math.sin(e*.93)+.028*Math.sin(e*1.51),o=.0158*Math.sin(e*1.49)+.0027*Math.sin(e*2.63),a=Gn(-.013+Math.sin(e*.94)*.023,r,.008*Math.sin(e*1.35)),c=new Oe().makeRotationFromQuaternion(a);return c.setPosition(0,o+.016*t,.051*t-s),c.multiply(new Oe().makeTranslation(-.12,0,-.012))}const sh=.047,Xf=i=>sh*G(i,.458,.537)+(1-sh)*G(i,.508,Rr),hp=(i,e)=>e.single?i+1.25*(i*(1-i))**2:i,pp=i=>.16*G(i,.23,.622)+.84*G(i,.438,.879);function XM(i,e){const{camera:t,stage:n,source:s,layout:r,width:o,height:a,hands:c,book:l}=i,{group:f}=l;c.left.wrist.visible=c.right.wrist.visible=!1;const d=G(e,po,.796),u=G(e,r.single?.708:.635,1),h=G(e,.14,.728),p=pp(e),v=new O(.12,0,.012).applyMatrix4(s),m=Bt*us,g=-m/(2*v.z*Math.tan(t.fov*Math.PI/360)),y=go*r.unit,S=360/Math.PI*Math.atan(a/(2*y));n.fov=ye(t.fov,S,h),n.aspect=t.aspect,n.updateProjectionMatrix();const b=ye(ye(g,Math.min(.691,.659*t.aspect),d),r.leafHeight/a,u),w=m/(2*b*Math.tan(n.fov*Math.PI/360)),T=Math.sin(Math.PI*G(e,po,.936)),x=G(e,po,.873),M=Gn(-.126*T,.174*T-ai*p,.049*T);f.quaternion.setFromRotationMatrix(s).slerp(M,x);const z=new O(.12*(1-G(p,.224,1)),0,.012*(1-p)).applyQuaternion(f.quaternion),E=u*m/(a*b);return f.position.set(ye(v.x,0,d)+(r.centre-o/2)*E,ye(v.y,0,d)+.014*T+(a/2-r.y)*E,-w).sub(z),f.visible=!0,l.paint.uniforms.inRoom.value.copy(t.matrixWorld),l.illuminate(1),l.open(p),p>0&&l.register(r,o,a),f.updateWorldMatrix(!0,!0),h}function qM(i,e){const{camera:t,stage:n,layout:s,width:r,height:o,source:a,book:c,hands:l,catalogue:f,carry:d}=i,{group:u}=c,h=nt(e);if(f)return XM(i,hp(h,s));const p=!!i.returning,v=G(h,p?.2:.284,p?.324:.372),m=G(h,p?.283:.332,d?Nn:.501),g=G(h,p?.283:.332,d?Nn:.458),y=Xf(h),S=G(h,.7,1),b=G(h,.271,.709)*(1-((d==null?void 0:d.lowered)??0)),w=s.single,T=go*s.unit,x=360/Math.PI*Math.atan(o/(2*T)),M=ye(t.fov,x,b);n.fov=M,n.aspect=t.aspect,n.updateProjectionMatrix();const z=new O().setFromMatrixPosition(a),E=new Tt().setFromRotationMatrix(a).normalize(),P=new O((s.centre-r/2)/s.unit,(o/2-s.y)/s.unit,-go),U=Gn(0,-ai,0),C=Math.sin(Math.PI*y),R=Gn(-.19+y*.145,.174*(1-y)-ai*y,.056*(1-y)),D=w?ye(.197,.26,y):.18,H=Fi(Bt*.5/.74,D/n.aspect,.03),V=Fi(.46,H/Math.tan(M*Math.PI/360),.26),Y=.046+.2*V*Math.tan(M*Math.PI/360)*G(n.aspect,1.05,.62),N=new O(-.117*(1-y),-Y-.011*C,-V-.157*C),q=p?0:.103*G(h,eh,.18)*(1-G(h,.255,.343)),J=p?.108*G(h,Ps,.116)+.184*v:.04*G(h,.152,.198)+.252*G(h,.249,.372),he=new O(-J-Bt/2*Math.sin(q),.009*v+Bt/2*(Math.cos(q)-1),0).applyQuaternion(E);if(q&&E.multiply(Gn(0,0,q)),p){const te=Math.sin(Math.PI*G(h,.277,.434));he.y+=.012*te,he.x-=.019*te}z.add(he);const me=S*N.z/ye(P.z,N.z,S);z.lerp(N,m).lerp(P,me),d||(z.x-=.04*m*(1-m)),E.slerp(R,g).slerp(U,S),u.position.copy(z),u.quaternion.copy(E),d&&Q0(u,n,d,t.rotation.x),u.visible=!0,c.paint.uniforms.inRoom.value.copy(t.matrixWorld);const W=G(h,p?.072:eh,.474)*(1-.28*((d==null?void 0:d.lowered)??0));c.illuminate(W);const j=d!=null&&d.cast?uM(d.cast):void 0;j!=null&&j.seconds||c.open(y),y>0&&c.register(s,r,o),u.add(l.left.wrist,l.right.wrist),l.left.wrist.visible=h>.002,l.right.wrist.visible=h>(d?Nn:af(p));const k=dp(h,c,y,p,t.rotation.x,!1,g);if(j!=null&&j.slide){const te=G(j.seconds,.097,.411);k.digits=k.digits.map((Ce,Se)=>{const Le=Se<9?j.thumb:Se<18?j.index:j.open;return ye(ye(Ce,yM[Se],Le),ur[Se],te)}),k.position.x-=.107*j.slide+.176*j.drawBack,k.position.y-=.476*j.drawBack,k.position.z+=.045*j.drawBack;const xe=G(j.seconds,.051,.337);k.rotation.premultiply(Gn(-.163*j.drawBack,.325*xe-.149*j.open,-.086*j.open)),l.left.wrist.visible=j.drawBack<1}const ne=up(h,c,p,!1,d?1-G(h,Nn,.584):void 0);if(!d&&m<1&&l.right.wrist.visible){const te=E.clone().invert();ne.position.applyQuaternion(R).add(N);const xe=G(n.aspect,.91,.59)*G(h,.45,af(p));ne.position.z+=.074*xe,ne.position.sub(z).applyQuaternion(te),ne.rotation.premultiply(te.multiply(R))}const Q=G(h,.838,Rr);$d(k,Q),$d(ne,Q),Qa(l.left,k),Qa(l.right,ne),u.updateWorldMatrix(!0,!0);let ve=0;if(j!=null&&j.seconds){u.parent.attach(l.left.wrist),u.parent.attach(l.right.wrist),ve=$0(u,j.seconds,t.rotation.x);const te=new O(1,0,0).applyQuaternion(u.quaternion).applyQuaternion(t.quaternion),xe=G(j.seconds,.15,.486)*G(j.seconds,1.25,.862);c.open(.214*xe*G(-te.y,.04,.951),!0),u.updateWorldMatrix(!0,!0)}const Ue=G(h,.446,.631);if(l.left.wrist.visible){const te=ye(p?.94:.9,1.08,G(h,.14,.308)),xe=G(t.rotation.x,.2,.46)*G(h,.013,.085)*(1-G(h,.172,.293)),Ce=G(h,p?.112:.17,p?.208:.264)*(1-g);l.left.reach(n,te,Ue,xe,Ce)}return l.right.wrist.visible&&l.right.reach(n,1,Ue),l.contact(c,h<.36?a:void 0),j!=null&&j.seconds&&c.illuminate(ye(W,.081,ve)),b}function ZM(i,e){const{stage:t,book:n,layout:s,width:r,height:o}=i,a=i.catalogue?pp(hp(e,s)):Xf(e),c=(1-a)*(Math.PI/2-ai),l=n.group.matrixWorld.clone().multiply(new Oe().makeRotationY(ai+c)),f=o*.5/Math.tan(t.fov*Math.PI/360),d=l.elements,u=r*.5-s.centre,h=o*.5-s.y,p=-d[14]-.097*Math.sin(c),v=Math.cos(c)/s.unit,m=-1/s.unit,g=[v*(f*d[0]-u*d[2]),v*(-f*d[1]-h*d[2]),0,-v*d[2],m*(f*d[4]-u*d[6]),m*(-f*d[5]-h*d[6]),0,-m*d[6],0,0,p,0,f*d[12]+u*p,-f*d[13]+h*p,0,p],y=a===1;y&&(g[3]=g[7]=0);const S=new Oe().fromArray(g).multiplyScalar(1/p),b=S.elements,w=y?[b[0],b[1],b[4],b[5],b[12],b[13]]:b;return{projection:S,transform:(y?"matrix(":"matrix3d(")+w.join(",")+")"}}const Mi=3.86,nc=3.3,Ro=1.3,cr=1.86,fr=2.1,Sa=1.2,xi=2.86,ic=2.42,YM=3.12,jM=i=>{const e=nt(i);return e<.2?e*e/.4:e-.1+.1*G(e,.2,1)},Kr=(i,e,t)=>{const n=Math.pow(nt((i-e)/(t-e)),.78);return n*n*n*(n*(6*n-15)+10)},rh=1e-6,JM=new O(.054,-.014,-.123),yr=(i,e=0,t=0)=>new Tt().setFromEuler(new Rn(i,e,t,"YXZ")),$a=(i,e)=>new Oe().compose(i,e,new O(1,1,1)),Qr=Math.atan2(_s.high-_s.low,_s.foot-_s.head),mp=.29,oh=-.7,ah=-1.2,lh=.108,ch=.6,sc={x:.075,y:-.085},fh=.12,qf=.054,Po=$a(new O(0,Co+_s.low+.002,_s.foot-.008).add(new O(0,Math.cos(Qr),Math.sin(Qr)).multiplyScalar(qf)).add(new O(0,Math.sin(Qr),-Math.cos(Qr)).multiplyScalar(Bt/2)),yr(Qr-Math.PI/2)),gp=i=>$a(new O(0,Co+hr+Math.cos(i)*Bt/2+Math.sin(i)*qf,-.505-Math.sin(i)*Bt/2),yr(-i).multiply(yr(0,-ai))),Zf=gp(mp),KM=new Oe().makeTranslation(mo.x,Co+hr+.083,mo.z),QM=i=>new Oe().makeRotationY(Math.PI/2).setPosition(Dn,0,i*lt/2+Cn),el=i=>1-G(i,.5,.85),Pr=(i,e=-1,t=1)=>[e,t].flatMap(n=>[-.236,.236].flatMap(s=>[-qf,.02].map(r=>new O(s,n*Bt/2,r).applyMatrix4(i))));function rc(i,e,t,n,s,r=.5){const o=Math.tan(hh(e)*Math.PI/360),a=.045,c=Math.atan(o*(1-2*Math.max(t,a))),l=Math.atan(o*(1-2*a));let f=s,d=1.7;const u=h=>{const p=i.map(b=>Math.atan2(b.y-n,h-b.z)),v=Math.max(...p),m=Math.min(...p),g=c+l-(v-m),y=v-c+g*r,S=i.every(b=>{const w=(h-b.z)*Math.cos(y)+(b.y-n)*Math.sin(y);return w>.05&&Math.abs(b.x)<o*e*w*(1-2*a)});return{fits:g>=0&&S,look:{y:n,z:h,pitch:y}}};if(u(f).fits)return u(f).look;for(let h=0;h<18;h++){const p=(f+d)/2;u(p).fits?d=p:f=p}return u(d).look}const $M=[...Pr(Zf),...Pr(Po)],eS=[...Pr(Po),...Pr(Zf,-1,-.35)],tS=[...Pr(Zf),...Pr(Po,.62,1)];let or;function nS(i,e){const t=nt(104/e,.06,.34);return((or==null?void 0:or.aspect)!==i||or.head!==t)&&(or={aspect:i,head:t,rest:rc($M,i,t,Ut+.02,.12),write:rc(eS,i,0,Ut-.035,.03),place:rc(tS,i,0,Ut-.06,0,ye(.9,.55,el(i)))}),or}function iS(i,e,t,n=0,s=800){const{rest:r,write:o,place:a}=nS(e,s),c={y:i.y,z:i.x-Dn,pitch:i.pitch},l=(v,m,g)=>({y:ye(v.y,m.y,g),z:ye(v.z,m.z,g),pitch:ye(v.pitch,m.pitch,g)}),f=G(t,ye(.62,1.05,el(e)),cr+.04),d=G(t,xi-.42,Mi+.02),u=G(n,.94,Ro),h=l(l(c,a,f),l(o,r,u),d);h.pitch+=.05*G(t,.2,.7)*(1-G(t,.9,1.5));const p=G(t,fr-.1,xi-.2)*(1-G(t,xi-.1,Mi-.1));return{...i,x:Dn+h.z,y:h.y,pitch:h.pitch,yaw:i.yaw-ye(.07,.1,el(e))*p}}function sS(i,e,t,n,s){const{actors:r,camera:o,stage:a,scene:c,materials:l}=i,f=QM(s),d=tf(l,!1),u=pb();r.add(u.mesh);const h=[n.page,n.copy].map(O0),{left:p,right:v}=t,m=new Tt,g=new O,y=new Rn(0,0,0,"YXZ"),S=new O,b=e.paint.uniforms,w=d.paint.uniforms,T=n.strokes??Ip,{rows:x,heading:M}=Op(T);w.strokes.value.forEach((te,xe)=>te.fromArray(x[xe])),w.heading.value.fromArray(M);const z=new Qt;z.matrixAutoUpdate=!1;const E=new e0({side:dn,colorWrite:!1}),P=w.fingers.value,U=new Oe,C=new Oe,R=new Oe,D=new Oe;function H(){e.paint.uniforms.impression.value=null,u.mesh.visible=!1,l.uniforms.quillTaken.value=!1,c.add(d.group),d.illuminate(.52),w.amber.value.set(0,0,0),f.clone().multiply(Po).decompose(d.group.position,d.group.quaternion,d.group.scale),w.inRoom.value.identity(),w.written.value=rh}w.edition.value.copy(b.edition.value),w.impression.value=h[1],d.open(j0),H(),i.ready(d.group,u.mesh),d.group.updateMatrixWorld(!0);const V=d.group.matrixWorld.clone().invert(),Y=Array.from({length:23},(te,xe)=>d.edge(xe/22,.5,0).applyMatrix4(V));function N(te){const xe=Math.abs(te);let Ce=1;for(;Ce<Y.length-1&&Math.abs(Y[Ce].x)<xe;)Ce++;const Se=Y[Ce-1],Le=Y[Ce];return ye(Se.z,Le.z,nt((xe-Math.abs(Se.x))/(Math.abs(Le.x)-Math.abs(Se.x))))}function q(te){const{renderer:xe}=i;z.projectionMatrix.copy(te.projectionMatrix),z.matrix.multiplyMatrices(o.matrixWorldInverse,te.matrixWorld),z.updateMatrixWorld(!0);const Ce=xe.autoClear,Se=r.overrideMaterial;try{r.overrideMaterial=E,xe.autoClear=!1,xe.render(r,z)}finally{r.overrideMaterial=Se,xe.autoClear=Ce}}function J(te,xe){return{position:xe.position.clone().applyMatrix4(te),rotation:new Tt().setFromRotationMatrix(te).multiply(xe.rotation),digits:xe.digits,cup:xe.cup}}const he=(te,xe,Ce)=>({position:te.position.clone().lerp(xe.position,Ce),rotation:te.rotation.clone().slerp(xe.rotation,Ce),digits:te.digits.map((Se,Le)=>ye(Se,xe.digits[Le],Ce)),cup:ye(te.cup??0,xe.cup??0,Ce)});function me(te,xe,Ce,Se=0){const Le=te.clone().multiply(new Oe().makeTranslation(...hb(xe))).multiply(Qd(Ce,Se)),Ve={position:new O,rotation:new Tt,digits:mM};return Le.decompose(Ve.position,Ve.rotation,S),Ve}const W=te=>.444*(te-.5),j=te=>.336*(te-.5);function k(te,xe){const Ce=yr(.04,.62,.48),Se=$a(new O,Ce).multiply(Qd(ah).invert()),Le=new O(...db()).applyMatrix4(Se),Ve=((xe.y-te.y)*-.075+(xe.x-te.x)*sc.y)/(sc.x**2+sc.y**2),Ye=yr(0,0,fh*Math.tanh(.4*Ve/fh)),He=new O().setFromMatrixPosition(Se).sub(Le).applyQuaternion(Ye).add(xe);return $a(He,Ye.multiply(new Tt().setFromRotationMatrix(Se)))}const ne={x:.15,y:-.15};function Q(te,xe,Ce){const Se=nt(te),Le=G(te,1.01,Ro-.02),Ve=tu(T,Se),Ye={x:0,y:0},He=9;for(let Ne=0;Ne<He;Ne++){const B=tu(T,Se+.16*(Ne/(He-1)-.5));Ye.x+=B.x/He,Ye.y+=B.y/He}const st=ye(ne.x,.128,xe),Ze=ye(ne.y,-.142,xe),rt=(Ne,B)=>{const it=new O(ye(W(Ne.x),st,Le),ye(j(Ne.y),Ze,Le),0);return it.z=N(it.x)+B,it},Pe=.011*Math.max(1-G(te,0,.02),Le)+.0065*Ve.up*(1-Le)+.0016*Ce*Le;return k(rt(Ye,0),rt(Ve,Pe))}function ve(te,xe,Ce,Se=xe){const Le=G(te,0,.6),Ve=el(o.aspect);a.fov=o.fov,a.aspect=o.aspect,a.updateProjectionMatrix(),U.multiplyMatrices(o.matrixWorldInverse,f);const Ye=te<Sa?ye(Nn,Rr,jM((te-.22)/(Sa-.22))):ye(Rr,1,nt((te-Sa)/(cr-Sa))),He=Xf(Ye),st=G(te,xi,Mi)*Math.sin(Ce*1.76),Ze=e.group;b.impression.value=h[0],b.written.value=Ro,b.inRoom.value.copy(o.matrixWorld),e.open(He),e.illuminate(ye(.72,1,Le)),Ze.visible=!0,Q0(Ze,a,{lowered:1});const rt=Math.sin(He*Math.PI),Pe=Math.tan(a.fov*Math.PI/360),Ne=Fi(Bt*.5/.74,ye(.18,ye(.197,.26,He),Ve)/a.aspect,.03),B=Fi(.46,Ne/Pe,.26),it=.046+.2*B*Pe*G(a.aspect,1.05,.62);g.set(-.117*(1-He),-it-.011*rt,-B-.13*rt),y.set(-.19+.145*He,ye(.174,-ai,He),.056*(1-He)),Ze.position.lerp(g,Le),Ze.quaternion.slerp(m.setFromEuler(y),Le);const Ke=nt((te-cr)/(fr-.06-cr));C.multiplyMatrices(U,gp(ye(-.02,mp,Ke*Ke*(1.6-.6*Ke)))),g.setFromMatrixPosition(C);const Xe=G(te,1.02,cr+.02),de=G(te,.92,1.6),ft=G(te,1.56,cr),Ge=ye(.06-.035*G(a.aspect,1.7,2.1),.135,Ve)*(de-ft);Ze.position.set(ye(Ze.position.x,g.x,Xe),ye(Ze.position.y,g.y,ye(de,Xe,.4))+Ge,ye(Ze.position.z,g.z,Xe)),Ze.quaternion.slerp(m.setFromRotationMatrix(C),Xe),Ze.updateMatrixWorld(!0),R.multiplyMatrices(U,Po),r.add(d.group),d.illuminate(1),w.amber.value.copy(JM).multiplyScalar(1-G(te,0,.9)),R.decompose(d.group.position,d.group.quaternion,d.group.scale),d.group.updateMatrixWorld(!0),w.inRoom.value.copy(o.matrixWorld),w.written.value=Math.max(rh,Se),r.add(p.wrist),p.wrist.visible=!0;const qe=Kr(te,ic-.12,ic+.3),L=Kr(te,ic,YM),_=J(Ze.matrixWorld,dp(Ye,e,He,!1,0));qe&&(_.position.add(new O(-.05,-.05,.05).multiplyScalar(qe)),_.digits=_.digits.map((oe,be)=>ye(oe,ur[be],.55*qe)));const K=J(R,{position:new O(-.232,-.232,N(.232)+tc.height+.0012*st),rotation:yr(tc.pitch,.067,-.4),digits:tc.digits}),pe=he(_,K,L);pe.digits=pe.digits.map((oe,be)=>ye(oe,ur[be],.35*Math.sin(Math.PI*L))),pe.position.z+=.03*Math.sin(Math.PI*L),Qa(p,pe),r.add(v.wrist),v.wrist.visible=te>0;let le=J(Ze.matrixWorld,up(Ye,e,!1,!1));le.position.add(new O(.06,-.24,.02).multiplyScalar(1-G(te,0,.36)));const Te=te>=xi,Re=Kr(te,fr,fr+.34);Re&&(le.position.add(new O(.055,-.015,.05).multiplyScalar(Re)),le.digits=le.digits.map((oe,be)=>ye(oe,ur[be],.7*Re))),D.multiplyMatrices(U,KM);let ce=-1;if(Te){const oe=R.clone().multiply(Q(xe,Ve,st)),be=Kr(te,xi+.03,Mi+.04),F=new O,fe=new O,ae=new Tt,Me=new Tt;D.decompose(F,ae,S),oe.decompose(fe,Me,S);const we=G(be,.1,1);F.lerp(fe,we);const Ae=.07*Math.sin(Math.PI*Math.pow(be,.56));we<.02&&(ce=.012-Ae),F.y+=Ae,D.compose(F,ae.slerp(Me,we),new O(1,1,1));const We=G(be,.1,.8);le=me(D,ye(lh,.036,We),ye(oh,ah,We),ch*(1-We))}else{const oe=Kr(te,fr+.02,xi),be=me(D,lh,oh,ch),F={...be,digits:be.digits.map((fe,ae)=>ye(fe,ur[ae],.6*(1-G(te,xi-.24,xi-.01))))};le=he(le,F,oe),le.position.z+=.035*Math.sin(Math.PI*oe)}Qa(v,le),u.mesh.visible=Te,l.uniforms.quillTaken.value=Te,u.place(D,ce),p.reach(a,1.08*nh(Ye)*(1-L)),v.reach(a,nh(Ye)*(1-G(te,fr,xi))),p.wrist.updateMatrixWorld(!0),v.wrist.updateMatrixWorld(!0),t.contact(L>.5?d:e,void 0,L>.5?d:e),(L>.5?b:w).fingers.value=P}function Ue(te=n.copy){h[1].image!==te&&(h[1].image=te,h[1].needsUpdate=!0)}return{show:ve,cast:q,book:n.book,copy:d,pen:u.mesh,reprint:Ue,leave:H,dispose(){l.uniforms.quillTaken.value=!1,b.impression.value=null,b.written.value=0,E.dispose(),u.dispose();for(const te of h)te.dispose();d.dispose()}}}const wa=.5,lf=1.9,cf=lf+.45,vp=.062,Ts=cf+vp*21+.545;function rS(i){const e=[];for(let n=0;n<11;n++)for(let s=0;s<15;s++){const r=(n-5)*.016,o=(s-7)*.0198*us;Math.hypot(r,o)<.074||Math.abs(r)>.053&&Math.abs(o)>.113||e.push({x:r+.127,y:o,tx:r+.127,ty:o,letter:0,order:-1})}let t=0;for(const{font:n,text:s,max:r,y:o}of F0){i.font=n;const a=i.measureText(s).width,c=.229/1024*Math.min(1,r/a);for(let l=0;l<s.length;l++){if(s[l]===" ")continue;const d=.1265+(i.measureText(s.slice(0,l)).width+.5*i.measureText(s[l]).width-a/2)*c,u=(o<0?30-o:22-o)*Bt*us/1536,h=v=>v.order<0?Math.hypot(v.x-d,v.y-u):1/0,p=e.reduce((v,m)=>h(v)<h(m)?v:m);Object.assign(p,{order:t++,tx:d,ty:u,letter:ao.indexOf(s[l].toLowerCase())})}}return e}function oS(i,e){const t=new Hn,n=Or(640,640);n.textAlign="center",n.textBaseline="alphabetic",n.font='italic 500 100px "Crimson Pro", Georgia, serif',n.fillStyle="#fff";for(let D=0;D<ao.length;D++)n.fillText(ao[D],64+D%5*128,89+Math.floor(D/5)*128);const s=Us(n),r=rS(n),o=fs(2525),a=new ln,c=[],l=[],f=[],d=[],u=[];for(let D=0;D<340;D++){const H=Math.floor(o()*ao.length),V=o(),Y=o()*Ct,N=o(),q=o(),J=r[D];for(const[me,W]of[[0,0],[1,0],[1,1],[0,1]])c.push(me-.5,W-.5,H),l.push(V,Y,N,q),J?d.push(J.x,J.y,J.tx,J.ty):d.push(.124,0,.124,0),u.push((J==null?void 0:J.order)??-2,(J==null?void 0:J.letter)??0);const he=D*4;f.push(he,he+1,he+2,he,he+2,he+3)}a.setAttribute("position",new _t(new Float32Array(c),3)),a.setAttribute("seed",new _t(new Float32Array(l),4)),a.setAttribute("target",new _t(new Float32Array(d),4)),a.setAttribute("mark",new _t(new Float32Array(u),2)),a.setIndex(f);const h={value:0},p={value:0},v={value:0},m={value:new Oe},g=new zt({transparent:!0,depthWrite:!1,uniforms:{letters:{value:s},time:h,cover:m},vertexShader:`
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
        float strike=time-${cf}-mark.x*${vp};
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
      }`}),y=new Pt(a,g);y.frustumCulled=!1;const S=new zt({transparent:!0,depthWrite:!1,blending:Sr,uniforms:{light:p,burst:v,cover:m},vertexShader:`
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
      }`}),b=new zt({transparent:!0,depthWrite:!1,blending:Sr,uniforms:{burst:v},vertexShader:`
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
      }`}),w=new Ei,T=new Pt(w,b);for(const D of[new Pt(w,S),T])D.frustumCulled=!1,D.renderOrder=1,t.add(D);y.renderOrder=2,t.add(y);const x=new O,M=new O,z=new O;let E=0,P=1,U=1;function C(D,H,V){const Y=Math.abs(D),N=tt+.69,q=Y>=Ia?0:Y<=N?1:U;return q!==U&&(H*=(Y-(q?N:Ia))/(Y-E),U=q),E=Y,P=V?q:nt(P+(q?H/.9:-H/.55)),P!==q}function R(D,H,V=0,Y=0){const N=br(P),q=(1-G(Y,po,.526))*G(N,.04,.78);t.visible=q>.001;const J=Math.min(Ts,H),he=Math.max(0,J-wa),me=nt(he/(lf-wa)),W=1-(1-me)**3,j=Math.sin(Math.PI*Math.min(1,me*1.15))*.047*(1-me),k=Math.exp(-he/.26)*nt(he/.04),ne=Math.exp(-he/1.1),{group:Q}=i,ve=Math.max(0,H-lf),Ue=WM(D,ve,V);if(m.value.multiplyMatrices(D.matrixWorld,Ue),!Y){if(m.value.decompose(Q.position,Q.quaternion,Q.scale),me<1||N<1){M.set(.12,0,.012).applyMatrix4(m.value);const xe=me<1?W**1.6:N;M.x*=xe,M.z*=xe,M.y=me<1?-1.4+(M.y+1.4)*W+j:M.y-(M.y+1.55)*(1-N)**1.73,Q.rotateY(me<1?2.6*(1-me)**2.65:.89*(1-N)),z.set(.12,0,.012).applyQuaternion(Q.quaternion),Q.position.copy(M).sub(z)}Q.updateMatrixWorld(!0),m.value.copy(Q.matrixWorld)}h.value=J;const te=G(J,0,wa);return v.value=(.64*te*ne+1.14*k)*(1-G(J,1.14,2.56))*q,T.visible=v.value>0,p.value=(.278+.26*ne+k+.074*Math.sin(ve*2.08)+.14*V)*q,Q.visible=J>=wa&&N>0,y.visible=J<Ts,i.paint.uniforms.printed.value=nt((H-cf-.348)/1.284,-1,1),x.set(.124,0,.03).applyMatrix4(m.value),e.uniforms.litBook.value.copy(x),e.uniforms.candle.value=(.56+.98*te*ne+3.1*k+.14*Math.sin(ve*2.08)+.16*V)*q,Ue}return{group:t,follow:C,show:R,dispose(){t.removeFromParent(),s.dispose(),a.dispose(),g.dispose(),w.dispose(),S.dispose(),b.dispose()}}}function aS(i,e){let t=1/0,n;const s=(c,l)=>{c>0&&c<t&&(t=c,n=l)},r=c=>i.x+c*e.x,o=c=>i.y+c*e.y,a=c=>i.z+c*e.z;for(const c of ro){const l=Math.sin(c*On),f=Math.cos(c*On),d=e.x*l-e.z*f;if(d<=0)continue;const u=(Ht-i.x*l+i.z*f)/d,h=r(u)*f+a(u)*l;if(Math.abs(h)>1.48||o(u)<0||o(u)>vt)continue;const p=Math.floor((o(u)-Oa)/za),v=Math.floor(h/Lo+ss/2);p>=0&&p<dr&&v>=0&&v<ss&&o(u)-Oa-p*za<=Bt+.015?s(u,{kind:"book",slot:{wall:c,row:p,column:v},distance:u}):s(u,{kind:"case",wall:c,along:h})}if(e.y>.001&&Math.abs(i.z)<2.64){const c=(vt-i.y)/e.y;Rs(r(c),a(c))<tt&&s(c,{kind:"well",above:!0})}else if(e.y<-.001){const c=-i.y/e.y,l={x:r(c),z:a(c)};Rs(l.x,l.z)<tt+.1?s(c,{kind:"well"}):Na(l,.203)&&s(c,{kind:"floor",point:{...i,...l}});const f=(Math.min(.79,i.y)-i.y)/e.y;Rs(r(f),a(f))<=tt+.085&&s(f,{kind:"well"})}for(const c of[-1,1]){const l=c*lt/2,f=(c*2.64-i.z)/e.z;if(Math.abs(i.z)<2.64&&(f<0||Math.abs(r(f))>.98||o(f)>2.22))continue;const d=i.x-jn,u=i.z-l,h=d*e.x+u*e.z,p=e.x**2+e.z**2,v=h*h-p*(d*d+u*u-In**2);v>=0&&s((-h-Math.sqrt(v))/p,{kind:"stair",side:c});const m=(Bi-i.x)/e.x;Math.abs(a(m)-l)<_i/2+.069&&Math.abs(o(m)-Mr)<wi/2+.074&&i.x>Bi&&s(m,{kind:"mirror",side:c});for(const y of[-1,1]){const S=(y*.99-i.x)/e.x;Math.abs(a(S)-l-Cn)<.45&&o(S)>0&&o(S)<2.16&&s(S,y<0?{kind:"copy",side:c}:void 0)}Math.abs(i.z)<2.64&&f>0&&Math.abs(r(f))<.96&&o(f)>0&&!Number.isFinite(t)&&s(f,{kind:"passage",side:c});const g=(l+c*2.26-i.z)/e.z;Math.abs(r(g))<.96&&o(g)>0&&o(g)<vt&&s(g,{kind:"passage",side:c})}return n}function lS(i,e,t,n,s,r){const o=Math.max(.001,r*Math.PI/180/s);return{...i,yaw:i.yaw+e*Math.max(o,1.25/n),pitch:nt(i.pitch+t*o,-1.47,1.45)}}const oc=.82,Ta=i=>i.slice(0,pr).map((e,t)=>Ep(t)),cS=new gn(new O(-.012,-Bt*us/2,-.042),new O(.244,Bt*us/2,.042));let xp=!1;const uh=i=>xp&&i.kind==="book"&&!!i.id;async function mS(i,e,t){const[n,s]=await Promise.allSettled([kb(i,t),Kb(t)]);if(n.status==="rejected")throw n.reason;const r=n.value;if(s.status==="rejected")throw r.dispose(),s.reason;const o=Qb(s.value,r.materials);if(t.aborted){o.dispose(),r.dispose();return}const{camera:a,stage:c,scene:l,actors:f,volumes:d}=r;r.renderer.debug.onShaderError=(I,Z,se,$)=>{throw console.error("Library shader",I.getProgramInfoLog(Z),I.getShaderInfoLog(se),I.getShaderInfoLog($)),new Error("Unable to draw the gallery.")};const u=new Kn(new O,.278),h=new hs,p=tf(r.materials,!0),v=tf(r.materials,!1),m=oS(p,r.materials),g=Zy(r.renderer,l,i,r.materials);let y=!1,S,b=0,w=0;const T=a.clone();l.add(m.group,p.group);const x=lM(i),M=aM(i);f.add(v.group,x.mesh);function z(){M.release(),g.dispose(),x.dispose(),m.dispose(),o.dispose(),p.dispose(),v.dispose(),r.dispose()}try{if(x.mesh.visible=!0,await Promise.all([r.prepare(o.left.wrist,p.group),g.resident()]),x.mesh.visible=!1,t.aborted){z();return}}catch(I){throw z(),I}const E=matchMedia("(prefers-reduced-motion: reduce)"),P=new No,U=new Oe,C=new O,R=new Set,D=new Set,H=[];let V=1,Y=1,N=qt,q=qt;const J=i.parentElement;let he;function me(I){he=I,!Se&&te&&(k==null?void 0:k.fraction)===1&&!B&&!Le?oe(!0):F()}let W,j="gallery",k,ne=!0,Q=Ts,ve=0,Ue=!1,te=!0,xe=!0,Ce,Se=!1,Le=0,Ve=0,Ye=-1,He=!1,st,Ze,rt=0,Pe,Ne,B=!1,it,Ke=!1,Xe=!1,de,ft,Ge,qe=0,L=0,_,K,pe=!1;const le=()=>{window.clearTimeout(Ne),Ne=void 0,Ze=void 0,Ue=!1,i.style.cursor="grab",e.hover()};function Te(){V=Math.max(1,i.clientWidth),Y=Math.max(1,i.clientHeight),r.resize(V,Y,devicePixelRatio||1)&&(Ce=void 0,x.invalidate(),T.fov=a.fov,T.aspect=a.aspect,T.updateProjectionMatrix(),Da(T,qt),F())}function Re(I){var ut;if((ut=c.view)!=null&&ut.enabled&&c.clearViewOffset(),I){ce(),r.foreground();return}J.toggleAttribute("data-page-open",(k==null?void 0:k.fraction)===1);const Z=de&&Ge!==void 0?iS(N,a.aspect,Ge,qe,Y):N;Da(a,Z);let se=0;if(v.group.visible=!1,x.mesh.visible=!1,de&&Ge!==void 0)m.show(T,Q),de.show(Ge,qe,Q,L);else if(k&&(k.ref.kind==="book"||k.fraction>po)){const{ref:Qe,fraction:at,returning:Fe}=k,Vt=Qe.kind==="catalogue",Mt=Vt?p:v;Vt?p.group.parent!==f&&f.add(p.group):(p.group.parent!==l&&l.add(p.group),p.open(0),m.show(T,Q));const ui=Qe.kind==="catalogue"?m.show(T,Q,ve,at):VM(a,Qe.slot,d.at(Qe.slot));Vt&&N!==qt&&ui.premultiply(T.matrixWorld).premultiply(a.matrixWorldInverse);const $t={camera:a,stage:c,source:ui,book:Mt,hands:o,layout:zp(V,Y,Vt),width:V,height:Y,catalogue:Vt,returning:Fe,carry:k.carry};se=qM($t,at),Mt.paint.uniforms.tabCount.value=0;const vs=.27,di=Qe.kind==="catalogue"?.154:Qe.id?.009:vs;if(W===Qe&&at>di&&at<1&&!E.matches){const Wn=!Fe&&!Vt&&at<vs;M.take(Mt,Wn)}if(at>(Vt?.403:.57)){const{spread:Wn,inkWeight:Et}=Mt.paint.uniforms,Kt=Wn.value?G(at,.931,.992):G(at,.757,.865);Et.value=Wn.value?1-Kt:0;const Mn=at>.79,Nt=B&&(Kt>0||Mn)?ZM($t,at):void 0;Mn&&x.place(Mt,c,$t.layout,V,Y,at,Vt,Nt==null?void 0:Nt.projection),B&&M.project(Nt==null?void 0:Nt.transform,Kt,Mn)}}else p.group.parent!==l&&l.add(p.group),o.left.wrist.visible=o.right.wrist.visible=!1,p.paint.uniforms.tabCount.value=0,p.open(0),p.illuminate(1),m.show(T,Q,ve),u.center.set(.12,0,.012).applyMatrix4(p.group.matrixWorld);h.setFromProjectionMatrix(U.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse)),ne=p.group.visible&&h.intersectsSphere(u),ce();const $=r.materials.uniforms;$.highlight.value.w=0;const{palmShadow:ue,tipShadow:Ee}=$;if(ue.value.w=0,(k==null?void 0:k.ref.kind)==="book"&&k.fraction<.27&&o.left.wrist.visible){const Qe=v.paint.uniforms.fingers.value,at=Qe[11];ue.value.set(at.x,at.y,at.z,1-G(k.fraction,.15,.27)),Ee.value.lerpVectors(Qe[3],Qe[7],.5)}if($.sparkle.value=Q,st){const Qe=ph(st);$.highlight.value.set(Qe.x,Qe.y,Qe.z,rt)}y=g.reflect(N,a,Q,se>.75,S,de==null?void 0:de.cast);const Ie=N.x===qt.x&&N.y===qt.y&&N.z===qt.z,ge=(ne||y)&&!E.matches&&!He&&((k==null?void 0:k.ref.kind)==="catalogue"||!B&&!k)&&!st&&!(Pe!=null&&Pe.dragged)&&!R.size&&!w&&$.shaftSource.value.w===0,Be=(k==null?void 0:k.ref.kind)==="book"&&k.fraction<.36?k.ref.slot:void 0,et=!B&&!de&&(k==null?void 0:k.fraction)===1?k:void 0;et&&Ce===et?r.foreground():r.paint(se,ge,Be,!Ie),Ce=et}function ce(){const I=he&&(k==null?void 0:k.fraction)===1&&!B?he:void 0,Z=v.paint.uniforms.tabView.value;if(I){const{x:se,y:$,scale:ue}=I;c.setViewOffset(V,Y,-se/ue,-$/ue,V/ue,Y/ue);const Ee=i.width/V;Z.set(se*Ee,(Y*(1-ue)-$)*Ee,ue)}else Z.set(0,0,1);!B&&(k==null?void 0:k.fraction)===1&&Fp(J,I)}function oe(I=!1){try{return Re(I),!0}catch(Z){return console.error(Z),e.lost(),!1}}function be(){if(Se||xe||B||(k==null?void 0:k.fraction)!==1||he)return;const I=document.createElement("canvas");I.width=i.width,I.height=i.height;const Z=I.getContext("2d",{alpha:!1});if(!(!Z||!oe(!0)))return Z.drawImage(i,0,0),{sheet:I,width:V,height:Y}}function F(){_&&!Le&&!Se&&te&&(Le=requestAnimationFrame(_e))}function fe(){if(B){if(it=void 0,Ke=!1,M.release(),B=!1,Ye=-1,de&&(k==null?void 0:k.ref.kind)==="book"){W=void 0;const I=de;e.state({mode:"copy",copying:{book:I.book,reprint(Z){de!==I||B||(I.reprint(Z),F())}}});return}pe&&!Xe&&kr(),W=k==null?void 0:k.ref,k||Da(a,N),e.state(k?{mode:"reading",volume:k.ref}:{mode:j,above:j==="well"&&N.y>Ut})}}function ae(I,Z){var se;for(;H.length;){const $=H[0];Ye<0&&(Ye=I);const ue=Z||$.seconds===0?1:nt((I-Ye)/(1e3*$.seconds));if($.draw(ue),ue<1)break;H.shift(),Ye+=$.seconds*1e3,(se=$.end)==null||se.call($)}H.length||(B&&!Z&&(k==null?void 0:k.ref.kind)==="book"&&k.ref.id&&k.fraction===1&&!k.returning&&(xp=!0),fe())}function Me(){He&&(Q=Ts,He=!1,Ye=-1);const I=B;ae(performance.now(),!0),I&&m.follow(N.z,0,!0),F()}function we(){it?Ke=!0:Me()}function Ae(I){I===it&&(it=void 0,Ke&&Me())}function We(I){if(!_)return;const{ids:Z,next:se=Z,previous:$=Z,below:ue}=_;Qn(I<0?{ids:se,below:ue,previous:Z}:{ids:$,below:ue,next:Z}),e.cross(I)}function pt(){if(Math.abs(N.z)<lt/2+.92)return;const I=Math.sign(N.z);N={...N,z:N.z-I*lt},We(I)}function _e(I){if(Le=0,Se||Ke)return;const Z=Math.max(0,(I-Ve)/1e3),se=nt(Z,.001,.047);Ve=I,He&&(Ye<0&&(Ye=I),Q=(I-Ye)/1e3,(Q>=Ts||E.matches)&&(He=!1,Q=Ts,Ye=-1)),H.length&&ae(I,E.matches),!He&&(!k||B||de)&&!E.matches&&(Q+=se,(k==null?void 0:k.ref.kind)==="catalogue"?k.fraction>=.8&&(ve=0):(!Pe||Pe.dragged)&&(ve+=(Number(Ue)-ve)*(1-Math.exp(-se*7.9))));let $=0;if(R.size&&!k&&!B){const ge=(at,Fe)=>Number(R.has(at))-Number(R.has(Fe)),Be=ge("w","s"),et=ge("d","a"),ut=se*1.72/Math.max(1,Math.hypot(Be,et));N=Ey(N,ge("arrowleft","arrowright")*se*1.75,ge("arrowup","arrowdown")*se*1.29);const Qe=N;N=Ay(N,Be*ut,et*ut),$=Math.hypot(N.x-Qe.x,N.z-Qe.z)*Math.sign(Be||et),pt(),(Be||et)&&(N.y=ye(N.y,Ut,Math.min(1,se*5)),j!=="gallery"&&(j="gallery",e.state({mode:j})))}!B&&!k&&!E.matches&&(w=nt(w+se*($?4.8:-4.8)),b+=$*Math.PI/.742,S=w?{heading:N.yaw,phase:b,weight:br(w)}:void 0),st||(st=Ze);const ue=st&&Ze&&ts(st)===ts(Ze)?1:0;st&&(rt=E.matches?ue:rt+nt(ue-rt,-se*9,se*6.3),Math.abs(ue-rt)<1e-4&&(rt=ue),rt||(st=void 0));const Ee=m.follow(N.z,Z,E.matches);if(!oe())return;xe&&(xe=!1,e.painted()),(!E.matches&&(de||!k&&(ne||y))||He||Ee||B||R.size||w||rt!==ue||!st&&Ze)&&F()}function ke(I,Z="gallery",se){he=void 0,Me(),W&&(k==null?void 0:k.fraction)===1&&!E.matches&&M.take(W.kind==="catalogue"?p:v),le(),Pe=void 0,st=void 0,rt=0,R.clear(),S=void 0,w=0,B=!0,it=se,j=Z,e.state({mode:"moving",volume:W,printing:it}),H.push(...I),E.matches?Me():F()}function Je(I){return{seconds:I.seconds,draw(Z){var se;N=I.sample(Z),S=Z<1?(se=I.stride)==null?void 0:se.call(I,Z):void 0}}}function De(I){I!==W&&(M.release(),W=I,e.state({mode:"moving",volume:I,printing:it}))}function gt(I,Z=!1,se=I.kind==="book"?op:NM,$){const ue=!Z&&!$&&uh(I),Ee=Z&&I.kind==="book"&&$!=="depart"?FM(se,$==="shelve"?Nn:1):void 0;return{seconds:ue?CM:(Ee==null?void 0:Ee.seconds)??se,opensCatalogue:!Z&&I.kind==="catalogue",draw(Ie){let ge;if(I.kind==="catalogue"?ge=Z?1-Ie:Ie:Ee?ge=Ee.at(Ie):$==="depart"?ge=ye(1,Nn,Ie+.41*Ie*Ie*(1-Ie)):$==="fetch"?ge=OM(Ie):ge=zM(Ie),I.kind==="book"){N=mi(I.slot,ge,Z);const et=kM(ge,Z),{bindingWeight:ut}=v.paint.uniforms;((k==null?void 0:k.ref)!==I||ut.value===1!=(et===1))&&d.reserve(et===1?[I.slot]:[]),ut.value=et,(k==null?void 0:k.ref)!==I&&(v.paint.uniforms.edition.value.copy(d.appearance(I.slot)),v.paint.uniforms.lightChart.value.copy(d.lightAt(I.slot)))}const Be=!Z&&!$&&(W===I||ge>.04);De(Be||ge>(I.kind==="catalogue"?.407:.58)?I:void 0),k={ref:I,fraction:ge,returning:Z&&I.kind==="book",carry:$?{lowered:0}:void 0}},end(){!Z||$==="depart"||(k=void 0,d.reserve([]),$==="shelve"&&Jt())}}}function Jt(){Xe=pe=!1,K&&Qn(K),K=void 0}function Pn(I,Z){k={ref:I,fraction:Nn,returning:!0,carry:Z}}function zr(I,Z,se){return{seconds:Z.seconds,draw($){var ue,Ee;N=Z.sample($),S=$<1?(ue=Z.stride)==null?void 0:ue.call(Z,$):void 0,Pn(I,{lowered:se?1-G($,.78,1):G($,0,.22),distance:(Ee=Z.distance)==null?void 0:Ee.call(Z,$),walking:G($,.06,.24)*(1-G($,.74,.95))})}}}function Bs(I,Z,se){const $=gt(I,!0,$c),ue=Ny(mi(Z)),Ee=r.materials.uniforms.redRoom,Ie=Ee.value;let ge=!1;return{seconds:ue.seconds,draw(Be){var ut;if(N=ue.sample(Be),ge)return;const et=nt(Be*ue.seconds/$.seconds);Ee.value=ye(Ie,_!=null&&_.below?oc:0,br(et)),$.draw(et),et===1&&(ge=!0,(ut=$.end)==null||ut.call($),se==null||se())}}}function dl(I,Z){if(B||de||!k)return!1;const{id:se}=I.book;let $;const ue=[];if(Z){if(k.ref.kind!=="catalogue")return!1;$={kind:"book",slot:Z.slot,id:se},ue.push(Bs(k.ref,$.slot),gt($,!1,sp,"fetch")),pe=!0,Qn({ids:Z.ids}),Z.arrive()}else{if(k.ref.kind!=="book"||k.ref.id!==se)return!1;$=k.ref,ue.push(gt($,!0,1.01,"depart"))}const Ee=mi($.slot,Nn,!0),Ie=Ya(Ee.z>0?1:-1,!0);return g.primeReflection(),de=sS(r,v,o,I,Ee.z>0?1:-1),Xe=!0,qe=L=0,ke([...ue,zr($,Ln(Ee,Ie),!1),{seconds:Mi+nc,draw(ge){const Be=ge*(Mi+nc);Ge=Math.min(Be,Mi),qe=L=Ro*nt((Be-Mi+.1)/(nc+.1))}}],"copy"),!0}function Fr(){ft==null||ft.dispose(),ft=void 0}function Fo(I){const Z=mi(I.slot,Nn,!0);ke([{seconds:Mi*.79,draw(se){Ge=(1-G(se,.05,1.07)/G(1,.05,1.07))*Mi,L=Ro*(1-G(se,0,.19))},end(){Ge=void 0,de==null||de.leave(),ft=de,de=void 0}},zr(I,Ln(N,Z),!0),gt(I,!0,.87,"shelve"),{seconds:0,draw(){},end:Fr}])}function Ri(I){Me();const Z=k==null?void 0:k.ref;if(!Z||Z.kind!=="book"||!Z.id)return!1;const se=mi(Z.slot,Nn,!0),$=[gt(Z,!0,1.01,"depart")];if(Xe=!0,I){const ue={...Z,slot:I.slot},Ee=mi(ue.slot,Nn,!0),Ie=se.z>Ee.z?1:-1,ge=Iy(se,Ee,Ie),Be=r.adjacent(Ie);Be.fill(Ta(I.ids),I.ids),Be.reserve([ue.slot]);let et=!1;const ut={seconds:ge.seconds,draw(Qe){var Fe;const at=ge.sample(Qe);!et&&at.z*Ie>=lt/2&&(et=!0,K=void 0,Xe=!1,Qn({ids:I.ids}),d.reserve([ue.slot]),I.arrive()),N=et?{...at,z:at.z-Ie*lt}:at,Pn(et?ue:Z,{lowered:G(Qe,0,.19)*(1-G(Qe,.81,1)),distance:(Fe=ge.distance)==null?void 0:Fe.call(ge,Qe),walking:G(Qe,.09,.25)*(1-G(Qe,.75,.91))})}};$.push(ut,gt(ue,!0,.87,"shelve")),ke($)}else{const ue=Oy(se),Ee=Ln(se,ue);q=ue;const Ie=jl(ue),ge=sr(ue,Kd(Ie));$.push({seconds:Math.max(.67,Ee.seconds),draw(Be){N=Ee.sample(Be),Pn(Z,{lowered:G(Be,0,.88)})}},{seconds:ge.seconds,draw(Be){N=ge.sample(Be),Pn(Z,{lowered:1})}},{seconds:Jd,draw(Be){const et=Jd*Be;N=Kd(Ie,et),Pn(Z,{lowered:1,cast:et})},end(){k=void 0,d.reserve([]),Jt()}}),ke($,"well")}return!0}function qi(I=!1){if(!k)return[];const{ref:Z}=k;return Z.kind==="book"?[gt(Z,!0,I?1.27:DM)]:[gt(Z,!0,I?$c:1.42)]}function Ur(I,Z){Me();const se=k==null?void 0:k.ref,$=()=>{I.kind==="book"&&I.id&&De(I)};if((se==null?void 0:se.kind)==="catalogue"&&I.kind==="book"){const ge=Bs(se,I.slot,$);pe=!0,Z==null||Z(),ke([ge,gt(I)],"gallery",I.id);return}const ue=qi(!0);let Ee=(se==null?void 0:se.kind)==="book"?mi(se.slot):N;j==="well"&&(ue.push(Je(sr(N,q))),Ee=q),(Z||I.kind==="book"&&I.id)&&ue.push({seconds:0,draw(){Z==null||Z(),$()}});const Ie=gt(I);if(I.kind==="book"){const ge=mi(I.slot),Be=Ln(Ee,ge);if(uh(I)&&Math.hypot(Ee.x-ge.x,Ee.z-ge.z)<2.1*Lo&&Math.abs(Ee.y-ge.y)<.04&&Math.abs(Ee.yaw-ge.yaw)<.18&&Math.abs(Ee.pitch-ge.pitch)<.18){ue.push({...Ie,draw(et){Ie.draw(et),et<.174&&(N=Be.sample(et/.174))}}),ke(ue,"gallery",I.id);return}ue.push(Je(Be))}else Ee!==qt&&ue.push(Je(Ln(Ee,qt)));ue.push(Ie),ke(ue,"gallery",I.kind==="book"?I.id:void 0)}function Hs(){Me(),de&&(k==null?void 0:k.ref.kind)==="book"?Fo(k.ref):ke(k?qi():j==="well"?[Je(sr(N,q))]:[Je(Ln(N,qt))])}function Gs(I){if(Me(),I.kind==="catalogue"){Ur(I);return}const Z=qi(!0),se=k==null?void 0:k.ref;let $=(se==null?void 0:se.kind)==="book"?mi(se.slot):N;if(j==="well"){if(I.kind==="well"){if(!!I.above==N.y>Ut){Hs();return}ke([Je(sr(N,jl(q,I.above)))],"well");return}Z.push(Je(sr(N,q))),$=q}if(I.kind==="well"){q=Math.abs($.z)>2.36?{...qt,x:0,z:Math.sign($.z)*2.11,yaw:$.z>0?0:Math.PI}:$,$!==q&&Z.push(Je(Ln($,q))),Z.push(Je(sr(q,jl(q,I.above)))),ke(Z,"well");return}if(I.kind==="book")Z.push(Je(Ln($,_d(I.slot.wall,il(I.slot.column)))));else if(I.kind==="case")Z.push(Je(Ln($,_d(I.wall,I.along))));else if(I.kind==="floor")Z.push(Je(Ln($,{...I.point,y:Ut})));else if(I.kind==="passage"){const{side:ue}=I;g.primeReflection();const Ee=Cy($,ue);let Ie=!1;Z.push({seconds:Ee.seconds,draw(ge){var et;const Be=Ee.sample(ge);if(S=ge<1?(et=Ee.stride)==null?void 0:et.call(Ee,ge):void 0,!Ie&&Be.z*ue>=lt/2&&(Ie=!0,We(ue)),N=ge===1?qt:Ie?{...Be,z:Be.z-ue*lt}:Be,Ie&&(S!=null&&S.feet)){const[ut,Qe]=S.feet;S.feet=[{...ut,z:ut.z-ue*lt},{...Qe,z:Qe.z-ue*lt}]}}})}else if("side"in I){const{side:ue,kind:Ee}=I;g.primeReflection();const Ie=Ee==="mirror"?S0(ue):Ee==="stair"?Qc(ue):Ya(ue,!0);Z.push(Je(Ln($,Ie))),ke(Z,Ee);return}ke(Z)}function Uo(I,Z){Me(),g.primeReflection();const se=N.z>=0?1:-1,$=Qc(se),ue=qi(!0),Ee=k==null?void 0:k.ref,Ie=(Ee==null?void 0:Ee.kind)==="book"?mi(Ee.slot):N;(Ie.x!==$.x||Ie.z!==$.z||Ie.yaw!==$.yaw||Ie.pitch!==$.pitch)&&ue.push(Je(Ln(Ie,$)));const ge=Dy(se,I,"passage"),Be=at=>({...at,y:at.y-I*At,z:at.z+(I-se)*lt/2});let et=!1;const ut=r.materials.uniforms.redRoom,Qe=ut.value;ke([...ue,{seconds:ge.seconds,draw(at){!et&&at>=.5&&(et=!0,Z());const Fe=ge.sample(at);N=et?Be(Fe):Fe,ut.value=ye(Qe,I<0?oc:0,G(at,.26,.74))}},Je(Ln(Be(ge.sample(1)),qt))])}function kr(){if(pe=!1,!_)return;const{ids:I,next:Z=I,previous:se=I}=_;r.invalidate(),g.invalidate(),r.adjacent(-1).fill(Ta(Z),Z),r.adjacent(1).fill(Ta(se),se)}function Qn(I){if(Xe){K=I;return}_=I;const{ids:Z,below:se}=I;Ce=void 0,r.invalidate(),g.invalidate();const $=Ta(Z);D.clear();for(const ue of $)D.add(ts(ue));d.fill($,Z),pe||kr(),(k==null?void 0:k.ref.kind)==="book"&&v.paint.uniforms.bindingWeight.value===1&&d.reserve([k.ref.slot]),r.materials.uniforms.redRoom.value=se?oc:0,F()}function hl(){Me(),k=void 0,d.reserve([]),N=qt,j="gallery",e.state({mode:j}),He=!E.matches,Q=He?0:Ts,Ye=-1,F()}function gs(I){const Z=i.getBoundingClientRect(),se=(I.clientX-Z.left)/Z.width,$=(I.clientY-Z.top)/Z.height;if(P.origin.copy(a.position),P.direction.set(se*2-1,1-$*2,.5).unproject(a).sub(P.origin).normalize(),ne||He){if(He&&Math.abs(se-.5)<.146&&Math.abs($-.5)<.21)return{kind:"catalogue"};if(U.copy(p.group.matrixWorld).invert(),P.clone().applyMatrix4(U).intersectBox(cS,C))return{kind:"catalogue"}}return aS(N,P.direction)}function ko(I){if(B||k||Pe||I.pointerType==="touch")return;const Z=gs(I);i.style.cursor=Z?"pointer":"grab",Ue=(Z==null?void 0:Z.kind)==="catalogue",Ze=(Z==null?void 0:Z.kind)==="book"&&(Z.distance<1.82||D.has(ts(Z.slot)))?Z.slot:void 0,e.hover(Z,I.clientX,I.clientY),F()}function Bo(I){const Z=gs(I);Ze=(Z==null?void 0:Z.kind)==="book"&&D.has(ts(Z.slot))?Z.slot:void 0,e.hover(Ze?Z:void 0,I.clientX,I.clientY,!0),F()}function Vs(){Pe=void 0,le(),F()}function pl(I){if(!(!I.isPrimary||I.button!==0||k&&!B)){if(i.focus({preventScroll:!0}),i.setPointerCapture(I.pointerId),Pe={id:I.pointerId,x:I.clientX,y:I.clientY,start:N,dragged:!1,skip:B},le(),I.pointerType==="touch"&&!B&&!He){const Z=gs(I);(Z==null?void 0:Z.kind)==="book"&&D.has(ts(Z.slot))&&(Ze=Z.slot,Ne=window.setTimeout(()=>{Ne=void 0,!(!Pe||Pe.id!==I.pointerId||Pe.dragged||B||k)&&(Pe.preview=!0,Bo(I))},360))}F()}}function Ho(I){if(!Pe){ko(I);return}if(Pe.skip||Pe.id!==I.pointerId)return;if(Pe.preview){Bo(I);return}const Z=I.clientX-Pe.x,se=I.clientY-Pe.y;Math.hypot(Z,se)<(Ne===void 0?5:9)&&!Pe.dragged||(Ne!==void 0&&le(),Pe.dragged=!0,He&&Me(),i.style.cursor="grabbing",N=lS(Pe.start,Z,se,V,Y,a.fov),F())}function A(I){if((Pe==null?void 0:Pe.id)!==I.pointerId)return;if(Pe.preview){Vs();return}const{skip:Z,dragged:se}=Pe;if(Ne!==void 0&&(le(),F()),Pe=void 0,Z)we();else if(!se){const $=gs(I);$&&e.select($)}i.style.cursor="grab"}function X(I){if(I.altKey||I.ctrlKey||I.metaKey||de&&!B)return;if(I.key==="Enter"||I.key===" "){I.preventDefault(),I.repeat||(B?we():e.select({kind:"catalogue"}));return}const Z=I.key.toLowerCase();if(["arrowleft","arrowright","arrowup","arrowdown","a","s","d","w"].includes(Z)&&(I.preventDefault(),!(k||B))){if(j==="well"&&Z.length===1){Hs();return}He&&Me(),R.add(Z),le(),F()}}const re={signal:t};E.addEventListener("change",()=>{E.matches&&(w=0,S=void 0,ve=0,Me()),F()},re),i.addEventListener("pointerdown",pl,re),i.addEventListener("pointermove",Ho,re),i.addEventListener("pointerup",A,re),i.addEventListener("pointercancel",Vs,re),i.addEventListener("lostpointercapture",I=>{I.pointerId===(Pe==null?void 0:Pe.id)&&Vs()},re),i.addEventListener("contextmenu",I=>{(Ne!==void 0||Pe!=null&&Pe.preview)&&I.preventDefault()},re),i.addEventListener("pointerleave",()=>{le(),F()},re),i.addEventListener("keydown",X,re),i.addEventListener("keyup",I=>R.delete(I.key.toLowerCase()),re),i.addEventListener("blur",()=>{R.clear(),Pe&&Vs()},re),i.addEventListener("webglcontextlost",e.lost,re);const ee=new ResizeObserver(Te),ie=new IntersectionObserver(I=>{te!==I[0].isIntersecting&&(te=I[0].isIntersecting,te&&F())});return ie.observe(i),ee.observe(i),Te(),t.addEventListener("abort",()=>{Se=!0,window.clearTimeout(Ne),cancelAnimationFrame(Le),ee.disconnect(),ie.disconnect(),J.removeAttribute("data-page-open"),de==null||de.dispose(),Fr(),z()},{once:!0}),{read:Ur,close:Hs,go:Gs,stairs:Uo,setBooks:Qn,introduction:hl,settle:Me,skipJourney:we,printed:Ae,deliver:Ri,makeCopy:dl,inspect:me,binding:be,openingCatalogue:()=>{var I;return((I=H.at(-1))==null?void 0:I.opensCatalogue)===!0},labels(){x.invalidate(),F()}}}export{mS as enterLibrary};
