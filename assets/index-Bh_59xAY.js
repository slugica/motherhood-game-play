(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ku="160",A0=0,kh=1,R0=2,_p=1,vp=2,Ni=3,Wi=0,Rn=1,Wn=2,hn=0,Rs=1,cu=2,Bh=3,zh=4,uu=5,Fi=100,C0=101,P0=102,Hh=103,Gh=104,hu=200,L0=201,I0=202,D0=203,fu=204,du=205,xp=206,N0=207,yp=208,U0=209,O0=210,F0=211,k0=212,B0=213,z0=214,H0=0,G0=1,V0=2,pl=3,W0=4,X0=5,q0=6,j0=7,Mp=0,Y0=1,K0=2,pr=0,bp=1,Sp=2,wp=3,Bu=4,Z0=5,Tp=6,Vh="attached",$0="detached",Ep=300,Fs=301,ks=302,pu=303,mu=304,Dl=306,Wr=1e3,Xn=1001,ml=1002,Vt=1003,gu=1004,al=1005,fn=1006,Ap=1007,Xr=1008,mr=1009,J0=1010,Q0=1011,zu=1012,Rp=1013,cr=1014,ki=1015,li=1016,Cp=1017,Pp=1018,gr=1020,eg=1021,qn=1023,tg=1024,ng=1025,Hr=1026,qr=1027,Lp=1028,Ip=1029,ig=1030,Dp=1031,Np=1033,tc=33776,nc=33777,ic=33778,rc=33779,Wh=35840,Xh=35841,qh=35842,jh=35843,Up=36196,Yh=37492,Kh=37496,Zh=37808,$h=37809,Jh=37810,Qh=37811,ef=37812,tf=37813,nf=37814,rf=37815,sf=37816,of=37817,af=37818,lf=37819,cf=37820,uf=37821,sc=36492,hf=36494,ff=36495,rg=36283,df=36284,pf=36285,mf=36286,Ho=2300,Bs=2301,oc=2302,gf=2400,_f=2401,vf=2402,sg=2500,og=0,Op=1,_u=2,Fp=3e3,Gr=3001,ag=3200,lg=3201,Hu=0,cg=1,jn="",At="srgb",rn="srgb-linear",Gu="display-p3",Nl="display-p3-linear",gl="linear",wt="srgb",_l="rec709",vl="p3",$r=7680,xf=519,ug=512,hg=513,fg=514,kp=515,dg=516,pg=517,mg=518,gg=519,vu=35044,yf="300 es",xu=1035,Bi=2e3,xl=2001;class Ks{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mf=1234567;const Co=Math.PI/180,zs=180/Math.PI;function ci(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function jt(n,e,t){return Math.max(e,Math.min(t,n))}function Vu(n,e){return(n%e+e)%e}function _g(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vg(n,e,t){return n!==e?(t-n)/(e-n):0}function Po(n,e,t){return(1-t)*n+t*e}function xg(n,e,t,i){return Po(n,e,1-Math.exp(-t*i))}function yg(n,e=1){return e-Math.abs(Vu(n,e*2)-e)}function Mg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Sg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wg(n,e){return n+Math.random()*(e-n)}function Tg(n){return n*(.5-Math.random())}function Eg(n){n!==void 0&&(Mf=n);let e=Mf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ag(n){return n*Co}function Rg(n){return n*zs}function yu(n){return(n&n-1)===0&&n!==0}function Cg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pg(n,e,t,i,r){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),h=s((e+i)/2),d=o((e+i)/2),a=s((e-i)/2),u=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(l*d,c*a,c*u,l*h);break;case"YZY":n.set(c*u,l*d,c*a,l*h);break;case"ZXZ":n.set(c*a,c*u,l*d,l*h);break;case"XZX":n.set(l*d,c*g,c*f,l*h);break;case"YXY":n.set(c*f,l*d,c*g,l*h);break;case"ZYZ":n.set(c*g,c*f,l*d,l*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Lg={DEG2RAD:Co,RAD2DEG:zs,generateUUID:ci,clamp:jt,euclideanModulo:Vu,mapLinear:_g,inverseLerp:vg,lerp:Po,damp:xg,pingpong:yg,smoothstep:Mg,smootherstep:bg,randInt:Sg,randFloat:wg,randFloatSpread:Tg,seededRandom:Eg,degToRad:Ag,radToDeg:Rg,isPowerOfTwo:yu,ceilPowerOfTwo:Cg,floorPowerOfTwo:yl,setQuaternionFromProperEuler:Pg,normalize:xt,denormalize:gi};class Z{constructor(e=0,t=0){Z.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,i,r,s,o,l,c,h){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,h)}set(e,t,i,r,s,o,l,c,h){const d=this.elements;return d[0]=e,d[1]=r,d[2]=l,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],c=i[6],h=i[1],d=i[4],a=i[7],u=i[2],f=i[5],g=i[8],_=r[0],m=r[3],p=r[6],v=r[1],x=r[4],M=r[7],P=r[2],A=r[5],C=r[8];return s[0]=o*_+l*v+c*P,s[3]=o*m+l*x+c*A,s[6]=o*p+l*M+c*C,s[1]=h*_+d*v+a*P,s[4]=h*m+d*x+a*A,s[7]=h*p+d*M+a*C,s[2]=u*_+f*v+g*P,s[5]=u*m+f*x+g*A,s[8]=u*p+f*M+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*o*d-t*l*h-i*s*d+i*l*c+r*s*h-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8],a=d*o-l*h,u=l*c-d*s,f=h*s-o*c,g=t*a+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=a*_,e[1]=(r*h-d*i)*_,e[2]=(l*i-r*o)*_,e[3]=u*_,e[4]=(d*t-r*c)*_,e[5]=(r*s-l*t)*_,e[6]=f*_,e[7]=(i*c-h*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){const c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*l)+o+e,-r*h,r*c,-r*(-h*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(ac.makeScale(e,t)),this}rotate(e){return this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ac=new it;function Bp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ig(){const n=Go("canvas");return n.style.display="block",n}const bf={};function Lo(n){n in bf||(bf[n]=!0,console.warn(n))}const Sf=new it().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),wf=new it().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ua={[rn]:{transfer:gl,primaries:_l,toReference:n=>n,fromReference:n=>n},[At]:{transfer:wt,primaries:_l,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Nl]:{transfer:gl,primaries:vl,toReference:n=>n.applyMatrix3(wf),fromReference:n=>n.applyMatrix3(Sf)},[Gu]:{transfer:wt,primaries:vl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(wf),fromReference:n=>n.applyMatrix3(Sf).convertLinearToSRGB()}},Dg=new Set([rn,Nl]),ft={enabled:!0,_workingColorSpace:rn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Dg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=ua[e].toReference,r=ua[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ua[n].primaries},getTransfer:function(n){return n===jn?gl:ua[n].transfer}};function Cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Jr;class zp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Jr===void 0&&(Jr=Go("canvas")),Jr.width=e.width,Jr.height=e.height;const i=Jr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Go("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Cs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cs(t[i]/255)*255):t[i]=Cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ng=0;class Hp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=ci(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(cc(r[o].image)):s.push(cc(r[o]))}else s=cc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?zp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ug=0;class nn extends Ks{constructor(e=nn.DEFAULT_IMAGE,t=nn.DEFAULT_MAPPING,i=Xn,r=Xn,s=fn,o=Xr,l=qn,c=mr,h=nn.DEFAULT_ANISOTROPY,d=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=ci(),this.name="",this.source=new Hp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof d=="string"?this.colorSpace=d:(Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=d===Gr?At:jn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case Xn:e.x=e.x<0?0:1;break;case ml:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case Xn:e.y=e.y<0?0:1;break;case ml:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===At?Gr:Fp}set encoding(e){Lo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Gr?At:jn}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Ep;nn.DEFAULT_ANISOTROPY=1;class yt{constructor(e=0,t=0,i=0,r=1){yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,h=c[0],d=c[4],a=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(a-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(a+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(h+1)/2,M=(f+1)/2,P=(p+1)/2,A=(d+u)/4,C=(a+_)/4,N=(g+m)/4;return x>M&&x>P?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=A/i,s=C/i):M>P?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=A/r,s=N/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=C/s,r=N/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(a-_)*(a-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(a-_)/v,this.z=(u-d)/v,this.w=Math.acos((h+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Og extends Ks{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);const r={width:e,height:t,depth:1};i.encoding!==void 0&&(Lo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Gr?At:jn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new nn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Hp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Cn extends Og{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Gp extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fg extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let c=i[r+0],h=i[r+1],d=i[r+2],a=i[r+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(l===0){e[t+0]=c,e[t+1]=h,e[t+2]=d,e[t+3]=a;return}if(l===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(a!==_||c!==u||h!==f||d!==g){let m=1-l;const p=c*u+h*f+d*g+a*_,v=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const P=Math.sqrt(x),A=Math.atan2(P,p*v);m=Math.sin(m*A)/P,l=Math.sin(l*A)/P}const M=l*v;if(c=c*m+u*M,h=h*m+f*M,d=d*m+g*M,a=a*m+_*M,m===1-l){const P=1/Math.sqrt(c*c+h*h+d*d+a*a);c*=P,h*=P,d*=P,a*=P}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=a}static multiplyQuaternionsFlat(e,t,i,r,s,o){const l=i[r],c=i[r+1],h=i[r+2],d=i[r+3],a=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return e[t]=l*g+d*a+c*f-h*u,e[t+1]=c*g+d*u+h*a-l*f,e[t+2]=h*g+d*f+l*u-c*a,e[t+3]=d*g-l*a-c*u-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,h=l(i/2),d=l(r/2),a=l(s/2),u=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=u*d*a+h*f*g,this._y=h*f*a-u*d*g,this._z=h*d*g+u*f*a,this._w=h*d*a-u*f*g;break;case"YXZ":this._x=u*d*a+h*f*g,this._y=h*f*a-u*d*g,this._z=h*d*g-u*f*a,this._w=h*d*a+u*f*g;break;case"ZXY":this._x=u*d*a-h*f*g,this._y=h*f*a+u*d*g,this._z=h*d*g+u*f*a,this._w=h*d*a-u*f*g;break;case"ZYX":this._x=u*d*a-h*f*g,this._y=h*f*a+u*d*g,this._z=h*d*g-u*f*a,this._w=h*d*a+u*f*g;break;case"YZX":this._x=u*d*a+h*f*g,this._y=h*f*a+u*d*g,this._z=h*d*g-u*f*a,this._w=h*d*a-u*f*g;break;case"XZY":this._x=u*d*a-h*f*g,this._y=h*f*a-u*d*g,this._z=h*d*g+u*f*a,this._w=h*d*a+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],h=t[2],d=t[6],a=t[10],u=i+l+a;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(s-h)*f,this._z=(o-r)*f}else if(i>l&&i>a){const f=2*Math.sqrt(1+i-l-a);this._w=(d-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+h)/f}else if(l>a){const f=2*Math.sqrt(1+l-i-a);this._w=(s-h)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+a-i-l);this._w=(o-r)/f,this._x=(s+h)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=i*d+o*l+r*h-s*c,this._y=r*d+o*c+s*l-i*h,this._z=s*d+o*h+i*c-r*l,this._w=o*d-i*l-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,l),a=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=o*a+this._w*u,this._x=i*a+this._x*u,this._y=r*a+this._y*u,this._z=s*a+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(r),i*Math.sin(s),i*Math.cos(s),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,i=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,h=2*(o*r-l*i),d=2*(l*t-s*r),a=2*(s*i-o*t);return this.x=t+c*h+o*a-l*d,this.y=i+c*d+l*h-s*a,this.z=r+c*a+s*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(jt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uc=new R,Tf=new Tr;class yi{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),fa.subVectors(this.max,ro),Qr.subVectors(e.a,ro),es.subVectors(e.b,ro),ts.subVectors(e.c,ro),Yi.subVectors(es,Qr),Ki.subVectors(ts,es),Rr.subVectors(Qr,ts);let t=[0,-Yi.z,Yi.y,0,-Ki.z,Ki.y,0,-Rr.z,Rr.y,Yi.z,0,-Yi.x,Ki.z,0,-Ki.x,Rr.z,0,-Rr.x,-Yi.y,Yi.x,0,-Ki.y,Ki.x,0,-Rr.y,Rr.x,0];return!hc(t,Qr,es,ts,fa)||(t=[1,0,0,0,1,0,0,0,1],!hc(t,Qr,es,ts,fa))?!1:(da.crossVectors(Yi,Ki),t=[da.x,da.y,da.z],hc(t,Qr,es,ts,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ti=[new R,new R,new R,new R,new R,new R,new R,new R],$n=new R,ha=new yi,Qr=new R,es=new R,ts=new R,Yi=new R,Ki=new R,Rr=new R,ro=new R,fa=new R,da=new R,Cr=new R;function hc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Cr.fromArray(n,s);const l=r.x*Math.abs(Cr.x)+r.y*Math.abs(Cr.y)+r.z*Math.abs(Cr.z),c=e.dot(Cr),h=t.dot(Cr),d=i.dot(Cr);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}const kg=new yi,so=new R,fc=new R;class Mi{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);const t=so.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(so,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(fc)),this.expandByPoint(so.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ei=new R,dc=new R,pa=new R,Zi=new R,pc=new R,ma=new R,mc=new R;class Jo{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){dc.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(dc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(pa),l=Zi.dot(this.direction),c=-Zi.dot(pa),h=Zi.lengthSq(),d=Math.abs(1-o*o);let a,u,f,g;if(d>0)if(a=o*c-l,u=o*l-c,g=s*d,a>=0)if(u>=-g)if(u<=g){const _=1/d;a*=_,u*=_,f=a*(a+o*u+2*l)+u*(o*a+u+2*c)+h}else u=s,a=Math.max(0,-(o*u+l)),f=-a*a+u*(u+2*c)+h;else u=-s,a=Math.max(0,-(o*u+l)),f=-a*a+u*(u+2*c)+h;else u<=-g?(a=Math.max(0,-(-o*s+l)),u=a>0?-s:Math.min(Math.max(-s,-c),s),f=-a*a+u*(u+2*c)+h):u<=g?(a=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+h):(a=Math.max(0,-(o*s+l)),u=a>0?s:Math.min(Math.max(-s,-c),s),f=-a*a+u*(u+2*c)+h);else u=o>0?-s:s,a=Math.max(0,-(o*u+l)),f=-a*a+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,a),r&&r.copy(dc).addScaledVector(pa,u),f}intersectSphere(e,t){Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),r=Ei.dot(Ei)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,c;const h=1/this.direction.x,d=1/this.direction.y,a=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),d>=0?(s=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),a>=0?(l=(e.min.z-u.z)*a,c=(e.max.z-u.z)*a):(l=(e.max.z-u.z)*a,c=(e.min.z-u.z)*a),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,r,s){pc.subVectors(t,e),ma.subVectors(i,e),mc.crossVectors(pc,ma);let o=this.direction.dot(mc),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Zi.subVectors(this.origin,e);const c=l*this.direction.dot(ma.crossVectors(Zi,ma));if(c<0)return null;const h=l*this.direction.dot(pc.cross(Zi));if(h<0||c+h>o)return null;const d=-l*Zi.dot(mc);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(e,t,i,r,s,o,l,c,h,d,a,u,f,g,_,m){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,h,d,a,u,f,g,_,m)}set(e,t,i,r,s,o,l,c,h,d,a,u,f,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=l,p[13]=c,p[2]=h,p[6]=d,p[10]=a,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ns.setFromMatrixColumn(e,0).length(),s=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),d=Math.cos(s),a=Math.sin(s);if(e.order==="XYZ"){const u=o*d,f=o*a,g=l*d,_=l*a;t[0]=c*d,t[4]=-c*a,t[8]=h,t[1]=f+g*h,t[5]=u-_*h,t[9]=-l*c,t[2]=_-u*h,t[6]=g+f*h,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,f=c*a,g=h*d,_=h*a;t[0]=u+_*l,t[4]=g*l-f,t[8]=o*h,t[1]=o*a,t[5]=o*d,t[9]=-l,t[2]=f*l-g,t[6]=_+u*l,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,f=c*a,g=h*d,_=h*a;t[0]=u-_*l,t[4]=-o*a,t[8]=g+f*l,t[1]=f+g*l,t[5]=o*d,t[9]=_-u*l,t[2]=-o*h,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,f=o*a,g=l*d,_=l*a;t[0]=c*d,t[4]=g*h-f,t[8]=u*h+_,t[1]=c*a,t[5]=_*h+u,t[9]=f*h-g,t[2]=-h,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,f=o*h,g=l*c,_=l*h;t[0]=c*d,t[4]=_-u*a,t[8]=g*a+f,t[1]=a,t[5]=o*d,t[9]=-l*d,t[2]=-h*d,t[6]=f*a+g,t[10]=u-_*a}else if(e.order==="XZY"){const u=o*c,f=o*h,g=l*c,_=l*h;t[0]=c*d,t[4]=-a,t[8]=h*d,t[1]=u*a+_,t[5]=o*d,t[9]=f*a-g,t[2]=g*a-f,t[6]=l*d,t[10]=_*a+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,zg)}lookAt(e,t,i){const r=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),$i.crossVectors(i,In),$i.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),$i.crossVectors(i,In)),$i.normalize(),ga.crossVectors(In,$i),r[0]=$i.x,r[4]=ga.x,r[8]=In.x,r[1]=$i.y,r[5]=ga.y,r[9]=In.y,r[2]=$i.z,r[6]=ga.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],c=i[8],h=i[12],d=i[1],a=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],x=i[7],M=i[11],P=i[15],A=r[0],C=r[4],N=r[8],y=r[12],w=r[1],H=r[5],G=r[9],ie=r[13],I=r[2],F=r[6],W=r[10],Y=r[14],X=r[3],j=r[7],K=r[11],oe=r[15];return s[0]=o*A+l*w+c*I+h*X,s[4]=o*C+l*H+c*F+h*j,s[8]=o*N+l*G+c*W+h*K,s[12]=o*y+l*ie+c*Y+h*oe,s[1]=d*A+a*w+u*I+f*X,s[5]=d*C+a*H+u*F+f*j,s[9]=d*N+a*G+u*W+f*K,s[13]=d*y+a*ie+u*Y+f*oe,s[2]=g*A+_*w+m*I+p*X,s[6]=g*C+_*H+m*F+p*j,s[10]=g*N+_*G+m*W+p*K,s[14]=g*y+_*ie+m*Y+p*oe,s[3]=v*A+x*w+M*I+P*X,s[7]=v*C+x*H+M*F+P*j,s[11]=v*N+x*G+M*W+P*K,s[15]=v*y+x*ie+M*Y+P*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],h=e[13],d=e[2],a=e[6],u=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*a-r*h*a-s*l*u+i*h*u+r*l*f-i*c*f)+_*(+t*c*f-t*h*u+s*o*u-r*o*f+r*h*d-s*c*d)+m*(+t*h*a-t*l*f-s*o*a+i*o*f+s*l*d-i*h*d)+p*(-r*l*d-t*c*a+t*l*u+r*o*a-i*o*u+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],h=e[7],d=e[8],a=e[9],u=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=a*m*h-_*u*h+_*c*f-l*m*f-a*c*p+l*u*p,x=g*u*h-d*m*h-g*c*f+o*m*f+d*c*p-o*u*p,M=d*_*h-g*a*h+g*l*f-o*_*f-d*l*p+o*a*p,P=g*a*c-d*_*c-g*l*u+o*_*u+d*l*m-o*a*m,A=t*v+i*x+r*M+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=v*C,e[1]=(_*u*s-a*m*s-_*r*f+i*m*f+a*r*p-i*u*p)*C,e[2]=(l*m*s-_*c*s+_*r*h-i*m*h-l*r*p+i*c*p)*C,e[3]=(a*c*s-l*u*s-a*r*h+i*u*h+l*r*f-i*c*f)*C,e[4]=x*C,e[5]=(d*m*s-g*u*s+g*r*f-t*m*f-d*r*p+t*u*p)*C,e[6]=(g*c*s-o*m*s-g*r*h+t*m*h+o*r*p-t*c*p)*C,e[7]=(o*u*s-d*c*s+d*r*h-t*u*h-o*r*f+t*c*f)*C,e[8]=M*C,e[9]=(g*a*s-d*_*s-g*i*f+t*_*f+d*i*p-t*a*p)*C,e[10]=(o*_*s-g*l*s+g*i*h-t*_*h-o*i*p+t*l*p)*C,e[11]=(d*l*s-o*a*s-d*i*h+t*a*h+o*i*f-t*l*f)*C,e[12]=P*C,e[13]=(d*_*r-g*a*r+g*i*u-t*_*u-d*i*m+t*a*m)*C,e[14]=(g*l*r-o*_*r-g*i*c+t*_*c+o*i*m-t*l*m)*C,e[15]=(o*a*r-d*l*r+d*i*c-t*a*c-o*i*u+t*l*u)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,c=e.z,h=s*o,d=s*l;return this.set(h*o+i,h*l-r*c,h*c+r*l,0,h*l+r*c,d*l+i,d*c-r*o,0,h*c-r*l,d*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,h=s+s,d=o+o,a=l+l,u=s*h,f=s*d,g=s*a,_=o*d,m=o*a,p=l*a,v=c*h,x=c*d,M=c*a,P=i.x,A=i.y,C=i.z;return r[0]=(1-(_+p))*P,r[1]=(f+M)*P,r[2]=(g-x)*P,r[3]=0,r[4]=(f-M)*A,r[5]=(1-(u+p))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+x)*C,r[9]=(m-v)*C,r[10]=(1-(u+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ns.set(r[0],r[1],r[2]).length();const o=ns.set(r[4],r[5],r[6]).length(),l=ns.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);const h=1/s,d=1/o,a=1/l;return Jn.elements[0]*=h,Jn.elements[1]*=h,Jn.elements[2]*=h,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=a,Jn.elements[9]*=a,Jn.elements[10]*=a,t.setFromRotationMatrix(Jn),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,o,l=Bi){const c=this.elements,h=2*s/(t-e),d=2*s/(i-r),a=(t+e)/(t-e),u=(i+r)/(i-r);let f,g;if(l===Bi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(l===xl)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=a,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=Bi){const c=this.elements,h=1/(t-e),d=1/(i-r),a=1/(o-s),u=(t+e)*h,f=(i+r)*d;let g,_;if(l===Bi)g=(o+s)*a,_=-2*a;else if(l===xl)g=s*a,_=-1*a;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ns=new R,Jn=new He,Bg=new R(0,0,0),zg=new R(1,1,1),$i=new R,ga=new R,In=new R,Ef=new He,Af=new Tr;class Ul{constructor(e=0,t=0,i=0,r=Ul.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],h=r[5],d=r[9],a=r[2],u=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-a,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-a,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-a,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ef.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ef,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Af.setFromEuler(this),this.setFromQuaternion(Af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ul.DEFAULT_ORDER="XYZ";class Wu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hg=0;const Rf=new R,is=new Tr,Ai=new He,_a=new R,oo=new R,Gg=new R,Vg=new Tr,Cf=new R(1,0,0),Pf=new R(0,1,0),Lf=new R(0,0,1),Wg={type:"added"},Xg={type:"removed"};class Tt extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new R,t=new Ul,i=new Tr,r=new R(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new it}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Cf,e)}rotateY(e){return this.rotateOnAxis(Pf,e)}rotateZ(e){return this.rotateOnAxis(Lf,e)}translateOnAxis(e,t){return Rf.copy(e).applyQuaternion(this.quaternion),this.position.add(Rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cf,e)}translateY(e){return this.translateOnAxis(Pf,e)}translateZ(e){return this.translateOnAxis(Lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_a.copy(e):_a.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(oo,_a,this.up):Ai.lookAt(_a,oo,this.up),this.quaternion.setFromRotationMatrix(Ai),r&&(Ai.extractRotation(r.matrixWorld),is.setFromRotationMatrix(Ai),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Wg)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,e,Gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Vg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++){const l=r[s];l.matrixWorldAutoUpdate===!0&&l.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const a=c[h];s(e.shapes,a)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),h=o(e.textures),d=o(e.images),a=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),a.length>0&&(i.shapes=a),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(l){const c=[];for(const h in l){const d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Tt.DEFAULT_UP=new R(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new R,Ri=new R,gc=new R,Ci=new R,rs=new R,ss=new R,If=new R,_c=new R,vc=new R,xc=new R;let va=!1;class Vn{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qn.subVectors(e,t),r.cross(Qn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qn.subVectors(r,t),Ri.subVectors(i,t),gc.subVectors(e,t);const o=Qn.dot(Qn),l=Qn.dot(Ri),c=Qn.dot(gc),h=Ri.dot(Ri),d=Ri.dot(gc),a=o*h-l*l;if(a===0)return s.set(0,0,0),null;const u=1/a,f=(h*c-l*d)*u,g=(o*d-l*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getUV(e,t,i,r,s,o,l,c){return va===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),va=!0),this.getInterpolation(e,t,i,r,s,o,l,c)}static getInterpolation(e,t,i,r,s,o,l,c){return this.getBarycoord(e,t,i,r,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ci.x),c.addScaledVector(o,Ci.y),c.addScaledVector(l,Ci.z),c)}static isFrontFacing(e,t,i,r){return Qn.subVectors(i,t),Ri.subVectors(e,t),Qn.cross(Ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),Qn.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Vn.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,r,s){return va===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),va=!0),Vn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}getInterpolation(e,t,i,r,s){return Vn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,l;rs.subVectors(r,i),ss.subVectors(s,i),_c.subVectors(e,i);const c=rs.dot(_c),h=ss.dot(_c);if(c<=0&&h<=0)return t.copy(i);vc.subVectors(e,r);const d=rs.dot(vc),a=ss.dot(vc);if(d>=0&&a<=d)return t.copy(r);const u=c*a-d*h;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(rs,o);xc.subVectors(e,s);const f=rs.dot(xc),g=ss.dot(xc);if(g>=0&&f<=g)return t.copy(s);const _=f*h-c*g;if(_<=0&&h>=0&&g<=0)return l=h/(h-g),t.copy(i).addScaledVector(ss,l);const m=d*g-f*a;if(m<=0&&a-d>=0&&f-g>=0)return If.subVectors(s,r),l=(a-d)/(a-d+(f-g)),t.copy(r).addScaledVector(If,l);const p=1/(m+_+u);return o=_*p,l=u*p,t.copy(i).addScaledVector(rs,o).addScaledVector(ss,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},xa={h:0,s:0,l:0};function yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=ft.workingColorSpace){if(e=Vu(e,1),t=jt(t,0,1),i=jt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yc(o,s,e+1/3),this.g=yc(o,s,e),this.b=yc(o,s,e-1/3)}return ft.toWorkingColorSpace(this,r),this}setStyle(e,t=At){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){const i=Vp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=lc(e.r),this.g=lc(e.g),this.b=lc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return ft.fromWorkingColorSpace(cn.copy(this),e),Math.round(jt(cn.r*255,0,255))*65536+Math.round(jt(cn.g*255,0,255))*256+Math.round(jt(cn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(cn.copy(this),t);const i=cn.r,r=cn.g,s=cn.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,h;const d=(l+o)/2;if(l===o)c=0,h=0;else{const a=o-l;switch(h=d<=.5?a/(o+l):a/(2-o-l),o){case i:c=(r-s)/a+(r<s?6:0);break;case r:c=(s-i)/a+2;break;case s:c=(i-r)/a+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=At){ft.fromWorkingColorSpace(cn.copy(this),e);const t=cn.r,i=cn.g,r=cn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(xa);const i=Po(Ji.h,xa.h,t),r=Po(Ji.s,xa.s,t),s=Po(Ji.l,xa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const cn=new be;be.NAMES=Vp;let qg=0;class Yn extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Rs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fu&&(i.blendSrc=this.blendSrc),this.blendDst!==du&&(i.blendDst=this.blendDst),this.blendEquation!==Fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ct extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new R,ya=new Z;class Mn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vu&&(e.usage=this.usage),e}}class Wp extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Xp extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ht extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let jg=0;const zn=new He,Mc=new Tt,os=new R,Dn=new yi,ao=new yi,Qt=new R;class Xt extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bp(e)?Xp:Wp)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ht(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];ao.setFromBufferAttribute(l),this.morphTargetsRelative?(Qt.addVectors(Dn.min,ao.min),Dn.expandByPoint(Qt),Qt.addVectors(Dn.max,ao.max),Dn.expandByPoint(Qt)):(Dn.expandByPoint(ao.min),Dn.expandByPoint(ao.max))}Dn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Qt));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)Qt.fromBufferAttribute(l,h),c&&(os.fromBufferAttribute(e,h),Qt.add(os)),r=Math.max(r,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.array,r=t.position.array,s=t.normal.array,o=t.uv.array,l=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*l),4));const c=this.getAttribute("tangent").array,h=[],d=[];for(let w=0;w<l;w++)h[w]=new R,d[w]=new R;const a=new R,u=new R,f=new R,g=new Z,_=new Z,m=new Z,p=new R,v=new R;function x(w,H,G){a.fromArray(r,w*3),u.fromArray(r,H*3),f.fromArray(r,G*3),g.fromArray(o,w*2),_.fromArray(o,H*2),m.fromArray(o,G*2),u.sub(a),f.sub(a),_.sub(g),m.sub(g);const ie=1/(_.x*m.y-m.x*_.y);isFinite(ie)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-_.y).multiplyScalar(ie),v.copy(f).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(ie),h[w].add(p),h[H].add(p),h[G].add(p),d[w].add(v),d[H].add(v),d[G].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let w=0,H=M.length;w<H;++w){const G=M[w],ie=G.start,I=G.count;for(let F=ie,W=ie+I;F<W;F+=3)x(i[F+0],i[F+1],i[F+2])}const P=new R,A=new R,C=new R,N=new R;function y(w){C.fromArray(s,w*3),N.copy(C);const H=h[w];P.copy(H),P.sub(C.multiplyScalar(C.dot(H))).normalize(),A.crossVectors(N,H);const ie=A.dot(d[w])<0?-1:1;c[w*4]=P.x,c[w*4+1]=P.y,c[w*4+2]=P.z,c[w*4+3]=ie}for(let w=0,H=M.length;w<H;++w){const G=M[w],ie=G.start,I=G.count;for(let F=ie,W=ie+I;F<W;F+=3)y(i[F+0]),y(i[F+1]),y(i[F+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new R,s=new R,o=new R,l=new R,c=new R,h=new R,d=new R,a=new R;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),d.subVectors(o,s),a.subVectors(r,s),d.cross(a),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),l.add(d),c.add(d),h.add(d),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=t.count;u<f;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,s),a.subVectors(r,s),d.cross(a),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(l,c){const h=l.array,d=l.itemSize,a=l.normalized,u=new h.constructor(c.length*d);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?f=c[_]*l.data.stride+l.offset:f=c[_]*d;for(let p=0;p<d;p++)u[g++]=h[f++]}return new Mn(u,d,a)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],h=e(c,i);t.setAttribute(l,h)}const s=this.morphAttributes;for(const l in s){const c=[],h=s[l];for(let d=0,a=h.length;d<a;d++){const u=h[d],f=e(u,i);c.push(f)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const h=i[c];e.data.attributes[c]=h.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let a=0,u=h.length;a<u;a++){const f=h[a];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const h in r){const d=r[h];this.setAttribute(h,d.clone(t))}const s=e.morphAttributes;for(const h in s){const d=[],a=s[h];for(let u=0,f=a.length;u<f;u++)d.push(a[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const a=o[h];this.addGroup(a.start,a.count,a.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Df=new He,Pr=new Jo,Ma=new Mi,Nf=new R,as=new R,ls=new R,cs=new R,bc=new R,ba=new R,Sa=new Z,wa=new Z,Ta=new Z,Uf=new R,Of=new R,Ff=new R,Ea=new R,Aa=new R;class ne extends Tt{constructor(e=new Xt,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){ba.set(0,0,0);for(let c=0,h=s.length;c<h;c++){const d=l[c],a=s[c];d!==0&&(bc.fromBufferAttribute(a,e),o?ba.addScaledVector(bc,d):ba.addScaledVector(bc.sub(t),d))}t.add(ba)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(s),Pr.copy(e.ray).recast(e.near),!(Ma.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Ma,Nf)===null||Pr.origin.distanceToSquared(Nf)>(e.far-e.near)**2))&&(Df.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Df),!(i.boundingBox!==null&&Pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,d=s.attributes.uv1,a=s.attributes.normal,u=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,P=x;M<P;M+=3){const A=l.getX(M),C=l.getX(M+1),N=l.getX(M+2);r=Ra(this,p,e,i,h,d,a,A,C,N),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=l.getX(m),x=l.getX(m+1),M=l.getX(m+2);r=Ra(this,o,e,i,h,d,a,v,x,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,P=x;M<P;M+=3){const A=M,C=M+1,N=M+2;r=Ra(this,p,e,i,h,d,a,A,C,N),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,x=m+1,M=m+2;r=Ra(this,o,e,i,h,d,a,v,x,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Yg(n,e,t,i,r,s,o,l){let c;if(e.side===Rn?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Wi,l),c===null)return null;Aa.copy(l),Aa.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Aa);return h<t.near||h>t.far?null:{distance:h,point:Aa.clone(),object:n}}function Ra(n,e,t,i,r,s,o,l,c,h){n.getVertexPosition(l,as),n.getVertexPosition(c,ls),n.getVertexPosition(h,cs);const d=Yg(n,e,t,i,as,ls,cs,Ea);if(d){r&&(Sa.fromBufferAttribute(r,l),wa.fromBufferAttribute(r,c),Ta.fromBufferAttribute(r,h),d.uv=Vn.getInterpolation(Ea,as,ls,cs,Sa,wa,Ta,new Z)),s&&(Sa.fromBufferAttribute(s,l),wa.fromBufferAttribute(s,c),Ta.fromBufferAttribute(s,h),d.uv1=Vn.getInterpolation(Ea,as,ls,cs,Sa,wa,Ta,new Z),d.uv2=d.uv1),o&&(Uf.fromBufferAttribute(o,l),Of.fromBufferAttribute(o,c),Ff.fromBufferAttribute(o,h),d.normal=Vn.getInterpolation(Ea,as,ls,cs,Uf,Of,Ff,new R),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const a={a:l,b:c,c:h,normal:new R,materialIndex:0};Vn.getNormal(as,ls,cs,a.normal),d.face=a}return d}class et extends Xt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],h=[],d=[],a=[];let u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(a,2));function g(_,m,p,v,x,M,P,A,C,N,y){const w=M/C,H=P/N,G=M/2,ie=P/2,I=A/2,F=C+1,W=N+1;let Y=0,X=0;const j=new R;for(let K=0;K<W;K++){const oe=K*H-ie;for(let ae=0;ae<F;ae++){const V=ae*w-G;j[_]=V*v,j[m]=oe*x,j[p]=I,h.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=A>0?1:-1,d.push(j.x,j.y,j.z),a.push(ae/C),a.push(1-K/N),Y+=1}}for(let K=0;K<N;K++)for(let oe=0;oe<C;oe++){const ae=u+oe+F*K,V=u+oe+F*(K+1),J=u+(oe+1)+F*(K+1),de=u+(oe+1)+F*K;c.push(ae,V,de),c.push(V,J,de),X+=6}l.addGroup(f,X,y),f+=X,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new et(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Hs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=Hs(n[t]);for(const r in i)e[r]=i[r]}return e}function Kg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qp(n){return n.getRenderTarget()===null?n.outputColorSpace:ft.workingColorSpace}const zi={clone:Hs,merge:vn};var Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=Kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class jp extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class yn extends jp{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Co*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const us=-90,hs=1;class Jg extends Tt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new yn(us,hs,e,t);r.layers=this.layers,this.add(r);const s=new yn(us,hs,e,t);s.layers=this.layers,this.add(s);const o=new yn(us,hs,e,t);o.layers=this.layers,this.add(o);const l=new yn(us,hs,e,t);l.layers=this.layers,this.add(l);const c=new yn(us,hs,e,t);c.layers=this.layers,this.add(c);const h=new yn(us,hs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,c]=t;for(const h of t)this.remove(h);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,h,d]=this.children,a=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(a,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yp extends nn{constructor(e,t,i,r,s,o,l,c,h,d){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,i,r,s,o,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qg extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];t.encoding!==void 0&&(Lo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Gr?At:jn),this.texture=new Yp(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new et(5,5,5),s=new tn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:hn});s.uniforms.tEquirect.value=t;const o=new ne(r,s),l=t.minFilter;return t.minFilter===Xr&&(t.minFilter=fn),new Jg(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Sc=new R,e_=new R,t_=new it;class sr{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Sc.subVectors(i,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||t_.getNormalMatrix(e),r=this.coplanarPoint(Sc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Lr=new Mi,Ca=new R;class Xu{constructor(e=new sr,t=new sr,i=new sr,r=new sr,s=new sr,o=new sr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi){const i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],a=r[6],u=r[7],f=r[8],g=r[9],_=r[10],m=r[11],p=r[12],v=r[13],x=r[14],M=r[15];if(i[0].setComponents(c-s,u-h,m-f,M-p).normalize(),i[1].setComponents(c+s,u+h,m+f,M+p).normalize(),i[2].setComponents(c+o,u+d,m+g,M+v).normalize(),i[3].setComponents(c-o,u-d,m-g,M-v).normalize(),i[4].setComponents(c-l,u-a,m-_,M-x).normalize(),t===Bi)i[5].setComponents(c+l,u+a,m+_,M+x).normalize();else if(t===xl)i[5].setComponents(l,a,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){return Lr.center.set(0,0,0),Lr.radius=.7071067811865476,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ca.x=r.normal.x>0?e.max.x:e.min.x,Ca.y=r.normal.y>0?e.max.y:e.min.y,Ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function n_(n,e){const t=e.isWebGL2,i=new WeakMap;function r(h,d){const a=h.array,u=h.usage,f=a.byteLength,g=n.createBuffer();n.bindBuffer(d,g),n.bufferData(d,a,u),h.onUploadCallback();let _;if(a instanceof Float32Array)_=n.FLOAT;else if(a instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(a instanceof Int16Array)_=n.SHORT;else if(a instanceof Uint32Array)_=n.UNSIGNED_INT;else if(a instanceof Int32Array)_=n.INT;else if(a instanceof Int8Array)_=n.BYTE;else if(a instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:g,type:_,bytesPerElement:a.BYTES_PER_ELEMENT,version:h.version,size:f}}function s(h,d,a){const u=d.array,f=d._updateRange,g=d.updateRanges;if(n.bindBuffer(a,h),f.count===-1&&g.length===0&&n.bufferSubData(a,0,u),g.length!==0){for(let _=0,m=g.length;_<m;_++){const p=g[_];t?n.bufferSubData(a,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(a,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}d.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(a,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(a,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),d.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=i.get(h);d&&(n.deleteBuffer(d.buffer),i.delete(h))}function c(h,d){if(h.isGLBufferAttribute){const u=i.get(h);(!u||u.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);const a=i.get(h);if(a===void 0)i.set(h,r(h,d));else if(a.version<h.version){if(a.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(a.buffer,h,d),a.version=h.version}}return{get:o,remove:l,update:c}}class Zs extends Xt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,d=c+1,a=e/l,u=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const v=p*u-o;for(let x=0;x<h;x++){const M=x*a-s;g.push(M,-v,0),_.push(0,0,1),m.push(x/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<l;v++){const x=v+h*p,M=v+h*(p+1),P=v+1+h*(p+1),A=v+1+h*p;f.push(x,M,A),f.push(M,P,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.widthSegments,e.heightSegments)}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,u_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,f_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,d_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,E_=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,A_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,R_=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,U_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W_=`#ifdef USE_GRADIENTMAP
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
}`,X_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K_=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Z_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,$_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,nv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,iv=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,uv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_v=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,vv=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,yv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Hv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Wv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kv=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$v=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,cx=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,ux=`#define DISTANCE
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
}`,hx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,vx=`#define LAMBERT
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
}`,xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,yx=`#define MATCAP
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
}`,Mx=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bx=`#define NORMAL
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
}`,Sx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wx=`#define PHONG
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
}`,Tx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ex=`#define STANDARD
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
}`,Ax=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Rx=`#define TOON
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
}`,Cx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ix=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Dx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Nx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Ux=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ze={alphahash_fragment:i_,alphahash_pars_fragment:r_,alphamap_fragment:s_,alphamap_pars_fragment:o_,alphatest_fragment:a_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:u_,batching_pars_vertex:h_,batching_vertex:f_,begin_vertex:d_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:__,clipping_planes_fragment:v_,clipping_planes_pars_fragment:x_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:M_,color_fragment:b_,color_pars_fragment:S_,color_pars_vertex:w_,color_vertex:T_,common:E_,cube_uv_reflection_fragment:A_,defaultnormal_vertex:R_,displacementmap_pars_vertex:C_,displacementmap_vertex:P_,emissivemap_fragment:L_,emissivemap_pars_fragment:I_,colorspace_fragment:D_,colorspace_pars_fragment:N_,envmap_fragment:U_,envmap_common_pars_fragment:O_,envmap_pars_fragment:F_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:Z_,envmap_vertex:B_,fog_vertex:z_,fog_pars_vertex:H_,fog_fragment:G_,fog_pars_fragment:V_,gradientmap_pars_fragment:W_,lightmap_fragment:X_,lightmap_pars_fragment:q_,lights_lambert_fragment:j_,lights_lambert_pars_fragment:Y_,lights_pars_begin:K_,lights_toon_fragment:$_,lights_toon_pars_fragment:J_,lights_phong_fragment:Q_,lights_phong_pars_fragment:ev,lights_physical_fragment:tv,lights_physical_pars_fragment:nv,lights_fragment_begin:iv,lights_fragment_maps:rv,lights_fragment_end:sv,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:uv,map_pars_fragment:hv,map_particle_fragment:fv,map_particle_pars_fragment:dv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphcolor_vertex:gv,morphnormal_vertex:_v,morphtarget_pars_vertex:vv,morphtarget_vertex:xv,normal_fragment_begin:yv,normal_fragment_maps:Mv,normal_pars_fragment:bv,normal_pars_vertex:Sv,normal_vertex:wv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Cv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Iv,project_vertex:Dv,dithering_fragment:Nv,dithering_pars_fragment:Uv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:kv,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:Hv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Wv,skinnormal_vertex:Xv,specularmap_fragment:qv,specularmap_pars_fragment:jv,tonemapping_fragment:Yv,tonemapping_pars_fragment:Kv,transmission_fragment:Zv,transmission_pars_fragment:$v,uv_pars_fragment:Jv,uv_pars_vertex:Qv,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:rx,backgroundCube_frag:sx,cube_vert:ox,cube_frag:ax,depth_vert:lx,depth_frag:cx,distanceRGBA_vert:ux,distanceRGBA_frag:hx,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:vx,meshlambert_frag:xx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:bx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ex,meshphysical_frag:Ax,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Px,points_frag:Lx,shadow_vert:Ix,shadow_frag:Dx,sprite_vert:Nx,sprite_frag:Ux},ce={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},mi={basic:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:vn([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:vn([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:vn([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new be(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:vn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:vn([ce.points,ce.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:vn([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:vn([ce.common,ce.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:vn([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:vn([ce.sprite,ce.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:vn([ce.common,ce.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:vn([ce.lights,ce.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};mi.physical={uniforms:vn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const Pa={r:0,b:0,g:0};function Ox(n,e,t,i,r,s,o){const l=new be(0);let c=s===!0?0:1,h,d,a=null,u=0,f=null;function g(m,p){let v=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(l,c):x&&x.isColor&&(_(x,1),v=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Dl)?(d===void 0&&(d=new ne(new et(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Hs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,d.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,(a!==x||u!==x.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,a=x,u=x.version,f=n.toneMapping),d.layers.enableAll(),m.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new ne(new Zs(2,2),new tn({name:"BackgroundMaterial",uniforms:Hs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ft.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(a!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,a=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function _(m,p){m.getRGB(Pa,qp(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,p,o)}return{getClearColor:function(){return l},setClearColor:function(m,p=1){l.set(m),c=p,_(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(l,c)},render:g}}function Fx(n,e,t,i){const r=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,l={},c=m(null);let h=c,d=!1;function a(I,F,W,Y,X){let j=!1;if(o){const K=_(Y,W,F);h!==K&&(h=K,f(h.object)),j=p(I,Y,W,X),j&&v(I,Y,W,X)}else{const K=F.wireframe===!0;(h.geometry!==Y.id||h.program!==W.id||h.wireframe!==K)&&(h.geometry=Y.id,h.program=W.id,h.wireframe=K,j=!0)}X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(j||d)&&(d=!1,N(I,F,W,Y),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function u(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function f(I){return i.isWebGL2?n.bindVertexArray(I):s.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):s.deleteVertexArrayOES(I)}function _(I,F,W){const Y=W.wireframe===!0;let X=l[I.id];X===void 0&&(X={},l[I.id]=X);let j=X[F.id];j===void 0&&(j={},X[F.id]=j);let K=j[Y];return K===void 0&&(K=m(u()),j[Y]=K),K}function m(I){const F=[],W=[],Y=[];for(let X=0;X<r;X++)F[X]=0,W[X]=0,Y[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:Y,object:I,attributes:{},index:null}}function p(I,F,W,Y){const X=h.attributes,j=F.attributes;let K=0;const oe=W.getAttributes();for(const ae in oe)if(oe[ae].location>=0){const J=X[ae];let de=j[ae];if(de===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(de=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(de=I.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;K++}return h.attributesNum!==K||h.index!==Y}function v(I,F,W,Y){const X={},j=F.attributes;let K=0;const oe=W.getAttributes();for(const ae in oe)if(oe[ae].location>=0){let J=j[ae];J===void 0&&(ae==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),ae==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));const de={};de.attribute=J,J&&J.data&&(de.data=J.data),X[ae]=de,K++}h.attributes=X,h.attributesNum=K,h.index=Y}function x(){const I=h.newAttributes;for(let F=0,W=I.length;F<W;F++)I[F]=0}function M(I){P(I,0)}function P(I,F){const W=h.newAttributes,Y=h.enabledAttributes,X=h.attributeDivisors;W[I]=1,Y[I]===0&&(n.enableVertexAttribArray(I),Y[I]=1),X[I]!==F&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),X[I]=F)}function A(){const I=h.newAttributes,F=h.enabledAttributes;for(let W=0,Y=F.length;W<Y;W++)F[W]!==I[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function C(I,F,W,Y,X,j,K){K===!0?n.vertexAttribIPointer(I,F,W,X,j):n.vertexAttribPointer(I,F,W,Y,X,j)}function N(I,F,W,Y){if(i.isWebGL2===!1&&(I.isInstancedMesh||Y.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const X=Y.attributes,j=W.getAttributes(),K=F.defaultAttributeValues;for(const oe in j){const ae=j[oe];if(ae.location>=0){let V=X[oe];if(V===void 0&&(oe==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),oe==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){const J=V.normalized,de=V.itemSize,Pe=t.get(V);if(Pe===void 0)continue;const Ce=Pe.buffer,Xe=Pe.type,Ye=Pe.bytesPerElement,ke=i.isWebGL2===!0&&(Xe===n.INT||Xe===n.UNSIGNED_INT||V.gpuType===Rp);if(V.isInterleavedBufferAttribute){const at=V.data,U=at.stride,pn=V.offset;if(at.isInstancedInterleavedBuffer){for(let Ie=0;Ie<ae.locationSize;Ie++)P(ae.location+Ie,at.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ie=0;Ie<ae.locationSize;Ie++)M(ae.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Ie=0;Ie<ae.locationSize;Ie++)C(ae.location+Ie,de/ae.locationSize,Xe,J,U*Ye,(pn+de/ae.locationSize*Ie)*Ye,ke)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<ae.locationSize;at++)P(ae.location+at,V.meshPerAttribute);I.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<ae.locationSize;at++)M(ae.location+at);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let at=0;at<ae.locationSize;at++)C(ae.location+at,de/ae.locationSize,Xe,J,de*Ye,de/ae.locationSize*at*Ye,ke)}}else if(K!==void 0){const J=K[oe];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(ae.location,J);break;case 3:n.vertexAttrib3fv(ae.location,J);break;case 4:n.vertexAttrib4fv(ae.location,J);break;default:n.vertexAttrib1fv(ae.location,J)}}}}A()}function y(){G();for(const I in l){const F=l[I];for(const W in F){const Y=F[W];for(const X in Y)g(Y[X].object),delete Y[X];delete F[W]}delete l[I]}}function w(I){if(l[I.id]===void 0)return;const F=l[I.id];for(const W in F){const Y=F[W];for(const X in Y)g(Y[X].object),delete Y[X];delete F[W]}delete l[I.id]}function H(I){for(const F in l){const W=l[F];if(W[I.id]===void 0)continue;const Y=W[I.id];for(const X in Y)g(Y[X].object),delete Y[X];delete W[I.id]}}function G(){ie(),d=!0,h!==c&&(h=c,f(h.object))}function ie(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:a,reset:G,resetDefaultState:ie,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfProgram:H,initAttributes:x,enableAttribute:M,disableUnusedAttributes:A}}function kx(n,e,t,i){const r=i.isWebGL2;let s;function o(d){s=d}function l(d,a){n.drawArrays(s,d,a),t.update(a,s,1)}function c(d,a,u){if(u===0)return;let f,g;if(r)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,d,a,u),t.update(a,s,u)}function h(d,a,u){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(d[g],a[g]);else{f.multiDrawArraysWEBGL(s,d,0,a,0,u);let g=0;for(let _=0;_<u;_++)g+=a[_];t.update(g,s,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bx(n,e,t){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let l=t.precision!==void 0?t.precision:"highp";const c=s(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);const h=o||e.has("WEBGL_draw_buffers"),d=t.logarithmicDepthBuffer===!0,a=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,M=o||e.has("OES_texture_float"),P=x&&M,A=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:h,getMaxAnisotropy:r,getMaxPrecision:s,precision:l,logarithmicDepthBuffer:d,maxTextures:a,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:P,maxSamples:A}}function zx(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new sr,l=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(a,u){const f=a.length!==0||u||i!==0||r;return r=u,i=a.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(a,u){t=d(a,u,0)},this.setState=function(a,u,f){const g=a.clippingPlanes,_=a.clipIntersection,m=a.clipShadows,p=n.get(a);if(!r||g===null||g.length===0||s&&!m)s?d(null):h();else{const v=s?0:i,x=v*4;let M=p.clippingState||null;c.value=M,M=d(g,u,x,f);for(let P=0;P!==x;++P)M[P]=t[P];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(a,u,f,g){const _=a!==null?a.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,v=u.matrixWorldInverse;l.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==_;++x,M+=4)o.copy(a[x]).applyMatrix4(v,l),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Hx(n){let e=new WeakMap;function t(o,l){return l===pu?o.mapping=Fs:l===mu&&(o.mapping=ks),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===pu||l===mu)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new Qg(c.height/2);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Ol extends jp{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ss=4,kf=[.125,.215,.35,.446,.526,.582],Fr=20,wc=new Ol,Bf=new be;let Tc=null,Ec=0,Ac=0;const Or=(1+Math.sqrt(5))/2,fs=1/Or,zf=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Or,fs),new R(0,Or,-fs),new R(fs,0,Or),new R(-fs,0,Or),new R(Or,fs,0),new R(-Or,fs,0)];class Hf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Tc,Ec,Ac),e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Tc=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Ac=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:li,format:qn,colorSpace:rn,depthBuffer:!1},r=Gf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gx(s)),this._blurMaterial=Vx(s,e,t)}return r}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,wc)}_sceneToCubeUV(e,t,i,r){const l=new yn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,a=d.autoClear,u=d.toneMapping;d.getClearColor(Bf),d.toneMapping=pr,d.autoClear=!1;const f=new ct({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),g=new ne(new et,f);let _=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,_=!0):(f.color.copy(Bf),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(l.up.set(0,c[p],0),l.lookAt(h[p],0,0)):v===1?(l.up.set(0,0,c[p]),l.lookAt(0,h[p],0)):(l.up.set(0,c[p],0),l.lookAt(0,0,h[p]));const x=this._cubeSize;La(r,v*x,p>2?x:0,x,x),d.setRenderTarget(r),_&&d.render(g,l),d.render(e,l)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=a,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Fs||e.mapping===ks;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;La(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,wc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=zf[(r-1)%zf.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,a=new ne(this._lodPlanes[r],h),u=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Fr-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):Fr;m>Fr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fr}`);const p=[];let v=0;for(let C=0;C<Fr;++C){const N=C/_,y=Math.exp(-N*N/2);p.push(y),C===0?v+=y:C<m&&(v+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",l&&(u.poleAxis.value=l);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;const M=this._sizeLods[r],P=3*M*(r>x-Ss?r-x+Ss:0),A=4*(this._cubeSize-M);La(t,P,A,3*M,2*M),c.setRenderTarget(t),c.render(a,wc)}}function Gx(n){const e=[],t=[],i=[];let r=n;const s=n-Ss+1+kf.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);t.push(l);let c=1/l;o>n-Ss?c=kf[o-n+Ss-1]:o===0&&(c=0),i.push(c);const h=1/(l-2),d=-h,a=1+h,u=[d,d,a,d,a,a,d,d,a,a,d,a],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),x=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,N=A>2?0:-1,y=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];v.set(y,_*g*A),x.set(u,m*g*A);const w=[A,A,A,A,A,A];M.set(w,p*g*A)}const P=new Xt;P.setAttribute("position",new Mn(v,_)),P.setAttribute("uv",new Mn(x,m)),P.setAttribute("faceIndex",new Mn(M,p)),e.push(P),r>Ss&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Gf(n,e,t){const i=new Cn(n,e,t);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Vx(n,e,t){const i=new Float32Array(Fr),r=new R(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Fr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Vf(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function Wf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hn,depthTest:!1,depthWrite:!1})}function qu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wx(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,h=c===pu||c===mu,d=c===Fs||c===ks;if(h||d)if(l.isRenderTargetTexture&&l.needsPMREMUpdate===!0){l.needsPMREMUpdate=!1;let a=e.get(l);return t===null&&(t=new Hf(n)),a=h?t.fromEquirectangular(l,a):t.fromCubemap(l,a),e.set(l,a),a.texture}else{if(e.has(l))return e.get(l).texture;{const a=l.image;if(h&&a&&a.height>0||d&&a&&r(a)){t===null&&(t=new Hf(n));const u=h?t.fromEquirectangular(l):t.fromCubemap(l);return e.set(l,u),l.addEventListener("dispose",s),u.texture}else return null}}}return l}function r(l){let c=0;const h=6;for(let d=0;d<h;d++)l[d]!==void 0&&c++;return c===h}function s(l){const c=l.target;c.removeEventListener("dispose",s);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Xx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const r=t(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function qx(n,e,t,i){const r={},s=new WeakMap;function o(a){const u=a.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}u.removeEventListener("dispose",o),delete r[u.id];const f=s.get(u);f&&(e.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function l(a,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function c(a){const u=a.attributes;for(const g in u)e.update(u[g],n.ARRAY_BUFFER);const f=a.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function h(a){const u=[],f=a.index,g=a.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let x=0,M=v.length;x<M;x+=3){const P=v[x+0],A=v[x+1],C=v[x+2];u.push(P,A,A,C,C,P)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,M=v.length/3-1;x<M;x+=3){const P=x+0,A=x+1,C=x+2;u.push(P,A,A,C,C,P)}}else return;const m=new(Bp(u)?Xp:Wp)(u,1);m.version=_;const p=s.get(a);p&&e.remove(p),s.set(a,m)}function d(a){const u=s.get(a);if(u){const f=a.index;f!==null&&u.version<f.version&&h(a)}else h(a);return s.get(a)}return{get:l,update:c,getWireframeAttribute:d}}function jx(n,e,t,i){const r=i.isWebGL2;let s;function o(f){s=f}let l,c;function h(f){l=f.type,c=f.bytesPerElement}function d(f,g){n.drawElements(s,g,l,f*c),t.update(g,s,1)}function a(f,g,_){if(_===0)return;let m,p;if(r)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,l,f*c,_),t.update(g,s,_)}function u(f,g,_){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,l,f,0,_);let p=0;for(let v=0;v<_;v++)p+=g[v];t.update(p,s,1)}}this.setMode=o,this.setIndex=h,this.render=d,this.renderInstances=a,this.renderMultiDraw=u}function Yx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Kx(n,e){return n[0]-e[0]}function Zx(n,e){return Math.abs(e[1])-Math.abs(n[1])}function $x(n,e,t){const i={},r=new Float32Array(8),s=new WeakMap,o=new yt,l=[];for(let h=0;h<8;h++)l[h]=[h,0];function c(h,d,a){const u=h.morphTargetInfluences;if(e.isWebGL2===!0){const g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let m=s.get(d);if(m===void 0||m.count!==_){let F=function(){ie.dispose(),s.delete(d),d.removeEventListener("dispose",F)};var f=F;m!==void 0&&m.texture.dispose();const x=d.morphAttributes.position!==void 0,M=d.morphAttributes.normal!==void 0,P=d.morphAttributes.color!==void 0,A=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let y=0;x===!0&&(y=1),M===!0&&(y=2),P===!0&&(y=3);let w=d.attributes.position.count*y,H=1;w>e.maxTextureSize&&(H=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const G=new Float32Array(w*H*4*_),ie=new Gp(G,w,H,_);ie.type=ki,ie.needsUpdate=!0;const I=y*4;for(let W=0;W<_;W++){const Y=A[W],X=C[W],j=N[W],K=w*H*4*W;for(let oe=0;oe<Y.count;oe++){const ae=oe*I;x===!0&&(o.fromBufferAttribute(Y,oe),G[K+ae+0]=o.x,G[K+ae+1]=o.y,G[K+ae+2]=o.z,G[K+ae+3]=0),M===!0&&(o.fromBufferAttribute(X,oe),G[K+ae+4]=o.x,G[K+ae+5]=o.y,G[K+ae+6]=o.z,G[K+ae+7]=0),P===!0&&(o.fromBufferAttribute(j,oe),G[K+ae+8]=o.x,G[K+ae+9]=o.y,G[K+ae+10]=o.z,G[K+ae+11]=j.itemSize===4?o.w:1)}}m={count:_,texture:ie,size:new Z(w,H)},s.set(d,m),d.addEventListener("dispose",F)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];const v=d.morphTargetsRelative?1:1-p;a.getUniforms().setValue(n,"morphTargetBaseInfluence",v),a.getUniforms().setValue(n,"morphTargetInfluences",u),a.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const g=u===void 0?0:u.length;let _=i[d.id];if(_===void 0||_.length!==g){_=[];for(let M=0;M<g;M++)_[M]=[M,0];i[d.id]=_}for(let M=0;M<g;M++){const P=_[M];P[0]=M,P[1]=u[M]}_.sort(Zx);for(let M=0;M<8;M++)M<g&&_[M][1]?(l[M][0]=_[M][0],l[M][1]=_[M][1]):(l[M][0]=Number.MAX_SAFE_INTEGER,l[M][1]=0);l.sort(Kx);const m=d.morphAttributes.position,p=d.morphAttributes.normal;let v=0;for(let M=0;M<8;M++){const P=l[M],A=P[0],C=P[1];A!==Number.MAX_SAFE_INTEGER&&C?(m&&d.getAttribute("morphTarget"+M)!==m[A]&&d.setAttribute("morphTarget"+M,m[A]),p&&d.getAttribute("morphNormal"+M)!==p[A]&&d.setAttribute("morphNormal"+M,p[A]),r[M]=C,v+=C):(m&&d.hasAttribute("morphTarget"+M)===!0&&d.deleteAttribute("morphTarget"+M),p&&d.hasAttribute("morphNormal"+M)===!0&&d.deleteAttribute("morphNormal"+M),r[M]=0)}const x=d.morphTargetsRelative?1:1-v;a.getUniforms().setValue(n,"morphTargetBaseInfluence",x),a.getUniforms().setValue(n,"morphTargetInfluences",r)}}return{update:c}}function Jx(n,e,t,i){let r=new WeakMap;function s(c){const h=i.render.frame,d=c.geometry,a=e.get(c,d);if(r.get(a)!==h&&(e.update(a),r.set(a,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return a}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}class Fl extends nn{constructor(e,t,i,r,s,o,l,c,h,d){if(d=d!==void 0?d:Hr,d!==Hr&&d!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Hr&&(i=cr),i===void 0&&d===qr&&(i=gr),super(null,r,s,o,l,c,d,i,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:Vt,this.minFilter=c!==void 0?c:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Zp=new nn,$p=new Fl(1,1);$p.compareFunction=kp;const Jp=new Gp,Qp=new Fg,em=new Yp,Xf=[],qf=[],jf=new Float32Array(16),Yf=new Float32Array(9),Kf=new Float32Array(4);function $s(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Xf[r];if(s===void 0&&(s=new Float32Array(r),Xf[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Qx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ey(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function ty(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function ny(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function iy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;Kf.set(i),n.uniformMatrix2fv(this.addr,!1,Kf),Kt(t,i)}}function ry(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;Yf.set(i),n.uniformMatrix3fv(this.addr,!1,Yf),Kt(t,i)}}function sy(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Kt(t,i)}}function oy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ay(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function ly(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function cy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function uy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function hy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function fy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function dy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function py(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);const s=this.type===n.SAMPLER_2D_SHADOW?$p:Zp;t.setTexture2D(e||s,r)}function my(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qp,r)}function gy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||em,r)}function _y(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Jp,r)}function vy(n){switch(n){case 5126:return Qx;case 35664:return ey;case 35665:return ty;case 35666:return ny;case 35674:return iy;case 35675:return ry;case 35676:return sy;case 5124:case 35670:return oy;case 35667:case 35671:return ay;case 35668:case 35672:return ly;case 35669:case 35673:return cy;case 5125:return uy;case 36294:return hy;case 36295:return fy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return py;case 35679:case 36299:case 36307:return my;case 35680:case 36300:case 36308:case 36293:return gy;case 36289:case 36303:case 36311:case 36292:return _y}}function xy(n,e){n.uniform1fv(this.addr,e)}function yy(n,e){const t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function My(n,e){const t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function by(n,e){const t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function Sy(n,e){const t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wy(n,e){const t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ty(n,e){const t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ey(n,e){n.uniform1iv(this.addr,e)}function Ay(n,e){n.uniform2iv(this.addr,e)}function Ry(n,e){n.uniform3iv(this.addr,e)}function Cy(n,e){n.uniform4iv(this.addr,e)}function Py(n,e){n.uniform1uiv(this.addr,e)}function Ly(n,e){n.uniform2uiv(this.addr,e)}function Iy(n,e){n.uniform3uiv(this.addr,e)}function Dy(n,e){n.uniform4uiv(this.addr,e)}function Ny(n,e,t){const i=this.cache,r=e.length,s=kl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zp,s[o])}function Uy(n,e,t){const i=this.cache,r=e.length,s=kl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Qp,s[o])}function Oy(n,e,t){const i=this.cache,r=e.length,s=kl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||em,s[o])}function Fy(n,e,t){const i=this.cache,r=e.length,s=kl(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),Kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Jp,s[o])}function ky(n){switch(n){case 5126:return xy;case 35664:return yy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return wy;case 35676:return Ty;case 5124:case 35670:return Ey;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Ly;case 36295:return Iy;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Oy;case 36289:case 36303:case 36311:case 36292:return Fy}}class By{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vy(t.type)}}class zy{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ky(t.type)}}class Hy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const Rc=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function Gy(n,e,t){const i=n.name,r=i.length;for(Rc.lastIndex=0;;){const s=Rc.exec(i),o=Rc.lastIndex;let l=s[1];const c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&o+2===r){Zf(t,h===void 0?new By(l,n,e):new zy(l,n,e));break}else{let a=t.map[l];a===void 0&&(a=new Hy(l),Zf(t,a)),t=a}}}class ll{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Gy(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function $f(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Vy=37297;let Wy=0;function Xy(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}function qy(n){const e=ft.getPrimaries(ft.workingColorSpace),t=ft.getPrimaries(n);let i;switch(e===t?i="":e===vl&&t===_l?i="LinearDisplayP3ToLinearSRGB":e===_l&&t===vl&&(i="LinearSRGBToLinearDisplayP3"),n){case rn:case Nl:return[i,"LinearTransferOETF"];case At:case Gu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Jf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Xy(n.getShaderSource(e),o)}else return r}function jy(n,e){const t=qy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Yy(n,e){let t;switch(e){case bp:t="Linear";break;case Sp:t="Reinhard";break;case wp:t="OptimizedCineon";break;case Bu:t="ACESFilmic";break;case Tp:t="AgX";break;case Z0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Ky(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ws).join(`
`)}function Zy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ws).join(`
`)}function $y(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Jy(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function ws(n){return n!==""}function Qf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ed(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(Qy,tM)}const eM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tM(n,e){let t=Ze[e];if(t===void 0){const i=eM.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}const nM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function td(n){return n.replace(nM,iM)}function iM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nd(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function rM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function sM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fs:case ks:e="ENVMAP_TYPE_CUBE";break;case Dl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function oM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ks:e="ENVMAP_MODE_REFRACTION";break}return e}function aM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mp:e="ENVMAP_BLENDING_MULTIPLY";break;case Y0:e="ENVMAP_BLENDING_MIX";break;case K0:e="ENVMAP_BLENDING_ADD";break}return e}function lM(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function cM(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=rM(t),h=sM(t),d=oM(t),a=aM(t),u=lM(t),f=t.isWebGL2?"":Ky(t),g=Zy(t),_=$y(s),m=r.createProgram();let p,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ws).join(`
`),v.length>0&&(v+=`
`)):(p=[nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ws).join(`
`),v=[f,nd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+a:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?Ze.tonemapping_pars_fragment:"",t.toneMapping!==pr?Yy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,jy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ws).join(`
`)),o=Mu(o),o=Qf(o,t),o=ed(o,t),l=Mu(l),l=Qf(l,t),l=ed(l,t),o=td(o),l=td(l),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const M=x+p+o,P=x+v+l,A=$f(r,r.VERTEX_SHADER,M),C=$f(r,r.FRAGMENT_SHADER,P);r.attachShader(m,A),r.attachShader(m,C),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function N(G){if(n.debug.checkShaderErrors){const ie=r.getProgramInfoLog(m).trim(),I=r.getShaderInfoLog(A).trim(),F=r.getShaderInfoLog(C).trim();let W=!0,Y=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,A,C);else{const X=Jf(r,A,"vertex"),j=Jf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Program Info Log: `+ie+`
`+X+`
`+j)}else ie!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ie):(I===""||F==="")&&(Y=!1);Y&&(G.diagnostics={runnable:W,programLog:ie,vertexShader:{log:I,prefix:p},fragmentShader:{log:F,prefix:v}})}r.deleteShader(A),r.deleteShader(C),y=new ll(r,m),w=Jy(r,m)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(m,Vy)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=C,this}let uM=0;class hM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fM(e),t.set(e,i)),i}}class fM{constructor(e){this.id=uM++,this.code=e,this.usedTimes=0}}function dM(n,e,t,i,r,s,o){const l=new Wu,c=new hM,h=[],d=r.isWebGL2,a=r.logarithmicDepthBuffer,u=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return y===0?"uv":`uv${y}`}function m(y,w,H,G,ie){const I=G.fog,F=ie.geometry,W=y.isMeshStandardMaterial?G.environment:null,Y=(y.isMeshStandardMaterial?t:e).get(y.envMap||W),X=Y&&Y.mapping===Dl?Y.image.height:null,j=g[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,oe=K!==void 0?K.length:0;let ae=0;F.morphAttributes.position!==void 0&&(ae=1),F.morphAttributes.normal!==void 0&&(ae=2),F.morphAttributes.color!==void 0&&(ae=3);let V,J,de,Pe;if(j){const mn=mi[j];V=mn.vertexShader,J=mn.fragmentShader}else V=y.vertexShader,J=y.fragmentShader,c.update(y),de=c.getVertexShaderID(y),Pe=c.getFragmentShaderID(y);const Ce=n.getRenderTarget(),Xe=ie.isInstancedMesh===!0,Ye=ie.isBatchedMesh===!0,ke=!!y.map,at=!!y.matcap,U=!!Y,pn=!!y.aoMap,Ie=!!y.lightMap,Ve=!!y.bumpMap,Se=!!y.normalMap,Rt=!!y.displacementMap,$e=!!y.emissiveMap,T=!!y.metalnessMap,b=!!y.roughnessMap,k=y.anisotropy>0,re=y.clearcoat>0,ee=y.iridescence>0,se=y.sheen>0,Ee=y.transmission>0,fe=k&&!!y.anisotropyMap,xe=re&&!!y.clearcoatMap,Oe=re&&!!y.clearcoatNormalMap,Je=re&&!!y.clearcoatRoughnessMap,Q=ee&&!!y.iridescenceMap,_t=ee&&!!y.iridescenceThicknessMap,rt=se&&!!y.sheenColorMap,Ge=se&&!!y.sheenRoughnessMap,Le=!!y.specularMap,ye=!!y.specularColorMap,Ke=!!y.specularIntensityMap,pt=Ee&&!!y.transmissionMap,Lt=Ee&&!!y.thicknessMap,tt=!!y.gradientMap,le=!!y.alphaMap,L=y.alphaTest>0,ue=!!y.alphaHash,he=!!y.extensions,Be=!!F.attributes.uv1,De=!!F.attributes.uv2,Mt=!!F.attributes.uv3;let bt=pr;return y.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(bt=n.toneMapping),{isWebGL2:d,shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:J,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:Pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ye,instancing:Xe,instancingColor:Xe&&ie.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:rn,map:ke,matcap:at,envMap:U,envMapMode:U&&Y.mapping,envMapCubeUVHeight:X,aoMap:pn,lightMap:Ie,bumpMap:Ve,normalMap:Se,displacementMap:u&&Rt,emissiveMap:$e,normalMapObjectSpace:Se&&y.normalMapType===cg,normalMapTangentSpace:Se&&y.normalMapType===Hu,metalnessMap:T,roughnessMap:b,anisotropy:k,anisotropyMap:fe,clearcoat:re,clearcoatMap:xe,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Je,iridescence:ee,iridescenceMap:Q,iridescenceThicknessMap:_t,sheen:se,sheenColorMap:rt,sheenRoughnessMap:Ge,specularMap:Le,specularColorMap:ye,specularIntensityMap:Ke,transmission:Ee,transmissionMap:pt,thicknessMap:Lt,gradientMap:tt,opaque:y.transparent===!1&&y.blending===Rs,alphaMap:le,alphaTest:L,alphaHash:ue,combine:y.combine,mapUv:ke&&_(y.map.channel),aoMapUv:pn&&_(y.aoMap.channel),lightMapUv:Ie&&_(y.lightMap.channel),bumpMapUv:Ve&&_(y.bumpMap.channel),normalMapUv:Se&&_(y.normalMap.channel),displacementMapUv:Rt&&_(y.displacementMap.channel),emissiveMapUv:$e&&_(y.emissiveMap.channel),metalnessMapUv:T&&_(y.metalnessMap.channel),roughnessMapUv:b&&_(y.roughnessMap.channel),anisotropyMapUv:fe&&_(y.anisotropyMap.channel),clearcoatMapUv:xe&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Je&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(y.sheenRoughnessMap.channel),specularMapUv:Le&&_(y.specularMap.channel),specularColorMapUv:ye&&_(y.specularColorMap.channel),specularIntensityMapUv:Ke&&_(y.specularIntensityMap.channel),transmissionMapUv:pt&&_(y.transmissionMap.channel),thicknessMapUv:Lt&&_(y.thicknessMap.channel),alphaMapUv:le&&_(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Se||k),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:De,vertexUv3s:Mt,pointsUvs:ie.isPoints===!0&&!!F.attributes.uv&&(ke||le),fog:!!I,useFog:y.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:a,skinning:ie.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&H.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&ft.getTransfer(y.map.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wn,flipSided:y.side===Rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:he&&y.extensions.derivatives===!0,extensionFragDepth:he&&y.extensions.fragDepth===!0,extensionDrawBuffers:he&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:he&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:he&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const H in y.defines)w.push(H),w.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(v(w,y),x(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function v(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){l.disableAll(),w.isWebGL2&&l.enable(0),w.supportsVertexTextures&&l.enable(1),w.instancing&&l.enable(2),w.instancingColor&&l.enable(3),w.matcap&&l.enable(4),w.envMap&&l.enable(5),w.normalMapObjectSpace&&l.enable(6),w.normalMapTangentSpace&&l.enable(7),w.clearcoat&&l.enable(8),w.iridescence&&l.enable(9),w.alphaTest&&l.enable(10),w.vertexColors&&l.enable(11),w.vertexAlphas&&l.enable(12),w.vertexUv1s&&l.enable(13),w.vertexUv2s&&l.enable(14),w.vertexUv3s&&l.enable(15),w.vertexTangents&&l.enable(16),w.anisotropy&&l.enable(17),w.alphaHash&&l.enable(18),w.batching&&l.enable(19),y.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.skinning&&l.enable(4),w.morphTargets&&l.enable(5),w.morphNormals&&l.enable(6),w.morphColors&&l.enable(7),w.premultipliedAlpha&&l.enable(8),w.shadowMapEnabled&&l.enable(9),w.useLegacyLights&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),y.push(l.mask)}function M(y){const w=g[y.type];let H;if(w){const G=mi[w];H=zi.clone(G.uniforms)}else H=y.uniforms;return H}function P(y,w){let H;for(let G=0,ie=h.length;G<ie;G++){const I=h[G];if(I.cacheKey===w){H=I,++H.usedTimes;break}}return H===void 0&&(H=new cM(n,w,y,s),h.push(H)),H}function A(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:N}}function pM(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function mM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function id(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rd(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(a,u,f,g,_,m){let p=n[e];return p===void 0?(p={id:a.id,object:a,geometry:u,material:f,groupOrder:g,renderOrder:a.renderOrder,z:_,group:m},n[e]=p):(p.id=a.id,p.object=a,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=a.renderOrder,p.z=_,p.group=m),e++,p}function l(a,u,f,g,_,m){const p=o(a,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(a,u,f,g,_,m){const p=o(a,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function h(a,u){t.length>1&&t.sort(a||mM),i.length>1&&i.sort(u||id),r.length>1&&r.sort(u||id)}function d(){for(let a=e,u=n.length;a<u;a++){const f=n[a];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function gM(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new rd,n.set(i,[o])):r>=s.length?(o=new rd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _M(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new be};break;case"SpotLight":t={position:new R,direction:new R,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function vM(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let xM=0;function yM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MM(n,e){const t=new _M,i=vM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)r.probe.push(new R);const s=new R,o=new He,l=new He;function c(d,a){let u=0,f=0,g=0;for(let G=0;G<9;G++)r.probe[G].set(0,0,0);let _=0,m=0,p=0,v=0,x=0,M=0,P=0,A=0,C=0,N=0,y=0;d.sort(yM);const w=a===!0?Math.PI:1;for(let G=0,ie=d.length;G<ie;G++){const I=d[G],F=I.color,W=I.intensity,Y=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=F.r*W*w,f+=F.g*W*w,g+=F.b*W*w;else if(I.isLightProbe){for(let j=0;j<9;j++)r.probe[j].addScaledVector(I.sh.coefficients[j],W);y++}else if(I.isDirectionalLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*w),I.castShadow){const K=I.shadow,oe=i.get(I);oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,r.directionalShadow[_]=oe,r.directionalShadowMap[_]=X,r.directionalShadowMatrix[_]=I.shadow.matrix,M++}r.directional[_]=j,_++}else if(I.isSpotLight){const j=t.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(F).multiplyScalar(W*w),j.distance=Y,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,r.spot[p]=j;const K=I.shadow;if(I.map&&(r.spotLightMap[C]=I.map,C++,K.updateMatrices(I),I.castShadow&&N++),r.spotLightMatrix[p]=K.matrix,I.castShadow){const oe=i.get(I);oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,r.spotShadow[p]=oe,r.spotShadowMap[p]=X,A++}p++}else if(I.isRectAreaLight){const j=t.get(I);j.color.copy(F).multiplyScalar(W),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),r.rectArea[v]=j,v++}else if(I.isPointLight){const j=t.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity*w),j.distance=I.distance,j.decay=I.decay,I.castShadow){const K=I.shadow,oe=i.get(I);oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,r.pointShadow[m]=oe,r.pointShadowMap[m]=X,r.pointShadowMatrix[m]=I.shadow.matrix,P++}r.point[m]=j,m++}else if(I.isHemisphereLight){const j=t.get(I);j.skyColor.copy(I.color).multiplyScalar(W*w),j.groundColor.copy(I.groundColor).multiplyScalar(W*w),r.hemi[x]=j,x++}}v>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=u,r.ambient[1]=f,r.ambient[2]=g;const H=r.hash;(H.directionalLength!==_||H.pointLength!==m||H.spotLength!==p||H.rectAreaLength!==v||H.hemiLength!==x||H.numDirectionalShadows!==M||H.numPointShadows!==P||H.numSpotShadows!==A||H.numSpotMaps!==C||H.numLightProbes!==y)&&(r.directional.length=_,r.spot.length=p,r.rectArea.length=v,r.point.length=m,r.hemi.length=x,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=A,r.spotShadowMap.length=A,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=A+C-N,r.spotLightMap.length=C,r.numSpotLightShadowsWithMaps=N,r.numLightProbes=y,H.directionalLength=_,H.pointLength=m,H.spotLength=p,H.rectAreaLength=v,H.hemiLength=x,H.numDirectionalShadows=M,H.numPointShadows=P,H.numSpotShadows=A,H.numSpotMaps=C,H.numLightProbes=y,r.version=xM++)}function h(d,a){let u=0,f=0,g=0,_=0,m=0;const p=a.matrixWorldInverse;for(let v=0,x=d.length;v<x;v++){const M=d[v];if(M.isDirectionalLight){const P=r.directional[u];P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),u++}else if(M.isSpotLight){const P=r.spot[g];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(p),g++}else if(M.isRectAreaLight){const P=r.rectArea[_];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),l.identity(),o.copy(M.matrixWorld),o.premultiply(p),l.extractRotation(o),P.halfWidth.set(M.width*.5,0,0),P.halfHeight.set(0,M.height*.5,0),P.halfWidth.applyMatrix4(l),P.halfHeight.applyMatrix4(l),_++}else if(M.isPointLight){const P=r.point[f];P.position.setFromMatrixPosition(M.matrixWorld),P.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const P=r.hemi[m];P.direction.setFromMatrixPosition(M.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:c,setupView:h,state:r}}function sd(n,e){const t=new MM(n,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(a){i.push(a)}function l(a){r.push(a)}function c(a){t.setup(i,a)}function h(a){t.setupView(i,a)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:t},setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l}}function bM(n,e){let t=new WeakMap;function i(s,o=0){const l=t.get(s);let c;return l===void 0?(c=new sd(n,e),t.set(s,[c])):o>=l.length?(c=new sd(n,e),l.push(c)):c=l[o],c}function r(){t=new WeakMap}return{get:i,dispose:r}}class SM extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ag,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wM extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const TM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function AM(n,e,t){let i=new Xu;const r=new Z,s=new Z,o=new yt,l=new SM({depthPacking:lg}),c=new wM,h={},d=t.maxTextureSize,a={[Wi]:Rn,[Rn]:Wi,[Wn]:Wn},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:TM,fragmentShader:EM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Xt;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ne(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_p;let p=this.type;this.render=function(A,C,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),G=n.state;G.setBlending(hn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const ie=p!==Ni&&this.type===Ni,I=p===Ni&&this.type!==Ni;for(let F=0,W=A.length;F<W;F++){const Y=A[F],X=Y.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const j=X.getFrameExtents();if(r.multiply(j),s.copy(X.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/j.x),r.x=s.x*j.x,X.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/j.y),r.y=s.y*j.y,X.mapSize.y=s.y)),X.map===null||ie===!0||I===!0){const oe=this.type!==Ni?{minFilter:Vt,magFilter:Vt}:{};X.map!==null&&X.map.dispose(),X.map=new Cn(r.x,r.y,oe),X.map.texture.name=Y.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();const K=X.getViewportCount();for(let oe=0;oe<K;oe++){const ae=X.getViewport(oe);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),G.viewport(o),X.updateMatrices(Y,oe),i=X.getFrustum(),M(C,N,X.camera,Y,this.type)}X.isPointLightShadow!==!0&&this.type===Ni&&v(X,N),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,w,H)};function v(A,C){const N=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(r.x,r.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,N,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,N,f,_,null)}function x(A,C,N,y){let w=null;const H=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)w=H;else if(w=N.isPointLight===!0?c:l,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=w.uuid,ie=C.uuid;let I=h[G];I===void 0&&(I={},h[G]=I);let F=I[ie];F===void 0&&(F=w.clone(),I[ie]=F,C.addEventListener("dispose",P)),w=F}if(w.visible=C.visible,w.wireframe=C.wireframe,y===Ni?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:a[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,N.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const G=n.properties.get(w);G.light=N}return w}function M(A,C,N,y,w){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Ni)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);const ie=e.update(A),I=A.material;if(Array.isArray(I)){const F=ie.groups;for(let W=0,Y=F.length;W<Y;W++){const X=F[W],j=I[X.materialIndex];if(j&&j.visible){const K=x(A,j,y,w);A.onBeforeShadow(n,A,C,N,ie,K,X),n.renderBufferDirect(N,null,ie,K,A,X),A.onAfterShadow(n,A,C,N,ie,K,X)}}}else if(I.visible){const F=x(A,I,y,w);A.onBeforeShadow(n,A,C,N,ie,F,null),n.renderBufferDirect(N,null,ie,F,A,null),A.onAfterShadow(n,A,C,N,ie,F,null)}}const G=A.children;for(let ie=0,I=G.length;ie<I;ie++)M(G[ie],C,N,y,w)}function P(A){A.target.removeEventListener("dispose",P);for(const N in h){const y=h[N],w=A.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}function RM(n,e,t){const i=t.isWebGL2;function r(){let L=!1;const ue=new yt;let he=null;const Be=new yt(0,0,0,0);return{setMask:function(De){he!==De&&!L&&(n.colorMask(De,De,De,De),he=De)},setLocked:function(De){L=De},setClear:function(De,Mt,bt,$t,mn){mn===!0&&(De*=$t,Mt*=$t,bt*=$t),ue.set(De,Mt,bt,$t),Be.equals(ue)===!1&&(n.clearColor(De,Mt,bt,$t),Be.copy(ue))},reset:function(){L=!1,he=null,Be.set(-1,0,0,0)}}}function s(){let L=!1,ue=null,he=null,Be=null;return{setTest:function(De){De?Ye(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(De){ue!==De&&!L&&(n.depthMask(De),ue=De)},setFunc:function(De){if(he!==De){switch(De){case H0:n.depthFunc(n.NEVER);break;case G0:n.depthFunc(n.ALWAYS);break;case V0:n.depthFunc(n.LESS);break;case pl:n.depthFunc(n.LEQUAL);break;case W0:n.depthFunc(n.EQUAL);break;case X0:n.depthFunc(n.GEQUAL);break;case q0:n.depthFunc(n.GREATER);break;case j0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=De}},setLocked:function(De){L=De},setClear:function(De){Be!==De&&(n.clearDepth(De),Be=De)},reset:function(){L=!1,ue=null,he=null,Be=null}}}function o(){let L=!1,ue=null,he=null,Be=null,De=null,Mt=null,bt=null,$t=null,mn=null;return{setTest:function(St){L||(St?Ye(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(St){ue!==St&&!L&&(n.stencilMask(St),ue=St)},setFunc:function(St,gn,fi){(he!==St||Be!==gn||De!==fi)&&(n.stencilFunc(St,gn,fi),he=St,Be=gn,De=fi)},setOp:function(St,gn,fi){(Mt!==St||bt!==gn||$t!==fi)&&(n.stencilOp(St,gn,fi),Mt=St,bt=gn,$t=fi)},setLocked:function(St){L=St},setClear:function(St){mn!==St&&(n.clearStencil(St),mn=St)},reset:function(){L=!1,ue=null,he=null,Be=null,De=null,Mt=null,bt=null,$t=null,mn=null}}}const l=new r,c=new s,h=new o,d=new WeakMap,a=new WeakMap;let u={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,M=null,P=null,A=null,C=null,N=null,y=new be(0,0,0),w=0,H=!1,G=null,ie=null,I=null,F=null,W=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=j>=2);let oe=null,ae={};const V=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),de=new yt().fromArray(V),Pe=new yt().fromArray(J);function Ce(L,ue,he,Be){const De=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(L,Mt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<he;bt++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(ue,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ue+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Mt}const Xe={};Xe[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Xe[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Xe[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xe[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Ye(n.DEPTH_TEST),c.setFunc(pl),$e(!1),T(kh),Ye(n.CULL_FACE),Se(hn);function Ye(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function ke(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function at(L,ue){return f[L]!==ue?(n.bindFramebuffer(L,ue),f[L]=ue,i&&(L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue)),!0):!1}function U(L,ue){let he=_,Be=!1;if(L)if(he=g.get(ue),he===void 0&&(he=[],g.set(ue,he)),L.isWebGLMultipleRenderTargets){const De=L.texture;if(he.length!==De.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,bt=De.length;Mt<bt;Mt++)he[Mt]=n.COLOR_ATTACHMENT0+Mt;he.length=De.length,Be=!0}}else he[0]!==n.COLOR_ATTACHMENT0&&(he[0]=n.COLOR_ATTACHMENT0,Be=!0);else he[0]!==n.BACK&&(he[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(he):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(he))}function pn(L){return m!==L?(n.useProgram(L),m=L,!0):!1}const Ie={[Fi]:n.FUNC_ADD,[C0]:n.FUNC_SUBTRACT,[P0]:n.FUNC_REVERSE_SUBTRACT};if(i)Ie[Hh]=n.MIN,Ie[Gh]=n.MAX;else{const L=e.get("EXT_blend_minmax");L!==null&&(Ie[Hh]=L.MIN_EXT,Ie[Gh]=L.MAX_EXT)}const Ve={[hu]:n.ZERO,[L0]:n.ONE,[I0]:n.SRC_COLOR,[fu]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[yp]:n.DST_COLOR,[xp]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[du]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[N0]:n.ONE_MINUS_DST_ALPHA,[F0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[z0]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(L,ue,he,Be,De,Mt,bt,$t,mn,St){if(L===hn){p===!0&&(ke(n.BLEND),p=!1);return}if(p===!1&&(Ye(n.BLEND),p=!0),L!==uu){if(L!==v||St!==H){if((x!==Fi||A!==Fi)&&(n.blendEquation(n.FUNC_ADD),x=Fi,A=Fi),St)switch(L){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFunc(n.ONE,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,P=null,C=null,N=null,y.set(0,0,0),w=0,v=L,H=St}return}De=De||ue,Mt=Mt||he,bt=bt||Be,(ue!==x||De!==A)&&(n.blendEquationSeparate(Ie[ue],Ie[De]),x=ue,A=De),(he!==M||Be!==P||Mt!==C||bt!==N)&&(n.blendFuncSeparate(Ve[he],Ve[Be],Ve[Mt],Ve[bt]),M=he,P=Be,C=Mt,N=bt),($t.equals(y)===!1||mn!==w)&&(n.blendColor($t.r,$t.g,$t.b,mn),y.copy($t),w=mn),v=L,H=!1}function Rt(L,ue){L.side===Wn?ke(n.CULL_FACE):Ye(n.CULL_FACE);let he=L.side===Rn;ue&&(he=!he),$e(he),L.blending===Rs&&L.transparent===!1?Se(hn):Se(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),c.setFunc(L.depthFunc),c.setTest(L.depthTest),c.setMask(L.depthWrite),l.setMask(L.colorWrite);const Be=L.stencilWrite;h.setTest(Be),Be&&(h.setMask(L.stencilWriteMask),h.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),h.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),k(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ye(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(L){G!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),G=L)}function T(L){L!==A0?(Ye(n.CULL_FACE),L!==ie&&(L===kh?n.cullFace(n.BACK):L===R0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),ie=L}function b(L){L!==I&&(X&&n.lineWidth(L),I=L)}function k(L,ue,he){L?(Ye(n.POLYGON_OFFSET_FILL),(F!==ue||W!==he)&&(n.polygonOffset(ue,he),F=ue,W=he)):ke(n.POLYGON_OFFSET_FILL)}function re(L){L?Ye(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function ee(L){L===void 0&&(L=n.TEXTURE0+Y-1),oe!==L&&(n.activeTexture(L),oe=L)}function se(L,ue,he){he===void 0&&(oe===null?he=n.TEXTURE0+Y-1:he=oe);let Be=ae[he];Be===void 0&&(Be={type:void 0,texture:void 0},ae[he]=Be),(Be.type!==L||Be.texture!==ue)&&(oe!==he&&(n.activeTexture(he),oe=he),n.bindTexture(L,ue||Xe[L]),Be.type=L,Be.texture=ue)}function Ee(){const L=ae[oe];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Je(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ge(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ke(L){de.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),de.copy(L))}function pt(L){Pe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Pe.copy(L))}function Lt(L,ue){let he=a.get(ue);he===void 0&&(he=new WeakMap,a.set(ue,he));let Be=he.get(L);Be===void 0&&(Be=n.getUniformBlockIndex(ue,L.name),he.set(L,Be))}function tt(L,ue){const Be=a.get(ue).get(L);d.get(ue)!==Be&&(n.uniformBlockBinding(ue,Be,L.__bindingPointIndex),d.set(ue,Be))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,ae={},f={},g=new WeakMap,_=[],m=null,p=!1,v=null,x=null,M=null,P=null,A=null,C=null,N=null,y=new be(0,0,0),w=0,H=!1,G=null,ie=null,I=null,F=null,W=null,de.set(0,0,n.canvas.width,n.canvas.height),Pe.set(0,0,n.canvas.width,n.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:Ye,disable:ke,bindFramebuffer:at,drawBuffers:U,useProgram:pn,setBlending:Se,setMaterial:Rt,setFlipSided:$e,setCullFace:T,setLineWidth:b,setPolygonOffset:k,setScissorTest:re,activeTexture:ee,bindTexture:se,unbindTexture:Ee,compressedTexImage2D:fe,compressedTexImage3D:xe,texImage2D:Le,texImage3D:ye,updateUBOMapping:Lt,uniformBlockBinding:tt,texStorage2D:rt,texStorage3D:Ge,texSubImage2D:Oe,texSubImage3D:Je,compressedTexSubImage2D:Q,compressedTexSubImage3D:_t,scissor:Ke,viewport:pt,reset:le}}function CM(n,e,t,i,r,s,o){const l=r.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new WeakMap;let a;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return f?new OffscreenCanvas(T,b):Go("canvas")}function _(T,b,k,re){let ee=1;if((T.width>re||T.height>re)&&(ee=re/Math.max(T.width,T.height)),ee<1||b===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){const se=b?yl:Math.floor,Ee=se(ee*T.width),fe=se(ee*T.height);a===void 0&&(a=g(Ee,fe));const xe=k?g(Ee,fe):a;return xe.width=Ee,xe.height=fe,xe.getContext("2d").drawImage(T,0,0,Ee,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ee+"x"+fe+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function m(T){return yu(T.width)&&yu(T.height)}function p(T){return l?!1:T.wrapS!==Xn||T.wrapT!==Xn||T.minFilter!==Vt&&T.minFilter!==fn}function v(T,b){return T.generateMipmaps&&b&&T.minFilter!==Vt&&T.minFilter!==fn}function x(T){n.generateMipmap(T)}function M(T,b,k,re,ee=!1){if(l===!1)return b;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let se=b;if(b===n.RED&&(k===n.FLOAT&&(se=n.R32F),k===n.HALF_FLOAT&&(se=n.R16F),k===n.UNSIGNED_BYTE&&(se=n.R8)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(se=n.R8UI),k===n.UNSIGNED_SHORT&&(se=n.R16UI),k===n.UNSIGNED_INT&&(se=n.R32UI),k===n.BYTE&&(se=n.R8I),k===n.SHORT&&(se=n.R16I),k===n.INT&&(se=n.R32I)),b===n.RG&&(k===n.FLOAT&&(se=n.RG32F),k===n.HALF_FLOAT&&(se=n.RG16F),k===n.UNSIGNED_BYTE&&(se=n.RG8)),b===n.RGBA){const Ee=ee?gl:ft.getTransfer(re);k===n.FLOAT&&(se=n.RGBA32F),k===n.HALF_FLOAT&&(se=n.RGBA16F),k===n.UNSIGNED_BYTE&&(se=Ee===wt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function P(T,b,k){return v(T,k)===!0||T.isFramebufferTexture&&T.minFilter!==Vt&&T.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function A(T){return T===Vt||T===gu||T===al?n.NEAREST:n.LINEAR}function C(T){const b=T.target;b.removeEventListener("dispose",C),y(b),b.isVideoTexture&&d.delete(b)}function N(T){const b=T.target;b.removeEventListener("dispose",N),H(b)}function y(T){const b=i.get(T);if(b.__webglInit===void 0)return;const k=T.source,re=u.get(k);if(re){const ee=re[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&w(T),Object.keys(re).length===0&&u.delete(k)}i.remove(T)}function w(T){const b=i.get(T);n.deleteTexture(b.__webglTexture);const k=T.source,re=u.get(k);delete re[b.__cacheKey],o.memory.textures--}function H(T){const b=T.texture,k=i.get(T),re=i.get(b);if(re.__webglTexture!==void 0&&(n.deleteTexture(re.__webglTexture),o.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(k.__webglFramebuffer[ee]))for(let se=0;se<k.__webglFramebuffer[ee].length;se++)n.deleteFramebuffer(k.__webglFramebuffer[ee][se]);else n.deleteFramebuffer(k.__webglFramebuffer[ee]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[ee])}else{if(Array.isArray(k.__webglFramebuffer))for(let ee=0;ee<k.__webglFramebuffer.length;ee++)n.deleteFramebuffer(k.__webglFramebuffer[ee]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let ee=0;ee<k.__webglColorRenderbuffer.length;ee++)k.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[ee]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ee=0,se=b.length;ee<se;ee++){const Ee=i.get(b[ee]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(b[ee])}i.remove(b),i.remove(T)}let G=0;function ie(){G=0}function I(){const T=G;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),G+=1,T}function F(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function W(T,b){const k=i.get(T);if(T.isVideoTexture&&Rt(T),T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){const re=T.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(k,T,b);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function Y(T,b){const k=i.get(T);if(T.version>0&&k.__version!==T.version){de(k,T,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function X(T,b){const k=i.get(T);if(T.version>0&&k.__version!==T.version){de(k,T,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function j(T,b){const k=i.get(T);if(T.version>0&&k.__version!==T.version){Pe(k,T,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const K={[Wr]:n.REPEAT,[Xn]:n.CLAMP_TO_EDGE,[ml]:n.MIRRORED_REPEAT},oe={[Vt]:n.NEAREST,[gu]:n.NEAREST_MIPMAP_NEAREST,[al]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Ap]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},ae={[ug]:n.NEVER,[gg]:n.ALWAYS,[hg]:n.LESS,[kp]:n.LEQUAL,[fg]:n.EQUAL,[mg]:n.GEQUAL,[dg]:n.GREATER,[pg]:n.NOTEQUAL};function V(T,b,k){if(k?(n.texParameteri(T,n.TEXTURE_WRAP_S,K[b.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,K[b.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,K[b.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,oe[b.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,oe[b.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(b.wrapS!==Xn||b.wrapT!==Xn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,A(b.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,A(b.minFilter)),b.minFilter!==Vt&&b.minFilter!==fn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const re=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Vt||b.minFilter!==al&&b.minFilter!==Xr||b.type===ki&&e.has("OES_texture_float_linear")===!1||l===!1&&b.type===li&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||i.get(b).__currentAnisotropy)&&(n.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy)}}function J(T,b){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",C));const re=b.source;let ee=u.get(re);ee===void 0&&(ee={},u.set(re,ee));const se=F(b);if(se!==T.__cacheKey){ee[se]===void 0&&(ee[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[se].usedTimes++;const Ee=ee[T.__cacheKey];Ee!==void 0&&(ee[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(b)),T.__cacheKey=se,T.__webglTexture=ee[se].texture}return k}function de(T,b,k){let re=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=n.TEXTURE_3D);const ee=J(T,b),se=b.source;t.bindTexture(re,T.__webglTexture,n.TEXTURE0+k);const Ee=i.get(se);if(se.version!==Ee.__version||ee===!0){t.activeTexture(n.TEXTURE0+k);const fe=ft.getPrimaries(ft.workingColorSpace),xe=b.colorSpace===jn?null:ft.getPrimaries(b.colorSpace),Oe=b.colorSpace===jn||fe===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);const Je=p(b)&&m(b.image)===!1;let Q=_(b.image,Je,!1,r.maxTextureSize);Q=$e(b,Q);const _t=m(Q)||l,rt=s.convert(b.format,b.colorSpace);let Ge=s.convert(b.type),Le=M(b.internalFormat,rt,Ge,b.colorSpace,b.isVideoTexture);V(re,b,_t);let ye;const Ke=b.mipmaps,pt=l&&b.isVideoTexture!==!0&&Le!==Up,Lt=Ee.__version===void 0||ee===!0,tt=P(b,Q,_t);if(b.isDepthTexture)Le=n.DEPTH_COMPONENT,l?b.type===ki?Le=n.DEPTH_COMPONENT32F:b.type===cr?Le=n.DEPTH_COMPONENT24:b.type===gr?Le=n.DEPTH24_STENCIL8:Le=n.DEPTH_COMPONENT16:b.type===ki&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Hr&&Le===n.DEPTH_COMPONENT&&b.type!==zu&&b.type!==cr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=cr,Ge=s.convert(b.type)),b.format===qr&&Le===n.DEPTH_COMPONENT&&(Le=n.DEPTH_STENCIL,b.type!==gr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=gr,Ge=s.convert(b.type))),Lt&&(pt?t.texStorage2D(n.TEXTURE_2D,1,Le,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,Le,Q.width,Q.height,0,rt,Ge,null));else if(b.isDataTexture)if(Ke.length>0&&_t){pt&&Lt&&t.texStorage2D(n.TEXTURE_2D,tt,Le,Ke[0].width,Ke[0].height);for(let le=0,L=Ke.length;le<L;le++)ye=Ke[le],pt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,rt,Ge,ye.data):t.texImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,rt,Ge,ye.data);b.generateMipmaps=!1}else pt?(Lt&&t.texStorage2D(n.TEXTURE_2D,tt,Le,Q.width,Q.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q.width,Q.height,rt,Ge,Q.data)):t.texImage2D(n.TEXTURE_2D,0,Le,Q.width,Q.height,0,rt,Ge,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pt&&Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Le,Ke[0].width,Ke[0].height,Q.depth);for(let le=0,L=Ke.length;le<L;le++)ye=Ke[le],b.format!==qn?rt!==null?pt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,Q.depth,rt,ye.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Le,ye.width,ye.height,Q.depth,0,ye.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ye.width,ye.height,Q.depth,rt,Ge,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Le,ye.width,ye.height,Q.depth,0,rt,Ge,ye.data)}else{pt&&Lt&&t.texStorage2D(n.TEXTURE_2D,tt,Le,Ke[0].width,Ke[0].height);for(let le=0,L=Ke.length;le<L;le++)ye=Ke[le],b.format!==qn?rt!==null?pt?t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,rt,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,ye.width,ye.height,rt,Ge,ye.data):t.texImage2D(n.TEXTURE_2D,le,Le,ye.width,ye.height,0,rt,Ge,ye.data)}else if(b.isDataArrayTexture)pt?(Lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,tt,Le,Q.width,Q.height,Q.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,rt,Ge,Q.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,Q.width,Q.height,Q.depth,0,rt,Ge,Q.data);else if(b.isData3DTexture)pt?(Lt&&t.texStorage3D(n.TEXTURE_3D,tt,Le,Q.width,Q.height,Q.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,rt,Ge,Q.data)):t.texImage3D(n.TEXTURE_3D,0,Le,Q.width,Q.height,Q.depth,0,rt,Ge,Q.data);else if(b.isFramebufferTexture){if(Lt)if(pt)t.texStorage2D(n.TEXTURE_2D,tt,Le,Q.width,Q.height);else{let le=Q.width,L=Q.height;for(let ue=0;ue<tt;ue++)t.texImage2D(n.TEXTURE_2D,ue,Le,le,L,0,rt,Ge,null),le>>=1,L>>=1}}else if(Ke.length>0&&_t){pt&&Lt&&t.texStorage2D(n.TEXTURE_2D,tt,Le,Ke[0].width,Ke[0].height);for(let le=0,L=Ke.length;le<L;le++)ye=Ke[le],pt?t.texSubImage2D(n.TEXTURE_2D,le,0,0,rt,Ge,ye):t.texImage2D(n.TEXTURE_2D,le,Le,rt,Ge,ye);b.generateMipmaps=!1}else pt?(Lt&&t.texStorage2D(n.TEXTURE_2D,tt,Le,Q.width,Q.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,Ge,Q)):t.texImage2D(n.TEXTURE_2D,0,Le,rt,Ge,Q);v(b,_t)&&x(re),Ee.__version=se.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Pe(T,b,k){if(b.image.length!==6)return;const re=J(T,b),ee=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+k);const se=i.get(ee);if(ee.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+k);const Ee=ft.getPrimaries(ft.workingColorSpace),fe=b.colorSpace===jn?null:ft.getPrimaries(b.colorSpace),xe=b.colorSpace===jn||Ee===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,Je=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let le=0;le<6;le++)!Oe&&!Je?Q[le]=_(b.image[le],!1,!0,r.maxCubemapSize):Q[le]=Je?b.image[le].image:b.image[le],Q[le]=$e(b,Q[le]);const _t=Q[0],rt=m(_t)||l,Ge=s.convert(b.format,b.colorSpace),Le=s.convert(b.type),ye=M(b.internalFormat,Ge,Le,b.colorSpace),Ke=l&&b.isVideoTexture!==!0,pt=se.__version===void 0||re===!0;let Lt=P(b,_t,rt);V(n.TEXTURE_CUBE_MAP,b,rt);let tt;if(Oe){Ke&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ye,_t.width,_t.height);for(let le=0;le<6;le++){tt=Q[le].mipmaps;for(let L=0;L<tt.length;L++){const ue=tt[L];b.format!==qn?Ge!==null?Ke?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,ue.width,ue.height,Ge,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ye,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,0,0,ue.width,ue.height,Ge,Le,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L,ye,ue.width,ue.height,0,Ge,Le,ue.data)}}}else{tt=b.mipmaps,Ke&&pt&&(tt.length>0&&Lt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,ye,Q[0].width,Q[0].height));for(let le=0;le<6;le++)if(Je){Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Q[le].width,Q[le].height,Ge,Le,Q[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,Q[le].width,Q[le].height,0,Ge,Le,Q[le].data);for(let L=0;L<tt.length;L++){const he=tt[L].image[le].image;Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,he.width,he.height,Ge,Le,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ye,he.width,he.height,0,Ge,Le,he.data)}}else{Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ge,Le,Q[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ye,Ge,Le,Q[le]);for(let L=0;L<tt.length;L++){const ue=tt[L];Ke?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,0,0,Ge,Le,ue.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,L+1,ye,Ge,Le,ue.image[le])}}}v(b,rt)&&x(n.TEXTURE_CUBE_MAP),se.__version=ee.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Ce(T,b,k,re,ee,se){const Ee=s.convert(k.format,k.colorSpace),fe=s.convert(k.type),xe=M(k.internalFormat,Ee,fe,k.colorSpace);if(!i.get(b).__hasExternalTextures){const Je=Math.max(1,b.width>>se),Q=Math.max(1,b.height>>se);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,se,xe,Je,Q,b.depth,0,Ee,fe,null):t.texImage2D(ee,se,xe,Je,Q,0,Ee,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Se(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,i.get(k).__webglTexture,0,Ve(b)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,i.get(k).__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(T,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,T),b.depthBuffer&&!b.stencilBuffer){let re=l===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(k||Se(b)){const ee=b.depthTexture;ee&&ee.isDepthTexture&&(ee.type===ki?re=n.DEPTH_COMPONENT32F:ee.type===cr&&(re=n.DEPTH_COMPONENT24));const se=Ve(b);Se(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,re,b.width,b.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,se,re,b.width,b.height)}else n.renderbufferStorage(n.RENDERBUFFER,re,b.width,b.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(b.depthBuffer&&b.stencilBuffer){const re=Ve(b);k&&Se(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,b.width,b.height):Se(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,n.DEPTH24_STENCIL8,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{const re=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let ee=0;ee<re.length;ee++){const se=re[ee],Ee=s.convert(se.format,se.colorSpace),fe=s.convert(se.type),xe=M(se.internalFormat,Ee,fe,se.colorSpace),Oe=Ve(b);k&&Se(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,xe,b.width,b.height):Se(b)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ye(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const re=i.get(b.depthTexture).__webglTexture,ee=Ve(b);if(b.depthTexture.format===Hr)Se(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(b.depthTexture.format===qr)Se(b)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ke(T){const b=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ye(b.__webglFramebuffer,T)}else if(k){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]=n.createRenderbuffer(),Xe(b.__webglDepthbuffer[re],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=n.createRenderbuffer(),Xe(b.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(T,b,k){const re=i.get(T);b!==void 0&&Ce(re.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&ke(T)}function U(T){const b=T.texture,k=i.get(T),re=i.get(b);T.addEventListener("dispose",N),T.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=b.version,o.memory.textures++);const ee=T.isWebGLCubeRenderTarget===!0,se=T.isWebGLMultipleRenderTargets===!0,Ee=m(T)||l;if(ee){k.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(l&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[fe]=[];for(let xe=0;xe<b.mipmaps.length;xe++)k.__webglFramebuffer[fe][xe]=n.createFramebuffer()}else k.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(l&&b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)k.__webglFramebuffer[fe]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(se)if(r.drawBuffers){const fe=T.texture;for(let xe=0,Oe=fe.length;xe<Oe;xe++){const Je=i.get(fe[xe]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(l&&T.samples>0&&Se(T)===!1){const fe=se?b:[b];k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){const Oe=fe[xe];k.__webglColorRenderbuffer[xe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[xe]);const Je=s.convert(Oe.format,Oe.colorSpace),Q=s.convert(Oe.type),_t=M(Oe.internalFormat,Je,Q,Oe.colorSpace,T.isXRRenderTarget===!0),rt=Ve(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,_t,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,k.__webglColorRenderbuffer[xe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Xe(k.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),V(n.TEXTURE_CUBE_MAP,b,Ee);for(let fe=0;fe<6;fe++)if(l&&b.mipmaps&&b.mipmaps.length>0)for(let xe=0;xe<b.mipmaps.length;xe++)Ce(k.__webglFramebuffer[fe][xe],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,xe);else Ce(k.__webglFramebuffer[fe],T,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(b,Ee)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(se){const fe=T.texture;for(let xe=0,Oe=fe.length;xe<Oe;xe++){const Je=fe[xe],Q=i.get(Je);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture),V(n.TEXTURE_2D,Je,Ee),Ce(k.__webglFramebuffer,T,Je,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,0),v(Je,Ee)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(l?fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,re.__webglTexture),V(fe,b,Ee),l&&b.mipmaps&&b.mipmaps.length>0)for(let xe=0;xe<b.mipmaps.length;xe++)Ce(k.__webglFramebuffer[xe],T,b,n.COLOR_ATTACHMENT0,fe,xe);else Ce(k.__webglFramebuffer,T,b,n.COLOR_ATTACHMENT0,fe,0);v(b,Ee)&&x(fe),t.unbindTexture()}T.depthBuffer&&ke(T)}function pn(T){const b=m(T)||l,k=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let re=0,ee=k.length;re<ee;re++){const se=k[re];if(v(se,b)){const Ee=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,fe=i.get(se).__webglTexture;t.bindTexture(Ee,fe),x(Ee),t.unbindTexture()}}}function Ie(T){if(l&&T.samples>0&&Se(T)===!1){const b=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],k=T.width,re=T.height;let ee=n.COLOR_BUFFER_BIT;const se=[],Ee=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(T),xe=T.isWebGLMultipleRenderTargets===!0;if(xe)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){se.push(n.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&se.push(Ee);const Je=fe.__ignoreDepthValues!==void 0?fe.__ignoreDepthValues:!1;if(Je===!1&&(T.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),xe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Oe]),Je===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ee]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ee])),xe){const Q=i.get(b[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Q,0)}n.blitFramebuffer(0,0,k,re,0,0,k,re,ee,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,se)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xe)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[Oe]);const Je=i.get(b[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}}function Ve(T){return Math.min(r.maxSamples,T.samples)}function Se(T){const b=i.get(T);return l&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(T){const b=o.render.frame;d.get(T)!==b&&(d.set(T,b),T.update())}function $e(T,b){const k=T.colorSpace,re=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===xu||k!==rn&&k!==jn&&(ft.getTransfer(k)===wt?l===!1?e.has("EXT_sRGB")===!0&&re===qn?(T.format=xu,T.minFilter=fn,T.generateMipmaps=!1):b=zp.sRGBToLinear(b):(re!==qn||ee!==mr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}this.allocateTextureUnit=I,this.resetTextureUnits=ie,this.setTexture2D=W,this.setTexture2DArray=Y,this.setTexture3D=X,this.setTextureCube=j,this.rebindTextures=at,this.setupRenderTarget=U,this.updateRenderTargetMipmap=pn,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Se}function PM(n,e,t){const i=t.isWebGL2;function r(s,o=jn){let l;const c=ft.getTransfer(o);if(s===mr)return n.UNSIGNED_BYTE;if(s===Cp)return n.UNSIGNED_SHORT_4_4_4_4;if(s===Pp)return n.UNSIGNED_SHORT_5_5_5_1;if(s===J0)return n.BYTE;if(s===Q0)return n.SHORT;if(s===zu)return n.UNSIGNED_SHORT;if(s===Rp)return n.INT;if(s===cr)return n.UNSIGNED_INT;if(s===ki)return n.FLOAT;if(s===li)return i?n.HALF_FLOAT:(l=e.get("OES_texture_half_float"),l!==null?l.HALF_FLOAT_OES:null);if(s===eg)return n.ALPHA;if(s===qn)return n.RGBA;if(s===tg)return n.LUMINANCE;if(s===ng)return n.LUMINANCE_ALPHA;if(s===Hr)return n.DEPTH_COMPONENT;if(s===qr)return n.DEPTH_STENCIL;if(s===xu)return l=e.get("EXT_sRGB"),l!==null?l.SRGB_ALPHA_EXT:null;if(s===Lp)return n.RED;if(s===Ip)return n.RED_INTEGER;if(s===ig)return n.RG;if(s===Dp)return n.RG_INTEGER;if(s===Np)return n.RGBA_INTEGER;if(s===tc||s===nc||s===ic||s===rc)if(c===wt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===tc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===nc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ic)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===tc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===nc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ic)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===rc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wh||s===Xh||s===qh||s===jh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Wh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===qh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===jh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Up)return l=e.get("WEBGL_compressed_texture_etc1"),l!==null?l.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Yh||s===Kh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Yh)return c===wt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===Kh)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Zh||s===$h||s===Jh||s===Qh||s===ef||s===tf||s===nf||s===rf||s===sf||s===of||s===af||s===lf||s===cf||s===uf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Zh)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===$h)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jh)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qh)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ef)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===tf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===sf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===of)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===af)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===lf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===cf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===uf)return c===wt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===sc||s===hf||s===ff)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===sc)return c===wt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===hf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ff)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===rg||s===df||s===pf||s===mf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===sc)return l.COMPRESSED_RED_RGTC1_EXT;if(s===df)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===pf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===mf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===gr?i?n.UNSIGNED_INT_24_8:(l=e.get("WEBGL_depth_texture"),l!==null?l.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:r}}class LM extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ut extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const IM={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=h.joints["index-finger-tip"],a=h.joints["thumb-tip"],u=d.position.distanceTo(a.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(IM)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class DM extends Ks{constructor(e,t){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,h=null,d=null,a=null,u=null,f=null,g=null;const _=t.getContextAttributes();let m=null,p=null;const v=[],x=[],M=new Z;let P=null;const A=new yn;A.layers.enable(1),A.viewport=new yt;const C=new yn;C.layers.enable(2),C.viewport=new yt;const N=[A,C],y=new LM;y.layers.enable(1),y.layers.enable(2);let w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=v[V];return J===void 0&&(J=new Cc,v[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=v[V];return J===void 0&&(J=new Cc,v[V]=J),J.getGripSpace()},this.getHand=function(V){let J=v[V];return J===void 0&&(J=new Cc,v[V]=J),J.getHandSpace()};function G(V){const J=x.indexOf(V.inputSource);if(J===-1)return;const de=v[J];de!==void 0&&(de.update(V.inputSource,V.frame,h||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function ie(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",I);for(let V=0;V<v.length;V++){const J=x[V];J!==null&&(x[V]=null,v[V].disconnect(J))}w=null,H=null,e.setRenderTarget(m),f=null,u=null,a=null,r=null,p=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return a},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:r.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Cn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,de=null,Pe=null;_.depth&&(Pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?qr:Hr,de=_.stencil?gr:cr);const Ce={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};a=new XRWebGLBinding(r,t),u=a.createProjectionLayer(Ce),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Cn(u.textureWidth,u.textureHeight,{format:qn,type:mr,depthTexture:new Fl(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const Xe=e.properties.get(p);Xe.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(l),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function I(V){for(let J=0;J<V.removed.length;J++){const de=V.removed[J],Pe=x.indexOf(de);Pe>=0&&(x[Pe]=null,v[Pe].disconnect(de))}for(let J=0;J<V.added.length;J++){const de=V.added[J];let Pe=x.indexOf(de);if(Pe===-1){for(let Xe=0;Xe<v.length;Xe++)if(Xe>=x.length){x.push(de),Pe=Xe;break}else if(x[Xe]===null){x[Xe]=de,Pe=Xe;break}if(Pe===-1)break}const Ce=v[Pe];Ce&&Ce.connect(de)}}const F=new R,W=new R;function Y(V,J,de){F.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(de.matrixWorld);const Pe=F.distanceTo(W),Ce=J.projectionMatrix.elements,Xe=de.projectionMatrix.elements,Ye=Ce[14]/(Ce[10]-1),ke=Ce[14]/(Ce[10]+1),at=(Ce[9]+1)/Ce[5],U=(Ce[9]-1)/Ce[5],pn=(Ce[8]-1)/Ce[0],Ie=(Xe[8]+1)/Xe[0],Ve=Ye*pn,Se=Ye*Ie,Rt=Pe/(-pn+Ie),$e=Rt*-pn;J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX($e),V.translateZ(Rt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert();const T=Ye+Rt,b=ke+Rt,k=Ve-$e,re=Se+(Pe-$e),ee=at*ke/b*T,se=U*ke/b*T;V.projectionMatrix.makePerspective(k,re,ee,se,T,b),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}function X(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;y.near=C.near=A.near=V.near,y.far=C.far=A.far=V.far,(w!==y.near||H!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,H=y.far);const J=V.parent,de=y.cameras;X(y,J);for(let Pe=0;Pe<de.length;Pe++)X(de[Pe],J);de.length===2?Y(y,A,C):y.projectionMatrix.copy(A.projectionMatrix),j(V,y,J)};function j(V,J,de){de===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=zs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)};let K=null;function oe(V,J){if(d=J.getViewerPose(h||o),g=J,d!==null){const de=d.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Pe=!1;de.length!==y.cameras.length&&(y.cameras.length=0,Pe=!0);for(let Ce=0;Ce<de.length;Ce++){const Xe=de[Ce];let Ye=null;if(f!==null)Ye=f.getViewport(Xe);else{const at=a.getViewSubImage(u,Xe);Ye=at.viewport,Ce===0&&(e.setRenderTargetTextures(p,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(p))}let ke=N[Ce];ke===void 0&&(ke=new yn,ke.layers.enable(Ce),ke.viewport=new yt,N[Ce]=ke),ke.matrix.fromArray(Xe.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Xe.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ce===0&&(y.matrix.copy(ke.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Pe===!0&&y.cameras.push(ke)}}for(let de=0;de<v.length;de++){const Pe=x[de],Ce=v[de];Pe!==null&&Ce!==void 0&&Ce.update(Pe,J,h||o)}K&&K(V,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}const ae=new Kp;ae.setAnimationLoop(oe),this.setAnimationLoop=function(V){K=V},this.dispose=function(){}}}function NM(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,qp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),a(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,v,x):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function a(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function UM(n,e,t,i){let r={},s={},o=[];const l=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){const M=x.program;i.uniformBlockBinding(v,M)}function h(v,x){let M=r[v.id];M===void 0&&(g(v),M=d(v),r[v.id]=M,v.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(v,P);const A=e.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function d(v){const x=a();v.__bindingPointIndex=x;const M=n.createBuffer(),P=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,M),M}function a(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=r[v.id],M=v.uniforms,P=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,C=M.length;A<C;A++){const N=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,w=N.length;y<w;y++){const H=N[y];if(f(H,A,y,P)===!0){const G=H.__offset,ie=Array.isArray(H.value)?H.value:[H.value];let I=0;for(let F=0;F<ie.length;F++){const W=ie[F],Y=_(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,G+I,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,H.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,x,M,P){const A=v.value,C=x+"_"+M;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{const N=P[C];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return P[C]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function g(v){const x=v.uniforms;let M=0;const P=16;for(let C=0,N=x.length;C<N;C++){const y=Array.isArray(x[C])?x[C]:[x[C]];for(let w=0,H=y.length;w<H;w++){const G=y[w],ie=Array.isArray(G.value)?G.value:[G.value];for(let I=0,F=ie.length;I<F;I++){const W=ie[I],Y=_(W),X=M%P;X!==0&&P-X<Y.boundary&&(M+=P-X),G.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=M,M+=Y.storage}}}const A=M%P;return A>0&&(M+=P-A),v.__size=M,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:h,dispose:p}}class tm{constructor(e={}){const{canvas:t=Ig(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:a=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=o;const f=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this._useLegacyLights=!1,this.toneMapping=pr,this.toneMappingExposure=1;const x=this;let M=!1,P=0,A=0,C=null,N=-1,y=null;const w=new yt,H=new yt;let G=null;const ie=new be(0);let I=0,F=t.width,W=t.height,Y=1,X=null,j=null;const K=new yt(0,0,F,W),oe=new yt(0,0,F,W);let ae=!1;const V=new Xu;let J=!1,de=!1,Pe=null;const Ce=new He,Xe=new Z,Ye=new R,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function at(){return C===null?Y:1}let U=i;function pn(S,D){for(let B=0;B<S.length;B++){const z=S[B],O=t.getContext(z,D);if(O!==null)return O}return null}try{const S={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:a};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ku}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",ue,!1),U===null){const D=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&D.shift(),U=pn(D,S),U===null)throw pn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&U instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),U.getShaderPrecisionFormat===void 0&&(U.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ie,Ve,Se,Rt,$e,T,b,k,re,ee,se,Ee,fe,xe,Oe,Je,Q,_t,rt,Ge,Le,ye,Ke,pt;function Lt(){Ie=new Xx(U),Ve=new Bx(U,Ie,e),Ie.init(Ve),ye=new PM(U,Ie,Ve),Se=new RM(U,Ie,Ve),Rt=new Yx(U),$e=new pM,T=new CM(U,Ie,Se,$e,Ve,ye,Rt),b=new Hx(x),k=new Wx(x),re=new n_(U,Ve),Ke=new Fx(U,Ie,re,Ve),ee=new qx(U,re,Rt,Ke),se=new Jx(U,ee,re,Rt),rt=new $x(U,Ve,T),Je=new zx($e),Ee=new dM(x,b,k,Ie,Ve,Ke,Je),fe=new NM(x,$e),xe=new gM,Oe=new bM(Ie,Ve),_t=new Ox(x,b,k,Se,se,u,c),Q=new AM(x,se,Ve),pt=new UM(U,Rt,Ve,Se),Ge=new kx(U,Ie,Rt,Ve),Le=new jx(U,Ie,Rt,Ve),Rt.programs=Ee.programs,x.capabilities=Ve,x.extensions=Ie,x.properties=$e,x.renderLists=xe,x.shadowMap=Q,x.state=Se,x.info=Rt}Lt();const tt=new DM(x,U);this.xr=tt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const S=Ie.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Ie.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(F,W,!1))},this.getSize=function(S){return S.set(F,W)},this.setSize=function(S,D,B=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,W=D,t.width=Math.floor(S*Y),t.height=Math.floor(D*Y),B===!0&&(t.style.width=S+"px",t.style.height=D+"px"),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(F*Y,W*Y).floor()},this.setDrawingBufferSize=function(S,D,B){F=S,W=D,Y=B,t.width=Math.floor(S*B),t.height=Math.floor(D*B),this.setViewport(0,0,S,D)},this.getCurrentViewport=function(S){return S.copy(w)},this.getViewport=function(S){return S.copy(K)},this.setViewport=function(S,D,B,z){S.isVector4?K.set(S.x,S.y,S.z,S.w):K.set(S,D,B,z),Se.viewport(w.copy(K).multiplyScalar(Y).floor())},this.getScissor=function(S){return S.copy(oe)},this.setScissor=function(S,D,B,z){S.isVector4?oe.set(S.x,S.y,S.z,S.w):oe.set(S,D,B,z),Se.scissor(H.copy(oe).multiplyScalar(Y).floor())},this.getScissorTest=function(){return ae},this.setScissorTest=function(S){Se.setScissorTest(ae=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){j=S},this.getClearColor=function(S){return S.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(S=!0,D=!0,B=!0){let z=0;if(S){let O=!1;if(C!==null){const pe=C.texture.format;O=pe===Np||pe===Dp||pe===Ip}if(O){const pe=C.texture.type,Ae=pe===mr||pe===cr||pe===zu||pe===gr||pe===Cp||pe===Pp,Ue=_t.getClearColor(),ze=_t.getClearAlpha(),Qe=Ue.r,We=Ue.g,qe=Ue.b;Ae?(f[0]=Qe,f[1]=We,f[2]=qe,f[3]=ze,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Qe,g[1]=We,g[2]=qe,g[3]=ze,U.clearBufferiv(U.COLOR,0,g))}else z|=U.COLOR_BUFFER_BIT}D&&(z|=U.DEPTH_BUFFER_BIT),B&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),xe.dispose(),Oe.dispose(),$e.dispose(),b.dispose(),k.dispose(),se.dispose(),Ke.dispose(),pt.dispose(),Ee.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",mn),tt.removeEventListener("sessionend",St),Pe&&(Pe.dispose(),Pe=null),gn.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const S=Rt.autoReset,D=Q.enabled,B=Q.autoUpdate,z=Q.needsUpdate,O=Q.type;Lt(),Rt.autoReset=S,Q.enabled=D,Q.autoUpdate=B,Q.needsUpdate=z,Q.type=O}function ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function he(S){const D=S.target;D.removeEventListener("dispose",he),Be(D)}function Be(S){De(S),$e.remove(S)}function De(S){const D=$e.get(S).programs;D!==void 0&&(D.forEach(function(B){Ee.releaseProgram(B)}),S.isShaderMaterial&&Ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,B,z,O,pe){D===null&&(D=ke);const Ae=O.isMesh&&O.matrixWorld.determinant()<0,Ue=S0(S,D,B,z,O);Se.setMaterial(z,Ae);let ze=B.index,Qe=1;if(z.wireframe===!0){if(ze=ee.getWireframeAttribute(B),ze===void 0)return;Qe=2}const We=B.drawRange,qe=B.attributes.position;let Ot=We.start*Qe,Ln=(We.start+We.count)*Qe;pe!==null&&(Ot=Math.max(Ot,pe.start*Qe),Ln=Math.min(Ln,(pe.start+pe.count)*Qe)),ze!==null?(Ot=Math.max(Ot,0),Ln=Math.min(Ln,ze.count)):qe!=null&&(Ot=Math.max(Ot,0),Ln=Math.min(Ln,qe.count));const Jt=Ln-Ot;if(Jt<0||Jt===1/0)return;Ke.setup(O,z,Ue,B,ze);let wi,Ct=Ge;if(ze!==null&&(wi=re.get(ze),Ct=Le,Ct.setIndex(wi)),O.isMesh)z.wireframe===!0?(Se.setLineWidth(z.wireframeLinewidth*at()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(O.isLine){let nt=z.linewidth;nt===void 0&&(nt=1),Se.setLineWidth(nt*at()),O.isLineSegments?Ct.setMode(U.LINES):O.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else O.isPoints?Ct.setMode(U.POINTS):O.isSprite&&Ct.setMode(U.TRIANGLES);if(O.isBatchedMesh)Ct.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)Ct.renderInstances(Ot,Jt,O.count);else if(B.isInstancedBufferGeometry){const nt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,$l=Math.min(B.instanceCount,nt);Ct.renderInstances(Ot,Jt,$l)}else Ct.render(Ot,Jt)};function Mt(S,D,B){S.transparent===!0&&S.side===Wn&&S.forceSinglePass===!1?(S.side=Rn,S.needsUpdate=!0,ca(S,D,B),S.side=Wi,S.needsUpdate=!0,ca(S,D,B),S.side=Wn):ca(S,D,B)}this.compile=function(S,D,B=null){B===null&&(B=S),m=Oe.get(B),m.init(),v.push(m),B.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),S!==B&&S.traverseVisible(function(O){O.isLight&&O.layers.test(D.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights(x._useLegacyLights);const z=new Set;return S.traverse(function(O){const pe=O.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){const Ue=pe[Ae];Mt(Ue,B,O),z.add(Ue)}else Mt(pe,B,O),z.add(pe)}),v.pop(),m=null,z},this.compileAsync=function(S,D,B=null){const z=this.compile(S,D,B);return new Promise(O=>{function pe(){if(z.forEach(function(Ae){$e.get(Ae).currentProgram.isReady()&&z.delete(Ae)}),z.size===0){O(S);return}setTimeout(pe,10)}Ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let bt=null;function $t(S){bt&&bt(S)}function mn(){gn.stop()}function St(){gn.start()}const gn=new Kp;gn.setAnimationLoop($t),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(S){bt=S,tt.setAnimationLoop(S),S===null?gn.stop():gn.start()},tt.addEventListener("sessionstart",mn),tt.addEventListener("sessionend",St),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(D),D=tt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,D,C),m=Oe.get(S,v.length),m.init(),v.push(m),Ce.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),V.setFromProjectionMatrix(Ce),de=this.localClippingEnabled,J=Je.init(this.clippingPlanes,de),_=xe.get(S,p.length),_.init(),p.push(_),fi(S,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(X,j),this.info.render.frame++,J===!0&&Je.beginShadows();const B=m.state.shadowsArray;if(Q.render(B,S,D),J===!0&&Je.endShadows(),this.info.autoReset===!0&&this.info.reset(),_t.render(_,S),m.setupLights(x._useLegacyLights),D.isArrayCamera){const z=D.cameras;for(let O=0,pe=z.length;O<pe;O++){const Ae=z[O];Ih(_,S,Ae,Ae.viewport)}}else Ih(_,S,D);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(x,S,D),Ke.resetDefaultState(),N=-1,y=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function fi(S,D,B,z){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||V.intersectsSprite(S)){z&&Ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ce);const Ae=se.update(S),Ue=S.material;Ue.visible&&_.push(S,Ae,Ue,B,Ye.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||V.intersectsObject(S))){const Ae=se.update(S),Ue=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ye.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Ye.copy(Ae.boundingSphere.center)),Ye.applyMatrix4(S.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ue)){const ze=Ae.groups;for(let Qe=0,We=ze.length;Qe<We;Qe++){const qe=ze[Qe],Ot=Ue[qe.materialIndex];Ot&&Ot.visible&&_.push(S,Ae,Ot,B,Ye.z,qe)}}else Ue.visible&&_.push(S,Ae,Ue,B,Ye.z,null)}}const pe=S.children;for(let Ae=0,Ue=pe.length;Ae<Ue;Ae++)fi(pe[Ae],D,B,z)}function Ih(S,D,B,z){const O=S.opaque,pe=S.transmissive,Ae=S.transparent;m.setupLightsView(B),J===!0&&Je.setGlobalState(x.clippingPlanes,B),pe.length>0&&b0(O,pe,D,B),z&&Se.viewport(w.copy(z)),O.length>0&&la(O,D,B),pe.length>0&&la(pe,D,B),Ae.length>0&&la(Ae,D,B),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function b0(S,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;const pe=Ve.isWebGL2;Pe===null&&(Pe=new Cn(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")?li:mr,minFilter:Xr,samples:pe?4:0})),x.getDrawingBufferSize(Xe),pe?Pe.setSize(Xe.x,Xe.y):Pe.setSize(yl(Xe.x),yl(Xe.y));const Ae=x.getRenderTarget();x.setRenderTarget(Pe),x.getClearColor(ie),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();const Ue=x.toneMapping;x.toneMapping=pr,la(S,B,z),T.updateMultisampleRenderTarget(Pe),T.updateRenderTargetMipmap(Pe);let ze=!1;for(let Qe=0,We=D.length;Qe<We;Qe++){const qe=D[Qe],Ot=qe.object,Ln=qe.geometry,Jt=qe.material,wi=qe.group;if(Jt.side===Wn&&Ot.layers.test(z.layers)){const Ct=Jt.side;Jt.side=Rn,Jt.needsUpdate=!0,Dh(Ot,B,z,Ln,Jt,wi),Jt.side=Ct,Jt.needsUpdate=!0,ze=!0}}ze===!0&&(T.updateMultisampleRenderTarget(Pe),T.updateRenderTargetMipmap(Pe)),x.setRenderTarget(Ae),x.setClearColor(ie,I),x.toneMapping=Ue}function la(S,D,B){const z=D.isScene===!0?D.overrideMaterial:null;for(let O=0,pe=S.length;O<pe;O++){const Ae=S[O],Ue=Ae.object,ze=Ae.geometry,Qe=z===null?Ae.material:z,We=Ae.group;Ue.layers.test(B.layers)&&Dh(Ue,D,B,ze,Qe,We)}}function Dh(S,D,B,z,O,pe){S.onBeforeRender(x,D,B,z,O,pe),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(x,D,B,z,S,pe),O.transparent===!0&&O.side===Wn&&O.forceSinglePass===!1?(O.side=Rn,O.needsUpdate=!0,x.renderBufferDirect(B,D,z,O,S,pe),O.side=Wi,O.needsUpdate=!0,x.renderBufferDirect(B,D,z,O,S,pe),O.side=Wn):x.renderBufferDirect(B,D,z,O,S,pe),S.onAfterRender(x,D,B,z,O,pe)}function ca(S,D,B){D.isScene!==!0&&(D=ke);const z=$e.get(S),O=m.state.lights,pe=m.state.shadowsArray,Ae=O.state.version,Ue=Ee.getParameters(S,O.state,pe,D,B),ze=Ee.getProgramCacheKey(Ue);let Qe=z.programs;z.environment=S.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(S.isMeshStandardMaterial?k:b).get(S.envMap||z.environment),Qe===void 0&&(S.addEventListener("dispose",he),Qe=new Map,z.programs=Qe);let We=Qe.get(ze);if(We!==void 0){if(z.currentProgram===We&&z.lightsStateVersion===Ae)return Uh(S,Ue),We}else Ue.uniforms=Ee.getUniforms(S),S.onBuild(B,Ue,x),S.onBeforeCompile(Ue,x),We=Ee.acquireProgram(Ue,ze),Qe.set(ze,We),z.uniforms=Ue.uniforms;const qe=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qe.clippingPlanes=Je.uniform),Uh(S,Ue),z.needsLights=T0(S),z.lightsStateVersion=Ae,z.needsLights&&(qe.ambientLightColor.value=O.state.ambient,qe.lightProbe.value=O.state.probe,qe.directionalLights.value=O.state.directional,qe.directionalLightShadows.value=O.state.directionalShadow,qe.spotLights.value=O.state.spot,qe.spotLightShadows.value=O.state.spotShadow,qe.rectAreaLights.value=O.state.rectArea,qe.ltc_1.value=O.state.rectAreaLTC1,qe.ltc_2.value=O.state.rectAreaLTC2,qe.pointLights.value=O.state.point,qe.pointLightShadows.value=O.state.pointShadow,qe.hemisphereLights.value=O.state.hemi,qe.directionalShadowMap.value=O.state.directionalShadowMap,qe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,qe.spotShadowMap.value=O.state.spotShadowMap,qe.spotLightMatrix.value=O.state.spotLightMatrix,qe.spotLightMap.value=O.state.spotLightMap,qe.pointShadowMap.value=O.state.pointShadowMap,qe.pointShadowMatrix.value=O.state.pointShadowMatrix),z.currentProgram=We,z.uniformsList=null,We}function Nh(S){if(S.uniformsList===null){const D=S.currentProgram.getUniforms();S.uniformsList=ll.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Uh(S,D){const B=$e.get(S);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function S0(S,D,B,z,O){D.isScene!==!0&&(D=ke),T.resetTextureUnits();const pe=D.fog,Ae=z.isMeshStandardMaterial?D.environment:null,Ue=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:rn,ze=(z.isMeshStandardMaterial?k:b).get(z.envMap||Ae),Qe=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,We=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),qe=!!B.morphAttributes.position,Ot=!!B.morphAttributes.normal,Ln=!!B.morphAttributes.color;let Jt=pr;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Jt=x.toneMapping);const wi=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Ct=wi!==void 0?wi.length:0,nt=$e.get(z),$l=m.state.lights;if(J===!0&&(de===!0||S!==y)){const Bn=S===y&&z.id===N;Je.setState(z,S,Bn)}let It=!1;z.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==$l.state.version||nt.outputColorSpace!==Ue||O.isBatchedMesh&&nt.batching===!1||!O.isBatchedMesh&&nt.batching===!0||O.isInstancedMesh&&nt.instancing===!1||!O.isInstancedMesh&&nt.instancing===!0||O.isSkinnedMesh&&nt.skinning===!1||!O.isSkinnedMesh&&nt.skinning===!0||O.isInstancedMesh&&nt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&nt.instancingColor===!1&&O.instanceColor!==null||nt.envMap!==ze||z.fog===!0&&nt.fog!==pe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Je.numPlanes||nt.numIntersection!==Je.numIntersection)||nt.vertexAlphas!==Qe||nt.vertexTangents!==We||nt.morphTargets!==qe||nt.morphNormals!==Ot||nt.morphColors!==Ln||nt.toneMapping!==Jt||Ve.isWebGL2===!0&&nt.morphTargetsCount!==Ct)&&(It=!0):(It=!0,nt.__version=z.version);let Er=nt.currentProgram;It===!0&&(Er=ca(z,D,O));let Oh=!1,io=!1,Jl=!1;const an=Er.getUniforms(),Ar=nt.uniforms;if(Se.useProgram(Er.program)&&(Oh=!0,io=!0,Jl=!0),z.id!==N&&(N=z.id,io=!0),Oh||y!==S){an.setValue(U,"projectionMatrix",S.projectionMatrix),an.setValue(U,"viewMatrix",S.matrixWorldInverse);const Bn=an.map.cameraPosition;Bn!==void 0&&Bn.setValue(U,Ye.setFromMatrixPosition(S.matrixWorld)),Ve.logarithmicDepthBuffer&&an.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&an.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,io=!0,Jl=!0)}if(O.isSkinnedMesh){an.setOptional(U,O,"bindMatrix"),an.setOptional(U,O,"bindMatrixInverse");const Bn=O.skeleton;Bn&&(Ve.floatVertexTextures?(Bn.boneTexture===null&&Bn.computeBoneTexture(),an.setValue(U,"boneTexture",Bn.boneTexture,T)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(an.setOptional(U,O,"batchingTexture"),an.setValue(U,"batchingTexture",O._matricesTexture,T));const Ql=B.morphAttributes;if((Ql.position!==void 0||Ql.normal!==void 0||Ql.color!==void 0&&Ve.isWebGL2===!0)&&rt.update(O,B,Er),(io||nt.receiveShadow!==O.receiveShadow)&&(nt.receiveShadow=O.receiveShadow,an.setValue(U,"receiveShadow",O.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ar.envMap.value=ze,Ar.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),io&&(an.setValue(U,"toneMappingExposure",x.toneMappingExposure),nt.needsLights&&w0(Ar,Jl),pe&&z.fog===!0&&fe.refreshFogUniforms(Ar,pe),fe.refreshMaterialUniforms(Ar,z,Y,W,Pe),ll.upload(U,Nh(nt),Ar,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ll.upload(U,Nh(nt),Ar,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&an.setValue(U,"center",O.center),an.setValue(U,"modelViewMatrix",O.modelViewMatrix),an.setValue(U,"normalMatrix",O.normalMatrix),an.setValue(U,"modelMatrix",O.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Bn=z.uniformsGroups;for(let ec=0,E0=Bn.length;ec<E0;ec++)if(Ve.isWebGL2){const Fh=Bn[ec];pt.update(Fh,Er),pt.bind(Fh,Er)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Er}function w0(S,D){S.ambientLightColor.needsUpdate=D,S.lightProbe.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function T0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,D,B){$e.get(S.texture).__webglTexture=D,$e.get(S.depthTexture).__webglTexture=B;const z=$e.get(S);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||Ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,D){const B=$e.get(S);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,B=0){C=S,P=D,A=B;let z=!0,O=null,pe=!1,Ae=!1;if(S){const ze=$e.get(S);ze.__useDefaultFramebuffer!==void 0?(Se.bindFramebuffer(U.FRAMEBUFFER,null),z=!1):ze.__webglFramebuffer===void 0?T.setupRenderTarget(S):ze.__hasExternalTextures&&T.rebindTextures(S,$e.get(S.texture).__webglTexture,$e.get(S.depthTexture).__webglTexture);const Qe=S.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ae=!0);const We=$e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(We[D])?O=We[D][B]:O=We[D],pe=!0):Ve.isWebGL2&&S.samples>0&&T.useMultisampledRTT(S)===!1?O=$e.get(S).__webglMultisampledFramebuffer:Array.isArray(We)?O=We[B]:O=We,w.copy(S.viewport),H.copy(S.scissor),G=S.scissorTest}else w.copy(K).multiplyScalar(Y).floor(),H.copy(oe).multiplyScalar(Y).floor(),G=ae;if(Se.bindFramebuffer(U.FRAMEBUFFER,O)&&Ve.drawBuffers&&z&&Se.drawBuffers(S,O),Se.viewport(w),Se.scissor(H),Se.setScissorTest(G),pe){const ze=$e.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ze.__webglTexture,B)}else if(Ae){const ze=$e.get(S.texture),Qe=D||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.__webglTexture,B||0,Qe)}N=-1},this.readRenderTargetPixels=function(S,D,B,z,O,pe,Ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=$e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue){Se.bindFramebuffer(U.FRAMEBUFFER,Ue);try{const ze=S.texture,Qe=ze.format,We=ze.type;if(Qe!==qn&&ye.convert(Qe)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const qe=We===li&&(Ie.has("EXT_color_buffer_half_float")||Ve.isWebGL2&&Ie.has("EXT_color_buffer_float"));if(We!==mr&&ye.convert(We)!==U.getParameter(U.IMPLEMENTATION_COLOR_READ_TYPE)&&!(We===ki&&(Ve.isWebGL2||Ie.has("OES_texture_float")||Ie.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-z&&B>=0&&B<=S.height-O&&U.readPixels(D,B,z,O,ye.convert(Qe),ye.convert(We),pe)}finally{const ze=C!==null?$e.get(C).__webglFramebuffer:null;Se.bindFramebuffer(U.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(S,D,B=0){const z=Math.pow(2,-B),O=Math.floor(D.image.width*z),pe=Math.floor(D.image.height*z);T.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,B,0,0,S.x,S.y,O,pe),Se.unbindTexture()},this.copyTextureToTexture=function(S,D,B,z=0){const O=D.image.width,pe=D.image.height,Ae=ye.convert(B.format),Ue=ye.convert(B.type);T.setTexture2D(B,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment),D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,S.x,S.y,O,pe,Ae,Ue,D.image.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,S.x,S.y,D.mipmaps[0].width,D.mipmaps[0].height,Ae,D.mipmaps[0].data):U.texSubImage2D(U.TEXTURE_2D,z,S.x,S.y,Ae,Ue,D.image),z===0&&B.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),Se.unbindTexture()},this.copyTextureToTexture3D=function(S,D,B,z,O=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const pe=S.max.x-S.min.x+1,Ae=S.max.y-S.min.y+1,Ue=S.max.z-S.min.z+1,ze=ye.convert(z.format),Qe=ye.convert(z.type);let We;if(z.isData3DTexture)T.setTexture3D(z,0),We=U.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)T.setTexture2DArray(z,0),We=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const qe=U.getParameter(U.UNPACK_ROW_LENGTH),Ot=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ln=U.getParameter(U.UNPACK_SKIP_PIXELS),Jt=U.getParameter(U.UNPACK_SKIP_ROWS),wi=U.getParameter(U.UNPACK_SKIP_IMAGES),Ct=B.isCompressedTexture?B.mipmaps[O]:B.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,S.min.x),U.pixelStorei(U.UNPACK_SKIP_ROWS,S.min.y),U.pixelStorei(U.UNPACK_SKIP_IMAGES,S.min.z),B.isDataTexture||B.isData3DTexture?U.texSubImage3D(We,O,D.x,D.y,D.z,pe,Ae,Ue,ze,Qe,Ct.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),U.compressedTexSubImage3D(We,O,D.x,D.y,D.z,pe,Ae,Ue,ze,Ct.data)):U.texSubImage3D(We,O,D.x,D.y,D.z,pe,Ae,Ue,ze,Qe,Ct),U.pixelStorei(U.UNPACK_ROW_LENGTH,qe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ot),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ln),U.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,wi),O===0&&z.generateMipmaps&&U.generateMipmap(We),Se.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Se.unbindTexture()},this.resetState=function(){P=0,A=0,C=null,Se.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Gu?"display-p3":"srgb",t.unpackColorSpace=ft.workingColorSpace===Nl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===At?Gr:Fp}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Gr?At:rn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class OM extends tm{}OM.prototype.isWebGL1Renderer=!0;class ju{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new be(e),this.near=t,this.far=i}clone(){return new ju(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class FM extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class nm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new R;class Vo{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}setX(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=xt(t,this.array),i=xt(i,this.array),r=xt(r,this.array),s=xt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Vo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yu extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ds;const lo=new R,ps=new R,ms=new R,gs=new Z,co=new Z,im=new He,Ia=new R,uo=new R,Da=new R,od=new Z,Pc=new Z,ad=new Z;class rm extends Tt{constructor(e=new Yu){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new nm(t,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new Vo(i,3,0,!1)),ds.setAttribute("uv",new Vo(i,2,3,!1))}this.geometry=ds,this.material=e,this.center=new Z(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),im.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Na(Ia.set(-.5,-.5,0),ms,o,ps,r,s),Na(uo.set(.5,-.5,0),ms,o,ps,r,s),Na(Da.set(.5,.5,0),ms,o,ps,r,s),od.set(0,0),Pc.set(1,0),ad.set(1,1);let l=e.ray.intersectTriangle(Ia,uo,Da,!1,lo);if(l===null&&(Na(uo.set(-.5,.5,0),ms,o,ps,r,s),Pc.set(0,1),l=e.ray.intersectTriangle(Ia,Da,uo,!1,lo),l===null))return;const c=e.ray.origin.distanceTo(lo);c<e.near||c>e.far||t.push({distance:c,point:lo.clone(),uv:Vn.getInterpolation(lo,Ia,uo,Da,od,Pc,ad,new Z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Na(n,e,t,i,r,s){gs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(co.x=s*gs.x-r*gs.y,co.y=r*gs.x+s*gs.y):co.copy(gs),n.copy(e),n.x+=co.x,n.y+=co.y,n.applyMatrix4(im)}const ld=new R,cd=new yt,ud=new yt,kM=new R,hd=new He,Ua=new R,Lc=new Mi,fd=new He,Ic=new Jo;class BM extends ne{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vh,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ua),this.boundingBox.expandByPoint(Ua)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ua),this.boundingSphere.expandByPoint(Ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(r),e.ray.intersectsSphere(Lc)!==!1&&(fd.copy(r).invert(),Ic.copy(e.ray).applyMatrix4(fd),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const i=this.skeleton,r=this.geometry;cd.fromBufferAttribute(r.attributes.skinIndex,e),ud.fromBufferAttribute(r.attributes.skinWeight,e),ld.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=ud.getComponent(s);if(o!==0){const l=cd.getComponent(s);hd.multiplyMatrices(i.bones[l].matrixWorld,i.boneInverses[l]),t.addScaledVector(kM.copy(ld).applyMatrix4(hd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}}class sm extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class om extends nn{constructor(e=null,t=1,i=1,r,s,o,l,c,h=Vt,d=Vt,a,u){super(null,o,l,c,h,d,r,s,a,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const dd=new He,zM=new He;class Ku{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const i=new He;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const l=e[s]?e[s].matrixWorld:zM;dd.multiplyMatrices(l,t[s]),dd.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Ku(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const i=new om(t,e,e,qn,ki);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){const r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){const s=e.bones[i];let o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new sm),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){const o=t[r];e.bones.push(o.uuid);const l=i[r];e.boneInverses.push(l.toArray())}return e}}class bu extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const _s=new He,pd=new He,Oa=[],md=new yi,HM=new He,ho=new ne,fo=new Mi;class GM extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bu(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,HM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_s),md.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(md)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_s),fo.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),e.ray.intersectsSphere(fo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,_s),pd.multiplyMatrices(i,_s),ho.matrixWorld=pd,ho.raycast(e,Oa);for(let o=0,l=Oa.length;o<l;o++){const c=Oa[o];c.instanceId=s,c.object=this,t.push(c)}Oa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bu(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class Zu extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gd=new R,_d=new R,vd=new He,Dc=new Jo,Fa=new Mi;class Bl extends Tt{constructor(e=new Xt,t=new Zu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)gd.fromBufferAttribute(t,r-1),_d.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=gd.distanceTo(_d);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;vd.copy(r).invert(),Dc.copy(e.ray).applyMatrix4(vd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=new R,d=new R,a=new R,u=new R,f=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){const p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=p,M=v-1;x<M;x+=f){const P=g.getX(x),A=g.getX(x+1);if(h.fromBufferAttribute(m,P),d.fromBufferAttribute(m,A),Dc.distanceSqToSegment(h,d,u,a)>c)continue;u.applyMatrix4(this.matrixWorld);const N=e.ray.origin.distanceTo(u);N<e.near||N>e.far||t.push({distance:N,point:a.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let x=p,M=v-1;x<M;x+=f){if(h.fromBufferAttribute(m,x),d.fromBufferAttribute(m,x+1),Dc.distanceSqToSegment(h,d,u,a)>c)continue;u.applyMatrix4(this.matrixWorld);const A=e.ray.origin.distanceTo(u);A<e.near||A>e.far||t.push({distance:A,point:a.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}const xd=new R,yd=new R;class VM extends Bl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xd.fromBufferAttribute(t,r),yd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xd.distanceTo(yd);e.setAttribute("lineDistance",new ht(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class WM extends Bl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class am extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Md=new He,Su=new Jo,ka=new Mi,Ba=new R;class XM extends Tt{constructor(e=new Xt,t=new am){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ka.copy(i.boundingSphere),ka.applyMatrix4(r),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Md.copy(r).invert(),Su.copy(e.ray).applyMatrix4(Md);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,h=i.index,a=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=u,_=f;g<_;g++){const m=h.getX(g);Ba.fromBufferAttribute(a,m),bd(Ba,m,c,r,e,t,this)}}else{const u=Math.max(0,o.start),f=Math.min(a.count,o.start+o.count);for(let g=u,_=f;g<_;g++)Ba.fromBufferAttribute(a,g),bd(Ba,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function bd(n,e,t,i,r,s,o){const l=Su.distanceSqToPoint(n);if(l<t){const c=new R;Su.closestPointToPoint(n,c),c.applyMatrix4(i);const h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,object:o})}}class Qo extends nn{constructor(e,t,i,r,s,o,l,c,h){super(e,t,i,r,s,o,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let l=0,c=s-1,h;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),h=i[r]-o,h<0)l=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);const d=i[r],u=i[r+1]-d,f=(o-d)/u;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),l=this.getPoint(s),c=t||(o.isVector2?new Z:new R);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new R,r=[],s=[],o=[],l=new R,c=new He;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new R)}s[0]=new R,o[0]=new R;let h=Number.MAX_VALUE;const d=Math.abs(r[0].x),a=Math.abs(r[0].y),u=Math.abs(r[0].z);d<=h&&(h=d,i.set(1,0,0)),a<=h&&(h=a,i.set(0,1,0)),u<=h&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],l),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),l.crossVectors(r[f-1],r[f]),l.length()>Number.EPSILON){l.normalize();const g=Math.acos(jt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(l,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(jt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $u extends bi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,t){const i=t||new Z,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const l=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),a=Math.sin(this.aRotation),u=c-this.aX,f=h-this.aY;c=u*d-f*a+this.aX,h=u*a+f*d+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class qM extends $u{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ju(){let n=0,e=0,t=0,i=0;function r(s,o,l,c){n=s,e=l,t=-3*s+3*o-2*l-c,i=2*s-2*o+l+c}return{initCatmullRom:function(s,o,l,c,h){r(o,l,h*(l-s),h*(c-o))},initNonuniformCatmullRom:function(s,o,l,c,h,d,a){let u=(o-s)/h-(l-s)/(h+d)+(l-o)/d,f=(l-o)/d-(c-o)/(d+a)+(c-l)/a;u*=d,f*=d,r(o,l,u,f)},calc:function(s){const o=s*s,l=o*s;return n+e*s+t*o+i*l}}}const za=new R,Nc=new Ju,Uc=new Ju,Oc=new Ju;class jM extends bi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new R){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:c===0&&l===s-1&&(l=s-2,c=1);let h,d;this.closed||l>0?h=r[(l-1)%s]:(za.subVectors(r[0],r[1]).add(r[0]),h=za);const a=r[l%s],u=r[(l+1)%s];if(this.closed||l+2<s?d=r[(l+2)%s]:(za.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=za),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(a),f),_=Math.pow(a.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Nc.initNonuniformCatmullRom(h.x,a.x,u.x,d.x,g,_,m),Uc.initNonuniformCatmullRom(h.y,a.y,u.y,d.y,g,_,m),Oc.initNonuniformCatmullRom(h.z,a.z,u.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(h.x,a.x,u.x,d.x,this.tension),Uc.initCatmullRom(h.y,a.y,u.y,d.y,this.tension),Oc.initCatmullRom(h.z,a.z,u.z,d.z,this.tension));return i.set(Nc.calc(c),Uc.calc(c),Oc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new R().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sd(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,l=n*n,c=n*l;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*l+s*n+t}function YM(n,e){const t=1-n;return t*t*e}function KM(n,e){return 2*(1-n)*n*e}function ZM(n,e){return n*n*e}function Io(n,e,t,i){return YM(n,e)+KM(n,t)+ZM(n,i)}function $M(n,e){const t=1-n;return t*t*t*e}function JM(n,e){const t=1-n;return 3*t*t*n*e}function QM(n,e){return 3*(1-n)*n*n*e}function eb(n,e){return n*n*n*e}function Do(n,e,t,i,r){return $M(n,e)+JM(n,t)+QM(n,i)+eb(n,r)}class lm extends bi{constructor(e=new Z,t=new Z,i=new Z,r=new Z){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Z){const i=t,r=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Do(e,r.x,s.x,o.x,l.x),Do(e,r.y,s.y,o.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class tb extends bi{constructor(e=new R,t=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2,l=this.v3;return i.set(Do(e,r.x,s.x,o.x,l.x),Do(e,r.y,s.y,o.y,l.y),Do(e,r.z,s.z,o.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cm extends bi{constructor(e=new Z,t=new Z){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nb extends bi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class um extends bi{constructor(e=new Z,t=new Z,i=new Z){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Io(e,r.x,s.x,o.x),Io(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ib extends bi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Io(e,r.x,s.x,o.x),Io(e,r.y,s.y,o.y),Io(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hm extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Z){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),l=s-o,c=r[o===0?o:o-1],h=r[o],d=r[o>r.length-2?r.length-1:o+1],a=r[o>r.length-3?r.length-1:o+2];return i.set(Sd(l,c.x,h.x,d.x,a.x),Sd(l,c.y,h.y,d.y,a.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Z().fromArray(r))}return this}}var wd=Object.freeze({__proto__:null,ArcCurve:qM,CatmullRomCurve3:jM,CubicBezierCurve:lm,CubicBezierCurve3:tb,EllipseCurve:$u,LineCurve:cm,LineCurve3:nb,QuadraticBezierCurve:um,QuadraticBezierCurve3:ib,SplineCurve:hm});class rb extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,l=this.curves[s],c=l.getLength(),h=c===0?0:1-o/c;return l.getPointAt(h,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(l);for(let h=0;h<c.length;h++){const d=c[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new wd[r.type]().fromJSON(r))}return this}}class sb extends rb{constructor(e){super(),this.type="Path",this.currentPoint=new Z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new cm(this.currentPoint.clone(),new Z(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new um(this.currentPoint.clone(),new Z(e,t),new Z(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const l=new lm(this.currentPoint.clone(),new Z(e,t),new Z(i,r),new Z(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new hm(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,l,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,r,s,o,l,c),this}absellipse(e,t,i,r,s,o,l,c){const h=new $u(e,t,i,r,s,o,l,c);if(this.curves.length>0){const a=h.getPoint(0);a.equals(this.currentPoint)||this.lineTo(a.x,a.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Qu extends Xt{constructor(e=[new Z(0,-.5),new Z(.5,0),new Z(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=jt(r,0,Math.PI*2);const s=[],o=[],l=[],c=[],h=[],d=1/t,a=new R,u=new Z,f=new R,g=new R,_=new R;let m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let v=0;v<=t;v++){const x=i+v*d*r,M=Math.sin(x),P=Math.cos(x);for(let A=0;A<=e.length-1;A++){a.x=e[A].x*M,a.y=e[A].y,a.z=e[A].x*P,o.push(a.x,a.y,a.z),u.x=v/t,u.y=A/(e.length-1),l.push(u.x,u.y);const C=c[3*A+0]*M,N=c[3*A+1],y=c[3*A+0]*P;h.push(C,N,y)}}for(let v=0;v<t;v++)for(let x=0;x<e.length-1;x++){const M=x+v*e.length,P=M,A=M+e.length,C=M+e.length+1,N=M+1;s.push(P,A,N),s.push(C,N,A)}this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(l,2)),this.setAttribute("normal",new ht(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qu(e.points,e.segments,e.phiStart,e.phiLength)}}class Kr extends Qu{constructor(e=1,t=1,i=4,r=8){const s=new sb;s.absarc(0,-t/2,e,Math.PI*1.5,0),s.absarc(0,t/2,e,0,Math.PI*.5),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new Kr(e.radius,e.length,e.capSegments,e.radialSegments)}}class eh extends Xt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],l=[],c=[],h=new R,d=new Z;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let a=0,u=3;a<=t;a++,u+=3){const f=i+a/t*r;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(o[u]/e+1)/2,d.y=(o[u+1]/e+1)/2,c.push(d.x,d.y)}for(let a=1;a<=t;a++)s.push(a,a+1,0);this.setIndex(s),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new eh(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Kn extends Xt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const h=this;r=Math.floor(r),s=Math.floor(s);const d=[],a=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function v(){const M=new R,P=new R;let A=0;const C=(t-e)/i;for(let N=0;N<=s;N++){const y=[],w=N/s,H=w*(t-e)+e;for(let G=0;G<=r;G++){const ie=G/r,I=ie*c+l,F=Math.sin(I),W=Math.cos(I);P.x=H*F,P.y=-w*i+m,P.z=H*W,a.push(P.x,P.y,P.z),M.set(F,C,W).normalize(),u.push(M.x,M.y,M.z),f.push(ie,1-w),y.push(g++)}_.push(y)}for(let N=0;N<r;N++)for(let y=0;y<s;y++){const w=_[y][N],H=_[y+1][N],G=_[y+1][N+1],ie=_[y][N+1];d.push(w,H,ie),d.push(H,G,ie),A+=6}h.addGroup(p,A,0),p+=A}function x(M){const P=g,A=new Z,C=new R;let N=0;const y=M===!0?e:t,w=M===!0?1:-1;for(let G=1;G<=r;G++)a.push(0,m*w,0),u.push(0,w,0),f.push(.5,.5),g++;const H=g;for(let G=0;G<=r;G++){const I=G/r*c+l,F=Math.cos(I),W=Math.sin(I);C.x=y*W,C.y=m*w,C.z=y*F,a.push(C.x,C.y,C.z),u.push(0,w,0),A.x=F*.5+.5,A.y=W*.5*w+.5,f.push(A.x,A.y),g++}for(let G=0;G<r;G++){const ie=P+G,I=H+G;M===!0?d.push(I,I+1,ie):d.push(I+1,I,ie),N+=3}h.addGroup(p,N,M===!0?1:2),p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ea extends Kn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,i,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new ea(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class th extends Xt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];l(r),h(i),d(),this.setAttribute("position",new ht(s,3)),this.setAttribute("normal",new ht(s.slice(),3)),this.setAttribute("uv",new ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(v){const x=new R,M=new R,P=new R;for(let A=0;A<t.length;A+=3)f(t[A+0],x),f(t[A+1],M),f(t[A+2],P),c(x,M,P,v)}function c(v,x,M,P){const A=P+1,C=[];for(let N=0;N<=A;N++){C[N]=[];const y=v.clone().lerp(M,N/A),w=x.clone().lerp(M,N/A),H=A-N;for(let G=0;G<=H;G++)G===0&&N===A?C[N][G]=y:C[N][G]=y.clone().lerp(w,G/H)}for(let N=0;N<A;N++)for(let y=0;y<2*(A-N)-1;y++){const w=Math.floor(y/2);y%2===0?(u(C[N][w+1]),u(C[N+1][w]),u(C[N][w])):(u(C[N][w+1]),u(C[N+1][w+1]),u(C[N+1][w]))}}function h(v){const x=new R;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(v),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function d(){const v=new R;for(let x=0;x<s.length;x+=3){v.x=s[x+0],v.y=s[x+1],v.z=s[x+2];const M=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;o.push(M,1-P)}g(),a()}function a(){for(let v=0;v<o.length;v+=6){const x=o[v+0],M=o[v+2],P=o[v+4],A=Math.max(x,M,P),C=Math.min(x,M,P);A>.9&&C<.1&&(x<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,x){const M=v*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function g(){const v=new R,x=new R,M=new R,P=new R,A=new Z,C=new Z,N=new Z;for(let y=0,w=0;y<s.length;y+=9,w+=6){v.set(s[y+0],s[y+1],s[y+2]),x.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),A.set(o[w+0],o[w+1]),C.set(o[w+2],o[w+3]),N.set(o[w+4],o[w+5]),P.copy(v).add(x).add(M).divideScalar(3);const H=m(P);_(A,w+0,v,H),_(C,w+2,x,H),_(N,w+4,M,H)}}function _(v,x,M,P){P<0&&v.x===1&&(o[x]=v.x-1),M.x===0&&M.z===0&&(o[x]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new th(e.vertices,e.indices,e.radius,e.details)}}class zl extends th{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zl(e.radius,e.detail)}}class ta extends Xt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const l=[],c=[],h=[],d=[];let a=e;const u=(t-e)/r,f=new R,g=new Z;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=a*Math.cos(p),f.y=a*Math.sin(p),c.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}a+=u}for(let _=0;_<r;_++){const m=_*(i+1);for(let p=0;p<i;p++){const v=p+m,x=v,M=v+i+1,P=v+i+2,A=v+1;l.push(x,M,A),l.push(M,P,A)}}this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wt extends Xt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let h=0;const d=[],a=new R,u=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const v=[],x=p/i;let M=0;p===0&&o===0?M=.5/t:p===i&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const A=P/t;a.x=-e*Math.cos(r+A*s)*Math.sin(o+x*l),a.y=e*Math.cos(o+x*l),a.z=e*Math.sin(r+A*s)*Math.sin(o+x*l),g.push(a.x,a.y,a.z),u.copy(a).normalize(),_.push(u.x,u.y,u.z),m.push(A+M,1-x),v.push(h++)}d.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const x=d[p][v+1],M=d[p][v],P=d[p+1][v],A=d[p+1][v+1];(p!==0||o>0)&&f.push(x,M,A),(p!==i-1||c<Math.PI)&&f.push(M,P,A)}this.setIndex(f),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nh extends Xt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const o=[],l=[],c=[],h=[],d=new R,a=new R,u=new R;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/i*Math.PI*2;a.x=(e+t*Math.cos(m))*Math.cos(_),a.y=(e+t*Math.cos(m))*Math.sin(_),a.z=t*Math.sin(m),l.push(a.x,a.y,a.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),u.subVectors(a,d).normalize(),c.push(u.x,u.y,u.z),h.push(g/r),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,v=(r+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nh(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ob extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ne extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ji extends Ne{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ab extends Yn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function Ha(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function lb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cb(n){function e(r,s){return n[r]-n[s]}const t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function Td(n,e,t){const i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){const l=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[l+c]}return r}function fm(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}class na{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){const l=t[1];e<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){const l=i+o>>>1;e<t[l]?o=l:i=l+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ub extends na{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(e,t,i){const r=this.parameterPositions;let s=e-2,o=e+1,l=r[s],c=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case _f:s=e,l=2*t-i;break;case vf:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _f:o=e,c=2*i-t;break;case vf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}const h=(i-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,a=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,M=f*m-f*_;for(let P=0;P!==l;++P)s[P]=p*o[d+P]+v*o[h+P]+x*o[c+P]+M*o[a+P];return s}}class hb extends na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(i-t)/(r-t),a=1-d;for(let u=0;u!==l;++u)s[u]=o[h+u]*a+o[c+u]*d;return s}}class fb extends na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class Si{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ha(t,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ha(e.times,Array),values:Ha(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hb(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ub(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ho:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case oc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){const i=this.times,r=i.length;let s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){const c=i[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(r!==void 0&&lb(r))for(let l=0,c=r.length;l!==c;++l){const h=r[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===oc,s=e.length-1;let o=1;for(let l=1;l<s;++l){let c=!1;const h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(r)c=!0;else{const a=l*i,u=a-i,f=a+i;for(let g=0;g!==i;++g){const _=t[a+g];if(_!==t[u+g]||_!==t[f+g]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];const a=l*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[a+f]}++o}}if(s>0){e[o]=e[s];for(let l=s*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}}Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Bs;class Js extends Si{}Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Ho;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class dm extends Si{}dm.prototype.ValueTypeName="color";class Gs extends Si{}Gs.prototype.ValueTypeName="number";class db extends na{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t);let h=e*l;for(let d=h+l;h!==d;h+=4)Tr.slerpFlat(s,0,o,h-l,o,h,c);return s}}class jr extends Si{InterpolantFactoryMethodLinear(e){return new db(this.times,this.values,this.getValueSize(),e)}}jr.prototype.ValueTypeName="quaternion";jr.prototype.DefaultInterpolation=Bs;jr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qs extends Si{}Qs.prototype.ValueTypeName="string";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=Ho;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Vs extends Si{}Vs.prototype.ValueTypeName="vector";class pb{constructor(e,t=-1,i,r=sg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=ci(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,l=i.length;o!==l;++o)t.push(gb(i[o]).scale(r));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){const t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=i.length;s!==o;++s)t.push(Si.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){const s=t.length,o=[];for(let l=0;l<s;l++){let c=[],h=[];c.push((l+s-1)%s,l,(l+1)%s),h.push(0,1,0);const d=cb(c);c=Td(c,1,d),h=Td(h,1,d),!r&&c[0]===0&&(c.push(s),h.push(h[0])),o.push(new Gs(".morphTargetInfluences["+t[l].name+"]",c,h).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){const r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){const r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){const h=e[l],d=h.name.match(s);if(d&&d.length>1){const a=d[1];let u=r[a];u||(r[a]=u=[]),u.push(h)}}const o=[];for(const l in r)o.push(this.CreateFromMorphTargetSequence(l,r[l],t,i));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(a,u,f,g,_){if(f.length!==0){const m=[],p=[];fm(f,m,p,g),m.length!==0&&_.push(new a(u,m,p))}},r=[],s=e.name||"default",o=e.fps||30,l=e.blendMode;let c=e.length||-1;const h=e.hierarchy||[];for(let a=0;a<h.length;a++){const u=h[a].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)f[u[g].morphTargets[_]]=-1;for(const _ in f){const m=[],p=[];for(let v=0;v!==u[g].morphTargets.length;++v){const x=u[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}r.push(new Gs(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{const f=".bones["+t[a].name+"]";i(Vs,f+".position",u,"pos",r),i(jr,f+".quaternion",u,"rot",r),i(Vs,f+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,l)}resetDuration(){const e=this.tracks;let t=0;for(let i=0,r=e.length;i!==r;++i){const s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function mb(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gs;case"vector":case"vector2":case"vector3":case"vector4":return Vs;case"color":return dm;case"quaternion":return jr;case"bool":case"boolean":return Js;case"string":return Qs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function gb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mb(n.type);if(n.times===void 0){const t=[],i=[];fm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}const ur={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class _b{constructor(e,t,i){const r=this;let s=!1,o=0,l=0,c;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){l++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,l),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,a){return h.push(d,a),this},this.removeHandler=function(d){const a=h.indexOf(d);return a!==-1&&h.splice(a,2),this},this.getHandler=function(d){for(let a=0,u=h.length;a<u;a+=2){const f=h[a],g=h[a+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const vb=new _b;class eo{constructor(e){this.manager=e!==void 0?e:vb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}eo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi={};class xb extends Error{constructor(e,t){super(e),this.response=t}}class pm extends eo{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=ur.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:i,onError:r});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:i,onError:r});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const d=Pi[e],a=h.body.getReader(),u=h.headers.get("Content-Length")||h.headers.get("X-File-Size"),f=u?parseInt(u):0,g=f!==0;let _=0;const m=new ReadableStream({start(p){v();function v(){a.read().then(({done:x,value:M})=>{if(x)p.close();else{_+=M.byteLength;const P=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,C=d.length;A<C;A++){const N=d[A];N.onProgress&&N.onProgress(P)}p.enqueue(M),v()}})}}});return new Response(m)}else throw new xb(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(d=>new DOMParser().parseFromString(d,l));case"json":return h.json();default:if(l===void 0)return h.text();{const a=/charset="?([^;"\s]*)"?/i.exec(l),u=a&&a[1]?a[1].toLowerCase():void 0,f=new TextDecoder(u);return h.arrayBuffer().then(g=>f.decode(g))}}}).then(h=>{ur.add(e,h);const d=Pi[e];delete Pi[e];for(let a=0,u=d.length;a<u;a++){const f=d[a];f.onLoad&&f.onLoad(h)}}).catch(h=>{const d=Pi[e];if(d===void 0)throw this.manager.itemError(e),h;delete Pi[e];for(let a=0,u=d.length;a<u;a++){const f=d[a];f.onError&&f.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yb extends eo{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ur.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const l=Go("img");function c(){d(),ur.add(e,this),t&&t(this),s.manager.itemEnd(e)}function h(a){d(),r&&r(a),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){l.removeEventListener("load",c,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class mm extends eo{constructor(e){super(e)}load(e,t,i,r){const s=new nn,o=new yb(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class ia extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class Mb extends ia{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fc=new He,Ed=new R,Ad=new R;class ih{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xu,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ad),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bb extends ih{constructor(){super(new yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=zs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Sb extends ia{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bb}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Rd=new He,po=new R,kc=new R;class wb extends ih{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),i.position.copy(po),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),r.makeTranslation(-po.x,-po.y,-po.z),Rd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd)}}class Tb extends ia{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new wb}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Eb extends ih{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gm extends ia{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Eb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ab extends ia{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class No{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,r=e.length;i<r;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Rb extends eo{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=ur.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(h=>{t&&t(h),s.manager.itemEnd(e)}).catch(h=>{r&&r(h)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader;const c=fetch(e,l).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(h){return ur.add(e,h),t&&t(h),s.manager.itemEnd(e),h}).catch(function(h){r&&r(h),ur.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});ur.add(e,c),s.manager.itemStart(e)}}class _m{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Cd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Cd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Cd(){return(typeof performance>"u"?Date:performance).now()}const rh="\\[\\]\\.:\\/",Cb=new RegExp("["+rh+"]","g"),sh="[^"+rh+"]",Pb="[^"+rh.replace("\\.","")+"]",Lb=/((?:WC+[\/:])*)/.source.replace("WC",sh),Ib=/(WCOD+)?/.source.replace("WCOD",Pb),Db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),Nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Ub=new RegExp("^"+Lb+Ib+Db+Nb+"$"),Ob=["material","materials","bones","map"];class Fb{constructor(e,t,i){const r=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();const i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){const i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class gt{constructor(e,t,i){this.path=t,this.parsedPath=i||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,i):new gt(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cb,"")}static parseTrackName(e){const t=Ub.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=i.nodeName.substring(r+1);Ob.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){const i=function(s){for(let o=0;o<s.length;o++){const l=s[o];if(l.name===t||l.uuid===t)return l;const c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,i=t.objectName,r=t.propertyName;let s=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}const o=e[r];if(o===void 0){const h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=Fb;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class kb{constructor(e,t,i=0,r=1/0){this.ray=new Jo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Wu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return wu(e,this,i,t),i.sort(Pd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)wu(e[r],this,i,t);return i.sort(Pd),i}}function Pd(n,e){return n.distance-e.distance}function wu(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const r=n.children;for(let s=0,o=r.length;s<o;s++)wu(r[s],e,t,!0)}}const Ld=new R;let Ga,Bc;class vm extends Tt{constructor(e=new R(0,0,1),t=new R(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",Ga===void 0&&(Ga=new Xt,Ga.setAttribute("position",new ht([0,0,0,0,1,0],3)),Bc=new Kn(0,.5,1,5,1),Bc.translate(0,-.5,0)),this.position.copy(t),this.line=new Bl(Ga,new Zu({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new ne(Bc,new ct({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ld.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ld,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ku}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ku);const oh=.7,xm=1,sn=.3,Bb=1.5,zb=.26,ge={moveSpeed:4.2,camY:8,camDz:4.5,stressRecover:1.5,stressBabyCry:2.5,stressDoorbell:.3,stressDoor:2,stressMess:.12,stressFlood:.12,stressSmell:1,smellRise:.25,smellFall:.5,deliverTime:12,courierSpeed:1.2,stressPhone:.3,callMin:25,callMax:50,talkTime:6,wakeRadius:3.2,skillChance:.75,callStress:10,tubFillTime:5,bathTime:4.17,floodSpread:3,floodMax:5,mopTime:2,hungerMin:4,hungerMax:9,immunity:20,rockTime:5,feedTime:5.52,reliefRate:8,workRate:1,wineDuration:12,wineRebound:10,wineReboundMul:2,drunkSlow:.6,dayLength:600,dayNightFrac:.7,kettleBoil:3,kettleCool:8},En=["diaper-dirty","pajama-dirty","bottle-dirty","trash-bag","garbage"],Hb=7;function Oi(n,e){return n+Math.random()*(e-n)}function Vr(n,e){let t=0;for(const i of n)i===e&&t++;return t}const kn=["###############","#....#..#.....#","#.............#","#....#..#.....#","#....#..#.....#","######..#######","######..##.####","#....#..#.....#","#....#........#","#.......#.....#","#....#..#.....#","######.########","...............","...............","..............."],ah=[{kind:"craft",x:1,z:1,label:"Раковина",transforms:{"kettle-empty":{to:"kettle-full",duration:3.67},"bottle-dirty":{to:"bottle-empty",duration:2.86}}},{kind:"kettle-base",x:2,z:1,label:"Чайник",holds:"kettle-empty"},{kind:"source",x:3,z:1,gives:"powder",label:"Смесь",stock:1},{kind:"source",x:4,z:1,gives:"bottle-empty",label:"Бутылочки",stock:2},{kind:"craft",x:1,z:3,label:"Смешать",required:["bottle-empty","powder","water"],produces:["bottle-milk"],duration:2.53,manual:!0,rot:Math.PI/2},{kind:"relief",x:10,z:1,label:"Диван"},{kind:"source",x:13,z:1,gives:"wine",label:"Бар",stock:0,drink:!0,rot:4.71238898038469},{kind:"work",x:13,z:3,label:"Компьютер",rot:4.71238898038469},{kind:"crib",x:9,z:6,label:"Кроватка"},{kind:"craft",x:11,z:6,label:"Сменить",required:["baby","diaper-clean","pajama-clean"],produces:["baby"],duration:3.56,manual:!0,babyStates:["diaper","undressed"]},{kind:"source",x:12,z:6,gives:"diaper-clean",label:"Подгузники",stock:3},{kind:"source",x:13,z:6,gives:"pajama-clean",label:"Пижамы",stock:3},{kind:"counter",x:10,z:6,label:""},{kind:"bin",x:4,z:3,label:"Ведро",solid:!0,max:2,rot:10.995574287564276},{kind:"bed",x:11,z:10,label:"Кровать",solid:!0,rot:Math.PI},{kind:"tub",x:3,z:7,label:"Искупать"},{kind:"counter",x:4,z:10,label:"Швабра",holds:"mop"},{kind:"craft",x:1,z:9,label:"Стирка",required:["pajama-dirty"],produces:["pajama-wet"],duration:6.45,enclosed:!0,rot:7.853981633974483},{kind:"craft",x:1,z:10,label:"Сушка",required:["pajama-wet"],produces:["pajama-clean"],duration:5.44,enclosed:!0,rot:7.853981633974483},{kind:"door",x:6,z:11,label:"Дверь"},{kind:"trash",x:12,z:13,label:"Контейнер",rot:10.995574287564276}],si=new Set(["5,1","5,3","5,4","5,5","5,6","5,7","5,8","5,10","5,11","5,14","8,1","8,3","8,4","8,5","8,6","8,7","8,9","8,10","8,11","8,14","1,5","2,5","3,5","4,5","9,5","10,5","11,5","12,5","13,5","1,11","2,11","3,11","4,11","7,11","9,11","10,11","11,11","12,11","13,11","14,10","14,9","14,8","14,7","14,4","14,3","14,2","14,1","13,0","12,0","11,0","10,0","9,0","7,0","6,0","4,0","3,0","2,0","1,0","0,1","0,2","0,3","0,4","1,6","2,6","3,6","4,6","0,7","0,8","0,9","0,10","10,6","0,11","14,11"]),Wo={courierSpawn:{x:6.5,z:15.6},catStart:{x:10.5,z:2.5},fence:{z:15,runs:[[-.05,5.85],[7.15,15.05]],gate:[5.95,7.05],sides:[[-.08,12.05,14.9],[15.08,12.05,14.9]]},flowers:[1.3,2.4,3.5,4.6,8.4,9.5,10.6,11.7].map(n=>[n,14.55]),bushes:[[.9,13.2,.8],[12.2,12.6,.9],[-1.5,16.5,1.1],[14.5,17,1]],mailbox:[7.9,15.45],gateLamp:[8.2,16.2],birds:[[2.2,.66,15],[9.8,.66,15],[12.1,.66,15]],butterflies:[[3.5,13.2],[8,13.8],[10.5,12.8]],fireflies:[[2.5,13.5],[5,14.2],[9,13.2],[11.5,14],[6.5,12.6]]},Gb=[["6,1","wood"],["6,2","wood"],["6,3","wood"],["6,4","wood"],["6,5","wood"],["6,6","wood"],["6,7","wood"],["6,8","wood"],["6,9","wood"],["6,10","wood"],["6,11","wood"]],Vb={Раковина:"sink",Чайник:"kettlebase",Дверь:"door",Диван:"couch",Бар:"bar",Вода:"sink",Смесь:"powder",Бутылочки:"bottles",Пижамы:"bottles",Смешать:"blend",Покормить:"chair",Кроватка:"crib",Искупать:"tub",Стирка:"machine",Сушка:"machine",Подгузники:"table",Сменить:"table",Завернуть:"pail",Ведро:"bin",Контейнер:"dumpster",Кровать:"bed",Компьютер:"computer"},Wb={counter:.72,tap:.72,kettlebase:.74,door:.4,couch:.5,bar:.72,stove:.72,powder:.72,bottles:.72,blend:.72,sink:.72,chair:.55,crib:.5,tub:.46,machine:.9,table:.93,tableD:.93,pail:.66,trash:.6,bin:.5,dumpster:.7,bed:.5,computer:.74},to=n=>n==="asleep",Hl={happy:"#7fb3ff",asleep:"#9fb0c8",hungry:"#ff7b7b",diaper:"#e0a93b",bath:"#6fcf97",undressed:"#ffce85",sleepy:"#b39ddb"},Xb={hungry:16734810,diaper:7327599,bath:5944575,undressed:16760909,sleepy:11771355},qb={happy:["😊 счастлив","rgba(80,160,255,.35)"],asleep:["😴 спит","rgba(120,150,200,.35)"],hungry:["😣 голоден","rgba(255,80,80,.45)"],diaper:["💩 подгузник","rgba(224,169,59,.5)"],bath:["🛁 купать","rgba(111,207,151,.5)"],undressed:["🧺 одеть","rgba(255,200,80,.45)"],sleepy:["😪 укачать","rgba(150,130,200,.45)"]},Et=kn[0].length,Bt=kn.length;function Ml(n){return n.kind==="source"?{type:"source",x:n.x,z:n.z,gives:n.gives,label:n.label,stock:n.stock??4,max:4,drink:!!n.drink}:n.kind==="trash"?{type:"trash",x:n.x,z:n.z,label:n.label}:n.kind==="crib"?{type:"crib",x:n.x,z:n.z,label:n.label}:n.kind==="kettle-base"?{type:"kettle-base",x:n.x,z:n.z,label:n.label,item:n.holds||null,timer:0}:n.kind==="door"?{type:"door",x:n.x,z:n.z,label:n.label,package:null,open:!1}:n.kind==="relief"?{type:"relief",x:n.x,z:n.z,label:n.label}:n.kind==="work"?{type:"work",x:n.x,z:n.z,label:n.label}:n.kind==="bin"?{type:"bin",x:n.x,z:n.z,label:n.label,stored:0,max:n.max??3}:n.kind==="bed"?{type:"bed",x:n.x,z:n.z,label:n.label,solid:!!n.solid}:n.kind==="tub"?{type:"tub",x:n.x,z:n.z,label:n.label,level:0,filling:!1,crafting:null}:n.kind==="counter"?{type:"counter",x:n.x,z:n.z,label:n.label,item:n.holds||null}:n.transforms?{type:"craft",x:n.x,z:n.z,label:n.label,transforms:n.transforms,required:[],produces:[],duration:2,manual:!0,babyState:null,inputs:[],readyOutputs:[],crafting:null}:{type:"craft",x:n.x,z:n.z,label:n.label,required:n.required,produces:n.produces,duration:n.duration||2,manual:!!n.manual,babyState:n.babyState||null,babyStates:n.babyStates||null,enclosed:!!n.enclosed,inputs:[],readyOutputs:[...n.seed||[]],crafting:null}}const Fe=ah.map(n=>{const e=Ml(n);return n.rot!=null&&(e._rot=n.rot),e}),bn=(n,e)=>Fe.find(t=>t.x===n&&t.z===e)||null,Gl=(n,e)=>kn[e][n]==="#",Vl=(n,e)=>n<0||e<0||n>=Et||e>=Bt||Gl(n,e),On=(n,e)=>n>=0&&e>=0&&n<Et&&e<Bt&&kn[e][n]===".";for(let n=0;n<Bt;n++)for(let e=0;e<Et;e++)!Gl(e,n)||bn(e,n)||si.has(e+","+n)||(On(e-1,n)||On(e+1,n)||On(e,n-1)||On(e,n+1))&&Fe.push({type:"counter",x:e,z:n,label:"",item:null});const q={state:"hungry",loc:bn(9,6),next:null,diaperCount:0,pendingBath:!1,rock:0},jb=()=>Hl[q.state],Yb=["hungry","diaper","sleepy","bath"];function ym(){if(!q.needBag||q.needBag.length===0){const e=[...Yb];for(let t=e.length-1;t>0;t--){const i=Math.floor(Math.random()*(t+1));[e[t],e[i]]=[e[i],e[t]]}e[0]===q.lastNeed&&e.length>1&&e.push(e.shift()),q.needBag=e}const n=q.needBag.shift();return q.lastNeed=n,n}const no=()=>E.dayTime/ge.dayLength,Wl=()=>no()>=ge.dayNightFrac;function Mm(){const n=no();return n<.3?1.3:n<.55?1:.7}const _r={maxStress:0,crySec:0,earned:0};function bm(){if(Wl()){q.next=null;return}const n=Mm();q.next={at:E.survived+(ge.immunity+Oi(ge.hungerMin,ge.hungerMax))*n,type:ym()}}function Tu(n){q.state="asleep",bm()}function lh(){const n=q.state;if(n==="sleepy")return E.held==="baby";if(n==="hungry"){const e=Fe.find(t=>t.type==="crib");return!!(e&&e.feeding)}if(n==="bath"){const e=Fe.find(t=>t.type==="tub");return!!(e&&e.crafting)}if(n==="diaper"||n==="undressed"){const e=q.loc;return!!(e&&typeof e=="object"&&e.type==="craft"&&e.crafting)}return!1}const st={temp:0,boiled:!1,spent:!1};function ra(){const n=st.temp;return n>.6?"hot":n>=.3?"ready":"cold"}const Sm=()=>ra()==="ready",je={open:!1,locked:!1,allowOnly:null,noDecline:!1},oi={money:50},Tn=[],Me={active:!1,x:0,z:0,tokens:[],label:"",leaving:!1,hold:!1},hr=Wo.courierSpawn,wm=1.5,on=new Set,Ms=new Map,ve={state:"idle",timer:0,nextAt:Oi(ge.callMin,ge.callMax),label:"",kind:"grandma",lines:[]},Ws=new Set,Xs={open:!1},Tm=()=>ge.rockTime*(Ws.has("rock")?.6:1),vr={drunkUntil:0,reboundUntil:0},$=new R(12.5,0,9.5),An={x:0,z:-1},pi={},kt=[],E={held:null,heldKey:null,heldPackage:null,stress:0,survived:0,running:!0,faceAngle:0,smell:0,moving:!1,busy:!1,resting:!1,working:!1,day:1,dayTime:0,sleepRequest:!1},Uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Kb=new Ol(-1,1,1,-1,0,1);class Zb extends Xt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const $b=new Zb;class Xl{constructor(e){this._mesh=new ne($b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Kb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ch extends Zr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=zi.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Xl(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Id extends Zr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Jb extends Zr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Qb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Z);this._width=i.width,this._height=i.height,t=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ch(Uo),this.copyPass.material.blending=hn,this.clock=new _m}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}Id!==void 0&&(o instanceof Id?i=!0:o instanceof Jb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class eS extends Zr{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new be}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Va={defines:{NUM_SAMPLES:7,NUM_RINGS:4,DIFFUSE_TEXTURE:0,PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},tDiffuse:{value:null},tNormal:{value:null},size:{value:new Z(512,512)},cameraNear:{value:1},cameraFar:{value:100},cameraProjectionMatrix:{value:new He},cameraInverseProjectionMatrix:{value:new He},scale:{value:1},intensity:{value:.1},bias:{value:.5},minResolution:{value:0},kernelRadius:{value:100},randomSeed:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		#include <common>

		varying vec2 vUv;

		#if DIFFUSE_TEXTURE == 1
		uniform sampler2D tDiffuse;
		#endif

		uniform highp sampler2D tDepth;
		uniform highp sampler2D tNormal;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float scale;
		uniform float intensity;
		uniform float bias;
		uniform float kernelRadius;
		uniform float minResolution;
		uniform vec2 size;
		uniform float randomSeed;

		// RGBA depth

		#include <packing>

		vec4 getDefaultColor( const in vec2 screenPosition ) {
			#if DIFFUSE_TEXTURE == 1
			return texture2D( tDiffuse, vUv );
			#else
			return vec4( 1.0 );
			#endif
		}

		float getDepth( const in vec2 screenPosition ) {
			return texture2D( tDepth, screenPosition ).x;
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );
			#else
			return orthographicDepthToViewZ( depth, cameraNear, cameraFar );
			#endif
		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {
			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];
			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );
			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;
		}

		vec3 getViewNormal( const in vec3 viewPosition, const in vec2 screenPosition ) {
			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );
		}

		float scaleDividedByCameraFar;
		float minResolutionMultipliedByCameraFar;

		float getOcclusion( const in vec3 centerViewPosition, const in vec3 centerViewNormal, const in vec3 sampleViewPosition ) {
			vec3 viewDelta = sampleViewPosition - centerViewPosition;
			float viewDistance = length( viewDelta );
			float scaledScreenDistance = scaleDividedByCameraFar * viewDistance;

			return max(0.0, (dot(centerViewNormal, viewDelta) - minResolutionMultipliedByCameraFar) / scaledScreenDistance - bias) / (1.0 + pow2( scaledScreenDistance ) );
		}

		// moving costly divides into consts
		const float ANGLE_STEP = PI2 * float( NUM_RINGS ) / float( NUM_SAMPLES );
		const float INV_NUM_SAMPLES = 1.0 / float( NUM_SAMPLES );

		float getAmbientOcclusion( const in vec3 centerViewPosition ) {
			// precompute some variables require in getOcclusion.
			scaleDividedByCameraFar = scale / cameraFar;
			minResolutionMultipliedByCameraFar = minResolution * cameraFar;
			vec3 centerViewNormal = getViewNormal( centerViewPosition, vUv );

			// jsfiddle that shows sample pattern: https://jsfiddle.net/a16ff1p7/
			float angle = rand( vUv + randomSeed ) * PI2;
			vec2 radius = vec2( kernelRadius * INV_NUM_SAMPLES ) / size;
			vec2 radiusStep = radius;

			float occlusionSum = 0.0;
			float weightSum = 0.0;

			for( int i = 0; i < NUM_SAMPLES; i ++ ) {
				vec2 sampleUv = vUv + vec2( cos( angle ), sin( angle ) ) * radius;
				radius += radiusStep;
				angle += ANGLE_STEP;

				float sampleDepth = getDepth( sampleUv );
				if( sampleDepth >= ( 1.0 - EPSILON ) ) {
					continue;
				}

				float sampleViewZ = getViewZ( sampleDepth );
				vec3 sampleViewPosition = getViewPosition( sampleUv, sampleDepth, sampleViewZ );
				occlusionSum += getOcclusion( centerViewPosition, centerViewNormal, sampleViewPosition );
				weightSum += 1.0;
			}

			if( weightSum == 0.0 ) discard;

			return occlusionSum * ( intensity / weightSum );
		}

		void main() {
			float centerDepth = getDepth( vUv );
			if( centerDepth >= ( 1.0 - EPSILON ) ) {
				discard;
			}

			float centerViewZ = getViewZ( centerDepth );
			vec3 viewPosition = getViewPosition( vUv, centerDepth, centerViewZ );

			float ambientOcclusion = getAmbientOcclusion( viewPosition );

			gl_FragColor = getDefaultColor( vUv );
			gl_FragColor.xyz *=  1.0 - ambientOcclusion;
		}`},Qi={defines:{KERNEL_RADIUS:4,DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tDiffuse:{value:null},size:{value:new Z(512,512)},sampleUvOffsets:{value:[new Z(0,0)]},sampleWeights:{value:[1]},tDepth:{value:null},cameraNear:{value:10},cameraFar:{value:1e3},depthCutoff:{value:10}},vertexShader:`

		#include <common>

		uniform vec2 size;

		varying vec2 vUv;
		varying vec2 vInvSize;

		void main() {
			vUv = uv;
			vInvSize = 1.0 / size;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		#include <common>
		#include <packing>

		uniform sampler2D tDiffuse;
		uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform float depthCutoff;

		uniform vec2 sampleUvOffsets[ KERNEL_RADIUS + 1 ];
		uniform float sampleWeights[ KERNEL_RADIUS + 1 ];

		varying vec2 vUv;
		varying vec2 vInvSize;

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );
			#else
			return orthographicDepthToViewZ( depth, cameraNear, cameraFar );
			#endif
		}

		void main() {
			float depth = getDepth( vUv );
			if( depth >= ( 1.0 - EPSILON ) ) {
				discard;
			}

			float centerViewZ = -getViewZ( depth );
			bool rBreak = false, lBreak = false;

			float weightSum = sampleWeights[0];
			vec4 diffuseSum = texture2D( tDiffuse, vUv ) * weightSum;

			for( int i = 1; i <= KERNEL_RADIUS; i ++ ) {

				float sampleWeight = sampleWeights[i];
				vec2 sampleUvOffset = sampleUvOffsets[i] * vInvSize;

				vec2 sampleUv = vUv + sampleUvOffset;
				float viewZ = -getViewZ( getDepth( sampleUv ) );

				if( abs( viewZ - centerViewZ ) > depthCutoff ) rBreak = true;

				if( ! rBreak ) {
					diffuseSum += texture2D( tDiffuse, sampleUv ) * sampleWeight;
					weightSum += sampleWeight;
				}

				sampleUv = vUv - sampleUvOffset;
				viewZ = -getViewZ( getDepth( sampleUv ) );

				if( abs( viewZ - centerViewZ ) > depthCutoff ) lBreak = true;

				if( ! lBreak ) {
					diffuseSum += texture2D( tDiffuse, sampleUv ) * sampleWeight;
					weightSum += sampleWeight;
				}

			}

			gl_FragColor = diffuseSum / weightSum;
		}`},bl={createSampleWeights:function(n,e){const t=[];for(let i=0;i<=n;i++)t.push(tS(i,e));return t},createSampleOffsets:function(n,e){const t=[];for(let i=0;i<=n;i++)t.push(e.clone().multiplyScalar(i));return t},configure:function(n,e,t,i){n.defines.KERNEL_RADIUS=e,n.uniforms.sampleUvOffsets.value=bl.createSampleOffsets(e,i),n.uniforms.sampleWeights.value=bl.createSampleWeights(e,t),n.needsUpdate=!0}};function tS(n,e){return Math.exp(-(n*n)/(2*(e*e)))/(Math.sqrt(2*Math.PI)*e)}class Xo extends Zr{constructor(e,t,i=new Z(256,256)){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.originalClearColor=new be,this._oldClearColor=new be,this.oldClearAlpha=1,this.params={output:0,saoBias:.5,saoIntensity:.18,saoScale:1,saoKernelRadius:100,saoMinResolution:0,saoBlur:!0,saoBlurRadius:8,saoBlurStdDev:4,saoBlurDepthCutoff:.01},this.resolution=new Z(i.x,i.y),this.saoRenderTarget=new Cn(this.resolution.x,this.resolution.y,{type:li}),this.blurIntermediateRenderTarget=this.saoRenderTarget.clone();const r=new Fl;r.format=qr,r.type=gr,this.normalRenderTarget=new Cn(this.resolution.x,this.resolution.y,{minFilter:Vt,magFilter:Vt,type:li,depthTexture:r}),this.normalMaterial=new ab,this.normalMaterial.blending=hn,this.saoMaterial=new tn({defines:Object.assign({},Va.defines),fragmentShader:Va.fragmentShader,vertexShader:Va.vertexShader,uniforms:zi.clone(Va.uniforms)}),this.saoMaterial.extensions.derivatives=!0,this.saoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.saoMaterial.uniforms.tDepth.value=r,this.saoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.saoMaterial.uniforms.size.value.set(this.resolution.x,this.resolution.y),this.saoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.saoMaterial.uniforms.cameraProjectionMatrix.value=this.camera.projectionMatrix,this.saoMaterial.blending=hn,this.vBlurMaterial=new tn({uniforms:zi.clone(Qi.uniforms),defines:Object.assign({},Qi.defines),vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader}),this.vBlurMaterial.defines.DEPTH_PACKING=0,this.vBlurMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.vBlurMaterial.uniforms.tDiffuse.value=this.saoRenderTarget.texture,this.vBlurMaterial.uniforms.tDepth.value=r,this.vBlurMaterial.uniforms.size.value.set(this.resolution.x,this.resolution.y),this.vBlurMaterial.blending=hn,this.hBlurMaterial=new tn({uniforms:zi.clone(Qi.uniforms),defines:Object.assign({},Qi.defines),vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader}),this.hBlurMaterial.defines.DEPTH_PACKING=0,this.hBlurMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.hBlurMaterial.uniforms.tDiffuse.value=this.blurIntermediateRenderTarget.texture,this.hBlurMaterial.uniforms.tDepth.value=r,this.hBlurMaterial.uniforms.size.value.set(this.resolution.x,this.resolution.y),this.hBlurMaterial.blending=hn,this.materialCopy=new tn({uniforms:zi.clone(Uo.uniforms),vertexShader:Uo.vertexShader,fragmentShader:Uo.fragmentShader,blending:hn}),this.materialCopy.transparent=!0,this.materialCopy.depthTest=!1,this.materialCopy.depthWrite=!1,this.materialCopy.blending=uu,this.materialCopy.blendSrc=yp,this.materialCopy.blendDst=hu,this.materialCopy.blendEquation=Fi,this.materialCopy.blendSrcAlpha=xp,this.materialCopy.blendDstAlpha=hu,this.materialCopy.blendEquationAlpha=Fi,this.fsQuad=new Xl(null)}render(e,t,i){this.renderToScreen&&(this.materialCopy.blending=hn,this.materialCopy.uniforms.tDiffuse.value=i.texture,this.materialCopy.needsUpdate=!0,this.renderPass(e,this.materialCopy,null)),e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,this.saoMaterial.uniforms.bias.value=this.params.saoBias,this.saoMaterial.uniforms.intensity.value=this.params.saoIntensity,this.saoMaterial.uniforms.scale.value=this.params.saoScale,this.saoMaterial.uniforms.kernelRadius.value=this.params.saoKernelRadius,this.saoMaterial.uniforms.minResolution.value=this.params.saoMinResolution,this.saoMaterial.uniforms.cameraNear.value=this.camera.near,this.saoMaterial.uniforms.cameraFar.value=this.camera.far;const s=this.params.saoBlurDepthCutoff*(this.camera.far-this.camera.near);this.vBlurMaterial.uniforms.depthCutoff.value=s,this.hBlurMaterial.uniforms.depthCutoff.value=s,this.vBlurMaterial.uniforms.cameraNear.value=this.camera.near,this.vBlurMaterial.uniforms.cameraFar.value=this.camera.far,this.hBlurMaterial.uniforms.cameraNear.value=this.camera.near,this.hBlurMaterial.uniforms.cameraFar.value=this.camera.far,this.params.saoBlurRadius=Math.floor(this.params.saoBlurRadius),(this.prevStdDev!==this.params.saoBlurStdDev||this.prevNumSamples!==this.params.saoBlurRadius)&&(bl.configure(this.vBlurMaterial,this.params.saoBlurRadius,this.params.saoBlurStdDev,new Z(0,1)),bl.configure(this.hBlurMaterial,this.params.saoBlurRadius,this.params.saoBlurStdDev,new Z(1,0)),this.prevStdDev=this.params.saoBlurStdDev,this.prevNumSamples=this.params.saoBlurRadius),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.renderPass(e,this.saoMaterial,this.saoRenderTarget,16777215,1),this.params.saoBlur&&(this.renderPass(e,this.vBlurMaterial,this.blurIntermediateRenderTarget,16777215,1),this.renderPass(e,this.hBlurMaterial,this.saoRenderTarget,16777215,1));const o=this.materialCopy;this.params.output===Xo.OUTPUT.Normal?(this.materialCopy.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.materialCopy.needsUpdate=!0):(this.materialCopy.uniforms.tDiffuse.value=this.saoRenderTarget.texture,this.materialCopy.needsUpdate=!0),this.params.output===Xo.OUTPUT.Default?o.blending=uu:o.blending=hn,this.renderPass(e,o,this.renderToScreen?null:i),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}renderPass(e,t,i,r,s){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=l,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,i,r,s){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=l,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.saoRenderTarget.setSize(e,t),this.blurIntermediateRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.saoMaterial.uniforms.size.value.set(e,t),this.saoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.saoMaterial.uniforms.cameraProjectionMatrix.value=this.camera.projectionMatrix,this.saoMaterial.needsUpdate=!0,this.vBlurMaterial.uniforms.size.value.set(e,t),this.vBlurMaterial.needsUpdate=!0,this.hBlurMaterial.uniforms.size.value.set(e,t),this.hBlurMaterial.needsUpdate=!0}dispose(){this.saoRenderTarget.dispose(),this.blurIntermediateRenderTarget.dispose(),this.normalRenderTarget.dispose(),this.normalMaterial.dispose(),this.saoMaterial.dispose(),this.vBlurMaterial.dispose(),this.hBlurMaterial.dispose(),this.materialCopy.dispose(),this.fsQuad.dispose()}}Xo.OUTPUT={Default:0,SAO:1,Normal:2};const nS={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new be(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class qs extends Zr{constructor(e,t,i,r){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Z(e.x,e.y):new Z(256,256),this.clearColor=new be(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(s,o,{type:li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let a=0;a<this.nMips;a++){const u=new Cn(s,o,{type:li});u.texture.name="UnrealBloomPass.h"+a,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Cn(s,o,{type:li});f.texture.name="UnrealBloomPass.v"+a,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const l=nS;this.highPassUniforms=zi.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let a=0;a<this.nMips;a++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[a])),this.separableBlurMaterials[a].uniforms.invSize.value=new Z(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Uo;this.copyUniforms=zi.clone(d.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:cu,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new be,this.oldClearAlpha=1,this.basic=new ct,this.fsQuad=new Xl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Z(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=qs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=qs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Z(.5,.5)},direction:{value:new Z(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}qs.BlurDirectionX=new Z(1,0);qs.BlurDirectionY=new Z(0,1);const iS={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class rS extends Zr{constructor(){super();const e=iS;this.uniforms=zi.clone(e.uniforms),this.material=new ob({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Xl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Tp&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const sS={name:"VignetteShader",uniforms:{tDiffuse:{value:null},offset:{value:1},darkness:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float offset;
		uniform float darkness;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			// Eskil's vignette

			vec4 texel = texture2D( tDiffuse, vUv );
			vec2 uv = ( vUv - vec2( 0.5 ) ) * vec2( offset );
			gl_FragColor = vec4( mix( texel.rgb, vec3( 1.0 - darkness ), dot( uv, uv ) ), texel.a );

		}`},oS=["В моё время пелёнки кипятили, а не эти ваши памперсы!","Ты его не так держишь, дай сюда… ой, по телефону же.","А водичку с укропчиком давала? От животика первое дело.","Сквозняк! Закрой форточку, простудишь дитятко!","Я троих вырастила — и ничего, все живы-здоровы.","Кутать надо! Шапочку надень, ушки застудит.","Не приучай к рукам — избалуешь, потом наплачешься.","Ты сама-то поела? Худая на фото, смотреть страшно.","А когда за вторым? Часики-то тикают, между прочим.","Дай ему корочку хлебную пожевать — зубки быстрее полезут.","Телевизор не включай при дитяти — глазки испортит!","Положи под подушку ножик — от сглаза, бабка Нюра советовала."],aS=["Алё, это химчистка? Нет?.. А куда я попал?","Девушка, вы по поводу вакансии звонили?","Это квартира Петровых? …А кто это вообще?","Слышь, Серёгу позови. Какого Серёгу? Ну Серёгу!","Я по объявлению — диван ещё продаёте?","Простите, кажется, ошибся номером… или нет?"],lS=["Поздравляем! Вы выиграли миллион, продиктуйте код из СМС…","Здравствуйте, вас беспокоит служба безопасности банка!","Уникальное предложение: пластиковые окна со скидкой 90%!","Ваш номер участвует в розыгрыше автомобиля, нажмите 1…","Оцените качество связи по десятибалльной шкале…","Только сегодня — инвестиции в крипту с гарантией дохода!"];function cS(n,e){const i=[...n==="spam"?lS:n==="stranger"?aS:oS];for(let r=i.length-1;r>0;r--){const s=Math.floor(Math.random()*(r+1));[i[r],i[s]]=[i[s],i[r]]}return i.slice(0,e)}const Dd=["Баю-баюшки-баю… 🎵","Не ложися на краю… 🎵","Придёт серенький волчок… 🎵","И ухватит за бочок… 🎵","Спи, моя радость, усни… 🎵","Баю-бай, баю-бай… 🎵"],uS={grandma:"👵",stranger:"🤨",spam:"🤖"};function Nd(n,e){if(e===og)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===_u||e===Op){let t=n.getIndex();if(t===null){const o=[],l=n.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}const i=t.count-2,r=[];if(e===_u)for(let o=1;o<=i;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=n.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}class hS extends eo{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new gS(t)}),this.register(function(t){return new TS(t)}),this.register(function(t){return new ES(t)}),this.register(function(t){return new AS(t)}),this.register(function(t){return new vS(t)}),this.register(function(t){return new xS(t)}),this.register(function(t){return new yS(t)}),this.register(function(t){return new MS(t)}),this.register(function(t){return new mS(t)}),this.register(function(t){return new bS(t)}),this.register(function(t){return new _S(t)}),this.register(function(t){return new wS(t)}),this.register(function(t){return new SS(t)}),this.register(function(t){return new dS(t)}),this.register(function(t){return new RS(t)}),this.register(function(t){return new CS(t)})}load(e,t,i,r){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=No.extractUrlBase(e);o=No.resolveURL(h,this.path)}else o=No.extractUrlBase(e);this.manager.itemStart(e);const l=function(h){r?r(h):console.error(h),s.manager.itemError(e),s.manager.itemEnd(e)},c=new pm(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(h){try{s.parse(h,o,function(d){t(d),s.manager.itemEnd(e)},l)}catch(d){l(d)}},i,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s;const o={},l={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Em){try{o[ot.KHR_BINARY_GLTF]=new PS(e)}catch(a){r&&r(a);return}s=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new VS(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const a=this.pluginCallbacks[d](h);a.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[a.name]=a,o[a.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){const a=s.extensionsUsed[d],u=s.extensionsRequired||[];switch(a){case ot.KHR_MATERIALS_UNLIT:o[a]=new pS;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[a]=new LS(s,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[a]=new IS;break;case ot.KHR_MESH_QUANTIZATION:o[a]=new DS;break;default:u.indexOf(a)>=0&&l[a]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+a+'".')}}h.setExtensions(o),h.setPlugins(l),h.parse(i,r)}parseAsync(e,t){const i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}}function fS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}const ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class dS{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,i="light:"+e;let r=t.cache.get(i);if(r)return r;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let h;const d=new be(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],rn);const a=c.range!==void 0?c.range:0;switch(c.type){case"directional":h=new gm(d),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Tb(d),h.distance=a;break;case"spot":h=new Sb(d),h.distance=a,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,h.angle=c.spot.outerConeAngle,h.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return h.position.set(0,0,0),h.decay=2,or(h,c),c.intensity!==void 0&&(h.intensity=c.intensity),h.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,i=this.parser,s=i.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return i._getNodeRef(t.cache,l,c)})}}class pS{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return ct}extendParams(e,t,i){const r=[];e.color=new be(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],rn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,At))}return Promise.all(r)}}class mS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class gS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const l=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Z(l,l)}return Promise.all(s)}}class _S{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class vS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){const l=o.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],rn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,At)),o.sheenRoughnessTexture!==void 0&&s.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class xS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class yS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const l=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(l[0],l[1],l[2],rn),Promise.all(s)}}class MS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class bS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));const l=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(l[0],l[1],l[2],rn),o.specularColorTexture!==void 0&&s.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,At)),Promise.all(s)}}class SS{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class wS{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:ji}extendMaterialParams(e,t){const i=this.parser,r=i.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class TS{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class ES{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let c=i.textureLoader;if(l.uri){const h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return i.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class AS{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=r.images[o.source];let c=i.textureLoader;if(l.uri){const h=i.options.manager.getHandler(l.uri);h!==null&&(c=h)}return this.detectSupport().then(function(h){if(h)return i.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class RS{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const c=r.byteOffset||0,h=r.byteLength||0,d=r.count,a=r.byteStride,u=new Uint8Array(l,c,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,a,u,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(d*a);return o.decodeGltfBuffer(new Uint8Array(f),d,a,u,r.mode,r.filter),f})})}else return null}}class CS{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==Hn.TRIANGLES&&h.mode!==Hn.TRIANGLE_STRIP&&h.mode!==Hn.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,l=[],c={};for(const h in o)l.push(this.parser.getDependency("accessor",o[h]).then(d=>(c[h]=d,c[h])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(h=>{const d=h.pop(),a=d.isGroup?d.children:[d],u=h[0].count,f=[];for(const g of a){const _=new He,m=new R,p=new Tr,v=new R(1,1,1),x=new GM(g.geometry,g.material,u);for(let M=0;M<u;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),x.setMatrixAt(M,_.compose(m,p,v));for(const M in c)if(M==="_COLOR_0"){const P=c[M];x.instanceColor=new bu(P.array,P.itemSize,P.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,c[M]);Tt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Em="glTF",mo=12,Ud={JSON:1313821514,BIN:5130562};class PS{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,mo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Em)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-mo,s=new DataView(e,mo);let o=0;for(;o<r;){const l=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===Ud.JSON){const h=new Uint8Array(e,mo+o,l);this.content=i.decode(h)}else if(c===Ud.BIN){const h=mo+o;this.body=e.slice(h,h+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class LS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},c={},h={};for(const d in o){const a=Eu[d]||d.toLowerCase();l[a]=o[d]}for(const d in e.attributes){const a=Eu[d]||d.toLowerCase();if(o[d]!==void 0){const u=i.accessors[e.attributes[d]],f=Ps[u.componentType];h[a]=f.name,c[a]=u.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(a,u){r.decodeDracoFile(d,function(f){for(const g in f.attributes){const _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}a(f)},l,h,rn,u)})})}}class IS{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class DS{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}}class Am extends na{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=l*2,h=l*3,d=r-t,a=(i-t)/d,u=a*a,f=u*a,g=e*h,_=g-h,m=-2*f+3*u,p=f-u,v=1-m,x=p-u+a;for(let M=0;M!==l;M++){const P=o[_+M+l],A=o[_+M+c]*d,C=o[g+M+l],N=o[g+M]*d;s[M]=v*P+x*A+m*C+p*N}return s}}const NS=new Tr;class US extends Am{interpolate_(e,t,i,r){const s=super.interpolate_(e,t,i,r);return NS.fromArray(s).normalize().toArray(s),s}}const Hn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Od={9728:Vt,9729:fn,9984:gu,9985:Ap,9986:al,9987:Xr},Fd={33071:Xn,33648:ml,10497:Wr},zc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},er={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},OS={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Ho},Hc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function FS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ne({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wi})),n.DefaultMaterial}function Ir(n,e,t){for(const i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function or(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kS(n,e,t){let i=!1,r=!1,s=!1;for(let h=0,d=e.length;h<d;h++){const a=e[h];if(a.POSITION!==void 0&&(i=!0),a.NORMAL!==void 0&&(r=!0),a.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);const o=[],l=[],c=[];for(let h=0,d=e.length;h<d;h++){const a=e[h];if(i){const u=a.POSITION!==void 0?t.getDependency("accessor",a.POSITION):n.attributes.position;o.push(u)}if(r){const u=a.NORMAL!==void 0?t.getDependency("accessor",a.NORMAL):n.attributes.normal;l.push(u)}if(s){const u=a.COLOR_0!==void 0?t.getDependency("accessor",a.COLOR_0):n.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){const d=h[0],a=h[1],u=h[2];return i&&(n.morphAttributes.position=d),r&&(n.morphAttributes.normal=a),s&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function BS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zS(n){let e;const t=n.extensions&&n.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Gc(t.attributes):e=n.indices+":"+Gc(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Gc(n.targets[i]);return e}function Gc(n){let e="";const t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Au(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function HS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}const GS=new He;class VS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=!1,s=-1;typeof navigator<"u"&&(i=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,r=navigator.userAgent.indexOf("Firefox")>-1,s=r?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||i||r&&s<98?this.textureLoader=new mm(this.options.manager):this.textureLoader=new Rb(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const l={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Ir(s,l,r),or(l,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){const o=t[r].joints;for(let l=0,c=o.length;l<c;l++)e[o[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){const o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;const r=i.clone(),s=(o,l)=>{const c=this.associations.get(o);c!=null&&this.associations.set(l,c);for(const[h,d]of o.children.entries())s(d,l.children[h])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=e(t[i]);if(r)return r}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){const i=e+":"+t;let r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){const i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(s,o){i.load(No.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){const t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const o=zc[r.type],l=Ps[r.componentType],c=r.normalized===!0,h=new l(r.count*o);return Promise.resolve(new Mn(h,o,c))}const s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){const l=o[0],c=zc[r.type],h=Ps[r.componentType],d=h.BYTES_PER_ELEMENT,a=d*c,u=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0;let _,m;if(f&&f!==a){const p=Math.floor(u/f),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count;let x=t.cache.get(v);x||(_=new h(l,p*f,r.count*f/d),x=new nm(_,f/d),t.cache.add(v,x)),m=new Vo(x,c,u%f/d,g)}else l===null?_=new h(r.count*c):_=new h(l,u,r.count*c),m=new Mn(_,c,g);if(r.sparse!==void 0){const p=zc.SCALAR,v=Ps[r.sparse.indices.componentType],x=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,P=new v(o[1],x,r.sparse.count*p),A=new h(o[2],M,r.sparse.count*c);l!==null&&(m=new Mn(m.array.slice(),m.itemSize,m.normalized));for(let C=0,N=P.length;C<N;C++){const y=P[C];if(m.setX(y,A[C*c]),c>=2&&m.setY(y,A[C*c+1]),c>=3&&m.setZ(y,A[C*c+2]),c>=4&&m.setW(y,A[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){const t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s];let l=this.textureLoader;if(o.uri){const c=i.manager.getHandler(o.uri);c!==null&&(l=c)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,i){const r=this,s=this.json,o=s.textures[e],l=s.images[t],c=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const h=this.loadImageSource(t,i).then(function(d){d.flipY=!1,d.name=o.name||l.name||"",d.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(d.name=l.uri);const u=(s.samplers||{})[o.sampler]||{};return d.magFilter=Od[u.magFilter]||fn,d.minFilter=Od[u.minFilter]||Xr,d.wrapS=Fd[u.wrapS]||Wr,d.wrapT=Fd[u.wrapT]||Wr,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=h,h}loadImageSource(e,t){const i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(a=>a.clone());const o=r.images[e],l=self.URL||self.webkitURL;let c=o.uri||"",h=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(a){h=!0;const u=new Blob([a],{type:o.mimeType});return c=l.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(c).then(function(a){return new Promise(function(u,f){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new nn(_);m.needsUpdate=!0,u(m)}),t.load(No.resolveURL(a,s.path),g,void 0,f)})}).then(function(a){return h===!0&&l.revokeObjectURL(c),a.userData.mimeType=o.mimeType||HS(o.uri),a}).catch(function(a){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),a});return this.sourceCache[e]=d,d}assignTexture(e,t,i,r){const s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[ot.KHR_TEXTURE_TRANSFORM]){const l=i.extensions!==void 0?i.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const c=s.associations.get(o);o=s.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let i=e.material;const r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+i.uuid;let c=this.cache.get(l);c||(c=new am,Yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(l,c)),i=c}else if(e.isLine){const l="LineBasicMaterial:"+i.uuid;let c=this.cache.get(l);c||(c=new Zu,Yn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(l,c)),i=c}if(r||s||o){let l="ClonedMaterial:"+i.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ne}loadMaterial(e){const t=this,i=this.json,r=this.extensions,s=i.materials[e];let o;const l={},c=s.extensions||{},h=[];if(c[ot.KHR_MATERIALS_UNLIT]){const a=r[ot.KHR_MATERIALS_UNLIT];o=a.getMaterialType(),h.push(a.extendParams(l,s,t))}else{const a=s.pbrMetallicRoughness||{};if(l.color=new be(1,1,1),l.opacity=1,Array.isArray(a.baseColorFactor)){const u=a.baseColorFactor;l.color.setRGB(u[0],u[1],u[2],rn),l.opacity=u[3]}a.baseColorTexture!==void 0&&h.push(t.assignTexture(l,"map",a.baseColorTexture,At)),l.metalness=a.metallicFactor!==void 0?a.metallicFactor:1,l.roughness=a.roughnessFactor!==void 0?a.roughnessFactor:1,a.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(l,"metalnessMap",a.metallicRoughnessTexture)),h.push(t.assignTexture(l,"roughnessMap",a.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),h.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Wn);const d=s.alphaMode||Hc.OPAQUE;if(d===Hc.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,d===Hc.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ct&&(h.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new Z(1,1),s.normalTexture.scale!==void 0)){const a=s.normalTexture.scale;l.normalScale.set(a,a)}if(s.occlusionTexture!==void 0&&o!==ct&&(h.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ct){const a=s.emissiveFactor;l.emissive=new be().setRGB(a[0],a[1],a[2],rn)}return s.emissiveTexture!==void 0&&o!==ct&&h.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,At)),Promise.all(h).then(function(){const a=new o(l);return s.name&&(a.name=s.name),or(a,s),t.associations.set(a,{materials:e}),s.extensions&&Ir(r,a,s),a})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,i=this.extensions,r=this.primitiveCache;function s(l){return i[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return kd(c,l,t)})}const o=[];for(let l=0,c=e.length;l<c;l++){const h=e[l],d=zS(h),a=r[d];if(a)o.push(a.promise);else{let u;h.extensions&&h.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?u=s(h):u=kd(new Xt,h,t),r[d]={primitive:h,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,l=[];for(let c=0,h=o.length;c<h;c++){const d=o[c].material===void 0?FS(this.cache):this.getDependency("material",o[c].material);l.push(d)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(c){const h=c.slice(0,c.length-1),d=c[c.length-1],a=[];for(let f=0,g=d.length;f<g;f++){const _=d[f],m=o[f];let p;const v=h[f];if(m.mode===Hn.TRIANGLES||m.mode===Hn.TRIANGLE_STRIP||m.mode===Hn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new BM(_,v):new ne(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Hn.TRIANGLE_STRIP?p.geometry=Nd(p.geometry,Op):m.mode===Hn.TRIANGLE_FAN&&(p.geometry=Nd(p.geometry,_u));else if(m.mode===Hn.LINES)p=new VM(_,v);else if(m.mode===Hn.LINE_STRIP)p=new Bl(_,v);else if(m.mode===Hn.LINE_LOOP)p=new WM(_,v);else if(m.mode===Hn.POINTS)p=new XM(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&BS(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),or(p,s),m.extensions&&Ir(r,p,m),t.assignFinalMaterial(p),a.push(p)}for(let f=0,g=a.length;f<g;f++)t.associations.set(a[f],{meshes:e,primitives:f});if(a.length===1)return s.extensions&&Ir(r,a[0],s),a[0];const u=new ut;s.extensions&&Ir(r,u,s),t.associations.set(u,{meshes:e});for(let f=0,g=a.length;f<g;f++)u.add(a[f]);return u})}loadCamera(e){let t;const i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new yn(Lg.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ol(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),or(t,i),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const s=r.pop(),o=r,l=[],c=[];for(let h=0,d=o.length;h<d;h++){const a=o[h];if(a){l.push(a);const u=new He;s!==null&&u.fromArray(s.array,h*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new Ku(l,c)})}loadAnimation(e){const t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],l=[],c=[],h=[],d=[];for(let a=0,u=r.channels.length;a<u;a++){const f=r.channels[a],g=r.samplers[f.sampler],_=f.target,m=_.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),h.push(g),d.push(_))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h),Promise.all(d)]).then(function(a){const u=a[0],f=a[1],g=a[2],_=a[3],m=a[4],p=[];for(let v=0,x=u.length;v<x;v++){const M=u[v],P=f[v],A=g[v],C=_[v],N=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const y=i._createAnimationTracks(M,P,A,C,N);if(y)for(let w=0;w<y.length;w++)p.push(y[w])}return new pb(s,void 0,p)})}createNodeMesh(e){const t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){const o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let c=0,h=r.weights.length;c<h;c++)l.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){const t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],l=r.children||[];for(let h=0,d=l.length;h<d;h++)o.push(i.getDependency("node",l[h]));const c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(h){const d=h[0],a=h[1],u=h[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,GS)});for(let f=0,g=a.length;f<g;f++)d.add(a[f]);return d})}_loadNodeShallow(e){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",l=[],c=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(e)});return c&&l.push(c),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(h){return r._getNodeRef(r.cameraCache,s.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(e)}).forEach(function(h){l.push(h)}),this.nodeCache[e]=Promise.all(l).then(function(h){let d;if(s.isBone===!0?d=new sm:h.length>1?d=new ut:h.length===1?d=h[0]:d=new Tt,d!==h[0])for(let a=0,u=h.length;a<u;a++)d.add(h[a]);if(s.name&&(d.userData.name=s.name,d.name=o),or(d,s),s.extensions&&Ir(i,d,s),s.matrix!==void 0){const a=new He;a.fromArray(s.matrix),d.applyMatrix4(a)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,i=this.json.scenes[e],r=this,s=new ut;i.name&&(s.name=r.createUniqueName(i.name)),or(s,i),i.extensions&&Ir(t,s,i);const o=i.nodes||[],l=[];for(let c=0,h=o.length;c<h;c++)l.push(r.getDependency("node",o[c]));return Promise.all(l).then(function(c){for(let d=0,a=c.length;d<a;d++)s.add(c[d]);const h=d=>{const a=new Map;for(const[u,f]of r.associations)(u instanceof Yn||u instanceof nn)&&a.set(u,f);return d.traverse(u=>{const f=r.associations.get(u);f!=null&&a.set(u,f)}),a};return r.associations=h(s),s})}_createAnimationTracks(e,t,i,r,s){const o=[],l=e.name?e.name:e.uuid,c=[];er[s.path]===er.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(l);let h;switch(er[s.path]){case er.weights:h=Gs;break;case er.rotation:h=jr;break;case er.position:case er.scale:h=Vs;break;default:switch(i.itemSize){case 1:h=Gs;break;case 2:case 3:default:h=Vs;break}break}const d=r.interpolation!==void 0?OS[r.interpolation]:Bs,a=this._getArrayFromAccessor(i);for(let u=0,f=c.length;u<f;u++){const g=new h(c[u]+"."+er[s.path],t.array,a,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const i=Au(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){const r=this instanceof jr?US:Am;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function WS(n,e,t){const i=e.attributes,r=new yi;if(i.POSITION!==void 0){const l=t.json.accessors[i.POSITION],c=l.min,h=l.max;if(c!==void 0&&h!==void 0){if(r.set(new R(c[0],c[1],c[2]),new R(h[0],h[1],h[2])),l.normalized){const d=Au(Ps[l.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new R,c=new R;for(let h=0,d=s.length;h<d;h++){const a=s[h];if(a.POSITION!==void 0){const u=t.json.accessors[a.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const _=Au(Ps[u.componentType]);c.multiplyScalar(_)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}n.boundingBox=r;const o=new Mi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function kd(n,e,t){const i=e.attributes,r=[];function s(o,l){return t.getDependency("accessor",o).then(function(c){n.setAttribute(l,c)})}for(const o in i){const l=Eu[o]||o.toLowerCase();l in n.attributes||r.push(s(i[o],l))}if(e.indices!==void 0&&!n.index){const o=t.getDependency("accessor",e.indices).then(function(l){n.setIndex(l)});r.push(o)}return ft.workingColorSpace!==rn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),or(n,e),WS(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?kS(n,e.targets,t):n})}const uh={"bottle-empty":{emoji:"🍼",ring:"#bfe9ff",cap:"пустая бутылочка",model:"bottle",color:14675963},"bottle-milk":{emoji:"🥛",ring:"#ffffff",cap:"молочная смесь",model:"bottle",color:16775920},"bottle-dirty":{emoji:"🍼",ring:"#caa46a",cap:"грязная бутылочка",model:"bottle",color:12757112},powder:{emoji:"🥣",ring:"#f0e2c8",cap:"смесь",model:"jar",color:15786696},water:{emoji:"☕",ring:"#ffd9b0",cap:"гор. вода",model:"cup"},"diaper-clean":{emoji:"🧷",ring:"#d8f0ff",cap:"чистый подгузник",model:"diaper",color:16777215},"diaper-dirty":{emoji:"💩",ring:"#caa46a",cap:"грязный подгузник",model:"diaper",color:11901546},"trash-bag":{emoji:"🛍️",ring:"#9a9a9a",cap:"мусорный мешок",model:"bag"},"pajama-clean":{emoji:"👕",ring:"#d6f5e0",cap:"чистая пижама",model:"cloth",color:15398895},"pajama-dirty":{emoji:"👕",ring:"#cbb08a",cap:"грязная пижама",model:"cloth",color:13218959},"pajama-wet":{emoji:"👕",ring:"#a9d6ff",cap:"мокрая пижама",model:"cloth",color:11130623},baby:{emoji:"👶",ring:"#7fb3ff",cap:"малыш",model:"baby"},"kettle-empty":{emoji:"☕",ring:"#dfe6ea",cap:"чайник (пустой)",model:"kettle",color:13225426},"kettle-full":{emoji:"☕",ring:"#bfe3ff",cap:"чайник (с водой)",model:"kettle",color:13225426},parcel:{emoji:"📦",ring:"#caa46a",cap:"посылка",model:"parcel"},mop:{emoji:"🧹",ring:"#cdb08a",cap:"швабра",model:"mop"},wine:{emoji:"🍷",ring:"#7a1430",cap:"вино",model:"wine",color:5902368},garbage:{emoji:"🗑️",ring:"#3a3a3a",cap:"мусор",model:"garbage",color:2829099}},ql=(n,e=.85,t=0)=>new Ne({color:n,roughness:e,metalness:t});function te(n,e,t,i,r,s,o,l,c,h){const d=new ne(new et(e,t,i),ql(l,c,h));return d.position.set(r,s,o),d.castShadow=d.receiveShadow=!0,n.add(d),d}function Te(n,e,t,i,r,s,o,l,c,h){const d=new ne(new Kn(e,t,i,18),ql(l,c,h));return d.position.set(r,s,o),d.castShadow=d.receiveShadow=!0,n.add(d),d}function Ut(n,e,t,i,r,s,o,l){const c=new ne(new Wt(e,20,16),ql(s,o,l));return c.position.set(t,i,r),c.castShadow=!0,n.add(c),c}const xr=new Map;function XS(n,e,t,i,r,s){n.beginPath(),n.moveTo(e+s,t),n.arcTo(e+i,t,e+i,t+r,s),n.arcTo(e+i,t+r,e,t+r,s),n.arcTo(e,t+r,e,t,s),n.arcTo(e,t,e+i,t,s),n.closePath()}function qS(n,e,t=!1){const i=n+"|"+e+"|"+t;if(xr.has(i))return xr.get(i);const r=document.createElement("canvas");r.width=r.height=128;const s=r.getContext("2d");t?(s.beginPath(),s.arc(64,64,52,0,Math.PI*2),s.fillStyle="rgba(255,253,250,.4)",s.fill(),s.setLineDash([11,9]),s.lineWidth=6,s.strokeStyle="rgba(90,70,50,.6)",s.stroke(),s.globalAlpha=.5,s.font='58px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,64,70)):(s.beginPath(),s.arc(66,70,54,0,Math.PI*2),s.fillStyle="rgba(60,45,30,.22)",s.fill(),s.beginPath(),s.arc(64,64,56,0,Math.PI*2),s.fillStyle=e,s.fill(),s.beginPath(),s.arc(64,64,46,0,Math.PI*2),s.fillStyle="#fffdf8",s.fill(),s.font='60px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", serif',s.textAlign="center",s.textBaseline="middle",s.fillText(n,64,70));const o=new Qo(r);return o.anisotropy=4,xr.set(i,o),o}function jS(n){const e="recipe|"+n.map(l=>l.tok).join(",");if(xr.has(e))return xr.get(e);const t=document.createElement("canvas");t.width=512,t.height=192;const i=t.getContext("2d");i.fillStyle="#e6d7bd",XS(i,6,6,500,180,22),i.fill(),i.lineWidth=7,i.strokeStyle="rgba(102,78,54,.6)",i.stroke();const s=500/n.length;n.forEach((l,c)=>{const h=6+s*c+s/2,d=96;c&&(i.beginPath(),i.moveTo(6+s*c,24),i.lineTo(6+s*c,168),i.lineWidth=4,i.strokeStyle="rgba(122,96,70,.35)",i.stroke());const a=uh[l.tok],u=l.tok==="baby"?"#ffce85":a.ring;i.beginPath(),i.arc(h,d,62,0,Math.PI*2),i.fillStyle=u,i.fill(),i.beginPath(),i.arc(h,d,49,0,Math.PI*2),i.fillStyle="#f0e6d2",i.fill(),i.font='66px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", serif',i.textAlign="center",i.textBaseline="middle",i.fillText(a.emoji,h,d+6)});const o=new Qo(t);return o.anisotropy=8,xr.set(e,o),o}function YS(n){const e=new ut;te(e,.98,.03,.44,0,.015,0,9071179,.9);const t=new ne(new Zs(.9,.36),new Ne({map:jS(n),transparent:!0,roughness:.9}));return t.rotation.x=-Math.PI/2,t.position.set(0,.033,0),t.receiveShadow=!0,e.add(t),e}const Bd=(n,e)=>((6+500/e*(n+.5))/512-.5)*.9;function KS(){let n=xr.get("check");if(!n){const t=document.createElement("canvas");t.width=t.height=128;const i=t.getContext("2d");i.beginPath(),i.arc(64,64,50,0,Math.PI*2),i.lineWidth=13,i.strokeStyle="rgba(92,184,92,.95)",i.stroke(),i.beginPath(),i.arc(64,64,58,0,Math.PI*2),i.lineWidth=3,i.strokeStyle="rgba(255,253,250,.8)",i.stroke(),i.beginPath(),i.arc(101,27,24,0,Math.PI*2),i.fillStyle="#5cb85c",i.fill(),i.lineWidth=5,i.strokeStyle="#fffdf8",i.stroke(),i.strokeStyle="#fff",i.lineWidth=9,i.lineCap="round",i.beginPath(),i.moveTo(89,28),i.lineTo(98,38),i.lineTo(114,16),i.stroke(),n=new Qo(t),n.anisotropy=4,xr.set("check",n)}const e=new ne(new Zs(.3,.3),new ct({map:n,transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.renderOrder=5,e}function ZS(n,e=.55,t=1,i=!1){const r=uh[n],s=n==="baby"?jb():r.ring,o=new Yu({map:qS(r.emoji,s,i),transparent:!0,opacity:t}),l=new rm(o);return l.scale.set(e,e,e),l}const $S=new be,zd=(n,e=.82)=>$S.setHex(n).multiplyScalar(e).getHex();function di(n,e=15128768,t=12166281){te(n,.9,.55,.9,0,.345,0,t),te(n,.97,.1,.97,0,.66,0,e);for(const i of[-.215,.215])te(n,.38,.44,.02,i,.32,.462,zd(t));for(const i of[-.06,.06])Ut(n,.022,i,.38,.478,15260088,.5,.3);te(n,.84,.07,.84,0,.035,0,zd(t,.7))}const Wa={counter:n=>di(n),stove:n=>{di(n,3817284);for(const e of[-.2,.2])for(const t of[-.2,.2])Te(n,.11,.11,.03,e,.72,t,2106408);Te(n,.15,.16,.22,.05,.85,.05,13225426,.4,.6),te(n,.06,.05,.12,.05,.9,.24,13225426,.4,.6)},powder:n=>di(n),bottles:n=>di(n),blend:n=>{di(n),te(n,.32,.12,.32,0,.77,-.2,2830131),Te(n,.13,.11,.3,0,.96,-.2,11460863,.2,.1),Te(n,.13,.13,.04,0,1.12,-.2,2830131)},sink:n=>{di(n,13489110),te(n,.55,.16,.55,0,.6,0,9081755,.4,.4),Te(n,.03,.03,.28,0,.82,-.15,12173510,.3,.6),te(n,.03,.03,.16,0,.95,-.07,12173510,.3,.6)},chair:n=>{te(n,.62,.12,.6,0,.45,.03,12158058),te(n,.6,.55,.12,0,.74,-.24,11105370);for(const e of[-.28,.28])te(n,.1,.3,.55,e,.6,.05,11105370);te(n,.5,.1,.48,0,.52,.05,15911124);for(const e of[-.26,.26])for(const t of[-.24,.24])Te(n,.04,.04,.42,e,.21,t,7031354)},crib:n=>{te(n,.86,.12,.86,0,.36,0,13150602),te(n,.74,.12,.74,0,.46,0,16773620),te(n,.3,.05,.18,-.18,.54,-.24,16777215),te(n,.68,.035,.34,0,.535,.16,13624565),te(n,.68,.03,.08,0,.545,.02,11982318);for(const e of[-.4,.4])for(const t of[-.4,.4])Te(n,.045,.045,.78,e,.39,t,12029802),Ut(n,.06,e,.8,t,14267013,.6);for(let e=-2;e<=2;e++)Te(n,.022,.022,.4,e*.17,.62,-.4,13280362),Te(n,.022,.022,.4,e*.17,.62,.4,13280362);for(const e of[-.4,.4])te(n,.86,.04,.05,0,.8,e,12029802);for(const e of[-.4,.4])te(n,.05,.04,.86,e,.8,0,12029802)},tub:n=>{te(n,.8,.08,.52,0,.16,0,14542572,.35),te(n,.8,.3,.06,0,.27,-.23,15659765,.4),te(n,.8,.3,.06,0,.27,.23,15659765,.4),te(n,.06,.3,.52,-.37,.27,0,15659765,.4),te(n,.06,.3,.52,.37,.27,0,15659765,.4),te(n,.88,.05,.1,0,.435,-.25,15659765,.3),te(n,.88,.05,.1,0,.435,.25,15659765,.3),te(n,.1,.05,.56,-.4,.435,0,15659765,.3),te(n,.1,.05,.56,.4,.435,0,15659765,.3);for(const t of[-.33,.33])for(const i of[-.18,.18])Ut(n,.07,t,.07,i,14266986,.4,.5);Te(n,.03,.03,.24,0,.52,-.23,14266986,.3,.6),te(n,.05,.05,.14,0,.61,-.16,14266986,.3,.6),Ut(n,.032,-.09,.56,-.23,13193039,.4,.4),Ut(n,.032,.09,.56,-.23,5935056,.4,.4)},machine:(n,e=15659507)=>{te(n,.82,.86,.82,0,.43,0,e,.5),te(n,.66,.1,.05,0,.78,.4,13620440);const t=Te(n,.19,.19,.04,0,.42,.396,1316892,.9);t.rotation.x=Math.PI/2;const i=Te(n,.21,.21,.02,0,.42,.412,8228508,.4,.4);i.rotation.x=Math.PI/2;const r=new ut;r.position.set(-.24,.42,.44);const s=Te(r,.22,.22,.05,.24,0,0,10465984,.3,.4);s.rotation.x=Math.PI/2;const o=Te(r,.15,.15,.04,.24,0,.03,2371641,.1,.5);o.rotation.x=Math.PI/2,n.add(r),n.userData.hatch=r},table:(n,e=!1)=>{te(n,.9,.1,.9,0,.75,0,14271142);for(const t of[-.38,.38])for(const i of[-.38,.38])Te(n,.045,.045,.7,t,.35,i,12166281);if(te(n,.8,.14,.5,0,.86,-.18,15979487),e)for(let t=0;t<3;t++)te(n,.18,.08,.22,.26,.86+t*.09,-.32,15398139);n.userData.boardY=.805,n.userData.boardLZ=.3},pail:n=>{Te(n,.3,.26,.6,0,.3,0,7043979,.6),Te(n,.32,.32,.06,0,.63,0,5596015)},trash:n=>{Te(n,.3,.24,.55,0,.28,0,5595243,.7),Te(n,.32,.32,.05,0,.57,0,4475989),te(n,.16,.03,.04,0,.6,0,3357249)},bin:n=>{Te(n,.22,.19,.42,0,.21,0,13620956,.5),Te(n,.23,.23,.04,0,.44,0,10135215),te(n,.14,.02,.08,0,.02,.2,9148063)},dumpster:n=>{te(n,.86,.62,.7,0,.42,0,3107642,.7),te(n,.9,.1,.74,0,.74,0,2182442),te(n,.9,.05,.16,0,.8,-.28,2182442);for(const e of[-.34,.34])Te(n,.09,.09,.08,e,.06,.28,1711392)},tap:n=>{di(n,13489110),te(n,.5,.12,.5,0,.62,0,9081755,.4,.4),Te(n,.03,.03,.3,0,.85,-.15,12173510,.3,.6),te(n,.03,.03,.2,0,.99,-.05,12173510,.3,.6)},kettlebase:n=>{di(n),Te(n,.18,.2,.05,0,.71,0,2830131,.4,.3)},bar:n=>{di(n,4862758),te(n,.7,.5,.3,0,.95,-.1,3811360);for(const e of[.8,1.05])for(const t of[-.18,.06,.3])Te(n,.045,.05,.2,t-.06,e,0,5902368,.3,.5);for(const e of[-.3,-.2])Te(n,.03,.02,.06,e,.76,.25,14674674,.15,.2),Te(n,.006,.006,.05,e,.71,.25,14674674,.15,.2),Te(n,.02,.02,.008,e,.685,.25,14674674,.15,.2)},computer:n=>{di(n,7033920),te(n,.74,.04,.5,0,.74,0,4864556),Te(n,.04,.05,.08,0,.8,-.12,3357249),te(n,.36,.26,.04,0,.96,-.13,2238513),te(n,.31,.21,.02,0,.96,-.11,4886486,.3,.4),te(n,.3,.015,.2,0,.765,.1,3752523,.9),te(n,.26,.03,.1,0,.785,.08,2830131),te(n,.24,.012,.03,0,.802,.06,4542040),Ut(n,.035,.24,.775,.12,14080992,.5).scale.set(1,.6,1.3),Te(n,.045,.04,.09,-.28,.805,.1,13193039,.7),te(n,.02,.03,.045,-.34,.8,.1,13193039,.7),te(n,.16,.01,.22,.3,.765,-.1,16118506,.95)},bed:n=>{te(n,.84,.16,.92,0,.2,0,9071439);for(const e of[-.36,.36])for(const t of[-.4,.4])Te(n,.05,.05,.16,e,.08,t,7230528);te(n,.76,.12,.82,0,.32,.03,15129838),te(n,.76,.03,.2,0,.39,.1,13349849,.95),te(n,.76,.06,.28,0,.4,.32,12160960);for(const e of[-.19,.19]){const t=te(n,.32,.11,.2,e,.42,-.33,16448250,.95);t.rotation.z=e<0?.06:-.06}te(n,.84,.34,.06,0,.36,-.46,7230528),te(n,.84,.05,.08,0,.55,-.46,8216649)},couch:n=>{te(n,.9,.18,.58,0,.22,.05,6982831),te(n,.9,.34,.12,0,.42,-.25,5995420);for(const e of[-.42,.42]){te(n,.1,.3,.58,e,.36,.05,5995420);const t=Te(n,.055,.055,.56,e,.51,.05,6982831,.8);t.rotation.x=Math.PI/2}for(const e of[-.2,.2])te(n,.36,.1,.46,e,.36,.08,8824520);for(const e of[-.2,.2]){const t=te(n,.34,.22,.09,e,.5,-.17,10336726,.9);t.rotation.x=-.25}te(n,.3,.04,.4,.22,.43,.08,15911124,.95);for(const e of[-.38,.38])for(const t of[-.2,.24])Te(n,.035,.028,.13,e,.065,t,9071179)},door:n=>{for(const i of[-.46,.46])te(n,.08,1.42,.2,i,.71,.4,7029801);te(n,1.02,.08,.22,0,1.47,.4,7029801);const t=new ut;t.position.set(-.42,0,.4),te(t,.82,1.36,.12,.42,.68,0,9067067),te(t,.72,.5,.16,.42,.95,0,9659200),te(t,.72,.5,.16,.42,.38,0,9659200),Te(t,.045,.045,.09,.73,.7,.1,14729312,.3,.6),n.add(t),n.userData.hinge=t}},Hd={},JS={},QS=new hS;function e1(n,e,t=0){QS.load(e,i=>{const r=i.scene;r.rotation.y=t;const s=new yi().setFromObject(r),o=s.getSize(new R),l=.85/Math.max(o.x,o.z,.001);for(r.scale.setScalar(l),s.setFromObject(r),r.position.set(-(s.min.x+s.max.x)/2,-s.min.y,-(s.min.z+s.max.z)/2),r.traverse(c=>{c.isMesh&&(c.castShadow=c.receiveShadow=!0)});n.children.length;)n.remove(n.children[0]);n.add(r)},void 0,()=>{})}function t1(n){const e=new ut,t=n.type==="counter"?"counter":Vb[n.label]||"counter";return t==="tableD"?Wa.table(e,!0):t==="machine"?Wa.machine(e,n.label==="Сушка"?15984598:15397108):(Wa[t]||Wa.counter)(e),e.position.set(n.x+.5,0,n.z+.5),n._surfaceY=Wb[t]??.72,Hd[t]&&e1(e,Hd[t],JS[t]||0),e}function n1(n,e){Te(n,.09,.1,.22,0,.11,0,e,.4),Te(n,.095,.095,.03,0,.21,0,16777215,.4),Te(n,.045,.05,.05,0,.255,0,16767408,.6),Ut(n,.032,0,.295,0,16105610,.6)}function i1(n,e){Te(n,.1,.1,.18,0,.09,0,e),Te(n,.11,.11,.04,0,.2,0,13284490)}function r1(n){Te(n,.09,.08,.15,0,.075,0,14673642,.5),Te(n,.075,.075,.02,0,.15,0,12575743,.2),te(n,.03,.09,.03,.1,.08,0,14673642,.5)}function s1(n,e){te(n,.24,.13,.2,0,.065,0,e,.8),te(n,.25,.03,.05,0,.1,0,10473704,.7)}function o1(n){Ut(n,.13,0,.13,0,5660007,.7).scale.set(1,.95,1),Te(n,.04,.05,.07,0,.24,0,4475989)}function a1(n,e=2829099){Ut(n,.19,0,.18,0,e,.8).scale.set(1,.9,1),Ut(n,.1,.1,.28,.05,e,.8),Te(n,.05,.07,.1,0,.36,0,1118481)}function l1(n,e){te(n,.14,.07,.16,0,.055,.03,e,.9),te(n,.09,.05,.07,-.11,.05,.06,e,.9),te(n,.09,.05,.07,.11,.05,.06,e,.9),te(n,.06,.06,.1,-.035,.05,-.13,e,.9),te(n,.06,.06,.1,.035,.05,-.13,e,.9),te(n,.09,.03,.045,0,.095,.11,16708582,.8),te(n,.022,.022,.022,0,.1,.03,16773840,.6),te(n,.022,.022,.022,0,.1,-.04,16773840,.6)}function c1(n){Ut(n,.13,0,.14,0,Hl[q.state],.8).scale.set(1,1.25,1),Ut(n,.08,0,.3,0,15976864)}function Rm(n){te(n,.3,.26,.3,0,.13,0,13214314,.9),te(n,.32,.03,.07,0,.255,0,11565637),te(n,.07,.03,.32,0,.256,0,11565637),te(n,.12,.08,.005,.06,.13,.151,16118506,.95)}function u1(n){Te(n,.02,.02,.5,0,.27,0,10119738),Te(n,.025,.025,.03,0,.53,0,13193039,.6),Te(n,.07,.1,.05,0,.08,0,14672080);for(let e=0;e<8;e++){const t=e/8*Math.PI*2,i=Te(n,.016,.02,.08,Math.cos(t)*.07,.03,Math.sin(t)*.07,15264220,.95);i.rotation.z=Math.cos(t)*.35,i.rotation.x=-Math.sin(t)*.35}}function h1(n,e=5902368){Te(n,.06,.07,.24,0,.12,0,e,.3,.5),Te(n,.028,.04,.12,0,.3,0,3803670,.3,.5),Te(n,.03,.03,.035,0,.375,0,14266986,.4,.5),Te(n,.067,.077,.1,0,.13,0,15390912,.9)}function f1(n,e){Te(n,.13,.15,.2,0,.11,0,e,.4,.3),Te(n,.1,.1,.04,0,.23,0,e,.4,.3),Te(n,.025,.025,.04,0,.26,0,2830131);const t=Te(n,.028,.045,.14,.17,.17,0,e,.4,.3);t.rotation.z=-.7;const i=new ne(new nh(.09,.018,8,14,Math.PI),ql(3356475,.6));i.position.set(-.13,.16,0),i.rotation.z=Math.PI/2,i.castShadow=!0,n.add(i),Te(n,.14,.155,.02,0,.015,0,2830131,.6)}const d1={bottle:(n,e)=>n1(n,e),jar:(n,e)=>i1(n,e),cup:n=>r1(n),diaper:(n,e)=>s1(n,e),bag:n=>o1(n),cloth:(n,e)=>l1(n,e),baby:n=>c1(n),kettle:(n,e)=>f1(n,e),parcel:n=>Rm(n),mop:n=>u1(n),wine:(n,e)=>h1(n,e),garbage:(n,e)=>a1(n,e)};function Sl(n){const e=new ut;Rm(e);const t=n||[];return t.forEach((i,r)=>{const s=ZS(i,.28);s.position.set((r-(t.length-1)/2)*.22,.5,0),e.add(s)}),e}function kr(n){const e=new ut,t=uh[n],i=t&&d1[t.model];return i?i(e,t.color):Ut(e,.12,0,.12,0,13421772),e}const Re=new FM;Re.background=new be(15853528);Re.fog=new ju(15853528,12,26);const Zn=new tm({antialias:!0});Zn.setPixelRatio(window.devicePixelRatio);Zn.setSize(window.innerWidth,window.innerHeight);Zn.shadowMap.enabled=!0;Zn.shadowMap.type=vp;Zn.toneMapping=Bu;Zn.toneMappingExposure=1.15;document.body.appendChild(Zn.domElement);const Nt=new yn(45,innerWidth/innerHeight,.1,100),bs=new R($.x,0,$.z);Nt.position.set($.x,ge.camY,$.z+ge.camDz);Nt.lookAt(bs);const Cm=new Ab(16773600,.5);Re.add(Cm);const Pm=new Mb(16774374,15325636,.55);Re.add(Pm);const Fn=new gm(16771012,1);Fn.position.set(Et/2+6,18,Bt/2-4);Fn.target.position.set(Et/2,0,Bt/2);Re.add(Fn.target);Fn.castShadow=!0;Fn.shadow.mapSize.set(2048,2048);Fn.shadow.radius=4;Fn.shadow.bias=-4e-4;Object.assign(Fn.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:60});Re.add(Fn);const Xa=[{f:0,sky:16179138,sun:16765072,sunI:.85,amb:.44,hemi:.48},{f:.12,sky:15853528,sun:16771012,sunI:1,amb:.5,hemi:.55},{f:.45,sky:15853528,sun:16771012,sunI:1,amb:.5,hemi:.55},{f:.6,sky:15780256,sun:16752480,sunI:.85,amb:.45,hemi:.44},{f:.7,sky:9144230,sun:14198904,sunI:.55,amb:.4,hemi:.36},{f:.8,sky:3160662,sun:11058400,sunI:.42,amb:.37,hemi:.3},{f:1,sky:2634316,sun:11058400,sunI:.4,amb:.35,hemi:.28}],qa=new be,ja=new be;function p1(){const n=Math.min(E.dayTime/ge.dayLength,1);let e=0;for(;e<Xa.length-2&&n>Xa[e+1].f;)e++;const t=Xa[e],i=Xa[e+1],r=Math.max(0,Math.min(1,(n-t.f)/(i.f-t.f))),s=(o,l)=>o+(l-o)*r;if(qa.setHex(t.sky),ja.setHex(i.sky),Re.background.copy(qa).lerp(ja,r),Re.fog.color.copy(Re.background),qa.setHex(t.sun),ja.setHex(i.sun),Fn.color.copy(qa).lerp(ja,r),Fn.intensity=s(t.sunI,i.sunI),Cm.intensity=s(t.amb,i.amb),Pm.intensity=s(t.hemi,i.hemi),n<ge.dayNightFrac){const o=Math.PI*n/ge.dayNightFrac;Fn.position.set(Et/2+Math.cos(o)*22,5+Math.sin(o)*15,Bt/2+7)}else Fn.position.set(Et/2-6,16,Bt/2+9)}const Mr=new Qb(Zn);Mr.addPass(new eS(Re,Nt));const sa=new Xo(Re,Nt);sa.params.saoIntensity=.015;sa.params.saoScale=12;sa.params.saoKernelRadius=28;sa.params.saoBlur=!0;Mr.addPass(sa);const m1=new qs(new Z(innerWidth,innerHeight),.35,.5,.85);Mr.addPass(m1);const Lm=new Uint8Array(Et*Bt);function Im(){for(let n=0;n<Bt;n++)for(let e=0;e<Et;e++)Lm[e+n*Et]=On(e,n)?0:255;jl.needsUpdate=!0}const jl=new om(Lm,Et,Bt,Lp);jl.minFilter=fn;jl.magFilter=fn;Im();const Dm=new Fl(1,1);new Cn(1,1,{depthTexture:Dm});const g1={uniforms:{tDiffuse:{value:null},tDepth:{value:Dm},tWall:{value:jl},invProjView:{value:new He},grid:{value:new Z(Et,Bt)},player:{value:new Z},rIn:{value:6},rOut:{value:9.5},dark:{value:.42},tint:{value:new be(2106159)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform sampler2D tDepth; uniform sampler2D tWall;
    uniform mat4 invProjView; uniform vec2 grid; uniform vec2 player;
    uniform float rIn; uniform float rOut; uniform float dark; uniform vec3 tint;
    varying vec2 vUv;
    // видимость по линии a->b: 1 — открыто, 0 — стена перекрыла. Мягко (не бинарно).
    // margin: не доходим ~0.7 до самой поверхности — чтобы мебель/стена не затеняла сама себя.
    float visLOS(vec2 a, vec2 b){
      vec2 d = b - a;
      float reach = length(d) - 0.7;
      if (reach <= 0.0) return 1.0;
      const int MAX = 32;
      int steps = int(min(float(MAX), reach / 0.3));
      vec2 stepv = normalize(d) * 0.3;
      float shade = 1.0;
      for (int i = 1; i <= MAX; i++){
        if (i > steps) break;
        float wall = texture2D(tWall, (a + stepv * float(i)) / grid).r; // 0..1 (Linear — мягко)
        shade = min(shade, 1.0 - smoothstep(0.35, 0.75, wall));
      }
      return shade;
    }
    void main(){
      vec4 col = texture2D(tDiffuse, vUv);
      float depth = texture2D(tDepth, vUv).x;
      float vis = 0.0;
      if (depth < 1.0) { // не фон — реконструируем мировую позицию поверхности из глубины
        vec4 wp = invProjView * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
        vec3 surf = wp.xyz / wp.w;
        float d = distance(surf.xz, player);    // расстояние от поверхности до персонажа
        vis = 1.0 - smoothstep(rIn, rOut, d);   // 1 у персонажа, плавно -> 0 вдали
        if (vis > 0.0) vis *= visLOS(player, surf.xz); // мягкое перекрытие стенами
      }
      vec3 shadow = mix(tint, col.rgb * dark, 0.5); // тёмная зона, силуэты видны
      gl_FragColor = vec4(mix(shadow, col.rgb, clamp(vis, 0.0, 1.0)), col.a);
    }`};new ch(g1);new He;const hh=new ch(sS);hh.uniforms.offset.value=1.05;hh.uniforms.darkness.value=1.1;Mr.addPass(hh);Mr.addPass(new rS);function _1(n){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d");t.fillStyle="#dde6dd",t.fillRect(0,0,128,128),t.strokeStyle="rgba(120,140,120,0.16)",t.lineWidth=4,t.strokeRect(1,1,126,126);const i=new Qo(e);return i.colorSpace=At,i}function Yl(n){const e=new mm().load(n);return e.colorSpace=At,e.wrapS=e.wrapT=Wr,e.anisotropy=Zn.capabilities.getMaxAnisotropy(),e}function fh(n,e){n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = (modelMatrix * vec4(position, 1.0)).xz / ${e.toFixed(2)};`)},n.customProgramCacheKey=()=>`floorworld_${e}`}function v1(n,e){n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
       {
         vec3 wn = mat3(modelMatrix) * normal;
         vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
         vec2 wuv = (abs(wn.x) > abs(wn.z)) ? vec2(wp.z, wp.y) : vec2(wp.x, wp.y);
         vMapUv = wuv / ${e.toFixed(2)};
       }`)},n.customProgramCacheKey=()=>`wallworld_${e}`}const x1=3,Nm=new Ne({map:Yl("/textures/wood-floor.png"),roughness:.9});fh(Nm,x1);const y1=1.5,Um=new Ne({map:Yl("/textures/bath-tile.png"),roughness:.6});fh(Um,y1);const M1=new Ne({map:_1(),roughness:.7}),b1=new Ne({color:8828010,roughness:1}),S1=new Ne({color:15392198,roughness:.95}),Om=new Ne({map:Yl("/textures/bath-wall.png"),roughness:.95});v1(Om,2.5);const w1=new Ne({color:15909588,roughness:.95}),Ru=new Ne({map:Yl("/textures/trim-concrete.png"),roughness:.9});fh(Ru,2);const T1=12,ai=new Map;for(const[n,e]of Gb)ai.set(n,e);const E1=new et(1,.2,1),wl=.12,dh=.14,Fm=xm-wl-dh,A1=new et(1,Fm,1),R1=new et(1.06,dh,1.06),C1=new et(1.04,wl,1.04),P1=n=>n==="grass"?b1:n==="tile"?M1:Nm;function L1(n,e){return ai.get(n+","+e)??(e>=T1?"grass":n<7?"tile":"wood")}const So=(n,e)=>n>=1&&n<=4&&e>=7&&e<=10||n===5&&e===9,I1=(n,e)=>So(n-1,e)||So(n+1,e)||So(n,e-1)||So(n,e+1),Ya=(n,e)=>n>=9&&n<=13&&e>=6&&e<=10,D1=(n,e)=>Ya(n-1,e)||Ya(n+1,e)||Ya(n,e-1)||Ya(n,e+1),Vc=[],Wc=[];function Ts(){for(const n of Vc)Re.remove(n);for(const n of Wc)Re.remove(n);Vc.length=0,Wc.length=0;for(let n=0;n<Bt;n++)for(let e=0;e<Et;e++){const t=So(e,n)?Um:P1(L1(e,n)),i=new ne(E1,t);if(i.position.set(e+.5,-.1,n+.5),i.receiveShadow=!0,Re.add(i),Vc.push(i),Vl(e,n)&&!bn(e,n)){const r=I1(e,n)?Om:D1(e,n)?w1:S1,s=new ne(A1,r);s.position.set(e+.5,wl+Fm/2,n+.5);const o=new ne(C1,Ru);o.position.set(e+.5,wl/2,n+.5);const l=new ne(R1,Ru);l.position.set(e+.5,xm-dh/2,n+.5);for(const c of[s,o,l])c.castShadow=c.receiveShadow=!0,Re.add(c),Wc.push(c)}}Im()}Ts();const ph=new ne(new Kn(1.5,1.5,.02,48),new Ne({color:15982822,roughness:1}));ph.position.set(11,.015,2.5);ph.receiveShadow=!0;Re.add(ph);const wo=[];function N1(){const n=performance.now();for(const e of wo){if(e.born===0)continue;const t=(n-e.born)/1e3,i=t>=.6?1:Math.max(.01,1+.9*Math.exp(-t*6)*Math.cos(t*16));e.m.scale.set(i,i,i)}}function Ls(n){var r;const e=t1(n),t=[[0,1],[0,-1],[1,0],[-1,0]].find(([s,o])=>On(n.x+s,n.z+o)),i=t?Math.atan2(t[0],t[1]):0;if(e.rotation.y=n._rot!=null?n._rot:i,n.type==="door"&&(n._doorBase=e.rotation.y),Re.add(e),n._model=e,n.label){const s=document.createElement("div");s.className="stlabel",s.textContent=n.label,(r=document.getElementById("labels"))==null||r.appendChild(s),n._labelEl=s}if(n.type==="craft"||n.type==="tub"||n.type==="crib"){const s=new ne(new et(.8,.06,.08),new ct({color:546}));s.position.set(n.x+.5,oh+.7,n.z+.5);const o=new ne(new et(.8,.08,.1),new ct({color:5025616}));o.position.copy(s.position),Re.add(s,o),n._barBg=s,n._barFill=o,s.visible=o.visible=!1}if(n.type==="tub"){const s=new ne(new et(.66,.24,.4),new Ne({color:3842272,transparent:!0,opacity:.85,roughness:.15}));s.position.set(n.x+.5,.16,n.z+.5),s.visible=!1,Re.add(s),n._water=s}n._items=new ut,Re.add(n._items),mh(n)}function Tl(n){n._model&&Re.remove(n._model),n._labelEl&&(n._labelEl.remove(),n._labelEl=null),n._barBg&&Re.remove(n._barBg),n._barFill&&Re.remove(n._barFill),n._water&&Re.remove(n._water),n._items&&Re.remove(n._items),n._model=n._barBg=n._barFill=n._water=n._items=null}for(const n of Fe)Ls(n);function U1(n,e){return!1}function mh(n){var i,r;for(;n._items.children.length;)n._items.remove(n._items.children[0]);const e=(s,o)=>n.x+.5+(o>1?(s-(o-1)/2)*.3:0),t=(s,o,l)=>{const c=kr(s);c.position.set(e(o,l),n._surfaceY,n.z+.5),n._items.add(c)};if(n.type==="bin"){if((n.stored||0)>=n.max){const s=kr("garbage");s.scale.setScalar(.85),s.position.set(n.x+.5,n._surfaceY+.05,n.z+.5),n._items.add(s)}else for(let s=0;s<(n.stored||0);s++){const o=kr("diaper-dirty");o.scale.setScalar(.5),o.position.set(n.x+.5+(s%2-.5)*.16,n._surfaceY+.04,n.z+.5),n._items.add(o)}return}if(n.type==="source"){for(let s=0;s<n.stock;s++){const o=kr(n.gives);o.scale.setScalar(.8),o.position.set(n.x+.5+(s%2-.5)*.28,n._surfaceY,n.z+.5+(Math.floor(s/2)-.5)*.28),n._items.add(o)}return}if(n.type!=="trash"&&n.type!=="crib"){if(n.type==="counter"||n.type==="kettle-base"){if(n.item==="parcel"){const s=Sl(n.itemContents||[]);s.position.set(n.x+.5,n._surfaceY,n.z+.5),n._items.add(s)}else n.item&&n.item!=="baby"&&t(n.item,0,1);return}if(n.type==="door"){if(n.package){const s=Sl(n.package.tokens);s.position.set(n.x+.5,.14,n.z+1.15),n._items.add(s)}return}if(n.type!=="tub"&&n.type==="craft")if(n.readyOutputs.length){const s=n.readyOutputs.filter(o=>o!=="baby");s.forEach((o,l)=>t(o,l,s.length))}else{const s=[];n.required.includes("baby")&&s.push({tok:"baby",baby:!0,filled:q.loc===n});const o=n.inputs.filter(l=>l!=="baby");for(const l of n.required.filter(c=>c!=="baby")){const c=o.indexOf(l),h=c!==-1;h&&o.splice(c,1),s.push({tok:l,filled:h})}if(!n.enclosed&&!n.transforms&&s.length){const l=YS(s),c=((i=n._model)==null?void 0:i.rotation.y)??0,h=((r=n._model)==null?void 0:r.userData)??{},d=h.boardLZ??.24,a=h.boardY??n._surfaceY;l.position.set(n.x+.5+d*Math.sin(c),a,n.z+.5+d*Math.cos(c)),l.rotation.y=c,n._items.add(l);const u=s.map(g=>g.filled?"1":"0").join(""),f=n._recipeMask;n._recipeMask=u;for(let g=wo.length-1;g>=0;g--)wo[g].st===n&&wo.splice(g,1);s.forEach((g,_)=>{if(!g.filled)return;const m=new ut;m.position.set(Bd(_,s.length),.05,0),m.rotation.y=-c,m.add(KS()),l.add(m);const p=f!==void 0&&f[_]!=="1";if(wo.push({st:n,m,born:p?performance.now():0}),!g.baby){const v=kr(g.tok);v.scale.setScalar(.78),v.position.set(Bd(_,s.length),.045,0),l.add(v)}})}else s.forEach((l,c)=>{!l.baby&&l.filled&&!n.enclosed&&t(l.tok,c,s.length)})}}}function vt(){Fe.forEach(mh)}const Un=new ut,dt=new ut;Un.add(dt);const gh=new ne(new Kr(.3,.5,6,12),new Ne({color:15630246}));gh.position.y=.55;gh.castShadow=!0;dt.add(gh);te(dt,.36,.42,.05,0,.55,.27,16774134,.9);const km=[];for(const n of[-1,1]){const e=new ut;e.position.set(n*.3,.78,.05);const t=new ne(new Kr(.07,.24,4,8),new Ne({color:15630246,roughness:.85}));t.position.set(n*.045,-.17,0),t.rotation.z=n*.18,t.castShadow=!0,e.add(t);const i=new ne(new Wt(.055,8,7),new Ne({color:15976864,roughness:.85}));i.position.set(n*.085,-.33,0),e.add(i),dt.add(e),km.push(e)}Ut(dt,.26,0,1.05,0,15976864);const O1=Ut(dt,.285,0,1.12,-.02,4864556);O1.scale.set(1,.85,1);Ut(dt,.13,0,1,-.24,4864556);te(dt,.09,.09,.14,0,1,.24,15976864);const Bm=te(dt,.06,.13,.03,.26,1.02,.02,2238513);Bm.visible=!1;Re.add(Un);let xn=0;function F1(n){const e=ve.state==="talking",t=E.held!==null;for(let i=0;i<2;i++){const r=i===0?-1:1,s=km[i];let o=0,l=0;e&&r===1?(o=-.55,l=-2.35):t&&(o=-1.25,l=r*-.1),s.rotation.x+=(o-s.rotation.x)*Math.min(1,n*12),s.rotation.z+=(l-s.rotation.z)*Math.min(1,n*12)}if(E.resting){const i=Fe.find(r=>r.type==="relief");if(i&&i._model){const r=i._model.rotation.y,s=i.x+.5,o=i.z+.5,l=.34,c=Math.min(1,n*8);Un.position.x+=(s-Un.position.x)*c,Un.position.y+=(l-Un.position.y)*c,Un.position.z+=(o-Un.position.z)*c;let h=r-Un.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),Un.rotation.y+=h*c,dt.rotation.x+=(-1-dt.rotation.x)*c,dt.rotation.z=0,dt.position.y=0,dt.scale.y=1+Math.sin(E.survived*2)*.01,xn=0;return}}E.moving?(xn+=n*11,dt.position.y=Math.abs(Math.sin(xn))*.07,dt.rotation.z=Math.sin(xn)*.06,dt.rotation.x=.06,dt.scale.y=1):E.working?(xn+=n*10,dt.rotation.x=.16+Math.sin(xn*2.4)*.02,dt.position.y=Math.abs(Math.sin(xn))*.012,dt.rotation.z=Math.sin(xn*1.7)*.02,dt.scale.y=1):E.busy?(xn+=n*9,dt.rotation.x=.16+Math.sin(xn*2)*.05,dt.position.y=Math.abs(Math.sin(xn))*.035,dt.rotation.z=Math.sin(xn)*.04,dt.scale.y=1):(xn=0,dt.position.y=0,dt.rotation.z=0,dt.rotation.x=0,dt.scale.y=1+Math.sin(E.survived*2.2)*.012)}const Is=new ut,hi=new ut;Is.add(hi);const _h=new ne(new Kr(.26,.44,6,12),new Ne({color:4157360}));_h.position.y=.5;_h.castShadow=!0;hi.add(_h);Ut(hi,.21,0,.9,0,15251855);const k1=te(hi,.4,.13,.4,0,1,0,2375790);k1.position.z=.02;te(hi,.36,.03,.16,0,.96,.28,1781844);te(hi,.34,.4,.14,0,.55,-.3,14253886,.9);te(hi,.2,.08,.02,0,.6,-.375,16118506,.9);const B1=te(hi,.25,.22,.25,0,.5,.26,13214314,.9),cl=te(hi,.08,.3,.08,.32,.72,0,4157360);cl.visible=!1;Is.visible=!1;Re.add(Is);let Xc=0,qc=!1,jc=0;function z1(n){if(Is.visible=Me.active,!Me.active){qc=!1;return}B1.visible=!Me.leaving,Me.leaving&&!qc&&(jc=1.5),qc=Me.leaving,jc>0?(jc-=n,cl.visible=!0,cl.rotation.z=2.5+Math.sin(E.survived*11)*.35):cl.visible=!1,Is.position.set(Me.x,0,Me.z);const e=Fe.find(r=>r.type==="door"),t=Me.leaving?hr.x:e?e.x+.5:Me.x,i=Me.leaving?hr.z:e?e.z+1.4:Me.z;Is.rotation.y=Math.atan2(t-Me.x,i-Me.z),Xc+=n*9,hi.position.y=Math.abs(Math.sin(Xc))*.06,hi.rotation.z=Math.sin(Xc)*.05}const Xi=new ut,Cu=Ut(Xi,.13,0,.14,0,Hl.happy,.8);Cu.scale.set(1,1.25,1);Ut(Xi,.08,0,.3,0,15976864);const zm=Ut(Xi,.025,.05,.27,.07,7324671);zm.visible=!1;const Gd=Ut(Xi,.045,-.07,.05,.1,15976864),Vd=Ut(Xi,.045,.07,.05,.1,15976864),Hm=[];for(let n=0;n<3;n++){const e=new ne(new ta(.7,.85,24),new ct({color:16777215,transparent:!0,opacity:0,side:Wn,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.04,Xi.add(e),Hm.push(e)}Re.add(Xi);const El=new ne(new et(.5,.07,.06),new ct({color:2761792})),Es=new ne(new et(.5,.09,.08),new ct({color:10256352}));El.visible=Es.visible=!1;Re.add(El,Es);const Nn=new R,Ka=new R;function H1(){Bm.visible=ve.state==="talking",E.held==="baby"?Nn.set($.x+An.x*.4,.95,$.z+An.z*.4):q.loc&&typeof q.loc=="object"&&Nn.set(q.loc.x+.5,q.loc._surfaceY??.7,q.loc.z+.5);const n=q.state==="sleepy";if(El.visible=Es.visible=n,n){const o=Nn.y+.62;El.position.set(Nn.x,o,Nn.z);const l=Math.min(1,(q.rock||0)/Tm());Es.scale.x=Math.max(.001,l),Es.position.set(Nn.x-.25+.5*l/2,o,Nn.z),Es.material.color.setHex(ve.state==="ringing"?16734810:E.moving?6732650:10256352)}const e=document.getElementById("zzz");e&&(q.state==="asleep"?(Ka.set(Nn.x,Nn.y+.4,Nn.z),Ka.project(Nt),e.style.display="block",e.style.left=(Ka.x*.5+.5)*window.innerWidth+"px",e.style.top=(-Ka.y*.5+.5)*window.innerHeight+"px"):e.style.display="none");const t=!to(q.state);Cu.material.color.setHex(q.state==="undressed"?15976864:Hl[q.state]);const i=t?Math.sin(E.survived*34)*.05:0,r=t?Math.abs(Math.sin(E.survived*17))*.06:0;Xi.position.set(Nn.x+i,Nn.y+r,Nn.z),Xi.rotation.z=t?Math.sin(E.survived*34)*.12:0,zm.visible=t,Gd.visible=Vd.visible=t,t&&(Gd.position.y=.05+Math.abs(Math.sin(E.survived*21))*.06,Vd.position.y=.05+Math.abs(Math.sin(E.survived*21+Math.PI))*.06),Cu.scale.y=1.25*(q.state==="asleep"?1+Math.sin(E.survived*2)*.025:1);const s=Xb[q.state]||16777215;Hm.forEach((o,l)=>{if(!t){o.material.opacity=0;return}const c=(E.survived*.8+l/3)%1,h=.25+c*.9;o.scale.set(h,h,h),o.material.opacity=(1-c)*.5,o.material.color.setHex(s)})}let Ui=null;function mt(){const n=E.held==="parcel"?"parcel:"+(E.heldPackage||[]).join(","):E.held;n!==E.heldKey&&(E.heldKey=n,Ui&&(Re.remove(Ui),Ui=null),E.held==="parcel"?(Ui=Sl(E.heldPackage||[]),Re.add(Ui)):E.held&&E.held!=="baby"&&(Ui=kr(E.held),Re.add(Ui)))}function G1(){if(!Ui)return;const n=E.moving?Math.abs(Math.sin(xn))*.05:Math.sin(E.survived*2.2)*.015,e=E.moving?Math.sin(xn)*.045:0;Ui.position.set($.x+An.x*.4+An.z*e,.95+n,$.z+An.z*.4-An.x*e)}function V1(){if(E.held==="kettle-full")return{x:$.x+An.x*.4,y:1.1,z:$.z+An.z*.4};for(const n of Fe)if(n.item==="kettle-full"||n.readyOutputs&&n.readyOutputs.includes("kettle-full"))return{x:n.x+.5,y:(n._surfaceY??.7)+.35,z:n.z+.5};for(const n of kt)if(n.tok==="kettle-full")return{x:n.x,y:.4,z:n.z};return null}const go=new R;function W1(){const n=document.getElementById("kgauge");if(!n)return;const e=V1(),t=Fe.some(o=>o.type==="kettle-base"&&o.item==="kettle-full");if(!e||!t&&st.temp<=.001){n.style.display="none";return}if(go.set(e.x,e.y+.3,e.z),go.project(Nt),go.z>1){n.style.display="none";return}n.style.display="block",n.style.left=(go.x*.5+.5)*window.innerWidth+"px",n.style.top=(-go.y*.5+.5)*window.innerHeight+"px";const i=Math.max(0,Math.min(1,st.temp)),r=ra(),s=document.getElementById("kgFill");s.style.height=i*100+"%",s.style.background=r==="hot"?"#ff5a3c":r==="ready"?"#66bb6a":"#5ab4ff"}const vh=new ne(new et(1,.06,1),new ct({color:16769354,transparent:!0,opacity:.55}));vh.visible=!1;Re.add(vh);const xh=new vm(new R(1,0,0),new R,1.3,16726843,.55,.4);xh.visible=!1;Re.add(xh);new R;function X1(){{xh.visible=!1;return}}let ul=null;function Hi(n){ul=n}const Br=new vm(new R(1,0,0),new R,1.3,5025616,.55,.4);Br.visible=!1;Re.add(Br);const Ds=new ut,yh=new ne(new et(1,2.2,1),new ct({color:6149738,transparent:!0,opacity:.22,depthWrite:!1}));yh.position.y=1.1;const qo=new ne(new ta(.42,.6,32),new ct({color:8121733,transparent:!0,opacity:.85,depthWrite:!1}));qo.rotation.x=-Math.PI/2;qo.position.y=.04;Ds.add(yh,qo);Ds.visible=!1;Re.add(Ds);const Yc=new R;function q1(){if(!ul){Br.visible=!1,Ds.visible=!1;return}const n=ul.x+.5,e=ul.z+.5;Ds.visible=!0,Ds.position.set(n,0,e);const t=.5+.5*Math.sin(E.survived*4);yh.material.opacity=.12+t*.22,qo.material.opacity=.4+t*.5;const i=1+t*.25;if(qo.scale.set(i,i,i),Yc.set(n-$.x,0,e-$.z),Yc.length()<1.4){Br.visible=!1;return}Br.visible=!0,Br.position.set($.x,1.6+Math.sin(E.survived*6)*.12,$.z),Br.setDirection(Yc.normalize())}let hl=null;function Al(n){hl=n}const Ns=new ut,Mh=new ne(new et(1,2.2,1),new ct({color:16734810,transparent:!0,opacity:.22,depthWrite:!1}));Mh.position.y=1.1;const jo=new ne(new ta(.42,.6,32),new ct({color:16739179,transparent:!0,opacity:.85,depthWrite:!1}));jo.rotation.x=-Math.PI/2;jo.position.y=.05;Ns.add(Mh,jo);Ns.visible=!1;Re.add(Ns);function j1(){if(!hl){Ns.visible=!1;return}Ns.visible=!0,Ns.position.set(hl.x+.5,0,hl.z+.5);const n=.5+.5*Math.sin(E.survived*5);Mh.material.opacity=.12+n*.26,jo.material.opacity=.45+n*.5;const e=1+n*.28;jo.scale.set(e,e,e)}const Y1=new eh(.44,32),Wd=new ct({color:16734810,transparent:!0,opacity:.35,depthWrite:!1});function K1(n){const e=.5+.5*Math.sin(E.survived*5);Wd.opacity=.22+e*.3;for(const t of Fe){if(t.type!=="source"||t.drink)continue;const i=n&&(t.stock??0)===0;if(i&&!t._lowDisc){const r=new ne(Y1,Wd);r.rotation.x=-Math.PI/2,r.position.set(t.x+.5,(t._surfaceY??.72)+.02,t.z+.5),Re.add(r),t._lowDisc=r}t._lowDisc&&(t._lowDisc.visible=i)}}function Z1(){var n;for(const e of Fe){if(e.type!=="door"||!e._model)continue;e._model.rotation.y=e._doorBase||0;const t=(n=e._model.userData)==null?void 0:n.hinge;if(t){const i=e.open?-1.9:0;t.rotation.y+=(i-t.rotation.y)*.18}e.package?(e._model.position.x=e.x+.5+Math.sin(E.survived*40)*.04,e._model.rotation.z=Math.sin(E.survived*40)*.03):(e._model.position.x=e.x+.5,e._model.rotation.z=0)}}function $1(){for(const n of Fe){if(n.type!=="tub"||!n._water)continue;const e=n.level||0;n._water.visible=e>.02,n._water.scale.y=Math.max(.05,e),n._water.position.y=.16+.24*e/2}}const Za=new Map,Xd=new et(.8,.06,.1);function J1(){for(const n of on)if(!Za.has(n)){const[e,t]=n.split(",").map(Number),i=new ne(new et(.98,.05,.98),new Ne({color:5940960,transparent:!0,opacity:.7,roughness:.2}));i.position.set(e+.5,.04,t+.5),Re.add(i);const r=new ne(Xd,new ct({color:2237995}));r.position.set(e+.5,.6,t+.5),r.visible=!1,Re.add(r);const s=new ne(Xd,new ct({color:5227511}));s.position.set(e+.5,.61,t+.5),s.visible=!1,Re.add(s),i._barBg=r,i._barFill=s,i._cx=e+.5,Za.set(n,i)}for(const[n,e]of Za){if(!on.has(n)){Re.remove(e),Re.remove(e._barBg),Re.remove(e._barFill),Za.delete(n);continue}const t=Ms.get(n)||0,i=Math.max(.06,1-t*.85);e.scale.set(i,1,i),e.material.opacity=.7*Math.max(0,1-t*.85);const r=t>.001;e._barBg.visible=e._barFill.visible=r,r&&(e._barFill.scale.x=Math.min(1,t),e._barFill.position.x=e._cx-.4*(1-Math.min(1,t)))}}function Q1(){const n=document.createElement("canvas");n.width=64,n.height=128;const e=n.getContext("2d"),t=(r,s)=>{e.beginPath(),e.moveTo(32,122);for(let o=122;o>=6;o-=4)e.lineTo(32+Math.sin((122-o)*.16)*13,o);e.lineWidth=r,e.lineCap="round",e.strokeStyle=`rgba(150,205,90,${s})`,e.stroke()};return t(14,.25),t(6,.8),new Qo(n)}const ew=Q1(),Pu=2,Gm=2,Oo=[],tw=new Wt(.028,6,5),nw=new ct({color:2040873});function iw(n){if(!Oo[n]){const e=[];for(let i=0;i<Pu;i++){const r=new rm(new Yu({map:ew,transparent:!0,depthWrite:!1}));Re.add(r),e.push(r)}const t=[];for(let i=0;i<Gm;i++){const r=new ne(tw,nw);Re.add(r),t.push(r)}Oo[n]={wisps:e,flies:t}}return Oo[n]}function rw(n){for(const e of n.wisps)e.visible=!1;for(const e of n.flies)e.visible=!1}function sw(){const n=[];for(const t of kt)En.includes(t.tok)&&n.push([t.x,.35,t.z]);for(const t of Fe)(t.item&&En.includes(t.item)||t.readyOutputs&&t.readyOutputs.some(r=>En.includes(r))||!t.enclosed&&t.inputs&&t.inputs.some(r=>En.includes(r))||t.type==="bin"&&(t.stored||0)>=t.max)&&n.push([t.x+.5,(t._surfaceY??.7)+.25,t.z+.5]);E.held&&En.includes(E.held)&&n.push([$.x,1.3,$.z]);const e=E.survived;for(let t=0;t<n.length;t++){const i=iw(t),[r,s,o]=n[t];for(let l=0;l<Pu;l++){const c=i.wisps[l],h=(e*.55+t*.37+l/Pu)%1,d=Math.sin(Math.PI*h);c.visible=!0,c.position.set(r+Math.sin(e*2.2+t*2+l*3)*.09+(l-.5)*.16,s+.15+h*.75,o);const a=.22+h*.3;c.scale.set(a*.5,a,1),c.material.opacity=d*.85,c.material.rotation=Math.sin(e*3+l*2.1)*.2}for(let l=0;l<Gm;l++){const c=i.flies[l],h=e*(3.4+l*.9)+t*1.7+l*Math.PI;c.visible=!0,c.position.set(r+Math.cos(h)*(.26+l*.08)+Math.sin(e*13+l)*.02,s+.35+Math.sin(h*1.7)*.12,o+Math.sin(h)*(.18+l*.06))}}for(let t=n.length;t<Oo.length;t++)rw(Oo[t])}const _o=new R;function ow(){const n=window.innerWidth,e=window.innerHeight;for(const t of Fe){const i=t._labelEl;if(!i)continue;if(U1(t.x,t.z)){i.style.display="none";continue}if(_o.set(t.x+.5,oh+.7,t.z+.5),_o.project(Nt),_o.z>1){i.style.display="none";continue}i.style.display="block";const r=(_o.x*.5+.5)*n,s=(-_o.y*.5+.5)*e-26;i.style.left=r+"px",i.style.top=s+"px"}}const vo=new R;function aw(n){const e=document.getElementById("actionKey");if(e){if(!n){e.style.display="none";return}if(vo.set(n.x,n.y,n.z),vo.project(Nt),vo.z>1){e.style.display="none";return}e.style.display="flex",e.style.left=(vo.x*.5+.5)*window.innerWidth+"px",e.style.top=(-vo.y*.5+.5)*window.innerHeight+"px"}}const xo=new R;function lw(n,e=!1){const t=document.getElementById("dropHint");if(t){if(!n){t.style.display="none";return}if(t.classList.toggle("pulse",e),xo.set($.x,1.85,$.z),xo.project(Nt),xo.z>1){t.style.display="none";return}t.style.display="block",t.style.left=(xo.x*.5+.5)*window.innerWidth+"px",t.style.top=(-xo.y*.5+.5)*window.innerHeight+"px"}}const $a=new R;function cw(){const n=document.getElementById("lullaby");if(n)if(q.state==="sleepy"&&E.held==="baby"){$a.set($.x,1.55,$.z),$a.project(Nt),n.style.display="block",n.style.left=($a.x*.5+.5)*window.innerWidth+"px",n.style.top=(-$a.y*.5+.5)*window.innerHeight-8+"px";const e=Math.floor(E.survived/2.2)%Dd.length;n.textContent=Dd[e]}else n.style.display="none"}const Ja=new R;function uw(n,e,t){const i=document.getElementById("labels");if(!i)return;const r=document.createElement("div");r.className="floatpop",r.textContent=t,Ja.set(n,1.4,e),Ja.project(Nt),r.style.left=(Ja.x*.5+.5)*window.innerWidth+"px",r.style.top=(-Ja.y*.5+.5)*window.innerHeight+"px",i.appendChild(r),r.addEventListener("animationend",()=>r.remove())}let To=null;function Yr(n){To=n}function hw(n){const e=1-Math.exp(-9*n),t=To?To.x+.5:$.x,i=To?To.z+.5:$.z;bs.x+=(t-bs.x)*e,bs.z+=(i-bs.z)*e,Nt.position.x+=(t-Nt.position.x)*e,Nt.position.y+=(ge.camY-Nt.position.y)*e,Nt.position.z+=(i+ge.camDz-Nt.position.z)*e,Nt.lookAt(bs)}function fw(n,e){if(Vl(n,e))return!0;const t=bn(n,e);return t?t.type!=="door"||!t.open:!1}function Kc(n,e,t){for(const[i,r]of[[-t,-t],[t,-t],[-t,t],[t,t]])if(fw(Math.floor(n+i),Math.floor(e+r)))return!1;return!0}function Vm(){let n=null,e=Bb;for(const t of kt){const i=Math.hypot(t.x-$.x,t.z-$.z);i<e&&(e=i,n=t)}return n}function dw(n){Re.remove(n.sprite),kt.splice(kt.indexOf(n),1),E.held=n.tok,n.tok==="parcel"&&(E.heldPackage=n.contents||[]),mt()}function pw(n,e){const t=n+.5,i=e+.5;return kt.some(r=>Math.hypot(r.x-t,r.z-i)<.45)}function Wm(n,e,t){const i={tok:n,r:zb,x:e+.5,z:t+.5,vx:0,vz:0};n==="parcel"&&(i.contents=E.heldPackage||[]),i.sprite=n==="parcel"?Sl(i.contents):kr(n),i.sprite.position.set(i.x,.02,i.z),Re.add(i.sprite),kt.push(i)}function mw(n,e,t){const i=Math.exp(-3*n);for(const r of kt){r.px=r.x,r.pz=r.z,r.vx*=i,r.vz*=i,Math.hypot(r.vx,r.vz)<.05&&(r.vx=0,r.vz=0);const s=r.x+r.vx*n;Kc(s,r.z,r.r)?r.x=s:r.vx*=-.4;const o=r.z+r.vz*n;Kc(r.x,o,r.r)?r.z=o:r.vz*=-.4}for(let r=0;r<kt.length;r++)for(let s=r+1;s<kt.length;s++){const o=kt[r],l=kt[s];let c=l.x-o.x,h=l.z-o.z,d=Math.hypot(c,h);const a=o.r+l.r;if(d<a){if(d<1e-4){const m=Math.random()*Math.PI*2;c=Math.cos(m),h=Math.sin(m),d=1}const u=c/d,f=h/d,g=(a-d)/2;o.x-=u*g,o.z-=f*g,l.x+=u*g,l.z+=f*g;const _=(l.vx-o.vx)*u+(l.vz-o.vz)*f;if(_<0){const m=-_*.6;o.vx-=m*u,o.vz-=m*f,l.vx+=m*u,l.vz+=m*f}}}for(const r of kt){const s=r.x-$.x,o=r.z-$.z,l=Math.hypot(s,o),c=sn+r.r;if(l>1e-4&&l<c){const h=s/l,d=o/l,a=c-l;r.x+=h*a,r.z+=d*a,r.vx+=e*.5,r.vz+=t*.5}}for(const r of kt)Kc(r.x,r.z,r.r)||(r.x=r.px,r.z=r.pz,r.vx*=-.3,r.vz*=-.3),r.sprite.position.set(r.x,.02,r.z)}var yo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},br={};/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(n){(function(){var e=function(){this.init()};e.prototype={init:function(){var a=this||t;return a._counter=1e3,a._html5AudioPool=[],a.html5PoolSize=10,a._codecs={},a._howls=[],a._muted=!1,a._volume=1,a._canPlayEvent="canplaythrough",a._navigator=typeof window<"u"&&window.navigator?window.navigator:null,a.masterGain=null,a.noAudio=!1,a.usingWebAudio=!0,a.autoSuspend=!0,a.ctx=null,a.autoUnlock=!0,a._setup(),a},volume:function(a){var u=this||t;if(a=parseFloat(a),u.ctx||d(),typeof a<"u"&&a>=0&&a<=1){if(u._volume=a,u._muted)return u;u.usingWebAudio&&u.masterGain.gain.setValueAtTime(a,t.ctx.currentTime);for(var f=0;f<u._howls.length;f++)if(!u._howls[f]._webAudio)for(var g=u._howls[f]._getSoundIds(),_=0;_<g.length;_++){var m=u._howls[f]._soundById(g[_]);m&&m._node&&(m._node.volume=m._volume*a)}return u}return u._volume},mute:function(a){var u=this||t;u.ctx||d(),u._muted=a,u.usingWebAudio&&u.masterGain.gain.setValueAtTime(a?0:u._volume,t.ctx.currentTime);for(var f=0;f<u._howls.length;f++)if(!u._howls[f]._webAudio)for(var g=u._howls[f]._getSoundIds(),_=0;_<g.length;_++){var m=u._howls[f]._soundById(g[_]);m&&m._node&&(m._node.muted=a?!0:m._muted)}return u},stop:function(){for(var a=this||t,u=0;u<a._howls.length;u++)a._howls[u].stop();return a},unload:function(){for(var a=this||t,u=a._howls.length-1;u>=0;u--)a._howls[u].unload();return a.usingWebAudio&&a.ctx&&typeof a.ctx.close<"u"&&(a.ctx.close(),a.ctx=null,d()),a},codecs:function(a){return(this||t)._codecs[a.replace(/^x-/,"")]},_setup:function(){var a=this||t;if(a.state=a.ctx&&a.ctx.state||"suspended",a._autoSuspend(),!a.usingWebAudio)if(typeof Audio<"u")try{var u=new Audio;typeof u.oncanplaythrough>"u"&&(a._canPlayEvent="canplay")}catch{a.noAudio=!0}else a.noAudio=!0;try{var u=new Audio;u.muted&&(a.noAudio=!0)}catch{}return a.noAudio||a._setupCodecs(),a},_setupCodecs:function(){var a=this||t,u=null;try{u=typeof Audio<"u"?new Audio:null}catch{return a}if(!u||typeof u.canPlayType!="function")return a;var f=u.canPlayType("audio/mpeg;").replace(/^no$/,""),g=a._navigator?a._navigator.userAgent:"",_=g.match(/OPR\/(\d+)/g),m=_&&parseInt(_[0].split("/")[1],10)<33,p=g.indexOf("Safari")!==-1&&g.indexOf("Chrome")===-1,v=g.match(/Version\/(.*?) /),x=p&&v&&parseInt(v[1],10)<15;return a._codecs={mp3:!!(!m&&(f||u.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!f,opus:!!u.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!u.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(u.canPlayType('audio/wav; codecs="1"')||u.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!u.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!u.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;")||u.canPlayType("audio/m4a;")||u.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(u.canPlayType("audio/x-m4b;")||u.canPlayType("audio/m4b;")||u.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(u.canPlayType("audio/x-mp4;")||u.canPlayType("audio/mp4;")||u.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!x&&u.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!x&&u.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!u.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(u.canPlayType("audio/x-flac;")||u.canPlayType("audio/flac;")).replace(/^no$/,"")},a},_unlockAudio:function(){var a=this||t;if(!(a._audioUnlocked||!a.ctx)){a._audioUnlocked=!1,a.autoUnlock=!1,!a._mobileUnloaded&&a.ctx.sampleRate!==44100&&(a._mobileUnloaded=!0,a.unload()),a._scratchBuffer=a.ctx.createBuffer(1,1,22050);var u=function(f){for(;a._html5AudioPool.length<a.html5PoolSize;)try{var g=new Audio;g._unlocked=!0,a._releaseHtml5Audio(g)}catch{a.noAudio=!0;break}for(var _=0;_<a._howls.length;_++)if(!a._howls[_]._webAudio)for(var m=a._howls[_]._getSoundIds(),p=0;p<m.length;p++){var v=a._howls[_]._soundById(m[p]);v&&v._node&&!v._node._unlocked&&(v._node._unlocked=!0,v._node.load())}a._autoResume();var x=a.ctx.createBufferSource();x.buffer=a._scratchBuffer,x.connect(a.ctx.destination),typeof x.start>"u"?x.noteOn(0):x.start(0),typeof a.ctx.resume=="function"&&a.ctx.resume(),x.onended=function(){x.disconnect(0),a._audioUnlocked=!0,document.removeEventListener("touchstart",u,!0),document.removeEventListener("touchend",u,!0),document.removeEventListener("click",u,!0),document.removeEventListener("keydown",u,!0);for(var M=0;M<a._howls.length;M++)a._howls[M]._emit("unlock")}};return document.addEventListener("touchstart",u,!0),document.addEventListener("touchend",u,!0),document.addEventListener("click",u,!0),document.addEventListener("keydown",u,!0),a}},_obtainHtml5Audio:function(){var a=this||t;if(a._html5AudioPool.length)return a._html5AudioPool.pop();var u=new Audio().play();return u&&typeof Promise<"u"&&(u instanceof Promise||typeof u.then=="function")&&u.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(a){var u=this||t;return a._unlocked&&u._html5AudioPool.push(a),u},_autoSuspend:function(){var a=this;if(!(!a.autoSuspend||!a.ctx||typeof a.ctx.suspend>"u"||!t.usingWebAudio)){for(var u=0;u<a._howls.length;u++)if(a._howls[u]._webAudio){for(var f=0;f<a._howls[u]._sounds.length;f++)if(!a._howls[u]._sounds[f]._paused)return a}return a._suspendTimer&&clearTimeout(a._suspendTimer),a._suspendTimer=setTimeout(function(){if(a.autoSuspend){a._suspendTimer=null,a.state="suspending";var g=function(){a.state="suspended",a._resumeAfterSuspend&&(delete a._resumeAfterSuspend,a._autoResume())};a.ctx.suspend().then(g,g)}},3e4),a}},_autoResume:function(){var a=this;if(!(!a.ctx||typeof a.ctx.resume>"u"||!t.usingWebAudio))return a.state==="running"&&a.ctx.state!=="interrupted"&&a._suspendTimer?(clearTimeout(a._suspendTimer),a._suspendTimer=null):a.state==="suspended"||a.state==="running"&&a.ctx.state==="interrupted"?(a.ctx.resume().then(function(){a.state="running";for(var u=0;u<a._howls.length;u++)a._howls[u]._emit("resume")}),a._suspendTimer&&(clearTimeout(a._suspendTimer),a._suspendTimer=null)):a.state==="suspending"&&(a._resumeAfterSuspend=!0),a}};var t=new e,i=function(a){var u=this;if(!a.src||a.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}u.init(a)};i.prototype={init:function(a){var u=this;return t.ctx||d(),u._autoplay=a.autoplay||!1,u._format=typeof a.format!="string"?a.format:[a.format],u._html5=a.html5||!1,u._muted=a.mute||!1,u._loop=a.loop||!1,u._pool=a.pool||5,u._preload=typeof a.preload=="boolean"||a.preload==="metadata"?a.preload:!0,u._rate=a.rate||1,u._sprite=a.sprite||{},u._src=typeof a.src!="string"?a.src:[a.src],u._volume=a.volume!==void 0?a.volume:1,u._xhr={method:a.xhr&&a.xhr.method?a.xhr.method:"GET",headers:a.xhr&&a.xhr.headers?a.xhr.headers:null,withCredentials:a.xhr&&a.xhr.withCredentials?a.xhr.withCredentials:!1},u._duration=0,u._state="unloaded",u._sounds=[],u._endTimers={},u._queue=[],u._playLock=!1,u._onend=a.onend?[{fn:a.onend}]:[],u._onfade=a.onfade?[{fn:a.onfade}]:[],u._onload=a.onload?[{fn:a.onload}]:[],u._onloaderror=a.onloaderror?[{fn:a.onloaderror}]:[],u._onplayerror=a.onplayerror?[{fn:a.onplayerror}]:[],u._onpause=a.onpause?[{fn:a.onpause}]:[],u._onplay=a.onplay?[{fn:a.onplay}]:[],u._onstop=a.onstop?[{fn:a.onstop}]:[],u._onmute=a.onmute?[{fn:a.onmute}]:[],u._onvolume=a.onvolume?[{fn:a.onvolume}]:[],u._onrate=a.onrate?[{fn:a.onrate}]:[],u._onseek=a.onseek?[{fn:a.onseek}]:[],u._onunlock=a.onunlock?[{fn:a.onunlock}]:[],u._onresume=[],u._webAudio=t.usingWebAudio&&!u._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(u),u._autoplay&&u._queue.push({event:"play",action:function(){u.play()}}),u._preload&&u._preload!=="none"&&u.load(),u},load:function(){var a=this,u=null;if(t.noAudio){a._emit("loaderror",null,"No audio support.");return}typeof a._src=="string"&&(a._src=[a._src]);for(var f=0;f<a._src.length;f++){var g,_;if(a._format&&a._format[f])g=a._format[f];else{if(_=a._src[f],typeof _!="string"){a._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}g=/^data:audio\/([^;,]+);/i.exec(_),g||(g=/\.([^.]+)$/.exec(_.split("?",1)[0])),g&&(g=g[1].toLowerCase())}if(g||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),g&&t.codecs(g)){u=a._src[f];break}}if(!u){a._emit("loaderror",null,"No codec support for selected audio sources.");return}return a._src=u,a._state="loading",window.location.protocol==="https:"&&u.slice(0,5)==="http:"&&(a._html5=!0,a._webAudio=!1),new r(a),a._webAudio&&o(a),a},play:function(a,u){var f=this,g=null;if(typeof a=="number")g=a,a=null;else{if(typeof a=="string"&&f._state==="loaded"&&!f._sprite[a])return null;if(typeof a>"u"&&(a="__default",!f._playLock)){for(var _=0,m=0;m<f._sounds.length;m++)f._sounds[m]._paused&&!f._sounds[m]._ended&&(_++,g=f._sounds[m]._id);_===1?a=null:g=null}}var p=g?f._soundById(g):f._inactiveSound();if(!p)return null;if(g&&!a&&(a=p._sprite||"__default"),f._state!=="loaded"){p._sprite=a,p._ended=!1;var v=p._id;return f._queue.push({event:"play",action:function(){f.play(v)}}),v}if(g&&!p._paused)return u||f._loadQueue("play"),p._id;f._webAudio&&t._autoResume();var x=Math.max(0,p._seek>0?p._seek:f._sprite[a][0]/1e3),M=Math.max(0,(f._sprite[a][0]+f._sprite[a][1])/1e3-x),P=M*1e3/Math.abs(p._rate),A=f._sprite[a][0]/1e3,C=(f._sprite[a][0]+f._sprite[a][1])/1e3;p._sprite=a,p._ended=!1;var N=function(){p._paused=!1,p._seek=x,p._start=A,p._stop=C,p._loop=!!(p._loop||f._sprite[a][2])};if(x>=C){f._ended(p);return}var y=p._node;if(f._webAudio){var w=function(){f._playLock=!1,N(),f._refreshBuffer(p);var I=p._muted||f._muted?0:p._volume;y.gain.setValueAtTime(I,t.ctx.currentTime),p._playStart=t.ctx.currentTime,typeof y.bufferSource.start>"u"?p._loop?y.bufferSource.noteGrainOn(0,x,86400):y.bufferSource.noteGrainOn(0,x,M):p._loop?y.bufferSource.start(0,x,86400):y.bufferSource.start(0,x,M),P!==1/0&&(f._endTimers[p._id]=setTimeout(f._ended.bind(f,p),P)),u||setTimeout(function(){f._emit("play",p._id),f._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?w():(f._playLock=!0,f.once("resume",w),f._clearTimer(p._id))}else{var H=function(){y.currentTime=x,y.muted=p._muted||f._muted||t._muted||y.muted,y.volume=p._volume*t.volume(),y.playbackRate=p._rate;try{var I=y.play();if(I&&typeof Promise<"u"&&(I instanceof Promise||typeof I.then=="function")?(f._playLock=!0,N(),I.then(function(){f._playLock=!1,y._unlocked=!0,u?f._loadQueue():f._emit("play",p._id)}).catch(function(){f._playLock=!1,f._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),p._ended=!0,p._paused=!0})):u||(f._playLock=!1,N(),f._emit("play",p._id)),y.playbackRate=p._rate,y.paused){f._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}a!=="__default"||p._loop?f._endTimers[p._id]=setTimeout(f._ended.bind(f,p),P):(f._endTimers[p._id]=function(){f._ended(p),y.removeEventListener("ended",f._endTimers[p._id],!1)},y.addEventListener("ended",f._endTimers[p._id],!1))}catch(F){f._emit("playerror",p._id,F)}};y.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(y.src=f._src,y.load());var G=window&&window.ejecta||!y.readyState&&t._navigator.isCocoonJS;if(y.readyState>=3||G)H();else{f._playLock=!0,f._state="loading";var ie=function(){f._state="loaded",H(),y.removeEventListener(t._canPlayEvent,ie,!1)};y.addEventListener(t._canPlayEvent,ie,!1),f._clearTimer(p._id)}}return p._id},pause:function(a){var u=this;if(u._state!=="loaded"||u._playLock)return u._queue.push({event:"pause",action:function(){u.pause(a)}}),u;for(var f=u._getSoundIds(a),g=0;g<f.length;g++){u._clearTimer(f[g]);var _=u._soundById(f[g]);if(_&&!_._paused&&(_._seek=u.seek(f[g]),_._rateSeek=0,_._paused=!0,u._stopFade(f[g]),_._node))if(u._webAudio){if(!_._node.bufferSource)continue;typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),u._cleanBuffer(_._node)}else(!isNaN(_._node.duration)||_._node.duration===1/0)&&_._node.pause();arguments[1]||u._emit("pause",_?_._id:null)}return u},stop:function(a,u){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"stop",action:function(){f.stop(a)}}),f;for(var g=f._getSoundIds(a),_=0;_<g.length;_++){f._clearTimer(g[_]);var m=f._soundById(g[_]);m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,f._stopFade(g[_]),m._node&&(f._webAudio?m._node.bufferSource&&(typeof m._node.bufferSource.stop>"u"?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0),f._cleanBuffer(m._node)):(!isNaN(m._node.duration)||m._node.duration===1/0)&&(m._node.currentTime=m._start||0,m._node.pause(),m._node.duration===1/0&&f._clearSound(m._node))),u||f._emit("stop",m._id))}return f},mute:function(a,u){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"mute",action:function(){f.mute(a,u)}}),f;if(typeof u>"u")if(typeof a=="boolean")f._muted=a;else return f._muted;for(var g=f._getSoundIds(u),_=0;_<g.length;_++){var m=f._soundById(g[_]);m&&(m._muted=a,m._interval&&f._stopFade(m._id),f._webAudio&&m._node?m._node.gain.setValueAtTime(a?0:m._volume,t.ctx.currentTime):m._node&&(m._node.muted=t._muted?!0:a),f._emit("mute",m._id))}return f},volume:function(){var a=this,u=arguments,f,g;if(u.length===0)return a._volume;if(u.length===1||u.length===2&&typeof u[1]>"u"){var _=a._getSoundIds(),m=_.indexOf(u[0]);m>=0?g=parseInt(u[0],10):f=parseFloat(u[0])}else u.length>=2&&(f=parseFloat(u[0]),g=parseInt(u[1],10));var p;if(typeof f<"u"&&f>=0&&f<=1){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"volume",action:function(){a.volume.apply(a,u)}}),a;typeof g>"u"&&(a._volume=f),g=a._getSoundIds(g);for(var v=0;v<g.length;v++)p=a._soundById(g[v]),p&&(p._volume=f,u[2]||a._stopFade(g[v]),a._webAudio&&p._node&&!p._muted?p._node.gain.setValueAtTime(f,t.ctx.currentTime):p._node&&!p._muted&&(p._node.volume=f*t.volume()),a._emit("volume",p._id))}else return p=g?a._soundById(g):a._sounds[0],p?p._volume:0;return a},fade:function(a,u,f,g){var _=this;if(_._state!=="loaded"||_._playLock)return _._queue.push({event:"fade",action:function(){_.fade(a,u,f,g)}}),_;a=Math.min(Math.max(0,parseFloat(a)),1),u=Math.min(Math.max(0,parseFloat(u)),1),f=parseFloat(f),_.volume(a,g);for(var m=_._getSoundIds(g),p=0;p<m.length;p++){var v=_._soundById(m[p]);if(v){if(g||_._stopFade(m[p]),_._webAudio&&!v._muted){var x=t.ctx.currentTime,M=x+f/1e3;v._volume=a,v._node.gain.setValueAtTime(a,x),v._node.gain.linearRampToValueAtTime(u,M)}_._startFadeInterval(v,a,u,f,m[p],typeof g>"u")}}return _},_startFadeInterval:function(a,u,f,g,_,m){var p=this,v=u,x=f-u,M=Math.abs(x/.01),P=Math.max(4,M>0?g/M:g),A=Date.now();a._fadeTo=f,a._interval=setInterval(function(){var C=(Date.now()-A)/g;A=Date.now(),v+=x*C,v=Math.round(v*100)/100,x<0?v=Math.max(f,v):v=Math.min(f,v),p._webAudio?a._volume=v:p.volume(v,a._id,!0),m&&(p._volume=v),(f<u&&v<=f||f>u&&v>=f)&&(clearInterval(a._interval),a._interval=null,a._fadeTo=null,p.volume(f,a._id),p._emit("fade",a._id))},P)},_stopFade:function(a){var u=this,f=u._soundById(a);return f&&f._interval&&(u._webAudio&&f._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(f._interval),f._interval=null,u.volume(f._fadeTo,a),f._fadeTo=null,u._emit("fade",a)),u},loop:function(){var a=this,u=arguments,f,g,_;if(u.length===0)return a._loop;if(u.length===1)if(typeof u[0]=="boolean")f=u[0],a._loop=f;else return _=a._soundById(parseInt(u[0],10)),_?_._loop:!1;else u.length===2&&(f=u[0],g=parseInt(u[1],10));for(var m=a._getSoundIds(g),p=0;p<m.length;p++)_=a._soundById(m[p]),_&&(_._loop=f,a._webAudio&&_._node&&_._node.bufferSource&&(_._node.bufferSource.loop=f,f&&(_._node.bufferSource.loopStart=_._start||0,_._node.bufferSource.loopEnd=_._stop,a.playing(m[p])&&(a.pause(m[p],!0),a.play(m[p],!0)))));return a},rate:function(){var a=this,u=arguments,f,g;if(u.length===0)g=a._sounds[0]._id;else if(u.length===1){var _=a._getSoundIds(),m=_.indexOf(u[0]);m>=0?g=parseInt(u[0],10):f=parseFloat(u[0])}else u.length===2&&(f=parseFloat(u[0]),g=parseInt(u[1],10));var p;if(typeof f=="number"){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"rate",action:function(){a.rate.apply(a,u)}}),a;typeof g>"u"&&(a._rate=f),g=a._getSoundIds(g);for(var v=0;v<g.length;v++)if(p=a._soundById(g[v]),p){a.playing(g[v])&&(p._rateSeek=a.seek(g[v]),p._playStart=a._webAudio?t.ctx.currentTime:p._playStart),p._rate=f,a._webAudio&&p._node&&p._node.bufferSource?p._node.bufferSource.playbackRate.setValueAtTime(f,t.ctx.currentTime):p._node&&(p._node.playbackRate=f);var x=a.seek(g[v]),M=(a._sprite[p._sprite][0]+a._sprite[p._sprite][1])/1e3-x,P=M*1e3/Math.abs(p._rate);(a._endTimers[g[v]]||!p._paused)&&(a._clearTimer(g[v]),a._endTimers[g[v]]=setTimeout(a._ended.bind(a,p),P)),a._emit("rate",p._id)}}else return p=a._soundById(g),p?p._rate:a._rate;return a},seek:function(){var a=this,u=arguments,f,g;if(u.length===0)a._sounds.length&&(g=a._sounds[0]._id);else if(u.length===1){var _=a._getSoundIds(),m=_.indexOf(u[0]);m>=0?g=parseInt(u[0],10):a._sounds.length&&(g=a._sounds[0]._id,f=parseFloat(u[0]))}else u.length===2&&(f=parseFloat(u[0]),g=parseInt(u[1],10));if(typeof g>"u")return 0;if(typeof f=="number"&&(a._state!=="loaded"||a._playLock))return a._queue.push({event:"seek",action:function(){a.seek.apply(a,u)}}),a;var p=a._soundById(g);if(p)if(typeof f=="number"&&f>=0){var v=a.playing(g);v&&a.pause(g,!0),p._seek=f,p._ended=!1,a._clearTimer(g),!a._webAudio&&p._node&&!isNaN(p._node.duration)&&(p._node.currentTime=f);var x=function(){v&&a.play(g,!0),a._emit("seek",g)};if(v&&!a._webAudio){var M=function(){a._playLock?setTimeout(M,0):x()};setTimeout(M,0)}else x()}else if(a._webAudio){var P=a.playing(g)?t.ctx.currentTime-p._playStart:0,A=p._rateSeek?p._rateSeek-p._seek:0;return p._seek+(A+P*Math.abs(p._rate))}else return p._node.currentTime;return a},playing:function(a){var u=this;if(typeof a=="number"){var f=u._soundById(a);return f?!f._paused:!1}for(var g=0;g<u._sounds.length;g++)if(!u._sounds[g]._paused)return!0;return!1},duration:function(a){var u=this,f=u._duration,g=u._soundById(a);return g&&(f=u._sprite[g._sprite][1]/1e3),f},state:function(){return this._state},unload:function(){for(var a=this,u=a._sounds,f=0;f<u.length;f++)u[f]._paused||a.stop(u[f]._id),a._webAudio||(a._clearSound(u[f]._node),u[f]._node.removeEventListener("error",u[f]._errorFn,!1),u[f]._node.removeEventListener(t._canPlayEvent,u[f]._loadFn,!1),u[f]._node.removeEventListener("ended",u[f]._endFn,!1),t._releaseHtml5Audio(u[f]._node)),delete u[f]._node,a._clearTimer(u[f]._id);var g=t._howls.indexOf(a);g>=0&&t._howls.splice(g,1);var _=!0;for(f=0;f<t._howls.length;f++)if(t._howls[f]._src===a._src||a._src.indexOf(t._howls[f]._src)>=0){_=!1;break}return s&&_&&delete s[a._src],t.noAudio=!1,a._state="unloaded",a._sounds=[],a=null,null},on:function(a,u,f,g){var _=this,m=_["_on"+a];return typeof u=="function"&&m.push(g?{id:f,fn:u,once:g}:{id:f,fn:u}),_},off:function(a,u,f){var g=this,_=g["_on"+a],m=0;if(typeof u=="number"&&(f=u,u=null),u||f)for(m=0;m<_.length;m++){var p=f===_[m].id;if(u===_[m].fn&&p||!u&&p){_.splice(m,1);break}}else if(a)g["_on"+a]=[];else{var v=Object.keys(g);for(m=0;m<v.length;m++)v[m].indexOf("_on")===0&&Array.isArray(g[v[m]])&&(g[v[m]]=[])}return g},once:function(a,u,f){var g=this;return g.on(a,u,f,1),g},_emit:function(a,u,f){for(var g=this,_=g["_on"+a],m=_.length-1;m>=0;m--)(!_[m].id||_[m].id===u||a==="load")&&(setTimeout((function(p){p.call(this,u,f)}).bind(g,_[m].fn),0),_[m].once&&g.off(a,_[m].fn,_[m].id));return g._loadQueue(a),g},_loadQueue:function(a){var u=this;if(u._queue.length>0){var f=u._queue[0];f.event===a&&(u._queue.shift(),u._loadQueue()),a||f.action()}return u},_ended:function(a){var u=this,f=a._sprite;if(!u._webAudio&&a._node&&!a._node.paused&&!a._node.ended&&a._node.currentTime<a._stop)return setTimeout(u._ended.bind(u,a),100),u;var g=!!(a._loop||u._sprite[f][2]);if(u._emit("end",a._id),!u._webAudio&&g&&u.stop(a._id,!0).play(a._id),u._webAudio&&g){u._emit("play",a._id),a._seek=a._start||0,a._rateSeek=0,a._playStart=t.ctx.currentTime;var _=(a._stop-a._start)*1e3/Math.abs(a._rate);u._endTimers[a._id]=setTimeout(u._ended.bind(u,a),_)}return u._webAudio&&!g&&(a._paused=!0,a._ended=!0,a._seek=a._start||0,a._rateSeek=0,u._clearTimer(a._id),u._cleanBuffer(a._node),t._autoSuspend()),!u._webAudio&&!g&&u.stop(a._id,!0),u},_clearTimer:function(a){var u=this;if(u._endTimers[a]){if(typeof u._endTimers[a]!="function")clearTimeout(u._endTimers[a]);else{var f=u._soundById(a);f&&f._node&&f._node.removeEventListener("ended",u._endTimers[a],!1)}delete u._endTimers[a]}return u},_soundById:function(a){for(var u=this,f=0;f<u._sounds.length;f++)if(a===u._sounds[f]._id)return u._sounds[f];return null},_inactiveSound:function(){var a=this;a._drain();for(var u=0;u<a._sounds.length;u++)if(a._sounds[u]._ended)return a._sounds[u].reset();return new r(a)},_drain:function(){var a=this,u=a._pool,f=0,g=0;if(!(a._sounds.length<u)){for(g=0;g<a._sounds.length;g++)a._sounds[g]._ended&&f++;for(g=a._sounds.length-1;g>=0;g--){if(f<=u)return;a._sounds[g]._ended&&(a._webAudio&&a._sounds[g]._node&&a._sounds[g]._node.disconnect(0),a._sounds.splice(g,1),f--)}}},_getSoundIds:function(a){var u=this;if(typeof a>"u"){for(var f=[],g=0;g<u._sounds.length;g++)f.push(u._sounds[g]._id);return f}else return[a]},_refreshBuffer:function(a){var u=this;return a._node.bufferSource=t.ctx.createBufferSource(),a._node.bufferSource.buffer=s[u._src],a._panner?a._node.bufferSource.connect(a._panner):a._node.bufferSource.connect(a._node),a._node.bufferSource.loop=a._loop,a._loop&&(a._node.bufferSource.loopStart=a._start||0,a._node.bufferSource.loopEnd=a._stop||0),a._node.bufferSource.playbackRate.setValueAtTime(a._rate,t.ctx.currentTime),u},_cleanBuffer:function(a){var u=this,f=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!a.bufferSource)return u;if(t._scratchBuffer&&a.bufferSource&&(a.bufferSource.onended=null,a.bufferSource.disconnect(0),f))try{a.bufferSource.buffer=t._scratchBuffer}catch{}return a.bufferSource=null,u},_clearSound:function(a){var u=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);u||(a.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var r=function(a){this._parent=a,this.init()};r.prototype={init:function(){var a=this,u=a._parent;return a._muted=u._muted,a._loop=u._loop,a._volume=u._volume,a._rate=u._rate,a._seek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,u._sounds.push(a),a.create(),a},create:function(){var a=this,u=a._parent,f=t._muted||a._muted||a._parent._muted?0:a._volume;return u._webAudio?(a._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),a._node.gain.setValueAtTime(f,t.ctx.currentTime),a._node.paused=!0,a._node.connect(t.masterGain)):t.noAudio||(a._node=t._obtainHtml5Audio(),a._errorFn=a._errorListener.bind(a),a._node.addEventListener("error",a._errorFn,!1),a._loadFn=a._loadListener.bind(a),a._node.addEventListener(t._canPlayEvent,a._loadFn,!1),a._endFn=a._endListener.bind(a),a._node.addEventListener("ended",a._endFn,!1),a._node.src=u._src,a._node.preload=u._preload===!0?"auto":u._preload,a._node.volume=f*t.volume(),a._node.load()),a},reset:function(){var a=this,u=a._parent;return a._muted=u._muted,a._loop=u._loop,a._volume=u._volume,a._rate=u._rate,a._seek=0,a._rateSeek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,a},_errorListener:function(){var a=this;a._parent._emit("loaderror",a._id,a._node.error?a._node.error.code:0),a._node.removeEventListener("error",a._errorFn,!1)},_loadListener:function(){var a=this,u=a._parent;u._duration=Math.ceil(a._node.duration*10)/10,Object.keys(u._sprite).length===0&&(u._sprite={__default:[0,u._duration*1e3]}),u._state!=="loaded"&&(u._state="loaded",u._emit("load"),u._loadQueue()),a._node.removeEventListener(t._canPlayEvent,a._loadFn,!1)},_endListener:function(){var a=this,u=a._parent;u._duration===1/0&&(u._duration=Math.ceil(a._node.duration*10)/10,u._sprite.__default[1]===1/0&&(u._sprite.__default[1]=u._duration*1e3),u._ended(a)),a._node.removeEventListener("ended",a._endFn,!1)}};var s={},o=function(a){var u=a._src;if(s[u]){a._duration=s[u].duration,h(a);return}if(/^data:[^;]+;base64,/.test(u)){for(var f=atob(u.split(",")[1]),g=new Uint8Array(f.length),_=0;_<f.length;++_)g[_]=f.charCodeAt(_);c(g.buffer,a)}else{var m=new XMLHttpRequest;m.open(a._xhr.method,u,!0),m.withCredentials=a._xhr.withCredentials,m.responseType="arraybuffer",a._xhr.headers&&Object.keys(a._xhr.headers).forEach(function(p){m.setRequestHeader(p,a._xhr.headers[p])}),m.onload=function(){var p=(m.status+"")[0];if(p!=="0"&&p!=="2"&&p!=="3"){a._emit("loaderror",null,"Failed loading audio file with status: "+m.status+".");return}c(m.response,a)},m.onerror=function(){a._webAudio&&(a._html5=!0,a._webAudio=!1,a._sounds=[],delete s[u],a.load())},l(m)}},l=function(a){try{a.send()}catch{a.onerror()}},c=function(a,u){var f=function(){u._emit("loaderror",null,"Decoding audio data failed.")},g=function(_){_&&u._sounds.length>0?(s[u._src]=_,h(u,_)):f()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(a).then(g).catch(f):t.ctx.decodeAudioData(a,g,f)},h=function(a,u){u&&!a._duration&&(a._duration=u.duration),Object.keys(a._sprite).length===0&&(a._sprite={__default:[0,a._duration*1e3]}),a._state!=="loaded"&&(a._state="loaded",a._emit("load"),a._loadQueue())},d=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var a=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),u=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),f=u?parseInt(u[1],10):null;if(a&&f&&f<9){var g=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!g&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};n.Howler=t,n.Howl=i,typeof yo<"u"?(yo.HowlerGlobal=e,yo.Howler=t,yo.Howl=i,yo.Sound=r):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=i,window.Sound=r)})();/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var i=this;if(!i.ctx||!i.ctx.listener)return i;for(var r=i._howls.length-1;r>=0;r--)i._howls[r].stereo(t);return i},HowlerGlobal.prototype.pos=function(t,i,r){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(i=typeof i!="number"?s._pos[1]:i,r=typeof r!="number"?s._pos[2]:r,typeof t=="number")s._pos=[t,i,r],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(t,i,r,s,o,l){var c=this;if(!c.ctx||!c.ctx.listener)return c;var h=c._orientation;if(i=typeof i!="number"?h[1]:i,r=typeof r!="number"?h[2]:r,s=typeof s!="number"?h[3]:s,o=typeof o!="number"?h[4]:o,l=typeof l!="number"?h[5]:l,typeof t=="number")c._orientation=[t,i,r,s,o,l],typeof c.ctx.listener.forwardX<"u"?(c.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),c.ctx.listener.forwardY.setTargetAtTime(i,Howler.ctx.currentTime,.1),c.ctx.listener.forwardZ.setTargetAtTime(r,Howler.ctx.currentTime,.1),c.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),c.ctx.listener.upY.setTargetAtTime(o,Howler.ctx.currentTime,.1),c.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):c.ctx.listener.setOrientation(t,i,r,s,o,l);else return h;return c},Howl.prototype.init=function(t){return function(i){var r=this;return r._orientation=i.orientation||[1,0,0],r._stereo=i.stereo||null,r._pos=i.pos||null,r._pannerAttr={coneInnerAngle:typeof i.coneInnerAngle<"u"?i.coneInnerAngle:360,coneOuterAngle:typeof i.coneOuterAngle<"u"?i.coneOuterAngle:360,coneOuterGain:typeof i.coneOuterGain<"u"?i.coneOuterGain:0,distanceModel:typeof i.distanceModel<"u"?i.distanceModel:"inverse",maxDistance:typeof i.maxDistance<"u"?i.maxDistance:1e4,panningModel:typeof i.panningModel<"u"?i.panningModel:"HRTF",refDistance:typeof i.refDistance<"u"?i.refDistance:1,rolloffFactor:typeof i.rolloffFactor<"u"?i.rolloffFactor:1},r._onstereo=i.onstereo?[{fn:i.onstereo}]:[],r._onpos=i.onpos?[{fn:i.onpos}]:[],r._onorientation=i.onorientation?[{fn:i.onorientation}]:[],t.call(this,i)}}(Howl.prototype.init),Howl.prototype.stereo=function(t,i){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"stereo",action:function(){r.stereo(t,i)}}),r;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof i>"u")if(typeof t=="number")r._stereo=t,r._pos=[t,0,0];else return r._stereo;for(var o=r._getSoundIds(i),l=0;l<o.length;l++){var c=r._soundById(o[l]);if(c)if(typeof t=="number")c._stereo=t,c._pos=[t,0,0],c._node&&(c._pannerAttr.panningModel="equalpower",(!c._panner||!c._panner.pan)&&e(c,s),s==="spatial"?typeof c._panner.positionX<"u"?(c._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),c._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),c._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):c._panner.setPosition(t,0,0):c._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),r._emit("stereo",c._id);else return c._stereo}return r},Howl.prototype.pos=function(t,i,r,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"pos",action:function(){o.pos(t,i,r,s)}}),o;if(i=typeof i!="number"?0:i,r=typeof r!="number"?-.5:r,typeof s>"u")if(typeof t=="number")o._pos=[t,i,r];else return o._pos;for(var l=o._getSoundIds(s),c=0;c<l.length;c++){var h=o._soundById(l[c]);if(h)if(typeof t=="number")h._pos=[t,i,r],h._node&&((!h._panner||h._panner.pan)&&e(h,"spatial"),typeof h._panner.positionX<"u"?(h._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),h._panner.positionY.setValueAtTime(i,Howler.ctx.currentTime),h._panner.positionZ.setValueAtTime(r,Howler.ctx.currentTime)):h._panner.setPosition(t,i,r)),o._emit("pos",h._id);else return h._pos}return o},Howl.prototype.orientation=function(t,i,r,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"orientation",action:function(){o.orientation(t,i,r,s)}}),o;if(i=typeof i!="number"?o._orientation[1]:i,r=typeof r!="number"?o._orientation[2]:r,typeof s>"u")if(typeof t=="number")o._orientation=[t,i,r];else return o._orientation;for(var l=o._getSoundIds(s),c=0;c<l.length;c++){var h=o._soundById(l[c]);if(h)if(typeof t=="number")h._orientation=[t,i,r],h._node&&(h._panner||(h._pos||(h._pos=o._pos||[0,0,-.5]),e(h,"spatial")),typeof h._panner.orientationX<"u"?(h._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),h._panner.orientationY.setValueAtTime(i,Howler.ctx.currentTime),h._panner.orientationZ.setValueAtTime(r,Howler.ctx.currentTime)):h._panner.setOrientation(t,i,r)),o._emit("orientation",h._id);else return h._orientation}return o},Howl.prototype.pannerAttr=function(){var t=this,i=arguments,r,s,o;if(!t._webAudio)return t;if(i.length===0)return t._pannerAttr;if(i.length===1)if(typeof i[0]=="object")r=i[0],typeof s>"u"&&(r.pannerAttr||(r.pannerAttr={coneInnerAngle:r.coneInnerAngle,coneOuterAngle:r.coneOuterAngle,coneOuterGain:r.coneOuterGain,distanceModel:r.distanceModel,maxDistance:r.maxDistance,refDistance:r.refDistance,rolloffFactor:r.rolloffFactor,panningModel:r.panningModel}),t._pannerAttr={coneInnerAngle:typeof r.pannerAttr.coneInnerAngle<"u"?r.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof r.pannerAttr.coneOuterAngle<"u"?r.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof r.pannerAttr.coneOuterGain<"u"?r.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof r.pannerAttr.distanceModel<"u"?r.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof r.pannerAttr.maxDistance<"u"?r.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof r.pannerAttr.refDistance<"u"?r.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof r.pannerAttr.rolloffFactor<"u"?r.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof r.pannerAttr.panningModel<"u"?r.pannerAttr.panningModel:t._panningModel});else return o=t._soundById(parseInt(i[0],10)),o?o._pannerAttr:t._pannerAttr;else i.length===2&&(r=i[0],s=parseInt(i[1],10));for(var l=t._getSoundIds(s),c=0;c<l.length;c++)if(o=t._soundById(l[c]),o){var h=o._pannerAttr;h={coneInnerAngle:typeof r.coneInnerAngle<"u"?r.coneInnerAngle:h.coneInnerAngle,coneOuterAngle:typeof r.coneOuterAngle<"u"?r.coneOuterAngle:h.coneOuterAngle,coneOuterGain:typeof r.coneOuterGain<"u"?r.coneOuterGain:h.coneOuterGain,distanceModel:typeof r.distanceModel<"u"?r.distanceModel:h.distanceModel,maxDistance:typeof r.maxDistance<"u"?r.maxDistance:h.maxDistance,refDistance:typeof r.refDistance<"u"?r.refDistance:h.refDistance,rolloffFactor:typeof r.rolloffFactor<"u"?r.rolloffFactor:h.rolloffFactor,panningModel:typeof r.panningModel<"u"?r.panningModel:h.panningModel};var d=o._panner;d||(o._pos||(o._pos=t._pos||[0,0,-.5]),e(o,"spatial"),d=o._panner),d.coneInnerAngle=h.coneInnerAngle,d.coneOuterAngle=h.coneOuterAngle,d.coneOuterGain=h.coneOuterGain,d.distanceModel=h.distanceModel,d.maxDistance=h.maxDistance,d.refDistance=h.refDistance,d.rolloffFactor=h.rolloffFactor,d.panningModel=h.panningModel}return t},Sound.prototype.init=function(t){return function(){var i=this,r=i._parent;i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,t.call(this),i._stereo?r.stereo(i._stereo):i._pos&&r.pos(i._pos[0],i._pos[1],i._pos[2],i._id)}}(Sound.prototype.init),Sound.prototype.reset=function(t){return function(){var i=this,r=i._parent;return i._orientation=r._orientation,i._stereo=r._stereo,i._pos=r._pos,i._pannerAttr=r._pannerAttr,i._stereo?r.stereo(i._stereo):i._pos?r.pos(i._pos[0],i._pos[1],i._pos[2],i._id):i._panner&&(i._panner.disconnect(0),i._panner=void 0,r._refreshBuffer(i)),t.call(this)}}(Sound.prototype.reset);var e=function(t,i){i=i||"spatial",i==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(br);const Xm={pickup:"/sounds/pickup.ogg",place:"/sounds/place.mp3",putdown:"/sounds/putdown.ogg",putbabydown:"/sounds/putbabydown.ogg",bottlepickup:"/sounds/bottlepickup.ogg",bottledown:"/sounds/bottledown.ogg",error:"/sounds/error.mp3",craft:"/sounds/craft.mp3",skill:"/sounds/skill.ogg",doorbell:"/sounds/doorbell.ogg",knock:"/sounds/knock.ogg",opendoor:"/sounds/opendoor.ogg",closedoor:"/sounds/closedoor.ogg",bigtrash:"/sounds/bigtrash.ogg",ring:"/sounds/ringtone.ogg",dialog:"/sounds/dialog.mp3",cry:"/sounds/cry2.ogg",boil:"/sounds/boil2.ogg",happy:"/sounds/happy.mp3",drink:"/sounds/drink.mp3",over:"/sounds/over.mp3",music:"/sounds/music.ogg","amb-morning":"/sounds/amb-morning.ogg","amb-day":"/sounds/amb-day.ogg","amb-evening":"/sounds/amb-evening.ogg","amb-night":"/sounds/amb-night.ogg",street:"/sounds/street.ogg",pour:"/sounds/pour.ogg",wash:"/sounds/wash.ogg",mixmilk:"/sounds/mixmilk.ogg",washer:"/sounds/washer.ogg",dryer:"/sounds/dryer.ogg",change:"/sounds/change.ogg",feed:"/sounds/feed.ogg",bath:"/sounds/bath.ogg",bathbaby:"/sounds/bathbaby.ogg",washfloor:"/sounds/washfloor.ogg",workpc:"/sounds/workpc.ogg",cat:"/sounds/cat.ogg",lullaby:"/sounds/lullaby.ogg",walk1:"/sounds/walk1.ogg",walk2:"/sounds/walk2.ogg",walk3:"/sounds/walk3.ogg",walk4:"/sounds/walk4.ogg"},qm={ring:.3,music:.28,street:0,"amb-morning":.25,"amb-day":.2,"amb-evening":.25,"amb-night":.22,pour:.3,wash:.7,mixmilk:.3,washer:.4,dryer:.4,change:.8,feed:.45,bath:.6,bathbaby:.55,washfloor:.7,workpc:.5,cat:.45,lullaby:.7,walk1:.4,walk2:.4,walk3:.4,walk4:.4,bottlepickup:.5,bottledown:.5,skill:.5},Us={};let qd=!1;function Kl(){if(qd)return;const n=br.Howler.ctx,e=br.Howler.masterGain;if(!n||!e)return;const t=n.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=0,t.ratio.value=20,t.attack.value=.003,t.release.value=.12,e.disconnect(),e.connect(t),t.connect(n.destination),qd=!0}function oa(n){if(Us[n])return Us[n];const e=Xm[n];if(!e)return null;const t=new br.Howl({src:Array.isArray(e)?e:[e],volume:qm[n]??1,onloaderror:()=>{}});return Us[n]=t,t}function gw(){br.Howler.autoUnlock=!0,br.Howler.mute(!1)}function _w(){Sr("music")}let Qa=null;function vw(n){Qa!==n&&(Qa&&Zt(Qa,1800),Qa=n,n&&Sr(n))}const xw=.55;let Zc=0;function yw(n,e){var r;if(xi.street==null){Sr("street");const s=xi.street;s!=null&&((r=Us.street)==null||r.volume(0,s))}const t=xi.street,i=Us.street;t==null||!aa(i)||(Zc+=(n-Zc)*Math.min(1,e*2.5),i.volume(Math.max(0,Zc)*xw,t))}function Mw(n,e){let t=0;const i=n.length||1,r=()=>{t++,e(t/i)};for(const s of n){const o=oa(s);!o||o.state()==="loaded"?r():(o.once("load",r),o.once("loaderror",r))}n.length===0&&e(1)}function bw(n){Mw(Object.keys(Xm),n)}function Sw(){const n=!br.Howler._muted;return br.Howler.mute(n),n}const aa=n=>!!n&&n.state()==="loaded"&&!n._playLock;function dn(n,e,t){const i=oa(n);if(!aa(i))return;Kl();const r=i.play();if(e!==void 0&&t!==void 0){const s=e-$.x,o=t-$.z,l=Math.hypot(s,o);i.volume(Math.max(.15,1-l/12),r),i.stereo(Math.max(-1,Math.min(1,s/6)),r)}}const $c=["walk1","walk2","walk3","walk4"];let jd=-1;function ww(){let n=Math.floor(Math.random()*$c.length);n===jd&&(n=(n+1)%$c.length),jd=n;const e=oa($c[n]);if(!aa(e))return;Kl();const t=e.play();e.rate(.9+Math.random()*.2,t)}const xi={},bh={},Eo={};function Sr(n){if(xi[n]!=null)return;const e=oa(n);if(e){if(e.state()!=="loaded"){Eo[n]||(Eo[n]=!0,e.once("load",()=>{Eo[n]&&(Eo[n]=!1,Sr(n))}));return}Kl(),e.loop(!0),xi[n]=e.play(),bh[n]=qm[n]??1}}function Zt(n,e=300){Eo[n]=!1;const t=Us[n],i=xi[n];!t||i==null||(delete xi[n],aa(t)||(e=0),e>0?(t.fade(bh[n]??1,0,e,i),t.once("fade",()=>{try{t.stop(i)}catch{}},i)):t.stop(i))}const Yd=100,Kd={};function qi(n,e,t,i,r=!0){const s=oa(n);if(!aa(s))return;Kl();const o=e-$.x,l=t-$.z,c=Math.hypot(o,l),h=Math.max(.15,1-c/12),d=Math.max(-1,Math.min(1,o/6));if(bh[n]=h,xi[n]==null){const u=s.play();s.loop(r,u),xi[n]=u,Kd[n]=performance.now();const f=s.duration();if(f>.2){const g=i==null?Math.random():Math.max(0,Math.min(.99,i));s.seek(g*f,u)}s.volume(0,u),s.fade(0,h,Yd,u),s.stereo(d,u);return}const a=xi[n];performance.now()-(Kd[n]??0)>=Yd&&s.volume(h,a),s.stereo(d,a)}const Pn={open:!1,contKey:"KeyE"};let Lu=null,Fo=null;const lr=n=>document.getElementById(n),Tw=n=>n.startsWith("Key")?n.slice(3):n;function Ew(n){Fo=n,Lu=n.onClose??null,Pn.contKey=n.contKey??"KeyE";const e=lr("spotCont");e.innerHTML=`Нажми <b>${Tw(Pn.contKey)}</b> — ${n.contText??"понятно, продолжить"}`,lr("spotTitle").textContent=n.title,lr("spotBody").textContent=n.body;const t=lr("spotTips");if(t.innerHTML="",n.tips&&n.tips.length){t.style.display="block";for(const i of n.tips){const r=document.createElement("li");r.textContent=i,t.appendChild(r)}}else t.style.display="none";lr("spot").style.display="block",Pn.open=!0,Sh(),Rl||(Rl=requestAnimationFrame(jm))}let Rl=0;function jm(){if(!Pn.open){Rl=0;return}Sh(),Rl=requestAnimationFrame(jm)}function Aw(){if(!Pn.open)return;Pn.open=!1,lr("spot").style.display="none";const n=Lu;Lu=null,Fo=null,n==null||n()}const el=10;function Sh(){if(!Fo)return;const n=document.querySelector(Fo.target),e=lr("spotHole"),t=lr("spotCard"),i=t.offsetWidth,r=t.offsetHeight;if(Fo.noDim){e.style.display="none",t.style.left=Math.round((window.innerWidth-i)/2)+"px",t.style.top=window.innerHeight-r-40+"px";return}if(!n){e.style.display="none",t.style.left=Math.round((window.innerWidth-i)/2)+"px",t.style.top=Math.round((window.innerHeight-r)/2)+"px";return}e.style.display="block";const s=n.getBoundingClientRect();e.style.left=s.left-el+"px",e.style.top=s.top-el+"px",e.style.width=s.width+el*2+"px",e.style.height=s.height+el*2+"px";let o=s.bottom+18;o+r>window.innerHeight-12&&(o=Math.max(12,s.top-r-18));let l=s.left+s.width/2-i/2;l=Math.min(Math.max(12,l),window.innerWidth-i-12),t.style.left=l+"px",t.style.top=o+"px"}addEventListener("resize",()=>{Pn.open&&Sh()});const Yo=[{id:"powder",label:"Смесь",icon:"🥣",gives:"powder",price:30},{id:"bottles",label:"Бутылочки",icon:"🍼",gives:"bottle-empty",price:25},{id:"diapers",label:"Подгузники",icon:"🧷",gives:"diaper-clean",price:30},{id:"pajamas",label:"Пижамы",icon:"👕",gives:"pajama-clean",price:35},{id:"wine",label:"Вино",icon:"🍷",gives:"wine",price:45}];let ui="home";const Gi=new Map;function Ym(n){Gi.has(n)?Gi.delete(n):Gi.set(n,1)}let ii=0;const wh=()=>document.getElementById("phone");function Km(){return je.allowOnly?Yo.filter(n=>je.allowOnly.includes(n.id)):Yo}function ko(){if(je.open&&je.locked)return;je.open=!je.open;const n=wh();n&&(n.style.display=je.open?"flex":"none",je.open&&(ui=ve.state==="ringing"?"call":"home",ii=0,vi()))}function Rw(n){if(je.open){if(ui==="home"){n==="KeyE"&&(ui="shop",ii=0,vi());return}if(ui==="shop"){if(Th())return;const e=Km(),t=e.length;n==="KeyW"||n==="ArrowUp"?(ii=Math.max(0,ii-1),vi()):n==="KeyS"||n==="ArrowDown"?(ii=Math.min(t,ii+1),vi()):n==="KeyE"&&(ii<e.length?(Ym(e[ii].id),je.allowOnly&&Gi.size>0&&(ii=e.length),vi()):Qm())}}}function Ko(){je.open&&ko()}function Cw(){return je.open&&ui==="call"}function Pw(){!je.open||ve.state!=="ringing"||(ui="call",vi())}function Zm(){ve.state==="ringing"&&(Zt("ring"),ve.state="talking",ve.timer=ge.talkTime,ve.lines=cS(ve.kind,1),dn("dialog"),Ko())}function $m(){ve.state!=="ringing"||je.noDecline||(Zt("ring"),ve.state="idle",ve.nextAt=E.survived+ge.callMin+Math.random()*(ge.callMax-ge.callMin),ui="home",Ko())}function Jm(){return Yo.reduce((n,e)=>n+e.price*(Gi.get(e.id)??0),0)}function Th(){return Tn.length>0||Me.active||Fe.some(n=>n.type==="door"&&n.package)}function Lw(){return Me.active?"🚚 Курьер уже в пути: "+Me.label:Fe.some(n=>n.type==="door"&&n.package)?"📦 Посылка у двери — забери":Tn.length?"🚚 В пути: "+Tn.map(n=>n.label).join("; "):""}function vi(){const n=wh();if(!n)return;const e=Math.floor(oi.money);if(ui==="call"){const t=ve.label==="Бабушка"?"👵":ve.label==="Спам"?"📵":"❓",i=je.noDecline?"":`<div class="call-col">
           <button class="call-decline call-round decline" title="Сбросить"><span class="ic">📞</span></button>
           <span class="call-key">Сбросить · Q</span>
         </div>`,r=je.noDecline?`Кто это — узнаешь, только взяв трубку (${ge.talkTime}с). Ответь — сбросить нельзя.`:`Кто это — узнаешь, только взяв трубку (${ge.talkTime}с). Может, совет бабушки — а может, лишние нервы.`;n.innerHTML=`
      <div class="phone-screen phone-call">
        <div class="phone-status">📶 🔋</div>
        <div class="call-state">Входящий вызов…</div>
        <div class="call-ava">${t}</div>
        <div class="call-name">${ve.label}</div>
        <div class="call-sub">${r}</div>
        <div class="call-actions">
          ${i}
          <div class="call-col">
            <button class="call-accept call-round accept" title="Принять"><span class="ic">📞</span></button>
            <span class="call-key">Принять · E</span>
          </div>
        </div>
      </div>`}else if(ui==="home")n.innerHTML=`
      <div class="phone-screen">
        <div class="phone-status">📶 🔋</div>
        <div class="phone-top">📱 Баланс: ${e} ₽</div>
        <div class="phone-apps">
          <button class="app sel-btn" data-app="shop">🛒<br>Магазин (E)</button>
        </div>
        <div class="phone-hint">E — открыть • Q — выход</div>
      </div>`;else{const t=Th(),i=Km(),r=Yo.map(h=>{const a=(Gi.get(h.id)??0)>0,u=je.allowOnly&&!je.allowOnly.includes(h.id),f=!t&&!u&&i[ii]===h,g=(a?"✓ 1 шт":"+1 шт")+(f?" (E)":""),_=u?'<button class="buy" disabled style="opacity:.5;cursor:not-allowed">🔒</button>':`<button class="buy${a?" in-cart":""}"${t?' disabled style="opacity:.5;cursor:not-allowed"':` data-id="${h.id}"`}>${g}</button>`;return`
      <div class="shop-row${f?" sel-row":""}"${u||t?' style="opacity:.55"':""}>
        <span>${h.icon} ${h.label}</span>
        <span>${h.price} ₽</span>
        ${_}
      </div>`}).join(""),s=Jm(),o=Gi.size>0&&oi.money>=s&&!t,l=!t&&ii===i.length,c=t?"Заказ в пути — Q для выхода":`Оформить заказ — ${s} ₽${l?" (E)":""}`;n.innerHTML=`
      <div class="phone-screen">
        <div class="phone-status">📶 🔋</div>
        <div class="phone-top">🛒 Магазин — ${e} ₽</div>
        <div class="shop-list">${r}</div>
        <button class="checkout${l?" sel-btn":""}${t?" pending":""}" ${o?"":"disabled"}>${c}</button>
        <div class="phone-orders">${Lw()}</div>
        <div class="phone-hint">${t?"Q — выход":"↑↓ / W S — выбор • E — выбрать • Q — выход"}</div>
      </div>`}Iw()}function Iw(){const n=wh();if(!n)return;n.querySelectorAll("[data-app]").forEach(o=>{o.onclick=()=>{ui=o.dataset.app,vi()}});const e=n.querySelector(".phone-back");e&&(e.onclick=()=>{ui="home",vi()});const t=n.querySelector(".phone-close");t&&(t.onclick=()=>Ko());const i=n.querySelector(".call-accept");i&&(i.onclick=()=>Zm());const r=n.querySelector(".call-decline");r&&(r.onclick=()=>$m()),n.querySelectorAll(".buy").forEach(o=>{o.onclick=()=>{Ym(o.dataset.id),vi()}});const s=n.querySelector(".checkout");s&&(s.onclick=()=>Qm())}function Qm(){if(Th())return;const n=Yo.filter(t=>(Gi.get(t.id)??0)>0),e=Jm();!n.length||oi.money<e||(oi.money-=e,Tn.push({tokens:n.map(t=>t.gives),label:n.map(t=>t.label).join(", "),readyAt:E.survived+ge.deliverTime}),Gi.clear(),vi())}const Dw=!0,_e={active:Dw,allowCalls:!1,forceSkill:!1,allowWake:!1,allowDrop:!1,blockFloorPickup:!1,brief:!1,i:0,_entered:!1},Gn=n=>Fe.find(e=>e.label===n)||null,zr=n=>{const e=Gn(n);return e?{x:e.x,z:e.z}:null},Nw=()=>Fe.find(n=>n.type==="crib"),we=n=>()=>zr(n),Uw=()=>{const n=kt.find(e=>e.tok==="parcel");return n?{x:Math.floor(n.x),z:Math.floor(n.z)}:null},Ow=()=>{const n=kt.find(e=>En.includes(e.tok));return n?{x:Math.floor(n.x),z:Math.floor(n.z)}:null},rr=()=>Fe.find(n=>n.type==="door"),Fw=()=>{var n;return!!((n=rr())!=null&&n.package)},kw=()=>{const n=on.values().next().value;if(!n)return null;const[e,t]=n.split(",").map(Number);return{x:e,z:t}},Pt=n=>()=>E.held===n,As=(n,e)=>()=>{var t,i;return!!((i=(t=Gn(n))==null?void 0:t.inputs)!=null&&i.includes(e))},Zd=n=>()=>{const e=Gn(n);return!!e&&e.stock>0},$d=n=>()=>{var t,i;const e=Gn(n);return!!e&&((((t=e.inputs)==null?void 0:t.length)??0)>0||e.crafting||(((i=e.readyOutputs)==null?void 0:i.length)??0)>0)},Iu=()=>q.state==="asleep";function tl(n){E.held==="baby"&&(E.held=null),q.loc=Nw(),q.state=n,q.next=null,q.rock=0,mt(),vt()}const Bw=["#stressWrap","#stressors","#money","#stat"];function zw(){for(const n of Bw){const e=document.querySelector(n);e&&(e.style.display="none")}}function fr(n){const e=document.querySelector(n);e&&(e.style.display="")}const Hw=10;function vs(){fr("#stressWrap"),fr("#stressors"),E.stress=Math.min(100,E.stress+Hw)}const me=(n,e,t,i,r)=>({id:n,hint:e,target:t,goal:i,setup:r}),wn=(n,e,t,i)=>({id:n,spotlight:e,setup:t,observe:i}),xs=(n,e,t,i,r)=>wn(n,{target:"#__none__",title:e,body:t,tips:i},r);function Gw(n){return[me(n+"-diaper","Возьми чистый подгузник.",we("Подгузники"),Pt("diaper-clean")),me(n+"-diaper-put","Положи подгузник в «Сменить» (E).",we("Сменить"),As("Сменить","diaper-clean")),me(n+"-pj","Возьми чистую пижаму.",we("Пижамы"),Pt("pajama-clean")),me(n+"-pj-put","Положи пижаму в «Сменить» (E).",we("Сменить"),As("Сменить","pajama-clean")),me(n+"-baby","Возьми малыша из кроватки (E).","baby",Pt("baby")),me(n+"-do","Переодень малыша на «Сменить» (E).",we("Сменить"),Iu)]}const Vw=[{id:"move",title:"Движение по квартире",steps:[me("move-go","WASD или стрелки — походи по квартире.",null,()=>Du>1.6,()=>{q.state="asleep",q.next=null})]},{id:"feed",title:"Голод → приготовить смесь и покормить",steps:[wn("feed-intro",{target:"#babyState",title:"🍼 Малыш голоден",body:"Рецепт молока: бутылочка + смесь + тёплая вода — всё в станцию «Смешать»."},()=>{tl("hungry");const n=Gn("Чайник");n&&!n.item&&(n.item="kettle-empty"),st.temp=0,st.boiled=!1},1),me("feed-bottle","Возьми пустую бутылочку.",we("Бутылочки"),Pt("bottle-empty")),me("feed-bottle-put","Положи бутылочку в «Смешать» (E).",we("Смешать"),As("Смешать","bottle-empty")),me("feed-powder","Возьми смесь.",we("Смесь"),Pt("powder")),me("feed-powder-put","Добавь смесь в «Смешать» (E).",we("Смешать"),As("Смешать","powder")),me("feed-kettle","Возьми чайник с подставки (E).",we("Чайник"),Pt("kettle-empty")),me("feed-water","Налей воду в «Раковине» (E).",we("Раковина"),Pt("kettle-full")),me("feed-boil","Поставь чайник на подставку (E) и дождись кипения.",we("Чайник"),()=>st.boiled),me("feed-take-hot","Вскипел! Сними чайник (E).",we("Чайник"),Pt("kettle-full")),{id:"feed-pour",hint:"Лей воду в «Смешать» (E), пока шкала зелёная. Остыла — вскипяти заново.",target:()=>E.held==="kettle-full"&&ra()!=="cold"?zr("Смешать"):zr("Чайник"),allow:["Смешать","Чайник"],goal:As("Смешать","water")},me("feed-stash","Поставь пустой чайник на подставку (E).",we("Чайник"),()=>E.held===null),me("feed-milk","Стой рядом, пока мешается, и забери молоко (E).",we("Смешать"),Pt("bottle-milk")),me("feed-do","Покорми малыша у кроватки (E).",we("Кроватка"),Iu),xs("feed-dirty-intro","🍼 Грязная бутылочка","Бутылочка воняет 💨. Помой её и верни на место."),me("feed-wash","Помой бутылочку в «Раковине» (E).",we("Раковина"),Pt("bottle-empty")),me("feed-return","Верни бутылочку к «Бутылочкам» (E).",we("Бутылочки"),()=>E.held===null)]},{id:"diaper",title:"Грязный подгузник → сменить",steps:[wn("diaper-intro",{target:"#babyState",title:"💩 Грязный подгузник",body:"Для смены нужны чистый подгузник и пижама — неси всё на стол «Сменить»."},()=>{tl("diaper"),vs()},1),...Gw("diaper"),me("diaper-baby-back","Уложи малыша в кроватку (E).",we("Кроватка"),()=>E.held===null),xs("diaper-dirty-intro","💩 Убери грязное","На столе остались грязные подгузник и пижама — воняют. Подгузник — в «Ведро», пижаму — в стирку."),me("diaper-trash-take","Возьми грязный подгузник (E).",we("Сменить"),Pt("diaper-dirty")),me("diaper-trash-put","Кинь его в «Ведро» (E).",we("Ведро"),()=>E.held===null),me("diaper-pj-take","Возьми грязную пижаму (E).",we("Сменить"),Pt("pajama-dirty")),me("diaper-pj-wash","Закинь её в «Стирку» (E).",we("Стирка"),$d("Стирка")),me("diaper-pj-wet","Дождись стирки и забери пижаму (E).",we("Стирка"),Pt("pajama-wet")),me("diaper-pj-dry","Переложи в «Сушку» (E).",we("Сушка"),$d("Сушка")),me("diaper-pj-clean","Забери сухую пижаму (E).",we("Сушка"),Pt("pajama-clean")),me("diaper-pj-return","Верни пижаму к «Пижамам» (E).",we("Пижамы"),()=>E.held===null)]},{id:"bath",title:"Пора купаться",steps:[wn("bath-intro",{target:"#babyState",title:"🛁 Пора купаться",body:"Набери воды в ванну, выключи кран и опусти малыша купаться. Не перелей — иначе будут лужи!"},()=>{tl("bath"),vs()},1),me("bath-fill","Открой кран (E) и набери ванну — не перелей!",we("Искупать"),()=>{var n;return(((n=Gn("Искупать"))==null?void 0:n.level)??0)>=.6}),me("bath-stop","Выключи кран (E), когда воды хватит.",we("Искупать"),()=>{const n=Gn("Искупать");return!!n&&!n.filling&&(n.level??0)>=.6}),me("bath-baby","Возьми малыша из кроватки (E).","baby",Pt("baby")),me("bath-do","Опусти малыша в ванну (E) и стой рядом.",we("Искупать"),()=>q.state==="undressed"),wn("bath-dress-intro",{target:"#babyState",title:"🧺 Теперь одеть",body:"Чистый, но раздетый! Положи малыша на «Сменить» и одень в чистое."}),me("bath-baby-table","Положи малыша на «Сменить» (E).",we("Сменить"),()=>q.loc===Gn("Сменить")),me("bath-diaper","Возьми чистый подгузник.",we("Подгузники"),Pt("diaper-clean")),me("bath-diaper-put","Положи подгузник на «Сменить» (E).",we("Сменить"),As("Сменить","diaper-clean")),me("bath-pj","Возьми чистую пижаму.",we("Пижамы"),Pt("pajama-clean")),me("bath-pj-put","Положи пижаму (E) и стой рядом — оденем.",we("Сменить"),Iu),me("bath-baby-final","Уложи малыша в кроватку (E).",we("Кроватка"),()=>E.held===null)]},{id:"mop",title:"Лужи → вытереть шваброй",steps:[xs("mop-intro","💧 Лужи после купания","От купания на полу лужи — они добавляют стресс. Возьми швабру, встань лицом к луже — мама сама протрёт.",void 0,()=>{_e.blockFloorPickup=!0;const n=Gn("Швабра");if(n&&!n.item&&(n.item="mop"),on.size===0)for(const e of["2,8","2,7","3,8"]){const[t,i]=e.split(",").map(Number);On(t,i)&&!bn(t,i)&&on.add(e)}}),me("mop-take","Возьми швабру.",we("Швабра"),Pt("mop")),me("mop-do","Вытри все лужи: встань лицом и подожди.",kw,()=>on.size===0),me("mop-return","Молодец! Верни швабру на место (E).",we("Швабра"),()=>{var n;return((n=Gn("Швабра"))==null?void 0:n.item)==="mop"})]},{id:"floor-clean",title:"Грязные вещи с пола → в ведро/стирку",steps:[xs("floor-clean-intro","💩 Убери грязное","Грязное с купания валяется на полу и воняет. Подгузник — в «Ведро», пижаму — в «Стирку».",void 0,()=>{_e.blockFloorPickup=!1}),{id:"floor-clean-do",hint:"Подгузник — в «Ведро», пижаму — в «Стирку».",target:()=>E.held==="diaper-dirty"?zr("Ведро"):E.held==="pajama-dirty"?zr("Стирка"):Ow(),allow:["Ведро","Стирка"],goal:()=>!kt.some(n=>En.includes(n.tok))&&!En.includes(E.held??"")}]},{id:"order",title:"Смесь кончилась → заказ, доставка будит малыша",steps:[wn("order-intro",{target:"#__none__",title:"📱 Закажи смесь",body:"Смесь закончилась (красная метка на кухне). Всё, что кончилось, заказывают в телефоне — в «Магазине».",contKey:"KeyQ",contText:"чтобы открыть телефон",onClose:()=>{je.open||ko(),je.locked=!0,je.allowOnly=["powder"]}},()=>{oi.money<100&&(oi.money=200);const n=Gn("Смесь");n&&Al({x:n.x,z:n.z})}),me("order-place","Выбери «Смесь» 🥣 и оформи заказ.",null,()=>Tn.length>0),{id:"order-wait",hint:"Закрой телефон (Q) и жди курьера у двери.",target:we("Дверь"),allow:[],goal:()=>!je.open,setup:()=>{je.locked=!1,Al(null),tl("asleep"),_e.allowWake=!0}},{id:"order-courier-wait",hint:"Жди курьера у двери.",target:we("Дверь"),allow:[],goal:Fw},me("order-door-open","Посылка за дверью — открой дверь (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!0}),me("order-pickup","Забери посылку (E).",we("Дверь"),Pt("parcel")),{id:"order-drop",hint:"Освободи руки — положи посылку на пол (E).",target:null,goal:()=>E.held===null,setup:()=>{_e.allowDrop=!0}},wn("order-rock-intro",{target:"#babyState",title:"😴 Успокой малыша",body:"Звонок разбудил малыша! Укачай его: возьми на руки и ХОДИ, пока не уснёт."},()=>vs()),me("order-rock-baby","Возьми малыша из кроватки (E).","baby",Pt("baby")),me("order-rock-do","Ходи с малышом на руках, пока не уснёт.",null,()=>q.state==="asleep"),me("order-rock-put","Уснул! Уложи в кроватку (E).",we("Кроватка"),()=>E.held===null),{id:"order-door-warn",spotlight:{target:"#__none__",title:"🚪 Закрывай дверь!",body:"Открытая дверь копит стресс — не забывай закрывать её за собой.",noDim:!0},focus:"Дверь",setup:()=>vs()},me("order-door-close","Закрой дверь (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!1}),me("order-unpack-take","Подними посылку (E).",Uw,Pt("parcel")),me("order-unpack","Распакуй посылку у «Смеси» (E).",we("Смесь"),Zd("Смесь"),()=>{_e.allowWake=!1,je.allowOnly=null})]},{id:"stress-intro",title:"Стресс копится",steps:[wn("stress-intro-1",{target:"#stressWrap",title:"😮‍💨 Стресс копится",body:"Полоска стресса подросла. Он растёт от плача, звонков, бардака и вони. Дойдёт до 100 — мама перегорит."},()=>vs())]},{id:"relief",title:"Диван снимает стресс",steps:[xs("relief-intro","🛋 Пора отдохнуть","Стресс подкопился за день. Диван его снимает — сядь и отдохни."),me("relief-sit","Сядь на диван (E).",we("Диван"),()=>E.resting),me("relief-rest","Отдыхай, пока стресс не сойдёт до нуля.",we("Диван"),()=>E.stress<5),me("relief-stand","Отдохнула! Встань (E).",null,()=>!E.resting)]},{id:"work",title:"Компьютер приносит деньги",steps:[wn("work-money",{target:"#money",title:"💰 Деньги",body:"Вот твои деньги. Их тратят в телефоне (смесь, подгузники, пижамы), а зарабатывают за компьютером 💻."},()=>fr("#money")),me("work-sit","Сядь за компьютер (E) — деньги капают, пока работаешь.",we("Компьютер"),()=>E.working),{id:"work-earn",hint:"Поработай немного 💰…",target:null,setup:()=>{Jd=E.survived},goal:()=>ve.state==="ringing"?!0:E.survived-Jd>=5?(_e.allowCalls=!0,_e.forceSkill=!0,_e.allowWake=!0,je.noDecline=!0,ve.state="ringing",ve.kind="grandma",ve.label="Бабушка",ve.timer=0,Sr("ring"),E.working=!1,!0):!1}]},{id:"call",title:"Звонок бабушки → навык, звонок будит малыша",steps:[wn("call-intro",{target:"#call",title:"📞 Тебе звонят!",body:"Звонит бабушка! Ответь — получишь полезный навык. Но помни: звонки будят спящего малыша.",contKey:"KeyQ",contText:"чтобы открыть телефон",onClose:()=>{je.open||ko()}},()=>{_e.allowCalls=!0,_e.forceSkill=!0,_e.allowWake=!0,je.noDecline=!0,ve.state!=="ringing"&&ve.state!=="talking"&&(ve.state="ringing",ve.kind="grandma",ve.label="Бабушка",ve.timer=0,Sr("ring"))}),me("call-answer","Нажми «✅ Принять» в телефоне.",null,()=>ve.state==="talking"),{id:"call-skill",hint:"Слушай бабушку… ⭐",target:null,goal:()=>Ws.size>=1,done:()=>{_e.allowCalls=!1,_e.forceSkill=!1,je.noDecline=!1}},wn("call-woke",{target:"#babyState",title:"😴 Звонок разбудил малыша",body:"Что и требовалось доказать: звонок разбудил малыша. Укачай его снова."},()=>vs()),me("call-rock-baby","Возьми малыша из кроватки (E).","baby",Pt("baby")),me("call-rock-do","Ходи с малышом, пока не уснёт.",null,()=>q.state==="asleep"),{id:"call-rock-put",hint:"Уложи малыша в кроватку (E).",target:we("Кроватка"),goal:()=>E.held===null,done:()=>{_e.allowWake=!1}}]},{id:"trash",title:"Полное ведро → вынести мусор",steps:[xs("trash-intro","🗑 Вынеси мусор","Ведро полное и воняет 💨. Вынеси мешок в «Контейнер» на улице.",void 0,()=>{const n=Fe.find(e=>e.type==="bin");n&&(n.stored=n.max)}),me("trash-take","Возьми мешок из «Ведра» (E).",we("Ведро"),Pt("garbage")),me("trash-door","Открой дверь на улицу (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!0}),me("trash-dump","Выброси мешок в «Контейнер» (E).",we("Контейнер"),()=>E.held===null),me("trash-close","Закрой дверь (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!1})]},{id:"reorder",title:"Кончились подгузники → закажи и перехвати курьера",steps:[wn("reorder-intro",{target:"#__none__",title:"🧷 Закажи подгузники",body:"Подгузники кончились — закажи ещё в телефоне.",contKey:"KeyQ",contText:"чтобы открыть телефон",onClose:()=>{je.open||ko(),je.locked=!0,je.allowOnly=["diapers"]}},()=>{const n=Gn("Подгузники");n&&(n.stock=0),oi.money<100&&(oi.money=200)}),me("reorder-place","Выбери «Подгузники» 🧷 и жми «Оформить заказ».",null,()=>Tn.length>0),{id:"reorder-close",hint:"Закрой телефон (Q).",target:null,goal:()=>!je.open,setup:()=>{je.locked=!1}},wn("reorder-intercept-intro",{target:"#__none__",title:"🏃 Перехвати курьера!",body:"Курьера можно ПЕРЕХВАТИТЬ во дворе — тогда он не позвонит и не разбудит малыша. Беги навстречу!"},()=>{Tn.length=0;const n=rr();n&&n.package&&(n.package=null,vt()),Me.active=!0,Me.leaving=!1,Me.hold=!0,Me.x=hr.x,Me.z=hr.z,Me.tokens=["diaper-clean"],Me.label="Подгузники"}),me("reorder-open","Открой дверь на улицу (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!0}),me("reorder-grab","Подойди к курьеру и перехвати посылку (E).",()=>({x:Math.floor(Me.x),z:Math.floor(Me.z)}),()=>E.held==="parcel"),me("reorder-unpack","Распакуй посылку у «Подгузников» (E).",we("Подгузники"),Zd("Подгузники"),()=>{Me.hold=!1,je.allowOnly=null}),me("reorder-close-door","И не забудь закрыть за собой дверь (E).",we("Дверь"),()=>{var n;return((n=rr())==null?void 0:n.open)===!1})]},{id:"graduation",title:"Финал: день/время и старт игры",steps:[wn("grad-day",{target:"#stat",title:"🕗 Время пошло!",body:"Время пошло! Продержись день (~10 минут) — к вечеру забот больше. Ночью 🌙 уложи малыша и ляг в «Кровать» — день пройден. Не тяни за полночь!"},()=>fr("#stat"))]}],Ww=["move","feed","stress-intro","order","diaper","bath","mop","floor-clean","trash","reorder","work","call","relief","graduation"],Xw=n=>Vw.find(e=>e.id===n),yr=[],e0=new Set;for(const n of Ww){const e=Xw(n);if(!(!e||!e.steps.length)){for(const t of e.steps)yr.push(t);e0.add(yr.length-1)}}const qw=2.6;let Du=0,Jd=0;function Cl(n){if(!n)return null;if(n==="baby"){const e=q.loc;return e&&typeof e=="object"?{x:e.x,z:e.z}:null}return typeof n=="function"?n():n}function jw(n){if(n.allow)return n.allow.map(zr).filter(Boolean);const e=Cl(n.target??null);return e?[e]:[]}function t0(n,e){if(!_e.active)return!0;if(Ao>0)return!1;const t=yr[_e.i];if(!t)return!0;if(t.spotlight)return!1;const i=jw(t);return i.length===0?!1:i.some(r=>r.x===n&&r.z===e)}function Qd(){var n;return _e.active?((n=yr[_e.i])==null?void 0:n.id)??null:null}function Zo(n){const e=document.getElementById("tut");e&&(e.style.display==="block"&&e.innerHTML===n||(e.innerHTML=n,e.style.display="block",e.style.animation="none",e.offsetWidth,e.style.animation=""))}function Bo(){const n=document.getElementById("tut");n&&(n.style.display="none")}function Nu(){_e.active=!1,_e.allowWake=!1;const n=document.getElementById("skipTut");n&&(n.style.display="none"),je.locked=!1,je.allowOnly=null,je.noDecline=!1,oi.money=50,_r.maxStress=0,_r.crySec=0,_r.earned=0,Hi(null),Al(null),Yr(null),Bo(),Zo("✅ Обучение пройдено — обычная игра началась!");const e=document.getElementById("tut");e&&setTimeout(()=>e.style.display="none",3500),q.next={at:E.survived+3,type:null}}{const n=document.getElementById("skipTut");n&&(n.style.display=_e.active?"block":"none",n.onclick=()=>Yw())}function Yw(){_e.active&&(fr("#stressWrap"),fr("#stressors"),fr("#money"),fr("#stat"),E.stress=0,Yr(null),Hi(null),Al(null),Nu())}let ep=!1,Ao=0,Mo=0;function tp(n){if(n.spotlight){if(Bo(),n.focus){const e=zr(n.focus);Yr(e),Hi(e)}else Hi(null);Ew(n.spotlight)}else if(n.hint){const e=Cl(n.target??null),t=e&&!je.open&&Math.hypot(e.x+.5-$.x,e.z+.5-$.z)>n0;e&&t?(_e.brief=!0,Yr(e),Hi(e),Zo(n.hint+" <b>— E, чтобы продолжить</b>")):(e&&Hi(e),Zo(n.hint))}}const n0=5,Kw=.6;function Zw(){if(!_e.brief)return;_e.brief=!1,Yr(null);const n=yr[_e.i];n!=null&&n.hint&&Zo(n.hint)}function $w(n){var i,r;if(ep||(ep=!0,_e.active&&zw()),!_e.active)return;if(Ao>0){Ao-=n,Ao<=0&&Bo();return}if(_e.i>=yr.length){Nu();return}const e=yr[_e.i];if(!_e._entered){_e._entered=!0,(i=e.setup)==null||i.call(e);const s=e.spotlight?null:Cl(e.target??null),o=!!s&&Math.hypot(s.x+.5-$.x,s.z+.5-$.z)>n0;Mo=e.observe??(o?Kw:0),Mo>0?(Bo(),Hi(null),Yr(null)):tp(e)}if(Mo>0){Mo-=n,Mo<=0&&tp(e);return}if(_e.brief)return;if(E.moving&&(Du+=n),e.spotlight||Hi(Cl(e.target??null)),e.spotlight?!Pn.open:e.goal?e.goal():!1){(r=e.done)==null||r.call(e);const s=e0.has(_e.i);_e.i++,_e._entered=!1,Du=0,Hi(null),Yr(null),Bo(),_e.i>=yr.length?Nu():s&&(Ao=qw,Zo("✓ Готово! Отдышись — сейчас продолжим 🌿"))}}const i0=[{id:"baby",label:"малыш плачет",rate:()=>!to(q.state)&&!lh()?ge.stressBabyCry:0},{id:"doorbell",label:"курьер звонит в дверь",rate:()=>Fe.some(n=>n.type==="door"&&n.package)?ge.stressDoorbell:0},{id:"door",label:"дверь открыта 🚪",rate:()=>Fe.some(n=>n.type==="door"&&n.open)?ge.stressDoor:0},{id:"mess",label:"бардак (вещи на полу)",rate:()=>kt.filter(n=>!En.includes(n.tok)).length*ge.stressMess},{id:"flood",label:"лужи на полу",rate:()=>on.size*ge.stressFlood},{id:"smell",label:"воняет 💨",rate:()=>E.smell*ge.stressSmell},{id:"phone",label:"звонит телефон 📞",rate:()=>ve.state==="ringing"?ge.stressPhone:0},{id:"late",label:"за полночь — валишься с ног 🥱",rate:()=>{const n=.7083333333333334,e=no();return e<=n?0:.5+3*(e-n)/(1-n)}}];function Zl(){return i0.filter(n=>n.rate()>0)}function Jw(n){if(Pn.open)return!1;if(_e.active)return E.resting&&(E.stress=Math.max(0,E.stress-(ge.stressRecover+ge.reliefRate)*n)),!1;let e=0;for(const r of i0)e+=r.rate();Ws.has("calm")&&(e*=.75);const t=E.survived<vr.drunkUntil;if(!t&&E.survived<vr.reboundUntil&&(e*=ge.wineReboundMul),t)E.stress=Math.max(0,E.stress-ge.stressRecover*n);else{const r=ge.stressRecover+(E.resting?ge.reliefRate:0);E.stress=Math.max(0,E.stress+(e-r)*n)}return E.stress>_r.maxStress&&(_r.maxStress=E.stress),!to(q.state)&&!lh()&&(_r.crySec+=n),E.stress>=100?(E.stress=100,!0):!1}const lt=n=>document.getElementById(n),Pl={text:"",until:0};function js(n){Pl.text=n,Pl.until=E.survived+2.2}const _i={x:0,y:1.1,z:0,text:"",until:0},bo=new R;function qt(n,e,t,i=1.1){_i.x=n,_i.z=e,_i.y=i,_i.text="⚠️ "+t,_i.until=E.survived+1.9;const r=lt("wnote");r&&(r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop"))}function Qw(n,e,t){const i=lt("skillcard");lt("skillIcon").textContent=t,lt("skillName").textContent=n,lt("skillDesc").textContent=e,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),Xs.open=!0}function eT(){Xs.open&&(Xs.open=!1,lt("skillcard").classList.remove("show"))}function tT(n){const e=lt("daybanner");e.textContent="День "+n,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}function nT(){E.running=!1,Zt("ring"),Zt("cry"),dn("over"),lt("overTime").textContent=String(E.day),lt("over").style.display="flex"}function iT(){E.running=!1,Zt("ring"),Zt("cry"),dn("happy");const n=_r,e=n.maxStress<50&&n.crySec<45?3:n.maxStress<80?2:1;lt("winStars").textContent="⭐".repeat(e)+"☆".repeat(3-e),lt("winStress").textContent=Math.round(n.maxStress)+"%",lt("winCry").textContent=Math.round(n.crySec)+" сек",lt("winEarn").textContent=Math.floor(n.earned)+" ₽",lt("win").style.display="flex"}function rT(){lt("stressFill").style.width=E.stress+"%",lt("mood").textContent=E.stress<30?"🙂":E.stress<60?"😐":E.stress<85?"😫":"🤯",lt("vignette").style.opacity=String(Math.max(0,(E.stress-70)/30)*.9);const n=Math.min(.999,E.dayTime/ge.dayLength),e=(Hb+n*24)%24,t=Math.floor(e),i=Math.floor((e-t)*60),r=E.dayTime>=ge.dayLength*ge.dayNightFrac;lt("dayNum").textContent=String(E.day),lt("clock").textContent=String(t).padStart(2,"0")+":"+String(i).padStart(2,"0")+(r?" 🌙":"");const s=lt("babyState"),o=qb[q.state];s.textContent=o[0],s.style.background=`linear-gradient(${o[1]}, ${o[1]}), rgb(255, 253, 250)`;const l=Zl();lt("stressors").textContent=l.length?"⚠ "+l.map(g=>g.label).join(", "):"",lt("money").textContent="💰 "+Math.floor(oi.money)+" ₽";const c=lt("notice");E.survived<Pl.until?(c.style.display="block",c.textContent=Pl.text):c.style.display="none";const h=lt("wnote");E.survived<_i.until?(bo.set(_i.x,_i.y,_i.z),bo.project(Nt),bo.z<=1?(h.style.display="block",h.textContent=_i.text,h.style.left=(bo.x*.5+.5)*window.innerWidth+"px",h.style.top=(-bo.y*.5+.5)*window.innerHeight+"px"):h.style.display="none"):h.style.display="none",lt("smell").style.opacity=String(Math.min(.6,E.smell*.09)),lt("resting").style.display=E.resting?"block":"none",lt("working").style.display=E.working?"block":"none";const d=lt("call"),a=d.querySelector(".callPill");ve.state==="ringing"?(d.style.display="block",a&&(a.textContent="📞 Звонок — открой телефон (Q), чтобы узнать кто")):ve.state==="talking"?(d.style.display="block",a&&(a.textContent="📞 Разговор — руки заняты телефоном")):d.style.display="none",d.classList.toggle("ringing",ve.state==="ringing");const u=lt("wine");E.survived<vr.drunkUntil?(u.style.display="block",u.textContent="🍷 Навеселе — стресс не копится"):E.survived<vr.reboundUntil?(u.style.display="block",u.textContent="🤕 Похмелье — стресс копится быстрее"):u.style.display="none";const f=lt("dialog");if(ve.state==="talking"&&ve.lines.length){f.style.display="flex",lt("dialogAva").textContent=uS[ve.kind]||"📞",lt("dialogName").textContent=ve.label;const g=ve.lines[0],_=ge.talkTime-ve.timer,m=Math.floor(_*32);lt("dialogLine").textContent=g.slice(0,Math.min(g.length,m))}else f.style.display="none"}const Jc=Et/2,Qc=Bt/2,sT=new Ne({color:8366435,roughness:1}),np=new Ne({color:9408660,roughness:.95}),nl=new Ne({color:14208960,roughness:1}),ip=new Ne({color:16118506,roughness:.9}),r0=new Ne({color:9071179,roughness:1}),Uu=new Ne({color:7315029,roughness:1}),eu=[9067067,10119755,8084043].map(n=>new Ne({color:n,roughness:.9})),rp=[15918024,15257816,14214352,15391160,14670058].map(n=>new Ne({color:n,roughness:.95})),wr=new ut,Ro=new ut;let zt=wr;function Li(n,e,t,i,r,s){const o=new ne(new et(n,.04,e),s);return o.position.set(t,r,i),o.receiveShadow=!0,zt.add(o),o}const s0=new Ne({color:4867128,emissive:16763e3,emissiveIntensity:0,roughness:.4}),o0=[];function ei(n,e,t=1,i=0){const r=rp[Math.floor(Math.random()*rp.length)],s=eu[Math.floor(Math.random()*eu.length)],o=new ut,l=2.6*t,c=1.6*t,h=2.2*t,d=new ne(new et(l,c,h),r);d.position.y=c/2,o.add(d);const a=new ne(new ea(Math.max(l,h)*.78,1.1*t,4),s);a.position.y=c+.55*t,a.rotation.y=Math.PI/4,o.add(a);const u=new ne(new et(.5*t,.9*t,.06),new Ne({color:7029801,roughness:1}));u.position.set(0,.45*t,h/2+.03),o.add(u);for(const f of[-l*.28,l*.28]){const g=new ne(new et(.44*t,.4*t,.05),s0);g.position.set(f,.95*t,h/2+.03),o.add(g)}if(Math.random()<.5){const f=new ne(new et(.22*t,.5*t,.22*t),eu[2]);f.position.set(l*.22,c+.8*t,-h*.1),o.add(f);const g=Math.cos(i),_=Math.sin(i),m=l*.22,p=-h*.1;o0.push([n+m*g+p*_,c+1.05*t,e-m*_+p*g])}o.position.set(n,0,e),o.rotation.y=i,wr.add(o)}const a0=new Ne({color:16773836,emissive:16767120,emissiveIntensity:0,roughness:.5}),oT=new Ne({color:4869458,roughness:.8});function Ou(n,e){const t=new ne(new Kn(.05,.07,1.9,6),oT);t.position.set(n,.95,e),zt.add(t);const i=new ne(new Wt(.16,8,7),a0);i.position.set(n,1.95,e),zt.add(i)}function l0(n,e,t=1){const i=new ut,r=new ne(new Kn(.12*t,.16*t,.9*t,6),r0);r.position.y=.45*t,i.add(r);const s=new ne(new Wt(.62*t,10,8),Uu);s.position.y=1.25*t,i.add(s);const o=new ne(new Wt(.42*t,10,8),Uu);o.position.set(.35*t,1*t,.15*t),i.add(o),i.position.set(n,0,e),i.rotation.y=Math.random()*Math.PI,zt.add(i)}const sp=[14256762,8036057,14271610,9420687,12163793];function aT(){const n=new ut,e=new Ne({color:sp[Math.floor(Math.random()*sp.length)],roughness:.6}),t=new ne(new et(1.5,.34,.72),e);t.position.y=.32,n.add(t);const i=new ne(new et(.8,.3,.64),e);i.position.set(-.08,.62,0),n.add(i);const r=new Kn(.14,.14,.1,10),s=new Ne({color:2829102,roughness:.9});for(const[o,l]of[[-.5,.34],[.5,.34],[-.5,-.34],[.5,-.34]]){const c=new ne(r,s);c.rotation.x=Math.PI/2,c.position.set(o,.14,l),n.add(c)}return wr.add(n),n}const lT=new Ne({color:6261322,roughness:1}),op=[16751272,16765286,11127295,16745810,15116528];function cT(n,e){const t=new ne(new Kn(.02,.02,.26,5),lT);t.position.set(n,.13,e),zt.add(t);const i=new ne(new Wt(.07,7,6),new Ne({color:op[Math.floor(Math.random()*op.length)],roughness:.8}));i.position.set(n,.3,e),zt.add(i)}function uT(n,e,t=1){for(const[i,r,s]of[[0,0,.34],[.25,.12,.24]]){const o=new ne(new Wt(s*t,8,7),Uu);o.position.set(n+i*t,s*t*.8,e+r*t),zt.add(o)}}function hT(n,e){const t=new ne(new Kn(.035,.035,.7,6),r0);t.position.set(n,.35,e),zt.add(t);const i=new ne(new et(.34,.2,.2),new Ne({color:13193039,roughness:.7}));i.position.set(n,.78,e),zt.add(i);const r=new ne(new et(.03,.12,.03),new Ne({color:16765286,roughness:.7}));r.position.set(n+.16,.9,e),zt.add(r)}const Eh=[],ap=[9418457,14264426,11581373];function fT(n,e,t){const i=new ut,r=new Ne({color:ap[Math.floor(Math.random()*ap.length)],roughness:.9}),s=new ne(new Wt(.08,7,6),r);s.scale.set(1,.9,1.25),s.position.y=.06,i.add(s);const o=new ne(new Wt(.05,7,6),r);o.position.set(0,.13,.08),i.add(o);const l=new ne(new ea(.02,.05,4),new Ne({color:15245628,roughness:.8}));l.rotation.x=Math.PI/2,l.position.set(0,.13,.14),i.add(l),i.position.set(n,e,t),i.rotation.y=Math.random()*Math.PI*2,zt.add(i),Eh.push({m:i,home:[n,e,t],state:"sit",t:0,vx:0,vy:0,vz:0})}const Ll=[],Ah=[];function dT(n,e){const t=new ne(new Zs(.14,.1),new ct({color:[16773280,16762848,13625599][Ll.length%3],side:Wn,transparent:!0}));zt.add(t),Ll.push({m:t,cx:n,cz:e,seed:Math.random()*100})}function pT(n,e){const t=new ne(new Wt(.035,6,5),new ct({color:14221216,transparent:!0}));zt.add(t),Ah.push({m:t,cx:n,cz:e,seed:Math.random()*100})}const c0=[],mT=new ct({color:15262424,transparent:!0,depthWrite:!1});function gT(){for(const n of o0)for(let e=0;e<3;e++){const t=new ne(new Wt(.12,6,5),mT.clone());wr.add(t),c0.push({m:t,base:n,t:e/3})}}const lp=[10127048,13148254,7778464,13139862];function _T(){const n=new ut,e=lp[Math.floor(Math.random()*lp.length)],t=new ne(new Kr(.22,.36,6,10),new Ne({color:e,roughness:.9}));t.position.y=.42,n.add(t);const i=new ne(new Wt(.17,10,8),new Ne({color:15251855,roughness:.9}));i.position.y=.82,n.add(i);const r=new ne(new Wt(.185,10,8),new Ne({color:4864556,roughness:1}));return r.scale.set(1,.7,1),r.position.y=.9,n.add(r),wr.add(n),n}const tr=-4.6,Dr=Et+4.6,u0=[],h0=[],Ys=new Ne({color:16249834,roughness:.9});function vT(n,e,t){const i=new et(.09,.55,.05);for(let r=n;r<=e+.001;r+=.42){const s=new ne(i,Ys);s.position.set(r,.28,t),zt.add(s)}for(const r of[.16,.4]){const s=new ne(new et(e-n+.2,.055,.04),Ys);s.position.set((n+e)/2,r,t),zt.add(s)}}function xT(n,e,t){const i=new et(.05,.55,.09);for(let r=e;r<=t+.001;r+=.42){const s=new ne(i,Ys);s.position.set(n,.28,r),zt.add(s)}for(const r of[.16,.4]){const s=new ne(new et(.04,.055,t-e+.2),Ys);s.position.set(n,r,(e+t)/2),zt.add(s)}}function yT(n,e){const t=new ne(new et(.14,.72,.14),Ys);t.position.set(n,.36,e),zt.add(t);const i=new ne(new Wt(.09,8,6),Ys);i.position.set(n,.76,e),zt.add(i)}const Ft=[];function MT(n){const e=Math.abs(Math.sin(n.r??0))>.5;switch(n.t){case"fence":e?xT(n.x,n.z-.42,n.z+.42):vT(n.x-.42,n.x+.42,n.z);break;case"gatepost":yT(n.x,n.z);break;case"flower":cT(n.x,n.z);break;case"bush":uT(n.x,n.z,n.s??1);break;case"tree":l0(n.x,n.z,n.s??1);break;case"lamp":Ou(n.x,n.z);break;case"mailbox":hT(n.x,n.z);break;case"bird":fT(n.x,.66,n.z);break;case"butterfly":dT(n.x,n.z);break;case"firefly":pT(n.x,n.z);break}}function zo(){for(;Ro.children.length;)Ro.remove(Ro.children[0]);Eh.length=0,Ll.length=0,Ah.length=0,zt=Ro;for(const n of Ft)MT(n);zt=wr}function bT(){const n=Wo,e=n.fence.z;for(const[t,i]of n.fence.runs)for(let r=t+.5;r<=i;r+=1)Ft.push({t:"fence",x:r,z:e});for(const[t,i,r]of n.fence.sides)for(let s=i+.5;s<=r;s+=1)Ft.push({t:"fence",x:t,z:s,r:Math.PI/2});for(const t of n.fence.gate)Ft.push({t:"gatepost",x:t,z:e});for(const[t,i]of n.flowers)Ft.push({t:"flower",x:t,z:i});for(const[t,i,r]of n.bushes)Ft.push({t:"bush",x:t,z:i,s:r});Ft.push({t:"mailbox",x:n.mailbox[0],z:n.mailbox[1]}),Ft.push({t:"lamp",x:n.gateLamp[0],z:n.gateLamp[1]});for(const[t,,i]of n.birds)Ft.push({t:"bird",x:t,z:i});for(const[t,i]of n.butterflies)Ft.push({t:"butterfly",x:t,z:i});for(const[t,i]of n.fireflies)Ft.push({t:"firefly",x:t,z:i})}function ST(){Li(140,140,Jc,Qc,-.14,sT);const[n,e]=Wo.fence.gate,t=Wo.fence.z,i=(n+e)/2;Li(.9,3,i,t-1.45,.012,nl),Li(1.1,1.6,i,t+.9,-.09,nl),Ft.length===0&&bT(),zo(),Li(120,3,Jc,tr,-.1,np),Li(120,1.1,Jc,tr+2.2,-.11,nl);for(let l=-40;l<=55;l+=3)Li(1.3,.14,l,tr,-.08,ip);Li(3,120,Dr,Qc,-.1,np),Li(1.1,120,Dr-2.2,Qc,-.11,nl);for(let l=-40;l<=55;l+=3)Li(.14,1.3,Dr,l,-.08,ip);ei(-2,-8.5,1.1,.15),ei(3.5,-8,1,-.1),ei(9,-8.8,1.2,.2),ei(14.5,-8,.95,0),ei(Et+9,1,1.1,-Math.PI/2),ei(Et+9.5,6.5,1,-Math.PI/2+.12),ei(Et+9,12,1.15,-Math.PI/2),ei(-6.5,3,1,Math.PI/2),ei(-7,9,1.1,Math.PI/2-.1),ei(2,Bt+5.5,1,Math.PI),ei(9,Bt+6,1.1,Math.PI+.1);const r=[[-3.5,-2.2,1.1],[7,-2.5,.9],[12.5,-2.3,1.2],[17,-3,.8],[Et+1.6,2,1],[Et+1.8,8,1.2],[Et+1.5,13,.9],[-3,6,1.2],[-3.5,12,.9],[-2.5,Bt+2.5,1.1],[5,Bt+2.8,.9],[12,Bt+3,1.2],[Et+8,-6,1],[-6,-6,1.1]];for(const[l,c,h]of r)l0(l,c,h);const s=(l,c,h,d)=>{const a=aT(),u=l==="x"?[-38,53]:[-38,53];u0.push({m:a,axis:l,lane:c,dir:h,speed:d,min:u[0],max:u[1]});const f=u[0]+Math.random()*(u[1]-u[0]);l==="x"?a.position.set(f,0,c):a.position.set(c,0,f)};s("x",tr-.7,1,3.2),s("x",tr+.7,-1,2.6),s("z",Dr+.7,1,3),s("z",Dr-.7,-1,2.4);const o=(l,c,h,d,a)=>{const u=_T(),f=Math.random()<.5?1:-1;h0.push({m:u,axis:l,lane:c,dir:f,speed:a,min:h,max:d,t:Math.random()*10});const g=h+Math.random()*(d-h);l==="x"?u.position.set(g,0,c):u.position.set(c,0,g)};o("x",tr+2.2,-12,26,.8),o("x",tr+2.2,-8,22,.65),o("z",Dr-2.2,-10,24,.7);for(const l of[-8,0,8,16,24])Ou(l,tr+1.9);for(const l of[-4,4,12,20])Ou(Dr-1.9,l);gT(),wr.traverse(l=>{l.isMesh&&(l.castShadow=!1)}),Re.add(wr),Re.add(Ro)}let ti=0;function wT(n){ti+=n;const e=no(),t=e<.6?0:Math.min(1,(e-.6)/(ge.dayNightFrac-.6));s0.emissiveIntensity=t*1.5,a0.emissiveIntensity=t*2.2;for(const i of Eh)if(i.state==="sit"){if(i.m.position.y=i.home[1]+Math.abs(Math.sin(ti*5+i.home[0]))*.015,Math.hypot($.x-i.m.position.x,$.z-i.m.position.z)<2.5){i.state="fly",i.t=0;const s=Math.atan2(i.m.position.x-$.x,i.m.position.z-$.z);i.vx=Math.sin(s)*2.5,i.vz=Math.cos(s)*2.5,i.vy=3+Math.random(),i.m.rotation.y=s}}else i.t+=n,i.m.position.x+=i.vx*n,i.m.position.y+=i.vy*n,i.m.position.z+=i.vz*n,i.vy-=n*.8,i.t>6&&Math.hypot($.x-i.home[0],$.z-i.home[2])>3.5&&(i.m.position.set(...i.home),i.state="sit");for(const i of Ll){const r=1-t;i.m.material.opacity=r,i.m.visible=r>.05;const s=i.seed;i.m.position.set(i.cx+Math.sin(ti*.5+s)*1.2,.5+Math.sin(ti*1.3+s*2)*.25,i.cz+Math.cos(ti*.4+s)*1),i.m.rotation.y=ti*.6+s,i.m.scale.x=.4+Math.abs(Math.sin(ti*12+s))*.8}for(const i of Ah){const r=.4+.6*Math.abs(Math.sin(ti*2.2+i.seed));i.m.material.opacity=t*r,i.m.visible=t>.05,i.m.position.set(i.cx+Math.sin(ti*.35+i.seed)*.9,.4+Math.sin(ti*.7+i.seed*3)*.2,i.cz+Math.cos(ti*.3+i.seed*2)*.8)}for(const i of c0)i.t+=n*.22,i.t>=1&&(i.t-=1),i.m.position.set(i.base[0]+Math.sin(i.t*5)*.08,i.base[1]+i.t*1.3,i.base[2]),i.m.scale.setScalar(.5+i.t*1.6),i.m.material.opacity=(1-i.t)*.4;for(const i of u0){let s=(i.axis==="x"?i.m.position.x:i.m.position.z)+i.dir*i.speed*n;s>i.max?s=i.min:s<i.min&&(s=i.max),i.axis==="x"?(i.m.position.x=s,i.m.rotation.y=i.dir>0?0:Math.PI):(i.m.position.z=s,i.m.rotation.y=i.dir>0?-Math.PI/2:Math.PI/2)}for(const i of h0){i.t+=n;let s=(i.axis==="x"?i.m.position.x:i.m.position.z)+i.dir*i.speed*n;(s>i.max||s<i.min)&&(i.dir=-i.dir,s=Math.max(i.min,Math.min(i.max,s))),i.axis==="x"?(i.m.position.x=s,i.m.rotation.y=i.dir>0?Math.PI/2:-Math.PI/2):(i.m.position.z=s,i.m.rotation.y=i.dir>0?0:Math.PI),i.m.position.y=Math.abs(Math.sin(i.t*6))*.05}}const ri={active:!1},f0=new Set(["wall","wood","tile","grass","erase"]);let un="wall",d0="Тумба",p0="fence";const TT=[["fence","🤍 Забор (сегмент)"],["gatepost","⚪ Столбик калитки"],["flower","🌼 Цветок"],["bush","🌳 Куст"],["tree","🌲 Дерево"],["lamp","💡 Фонарь"],["mailbox","📮 Почтовый ящик"],["bird","🐦 Птичка"],["butterfly","🦋 Бабочка"],["firefly","✨ Светлячок"]],cp=(n,e)=>Ft.filter(t=>Math.floor(t.x)===n&&Math.floor(t.z)===e);let tu=!1,il="",ni=null;const Rh={Тумба:{kind:"counter",label:""}};for(const n of ah)n.label&&(Rh[n.label]=n);const ET=["Тумба",...ah.filter(n=>n.label).map(n=>n.label)],up=new kb,AT=new sr(new R(0,1,0),0),nu=new R,Vi=new ne(new et(1.02,.06,1.02),new ct({color:2806271,transparent:!0,opacity:.45}));Vi.visible=!1;Re.add(Vi);function hp(n){const e=Zn.domElement.getBoundingClientRect(),t=(n.clientX-e.left)/e.width*2-1,i=-((n.clientY-e.top)/e.height)*2+1;if(up.setFromCamera(new Z(t,i),Nt),!up.ray.intersectPlane(AT,nu))return null;const r=Math.floor(nu.x),s=Math.floor(nu.z);return r<-3||s<-3||r>=Et+3||s>=Bt+3?null:{x:r,z:s}}const iu=(n,e)=>n>=0&&e>=0&&n<Et&&e<Bt;function Nr(n,e,t){kn[e]=kn[e].slice(0,n)+t+kn[e].slice(n+1)}function fp(n,e){const t=bn(n,e);t&&(Tl(t),Fe.splice(Fe.indexOf(t),1))}function dp(n,e){const t=n+","+e;if(!iu(n,e)&&un!=="decor"&&un!=="delete"&&un!=="rotate")return;if(f0.has(un)){if(!iu(n,e))return;fp(n,e),un==="wall"?(Nr(n,e,"#"),ai.delete(t),si.add(t)):un==="erase"?(Nr(n,e,"."),ai.delete(t),si.delete(t)):(Nr(n,e,"."),ai.set(t,un),si.delete(t)),Ts(),nr();return}const i=bn(n,e);if(un==="decor")Ft.push({t:p0,x:n+.5,z:e+.5}),zo(),nr();else if(un==="delete"){const r=cp(n,e);if(r.length){Ft.splice(Ft.indexOf(r[r.length-1]),1),zo(),nr();return}if(!iu(n,e))return;fp(n,e),Nr(n,e,"."),ai.delete(t),si.delete(t),Ts(),nr()}else if(un==="rotate"){const r=cp(n,e);if(r.length){const s=r[r.length-1];s.r=(s.r??0)+Math.PI/2,zo(),nr();return}if(i){const s=i._rot!=null?i._rot:i._model?i._model.rotation.y:0;Tl(i),i._rot=s+Math.PI/2,Ls(i),nr()}}else if(un==="move")ni&&!i?(Nr(ni.x,ni.z,"."),Tl(ni),ni.x=n,ni.z=e,Nr(n,e,"."),Ls(ni),ni=null,Vi.material.color.setHex(2806271),Ts(),nr()):i&&(ni=i,Vi.material.color.setHex(16765514));else if(un==="place"&&!i){Nr(n,e,".");const r=Rh[d0],s=Ml({...r,x:n,z:e});s._rot=void 0,Fe.push(s),Ls(s),Ts(),nr()}}const Ch="motherhood_map_v1";function m0(){return Fe.filter(n=>n.label||n.type==="counter"&&!Gl(n.x,n.z)).map(n=>({label:n.label||"Тумба",x:n.x,z:n.z,rot:n._rot??null}))}function nr(){try{localStorage.setItem(Ch,JSON.stringify({map:kn,paint:[...ai],noCounter:[...si],furniture:m0(),decor:Ft}))}catch{}}function RT(n){for(const e of Fe)Tl(e);Fe.length=0;for(const e of n){const t=Rh[e.label];if(!t)continue;const i=Ml({...t,x:e.x,z:e.z});e.rot!=null&&(i._rot=e.rot),Fe.push(i),Ls(i)}for(let e=0;e<Bt;e++)for(let t=0;t<Et;t++)if(!(!Gl(t,e)||bn(t,e)||si.has(t+","+e))&&(On(t-1,e)||On(t+1,e)||On(t,e-1)||On(t,e+1))){const i=Ml({kind:"counter",x:t,z:e,label:""});Fe.push(i),Ls(i)}q.loc!=="hands"&&(q.loc=Fe.find(e=>e.type==="crib")||null)}function CT(){try{const n=localStorage.getItem(Ch);if(!n)return;const e=JSON.parse(n);if(Array.isArray(e.map)&&e.map.length===kn.length)for(let t=0;t<kn.length;t++)kn[t]=e.map[t];if(ai.clear(),Array.isArray(e.paint))for(const[t,i]of e.paint)ai.set(t,i);if(Array.isArray(e.noCounter)){si.clear();for(const t of e.noCounter)si.add(t)}Array.isArray(e.furniture)&&RT(e.furniture),Array.isArray(e.decor)&&(Ft.length=0,Ft.push(...e.decor),zo()),Ts()}catch{}}function PT(){var t;const n=m0(),e=JSON.stringify({map:kn,paint:[...ai],noCounter:[...si],furniture:n,decor:Ft},null,0);(t=navigator.clipboard)==null||t.writeText(e),console.log(`=== MAP ===
`+kn.map(i=>"  '"+i+"',").join(`
`)),console.log("floorPaint:",[...ai]),console.log("noCounter:",[...si]),console.log("furniture:",n),console.log("decor:",Ft),console.log("(скопировано в буфер)")}let en;function LT(){en=document.createElement("div"),en.id="editbar",en.style.display="none";const n=[["wall","🧱 Стена"],["wood","🪵 Дерево"],["tile","🔲 Плитка"],["grass","🌿 Трава"],["erase","🧹 Пол"],["place","➕ Поставить"],["decor","🌼 Декор"],["move","✋ Перенести"],["rotate","🔄 Повернуть"],["delete","🗑 Удалить"]];en.innerHTML='<div class="eb-title">✏️ Редактор карты</div>'+n.map(([e,t])=>`<button class="eb-tool" data-t="${e}">${t}</button>`).join("")+`<select class="eb-sel">${ET.map(e=>`<option>${e||"Тумба"}</option>`).join("")}</select><select class="eb-decor">${TT.map(([e,t])=>`<option value="${e}">${t}</option>`).join("")}</select><button class="eb-exp">📋 Экспорт</button><button class="eb-reset">♻ Сброс</button><button class="eb-close">✕ Выйти</button>`,document.body.appendChild(en),en.querySelectorAll(".eb-tool").forEach(e=>{e.onclick=()=>{un=e.dataset.t,ni=null,Vi.material.color.setHex(2806271),en.querySelectorAll(".eb-tool").forEach(t=>t.classList.remove("on")),e.classList.add("on")}}),en.querySelector(".eb-tool").classList.add("on"),en.querySelector(".eb-sel").onchange=e=>{d0=e.target.value,un="place",en.querySelectorAll(".eb-tool").forEach(t=>t.classList.remove("on")),en.querySelector('[data-t="place"]').classList.add("on")},en.querySelector(".eb-decor").onchange=e=>{p0=e.target.value,un="decor",en.querySelectorAll(".eb-tool").forEach(t=>t.classList.remove("on")),en.querySelector('[data-t="decor"]').classList.add("on")},en.querySelector(".eb-exp").onclick=PT,en.querySelector(".eb-close").onclick=()=>IT(),en.querySelector(".eb-reset").onclick=()=>{localStorage.removeItem(Ch),location.reload()}}function IT(){ri.active=!ri.active,en.style.display=ri.active?"flex":"none",Vi.visible=!1,ni=null}function DT(){LT(),CT();const n=Zn.domElement;n.addEventListener("mousemove",e=>{if(!ri.active)return;const t=hp(e);if(!t){Vi.visible=!1;return}Vi.visible=!0,Vi.position.set(t.x+.5,.12,t.z+.5);const i=t.x+","+t.z;tu&&i!==il&&(dp(t.x,t.z),il=i)}),n.addEventListener("mousedown",e=>{if(!ri.active||e.button!==0)return;const t=hp(e);t&&(dp(t.x,t.z),il=t.x+","+t.z,tu=f0.has(un))}),addEventListener("mouseup",()=>{tu=!1,il=""})}const Ph=()=>({x:Math.floor($.x)+An.x,z:Math.floor($.z)+An.z}),NT=()=>{const n=Ph();return bn(n.x,n.z)};function g0(n,e){return e==="baby"?(n.babyState===q.state||n.babyStates&&n.babyStates.includes(q.state))&&n.required.includes("baby")&&Vr(n.inputs,"baby")<1:n.required.includes(e)&&Vr(n.inputs,e)<Vr(n.required,e)}function fl(n){n.crafting||!n.required||n.required.length===0||n.inputs.length!==n.required.length||n.manual&&E.held!==null||(n.crafting={progress:0})}function UT(n){if(n.type==="relief"){if(!_e.active){const e=Zl();if(e.length)return qt(n.x+.5,n.z+.5,"Не до отдыха: "+e[0].label+"!"),!1}return E.resting=!0,!0}if(n.type==="bed")return E.sleepRequest=!0,!0;if(n.type==="work")return E.working=!0,!0;if(n.type==="counter")return E.held===null?n.item===null?!1:(E.held=n.item,n.item==="parcel"&&(E.heldPackage=n.itemContents||[],n.itemContents=null),n.item=null,vt(),mt(),!0):n.item===null&&E.held!=="baby"?(n.item=E.held,E.held==="parcel"&&(n.itemContents=E.heldPackage,E.heldPackage=null),E.held=null,vt(),mt(),!0):!1;if(n.type==="kettle-base")return E.held===null?n.item===null?!1:n.item==="kettle-full"&&!st.boiled&&!st.spent?(qt(n.x+.5,n.z+.5,"Ещё не вскипел!"),!1):(E.held=n.item,n.item=null,n.timer=0,vt(),mt(),!0):n.item===null&&E.held.startsWith("kettle-")?(n.item=E.held,n.timer=0,st.spent=!1,st.boiled=!1,E.held=null,vt(),mt(),!0):!1;if(n.type==="tub")return E.held===null?n.crafting?!1:q.loc===n?(E.held="baby",q.loc="hands",vt(),mt(),!0):n.filling?(n.filling=!1,n._overflowing=!1,!0):(n.filling=!0,!0):E.held==="baby"&&q.state==="bath"?n.crafting?!1:n.filling?(qt(n.x+.5,n.z+.5,"Выключи кран!"),!1):(n.level||0)<.6?(qt(n.x+.5,n.z+.5,"Сначала налей воды!"),!1):(q.loc=n,n.crafting={progress:0},E.held=null,vt(),mt(),!0):!1;if(n.type==="door"){if(n.package&&E.held===null&&n.open)return E.held="parcel",E.heldPackage=[...n.package.tokens],n.package=null,vt(),mt(),!0;if(n.open){const e=n._doorBase||0;if([[-sn,-sn],[sn,-sn],[-sn,sn],[sn,sn]].some(([i,r])=>Math.floor($.x+i)!==n.x||Math.floor($.z+r)!==n.z?!1:($.x+i-(n.x+.5))*Math.sin(e)+($.z+r-(n.z+.5))*Math.cos(e)>.1)){const i=Math.sin(e),r=Math.cos(e),s=($.x-(n.x+.5))*i+($.z-(n.z+.5))*r,o=s<.4?-.22:.82,l=$.x+(o-s)*i,c=$.z+(o-s)*r;if($o(l,c))$.x=l,$.z=c;else return qt(n.x+.5,n.z+.5,"Отойди от двери!",1.4),!1}}return n.open=!n.open,dn(n.open?"opendoor":"closedoor",n.x+.5,n.z+.5),!0}if(n.type==="source")return E.held==="parcel"&&E.heldPackage&&E.heldPackage.includes(n.gives)&&n.stock<n.max?(n.stock++,E.heldPackage.splice(E.heldPackage.indexOf(n.gives),1),E.heldPackage.length===0&&(E.held=null,E.heldPackage=null),vt(),mt(),!0):E.held===null?n.drink?n.stock>0?(n.stock--,vr.drunkUntil=E.survived+ge.wineDuration,vr.reboundUntil=vr.drunkUntil+ge.wineRebound,js("🍷 Выпили вина — стресс не копится, но будет похмелье"),dn("drink"),vt(),!0):(qt(n.x+.5,n.z+.5,"Вина нет — закажи 📱"),!1):n.stock>0?(E.held=n.gives,n.stock--,vt(),mt(),!0):(qt(n.x+.5,n.z+.5,"Кончилось — закажи 📱"),!1):E.held===n.gives&&n.stock<n.max?(n.stock++,E.held=null,vt(),mt(),!0):!1;if(n.type==="trash")return E.held!==null&&E.held!=="baby"?(E.held=null,dn("bigtrash",n.x+.5,n.z+.5),E.sfxDone=!0,mt(),!0):!1;if(n.type==="bin")return E.held==="diaper-dirty"?(n.stored||0)>=n.max?(qt(n.x+.5,n.z+.5,"Ведро полное — вынеси!"),!1):(n.stored=(n.stored||0)+1,E.held=null,vt(),mt(),!0):E.held===null&&(n.stored||0)>=n.max?(E.held="garbage",n.stored=0,vt(),mt(),!0):!1;if(n.type==="crib")return E.held==="bottle-milk"&&q.loc===n&&q.state==="hungry"&&!n.feeding?(n.feeding={progress:0},E.held=null,vt(),mt(),!0):n.feeding?(qt(n.x+.5,n.z+.5,"Идёт кормление — стой рядом!"),!1):E.held===null&&q.loc===n?(E.held="baby",q.loc="hands",vt(),mt(),!0):E.held==="baby"?ve.state==="ringing"?(qt(n.x+.5,n.z+.5,"Сначала ответь на телефон 📞"),!1):(q.loc=n,E.held=null,vt(),mt(),!0):!1;if(n.type==="craft"){if(E.held===null&&n.readyOutputs.length){const e=n.readyOutputs.shift();return e==="baby"?(E.held="baby",q.loc="hands"):E.held=e,vt(),mt(),!0}if(E.held==="baby"&&n.readyOutputs.length)return qt(n.x+.5,n.z+.5,"Сначала убери грязное!"),!1;if(E.held!==null&&n.readyOutputs.length>=4)return qt(n.x+.5,n.z+.5,"Забери готовое!"),!1;if(n.transforms&&E.held&&n.transforms[E.held]&&n.inputs.length===0&&!n.crafting&&n.readyOutputs.length===0){const e=n.transforms[E.held];return n.required=[E.held],n.produces=[e.to],n.duration=e.duration,n.inputs.push(E.held),E.held=null,fl(n),vt(),mt(),!0}return E.held==="kettle-full"&&n.required.includes("water")&&Vr(n.inputs,"water")<Vr(n.required,"water")?Sm()?(n.inputs.push("water"),E.held="kettle-empty",st.temp=0,st.boiled=!1,fl(n),n.crafting||js("Поставьте чайник, чтобы замешать"),vt(),mt(),!0):(qt(n.x+.5,n.z+.5,ra()==="hot"?"Слишком горячо!":"Вода остыла!"),!1):E.held!==null&&g0(n,E.held)?(n.inputs.push(E.held),E.held==="baby"&&(q.loc=n,n._caredState=q.state),E.held=null,fl(n),vt(),mt(),!0):!1}return!1}function OT(n){var t;const e=E.held;switch(n.type){case"relief":return _e.active||Zl().length===0;case"bed":case"work":return!0;case"door":return!0;case"counter":return e===null?n.item!==null:n.item===null&&e!=="baby";case"trash":return e!==null&&e!=="baby";case"kettle-base":return e===null?n.item!==null&&!(n.item==="kettle-full"&&!st.boiled&&!st.spent):n.item===null&&e.startsWith("kettle-");case"source":return e==="parcel"&&((t=E.heldPackage)!=null&&t.includes(n.gives))&&(n.stock??0)<(n.max??0)?!0:e===null?(n.stock??0)>0:e===n.gives&&(n.stock??0)<(n.max??0);case"bin":return e==="diaper-dirty"?(n.stored??0)<(n.max??0):e===null&&(n.stored??0)>=(n.max??0);case"tub":return e===null?!n.crafting:e==="baby"&&q.state==="bath"&&!n.crafting&&!n.filling&&(n.level??0)>=.6;case"crib":return e==="bottle-milk"&&q.loc===n&&q.state==="hungry"&&!n.feeding?!0:n.feeding?!1:e===null?q.loc===n:e==="baby"&&ve.state!=="ringing";case"craft":return e===null?n.readyOutputs.length>0:e==="baby"&&n.readyOutputs.length||n.readyOutputs.length>=4?!1:n.transforms&&n.transforms[e]&&n.inputs.length===0&&!n.crafting&&n.readyOutputs.length===0?!0:e==="kettle-full"&&n.required.includes("water")&&Vr(n.inputs,"water")<Vr(n.required,"water")?Sm():!!g0(n,e);default:return!0}}function FT(){if(!E.running||ri.active||ve.state==="talking")return;if(E.resting){E.resting=!1;return}if(E.working){E.working=!1;return}if(Me.active&&!Me.leaving&&E.held===null&&Math.hypot($.x-Me.x,$.z-Me.z)<wm){E.held="parcel",E.heldPackage=[...Me.tokens],Me.leaving=!0,mt();return}const n=Ph();let e=bn(n.x,n.z);if(!e){const t=bn(Math.floor($.x),Math.floor($.z));t&&t.type==="door"&&(e=t)}if(e){if(!t0(e.x,e.z)){qt(e.x+.5,e.z+.5,"Следуй туториалу ✋");return}UT(e);return}if(!Vl(n.x,n.z)&&!(E.held==="mop"&&on.has(n.x+","+n.z))){if(E.held!==null&&E.held!=="baby"){if(_e.active&&!_e.allowDrop){qt($.x,$.z,"Следуй туториалу ✋",1.5);return}pw(n.x,n.z)||(Wm(E.held,n.x,n.z),E.held=null,E.heldPackage=null,mt())}else if(E.held===null){const t=Vm();if(t){if(_e.blockFloorPickup){qt(t.x,t.z,"Следуй туториалу ✋",.7);return}dw(t)}}}}function kT(n,e){const t=Math.floor(n),i=Math.floor(e),r=bn(t,i);if(r){if(r.type==="door"){if(r.open)return!1;const s=r._doorBase||0;return(n-(r.x+.5))*Math.sin(s)+(e-(r.z+.5))*Math.cos(s)>.1}return!0}return Vl(t,i)}function $o(n,e){for(const[t,i]of[[-sn,-sn],[sn,-sn],[-sn,sn],[sn,sn]])if(kT(n+t,e+i))return!1;return!0}const BT=[{id:"rock",name:"Опытные руки",desc:"укачивание быстрее",icon:"💪"},{id:"calm",name:"Дзен",desc:"стресс копится медленнее",icon:"🧘"},{id:"quick",name:"Сноровка",desc:"готовка и уход быстрее",icon:"⚡"}],dl=[],zT=new ct({color:16777215,transparent:!0,opacity:.4,depthWrite:!1}),HT=new ct({color:12576511,transparent:!0,opacity:.7,depthWrite:!1}),GT=new ct({color:16770688,transparent:!0,opacity:.95,depthWrite:!1}),pp=new Wt(.06,6,5),VT=new zl(.07),WT=new Wt(.035,6,5),XT=new ct({color:9425141,transparent:!0,opacity:.9,depthWrite:!1});function qT(n,e,t,i){Il(WT,XT,n,e,t,i,.55,0,-5)}function Il(n,e,t,i,r,s,o,l=0,c=0){const h=new ne(n,e.clone());h.position.set(t,i,r),Re.add(h),dl.push({m:h,vx:s[0],vy:s[1],vz:s[2],life:o,max:o,grow:l,g:c})}function _0(n,e,t){for(let i=0;i<10;i++){const r=Math.random()*Math.PI*2,s=.5+Math.random()*1.2;Il(VT,GT,n,e,t,[Math.cos(r)*s,1.6+Math.random()*1.2,Math.sin(r)*s],.9,0,-3.2)}}let ar=null;function jT(){const n=Fe.find(r=>r.type==="crib");if(!n)return;ar=new ut;const e=new Ne({color:13214314,roughness:.9}),t=new ne(new et(.7,.03,.03),e);ar.add(t),[16765056,10146047,16754880].forEach((r,s)=>{const o=-.28+s*.28,l=new ne(new et(.012,.16,.012),e);l.position.set(o,-.09,0),ar.add(l);const c=new ne(new zl(.055),new Ne({color:r,roughness:.7}));c.position.set(o,-.2,0),ar.add(c)}),ar.position.set(n.x+.5,1.15,n.z+.5),Re.add(ar)}let ru=0,su=0,ou=0,Ii=0;const YT=new ct({color:10474736,transparent:!0,opacity:.65,depthWrite:!1});function mp(n,e,t){if(n._stream||!n._model)return;const i=new ne(new et(.05,t,.05),YT);i.position.set(e[0],e[1],e[2]),i.visible=!1,n._model.add(i),n._stream=i}const KT=new Ne({color:4886486,emissive:10473727,emissiveIntensity:.15});function ZT(n){if(n._screen||!n._model)return;const e=new ne(new et(.31,.21,.015),KT.clone());e.position.set(0,.96,-.1),n._model.add(e),n._screen=e}function $T(){jT()}function JT(n){var t;if(ra()==="hot"){let i=0,r=0,s=0,o=!1;if(E.held==="kettle-full")i=$.x,r=1.15,s=$.z,o=!0;else{const l=Fe.find(c=>c.item==="kettle-full");if(l)i=l.x+.5,r=(l._surfaceY??.74)+.32,s=l.z+.5,o=!0;else{const c=kt.find(h=>h.tok==="kettle-full");c&&(i=c.x,r=.55,s=c.z,o=!0)}}o&&(ru-=n,ru<=0&&(ru=.16,Il(pp,zT,i+(Math.random()-.5)*.12,r,s+(Math.random()-.5)*.12,[(Math.random()-.5)*.15,.55+Math.random()*.2,(Math.random()-.5)*.15],1.1,1.6)))}const e=Fe.find(i=>i.type==="tub");e&&e.crafting&&(su-=n,su<=0&&(su=.12,Il(pp,HT,e.x+.5+(Math.random()-.5)*.5,.5,e.z+.5+(Math.random()-.5)*.5,[(Math.random()-.5)*.2,.5+Math.random()*.35,(Math.random()-.5)*.2],.7,-.6))),ar&&(ar.rotation.y+=n*(to(q.state)?.5:.15)),Ii+=n;for(const i of Fe){if(i.type==="craft"&&i.transforms&&(mp(i,[0,.78,-.04],.3),i._stream&&(i._stream.visible=!!i.crafting,i.crafting&&(i._stream.scale.x=.8+Math.sin(Ii*30)*.25)),i.crafting&&(ou-=n,ou<=0))){ou=.09;const r=Math.random()*Math.PI*2;qT(i.x+.5+(Math.random()-.5)*.1,(i._surfaceY??.72)+.3,i.z+.5+(Math.random()-.5)*.1,[Math.cos(r)*(.5+Math.random()*.5),1.1+Math.random()*.5,Math.sin(r)*(.5+Math.random()*.5)])}if(i.type==="tub"&&(mp(i,[0,.42,-.16],.36),i._stream&&(i._stream.visible=!!i.filling,i.filling&&(i._stream.scale.x=.8+Math.sin(Ii*26)*.25))),i.type==="craft"&&i.enclosed&&i._model){i.crafting?(i._model.position.x=i.x+.5+Math.sin(Ii*42)*.012,i._model.position.z=i.z+.5+Math.cos(Ii*37)*.01,i._model.rotation.z=Math.sin(Ii*42)*.008):(i._model.position.x=i.x+.5,i._model.position.z=i.z+.5,i._model.rotation.z=0);const r=(t=i._model.userData)==null?void 0:t.hatch;if(r){const o=!i.crafting?-1.9:0;r.rotation.y+=(o-r.rotation.y)*Math.min(1,n*6)}}i.type==="kettle-base"&&i._items&&(i.item==="kettle-full"&&!st.spent&&!st.boiled&&st.temp>.55?(i._items.position.x=Math.sin(Ii*55)*.008,i._items.position.z=Math.cos(Ii*47)*.008):(i._items.position.x=0,i._items.position.z=0)),i.type==="work"&&(ZT(i),i._screen&&(i._screen.material.emissiveIntensity=E.working?.9+Math.sin(Ii*7)*.25:.15))}for(let i=dl.length-1;i>=0;i--){const r=dl[i];if(r.life-=n,r.life<=0){Re.remove(r.m),r.m.material.dispose(),dl.splice(i,1);continue}r.vy+=r.g*n,r.m.position.x+=r.vx*n,r.m.position.y+=r.vy*n,r.m.position.z+=r.vz*n;const s=r.life/r.max;r.m.material.opacity=s*.9;const o=1+r.grow*(1-s);r.m.scale.setScalar(Math.max(.05,o)),r.m.rotation.y+=n*3}}function Fu(n,e){for(const[t,i]of[[0,1],[0,-1],[-1,0],[1,0]])if(On(n.x+t,n.z+i)){Wm(e,n.x+t,n.z+i);return}}const QT=["pour","wash","mixmilk","washer","dryer","change"];function eE(n){const e=n.produces||[];return e.includes("kettle-full")?"pour":e.includes("bottle-empty")?"wash":e.includes("bottle-milk")?"mixmilk":e.includes("pajama-wet")?"washer":e.includes("pajama-clean")?"dryer":e.includes("baby")?"change":null}function tE(){if(!_e.active){if(Wl()){q.next=null;return}if(to(q.state)&&q.next&&E.survived>=q.next.at){const n=q.next.type||ym();q.state=n,n==="diaper"&&q.diaperCount++,n==="sleepy"&&(q.rock=0),q.next=null,vt()}}}let rl=0,Di=null;function nE(n){if(E.working?(Di||(Di=Fe.find(e=>e.type==="work")))&&qi("workpc",Di.x+.5,Di.z+.5,0):Zt("workpc"),!!E.working&&(oi.money+=ge.workRate*n,_r.earned+=ge.workRate*n,rl+=ge.workRate*n,rl>=1)){const e=Math.floor(rl);rl-=e,Di||(Di=Fe.find(t=>t.type==="work")),Di&&uw(Di.x+.5,Di.z+.5,"+"+e+"₽")}}function iE(n){if(!(_e.active||Pn.open)&&(E.dayTime=Math.min(E.dayTime+n,ge.dayLength),E.sleepRequest)){E.sleepRequest=!1;const e=Fe.find(i=>i.type==="crib"),t=q.state==="asleep"&&q.loc===e;Wl()?t?iT():js("Сначала уложи малыша спать в кроватку"):js("Ещё рано спать — дождись вечера 🌙")}}function rE(){let n=$.x,e=$.z;const t=q.loc;if(E.held!=="baby"&&t&&typeof t=="object"&&(n=t.x+.5,e=t.z+.5),to(q.state)||lh()){Zt("cry");return}qi("cry",n,e)}function sE(n){q.state==="sleepy"&&E.held==="baby"&&ve.state!=="ringing"?qi("lullaby",$.x,$.z,0):Zt("lullaby"),q.state==="sleepy"&&ve.state!=="ringing"&&E.held==="baby"&&E.moving&&(q.rock=(q.rock||0)+n,q.rock>=Tm()&&(q.rock=0,q.state="asleep",bm()))}function oE(n,e){const t=Fe.find(r=>r.type==="crib");if(!t)return;if(t.feeding&&e===t?qi("feed",t.x+.5,t.z+.5,Math.min(1,t.feeding.progress),!1):Zt("feed"),!t.feeding){t._barBg&&(t._barBg.visible=t._barFill.visible=!1);return}e===t&&(t.feeding.progress+=n/ge.feedTime,E.busy=!0),t._barBg.visible=t._barFill.visible=!0;const i=Math.min(1,t.feeding.progress);t._barFill.scale.x=i,t._barFill.position.x=t.x+.5-.4*(1-i),t._barFill.material.color.setHex(e===t?5025616:16761095),t.feeding.progress>=1&&(t.feeding=null,t._barBg.visible=t._barFill.visible=!1,dn("craft",t.x+.5,t.z+.5),E.held===null?(E.held="bottle-dirty",mt()):Fu(t,"bottle-dirty"),Tu(),vt())}function aE(){const n=Math.random();n<.4?(ve.label="Бабушка",ve.kind="grandma"):n<.75?(ve.label="Неизвестный номер",ve.kind=Math.random()<.5?"grandma":"stranger"):(ve.label="Спам",ve.kind="spam"),ve.state="ringing",Sr("ring")}function lE(n){if(!(_e.active&&!_e.allowCalls)){if(ve.state==="idle"){if(!_e.active&&(no()<.2||Wl()))return;E.survived>=ve.nextAt&&aE()}else if(ve.state==="ringing"){if((!_e.active||_e.allowWake)&&q.state==="asleep"){let e=$.x,t=$.z;const i=q.loc;E.held!=="baby"&&i&&typeof i=="object"&&(e=i.x+.5,t=i.z+.5),(_e.allowWake||Math.hypot($.x-e,$.z-t)<ge.wakeRadius)&&(q.state="sleepy",q.rock=0,q.next=null,vt())}}else if(ve.state==="talking"&&(ve.timer-=n,ve.timer<=0))if(ve.state="idle",ve.nextAt=E.survived+Oi(ge.callMin,ge.callMax)*Mm(),ve.kind==="grandma"){const e=BT.filter(t=>!Ws.has(t.id));if(e.length&&(_e.forceSkill||Math.random()<ge.skillChance)){const t=e[Math.floor(Math.random()*e.length)];Ws.add(t.id),Qw(t.name,t.desc,t.icon),dn("skill")}else E.stress=Math.min(100,E.stress+ge.callStress),js("Бабушка вынесла мозг советами 🙄 (+стресс)"),dn("error")}else E.stress=Math.min(100,E.stress+ge.callStress),js(ve.kind==="spam"?"Спам — только нервы потратила 😤":"Ошиблись номером… зря послушала 😒"),dn("error")}}function cE(n,e){E.busy=!1;const t=new Set;for(const i of Fe)if(i.type==="craft")if(i.crafting||fl(i),i.crafting){const r=i.manual?e===i:!0,s=i.duration*(Ws.has("quick")?.7:1);r&&(i.crafting.progress+=n/s),i.manual&&r&&(E.busy=!0);const o=r?eE(i):null;o&&(qi(o,i.x+.5,i.z+.5,Math.min(1,i.crafting.progress),!1),t.add(o)),i._barBg.visible=i._barFill.visible=!0;const l=Math.min(1,i.crafting.progress);if(i._barFill.scale.x=l,i._barFill.position.x=i.x+.5-.4*(1-l),i._barFill.material.color.setHex(i.manual&&!r?16761095:5025616),i.crafting.progress>=1){if(i.crafting=null,i._barBg.visible=i._barFill.visible=!1,dn("craft",i.x+.5,i.z+.5),i.produces.includes("baby")&&E.held===null){E.held="baby",q.loc="hands";for(const c of i.produces)c!=="baby"&&i.readyOutputs.push(c);mt()}else if(i.manual&&i.produces.length===1&&E.held===null)E.held=i.produces[0],mt();else for(const c of i.produces)i.readyOutputs.push(c);i.produces.includes("kettle-full")&&(st.temp=0,st.boiled=!1,st.spent=!1),i.babyState?Tu(i.babyState):i.babyStates&&(Tu(i._caredState),i._caredState==="diaper"&&i.readyOutputs.push("diaper-dirty","pajama-dirty"),i._caredState=null),i.inputs=[],i.transforms&&(i.required=[],i.produces=[]),vt()}}else i._barBg.visible=i._barFill.visible=!1;for(const i of QT)t.has(i)||Zt(i)}function uE(n){const e=Fe.find(o=>o.type==="door");if(!e)return;const t=e.x+.5,i=e.z+1.4;if(Me.active){const o=Me.leaving?hr.x:t,l=Me.leaving?hr.z:i,c=o-Me.x,h=l-Me.z,d=Math.hypot(c,h),a=Me.hold&&!Me.leaving&&d<=3.2;if(d>.08&&!a){const u=Math.min(ge.courierSpeed*n,d);Me.x+=c/d*u,Me.z+=h/d*u}else a||(Me.leaving?Me.active=!1:(e.package={tokens:Me.tokens,label:Me.label},dn("doorbell",t,i),setTimeout(()=>dn("knock",t,i),1100),(!_e.active||_e.allowWake)&&q.state==="asleep"&&(q.state="sleepy",q.rock=0,q.next=null),mh(e),Me.leaving=!0));return}if(e.package)return;let r=-1,s=1/0;for(let o=0;o<Tn.length;o++)Tn[o].readyAt<=E.survived&&Tn[o].readyAt<s&&(s=Tn[o].readyAt,r=o);r>=0&&(Me.active=!0,Me.leaving=!1,Me.x=hr.x,Me.z=hr.z,Me.tokens=[...Tn[r].tokens],Me.label=Tn[r].label,Tn.splice(r,1))}function au(n){const e=[],t=(i,r)=>{On(i,r)&&!on.has(i+","+r)&&!bn(i,r)&&e.push(i+","+r)};t(n.x-1,n.z),t(n.x+1,n.z),t(n.x,n.z-1),t(n.x,n.z+1);for(const i of on){const[r,s]=i.split(",").map(Number);t(r-1,s),t(r+1,s),t(r,s-1),t(r,s+1)}e.length&&on.add(e[0])}function hE(n,e){let t=null,i=null;for(const r of Fe)if(r.type==="tub")if(r.filling&&(t=r),r.crafting&&e===r&&(i=r),r.filling&&(r.level=Math.min(1,(r.level||0)+n/ge.tubFillTime),r.level>=1&&(r._overflowing||(r._overflowing=!0,r._floodT=0,_e.active&&qt(r.x+.5,r.z+.5,"ВЫКЛЮЧАЙ КРАН (E)!",1.3)),r._floodT=(r._floodT||0)+n,r._floodT>=ge.floodSpread&&(r._floodT=0,_e.active&&qt(r.x+.5,r.z+.5,"ВЫКЛЮЧАЙ КРАН (E)!",1.3),on.size<ge.floodMax&&au(r)))),r.crafting){r._undressed||(Fu(r,"pajama-dirty"),Fu(r,"diaper-dirty"),r._undressed=!0),e===r&&(r.crafting.progress+=n/ge.bathTime,E.busy=!0),r._barBg.visible=r._barFill.visible=!0;const s=Math.min(1,r.crafting.progress);r._barFill.scale.x=s,r._barFill.position.x=r.x+.5-.4*(1-s),r._barFill.material.color.setHex(e===r?5025616:16761095),r.crafting.progress>=1&&(r.crafting=null,r._barBg.visible=r._barFill.visible=!1,r.level=0,r._undressed=!1,au(r),au(r),q.state="undressed",q.pendingBath=!1,q.diaperCount=0,q.next=null,E.held===null&&(E.held="baby",q.loc="hands",mt()),vt())}else if(r.filling){r._barBg.visible=!0;const s=Math.min(1,r.level||0);r._barFill.scale.x=s,r._barFill.position.x=r.x+.5-.4*(1-s),s>=1?(r._barFill.material.color.setHex(16726843),r._barFill.visible=Math.sin(E.survived*12)>0):(r._barFill.material.color.setHex(5227511),r._barFill.visible=!0)}else r._barBg.visible=r._barFill.visible=!1;t?qi("bath",t.x+.5,t.z+.5,0):Zt("bath"),i&&i.crafting?qi("bathbaby",i.x+.5,i.z+.5,Math.min(1,i.crafting.progress),!1):Zt("bathbaby")}function fE(n,e){const t=e.x+","+e.z;if(E.held==="mop"&&on.has(t)&&!bn(e.x,e.z)){const r=(Ms.get(t)||0)+n/ge.mopTime;E.busy=!0,qi("washfloor",e.x+.5,e.z+.5,Math.min(1,r),!1),r>=1?(on.delete(t),Ms.delete(t),Zt("washfloor"),on.size===0&&_0(e.x+.5,.35,e.z+.5)):Ms.set(t,r)}else Zt("washfloor");for(const r of Ms.keys())on.has(r)||Ms.delete(r)}function dE(n){const e=Fe.some(i=>i.type==="kettle-base"&&i.item==="kettle-full");if(!(E.held==="kettle-full"||Fe.some(i=>i.item==="kettle-full"||i.readyOutputs&&i.readyOutputs.includes("kettle-full"))||kt.some(i=>i.tok==="kettle-full"))){st.temp=0,st.boiled=!1,st.spent=!1,Zt("boil");return}st.boiled?(st.temp-=n/ge.kettleCool,st.temp<=0&&(st.temp=0,st.boiled=!1,st.spent=!0)):e&&!st.spent&&(st.temp+=n/ge.kettleBoil,st.temp>=1&&(st.temp=1,st.boiled=!0)),e&&!st.boiled&&!st.spent?Sr("boil"):Zt("boil")}function pE(){let n=0;for(const e of kt)En.includes(e.tok)&&n++;for(const e of Fe){if(e.item&&En.includes(e.item)&&n++,e.readyOutputs)for(const t of e.readyOutputs)En.includes(t)&&n++;if(!e.enclosed&&e.inputs)for(const t of e.inputs)En.includes(t)&&n++;e.type==="bin"&&e.stored>=e.max&&(n+=e.stored)}return E.held&&En.includes(E.held)&&n++,(q.state==="diaper"||q.state==="bath")&&n++,n}let lu=!1;function mE(n){const e=pE();if(e===0){lu&&_0($.x,.8,$.z),lu=!1,E.smell=0;return}lu=!0;const t=e>E.smell?ge.smellRise:ge.smellFall;E.smell+=(e-E.smell)*Math.min(1,t*n)}function gE(){addEventListener("keydown",n=>{if(Xs.open){(n.code==="KeyE"||n.code==="Space"||n.code==="Enter")&&eT(),n.preventDefault();return}if(Pn.open){(n.code===Pn.contKey||n.code==="Enter")&&Aw(),n.preventDefault();return}if(_e.brief){(n.code==="KeyE"||n.code==="Space"||n.code==="Enter")&&Zw(),n.preventDefault();return}if(n.code==="Space"&&n.preventDefault(),Cw()&&ve.state==="ringing"&&!n.repeat){if(n.code==="KeyE"||n.code==="Enter"){Zm(),n.preventDefault();return}if(n.code==="KeyQ"){$m(),n.preventDefault();return}}if(je.open){if(n.code==="KeyQ"||n.code==="Escape"){ve.state==="ringing"?Pw():Ko(),n.preventDefault();return}n.repeat||Rw(n.code),n.preventDefault();return}if(n.code==="KeyQ"&&!n.repeat){if(_e.active)return;ko();return}if(n.code==="Escape"){Ko();return}if(n.code==="KeyM"&&!n.repeat&&Sw(),(n.code==="KeyE"||n.code==="Space")&&!n.repeat){const e=E.held;FT(),E.sfxDone?E.sfxDone=!1:E.held!==e&&(E.held?dn(E.held.startsWith("bottle")?"bottlepickup":"pickup"):dn(e==="baby"?"putbabydown":e!=null&&e.startsWith("bottle")?"bottledown":"putdown"))}pi[n.code]=!0}),addEventListener("keyup",n=>{pi[n.code]=!1})}const dr=new ut,v0=new Ne({color:14260058,roughness:.95}),x0=new Ne({color:12090178,roughness:.95}),Dt=new ut;dr.add(Dt);const Lh=new ne(new Kr(.11,.22,4,8),v0);Lh.rotation.x=Math.PI/2;Lh.position.y=.14;Dt.add(Lh);const y0=new ne(new Wt(.1,8,7),v0);y0.position.set(0,.22,.18);Dt.add(y0);for(const n of[-.05,.05]){const e=new ne(new ea(.035,.07,4),x0);e.position.set(n,.32,.16),Dt.add(e)}const Os=new ne(new Kn(.02,.03,.24,5),x0);Os.position.set(0,.22,-.2);Os.rotation.x=-.7;Dt.add(Os);dr.traverse(n=>{n.isMesh&&(n.castShadow=!0)});const Gt={...Wo.catStart};let ys=Math.random()*Math.PI*2,Sn="walk",Ur=3,sl=5,ir=0;function _E(){dr.position.set(Gt.x,0,Gt.z),Re.add(dr)}function vE(n){if(ir+=n,Ur-=n,sl-=n,Sn!=="sleep"&&Sn!=="rub"&&sl<=0&&Math.hypot($.x-Gt.x,$.z-Gt.z)<.9&&(Sn="rub",Ur=Oi(1.6,2.4)),Ur<=0){Sn==="rub"&&(sl=9);const e=Math.random();e<.55?(Sn="walk",Ur=Oi(4,9),ys=Math.random()*Math.PI*2):e<.85?(Sn="sit",Ur=Oi(2.5,5)):(Sn="sleep",Ur=Oi(10,22))}if(Sn==="walk"){const t=Gt.x+Math.sin(ys)*.9*n,i=Gt.z+Math.cos(ys)*.9*n;$o(t,i)?(Gt.x=t,Gt.z=i):ys+=Oi(1.6,3.2);let r=ys-dr.rotation.y;r=Math.atan2(Math.sin(r),Math.cos(r)),dr.rotation.y+=r*Math.min(1,n*8),Dt.position.y=Math.abs(Math.sin(ir*8))*.03,Dt.rotation.z=Math.sin(ir*8)*.05,Dt.scale.set(1,1,1),Os.rotation.z=Math.sin(ir*3)*.25}else if(Sn==="rub"){const e=Math.hypot($.x-Gt.x,$.z-Gt.z),t=Math.atan2($.x-Gt.x,$.z-Gt.z);if(e>1.6?(Sn="walk",Ur=Oi(4,9),sl=7,ys=Math.random()*Math.PI*2):qi("cat",Gt.x,Gt.z,0),e>.42){const i=Gt.x+Math.sin(t)*.8*n,r=Gt.z+Math.cos(t)*.8*n;$o(i,r)&&(Gt.x=i,Gt.z=r)}dr.rotation.y=t+Math.PI/2,Dt.position.y=0,Dt.rotation.x=0,Dt.rotation.z=Math.sin(ir*7)*.22,Dt.scale.set(1,1,1),Os.rotation.z=Math.sin(ir*6)*.5}else if(Sn==="sit")Dt.position.y=0,Dt.rotation.z=0,Dt.rotation.x=-.5,Dt.scale.set(1,1,.85),Os.rotation.z=Math.sin(ir*2)*.4;else{Dt.rotation.x=0,Dt.rotation.z=0,Dt.position.y=-.04;const e=1+Math.sin(ir*2)*.03;Dt.scale.set(1.1,.62*e,1.05)}Sn!=="sit"&&(Dt.rotation.x=Sn==="sleep"?0:Dt.rotation.x),Sn!=="rub"&&Zt("cat"),dr.position.set(Gt.x,0,Gt.z)}gE();gw();_w();DT();ST();$T();_E();vt();mt();E.running=!1;{const n=document.getElementById("playBtn"),e=document.getElementById("title"),t=()=>{n.disabled=!1,n.textContent="Играть"};bw(r=>{r>=1?t():n.textContent="Загрузка… "+Math.round(r*100)+"%"}),setTimeout(t,6e3);const i=()=>{n.disabled||E.running||e.classList.contains("hidden")||(e.classList.add("hidden"),E.running=!0,tT(1))};n.onclick=i,addEventListener("keydown",r=>{(r.code==="Enter"||r.code==="NumpadEnter"||r.code==="Space")&&!E.running&&i()})}const xE=new _m;let ol=0;const gp=1.35;function M0(){requestAnimationFrame(M0);const n=Math.min(xE.getDelta(),.05);wT(n),p1(),JT(n),vE(n),N1();const e=no();vw(e<.15?"amb-morning":e<.55?"amb-day":e<ge.dayNightFrac?"amb-evening":"amb-night");const t=Fe.some(p=>p.type==="door"&&p.open),i=$.z>11.2?.45+.55*Math.min(1,($.z-11.2)/3):t?.28:0;if(yw(i,n),!E.running){Mr.render();return}E.survived+=n;const r=$.x,s=$.z;let o=0,l=0,c=0,h=0;if(!je.open&&!E.resting&&!E.working&&!Pn.open&&!_e.brief&&!Xs.open&&((pi.KeyA||pi.ArrowLeft)&&(o-=1),(pi.KeyD||pi.ArrowRight)&&(o+=1),(pi.KeyW||pi.ArrowUp)&&(l-=1),(pi.KeyS||pi.ArrowDown)&&(l+=1)),o||l){const p=Math.hypot(o,l),v=ge.moveSpeed*(E.survived<vr.drunkUntil?ge.drunkSlow:1);c=o/p*v,h=l/p*v;const x=c*n,M=h*n;(ri.active||$o($.x+x,$.z))&&($.x+=x),(ri.active||$o($.x,$.z+M))&&($.z+=M),Math.abs(o)>Math.abs(l)?(An.x=Math.sign(o),An.z=0):(An.x=0,An.z=Math.sign(l)),E.faceAngle=Math.atan2(x,M)}if(E.moving=o!==0||l!==0,ri.active||(ol+=Math.hypot($.x-r,$.z-s),ol>=gp&&(ww(),ol=ol%gp)),!E.resting){Un.position.set($.x,0,$.z);let p=E.faceAngle-Un.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),Un.rotation.y+=p*Math.min(1,n*12)}F1(n),mw(n,c,h),H1(),G1(),W1(),Z1(),$1(),J1(),sw();const d=Qd();K1(!_e.active||!!(d!=null&&d.startsWith("order"))||!!(d!=null&&d.startsWith("reorder"))),hw(n),X1(),q1(),j1(),z1(n),ow(),cw();let a=NT();const u=Ph();if(!a){const p=bn(Math.floor($.x),Math.floor($.z));p&&p.type==="door"&&(a=p)}vh.visible=!1;let f=null,g=!1;if(!(ri.active||je.open||Pn.open||_e.brief)&&!E.busy){if(Me.active&&!Me.leaving&&E.held===null&&Math.hypot($.x-Me.x,$.z-Me.z)<wm)f={x:Me.x,y:1.25,z:Me.z};else if(a&&OT(a)&&(!_e.active||t0(a.x,a.z))){let p=a.x+.5,v=a.z+.5;if(a.type==="door"){const x=a._doorBase||0;p+=Math.sin(x)*.4,v+=Math.cos(x)*.4}f={x:p,y:oh+.55,z:v}}else if(!(E.held==="mop"&&on.has(u.x+","+u.z)))if(E.held===null){const p=Vm();p&&(f={x:p.x,y:.5,z:p.z})}else E.held!=="baby"&&(g=!0)}aw(f);const m=g&&(!_e.active||_e.allowDrop);if(lw(m,m&&Qd()==="order-drop"),!ri.active&&!Xs.open){if($w(n),tE(),rE(),cE(n,a),oE(n,a),dE(n),hE(n,a),fE(n,u),uE(n),sE(n),lE(n),iE(n),nE(n),mE(n),E.resting&&!_e.active){const p=Zl();p.length&&(E.resting=!1,qt($.x,$.z,p[0].label+" — какой тут отдых!",1.6))}Jw(n)&&nT(),rT()}Mr.render()}M0();addEventListener("resize",()=>{Nt.aspect=innerWidth/innerHeight,Nt.updateProjectionMatrix(),Zn.setSize(innerWidth,innerHeight),Mr.setSize(innerWidth,innerHeight)});
