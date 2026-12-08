(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zo="170",Ti={ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Oc=0,_a=1,Bc=2,Ol=1,Bl=2,xn=3,Bn=0,Fe=1,Xe=2,Nn=0,wi=1,Wr=2,xa=3,Ma=4,zc=5,Zn=100,kc=101,Hc=102,Gc=103,Vc=104,Wc=200,Xc=201,$c=202,Yc=203,Xr=204,$r=205,qc=206,jc=207,Zc=208,Kc=209,Jc=210,Qc=211,th=212,eh=213,nh=214,Yr=0,qr=1,jr=2,Pi=3,Zr=4,Kr=5,Jr=6,Qr=7,ko=0,ih=1,sh=2,Fn=0,rh=1,oh=2,ah=3,zl=4,lh=5,ch=6,hh=7,kl=300,Ii=301,Li=302,to=303,eo=304,nr=306,ns=1e3,Jn=1001,no=1002,ye=1003,uh=1004,ds=1005,en=1006,cr=1007,Un=1008,En=1009,Hl=1010,Gl=1011,is=1012,Ho=1013,Qn=1014,cn=1015,os=1016,Go=1017,Vo=1018,Di=1020,Vl=35902,Wl=1021,Xl=1022,Ne=1023,$l=1024,Yl=1025,Ai=1026,Ui=1027,Wo=1028,Xo=1029,ql=1030,$o=1031,Yo=1033,Ws=33776,Xs=33777,$s=33778,Ys=33779,io=35840,so=35841,ro=35842,oo=35843,ao=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,Mo=37816,vo=37817,So=37818,yo=37819,Eo=37820,bo=37821,qs=36492,To=36494,wo=36495,jl=36283,Ao=36284,Co=36285,Ro=36286,dh=3200,fh=3201,qo=0,ph=1,Dn="",we="srgb",Oi="srgb-linear",ir="linear",se="srgb",ai=7680,va=519,mh=512,gh=513,_h=514,Zl=515,xh=516,Mh=517,vh=518,Sh=519,Sa=35044,ya="300 es",Mn=2e3,Zs=2001;class ii{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ts=Math.PI/180,Po=180/Math.PI;function as(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function yh(i,t){return(i%t+t)%t}function hr(i,t,e){return(1-e)*i+e*t}function Vi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Eh={DEG2RAD:ts};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,o,a,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],m=n[2],f=n[5],g=n[8],_=s[0],p=s[3],h=s[6],M=s[1],y=s[4],x=s[7],T=s[2],b=s[5],v=s[8];return r[0]=o*_+a*M+l*T,r[3]=o*p+a*y+l*b,r[6]=o*h+a*x+l*v,r[1]=c*_+d*M+u*T,r[4]=c*p+d*y+u*b,r[7]=c*h+d*x+u*v,r[2]=m*_+f*M+g*T,r[5]=m*p+f*y+g*b,r[8]=m*h+f*x+g*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=d*o-a*c,m=a*l-d*r,f=c*r-o*l,g=e*u+n*m+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*c-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=m*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ur.makeScale(t,e)),this}rotate(t){return this.premultiply(ur.makeRotation(-t)),this}translate(t,e){return this.premultiply(ur.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ur=new Wt;function Kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bh(){const i=Ks("canvas");return i.style.display="block",i}const Ea={};function Ji(i){i in Ea||(Ea[i]=!0,console.warn(i))}function Th(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ah(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const ba=[.64,.33,.3,.6,.15,.06],Ta=[.2126,.7152,.0722],wa=[.3127,.329],Aa=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ca=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Oi]:{primaries:ba,whitePoint:wa,transfer:ir,toXYZ:Aa,fromXYZ:Ca,luminanceCoefficients:Ta,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:ba,whitePoint:wa,transfer:se,toXYZ:Aa,fromXYZ:Ca,luminanceCoefficients:Ta,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});let li;class Ch{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=Ks("canvas")),li.width=t.width,li.height=t.height;const n=li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ks("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yn(e[n]/255)*255):e[n]=yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rh=0;class Jl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dr(s[o].image)):r.push(dr(s[o]))}else r=dr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function dr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ch.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ph=0;class Ce extends ii{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=Jn,s=Jn,r=en,o=Un,a=Ne,l=En,c=Ce.DEFAULT_ANISOTROPY,d=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=as(),this.name="",this.source=new Jl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case no:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case no:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=kl;Ce.DEFAULT_ANISOTROPY=1;class pe{constructor(t=0,e=0,n=0,s=1){pe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],m=l[1],f=l[5],g=l[9],_=l[2],p=l[6],h=l[10];if(Math.abs(d-m)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+m)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(h+1)/2,b=(d+m)/4,v=(u+_)/4,w=(g+p)/4;return y>x&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=v/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(m-d)*(m-d));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(u-_)/M,this.z=(m-d)/M,this.w=Math.acos((c+f+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ih extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ce(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends Ih{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ql extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lh extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ei{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const m=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==m||c!==f||d!==g){let p=1-a;const h=l*m+c*f+d*g+u*_,M=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const T=Math.sqrt(y),b=Math.atan2(T,h*M);p=Math.sin(p*b)/T,a=Math.sin(a*b)/T}const x=a*M;if(l=l*p+m*x,c=c*p+f*x,d=d*p+g*x,u=u*p+_*x,p===1-a){const T=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=T,c*=T,d*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],m=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*u+l*f-c*m,t[e+1]=l*g+d*m+c*u-a*f,t[e+2]=c*g+d*f+a*m-l*u,t[e+3]=d*g-a*u-l*m-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),m=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=m*d*u+c*f*g,this._y=c*f*u-m*d*g,this._z=c*d*g+m*f*u,this._w=c*d*u-m*f*g;break;case"YXZ":this._x=m*d*u+c*f*g,this._y=c*f*u-m*d*g,this._z=c*d*g-m*f*u,this._w=c*d*u+m*f*g;break;case"ZXY":this._x=m*d*u-c*f*g,this._y=c*f*u+m*d*g,this._z=c*d*g+m*f*u,this._w=c*d*u-m*f*g;break;case"ZYX":this._x=m*d*u-c*f*g,this._y=c*f*u+m*d*g,this._z=c*d*g-m*f*u,this._w=c*d*u+m*f*g;break;case"YZX":this._x=m*d*u+c*f*g,this._y=c*f*u+m*d*g,this._z=c*d*g-m*f*u,this._w=c*d*u-m*f*g;break;case"XZY":this._x=m*d*u-c*f*g,this._y=c*f*u-m*d*g,this._z=c*d*g+m*f*u,this._w=c*d*u+m*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10],m=n+a+u;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-e)*d)/c,m=Math.sin(e*d)/c;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ra.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ra.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fr.copy(this).projectOnVector(t),this.sub(fr)}reflect(t){return this.sub(fr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fr=new z,Ra=new ei;class si{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ke):Ke.fromBufferAttribute(r,o),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fs.copy(n.boundingBox)),fs.applyMatrix4(t.matrixWorld),this.union(fs)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wi),ps.subVectors(this.max,Wi),ci.subVectors(t.a,Wi),hi.subVectors(t.b,Wi),ui.subVectors(t.c,Wi),wn.subVectors(hi,ci),An.subVectors(ui,hi),Gn.subVectors(ci,ui);let e=[0,-wn.z,wn.y,0,-An.z,An.y,0,-Gn.z,Gn.y,wn.z,0,-wn.x,An.z,0,-An.x,Gn.z,0,-Gn.x,-wn.y,wn.x,0,-An.y,An.x,0,-Gn.y,Gn.x,0];return!pr(e,ci,hi,ui,ps)||(e=[1,0,0,0,1,0,0,0,1],!pr(e,ci,hi,ui,ps))?!1:(ms.crossVectors(wn,An),e=[ms.x,ms.y,ms.z],pr(e,ci,hi,ui,ps))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const fn=[new z,new z,new z,new z,new z,new z,new z,new z],Ke=new z,fs=new si,ci=new z,hi=new z,ui=new z,wn=new z,An=new z,Gn=new z,Wi=new z,ps=new z,ms=new z,Vn=new z;function pr(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vn.fromArray(i,r);const a=s.x*Math.abs(Vn.x)+s.y*Math.abs(Vn.y)+s.z*Math.abs(Vn.z),l=t.dot(Vn),c=e.dot(Vn),d=n.dot(Vn);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Dh=new si,Xi=new z,mr=new z;class ri{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xi.subVectors(t,this.center);const e=Xi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xi.copy(t.center).add(mr)),this.expandByPoint(Xi.copy(t.center).sub(mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pn=new z,gr=new z,gs=new z,Cn=new z,_r=new z,_s=new z,xr=new z;class ls{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gr.copy(t).add(e).multiplyScalar(.5),gs.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(gr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(gs),a=Cn.dot(this.direction),l=-Cn.dot(gs),c=Cn.lengthSq(),d=Math.abs(1-o*o);let u,m,f,g;if(d>0)if(u=o*l-a,m=o*a-l,g=r*d,u>=0)if(m>=-g)if(m<=g){const _=1/d;u*=_,m*=_,f=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;else m<=-g?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c):m<=g?(u=0,m=Math.min(Math.max(-r,-l),r),f=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),f=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gr).addScaledVector(gs,m),f}intersectSphere(t,e){pn.subVectors(t.center,this.origin);const n=pn.dot(this.direction),s=pn.dot(pn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),d>=0?(r=(t.min.y-m.y)*d,o=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,o=(t.min.y-m.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,n,s,r){_r.subVectors(e,t),_s.subVectors(n,t),xr.crossVectors(_r,_s);let o=this.direction.dot(xr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);const l=a*this.direction.dot(_s.crossVectors(Cn,_s));if(l<0)return null;const c=a*this.direction.dot(_r.cross(Cn));if(c<0||l+c>o)return null;const d=-a*Cn.dot(xr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,o,a,l,c,d,u,m,f,g,_,p){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,u,m,f,g,_,p)}set(t,e,n,s,r,o,a,l,c,d,u,m,f,g,_,p){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=m,h[3]=f,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/di.setFromMatrixColumn(t,0).length(),r=1/di.setFromMatrixColumn(t,1).length(),o=1/di.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const m=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const m=l*d,f=l*u,g=c*d,_=c*u;e[0]=m+_*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=_+m*a,e[10]=o*l}else if(t.order==="ZXY"){const m=l*d,f=l*u,g=c*d,_=c*u;e[0]=m-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=_-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const m=o*d,f=o*u,g=a*d,_=a*u;e[0]=l*d,e[4]=g*c-f,e[8]=m*c+_,e[1]=l*u,e[5]=_*c+m,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const m=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-m*u,e[8]=g*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=f*u+g,e[10]=m-_*u}else if(t.order==="XZY"){const m=o*l,f=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=m*u+_,e[5]=o*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=_*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uh,t,Nh)}lookAt(t,e,n){const s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Rn.crossVectors(n,ze),Rn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Rn.crossVectors(n,ze)),Rn.normalize(),xs.crossVectors(ze,Rn),s[0]=Rn.x,s[4]=xs.x,s[8]=ze.x,s[1]=Rn.y,s[5]=xs.y,s[9]=ze.y,s[2]=Rn.z,s[6]=xs.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],m=n[9],f=n[13],g=n[2],_=n[6],p=n[10],h=n[14],M=n[3],y=n[7],x=n[11],T=n[15],b=s[0],v=s[4],w=s[8],E=s[12],S=s[1],C=s[5],P=s[9],D=s[13],I=s[2],N=s[6],W=s[10],V=s[14],B=s[3],U=s[7],O=s[11],j=s[15];return r[0]=o*b+a*S+l*I+c*B,r[4]=o*v+a*C+l*N+c*U,r[8]=o*w+a*P+l*W+c*O,r[12]=o*E+a*D+l*V+c*j,r[1]=d*b+u*S+m*I+f*B,r[5]=d*v+u*C+m*N+f*U,r[9]=d*w+u*P+m*W+f*O,r[13]=d*E+u*D+m*V+f*j,r[2]=g*b+_*S+p*I+h*B,r[6]=g*v+_*C+p*N+h*U,r[10]=g*w+_*P+p*W+h*O,r[14]=g*E+_*D+p*V+h*j,r[3]=M*b+y*S+x*I+T*B,r[7]=M*v+y*C+x*N+T*U,r[11]=M*w+y*P+x*W+T*O,r[15]=M*E+y*D+x*V+T*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],u=t[6],m=t[10],f=t[14],g=t[3],_=t[7],p=t[11],h=t[15];return g*(+r*l*u-s*c*u-r*a*m+n*c*m+s*a*f-n*l*f)+_*(+e*l*f-e*c*m+r*o*m-s*o*f+s*c*d-r*l*d)+p*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*d-n*c*d)+h*(-s*a*d-e*l*u+e*a*m+s*o*u-n*o*m+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=t[9],m=t[10],f=t[11],g=t[12],_=t[13],p=t[14],h=t[15],M=u*p*c-_*m*c+_*l*f-a*p*f-u*l*h+a*m*h,y=g*m*c-d*p*c-g*l*f+o*p*f+d*l*h-o*m*h,x=d*_*c-g*u*c+g*a*f-o*_*f-d*a*h+o*u*h,T=g*u*l-d*_*l-g*a*m+o*_*m+d*a*p-o*u*p,b=e*M+n*y+s*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const v=1/b;return t[0]=M*v,t[1]=(_*m*r-u*p*r-_*s*f+n*p*f+u*s*h-n*m*h)*v,t[2]=(a*p*r-_*l*r+_*s*c-n*p*c-a*s*h+n*l*h)*v,t[3]=(u*l*r-a*m*r-u*s*c+n*m*c+a*s*f-n*l*f)*v,t[4]=y*v,t[5]=(d*p*r-g*m*r+g*s*f-e*p*f-d*s*h+e*m*h)*v,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*h-e*l*h)*v,t[7]=(o*m*r-d*l*r+d*s*c-e*m*c-o*s*f+e*l*f)*v,t[8]=x*v,t[9]=(g*u*r-d*_*r-g*n*f+e*_*f+d*n*h-e*u*h)*v,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*h+e*a*h)*v,t[11]=(d*a*r-o*u*r-d*n*c+e*u*c+o*n*f-e*a*f)*v,t[12]=T*v,t[13]=(d*_*s-g*u*s+g*n*m-e*_*m-d*n*p+e*u*p)*v,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*p-e*a*p)*v,t[15]=(o*u*s-d*a*s+d*n*l-e*u*l-o*n*m+e*a*m)*v,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,u=a+a,m=r*c,f=r*d,g=r*u,_=o*d,p=o*u,h=a*u,M=l*c,y=l*d,x=l*u,T=n.x,b=n.y,v=n.z;return s[0]=(1-(_+h))*T,s[1]=(f+x)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(f-x)*b,s[5]=(1-(m+h))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+y)*v,s[9]=(p-M)*v,s[10]=(1-(m+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=di.set(s[0],s[1],s[2]).length();const o=di.set(s[4],s[5],s[6]).length(),a=di.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Je.copy(this);const c=1/r,d=1/o,u=1/a;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=d,Je.elements[5]*=d,Je.elements[6]*=d,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,e.setFromRotationMatrix(Je),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s);let f,g;if(a===Mn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Zs)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(o-r),m=(e+t)*c,f=(n+s)*d;let g,_;if(a===Mn)g=(o+r)*u,_=-2*u;else if(a===Zs)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const di=new z,Je=new oe,Uh=new z(0,0,0),Nh=new z(1,1,1),Rn=new z,xs=new z,ze=new z,Pa=new oe,Ia=new ei;class nn{constructor(t=0,e=0,n=0,s=nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],m=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Pa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ia.setFromEuler(this),this.setFromQuaternion(Ia,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nn.DEFAULT_ORDER="XYZ";class jo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Fh=0;const La=new z,fi=new ei,mn=new oe,Ms=new z,$i=new z,Oh=new z,Bh=new ei,Da=new z(1,0,0),Ua=new z(0,1,0),Na=new z(0,0,1),Fa={type:"added"},zh={type:"removed"},pi={type:"childadded",child:null},Mr={type:"childremoved",child:null};class ae extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ae.DEFAULT_UP.clone();const t=new z,e=new nn,n=new ei,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Wt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.multiply(fi),this}rotateOnWorldAxis(t,e){return fi.setFromAxisAngle(t,e),this.quaternion.premultiply(fi),this}rotateX(t){return this.rotateOnAxis(Da,t)}rotateY(t){return this.rotateOnAxis(Ua,t)}rotateZ(t){return this.rotateOnAxis(Na,t)}translateOnAxis(t,e){return La.copy(t).applyQuaternion(this.quaternion),this.position.add(La.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Da,t)}translateY(t){return this.translateOnAxis(Ua,t)}translateZ(t){return this.translateOnAxis(Na,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ms.copy(t):Ms.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$i.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt($i,Ms,this.up):mn.lookAt(Ms,$i,this.up),this.quaternion.setFromRotationMatrix(mn),s&&(mn.extractRotation(s.matrixWorld),fi.setFromRotationMatrix(mn),this.quaternion.premultiply(fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fa),pi.child=t,this.dispatchEvent(pi),pi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zh),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fa),pi.child=t,this.dispatchEvent(pi),pi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,t,Oh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($i,Bh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),m=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ae.DEFAULT_UP=new z(0,1,0);ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new z,gn=new z,vr=new z,_n=new z,mi=new z,gi=new z,Oa=new z,Sr=new z,yr=new z,Er=new z,br=new pe,Tr=new pe,wr=new pe;class $e{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qe.subVectors(t,e),s.cross(Qe);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qe.subVectors(s,e),gn.subVectors(n,e),vr.subVectors(t,e);const o=Qe.dot(Qe),a=Qe.dot(gn),l=Qe.dot(vr),c=gn.dot(gn),d=gn.dot(vr),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const m=1/u,f=(c*l-a*d)*m,g=(o*d-a*l)*m;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_n)===null?!1:_n.x>=0&&_n.y>=0&&_n.x+_n.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,_n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_n.x),l.addScaledVector(o,_n.y),l.addScaledVector(a,_n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return br.setScalar(0),Tr.setScalar(0),wr.setScalar(0),br.fromBufferAttribute(t,e),Tr.fromBufferAttribute(t,n),wr.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(br,r.x),o.addScaledVector(Tr,r.y),o.addScaledVector(wr,r.z),o}static isFrontFacing(t,e,n,s){return Qe.subVectors(n,e),gn.subVectors(t,e),Qe.cross(gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),gn.subVectors(this.a,this.b),Qe.cross(gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $e.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return $e.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return $e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;mi.subVectors(s,n),gi.subVectors(r,n),Sr.subVectors(t,n);const l=mi.dot(Sr),c=gi.dot(Sr);if(l<=0&&c<=0)return e.copy(n);yr.subVectors(t,s);const d=mi.dot(yr),u=gi.dot(yr);if(d>=0&&u<=d)return e.copy(s);const m=l*u-d*c;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(mi,o);Er.subVectors(t,r);const f=mi.dot(Er),g=gi.dot(Er);if(g>=0&&f<=g)return e.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(gi,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Oa.subVectors(r,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(Oa,a);const h=1/(p+_+m);return o=_*h,a=m*h,e.copy(n).addScaledVector(mi,o).addScaledVector(gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},vs={h:0,s:0,l:0};function Ar(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class it{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=yh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ar(o,r,t+1/3),this.g=Ar(o,r,t),this.b=Ar(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yn(t.r),this.g=yn(t.g),this.b=yn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Jt.fromWorkingColorSpace(Te.copy(this),t),Math.round(Pe(Te.r*255,0,255))*65536+Math.round(Pe(Te.g*255,0,255))*256+Math.round(Pe(Te.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Te.copy(this),e);const n=Te.r,s=Te.g,r=Te.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=we){Jt.fromWorkingColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,s=Te.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(vs);const n=hr(Pn.h,vs.h,e),s=hr(Pn.s,vs.s,e),r=hr(Pn.l,vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new it;it.NAMES=tc;let kh=0;class kn extends ii{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=as(),this.name="",this.blending=wi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xr,this.blendDst=$r,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=va,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ai,this.stencilZFail=ai,this.stencilZPass=ai,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xr&&(n.blendSrc=this.blendSrc),this.blendDst!==$r&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==va&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ai&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ai&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ai&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends kn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ge=new z,Ss=new Nt;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ss.fromBufferAttribute(this,e),Ss.applyMatrix3(t),this.setXY(e,Ss.x,Ss.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix3(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyMatrix4(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.applyNormalMatrix(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ge.fromBufferAttribute(this,e),ge.transformDirection(t),this.setXYZ(e,ge.x,ge.y,ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sa&&(t.usage=this.usage),t}}class ec extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nc extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hh=0;const Ve=new oe,Cr=new ae,_i=new z,ke=new si,Yi=new si,ve=new z;class Ie extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kl(t)?nc:ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ve.makeRotationFromQuaternion(t),this.applyMatrix4(Ve),this}rotateX(t){return Ve.makeRotationX(t),this.applyMatrix4(Ve),this}rotateY(t){return Ve.makeRotationY(t),this.applyMatrix4(Ve),this}rotateZ(t){return Ve.makeRotationZ(t),this.applyMatrix4(Ve),this}translate(t,e,n){return Ve.makeTranslation(t,e,n),this.applyMatrix4(Ve),this}scale(t,e,n){return Ve.makeScale(t,e,n),this.applyMatrix4(Ve),this}lookAt(t){return Cr.lookAt(t),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(ve.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(ve),ve.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(ve)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(ve.addVectors(ke.min,Yi.min),ke.expandByPoint(ve),ve.addVectors(ke.max,Yi.max),ke.expandByPoint(ve)):(ke.expandByPoint(Yi.min),ke.expandByPoint(Yi.max))}ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ve));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)ve.fromBufferAttribute(a,c),l&&(_i.fromBufferAttribute(t,c),ve.add(_i)),s=Math.max(s,n.distanceToSquared(ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new z,l[w]=new z;const c=new z,d=new z,u=new z,m=new Nt,f=new Nt,g=new Nt,_=new z,p=new z;function h(w,E,S){c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),m.fromBufferAttribute(r,w),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),d.sub(c),u.sub(c),f.sub(m),g.sub(m);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),a[w].add(_),a[E].add(_),a[S].add(_),l[w].add(p),l[E].add(p),l[S].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let w=0,E=M.length;w<E;++w){const S=M[w],C=S.start,P=S.count;for(let D=C,I=C+P;D<I;D+=3)h(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new z,x=new z,T=new z,b=new z;function v(w){T.fromBufferAttribute(s,w),b.copy(T);const E=a[w];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(b,E);const C=x.dot(l[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,C)}for(let w=0,E=M.length;w<E;++w){const S=M[w],C=S.start,P=S.count;for(let D=C,I=C+P;D<I;D+=3)v(t.getX(D+0)),v(t.getX(D+1)),v(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);const s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,d=new z,u=new z;if(t)for(let m=0,f=t.count;m<f;m+=3){const g=t.getX(m+0),_=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,f=e.count;m<f;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(m+0,d.x,d.y,d.z),n.setXYZ(m+1,d.x,d.y,d.z),n.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ve.fromBufferAttribute(t,e),ve.normalize(),t.setXYZ(e,ve.x,ve.y,ve.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,u=a.normalized,m=new c.constructor(l.length*d);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*d;for(let h=0;h<d;h++)m[g++]=c[f++]}return new Ye(m,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ie,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const m=c[d],f=t(m,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,m=c.length;u<m;u++){const f=c[u];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let m=0,f=u.length;m<f;m++)d.push(u[m].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ba=new oe,Wn=new ls,ys=new ri,za=new z,Es=new z,bs=new z,Ts=new z,Rr=new z,ws=new z,ka=new z,As=new z;class te extends ae{constructor(t=new Ie,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ws.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(Rr.fromBufferAttribute(u,t),o?ws.addScaledVector(Rr,d):ws.addScaledVector(Rr.sub(e),d))}e.add(ws)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(r),Wn.copy(t.ray).recast(t.near),!(ys.containsPoint(Wn.origin)===!1&&(Wn.intersectSphere(ys,za)===null||Wn.origin.distanceToSquared(za)>(t.far-t.near)**2))&&(Ba.copy(r).invert(),Wn.copy(t.ray).applyMatrix4(Ba),!(n.boundingBox!==null&&Wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const p=m[g],h=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const b=a.getX(x),v=a.getX(x+1),w=a.getX(x+2);s=Cs(this,h,t,n,c,d,u,b,v,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,h=_;p<h;p+=3){const M=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=Cs(this,o,t,n,c,d,u,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=m.length;g<_;g++){const p=m[g],h=o[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,T=y;x<T;x+=3){const b=x,v=x+1,w=x+2;s=Cs(this,h,t,n,c,d,u,b,v,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,h=_;p<h;p+=3){const M=p,y=p+1,x=p+2;s=Cs(this,o,t,n,c,d,u,M,y,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Gh(i,t,e,n,s,r,o,a){let l;if(t.side===Fe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bn,a),l===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(As);return c<e.near||c>e.far?null:{distance:c,point:As.clone(),object:i}}function Cs(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Es),i.getVertexPosition(l,bs),i.getVertexPosition(c,Ts);const d=Gh(i,t,e,n,Es,bs,Ts,ka);if(d){const u=new z;$e.getBarycoord(ka,Es,bs,Ts,u),s&&(d.uv=$e.getInterpolatedAttribute(s,a,l,c,u,new Nt)),r&&(d.uv1=$e.getInterpolatedAttribute(r,a,l,c,u,new Nt)),o&&(d.normal=$e.getInterpolatedAttribute(o,a,l,c,u,new z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const m={a,b:l,c,normal:new z,materialIndex:0};$e.getNormal(Es,bs,Ts,m.normal),d.face=m,d.barycoord=u}return d}class Ct extends Ie{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let m=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(d,3)),this.setAttribute("uv",new me(u,2));function g(_,p,h,M,y,x,T,b,v,w,E){const S=x/v,C=T/w,P=x/2,D=T/2,I=b/2,N=v+1,W=w+1;let V=0,B=0;const U=new z;for(let O=0;O<W;O++){const j=O*C-D;for(let Q=0;Q<N;Q++){const yt=Q*S-P;U[_]=yt*M,U[p]=j*y,U[h]=I,c.push(U.x,U.y,U.z),U[_]=0,U[p]=0,U[h]=b>0?1:-1,d.push(U.x,U.y,U.z),u.push(Q/v),u.push(1-O/w),V+=1}}for(let O=0;O<w;O++)for(let j=0;j<v;j++){const Q=m+j+N*O,yt=m+j+N*(O+1),X=m+(j+1)+N*(O+1),J=m+(j+1)+N*O;l.push(Q,yt,J),l.push(yt,X,J),B+=6}a.addGroup(f,B,E),f+=B,m+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ni(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Re(i){const t={};for(let e=0;e<i.length;e++){const n=Ni(i[e]);for(const s in n)t[s]=n[s]}return t}function Vh(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ic(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Wh={clone:Ni,merge:Re};var Xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$h=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends kn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xh,this.fragmentShader=$h,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=Vh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sc extends ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Mn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new z,Ha=new Nt,Ga=new Nt;class We extends sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Ha,Ga),e.subVectors(Ga,Ha)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ts*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const xi=-90,Mi=1;class Yh extends ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(xi,Mi,t,e);s.layers=this.layers,this.add(s);const r=new We(xi,Mi,t,e);r.layers=this.layers,this.add(r);const o=new We(xi,Mi,t,e);o.layers=this.layers,this.add(o);const a=new We(xi,Mi,t,e);a.layers=this.layers,this.add(a);const l=new We(xi,Mi,t,e);l.layers=this.layers,this.add(l);const c=new We(xi,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,m,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class rc extends Ce{constructor(t,e,n,s,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qh extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ct(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Nn});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===Un&&(e.minFilter=en),new Yh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Pr=new z,jh=new z,Zh=new Wt;class Ln{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Pr.subVectors(n,e).cross(jh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Pr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zh.getNormalMatrix(t),s=this.coplanarPoint(Pr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xn=new ri,Rs=new z;class Zo{constructor(t=new Ln,e=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],m=s[7],f=s[8],g=s[9],_=s[10],p=s[11],h=s[12],M=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,m-c,p-f,x-h).normalize(),n[1].setComponents(l+r,m+c,p+f,x+h).normalize(),n[2].setComponents(l+o,m+d,p+g,x+M).normalize(),n[3].setComponents(l-o,m-d,p-g,x-M).normalize(),n[4].setComponents(l-a,m-u,p-_,x-y).normalize(),e===Mn)n[5].setComponents(l+a,m+u,p+_,x+y).normalize();else if(e===Zs)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xn)}intersectsSprite(t){return Xn.center.set(0,0,0),Xn.radius=.7071067811865476,Xn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Rs.x=s.normal.x>0?t.max.x:t.min.x,Rs.y=s.normal.y>0?t.max.y:t.min.y,Rs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function oc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kh(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<u.length;f++){const g=u[m],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,u[m]=_)}u.length=m+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class sn extends Ie{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=t/a,m=e/l,f=[],g=[],_=[],p=[];for(let h=0;h<d;h++){const M=h*m-o;for(let y=0;y<c;y++){const x=y*u-r;g.push(x,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){const y=M+c*h,x=M+c*(h+1),T=M+1+c*(h+1),b=M+1+c*h;f.push(y,x,b),f.push(x,T,b)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Jh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qh=`#ifdef USE_ALPHAHASH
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
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,su=`#ifdef USE_AOMAP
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
#endif`,ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ou=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,au=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uu=`#ifdef USE_IRIDESCENCE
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
#endif`,du=`#ifdef USE_BUMPMAP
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
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,yu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eu=`vec3 transformedNormal = objectNormal;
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
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ru=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pu=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zu=`#ifdef USE_GRADIENTMAP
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
}`,ku=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vu=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,Wu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Xu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ju=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Zu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,Ku=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ad=`#if defined( USE_POINTS_UV )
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
#endif`,ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`#ifdef USE_MORPHTARGETS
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
#endif`,pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,md=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,Sd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Td=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ad=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Id=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Nd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Od=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bd=`#ifdef USE_SKINNING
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
#endif`,zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,Hd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xd=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jd=`uniform sampler2D t2D;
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`#include <common>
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
}`,rf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,of=`#define DISTANCE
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
}`,af=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`uniform float scale;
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
}`,uf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,ff=`uniform vec3 diffuse;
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
}`,pf=`#define LAMBERT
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
}`,mf=`#define LAMBERT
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
}`,gf=`#define MATCAP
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
}`,_f=`#define MATCAP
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
}`,xf=`#define NORMAL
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
}`,Mf=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vf=`#define PHONG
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
}`,Sf=`#define PHONG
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
}`,yf=`#define STANDARD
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
}`,Ef=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,bf=`#define TOON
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
}`,Tf=`#define TOON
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
}`,wf=`uniform float size;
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
}`,Af=`uniform vec3 diffuse;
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
}`,Cf=`#include <common>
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
}`,Rf=`uniform vec3 color;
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
}`,Pf=`uniform float rotation;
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
}`,If=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Jh,alphahash_pars_fragment:Qh,alphamap_fragment:tu,alphamap_pars_fragment:eu,alphatest_fragment:nu,alphatest_pars_fragment:iu,aomap_fragment:su,aomap_pars_fragment:ru,batching_pars_vertex:ou,batching_vertex:au,begin_vertex:lu,beginnormal_vertex:cu,bsdfs:hu,iridescence_fragment:uu,bumpmap_pars_fragment:du,clipping_planes_fragment:fu,clipping_planes_pars_fragment:pu,clipping_planes_pars_vertex:mu,clipping_planes_vertex:gu,color_fragment:_u,color_pars_fragment:xu,color_pars_vertex:Mu,color_vertex:vu,common:Su,cube_uv_reflection_fragment:yu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:bu,displacementmap_vertex:Tu,emissivemap_fragment:wu,emissivemap_pars_fragment:Au,colorspace_fragment:Cu,colorspace_pars_fragment:Ru,envmap_fragment:Pu,envmap_common_pars_fragment:Iu,envmap_pars_fragment:Lu,envmap_pars_vertex:Du,envmap_physical_pars_fragment:Wu,envmap_vertex:Uu,fog_vertex:Nu,fog_pars_vertex:Fu,fog_fragment:Ou,fog_pars_fragment:Bu,gradientmap_pars_fragment:zu,lightmap_pars_fragment:ku,lights_lambert_fragment:Hu,lights_lambert_pars_fragment:Gu,lights_pars_begin:Vu,lights_toon_fragment:Xu,lights_toon_pars_fragment:$u,lights_phong_fragment:Yu,lights_phong_pars_fragment:qu,lights_physical_fragment:ju,lights_physical_pars_fragment:Zu,lights_fragment_begin:Ku,lights_fragment_maps:Ju,lights_fragment_end:Qu,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:nd,logdepthbuf_vertex:id,map_fragment:sd,map_pars_fragment:rd,map_particle_fragment:od,map_particle_pars_fragment:ad,metalnessmap_fragment:ld,metalnessmap_pars_fragment:cd,morphinstance_vertex:hd,morphcolor_vertex:ud,morphnormal_vertex:dd,morphtarget_pars_vertex:fd,morphtarget_vertex:pd,normal_fragment_begin:md,normal_fragment_maps:gd,normal_pars_fragment:_d,normal_pars_vertex:xd,normal_vertex:Md,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:Sd,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:bd,opaque_fragment:Td,packing:wd,premultiplied_alpha_fragment:Ad,project_vertex:Cd,dithering_fragment:Rd,dithering_pars_fragment:Pd,roughnessmap_fragment:Id,roughnessmap_pars_fragment:Ld,shadowmap_pars_fragment:Dd,shadowmap_pars_vertex:Ud,shadowmap_vertex:Nd,shadowmask_pars_fragment:Fd,skinbase_vertex:Od,skinning_pars_vertex:Bd,skinning_vertex:zd,skinnormal_vertex:kd,specularmap_fragment:Hd,specularmap_pars_fragment:Gd,tonemapping_fragment:Vd,tonemapping_pars_fragment:Wd,transmission_fragment:Xd,transmission_pars_fragment:$d,uv_pars_fragment:Yd,uv_pars_vertex:qd,uv_vertex:jd,worldpos_vertex:Zd,background_vert:Kd,background_frag:Jd,backgroundCube_vert:Qd,backgroundCube_frag:tf,cube_vert:ef,cube_frag:nf,depth_vert:sf,depth_frag:rf,distanceRGBA_vert:of,distanceRGBA_frag:af,equirect_vert:lf,equirect_frag:cf,linedashed_vert:hf,linedashed_frag:uf,meshbasic_vert:df,meshbasic_frag:ff,meshlambert_vert:pf,meshlambert_frag:mf,meshmatcap_vert:gf,meshmatcap_frag:_f,meshnormal_vert:xf,meshnormal_frag:Mf,meshphong_vert:vf,meshphong_frag:Sf,meshphysical_vert:yf,meshphysical_frag:Ef,meshtoon_vert:bf,meshtoon_frag:Tf,points_vert:wf,points_frag:Af,shadow_vert:Cf,shadow_frag:Rf,sprite_vert:Pf,sprite_frag:If},pt={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},ln={basic:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new it(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Re([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Re([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new it(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Re([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Re([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Re([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Re([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Re([pt.common,pt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Re([pt.lights,pt.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};ln.physical={uniforms:Re([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const Ps={r:0,b:0,g:0},$n=new nn,Lf=new oe;function Df(i,t,e,n,s,r,o){const a=new it(0);let l=r===!0?0:1,c,d,u=null,m=0,f=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?e:t).get(y)),y}function _(M){let y=!1;const x=g(M);x===null?h(a,l):x&&x.isColor&&(h(x,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===nr)?(d===void 0&&(d=new te(new Ct(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ni(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(T,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),$n.copy(y.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lf.makeRotationFromEuler($n)),d.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,(u!==x||m!==x.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=x,m=x.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new te(new sn(2,2),new zn({name:"BackgroundMaterial",uniforms:Ni(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(x.colorSpace)!==se,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||m!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,m=x.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function h(M,y){M.getRGB(Ps,ic(i)),n.buffers.color.setClear(Ps.r,Ps.g,Ps.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,h(a,l)},render:_,addToRenderList:p}}function Uf(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let r=s,o=!1;function a(S,C,P,D,I){let N=!1;const W=u(D,P,C);r!==W&&(r=W,c(r.object)),N=f(S,D,P,I),N&&g(S,D,P,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,x(S,C,P,D),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function d(S){return i.deleteVertexArray(S)}function u(S,C,P){const D=P.wireframe===!0;let I=n[S.id];I===void 0&&(I={},n[S.id]=I);let N=I[C.id];N===void 0&&(N={},I[C.id]=N);let W=N[D];return W===void 0&&(W=m(l()),N[D]=W),W}function m(S){const C=[],P=[],D=[];for(let I=0;I<e;I++)C[I]=0,P[I]=0,D[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,C,P,D){const I=r.attributes,N=C.attributes;let W=0;const V=P.getAttributes();for(const B in V)if(V[B].location>=0){const O=I[B];let j=N[B];if(j===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),O===void 0||O.attribute!==j||j&&O.data!==j.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function g(S,C,P,D){const I={},N=C.attributes;let W=0;const V=P.getAttributes();for(const B in V)if(V[B].location>=0){let O=N[B];O===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));const j={};j.attribute=O,O&&O.data&&(j.data=O.data),I[B]=j,W++}r.attributes=I,r.attributesNum=W,r.index=D}function _(){const S=r.newAttributes;for(let C=0,P=S.length;C<P;C++)S[C]=0}function p(S){h(S,0)}function h(S,C){const P=r.newAttributes,D=r.enabledAttributes,I=r.attributeDivisors;P[S]=1,D[S]===0&&(i.enableVertexAttribArray(S),D[S]=1),I[S]!==C&&(i.vertexAttribDivisor(S,C),I[S]=C)}function M(){const S=r.newAttributes,C=r.enabledAttributes;for(let P=0,D=C.length;P<D;P++)C[P]!==S[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function y(S,C,P,D,I,N,W){W===!0?i.vertexAttribIPointer(S,C,P,I,N):i.vertexAttribPointer(S,C,P,D,I,N)}function x(S,C,P,D){_();const I=D.attributes,N=P.getAttributes(),W=C.defaultAttributeValues;for(const V in N){const B=N[V];if(B.location>=0){let U=I[V];if(U===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),U!==void 0){const O=U.normalized,j=U.itemSize,Q=t.get(U);if(Q===void 0)continue;const yt=Q.buffer,X=Q.type,J=Q.bytesPerElement,at=X===i.INT||X===i.UNSIGNED_INT||U.gpuType===Ho;if(U.isInterleavedBufferAttribute){const ot=U.data,ft=ot.stride,dt=U.offset;if(ot.isInstancedInterleavedBuffer){for(let Rt=0;Rt<B.locationSize;Rt++)h(B.location+Rt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Rt=0;Rt<B.locationSize;Rt++)p(B.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let Rt=0;Rt<B.locationSize;Rt++)y(B.location+Rt,j/B.locationSize,X,O,ft*J,(dt+j/B.locationSize*Rt)*J,at)}else{if(U.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)h(B.location+ot,U.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ot=0;ot<B.locationSize;ot++)y(B.location+ot,j/B.locationSize,X,O,j*J,j/B.locationSize*ot*J,at)}}else if(W!==void 0){const O=W[V];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(B.location,O);break;case 3:i.vertexAttrib3fv(B.location,O);break;case 4:i.vertexAttrib4fv(B.location,O);break;default:i.vertexAttrib1fv(B.location,O)}}}}M()}function T(){w();for(const S in n){const C=n[S];for(const P in C){const D=C[P];for(const I in D)d(D[I].object),delete D[I];delete C[P]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const P in C){const D=C[P];for(const I in D)d(D[I].object),delete D[I];delete C[P]}delete n[S.id]}function v(S){for(const C in n){const P=n[C];if(P[S.id]===void 0)continue;const D=P[S.id];for(const I in D)d(D[I].object),delete D[I];delete P[S.id]}}function w(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Nf(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function a(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function l(c,d,u,m){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],d[g],m[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,m,0,u);let g=0;for(let _=0;_<u;_++)g+=d[_]*m[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ff(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Ne&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const w=v===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==En&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==cn&&!w)}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function Of(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ln,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){const f=u.length!==0||m||n!==0||s;return s=m,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=d(u,m,0)},this.setState=function(u,m,f){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,h=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?d(null):c();else{const M=r?0:n,y=M*4;let x=h.clippingState||null;l.value=x,x=d(g,m,y,f);for(let T=0;T!==y;++T)x[T]=e[T];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,m,f,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const h=f+_*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<h)&&(p=new Float32Array(h));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Bf(i){let t=new WeakMap;function e(o,a){return a===to?o.mapping=Ii:a===eo&&(o.mapping=Li),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===to||a===eo)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new qh(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ac extends sc{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bi=4,Va=[.125,.215,.35,.446,.526,.582],Kn=20,Ir=new ac,Wa=new it;let Lr=null,Dr=0,Ur=0,Nr=!1;const jn=(1+Math.sqrt(5))/2,vi=1/jn,Xa=[new z(-jn,vi,0),new z(jn,vi,0),new z(-vi,0,jn),new z(vi,0,jn),new z(0,jn,-vi),new z(0,jn,vi),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class $a{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Ur=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ja(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Lr,Dr,Ur),this._renderer.xr.enabled=Nr,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lr=this._renderer.getRenderTarget(),Dr=this._renderer.getActiveCubeFace(),Ur=this._renderer.getActiveMipmapLevel(),Nr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:os,format:Ne,colorSpace:Oi,depthBuffer:!1},s=Ya(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ya(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zf(r)),this._blurMaterial=kf(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Ir)}_sceneToCubeUV(t,e,n,s){const a=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,m=d.toneMapping;d.getClearColor(Wa),d.toneMapping=Fn,d.autoClear=!1;const f=new Ae({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new te(new Ct,f);let _=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(Wa),_=!0);for(let h=0;h<6;h++){const M=h%3;M===0?(a.up.set(0,l[h],0),a.lookAt(c[h],0,0)):M===1?(a.up.set(0,0,l[h]),a.lookAt(0,c[h],0)):(a.up.set(0,l[h],0),a.lookAt(0,0,c[h]));const y=this._cubeSize;Is(s,M*y,h>2?y:0,y,y),d.setRenderTarget(s),_&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=m,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ii||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ja()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qa());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Is(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ir)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xa[(s-r-1)%Xa.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new te(this._lodPlanes[s],c),m=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Kn-1),_=r/g,p=isFinite(r)?1+Math.floor(d*_):Kn;p>Kn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Kn}`);const h=[];let M=0;for(let v=0;v<Kn;++v){const w=v/_,E=Math.exp(-w*w/2);h.push(E),v===0?M+=E:v<p&&(M+=2*E)}for(let v=0;v<h.length;v++)h[v]=h[v]/M;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=h,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-n;const x=this._sizeLods[s],T=3*x*(s>y-bi?s-y+bi:0),b=4*(this._cubeSize-x);Is(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(u,Ir)}}function zf(i){const t=[],e=[],n=[];let s=i;const r=i-bi+1+Va.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-bi?l=Va[o-i+bi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,m=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,_=3,p=2,h=1,M=new Float32Array(_*g*f),y=new Float32Array(p*g*f),x=new Float32Array(h*g*f);for(let b=0;b<f;b++){const v=b%3*2/3-1,w=b>2?0:-1,E=[v,w,0,v+2/3,w,0,v+2/3,w+1,0,v,w,0,v+2/3,w+1,0,v,w+1,0];M.set(E,_*g*b),y.set(m,p*g*b);const S=[b,b,b,b,b,b];x.set(S,h*g*b)}const T=new Ie;T.setAttribute("position",new Ye(M,_)),T.setAttribute("uv",new Ye(y,p)),T.setAttribute("faceIndex",new Ye(x,h)),t.push(T),s>bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ya(i,t,e){const n=new ti(i,t,e);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function kf(i,t,e){const n=new Float32Array(Kn),s=new z(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function qa(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function ja(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Ko(){return`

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
	`}function Hf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===to||l===eo,d=l===Ii||l===Li;if(c||d){let u=t.get(a);const m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new $a(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new $a(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gf(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ji("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Vf(i,t,e,n){const s={},r=new WeakMap;function o(u){const m=u.target;m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);for(const g in m.morphAttributes){const _=m.morphAttributes[g];for(let p=0,h=_.length;p<h;p++)t.remove(_[p])}m.removeEventListener("dispose",o),delete s[m.id];const f=r.get(m);f&&(t.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(u){const m=u.attributes;for(const g in m)t.update(m[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const _=f[g];for(let p=0,h=_.length;p<h;p++)t.update(_[p],i.ARRAY_BUFFER)}}function c(u){const m=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let y=0,x=M.length;y<x;y+=3){const T=M[y+0],b=M[y+1],v=M[y+2];m.push(T,b,b,v,v,T)}}else if(g!==void 0){const M=g.array;_=g.version;for(let y=0,x=M.length/3-1;y<x;y+=3){const T=y+0,b=y+1,v=y+2;m.push(T,b,b,v,v,T)}}else return;const p=new(Kl(m)?nc:ec)(m,1);p.version=_;const h=r.get(u);h&&t.remove(h),r.set(u,p)}function d(u){const m=r.get(u);if(m){const f=u.index;f!==null&&m.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Wf(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function c(m,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,m*o,g),e.update(f,n,g))}function d(m,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,g);let p=0;for(let h=0;h<g;h++)p+=f[h];e.update(p,n,1)}function u(m,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<m.length;h++)c(m[h]/o,f[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,_,0,g);let h=0;for(let M=0;M<g;M++)h+=f[M]*_[M];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Xf(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $f(i,t,e){const n=new WeakMap,s=new pe;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let m=n.get(a);if(m===void 0||m.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var f=S;m!==void 0&&m.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=a.attributes.position.count*x,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const v=new Float32Array(T*b*4*u),w=new Ql(v,T,b,u);w.type=cn,w.needsUpdate=!0;const E=x*4;for(let C=0;C<u;C++){const P=h[C],D=M[C],I=y[C],N=T*b*4*C;for(let W=0;W<P.count;W++){const V=W*E;g===!0&&(s.fromBufferAttribute(P,W),v[N+V+0]=s.x,v[N+V+1]=s.y,v[N+V+2]=s.z,v[N+V+3]=0),_===!0&&(s.fromBufferAttribute(D,W),v[N+V+4]=s.x,v[N+V+5]=s.y,v[N+V+6]=s.z,v[N+V+7]=0),p===!0&&(s.fromBufferAttribute(I,W),v[N+V+8]=s.x,v[N+V+9]=s.y,v[N+V+10]=s.z,v[N+V+11]=I.itemSize===4?s.w:1)}}m={count:u,texture:w,size:new Nt(T,b)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Yf(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class lc extends Ce{constructor(t,e,n,s,r,o,a,l,c,d=Ai){if(d!==Ai&&d!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ai&&(n=Qn),n===void 0&&d===Ui&&(n=Di),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ye,this.minFilter=l!==void 0?l:ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const cc=new Ce,Za=new lc(1,1),hc=new Ql,uc=new Lh,dc=new rc,Ka=[],Ja=[],Qa=new Float32Array(16),tl=new Float32Array(9),el=new Float32Array(4);function Bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ka[s];if(r===void 0&&(r=new Float32Array(s),Ka[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sr(i,t){let e=Ja[t];e===void 0&&(e=new Int32Array(t),Ja[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qf(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2fv(this.addr,t),Me(e,t)}}function Zf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;i.uniform3fv(this.addr,t),Me(e,t)}}function Kf(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4fv(this.addr,t),Me(e,t)}}function Jf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;el.set(n),i.uniformMatrix2fv(this.addr,!1,el),Me(e,n)}}function Qf(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;tl.set(n),i.uniformMatrix3fv(this.addr,!1,tl),Me(e,n)}}function tp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Me(e,t)}else{if(xe(e,n))return;Qa.set(n),i.uniformMatrix4fv(this.addr,!1,Qa),Me(e,n)}}function ep(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2iv(this.addr,t),Me(e,t)}}function ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3iv(this.addr,t),Me(e,t)}}function sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4iv(this.addr,t),Me(e,t)}}function rp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;i.uniform2uiv(this.addr,t),Me(e,t)}}function ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;i.uniform3uiv(this.addr,t),Me(e,t)}}function lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;i.uniform4uiv(this.addr,t),Me(e,t)}}function cp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Za.compareFunction=Zl,r=Za):r=cc,e.setTexture2D(t||r,s)}function hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uc,s)}function up(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dc,s)}function dp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hc,s)}function fp(i){switch(i){case 5126:return qf;case 35664:return jf;case 35665:return Zf;case 35666:return Kf;case 35674:return Jf;case 35675:return Qf;case 35676:return tp;case 5124:case 35670:return ep;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return op;case 36295:return ap;case 36296:return lp;case 35678:case 36198:case 36298:case 36306:case 35682:return cp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}function pp(i,t){i.uniform1fv(this.addr,t)}function mp(i,t){const e=Bi(t,this.size,2);i.uniform2fv(this.addr,e)}function gp(i,t){const e=Bi(t,this.size,3);i.uniform3fv(this.addr,e)}function _p(i,t){const e=Bi(t,this.size,4);i.uniform4fv(this.addr,e)}function xp(i,t){const e=Bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Mp(i,t){const e=Bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vp(i,t){const e=Bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sp(i,t){i.uniform1iv(this.addr,t)}function yp(i,t){i.uniform2iv(this.addr,t)}function Ep(i,t){i.uniform3iv(this.addr,t)}function bp(i,t){i.uniform4iv(this.addr,t)}function Tp(i,t){i.uniform1uiv(this.addr,t)}function wp(i,t){i.uniform2uiv(this.addr,t)}function Ap(i,t){i.uniform3uiv(this.addr,t)}function Cp(i,t){i.uniform4uiv(this.addr,t)}function Rp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||cc,r[o])}function Pp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uc,r[o])}function Ip(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||dc,r[o])}function Lp(i,t,e){const n=this.cache,s=t.length,r=sr(e,s);xe(n,r)||(i.uniform1iv(this.addr,r),Me(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hc,r[o])}function Dp(i){switch(i){case 5126:return pp;case 35664:return mp;case 35665:return gp;case 35666:return _p;case 35674:return xp;case 35675:return Mp;case 35676:return vp;case 5124:case 35670:return Sp;case 35667:case 35671:return yp;case 35668:case 35672:return Ep;case 35669:case 35673:return bp;case 5125:return Tp;case 36294:return wp;case 36295:return Ap;case 36296:return Cp;case 35678:case 36198:case 36298:case 36306:case 35682:return Rp;case 35679:case 36299:case 36307:return Pp;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Lp}}class Up{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fp(e.type)}}class Np{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dp(e.type)}}class Fp{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Fr=/(\w+)(\])?(\[|\.)?/g;function nl(i,t){i.seq.push(t),i.map[t.id]=t}function Op(i,t,e){const n=i.name,s=n.length;for(Fr.lastIndex=0;;){const r=Fr.exec(n),o=Fr.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nl(e,c===void 0?new Up(a,i,t):new Np(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Fp(a),nl(e,u)),e=u}}}class js{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Op(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function il(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Bp=37297;let zp=0;function kp(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const sl=new Wt;function Hp(i){Jt._getMatrix(sl,Jt.workingColorSpace,i);const t=`mat3( ${sl.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case ir:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+kp(i.getShaderSource(t),o)}else return s}function Gp(i,t){const e=Hp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vp(i,t){let e;switch(t){case rh:e="Linear";break;case oh:e="Reinhard";break;case ah:e="Cineon";break;case zl:e="ACESFilmic";break;case ch:e="AgX";break;case hh:e="Neutral";break;case lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ls=new z;function Wp(){Jt.getLuminanceCoefficients(Ls);const i=Ls.x.toFixed(4),t=Ls.y.toFixed(4),e=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function $p(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yp(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qi(i){return i!==""}function ol(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function al(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Io(i){return i.replace(qp,Zp)}const jp=new Map;function Zp(i,t){let e=$t[t];if(e===void 0){const n=jp.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Io(e)}const Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(i){return i.replace(Kp,Jp)}function Jp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Qp(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function tm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Li:t="ENVMAP_TYPE_CUBE";break;case nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function em(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ko:t="ENVMAP_BLENDING_MULTIPLY";break;case ih:t="ENVMAP_BLENDING_MIX";break;case sh:t="ENVMAP_BLENDING_ADD";break}return t}function im(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sm(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Qp(e),c=tm(e),d=em(e),u=nm(e),m=im(e),f=Xp(e),g=$p(r),_=s.createProgram();let p,h,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Qi).join(`
`),h.length>0&&(h+=`
`)):(p=[cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),h=[cl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Fn?Vp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Gp("linearToOutputTexel",e.outputColorSpace),Wp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),o=Io(o),o=ol(o,e),o=al(o,e),a=Io(a),a=ol(a,e),a=al(a,e),o=ll(o),a=ll(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",e.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=M+p+o,x=M+h+a,T=il(s,s.VERTEX_SHADER,y),b=il(s,s.FRAGMENT_SHADER,x);s.attachShader(_,T),s.attachShader(_,b),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(C){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(T).trim(),I=s.getShaderInfoLog(b).trim();let N=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,b);else{const V=rl(s,T,"vertex"),B=rl(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+V+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||I==="")&&(W=!1);W&&(C.diagnostics={runnable:N,programLog:P,vertexShader:{log:D,prefix:p},fragmentShader:{log:I,prefix:h}})}s.deleteShader(T),s.deleteShader(b),w=new js(s,_),E=Yp(s,_)}let w;this.getUniforms=function(){return w===void 0&&v(this),w};let E;this.getAttributes=function(){return E===void 0&&v(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Bp)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zp++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}let rm=0;class om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new am(t),e.set(t,n)),n}}class am{constructor(t){this.id=rm++,this.code=t,this.usedTimes=0}}function lm(i,t,e,n,s,r,o){const a=new jo,l=new om,c=new Set,d=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return c.add(E),E===0?"uv":`uv${E}`}function p(E,S,C,P,D){const I=P.fog,N=D.geometry,W=E.isMeshStandardMaterial?P.environment:null,V=(E.isMeshStandardMaterial?e:t).get(E.envMap||W),B=V&&V.mapping===nr?V.image.height:null,U=g[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=O!==void 0?O.length:0;let Q=0;N.morphAttributes.position!==void 0&&(Q=1),N.morphAttributes.normal!==void 0&&(Q=2),N.morphAttributes.color!==void 0&&(Q=3);let yt,X,J,at;if(U){const ie=ln[U];yt=ie.vertexShader,X=ie.fragmentShader}else yt=E.vertexShader,X=E.fragmentShader,l.update(E),J=l.getVertexShaderID(E),at=l.getFragmentShaderID(E);const ot=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),dt=D.isInstancedMesh===!0,Rt=D.isBatchedMesh===!0,zt=!!E.map,Ot=!!E.matcap,qt=!!V,F=!!E.aoMap,ut=!!E.lightMap,ct=!!E.bumpMap,Bt=!!E.normalMap,wt=!!E.displacementMap,Yt=!!E.emissiveMap,At=!!E.metalnessMap,L=!!E.roughnessMap,A=E.anisotropy>0,$=E.clearcoat>0,et=E.dispersion>0,rt=E.iridescence>0,tt=E.sheen>0,Dt=E.transmission>0,_t=A&&!!E.anisotropyMap,Et=$&&!!E.clearcoatMap,Kt=$&&!!E.clearcoatNormalMap,lt=$&&!!E.clearcoatRoughnessMap,bt=rt&&!!E.iridescenceMap,Ft=rt&&!!E.iridescenceThicknessMap,kt=tt&&!!E.sheenColorMap,Tt=tt&&!!E.sheenRoughnessMap,jt=!!E.specularMap,Xt=!!E.specularColorMap,le=!!E.specularIntensityMap,k=Dt&&!!E.transmissionMap,gt=Dt&&!!E.thicknessMap,K=!!E.gradientMap,st=!!E.alphaMap,vt=E.alphaTest>0,xt=!!E.alphaHash,Gt=!!E.extensions;let de=Fn;E.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(de=i.toneMapping);const Ee={shaderID:U,shaderType:E.type,shaderName:E.name,vertexShader:yt,fragmentShader:X,defines:E.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Rt,batchingColor:Rt&&D._colorsTexture!==null,instancing:dt,instancingColor:dt&&D.instanceColor!==null,instancingMorph:dt&&D.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Oi,alphaToCoverage:!!E.alphaToCoverage,map:zt,matcap:Ot,envMap:qt,envMapMode:qt&&V.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:ut,bumpMap:ct,normalMap:Bt,displacementMap:m&&wt,emissiveMap:Yt,normalMapObjectSpace:Bt&&E.normalMapType===ph,normalMapTangentSpace:Bt&&E.normalMapType===qo,metalnessMap:At,roughnessMap:L,anisotropy:A,anisotropyMap:_t,clearcoat:$,clearcoatMap:Et,clearcoatNormalMap:Kt,clearcoatRoughnessMap:lt,dispersion:et,iridescence:rt,iridescenceMap:bt,iridescenceThicknessMap:Ft,sheen:tt,sheenColorMap:kt,sheenRoughnessMap:Tt,specularMap:jt,specularColorMap:Xt,specularIntensityMap:le,transmission:Dt,transmissionMap:k,thicknessMap:gt,gradientMap:K,opaque:E.transparent===!1&&E.blending===wi&&E.alphaToCoverage===!1,alphaMap:st,alphaTest:vt,alphaHash:xt,combine:E.combine,mapUv:zt&&_(E.map.channel),aoMapUv:F&&_(E.aoMap.channel),lightMapUv:ut&&_(E.lightMap.channel),bumpMapUv:ct&&_(E.bumpMap.channel),normalMapUv:Bt&&_(E.normalMap.channel),displacementMapUv:wt&&_(E.displacementMap.channel),emissiveMapUv:Yt&&_(E.emissiveMap.channel),metalnessMapUv:At&&_(E.metalnessMap.channel),roughnessMapUv:L&&_(E.roughnessMap.channel),anisotropyMapUv:_t&&_(E.anisotropyMap.channel),clearcoatMapUv:Et&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(E.sheenRoughnessMap.channel),specularMapUv:jt&&_(E.specularMap.channel),specularColorMapUv:Xt&&_(E.specularColorMap.channel),specularIntensityMapUv:le&&_(E.specularIntensityMap.channel),transmissionMapUv:k&&_(E.transmissionMap.channel),thicknessMapUv:gt&&_(E.thicknessMap.channel),alphaMapUv:st&&_(E.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Bt||A),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(zt||st),fog:!!I,useFog:E.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ft,skinning:D.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:zt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===se,decodeVideoTextureEmissive:Yt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xe,flipSided:E.side===Fe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Gt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&E.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function h(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const C in E.defines)S.push(C),S.push(E.defines[C]);return E.isRawShaderMaterial===!1&&(M(S,E),y(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const S=g[E.type];let C;if(S){const P=ln[S];C=Wh.clone(P.uniforms)}else C=E.uniforms;return C}function T(E,S){let C;for(let P=0,D=d.length;P<D;P++){const I=d[P];if(I.cacheKey===S){C=I,++C.usedTimes;break}}return C===void 0&&(C=new sm(i,S,E,r),d.push(C)),C}function b(E){if(--E.usedTimes===0){const S=d.indexOf(E);d[S]=d[d.length-1],d.pop(),E.destroy()}}function v(E){l.remove(E)}function w(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:v,programs:d,dispose:w}}function cm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function hl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ul(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,m,f,g,_,p){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:m,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=h):(h.id=u.id,h.object=u,h.geometry=m,h.material=f,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=_,h.group=p),t++,h}function a(u,m,f,g,_,p){const h=o(u,m,f,g,_,p);f.transmission>0?n.push(h):f.transparent===!0?s.push(h):e.push(h)}function l(u,m,f,g,_,p){const h=o(u,m,f,g,_,p);f.transmission>0?n.unshift(h):f.transparent===!0?s.unshift(h):e.unshift(h)}function c(u,m){e.length>1&&e.sort(u||hm),n.length>1&&n.sort(m||hl),s.length>1&&s.sort(m||hl)}function d(){for(let u=t,m=i.length;u<m;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function um(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ul,i.set(n,[o])):s>=r.length?(o=new ul,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new it};break;case"SpotLight":e={position:new z,direction:new z,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let pm=0;function mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gm(i){const t=new dm,e=fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);const s=new z,r=new oe,o=new oe;function a(c){let d=0,u=0,m=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,g=0,_=0,p=0,h=0,M=0,y=0,x=0,T=0,b=0,v=0;c.sort(mm);for(let E=0,S=c.length;E<S;E++){const C=c[E],P=C.color,D=C.intensity,I=C.distance,N=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=P.r*D,u+=P.g*D,m+=P.b*D;else if(C.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(C.sh.coefficients[W],D);v++}else if(C.isDirectionalLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,B=e.get(C);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=C.shadow.matrix,M++}n.directional[f]=W,f++}else if(C.isSpotLight){const W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(P).multiplyScalar(D),W.distance=I,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,n.spot[_]=W;const V=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,V.updateMatrices(C),C.castShadow&&b++),n.spotLightMatrix[_]=V.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=N,x++}_++}else if(C.isRectAreaLight){const W=t.get(C);W.color.copy(P).multiplyScalar(D),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=W,p++}else if(C.isPointLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const V=C.shadow,B=e.get(C);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=W,g++}else if(C.isHemisphereLight){const W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(D),W.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[h]=W,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=m;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==p||w.hemiLength!==h||w.numDirectionalShadows!==M||w.numPointShadows!==y||w.numSpotShadows!==x||w.numSpotMaps!==T||w.numLightProbes!==v)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=v,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=p,w.hemiLength=h,w.numDirectionalShadows=M,w.numPointShadows=y,w.numSpotShadows=x,w.numSpotMaps=T,w.numLightProbes=v,n.version=pm++)}function l(c,d){let u=0,m=0,f=0,g=0,_=0;const p=d.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){const y=c[h];if(y.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=n.point[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:l,state:n}}function dl(i){const t=new gm(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function _m(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new dl(i),t.set(s,[a])):r>=o.length?(a=new dl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class xm extends kn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mm extends kn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sm=`uniform sampler2D shadow_pass;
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
}`;function ym(i,t,e){let n=new Zo;const s=new Nt,r=new Nt,o=new pe,a=new xm({depthPacking:fh}),l=new Mm,c={},d=e.maxTextureSize,u={[Bn]:Fe,[Fe]:Bn,[Xe]:Xe},m=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:vm,fragmentShader:Sm}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ie;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new te(g,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let h=this.type;this.render=function(b,v,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const E=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Nn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=h!==xn&&this.type===xn,I=h===xn&&this.type!==xn;for(let N=0,W=b.length;N<W;N++){const V=b[N],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const U=B.getFrameExtents();if(s.multiply(U),r.copy(B.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/U.x),s.x=r.x*U.x,B.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/U.y),s.y=r.y*U.y,B.mapSize.y=r.y)),B.map===null||D===!0||I===!0){const j=this.type!==xn?{minFilter:ye,magFilter:ye}:{};B.map!==null&&B.map.dispose(),B.map=new ti(s.x,s.y,j),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const O=B.getViewportCount();for(let j=0;j<O;j++){const Q=B.getViewport(j);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),P.viewport(o),B.updateMatrices(V,j),n=B.getFrustum(),x(v,w,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===xn&&M(B,w),B.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(E,S,C)};function M(b,v){const w=t.update(_);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ti(s.x,s.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,w,m,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,w,f,_,null)}function y(b,v,w,E){let S=null;const C=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)S=C;else if(S=w.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0){const P=S.uuid,D=v.uuid;let I=c[P];I===void 0&&(I={},c[P]=I);let N=I[D];N===void 0&&(N=S.clone(),I[D]=N,v.addEventListener("dispose",T)),S=N}if(S.visible=v.visible,S.wireframe=v.wireframe,E===xn?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:u[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=i.properties.get(S);P.light=w}return S}function x(b,v,w,E,S){if(b.visible===!1)return;if(b.layers.test(v.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===xn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);const D=t.update(b),I=b.material;if(Array.isArray(I)){const N=D.groups;for(let W=0,V=N.length;W<V;W++){const B=N[W],U=I[B.materialIndex];if(U&&U.visible){const O=y(b,U,E,S);b.onBeforeShadow(i,b,v,w,D,O,B),i.renderBufferDirect(w,null,D,O,b,B),b.onAfterShadow(i,b,v,w,D,O,B)}}}else if(I.visible){const N=y(b,I,E,S);b.onBeforeShadow(i,b,v,w,D,N,null),i.renderBufferDirect(w,null,D,N,b,null),b.onAfterShadow(i,b,v,w,D,N,null)}}const P=b.children;for(let D=0,I=P.length;D<I;D++)x(P[D],v,w,E,S)}function T(b){b.target.removeEventListener("dispose",T);for(const w in c){const E=c[w],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const Em={[Yr]:qr,[jr]:Jr,[Zr]:Qr,[Pi]:Kr,[qr]:Yr,[Jr]:jr,[Qr]:Zr,[Kr]:Pi};function bm(i,t){function e(){let k=!1;const gt=new pe;let K=null;const st=new pe(0,0,0,0);return{setMask:function(vt){K!==vt&&!k&&(i.colorMask(vt,vt,vt,vt),K=vt)},setLocked:function(vt){k=vt},setClear:function(vt,xt,Gt,de,Ee){Ee===!0&&(vt*=de,xt*=de,Gt*=de),gt.set(vt,xt,Gt,de),st.equals(gt)===!1&&(i.clearColor(vt,xt,Gt,de),st.copy(gt))},reset:function(){k=!1,K=null,st.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,K=null,st=null,vt=null;return{setReversed:function(xt){if(gt!==xt){const Gt=t.get("EXT_clip_control");gt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const de=vt;vt=null,this.setClear(de)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?ot(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(xt){K!==xt&&!k&&(i.depthMask(xt),K=xt)},setFunc:function(xt){if(gt&&(xt=Em[xt]),st!==xt){switch(xt){case Yr:i.depthFunc(i.NEVER);break;case qr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case Zr:i.depthFunc(i.EQUAL);break;case Kr:i.depthFunc(i.GEQUAL);break;case Jr:i.depthFunc(i.GREATER);break;case Qr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){k=xt},setClear:function(xt){vt!==xt&&(gt&&(xt=1-xt),i.clearDepth(xt),vt=xt)},reset:function(){k=!1,K=null,st=null,vt=null,gt=!1}}}function s(){let k=!1,gt=null,K=null,st=null,vt=null,xt=null,Gt=null,de=null,Ee=null;return{setTest:function(ie){k||(ie?ot(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(ie){gt!==ie&&!k&&(i.stencilMask(ie),gt=ie)},setFunc:function(ie,je,un){(K!==ie||st!==je||vt!==un)&&(i.stencilFunc(ie,je,un),K=ie,st=je,vt=un)},setOp:function(ie,je,un){(xt!==ie||Gt!==je||de!==un)&&(i.stencilOp(ie,je,un),xt=ie,Gt=je,de=un)},setLocked:function(ie){k=ie},setClear:function(ie){Ee!==ie&&(i.clearStencil(ie),Ee=ie)},reset:function(){k=!1,gt=null,K=null,st=null,vt=null,xt=null,Gt=null,de=null,Ee=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},u={},m=new WeakMap,f=[],g=null,_=!1,p=null,h=null,M=null,y=null,x=null,T=null,b=null,v=new it(0,0,0),w=0,E=!1,S=null,C=null,P=null,D=null,I=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,V=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),W=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),W=V>=2);let U=null,O={};const j=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),yt=new pe().fromArray(j),X=new pe().fromArray(Q);function J(k,gt,K,st){const vt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(k,xt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<K;Gt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(gt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return xt}const at={};at[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(i.DEPTH_TEST),o.setFunc(Pi),ct(!1),Bt(_a),ot(i.CULL_FACE),F(Nn);function ot(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function ft(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function dt(k,gt){return u[k]!==gt?(i.bindFramebuffer(k,gt),u[k]=gt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Rt(k,gt){let K=f,st=!1;if(k){K=m.get(gt),K===void 0&&(K=[],m.set(gt,K));const vt=k.textures;if(K.length!==vt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Gt=vt.length;xt<Gt;xt++)K[xt]=i.COLOR_ATTACHMENT0+xt;K.length=vt.length,st=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,st=!0);st&&i.drawBuffers(K)}function zt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const Ot={[Zn]:i.FUNC_ADD,[kc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};Ot[Gc]=i.MIN,Ot[Vc]=i.MAX;const qt={[Wc]:i.ZERO,[Xc]:i.ONE,[$c]:i.SRC_COLOR,[Xr]:i.SRC_ALPHA,[Jc]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[qc]:i.DST_ALPHA,[Yc]:i.ONE_MINUS_SRC_COLOR,[$r]:i.ONE_MINUS_SRC_ALPHA,[Kc]:i.ONE_MINUS_DST_COLOR,[jc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,gt,K,st,vt,xt,Gt,de,Ee,ie){if(k===Nn){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),k!==zc){if(k!==p||ie!==E){if((h!==Zn||x!==Zn)&&(i.blendEquation(i.FUNC_ADD),h=Zn,x=Zn),ie)switch(k){case wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.ONE,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ma:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ma:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}M=null,y=null,T=null,b=null,v.set(0,0,0),w=0,p=k,E=ie}return}vt=vt||gt,xt=xt||K,Gt=Gt||st,(gt!==h||vt!==x)&&(i.blendEquationSeparate(Ot[gt],Ot[vt]),h=gt,x=vt),(K!==M||st!==y||xt!==T||Gt!==b)&&(i.blendFuncSeparate(qt[K],qt[st],qt[xt],qt[Gt]),M=K,y=st,T=xt,b=Gt),(de.equals(v)===!1||Ee!==w)&&(i.blendColor(de.r,de.g,de.b,Ee),v.copy(de),w=Ee),p=k,E=!1}function ut(k,gt){k.side===Xe?ft(i.CULL_FACE):ot(i.CULL_FACE);let K=k.side===Fe;gt&&(K=!K),ct(K),k.blending===wi&&k.transparent===!1?F(Nn):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const st=k.stencilWrite;a.setTest(st),st&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function Bt(k){k!==Oc?(ot(i.CULL_FACE),k!==C&&(k===_a?i.cullFace(i.BACK):k===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),C=k}function wt(k){k!==P&&(W&&i.lineWidth(k),P=k)}function Yt(k,gt,K){k?(ot(i.POLYGON_OFFSET_FILL),(D!==gt||I!==K)&&(i.polygonOffset(gt,K),D=gt,I=K)):ft(i.POLYGON_OFFSET_FILL)}function At(k){k?ot(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+N-1),U!==k&&(i.activeTexture(k),U=k)}function A(k,gt,K){K===void 0&&(U===null?K=i.TEXTURE0+N-1:K=U);let st=O[K];st===void 0&&(st={type:void 0,texture:void 0},O[K]=st),(st.type!==k||st.texture!==gt)&&(U!==K&&(i.activeTexture(K),U=K),i.bindTexture(k,gt||at[k]),st.type=k,st.texture=gt)}function $(){const k=O[U];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function et(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(k){yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Tt(k){X.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function jt(k,gt){let K=c.get(gt);K===void 0&&(K=new WeakMap,c.set(gt,K));let st=K.get(k);st===void 0&&(st=i.getUniformBlockIndex(gt,k.name),K.set(k,st))}function Xt(k,gt){const st=c.get(gt).get(k);l.get(gt)!==st&&(i.uniformBlockBinding(gt,st,k.__bindingPointIndex),l.set(gt,st))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},U=null,O={},u={},m=new WeakMap,f=[],g=null,_=!1,p=null,h=null,M=null,y=null,x=null,T=null,b=null,v=new it(0,0,0),w=0,E=!1,S=null,C=null,P=null,D=null,I=null,yt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:ft,bindFramebuffer:dt,drawBuffers:Rt,useProgram:zt,setBlending:F,setMaterial:ut,setFlipSided:ct,setCullFace:Bt,setLineWidth:wt,setPolygonOffset:Yt,setScissorTest:At,activeTexture:L,bindTexture:A,unbindTexture:$,compressedTexImage2D:et,compressedTexImage3D:rt,texImage2D:bt,texImage3D:Ft,updateUBOMapping:jt,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:lt,texSubImage2D:tt,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:kt,viewport:Tt,reset:le}}function fl(i,t,e,n){const s=Tm(n);switch(e){case Wl:return i*t;case $l:return i*t;case Yl:return i*t*2;case Wo:return i*t/s.components*s.byteLength;case Xo:return i*t/s.components*s.byteLength;case ql:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case Xl:return i*t*3/s.components*s.byteLength;case Ne:return i*t*4/s.components*s.byteLength;case Yo:return i*t*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $s:case Ys:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case so:case oo:return Math.max(i,16)*Math.max(t,8)/4;case io:case ro:return Math.max(i,8)*Math.max(t,8)/2;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qs:case To:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Co:case Ro:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(i){switch(i){case En:case Hl:return{byteLength:1,components:1};case is:case Gl:case os:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case Qn:case Ho:case cn:return{byteLength:4,components:1};case Vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wm(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,d=new WeakMap;let u;const m=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,A){return f?new OffscreenCanvas(L,A):Ks("canvas")}function _(L,A,$){let et=1;const rt=At(L);if((rt.width>$||rt.height>$)&&(et=$/Math.max(rt.width,rt.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const tt=Math.floor(et*rt.width),Dt=Math.floor(et*rt.height);u===void 0&&(u=g(tt,Dt));const _t=A?g(tt,Dt):u;return _t.width=tt,_t.height=Dt,_t.getContext("2d").drawImage(L,0,0,tt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Dt+")."),_t}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function p(L){return L.generateMipmaps}function h(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,A,$,et,rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let tt=A;if(A===i.RED&&($===i.FLOAT&&(tt=i.R32F),$===i.HALF_FLOAT&&(tt=i.R16F),$===i.UNSIGNED_BYTE&&(tt=i.R8)),A===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.R8UI),$===i.UNSIGNED_SHORT&&(tt=i.R16UI),$===i.UNSIGNED_INT&&(tt=i.R32UI),$===i.BYTE&&(tt=i.R8I),$===i.SHORT&&(tt=i.R16I),$===i.INT&&(tt=i.R32I)),A===i.RG&&($===i.FLOAT&&(tt=i.RG32F),$===i.HALF_FLOAT&&(tt=i.RG16F),$===i.UNSIGNED_BYTE&&(tt=i.RG8)),A===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RG8UI),$===i.UNSIGNED_SHORT&&(tt=i.RG16UI),$===i.UNSIGNED_INT&&(tt=i.RG32UI),$===i.BYTE&&(tt=i.RG8I),$===i.SHORT&&(tt=i.RG16I),$===i.INT&&(tt=i.RG32I)),A===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),$===i.UNSIGNED_INT&&(tt=i.RGB32UI),$===i.BYTE&&(tt=i.RGB8I),$===i.SHORT&&(tt=i.RGB16I),$===i.INT&&(tt=i.RGB32I)),A===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),$===i.UNSIGNED_INT&&(tt=i.RGBA32UI),$===i.BYTE&&(tt=i.RGBA8I),$===i.SHORT&&(tt=i.RGBA16I),$===i.INT&&(tt=i.RGBA32I)),A===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),A===i.RGBA){const Dt=rt?ir:Jt.getTransfer(et);$===i.FLOAT&&(tt=i.RGBA32F),$===i.HALF_FLOAT&&(tt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(tt=Dt===se?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(L,A){let $;return L?A===null||A===Qn||A===Di?$=i.DEPTH24_STENCIL8:A===cn?$=i.DEPTH32F_STENCIL8:A===is&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qn||A===Di?$=i.DEPTH_COMPONENT24:A===cn?$=i.DEPTH_COMPONENT32F:A===is&&($=i.DEPTH_COMPONENT16),$}function T(L,A){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==ye&&L.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function b(L){const A=L.target;A.removeEventListener("dispose",b),w(A),A.isVideoTexture&&d.delete(A)}function v(L){const A=L.target;A.removeEventListener("dispose",v),S(A)}function w(L){const A=n.get(L);if(A.__webglInit===void 0)return;const $=L.source,et=m.get($);if(et){const rt=et[A.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&E(L),Object.keys(et).length===0&&m.delete($)}n.remove(L)}function E(L){const A=n.get(L);i.deleteTexture(A.__webglTexture);const $=L.source,et=m.get($);delete et[A.__cacheKey],o.memory.textures--}function S(L){const A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let rt=0;rt<A.__webglFramebuffer[et].length;rt++)i.deleteFramebuffer(A.__webglFramebuffer[et][rt]);else i.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)i.deleteFramebuffer(A.__webglFramebuffer[et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=L.textures;for(let et=0,rt=$.length;et<rt;et++){const tt=n.get($[et]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove($[et])}n.remove(L)}let C=0;function P(){C=0}function D(){const L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function I(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function N(L,A){const $=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){const et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X($,L,A);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+A)}function W(L,A){const $=n.get(L);if(L.version>0&&$.__version!==L.version){X($,L,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+A)}function V(L,A){const $=n.get(L);if(L.version>0&&$.__version!==L.version){X($,L,A);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+A)}function B(L,A){const $=n.get(L);if(L.version>0&&$.__version!==L.version){J($,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+A)}const U={[ns]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[no]:i.MIRRORED_REPEAT},O={[ye]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[ds]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[cr]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},j={[mh]:i.NEVER,[Sh]:i.ALWAYS,[gh]:i.LESS,[Zl]:i.LEQUAL,[_h]:i.EQUAL,[vh]:i.GEQUAL,[xh]:i.GREATER,[Mh]:i.NOTEQUAL};function Q(L,A){if(A.type===cn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===en||A.magFilter===cr||A.magFilter===ds||A.magFilter===Un||A.minFilter===en||A.minFilter===cr||A.minFilter===ds||A.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,U[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,U[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,U[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,O[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,O[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ye||A.minFilter!==ds&&A.minFilter!==Un||A.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function yt(L,A){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",b));const et=A.source;let rt=m.get(et);rt===void 0&&(rt={},m.set(et,rt));const tt=I(A);if(tt!==L.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[tt].usedTimes++;const Dt=rt[L.__cacheKey];Dt!==void 0&&(rt[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&E(A)),L.__cacheKey=tt,L.__webglTexture=rt[tt].texture}return $}function X(L,A,$){let et=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(et=i.TEXTURE_3D);const rt=yt(L,A),tt=A.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+$);const Dt=n.get(tt);if(tt.version!==Dt.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);const _t=Jt.getPrimaries(Jt.workingColorSpace),Et=A.colorSpace===Dn?null:Jt.getPrimaries(A.colorSpace),Kt=A.colorSpace===Dn||_t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let lt=_(A.image,!1,s.maxTextureSize);lt=Yt(A,lt);const bt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type);let kt=y(A.internalFormat,bt,Ft,A.colorSpace,A.isVideoTexture);Q(et,A);let Tt;const jt=A.mipmaps,Xt=A.isVideoTexture!==!0,le=Dt.__version===void 0||rt===!0,k=tt.dataReady,gt=T(A,lt);if(A.isDepthTexture)kt=x(A.format===Ui,A.type),le&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,kt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,bt,Ft,null));else if(A.isDataTexture)if(jt.length>0){Xt&&le&&e.texStorage2D(i.TEXTURE_2D,gt,kt,jt[0].width,jt[0].height);for(let K=0,st=jt.length;K<st;K++)Tt=jt[K],Xt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt.width,Tt.height,bt,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,K,kt,Tt.width,Tt.height,0,bt,Ft,Tt.data);A.generateMipmaps=!1}else Xt?(le&&e.texStorage2D(i.TEXTURE_2D,gt,kt,lt.width,lt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,bt,Ft,lt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,lt.width,lt.height,0,bt,Ft,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Xt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,kt,jt[0].width,jt[0].height,lt.depth);for(let K=0,st=jt.length;K<st;K++)if(Tt=jt[K],A.format!==Ne)if(bt!==null)if(Xt){if(k)if(A.layerUpdates.size>0){const vt=fl(Tt.width,Tt.height,A.format,A.type);for(const xt of A.layerUpdates){const Gt=Tt.data.subarray(xt*vt/Tt.data.BYTES_PER_ELEMENT,(xt+1)*vt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,xt,Tt.width,Tt.height,1,bt,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,lt.depth,bt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,kt,Tt.width,Tt.height,lt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,lt.depth,bt,Ft,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,kt,Tt.width,Tt.height,lt.depth,0,bt,Ft,Tt.data)}else{Xt&&le&&e.texStorage2D(i.TEXTURE_2D,gt,kt,jt[0].width,jt[0].height);for(let K=0,st=jt.length;K<st;K++)Tt=jt[K],A.format!==Ne?bt!==null?Xt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Tt.width,Tt.height,bt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt.width,Tt.height,bt,Ft,Tt.data):e.texImage2D(i.TEXTURE_2D,K,kt,Tt.width,Tt.height,0,bt,Ft,Tt.data)}else if(A.isDataArrayTexture)if(Xt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,kt,lt.width,lt.height,lt.depth),k)if(A.layerUpdates.size>0){const K=fl(lt.width,lt.height,A.format,A.type);for(const st of A.layerUpdates){const vt=lt.data.subarray(st*K/lt.data.BYTES_PER_ELEMENT,(st+1)*K/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,lt.width,lt.height,1,bt,Ft,vt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,bt,Ft,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,lt.width,lt.height,lt.depth,0,bt,Ft,lt.data);else if(A.isData3DTexture)Xt?(le&&e.texStorage3D(i.TEXTURE_3D,gt,kt,lt.width,lt.height,lt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,bt,Ft,lt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,lt.width,lt.height,lt.depth,0,bt,Ft,lt.data);else if(A.isFramebufferTexture){if(le)if(Xt)e.texStorage2D(i.TEXTURE_2D,gt,kt,lt.width,lt.height);else{let K=lt.width,st=lt.height;for(let vt=0;vt<gt;vt++)e.texImage2D(i.TEXTURE_2D,vt,kt,K,st,0,bt,Ft,null),K>>=1,st>>=1}}else if(jt.length>0){if(Xt&&le){const K=At(jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,kt,K.width,K.height)}for(let K=0,st=jt.length;K<st;K++)Tt=jt[K],Xt?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,bt,Ft,Tt):e.texImage2D(i.TEXTURE_2D,K,kt,bt,Ft,Tt);A.generateMipmaps=!1}else if(Xt){if(le){const K=At(lt);e.texStorage2D(i.TEXTURE_2D,gt,kt,K.width,K.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ft,lt)}else e.texImage2D(i.TEXTURE_2D,0,kt,bt,Ft,lt);p(A)&&h(et),Dt.__version=tt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function J(L,A,$){if(A.image.length!==6)return;const et=yt(L,A),rt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);const tt=n.get(rt);if(rt.version!==tt.__version||et===!0){e.activeTexture(i.TEXTURE0+$);const Dt=Jt.getPrimaries(Jt.workingColorSpace),_t=A.colorSpace===Dn?null:Jt.getPrimaries(A.colorSpace),Et=A.colorSpace===Dn||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Kt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,bt=[];for(let st=0;st<6;st++)!Kt&&!lt?bt[st]=_(A.image[st],!0,s.maxCubemapSize):bt[st]=lt?A.image[st].image:A.image[st],bt[st]=Yt(A,bt[st]);const Ft=bt[0],kt=r.convert(A.format,A.colorSpace),Tt=r.convert(A.type),jt=y(A.internalFormat,kt,Tt,A.colorSpace),Xt=A.isVideoTexture!==!0,le=tt.__version===void 0||et===!0,k=rt.dataReady;let gt=T(A,Ft);Q(i.TEXTURE_CUBE_MAP,A);let K;if(Kt){Xt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,jt,Ft.width,Ft.height);for(let st=0;st<6;st++){K=bt[st].mipmaps;for(let vt=0;vt<K.length;vt++){const xt=K[vt];A.format!==Ne?kt!==null?Xt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,xt.width,xt.height,kt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,jt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,0,0,xt.width,xt.height,kt,Tt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt,jt,xt.width,xt.height,0,kt,Tt,xt.data)}}}else{if(K=A.mipmaps,Xt&&le){K.length>0&&gt++;const st=At(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,jt,st.width,st.height)}for(let st=0;st<6;st++)if(lt){Xt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,bt[st].width,bt[st].height,kt,Tt,bt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,bt[st].width,bt[st].height,0,kt,Tt,bt[st].data);for(let vt=0;vt<K.length;vt++){const Gt=K[vt].image[st].image;Xt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,Gt.width,Gt.height,kt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,jt,Gt.width,Gt.height,0,kt,Tt,Gt.data)}}else{Xt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,kt,Tt,bt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,jt,kt,Tt,bt[st]);for(let vt=0;vt<K.length;vt++){const xt=K[vt];Xt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,0,0,kt,Tt,xt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,vt+1,jt,kt,Tt,xt.image[st])}}}p(A)&&h(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function at(L,A,$,et,rt,tt){const Dt=r.convert($.format,$.colorSpace),_t=r.convert($.type),Et=y($.internalFormat,Dt,_t,$.colorSpace),Kt=n.get(A),lt=n.get($);if(lt.__renderTarget=A,!Kt.__hasExternalTextures){const bt=Math.max(1,A.width>>tt),Ft=Math.max(1,A.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Et,bt,Ft,A.depth,0,Dt,_t,null):e.texImage2D(rt,tt,Et,bt,Ft,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,rt,lt.__webglTexture,0,ct(A)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,rt,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(L,A,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){const et=A.depthTexture,rt=et&&et.isDepthTexture?et.type:null,tt=x(A.stencilBuffer,rt),Dt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=ct(A);Bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,tt,A.width,A.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,tt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,L)}else{const et=A.textures;for(let rt=0;rt<et.length;rt++){const tt=et[rt],Dt=r.convert(tt.format,tt.colorSpace),_t=r.convert(tt.type),Et=y(tt.internalFormat,Dt,_t,tt.colorSpace),Kt=ct(A);$&&Bt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Et,A.width,A.height):Bt(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(A.depthTexture);et.__renderTarget=A,(!et.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);const rt=et.__webglTexture,tt=ct(A);if(A.depthTexture.format===Ai)Bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(A.depthTexture.format===Ui)Bt(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function dt(L){const A=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const et=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),et){const rt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,et.removeEventListener("dispose",rt)};et.addEventListener("dispose",rt),A.__depthDisposeCallback=rt}A.__boundDepthTexture=et}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ft(A.__webglFramebuffer,L)}else if($){A.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[et]),A.__webglDepthbuffer[et]===void 0)A.__webglDepthbuffer[et]=i.createRenderbuffer(),ot(A.__webglDepthbuffer[et],L,!1);else{const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=A.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ot(A.__webglDepthbuffer,L,!1);else{const et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(L,A,$){const et=n.get(L);A!==void 0&&at(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&dt(L)}function zt(L){const A=L.texture,$=n.get(L),et=n.get(A);L.addEventListener("dispose",v);const rt=L.textures,tt=L.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=A.version,o.memory.textures++),tt){$.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[_t]=[];for(let Et=0;Et<A.mipmaps.length;Et++)$.__webglFramebuffer[_t][Et]=i.createFramebuffer()}else $.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let _t=0;_t<A.mipmaps.length;_t++)$.__webglFramebuffer[_t]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,Et=rt.length;_t<Et;_t++){const Kt=n.get(rt[_t]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Bt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let _t=0;_t<rt.length;_t++){const Et=rt[_t];$.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[_t]);const Kt=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),bt=y(Et.internalFormat,Kt,lt,Et.colorSpace,L.isXRRenderTarget===!0),Ft=ct(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,bt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,$.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ot($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Q(i.TEXTURE_CUBE_MAP,A);for(let _t=0;_t<6;_t++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)at($.__webglFramebuffer[_t][Et],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else at($.__webglFramebuffer[_t],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(A)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,Et=rt.length;_t<Et;_t++){const Kt=rt[_t],lt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),Q(i.TEXTURE_2D,Kt),at($.__webglFramebuffer,L,Kt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),p(Kt)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_t=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,et.__webglTexture),Q(_t,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)at($.__webglFramebuffer[Et],L,A,i.COLOR_ATTACHMENT0,_t,Et);else at($.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,_t,0);p(A)&&h(_t),e.unbindTexture()}L.depthBuffer&&dt(L)}function Ot(L){const A=L.textures;for(let $=0,et=A.length;$<et;$++){const rt=A[$];if(p(rt)){const tt=M(L),Dt=n.get(rt).__webglTexture;e.bindTexture(tt,Dt),h(tt),e.unbindTexture()}}}const qt=[],F=[];function ut(L){if(L.samples>0){if(Bt(L)===!1){const A=L.textures,$=L.width,et=L.height;let rt=i.COLOR_BUFFER_BIT;const tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(L),_t=A.length>1;if(_t)for(let Et=0;Et<A.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<A.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Kt=n.get(A[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,$,et,0,0,$,et,rt,i.NEAREST),l===!0&&(qt.length=0,F.length=0,qt.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(qt.push(tt),F.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Et=0;Et<A.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Kt=n.get(A[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ct(L){return Math.min(s.maxSamples,L.samples)}function Bt(L){const A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(L){const A=o.render.frame;d.get(L)!==A&&(d.set(L,A),L.update())}function Yt(L,A){const $=L.colorSpace,et=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Oi&&$!==Dn&&(Jt.getTransfer($)===se?(et!==Ne||rt!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function At(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=W,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Rt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Bt}function Am(i,t){function e(n,s=Dn){let r;const o=Jt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Go)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===os)return i.HALF_FLOAT;if(n===Wl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===Ne)return i.RGBA;if(n===$l)return i.LUMINANCE;if(n===Yl)return i.LUMINANCE_ALPHA;if(n===Ai)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===ql)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Yo)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===$s||n===Ys)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===lo)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===Mo||n===vo||n===So||n===yo||n===Eo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===To||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qs)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===Ao||n===Co||n===Ro)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Cm extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class vn extends ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rm={type:"move"};class Or{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),h=this._getHandJoint(c,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=d.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Pm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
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

}`;class Lm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ce,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:Pm,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dm extends ii{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,m=null,f=null,g=null;const _=new Lm,p=e.getContextAttributes();let h=null,M=null;const y=[],x=[],T=new Nt;let b=null;const v=new We;v.viewport=new pe;const w=new We;w.viewport=new pe;const E=[v,w],S=new Cm;let C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=y[X];return J===void 0&&(J=new Or,y[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=y[X];return J===void 0&&(J=new Or,y[X]=J),J.getGripSpace()},this.getHand=function(X){let J=y[X];return J===void 0&&(J=new Or,y[X]=J),J.getHandSpace()};function D(X){const J=x.indexOf(X.inputSource);if(J===-1)return;const at=y[J];at!==void 0&&(at.update(X.inputSource,X.frame,c||o),at.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",N);for(let X=0;X<y.length;X++){const J=x[X];J!==null&&(x[X]=null,y[X].disconnect(J))}C=null,P=null,_.reset(),t.setRenderTarget(h),f=null,m=null,u=null,s=null,M=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",I),s.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ti(f.framebufferWidth,f.framebufferHeight,{format:Ne,type:En,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,at=null,ot=null;p.depth&&(ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?Ui:Ai,at=p.stencil?Di:Qn);const ft={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};u=new XRWebGLBinding(s,e),m=u.createProjectionLayer(ft),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new ti(m.textureWidth,m.textureHeight,{format:Ne,type:En,depthTexture:new lc(m.textureWidth,m.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(X){for(let J=0;J<X.removed.length;J++){const at=X.removed[J],ot=x.indexOf(at);ot>=0&&(x[ot]=null,y[ot].disconnect(at))}for(let J=0;J<X.added.length;J++){const at=X.added[J];let ot=x.indexOf(at);if(ot===-1){for(let dt=0;dt<y.length;dt++)if(dt>=x.length){x.push(at),ot=dt;break}else if(x[dt]===null){x[dt]=at,ot=dt;break}if(ot===-1)break}const ft=y[ot];ft&&ft.connect(at)}}const W=new z,V=new z;function B(X,J,at){W.setFromMatrixPosition(J.matrixWorld),V.setFromMatrixPosition(at.matrixWorld);const ot=W.distanceTo(V),ft=J.projectionMatrix.elements,dt=at.projectionMatrix.elements,Rt=ft[14]/(ft[10]-1),zt=ft[14]/(ft[10]+1),Ot=(ft[9]+1)/ft[5],qt=(ft[9]-1)/ft[5],F=(ft[8]-1)/ft[0],ut=(dt[8]+1)/dt[0],ct=Rt*F,Bt=Rt*ut,wt=ot/(-F+ut),Yt=wt*-F;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Yt),X.translateZ(wt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ft[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const At=Rt+wt,L=zt+wt,A=ct-Yt,$=Bt+(ot-Yt),et=Ot*zt/L*At,rt=qt*zt/L*At;X.projectionMatrix.makePerspective(A,$,et,rt,At,L),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function U(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,at=X.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(at=_.depthFar)),S.near=w.near=v.near=J,S.far=w.far=v.far=at,(C!==S.near||P!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,P=S.far),v.layers.mask=X.layers.mask|2,w.layers.mask=X.layers.mask|4,S.layers.mask=v.layers.mask|w.layers.mask;const ot=X.parent,ft=S.cameras;U(S,ot);for(let dt=0;dt<ft.length;dt++)U(ft[dt],ot);ft.length===2?B(S,v,w):S.projectionMatrix.copy(v.projectionMatrix),O(X,S,ot)};function O(X,J,at){at===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(at.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Po*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(X){l=X,m!==null&&(m.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let j=null;function Q(X,J){if(d=J.getViewerPose(c||o),g=J,d!==null){const at=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ot=!1;at.length!==S.cameras.length&&(S.cameras.length=0,ot=!0);for(let dt=0;dt<at.length;dt++){const Rt=at[dt];let zt=null;if(f!==null)zt=f.getViewport(Rt);else{const qt=u.getViewSubImage(m,Rt);zt=qt.viewport,dt===0&&(t.setRenderTargetTextures(M,qt.colorTexture,m.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(M))}let Ot=E[dt];Ot===void 0&&(Ot=new We,Ot.layers.enable(dt),Ot.viewport=new pe,E[dt]=Ot),Ot.matrix.fromArray(Rt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Rt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(zt.x,zt.y,zt.width,zt.height),dt===0&&(S.matrix.copy(Ot.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),ot===!0&&S.cameras.push(Ot)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")){const dt=u.getDepthInformation(at[0]);dt&&dt.isValid&&dt.texture&&_.init(t,dt,s.renderState)}}for(let at=0;at<y.length;at++){const ot=x[at],ft=y[at];ot!==null&&ft!==void 0&&ft.update(ot,J,c||o)}j&&j(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const yt=new oc;yt.setAnimationLoop(Q),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}}const Yn=new nn,Um=new oe;function Nm(i,t){function e(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,ic(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,M,y,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),u(p,h)):h.isMeshPhongMaterial?(r(p,h),d(p,h)):h.isMeshStandardMaterial?(r(p,h),m(p,h),h.isMeshPhysicalMaterial&&f(p,h,x)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,M,y):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,e(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Fe&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,e(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Fe&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,e(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,e(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const M=t.get(h),y=M.envMap,x=M.envMapRotation;y&&(p.envMap.value=y,Yn.copy(x),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),p.envMapRotation.value.setFromMatrix4(Um.makeRotationFromEuler(Yn)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,M,y){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*M,p.scale.value=y*.5,h.map&&(p.map.value=h.map,e(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,e(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,e(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function u(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function m(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function f(p,h,M){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fe&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const M=t.get(h).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fm(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){const x=y.program;n.uniformBlockBinding(M,x)}function c(M,y){let x=s[M.id];x===void 0&&(g(M),x=d(M),s[M.id]=x,M.addEventListener("dispose",p));const T=y.program;n.updateUBOMapping(M,T);const b=t.render.frame;r[M.id]!==b&&(m(M),r[M.id]=b)}function d(M){const y=u();M.__bindingPointIndex=y;const x=i.createBuffer(),T=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){const y=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,v=x.length;b<v;b++){const w=Array.isArray(x[b])?x[b]:[x[b]];for(let E=0,S=w.length;E<S;E++){const C=w[E];if(f(C,b,E,T)===!0){const P=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let N=0;N<D.length;N++){const W=D[N],V=_(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,P+I,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,y,x,T){const b=M.value,v=y+"_"+x;if(T[v]===void 0)return typeof b=="number"||typeof b=="boolean"?T[v]=b:T[v]=b.clone(),!0;{const w=T[v];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return T[v]=b,!0}else if(w.equals(b)===!1)return w.copy(b),!0}return!1}function g(M){const y=M.uniforms;let x=0;const T=16;for(let v=0,w=y.length;v<w;v++){const E=Array.isArray(y[v])?y[v]:[y[v]];for(let S=0,C=E.length;S<C;S++){const P=E[S],D=Array.isArray(P.value)?P.value:[P.value];for(let I=0,N=D.length;I<N;I++){const W=D[I],V=_(W),B=x%T,U=B%V.boundary,O=B+U;x+=U,O!==0&&T-O<V.storage&&(x+=T-O),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=V.storage}}}const b=x%T;return b>0&&(x+=T-b),M.__size=x,M.__cache={},this}function _(M){const y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){const y=M.target;y.removeEventListener("dispose",p);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function h(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class Om{constructor(t={}){const{canvas:e=bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Fn,this.toneMappingExposure=1;const x=this;let T=!1,b=0,v=0,w=null,E=-1,S=null;const C=new pe,P=new pe;let D=null;const I=new it(0);let N=0,W=e.width,V=e.height,B=1,U=null,O=null;const j=new pe(0,0,W,V),Q=new pe(0,0,W,V);let yt=!1;const X=new Zo;let J=!1,at=!1;const ot=new oe,ft=new oe,dt=new z,Rt=new pe,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function qt(){return w===null?B:1}let F=n;function ut(R,H){return e.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zo}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){const H="webgl2";if(F=ut(H,R),F===null)throw ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ct,Bt,wt,Yt,At,L,A,$,et,rt,tt,Dt,_t,Et,Kt,lt,bt,Ft,kt,Tt,jt,Xt,le,k;function gt(){ct=new Gf(F),ct.init(),Xt=new Am(F,ct),Bt=new Ff(F,ct,t,Xt),wt=new bm(F,ct),Bt.reverseDepthBuffer&&m&&wt.buffers.depth.setReversed(!0),Yt=new Xf(F),At=new cm,L=new wm(F,ct,wt,At,Bt,Xt,Yt),A=new Bf(x),$=new Hf(x),et=new Kh(F),le=new Uf(F,et),rt=new Vf(F,et,Yt,le),tt=new Yf(F,rt,et,Yt),kt=new $f(F,Bt,L),lt=new Of(At),Dt=new lm(x,A,$,ct,Bt,le,lt),_t=new Nm(x,At),Et=new um,Kt=new _m(ct),Ft=new Df(x,A,$,wt,tt,f,l),bt=new ym(x,tt,Bt),k=new Fm(F,Yt,Bt,wt),Tt=new Nf(F,ct,Yt),jt=new Wf(F,ct,Yt),Yt.programs=Dt.programs,x.capabilities=Bt,x.extensions=ct,x.properties=At,x.renderLists=Et,x.shadowMap=bt,x.state=wt,x.info=Yt}gt();const K=new Dm(x,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=ct.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ct.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(W,V,!1))},this.getSize=function(R){return R.set(W,V)},this.setSize=function(R,H,Y=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=R,V=H,e.width=Math.floor(R*B),e.height=Math.floor(H*B),Y===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(W*B,V*B).floor()},this.setDrawingBufferSize=function(R,H,Y){W=R,V=H,B=Y,e.width=Math.floor(R*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(j)},this.setViewport=function(R,H,Y,q){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,H,Y,q),wt.viewport(C.copy(j).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,H,Y,q){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,H,Y,q),wt.scissor(P.copy(Q).multiplyScalar(B).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(R){wt.setScissorTest(yt=R)},this.setOpaqueSort=function(R){U=R},this.setTransparentSort=function(R){O=R},this.getClearColor=function(R){return R.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(R=!0,H=!0,Y=!0){let q=0;if(R){let G=!1;if(w!==null){const ht=w.texture.format;G=ht===Yo||ht===$o||ht===Xo}if(G){const ht=w.texture.type,Mt=ht===En||ht===Qn||ht===is||ht===Di||ht===Go||ht===Vo,Pt=Ft.getClearColor(),It=Ft.getClearAlpha(),Ht=Pt.r,Vt=Pt.g,Lt=Pt.b;Mt?(g[0]=Ht,g[1]=Vt,g[2]=Lt,g[3]=It,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ht,_[1]=Vt,_[2]=Lt,_[3]=It,F.clearBufferiv(F.COLOR,0,_))}else q|=F.COLOR_BUFFER_BIT}H&&(q|=F.DEPTH_BUFFER_BIT),Y&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Et.dispose(),Kt.dispose(),At.dispose(),A.dispose(),$.dispose(),tt.dispose(),le.dispose(),k.dispose(),Dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",ca),K.removeEventListener("sessionend",ha),Hn.stop()};function st(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=Yt.autoReset,H=bt.enabled,Y=bt.autoUpdate,q=bt.needsUpdate,G=bt.type;gt(),Yt.autoReset=R,bt.enabled=H,bt.autoUpdate=Y,bt.needsUpdate=q,bt.type=G}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Gt(R){const H=R.target;H.removeEventListener("dispose",Gt),de(H)}function de(R){Ee(R),At.remove(R)}function Ee(R){const H=At.get(R).programs;H!==void 0&&(H.forEach(function(Y){Dt.releaseProgram(Y)}),R.isShaderMaterial&&Dt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Y,q,G,ht){H===null&&(H=zt);const Mt=G.isMesh&&G.matrixWorld.determinant()<0,Pt=Uc(R,H,Y,q,G);wt.setMaterial(q,Mt);let It=Y.index,Ht=1;if(q.wireframe===!0){if(It=rt.getWireframeAttribute(Y),It===void 0)return;Ht=2}const Vt=Y.drawRange,Lt=Y.attributes.position;let Qt=Vt.start*Ht,ce=(Vt.start+Vt.count)*Ht;ht!==null&&(Qt=Math.max(Qt,ht.start*Ht),ce=Math.min(ce,(ht.start+ht.count)*Ht)),It!==null?(Qt=Math.max(Qt,0),ce=Math.min(ce,It.count)):Lt!=null&&(Qt=Math.max(Qt,0),ce=Math.min(ce,Lt.count));const he=ce-Qt;if(he<0||he===1/0)return;le.setup(G,q,Pt,Y,It);let Le,ee=Tt;if(It!==null&&(Le=et.get(It),ee=jt,ee.setIndex(Le)),G.isMesh)q.wireframe===!0?(wt.setLineWidth(q.wireframeLinewidth*qt()),ee.setMode(F.LINES)):ee.setMode(F.TRIANGLES);else if(G.isLine){let Ut=q.linewidth;Ut===void 0&&(Ut=1),wt.setLineWidth(Ut*qt()),G.isLineSegments?ee.setMode(F.LINES):G.isLineLoop?ee.setMode(F.LINE_LOOP):ee.setMode(F.LINE_STRIP)}else G.isPoints?ee.setMode(F.POINTS):G.isSprite&&ee.setMode(F.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ee.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ut=G._multiDrawStarts,dn=G._multiDrawCounts,ne=G._multiDrawCount,Ze=It?et.get(It).bytesPerElement:1,oi=At.get(q).currentProgram.getUniforms();for(let Be=0;Be<ne;Be++)oi.setValue(F,"_gl_DrawID",Be),ee.render(Ut[Be]/Ze,dn[Be])}else if(G.isInstancedMesh)ee.renderInstances(Qt,he,G.count);else if(Y.isInstancedBufferGeometry){const Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,dn=Math.min(Y.instanceCount,Ut);ee.renderInstances(Qt,he,dn)}else ee.render(Qt,he)};function ie(R,H,Y){R.transparent===!0&&R.side===Xe&&R.forceSinglePass===!1?(R.side=Fe,R.needsUpdate=!0,us(R,H,Y),R.side=Bn,R.needsUpdate=!0,us(R,H,Y),R.side=Xe):us(R,H,Y)}this.compile=function(R,H,Y=null){Y===null&&(Y=R),h=Kt.get(Y),h.init(H),y.push(h),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),R!==Y&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();const q=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const ht=G.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const Pt=ht[Mt];ie(Pt,Y,G),q.add(Pt)}else ie(ht,Y,G),q.add(ht)}),y.pop(),h=null,q},this.compileAsync=function(R,H,Y=null){const q=this.compile(R,H,Y);return new Promise(G=>{function ht(){if(q.forEach(function(Mt){At.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){G(R);return}setTimeout(ht,10)}ct.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let je=null;function un(R){je&&je(R)}function ca(){Hn.stop()}function ha(){Hn.start()}const Hn=new oc;Hn.setAnimationLoop(un),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(R){je=R,K.setAnimationLoop(R),R===null?Hn.stop():Hn.start()},K.addEventListener("sessionstart",ca),K.addEventListener("sessionend",ha),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(H),H=K.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,H,w),h=Kt.get(R,y.length),h.init(H),y.push(h),ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),X.setFromProjectionMatrix(ft),at=this.localClippingEnabled,J=lt.init(this.clippingPlanes,at),p=Et.get(R,M.length),p.init(),M.push(p),K.enabled===!0&&K.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&lr(ht,H,-1/0,x.sortObjects)}lr(R,H,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(U,O),Ot=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Ot&&Ft.addToRenderList(p,R),this.info.render.frame++,J===!0&&lt.beginShadows();const Y=h.state.shadowsArray;bt.render(Y,R,H),J===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,G=p.transmissive;if(h.setupLights(),H.isArrayCamera){const ht=H.cameras;if(G.length>0)for(let Mt=0,Pt=ht.length;Mt<Pt;Mt++){const It=ht[Mt];da(q,G,R,It)}Ot&&Ft.render(R);for(let Mt=0,Pt=ht.length;Mt<Pt;Mt++){const It=ht[Mt];ua(p,R,It,It.viewport)}}else G.length>0&&da(q,G,R,H),Ot&&Ft.render(R),ua(p,R,H);w!==null&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(x,R,H),le.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(h=y[y.length-1],J===!0&&lt.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function lr(R,H,Y,q){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Y=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){q&&Rt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ft);const Mt=tt.update(R),Pt=R.material;Pt.visible&&p.push(R,Mt,Pt,Y,Rt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){const Mt=tt.update(R),Pt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rt.copy(R.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Rt.copy(Mt.boundingSphere.center)),Rt.applyMatrix4(R.matrixWorld).applyMatrix4(ft)),Array.isArray(Pt)){const It=Mt.groups;for(let Ht=0,Vt=It.length;Ht<Vt;Ht++){const Lt=It[Ht],Qt=Pt[Lt.materialIndex];Qt&&Qt.visible&&p.push(R,Mt,Qt,Y,Rt.z,Lt)}}else Pt.visible&&p.push(R,Mt,Pt,Y,Rt.z,null)}}const ht=R.children;for(let Mt=0,Pt=ht.length;Mt<Pt;Mt++)lr(ht[Mt],H,Y,q)}function ua(R,H,Y,q){const G=R.opaque,ht=R.transmissive,Mt=R.transparent;h.setupLightsView(Y),J===!0&&lt.setGlobalState(x.clippingPlanes,Y),q&&wt.viewport(C.copy(q)),G.length>0&&hs(G,H,Y),ht.length>0&&hs(ht,H,Y),Mt.length>0&&hs(Mt,H,Y),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function da(R,H,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new ti(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?os:En,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ht=h.state.transmissionRenderTarget[q.id],Mt=q.viewport||C;ht.setSize(Mt.z,Mt.w);const Pt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(I),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear(),Ot&&Ft.render(Y);const It=x.toneMapping;x.toneMapping=Fn;const Ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),J===!0&&lt.setGlobalState(x.clippingPlanes,q),hs(R,Y,q),L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Lt=0,Qt=H.length;Lt<Qt;Lt++){const ce=H[Lt],he=ce.object,Le=ce.geometry,ee=ce.material,Ut=ce.group;if(ee.side===Xe&&he.layers.test(q.layers)){const dn=ee.side;ee.side=Fe,ee.needsUpdate=!0,fa(he,Y,q,Le,ee,Ut),ee.side=dn,ee.needsUpdate=!0,Vt=!0}}Vt===!0&&(L.updateMultisampleRenderTarget(ht),L.updateRenderTargetMipmap(ht))}x.setRenderTarget(Pt),x.setClearColor(I,N),Ht!==void 0&&(q.viewport=Ht),x.toneMapping=It}function hs(R,H,Y){const q=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ht=R.length;G<ht;G++){const Mt=R[G],Pt=Mt.object,It=Mt.geometry,Ht=q===null?Mt.material:q,Vt=Mt.group;Pt.layers.test(Y.layers)&&fa(Pt,H,Y,It,Ht,Vt)}}function fa(R,H,Y,q,G,ht){R.onBeforeRender(x,H,Y,q,G,ht),R.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(x,H,Y,q,R,ht),G.transparent===!0&&G.side===Xe&&G.forceSinglePass===!1?(G.side=Fe,G.needsUpdate=!0,x.renderBufferDirect(Y,H,q,G,R,ht),G.side=Bn,G.needsUpdate=!0,x.renderBufferDirect(Y,H,q,G,R,ht),G.side=Xe):x.renderBufferDirect(Y,H,q,G,R,ht),R.onAfterRender(x,H,Y,q,G,ht)}function us(R,H,Y){H.isScene!==!0&&(H=zt);const q=At.get(R),G=h.state.lights,ht=h.state.shadowsArray,Mt=G.state.version,Pt=Dt.getParameters(R,G.state,ht,H,Y),It=Dt.getProgramCacheKey(Pt);let Ht=q.programs;q.environment=R.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",Gt),Ht=new Map,q.programs=Ht);let Vt=Ht.get(It);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===Mt)return ma(R,Pt),Vt}else Pt.uniforms=Dt.getUniforms(R),R.onBeforeCompile(Pt,x),Vt=Dt.acquireProgram(Pt,It),Ht.set(It,Vt),q.uniforms=Pt.uniforms;const Lt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=lt.uniform),ma(R,Pt),q.needsLights=Fc(R),q.lightsStateVersion=Mt,q.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function pa(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=js.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function ma(R,H){const Y=At.get(R);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Uc(R,H,Y,q,G){H.isScene!==!0&&(H=zt),L.resetTextureUnits();const ht=H.fog,Mt=q.isMeshStandardMaterial?H.environment:null,Pt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Oi,It=(q.isMeshStandardMaterial?$:A).get(q.envMap||Mt),Ht=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Vt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,ce=!!Y.morphAttributes.color;let he=Fn;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(he=x.toneMapping);const Le=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=Le!==void 0?Le.length:0,Ut=At.get(q),dn=h.state.lights;if(J===!0&&(at===!0||R!==S)){const Ge=R===S&&q.id===E;lt.setState(q,R,Ge)}let ne=!1;q.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==dn.state.version||Ut.outputColorSpace!==Pt||G.isBatchedMesh&&Ut.batching===!1||!G.isBatchedMesh&&Ut.batching===!0||G.isBatchedMesh&&Ut.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ut.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ut.instancing===!1||!G.isInstancedMesh&&Ut.instancing===!0||G.isSkinnedMesh&&Ut.skinning===!1||!G.isSkinnedMesh&&Ut.skinning===!0||G.isInstancedMesh&&Ut.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ut.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ut.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ut.instancingMorph===!1&&G.morphTexture!==null||Ut.envMap!==It||q.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==lt.numPlanes||Ut.numIntersection!==lt.numIntersection)||Ut.vertexAlphas!==Ht||Ut.vertexTangents!==Vt||Ut.morphTargets!==Lt||Ut.morphNormals!==Qt||Ut.morphColors!==ce||Ut.toneMapping!==he||Ut.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ut.__version=q.version);let Ze=Ut.currentProgram;ne===!0&&(Ze=us(q,H,G));let oi=!1,Be=!1,Hi=!1;const ue=Ze.getUniforms(),on=Ut.uniforms;if(wt.useProgram(Ze.program)&&(oi=!0,Be=!0,Hi=!0),q.id!==E&&(E=q.id,Be=!0),oi||S!==R){wt.buffers.depth.getReversed()?(ot.copy(R.projectionMatrix),wh(ot),Ah(ot),ue.setValue(F,"projectionMatrix",ot)):ue.setValue(F,"projectionMatrix",R.projectionMatrix),ue.setValue(F,"viewMatrix",R.matrixWorldInverse);const bn=ue.map.cameraPosition;bn!==void 0&&bn.setValue(F,dt.setFromMatrixPosition(R.matrixWorld)),Bt.logarithmicDepthBuffer&&ue.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,Be=!0,Hi=!0)}if(G.isSkinnedMesh){ue.setOptional(F,G,"bindMatrix"),ue.setOptional(F,G,"bindMatrixInverse");const Ge=G.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ue.setValue(F,"boneTexture",Ge.boneTexture,L))}G.isBatchedMesh&&(ue.setOptional(F,G,"batchingTexture"),ue.setValue(F,"batchingTexture",G._matricesTexture,L),ue.setOptional(F,G,"batchingIdTexture"),ue.setValue(F,"batchingIdTexture",G._indirectTexture,L),ue.setOptional(F,G,"batchingColorTexture"),G._colorsTexture!==null&&ue.setValue(F,"batchingColorTexture",G._colorsTexture,L));const Gi=Y.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&kt.update(G,Y,Ze),(Be||Ut.receiveShadow!==G.receiveShadow)&&(Ut.receiveShadow=G.receiveShadow,ue.setValue(F,"receiveShadow",G.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(on.envMap.value=It,on.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(on.envMapIntensity.value=H.environmentIntensity),Be&&(ue.setValue(F,"toneMappingExposure",x.toneMappingExposure),Ut.needsLights&&Nc(on,Hi),ht&&q.fog===!0&&_t.refreshFogUniforms(on,ht),_t.refreshMaterialUniforms(on,q,B,V,h.state.transmissionRenderTarget[R.id]),js.upload(F,pa(Ut),on,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(js.upload(F,pa(Ut),on,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(F,"center",G.center),ue.setValue(F,"modelViewMatrix",G.modelViewMatrix),ue.setValue(F,"normalMatrix",G.normalMatrix),ue.setValue(F,"modelMatrix",G.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ge=q.uniformsGroups;for(let bn=0,Tn=Ge.length;bn<Tn;bn++){const ga=Ge[bn];k.update(ga,Ze),k.bind(ga,Ze)}}return Ze}function Nc(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Fc(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,H,Y){At.get(R.texture).__webglTexture=H,At.get(R.depthTexture).__webglTexture=Y;const q=At.get(R);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){const Y=At.get(R);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,Y=0){w=R,b=H,v=Y;let q=!0,G=null,ht=!1,Mt=!1;if(R){const It=At.get(R);if(It.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(It.__webglFramebuffer===void 0)L.setupRenderTarget(R);else if(It.__hasExternalTextures)L.rebindTextures(R,At.get(R.texture).__webglTexture,At.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Lt=R.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&At.has(Lt)&&(R.width!==Lt.image.width||R.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(R)}}const Ht=R.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);const Vt=At.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[H])?G=Vt[H][Y]:G=Vt[H],ht=!0):R.samples>0&&L.useMultisampledRTT(R)===!1?G=At.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[Y]:G=Vt,C.copy(R.viewport),P.copy(R.scissor),D=R.scissorTest}else C.copy(j).multiplyScalar(B).floor(),P.copy(Q).multiplyScalar(B).floor(),D=yt;if(wt.bindFramebuffer(F.FRAMEBUFFER,G)&&q&&wt.drawBuffers(R,G),wt.viewport(C),wt.scissor(P),wt.setScissorTest(D),ht){const It=At.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,Y)}else if(Mt){const It=At.get(R.texture),Ht=H||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,Y||0,Ht)}E=-1},this.readRenderTargetPixels=function(R,H,Y,q,G,ht,Mt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){wt.bindFramebuffer(F.FRAMEBUFFER,Pt);try{const It=R.texture,Ht=It.format,Vt=It.type;if(!Bt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-q&&Y>=0&&Y<=R.height-G&&F.readPixels(H,Y,q,G,Xt.convert(Ht),Xt.convert(Vt),ht)}finally{const It=w!==null?At.get(w).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,H,Y,q,G,ht,Mt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=At.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){const It=R.texture,Ht=It.format,Vt=It.type;if(!Bt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-q&&Y>=0&&Y<=R.height-G){wt.bindFramebuffer(F.FRAMEBUFFER,Pt);const Lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(H,Y,q,G,Xt.convert(Ht),Xt.convert(Vt),0);const Qt=w!==null?At.get(w).__webglFramebuffer:null;wt.bindFramebuffer(F.FRAMEBUFFER,Qt);const ce=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Th(F,ce,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.deleteBuffer(Lt),F.deleteSync(ce),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,Y=0){R.isTexture!==!0&&(Ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);const q=Math.pow(2,-Y),G=Math.floor(R.image.width*q),ht=Math.floor(R.image.height*q),Mt=H!==null?H.x:0,Pt=H!==null?H.y:0;L.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Mt,Pt,G,ht),wt.unbindTexture()},this.copyTextureToTexture=function(R,H,Y=null,q=null,G=0){R.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,Y=null);let ht,Mt,Pt,It,Ht,Vt,Lt,Qt,ce;const he=R.isCompressedTexture?R.mipmaps[G]:R.image;Y!==null?(ht=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Pt=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,Ht=Y.min.y,Vt=Y.isBox3?Y.min.z:0):(ht=he.width,Mt=he.height,Pt=he.depth||1,It=0,Ht=0,Vt=0),q!==null?(Lt=q.x,Qt=q.y,ce=q.z):(Lt=0,Qt=0,ce=0);const Le=Xt.convert(H.format),ee=Xt.convert(H.type);let Ut;H.isData3DTexture?(L.setTexture3D(H,0),Ut=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Ut=F.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Ut=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);const dn=F.getParameter(F.UNPACK_ROW_LENGTH),ne=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ze=F.getParameter(F.UNPACK_SKIP_PIXELS),oi=F.getParameter(F.UNPACK_SKIP_ROWS),Be=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,It),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);const Hi=R.isDataArrayTexture||R.isData3DTexture,ue=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const on=At.get(R),Gi=At.get(H),Ge=At.get(on.__renderTarget),bn=At.get(Gi.__renderTarget);wt.bindFramebuffer(F.READ_FRAMEBUFFER,Ge.__webglFramebuffer),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let Tn=0;Tn<Pt;Tn++)Hi&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(R).__webglTexture,G,Vt+Tn),R.isDepthTexture?(ue&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,At.get(H).__webglTexture,G,ce+Tn),F.blitFramebuffer(It,Ht,ht,Mt,Lt,Qt,ht,Mt,F.DEPTH_BUFFER_BIT,F.NEAREST)):ue?F.copyTexSubImage3D(Ut,G,Lt,Qt,ce+Tn,It,Ht,ht,Mt):F.copyTexSubImage2D(Ut,G,Lt,Qt,ce+Tn,It,Ht,ht,Mt);wt.bindFramebuffer(F.READ_FRAMEBUFFER,null),wt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ue?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(Ut,G,Lt,Qt,ce,ht,Mt,Pt,Le,ee,he.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,G,Lt,Qt,ce,ht,Mt,Pt,Le,he.data):F.texSubImage3D(Ut,G,Lt,Qt,ce,ht,Mt,Pt,Le,ee,he):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,G,Lt,Qt,ht,Mt,Le,ee,he.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,G,Lt,Qt,he.width,he.height,Le,he.data):F.texSubImage2D(F.TEXTURE_2D,G,Lt,Qt,ht,Mt,Le,ee,he);F.pixelStorei(F.UNPACK_ROW_LENGTH,dn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ne),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),F.pixelStorei(F.UNPACK_SKIP_ROWS,oi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Be),G===0&&H.generateMipmaps&&F.generateMipmap(Ut),wt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,Y=null,q=null,G=0){return R.isTexture!==!0&&(Ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),Ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,Y,q,G)},this.initRenderTarget=function(R){At.get(R).__webglFramebuffer===void 0&&L.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?L.setTextureCube(R,0):R.isData3DTexture?L.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?L.setTexture2DArray(R,0):L.setTexture2D(R,0),wt.unbindTexture()},this.resetState=function(){b=0,v=0,w=null,wt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Jo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new Jo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Bm extends ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rr extends Ce{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ye,d=ye,u,m){super(null,o,a,l,c,d,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class pl extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Si=new oe,ml=new oe,Ds=[],gl=new si,zm=new oe,qi=new te,ji=new ri;class mt extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),gl.copy(t.boundingBox).applyMatrix4(Si),this.boundingBox.union(gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Si),ji.copy(t.boundingSphere).applyMatrix4(Si),this.boundingSphere.union(ji)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(qi.geometry=this.geometry,qi.material=this.material,qi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ji.copy(this.boundingSphere),ji.applyMatrix4(n),t.ray.intersectsSphere(ji)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Si),ml.multiplyMatrices(n,Si),qi.matrixWorld=ml,qi.raycast(t,Ds);for(let o=0,a=Ds.length;o<a;o++){const l=Ds[o];l.instanceId=r,l.object=this,e.push(l)}Ds.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,Wo,cn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qo extends kn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Js=new z,Qs=new z,_l=new oe,Zi=new ls,Us=new ri,Br=new z,xl=new z;class km extends ae{constructor(t=new Ie,e=new Qo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Js.fromBufferAttribute(e,s-1),Qs.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Js.distanceTo(Qs);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),Us.radius+=r,t.ray.intersectsSphere(Us)===!1)return;_l.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(_l);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,m=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const h=d.getX(_),M=d.getX(_+1),y=Ns(this,t,Zi,l,h,M);y&&e.push(y)}if(this.isLineLoop){const _=d.getX(g-1),p=d.getX(f),h=Ns(this,t,Zi,l,_,p);h&&e.push(h)}}else{const f=Math.max(0,o.start),g=Math.min(m.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=c){const h=Ns(this,t,Zi,l,_,_+1);h&&e.push(h)}if(this.isLineLoop){const _=Ns(this,t,Zi,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ns(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Js.fromBufferAttribute(o,s),Qs.fromBufferAttribute(o,r),e.distanceSqToSegment(Js,Qs,Br,xl)>n)return;Br.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Br);if(!(l<t.near||l>t.far))return{distance:l,point:xl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Ml=new z,vl=new z;class fc extends km{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ml.fromBufferAttribute(e,s),vl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ml.distanceTo(vl);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class pc extends kn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sl=new oe,Lo=new ls,Fs=new ri,Os=new z;class Hm extends ae{constructor(t=new Ie,e=new pc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Fs.radius+=r,t.ray.intersectsSphere(Fs)===!1)return;Sl.copy(s).invert(),Lo.copy(t.ray).applyMatrix4(Sl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const m=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=m,_=f;g<_;g++){const p=c.getX(g);Os.fromBufferAttribute(u,p),yl(Os,p,l,s,t,e,this)}}else{const m=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=m,_=f;g<_;g++)Os.fromBufferAttribute(u,g),yl(Os,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yl(i,t,e,n,s,r,o){const a=Lo.distanceSqToPoint(i);if(a<e){const l=new z;Lo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ta extends Ce{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fe extends Ie{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],m=[],f=[];let g=0;const _=[],p=n/2;let h=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(m,3)),this.setAttribute("uv",new me(f,2));function M(){const x=new z,T=new z;let b=0;const v=(e-t)/n;for(let w=0;w<=r;w++){const E=[],S=w/r,C=S*(e-t)+t;for(let P=0;P<=s;P++){const D=P/s,I=D*l+a,N=Math.sin(I),W=Math.cos(I);T.x=C*N,T.y=-S*n+p,T.z=C*W,u.push(T.x,T.y,T.z),x.set(N,v,W).normalize(),m.push(x.x,x.y,x.z),f.push(D,1-S),E.push(g++)}_.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){const S=_[E][w],C=_[E+1][w],P=_[E+1][w+1],D=_[E][w+1];(t>0||E!==0)&&(d.push(S,C,D),b+=3),(e>0||E!==r-1)&&(d.push(C,P,D),b+=3)}c.addGroup(h,b,0),h+=b}function y(x){const T=g,b=new Nt,v=new z;let w=0;const E=x===!0?t:e,S=x===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,p*S,0),m.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let P=0;P<=s;P++){const I=P/s*l+a,N=Math.cos(I),W=Math.sin(I);v.x=E*W,v.y=p*S,v.z=E*N,u.push(v.x,v.y,v.z),m.push(0,S,0),b.x=N*.5+.5,b.y=W*.5*S+.5,f.push(b.x,b.y),g++}for(let P=0;P<s;P++){const D=T+P,I=C+P;x===!0?d.push(I,I+1,D):d.push(I+1,I,D),w+=3}c.addGroup(h,w,x===!0?1:2),h+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ea extends fe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ea(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class na extends Ie{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new z,x=new z,T=new z;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],x),f(e[b+2],T),l(y,x,T,M)}function l(M,y,x,T){const b=T+1,v=[];for(let w=0;w<=b;w++){v[w]=[];const E=M.clone().lerp(x,w/b),S=y.clone().lerp(x,w/b),C=b-w;for(let P=0;P<=C;P++)P===0&&w===b?v[w][P]=E:v[w][P]=E.clone().lerp(S,P/C)}for(let w=0;w<b;w++)for(let E=0;E<2*(b-w)-1;E++){const S=Math.floor(E/2);E%2===0?(m(v[w][S+1]),m(v[w+1][S]),m(v[w][S])):(m(v[w][S+1]),m(v[w+1][S+1]),m(v[w+1][S]))}}function c(M){const y=new z;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(M),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function d(){const M=new z;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const x=p(M)/2/Math.PI+.5,T=h(M)/Math.PI+.5;o.push(x,1-T)}g(),u()}function u(){for(let M=0;M<o.length;M+=6){const y=o[M+0],x=o[M+2],T=o[M+4],b=Math.max(y,x,T),v=Math.min(y,x,T);b>.9&&v<.1&&(y<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function f(M,y){const x=M*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const M=new z,y=new z,x=new z,T=new z,b=new Nt,v=new Nt,w=new Nt;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),x.set(r[E+6],r[E+7],r[E+8]),b.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),T.copy(M).add(y).add(x).divideScalar(3);const C=p(T);_(b,S+0,M,C),_(v,S+2,y,C),_(w,S+4,x,C)}}function _(M,y,x,T){T<0&&M.x===1&&(o[y]=M.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.vertices,t.indices,t.radius,t.details)}}class Fi extends na{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fi(t.radius,t.detail)}}const Bs=new z,zs=new z,zr=new z,ks=new $e;class mc extends Ie{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ts*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],u=new Array(3),m={},f=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:p,c:h}=ks;if(_.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),ks.getNormal(zr),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const y=(M+1)%3,x=u[M],T=u[y],b=ks[d[M]],v=ks[d[y]],w=`${x}_${T}`,E=`${T}_${x}`;E in m&&m[E]?(zr.dot(m[E].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(v.x,v.y,v.z)),m[E]=null):w in m||(m[w]={index0:c[M],index1:c[y],normal:zr.clone()})}}for(const g in m)if(m[g]){const{index0:_,index1:p}=m[g];Bs.fromBufferAttribute(a,_),zs.fromBufferAttribute(a,p),f.push(Bs.x,Bs.y,Bs.z),f.push(zs.x,zs.y,zs.z)}this.setAttribute("position",new me(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ia extends Ie{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let u=t;const m=(e-t)/s,f=new z,g=new Nt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){const h=r+p/n*o;f.x=u*Math.cos(h),f.y=u*Math.sin(h),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}u+=m}for(let _=0;_<s;_++){const p=_*(n+1);for(let h=0;h<n;h++){const M=h+p,y=M,x=M+n+1,T=M+n+2,b=M+1;a.push(y,x,b),a.push(x,T,b)}}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zi extends Ie{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new z,m=new z,f=[],g=[],_=[],p=[];for(let h=0;h<=n;h++){const M=[],y=h/n;let x=0;h===0&&o===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),p.push(b+x,1-y),M.push(c++)}d.push(M)}for(let h=0;h<n;h++)for(let M=0;M<e;M++){const y=d[h][M+1],x=d[h][M],T=d[h+1][M],b=d[h+1][M+1];(h!==0||o>0)&&f.push(y,x,b),(h!==n-1||l<Math.PI)&&f.push(x,T,b)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(_,3)),this.setAttribute("uv",new me(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class St extends kn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gm extends kn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class sa extends ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vm extends sa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kr=new oe,El=new z,bl=new z;class Wm{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;El.setFromMatrixPosition(t.matrixWorld),e.position.copy(El),bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bl),e.updateMatrixWorld(),kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Xm extends Wm{constructor(){super(new ac(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gc extends sa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ae.DEFAULT_UP),this.updateMatrix(),this.target=new ae,this.shadow=new Xm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $m extends sa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const Tl=new oe;class Ym{constructor(t,e,n=0,s=1/0){this.ray=new ls(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tl),this}intersectObject(t,e=!0,n=[]){return Do(t,this,n,e),n.sort(wl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Do(t[s],this,n,e);return n.sort(wl),n}}function wl(i,t){return i.distance-t.distance}function Do(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Do(r[o],t,e,!0)}}class Al{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qm extends ii{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);const Cl={type:"change"},ra={type:"start"},_c={type:"end"},Hs=new ls,Rl=new Ln,jm=Math.cos(70*Eh.DEG2RAD),_e=new z,Ue=2*Math.PI,re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hr=1e-6;class Zm extends qm{constructor(t,e=null){super(t,e),this.state=re.NONE,this.enabled=!0,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ti.ROTATE,MIDDLE:Ti.DOLLY,RIGHT:Ti.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new ei,this._lastTargetPosition=new z,this._quat=new ei().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Al,this._sphericalDelta=new Al,this._scale=1,this._panOffset=new z,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new z,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Jm.bind(this),this._onPointerDown=Km.bind(this),this._onPointerUp=Qm.bind(this),this._onContextMenu=og.bind(this),this._onMouseWheel=ng.bind(this),this._onKeyDown=ig.bind(this),this._onTouchStart=sg.bind(this),this._onTouchMove=rg.bind(this),this._onMouseDown=tg.bind(this),this._onMouseMove=eg.bind(this),this._interceptControlDown=ag.bind(this),this._interceptControlUp=lg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Cl),this.update(),this.state=re.NONE}update(t=null){const e=this.object.position;_e.copy(e).sub(this.target),_e.applyQuaternion(this._quat),this._spherical.setFromVector3(_e),this.autoRotate&&this.state===re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Ue:n>Math.PI&&(n-=Ue),s<-Math.PI?s+=Ue:s>Math.PI&&(s-=Ue),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(_e.setFromSpherical(this._spherical),_e.applyQuaternion(this._quatInverse),e.copy(this.target).add(_e),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=_e.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=_e.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hs.origin.copy(this.object.position),Hs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hs.direction))<jm?this.object.lookAt(this.target):(Rl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hs.intersectPlane(Rl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Hr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hr||this._lastTargetPosition.distanceToSquared(this.target)>Hr?(this.dispatchEvent(Cl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Ue/60*this.autoRotateSpeed*t:Ue/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){_e.setFromMatrixColumn(e,0),_e.multiplyScalar(-t),this._panOffset.add(_e)}_panUp(t,e){this.screenSpacePanning===!0?_e.setFromMatrixColumn(e,1):(_e.setFromMatrixColumn(e,0),_e.crossVectors(this.object.up,_e)),_e.multiplyScalar(t),this._panOffset.add(_e)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;_e.copy(s).sub(this.target);let r=_e.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ue*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ue*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Ue*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Ue*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Ue*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Ue*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Ue*this._rotateDelta.x/e.clientHeight),this._rotateUp(Ue*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Km(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Jm(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qm(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_c),this.state=re.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=re.DOLLY;break;case Ti.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}break;case Ti.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=re.PAN}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(ra)}function eg(i){switch(this.state){case re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ng(i){this.enabled===!1||this.enableZoom===!1||this.state!==re.NONE||(i.preventDefault(),this.dispatchEvent(ra),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_c))}function ig(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function sg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=re.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=re.TOUCH_PAN;break;default:this.state=re.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=re.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=re.TOUCH_DOLLY_ROTATE;break;default:this.state=re.NONE}break;default:this.state=re.NONE}this.state!==re.NONE&&this.dispatchEvent(ra)}function rg(i){switch(this._trackPointer(i),this.state){case re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=re.NONE}}function og(i){this.enabled!==!1&&i.preventDefault()}function ag(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Ki=["#94a3b8","#60a5fa","#34d399","#f59e0b","#f87171"];function cg(i){const t=i.trim().split(/\r?\n/);if(t.length<2)return[];const e=t[0].split(",").map(s=>s.trim()),n=[];for(let s=1;s<t.length;s++){const r=t[s].split(",").map(a=>a.trim());if(r.length!==e.length)continue;const o={};e.forEach((a,l)=>{o[a]=r[l]}),n.push({gridSize:parseInt(o.grid_size,10),iterations:parseInt(o.iterations,10),mode:o.mode,threads:parseInt(o.threads,10),repeats:o.repeats?parseInt(o.repeats,10):3,medianMs:parseFloat(o.median_ms),minMs:o.min_ms?parseFloat(o.min_ms):parseFloat(o.median_ms),avgMs:o.avg_ms?parseFloat(o.avg_ms):parseFloat(o.median_ms),speedupCsv:parseFloat(o.speedup),efficiencyCsv:parseFloat(o.efficiency_pct),maxAbsError:parseFloat(o.max_abs_error),meanAbsError:o.mean_abs_error?parseFloat(o.mean_abs_error):0,rmse:o.rmse?parseFloat(o.rmse):0,valid:o.valid==="PASS"})}return n}function xc(i){const t=Math.min(window.devicePixelRatio||1,2),e=i.clientWidth||520,n=i.clientHeight||260;i.width=Math.round(e*t),i.height=Math.round(n*t);const s=i.getContext("2d");return s.setTransform(t,0,0,t,0,0),{ctx:s,w:e,h:n}}function Gs(i,{xValues:t,series:e,yLabel:n,xLabel:s,refLine:r=null}){const{ctx:o,w:a,h:l}=xc(i),c={top:18,right:16,bottom:38,left:62},d=a-c.left-c.right,u=l-c.top-c.bottom;o.clearRect(0,0,a,l);let m=0;e.forEach(y=>{y.values.forEach(x=>{Number.isFinite(x)&&x>m&&(m=x)})}),r&&r.values.forEach(y=>{y>m&&(m=y)}),m=m>0?m*1.12:1,o.strokeStyle="#262c36",o.fillStyle="#8b949e",o.font="11px ui-monospace, Consolas, monospace",o.textAlign="right",o.textBaseline="middle";const f=5;for(let y=0;y<=f;y++){const x=m*y/f,T=c.top+u-u*y/f;o.beginPath(),o.moveTo(c.left,T),o.lineTo(c.left+d,T),o.stroke();const b=x>=1e3?`${(x/1e3).toFixed(1)}k`:x>=10?x.toFixed(0):x.toFixed(2);o.fillText(b,c.left-8,T)}o.strokeStyle="#484f58",o.beginPath(),o.moveTo(c.left,c.top),o.lineTo(c.left,c.top+u),o.lineTo(c.left+d,c.top+u),o.stroke();const g=y=>t.length===1?c.left+d/2:c.left+d*y/(t.length-1),_=y=>c.top+u-y/m*u;o.textAlign="center",o.textBaseline="top",t.forEach((y,x)=>{const T=g(x);o.fillStyle="#8b949e",o.fillText(String(y),T,c.top+u+6)}),o.fillStyle="#8b949e",o.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',o.fillText(s,c.left+d/2,l-14),o.save(),o.translate(14,c.top+u/2),o.rotate(-Math.PI/2),o.textAlign="center",o.fillText(n,0,0),o.restore(),r&&(o.save(),o.setLineDash([5,4]),o.strokeStyle="#6e7681",o.lineWidth=1.5,o.beginPath(),r.values.forEach((y,x)=>{const T=g(x),b=_(y);x===0?o.moveTo(T,b):o.lineTo(T,b)}),o.stroke(),o.restore()),e.forEach(y=>{o.strokeStyle=y.color,o.fillStyle=y.color,o.lineWidth=2,o.beginPath(),y.values.forEach((x,T)=>{const b=g(T),v=_(x);T===0?o.moveTo(b,v):o.lineTo(b,v)}),o.stroke(),y.values.forEach((x,T)=>{o.beginPath(),o.arc(g(T),_(x),3.5,0,Math.PI*2),o.fill()})});let p=c.left+10,h=c.top+8;o.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',o.textAlign="left",o.textBaseline="middle",(r?[...e,{label:r.label,color:"#6e7681"}]:e).forEach(y=>{o.fillStyle=y.color,o.fillRect(p,h-4,10,8),o.fillStyle="#c9d1d9",o.fillText(y.label,p+14,h),p+=o.measureText(y.label).width+26,p>a-80&&(p=c.left+10,h+=16)})}function hg(i,t,e,n,s){const{ctx:r,w:o,h:a}=xc(i),l={top:24,right:20,bottom:34,left:64},c=o-l.left-l.right,d=a-l.top-l.bottom;r.clearRect(0,0,o,a);const u=Math.max(t,e)*1.18||1;r.strokeStyle="#262c36",r.fillStyle="#8b949e",r.font="11px ui-monospace, Consolas, monospace",r.textAlign="right",r.textBaseline="middle";for(let g=0;g<=4;g++){const _=u*g/4,p=l.top+d-d*g/4;r.beginPath(),r.moveTo(l.left,p),r.lineTo(l.left+c,p),r.stroke(),r.fillText(_>=100?_.toFixed(0):_.toFixed(1),l.left-8,p)}r.strokeStyle="#484f58",r.beginPath(),r.moveTo(l.left,l.top),r.lineTo(l.left,l.top+d),r.lineTo(l.left+c,l.top+d),r.stroke();const m=[{label:`Serial (${s}×${s})`,val:t,color:"#94a3b8"},{label:`OpenMP (${n}T)`,val:e,color:"#3b82f6"}],f=Math.min(72,c*.25);m.forEach((g,_)=>{const p=l.left+c*(_===0?.3:.7),h=g.val/u*d,M=p-f/2,y=l.top+d-h;r.fillStyle=g.color,r.fillRect(M,y,f,h),r.fillStyle="#e6edf3",r.font="11px ui-monospace, Consolas, monospace",r.textAlign="center",r.textBaseline="bottom",r.fillText(`${g.val.toFixed(2)} ms`,p,y-4),r.fillStyle="#8b949e",r.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',r.textBaseline="top",r.fillText(g.label,p,l.top+d+8)})}async function ug(){const i=document.getElementById("perf-status");try{let p=function(){const v=parseInt(c.value,10),w=parseInt(d.value,10),E=o(v,"Serial",1),S=o(v,"OpenMP",w);if(!E||!S){u.textContent="Unavailable",m.textContent="Unavailable",f.textContent="--",g.textContent="--";return}const C=E.medianMs/S.medianMs,P=(E.medianMs-S.medianMs)/E.medianMs*100;u.textContent=`${E.medianMs.toFixed(2)} ms`,m.textContent=`${S.medianMs.toFixed(2)} ms`,f.textContent=`${C.toFixed(2)}×`,g.textContent=`${P>=0?"+":""}${P.toFixed(1)}%`,hg(_,E.medianMs,S.medianMs,w,v)};var t=p;const e=await fetch("/benchmark_data/benchmark_results.csv");if(!e.ok)throw new Error("Failed to load benchmark_results.csv");const n=cg(await e.text());if(!n.length)throw new Error("Benchmark CSV is empty");const s=[...new Set(n.map(v=>v.gridSize))].sort((v,w)=>v-w),r=[1,2,4,8],o=(v,w,E)=>n.find(S=>S.gridSize===v&&S.mode===w&&S.threads===E),a=v=>{var w;return((w=o(v,"Serial",1))==null?void 0:w.medianMs)??NaN},l=()=>{Gs(document.getElementById("chart-grid-time"),{xValues:s.map(v=>`${v}×${v}`),xLabel:"Grid Size",yLabel:"Median Time (ms)",series:[{label:"Serial",color:Ki[0],values:s.map(v=>a(v))},...r.map((v,w)=>({label:`OMP ${v}T`,color:Ki[w+1],values:s.map(E=>{var S;return((S=o(E,"OpenMP",v))==null?void 0:S.medianMs)??NaN})}))]}),Gs(document.getElementById("chart-thread-time"),{xValues:r.map(v=>`${v}T`),xLabel:"OpenMP Thread Count",yLabel:"Median Time (ms)",series:s.map((v,w)=>({label:`${v}×${v}`,color:Ki[w+1],values:r.map(E=>{var S;return((S=o(v,"OpenMP",E))==null?void 0:S.medianMs)??NaN})}))}),Gs(document.getElementById("chart-speedup"),{xValues:r.map(v=>`${v}T`),xLabel:"OpenMP Thread Count (p)",yLabel:"Speedup S(p)",series:s.map((v,w)=>({label:`${v}×${v}`,color:Ki[w+1],values:r.map(E=>{var P;const S=a(v),C=(P=o(v,"OpenMP",E))==null?void 0:P.medianMs;return S&&C?S/C:NaN})})),refLine:{label:"Ideal Linear",values:r}}),Gs(document.getElementById("chart-efficiency"),{xValues:r.map(v=>`${v}T`),xLabel:"OpenMP Thread Count (p)",yLabel:"Efficiency (%)",series:s.map((v,w)=>({label:`${v}×${v}`,color:Ki[w+1],values:r.map(E=>{var P;const S=a(v),C=(P=o(v,"OpenMP",E))==null?void 0:P.medianMs;return S&&C?S/C/E*100:NaN})})),refLine:{label:"Ideal 100%",values:r.map(()=>100)}}),p()},c=document.getElementById("perf-size-select"),d=document.getElementById("perf-thread-select"),u=document.getElementById("comp-serial-ms"),m=document.getElementById("comp-omp-ms"),f=document.getElementById("comp-speedup"),g=document.getElementById("comp-improve"),_=document.getElementById("chart-compare-bar");c.addEventListener("change",p),d.addEventListener("change",p);const h=document.getElementById("perf-table-body");h.innerHTML="",s.forEach(v=>{const w=n.filter(C=>C.gridSize===v),E=Math.min(...w.map(C=>C.medianMs)),S=a(v);w.forEach(C=>{const P=Math.abs(C.medianMs-E)<1e-6,D=S/C.medianMs,I=C.mode==="Serial"?100:D/C.threads*100,N=document.createElement("tr");P&&(N.className="fastest-row"),N.innerHTML=`
          <td>${C.gridSize} × ${C.gridSize}</td>
          <td>${C.mode}${P?' <span class="fastest-tag">Fastest</span>':""}</td>
          <td>${C.threads}</td>
          <td>${C.medianMs.toFixed(2)} ms</td>
          <td>${C.minMs.toFixed(2)} / ${C.avgMs.toFixed(2)} ms</td>
          <td>${D.toFixed(2)}×</td>
          <td>${I.toFixed(2)}%</td>
        `,h.appendChild(N)})});const M=Math.max(...n.map(v=>v.maxAbsError)),y=Math.max(...n.map(v=>v.meanAbsError)),x=Math.max(...n.map(v=>v.rmse)),T=n.every(v=>v.valid)&&M<=1e-12;document.getElementById("val-max-err").textContent=`${M.toExponential(3)} °C`,document.getElementById("val-mean-err").textContent=`${y.toExponential(3)} °C`,document.getElementById("val-rmse").textContent=`${x.toExponential(3)} °C`,document.getElementById("val-finite").textContent=T?"PASS":"FAIL",document.getElementById("val-boundary").textContent=T?"PASS (27.0 °C)":"FAIL";const b=document.getElementById("val-overall");return b.textContent=T?"PASS":"FAIL",b.className=`badge ${T?"badge-ready":"badge-error"}`,i.textContent=`Loaded ${n.length} measured configurations`,i.className="badge badge-ready",window.addEventListener("resize",()=>{document.getElementById("view-performance").classList.contains("hidden")||l()}),{renderAllCharts:l}}catch(e){return console.error(e),i.textContent=`Error: ${e.message}`,i.className="badge badge-error",{renderAllCharts:()=>{}}}}const yi=["#94a3b8","#38bdf8","#22c55e","#f59e0b"];function Mc(i){const t=Math.min(window.devicePixelRatio||1,2),e=i.clientWidth||500,n=i.clientHeight||235;i.width=Math.round(e*t),i.height=Math.round(n*t);const s=i.getContext("2d");return s.setTransform(t,0,0,t,0,0),{ctx:s,w:e,h:n}}function Gr(i,{xValues:t,series:e,yLabel:n,xLabel:s,refLine:r=null}){const{ctx:o,w:a,h:l}=Mc(i),c={top:22,right:16,bottom:38,left:60},d=a-c.left-c.right,u=l-c.top-c.bottom;o.clearRect(0,0,a,l);let m=0;e.forEach(M=>M.values.forEach(y=>{Number.isFinite(y)&&y>m&&(m=y)})),r&&r.values.forEach(M=>{M>m&&(m=M)}),m=m>0?m*1.14:1,o.strokeStyle="#262c36",o.fillStyle="#8b949e",o.font="11px ui-monospace, Consolas, monospace",o.textAlign="right",o.textBaseline="middle";for(let M=0;M<=4;M++){const y=m*M/4,x=c.top+u-u*M/4;o.beginPath(),o.moveTo(c.left,x),o.lineTo(c.left+d,x),o.stroke();const T=y>=1e3?`${(y/1e3).toFixed(1)}k`:y>=10?y.toFixed(0):y.toFixed(2);o.fillText(T,c.left-8,x)}o.strokeStyle="#484f58",o.beginPath(),o.moveTo(c.left,c.top),o.lineTo(c.left,c.top+u),o.lineTo(c.left+d,c.top+u),o.stroke();const f=M=>t.length===1?c.left+d/2:c.left+d*M/(t.length-1),g=M=>c.top+u-M/m*u;o.textAlign="center",o.textBaseline="top",t.forEach((M,y)=>{o.fillStyle="#8b949e",o.fillText(String(M),f(y),c.top+u+6)}),r&&(o.save(),o.setLineDash([5,4]),o.strokeStyle="#6e7681",o.lineWidth=1.5,o.beginPath(),r.values.forEach((M,y)=>{const x=f(y),T=g(M);y===0?o.moveTo(x,T):o.lineTo(x,T)}),o.stroke(),o.restore()),e.forEach(M=>{o.strokeStyle=M.color,o.fillStyle=M.color,o.lineWidth=2,o.beginPath();let y=!1;M.values.forEach((x,T)=>{if(!Number.isFinite(x))return;const b=f(T),v=g(x);y?o.lineTo(b,v):(o.moveTo(b,v),y=!0)}),o.stroke(),M.values.forEach((x,T)=>{Number.isFinite(x)&&(o.beginPath(),o.arc(f(T),g(x),3.8,0,Math.PI*2),o.fill())})});let _=c.left+8;const p=c.top+8;o.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',o.textAlign="left",o.textBaseline="middle",(r?[...e,{label:r.label,color:"#6e7681"}]:e).forEach(M=>{o.fillStyle=M.color,o.fillRect(_,p-4,10,8),o.fillStyle="#c9d1d9",o.fillText(M.label,_+14,p),_+=o.measureText(M.label).width+24}),o.fillStyle="#8b949e",o.textAlign="center",o.fillText(s,c.left+d/2,l-12),o.save(),o.translate(14,c.top+u/2),o.rotate(-Math.PI/2),o.fillText(n,0,0),o.restore()}function Vs(i,{labels:t,values:e,colors:n,yLabel:s,suffix:r}){const{ctx:o,w:a,h:l}=Mc(i),c={top:24,right:14,bottom:38,left:56},d=a-c.left-c.right,u=l-c.top-c.bottom;o.clearRect(0,0,a,l);const m=e.filter(Number.isFinite),f=m.length?Math.max(...m)*1.18:1;o.strokeStyle="#262c36",o.fillStyle="#8b949e",o.font="11px ui-monospace, Consolas, monospace",o.textAlign="right",o.textBaseline="middle";for(let p=0;p<=4;p++){const h=f*p/4,M=c.top+u-u*p/4;o.beginPath(),o.moveTo(c.left,M),o.lineTo(c.left+d,M),o.stroke(),o.fillText(h>=1e3?`${(h/1e3).toFixed(1)}k`:h>=10?h.toFixed(0):h.toFixed(2),c.left-8,M)}o.strokeStyle="#484f58",o.beginPath(),o.moveTo(c.left,c.top),o.lineTo(c.left,c.top+u),o.lineTo(c.left+d,c.top+u),o.stroke();const g=d/t.length,_=Math.min(44,g*.62);t.forEach((p,h)=>{const M=e[h],y=c.left+g*(h+.5);if(Number.isFinite(M)){const x=M/f*u,T=c.top+u-x;o.fillStyle=n[h],o.fillRect(y-_/2,T,_,x),o.fillStyle="#e6edf3",o.font="10.5px ui-monospace, Consolas, monospace",o.textAlign="center",o.textBaseline="bottom",o.fillText(`${M>=100?M.toFixed(1):M.toFixed(2)}${r}`,y,T-3)}o.fillStyle="#8b949e",o.font='10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',o.textAlign="center",o.textBaseline="top",o.fillText(p,y,c.top+u+6)}),o.save(),o.translate(14,c.top+u/2),o.rotate(-Math.PI/2),o.fillStyle="#8b949e",o.textAlign="center",o.fillText(s,0,0),o.restore()}function dg(i){const t=i.trim().split(/\r?\n/);if(t.length<2)return[];const e=t[0].split(",").map(n=>n.trim());return t.slice(1).map(n=>{const s=n.split(",").map(o=>o.trim()),r={};return e.forEach((o,a)=>{r[o]=s[a]}),{gridSize:parseInt(r.grid_size,10),iterations:parseInt(r.iterations,10),mode:r.mode,threads:parseInt(r.threads,10),medianMs:parseFloat(r.median_ms),speedup:parseFloat(r.speedup),efficiencyPct:parseFloat(r.efficiency_pct),maxAbsError:parseFloat(r.max_abs_error),meanAbsError:r.mean_abs_error?parseFloat(r.mean_abs_error):0,rmse:r.rmse?parseFloat(r.rmse):0,valid:r.valid}})}async function fg(){const i=document.getElementById("mpi-status"),t=document.getElementById("mpi-grid-select"),e=document.getElementById("mpi-unavail-banner");let n=[],s=null;try{const _=await fetch("/benchmark_data/benchmark_results.csv");_.ok&&(n=dg(await _.text()))}catch(_){console.warn("Could not load OpenMP CSV:",_)}try{const _=await fetch("/benchmark_data/mpi_benchmarks.json");if(_.ok){const p=await _.json();p&&Array.isArray(p.records)&&p.records.length>0&&(s=p)}}catch(_){console.warn("MPI benchmarks JSON not available:",_)}if(!s)return i.textContent="Benchmarks Pending (Run run_mpi.bat --benchmark)",i.className="badge badge-loading",e.classList.remove("hidden"),document.getElementById("mpi-kpi-status").textContent="Not Executed",document.getElementById("mpi-kpi-procs").textContent="1, 2, 4 (Configured)",document.getElementById("mpi-kpi-best-time").textContent="Unavailable",document.getElementById("mpi-kpi-best-speedup").textContent="Unavailable",document.getElementById("mpi-kpi-best-eff").textContent="Unavailable",document.getElementById("mpi-kpi-correctness").textContent="Pending",{renderAllCharts:()=>{}};e.classList.add("hidden");const r=s.records,o=s.process_counts_tested,a=s.grid_sizes_tested,l=_=>_&&Number.isFinite(_.median_ms)?_.median_ms:_==null?void 0:_.avg_ms,c=r.reduce((_,p)=>l(p)<l(_)?p:_),d=r.reduce((_,p)=>p.speedup>_.speedup?p:_),u=r.reduce((_,p)=>p.efficiency_pct>_.efficiency_pct?p:_),m=r.every(_=>_.status==="PASS"&&_.max_abs_error<=1e-12);i.textContent=`Loaded ${r.length} MPI benchmark records`,i.className="badge badge-ready",document.getElementById("mpi-kpi-status").textContent=s.mpi_implementation||"Verified",document.getElementById("mpi-kpi-procs").textContent=o.join(", "),document.getElementById("mpi-kpi-best-time").textContent=`${l(c).toFixed(2)} ms (${c.grid_size}, ${c.processes}P)`,document.getElementById("mpi-kpi-best-speedup").textContent=`${d.speedup.toFixed(2)}× (${d.grid_size}, ${d.processes}P)`,document.getElementById("mpi-kpi-best-eff").textContent=`${u.efficiency_pct.toFixed(1)}% (${u.grid_size}, ${u.processes}P)`,document.getElementById("mpi-kpi-correctness").textContent=m?"ALL PASS":"CHECK FAIL";const f=(_,p)=>r.find(h=>h.grid_size===_&&h.processes===p);function g(){const _=parseInt(t.value,10);Vs(document.getElementById("chart-mpi-proc-time"),{labels:o.map(I=>`${I} Process${I>1?"es":""}`),values:o.map(I=>l(f(_,I))??NaN),colors:["#94a3b8","#38bdf8","#22c55e"],yLabel:"Median Runtime (ms)",suffix:" ms"}),Gr(document.getElementById("chart-mpi-speedup"),{xValues:o.map(I=>`${I}P`),xLabel:"MPI Process Count (p)",yLabel:"Speedup S(p)",series:a.map((I,N)=>({label:`${I}×${I}`,color:yi[N%yi.length],values:o.map(W=>{var V;return((V=f(I,W))==null?void 0:V.speedup)??NaN})})),refLine:{label:"Ideal Linear",values:o}}),Gr(document.getElementById("chart-mpi-eff"),{xValues:o.map(I=>`${I}P`),xLabel:"MPI Process Count (p)",yLabel:"Efficiency (%)",series:a.map((I,N)=>({label:`${I}×${I}`,color:yi[N%yi.length],values:o.map(W=>{var V;return((V=f(I,W))==null?void 0:V.efficiency_pct)??NaN})})),refLine:{label:"Ideal 100%",values:o.map(()=>100)}}),Gr(document.getElementById("chart-mpi-grid-time"),{xValues:a.map(I=>`${I}×${I}`),xLabel:"Grid Size",yLabel:"Median Runtime (ms)",series:o.map((I,N)=>({label:`MPI ${I}P`,color:yi[(N+1)%yi.length],values:a.map(W=>l(f(W,I))??NaN)}))});const p=f(_,1),h=f(_,2),M=f(_,4),y=n.find(I=>I.gridSize===_&&I.mode==="Serial"),x=n.filter(I=>I.gridSize===_&&I.mode==="OpenMP"),T=x.length?x.reduce((I,N)=>N.medianMs<I.medianMs?N:I):null,b=(p==null?void 0:p.serial_ms)??NaN,v=(y==null?void 0:y.medianMs)??NaN,w=T&&Number.isFinite(v)?v/T.medianMs:(T==null?void 0:T.speedup)??NaN,E=T&&Number.isFinite(w)?w/T.threads*100:(T==null?void 0:T.efficiencyPct)??NaN;document.getElementById("cmp3-serial").textContent=Number.isFinite(b)?`${b.toFixed(2)} ms`:"--",document.getElementById("cmp3-omp-serial").textContent=Number.isFinite(v)?`${v.toFixed(2)} ms`:"--",document.getElementById("cmp3-omp").textContent=T?`${T.medianMs.toFixed(2)} ms (${T.threads}T)`:"--",document.getElementById("cmp3-mpi1").textContent=p?`${l(p).toFixed(2)} ms`:"--",document.getElementById("cmp3-mpi2").textContent=h?`${l(h).toFixed(2)} ms`:"--",document.getElementById("cmp3-mpi4").textContent=M?`${l(M).toFixed(2)} ms`:"--";const S=["Serial",T?`OMP (${T.threads}T)`:"OMP Best","MPI (1P)","MPI (2P)","MPI (4P)"],C=["#94a3b8","#f59e0b","#60a5fa","#38bdf8","#22c55e"];Vs(document.getElementById("chart-cmp3-time"),{labels:S,values:[b,(T==null?void 0:T.medianMs)??NaN,l(p)??NaN,l(h)??NaN,l(M)??NaN],colors:C,yLabel:"Median Time (ms)",suffix:" ms"}),Vs(document.getElementById("chart-cmp3-speedup"),{labels:S,values:[1,w,(p==null?void 0:p.speedup)??NaN,(h==null?void 0:h.speedup)??NaN,(M==null?void 0:M.speedup)??NaN],colors:C,yLabel:"Speedup",suffix:"×"}),Vs(document.getElementById("chart-cmp3-eff"),{labels:S,values:[100,E,(p==null?void 0:p.efficiency_pct)??NaN,(h==null?void 0:h.efficiency_pct)??NaN,(M==null?void 0:M.efficiency_pct)??NaN],colors:C,yLabel:"Efficiency (%)",suffix:"%"});const P=document.getElementById("mpi-correctness-body");P.innerHTML="";const D=[{impl:"Serial",cfg:"Baseline (1 thread)",maxE:"0.000e+00",meanE:"0.000e+00",rmse:"0.000e+00",status:"PASS"}];if(T){const I=T.valid==="PASS"&&T.maxAbsError<=1e-12;D.push({impl:"OpenMP",cfg:`${T.threads} threads (static)`,maxE:T.maxAbsError.toExponential(3),meanE:T.meanAbsError.toExponential(3),rmse:T.rmse.toExponential(3),status:I?"PASS":"FAIL"})}[p,h,M].forEach((I,N)=>{const W=[1,2,4][N],V=I&&I.status==="PASS"&&I.max_abs_error<=1e-12;D.push({impl:"MPI",cfg:`${W} process${W>1?"es":""}`,maxE:I?I.max_abs_error.toExponential(3):"Unavailable",meanE:I?I.mean_abs_error.toExponential(3):"Unavailable",rmse:I?I.rmse.toExponential(3):"Unavailable",status:I?V?"PASS":"FAIL":"N/A"})}),D.forEach(I=>{const N=document.createElement("tr");N.innerHTML=`
        <td>${I.impl}</td>
        <td>${I.cfg}</td>
        <td>${I.maxE}</td>
        <td>${I.meanE}</td>
        <td>${I.rmse}</td>
        <td style="color:${I.status==="PASS"?"#4ade80":"#f87171"}; font-weight:600;">${I.status}</td>
      `,P.appendChild(N)})}return t.addEventListener("change",g),window.addEventListener("resize",()=>{document.getElementById("view-mpi").classList.contains("hidden")||g()}),{renderAllCharts:g}}function pg(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mg(i,t,e){const n=new Uint8Array(t*e),s=[],r=new Int32Array(t*e);for(let o=0;o<e;o++)for(let a=0;a<t;a++){const l=o*t+a;if(i[l]!==1||n[l])continue;let c=0,d=0;r[d++]=l,n[l]=1;const u=[];let m=o,f=o,g=a,_=a;for(;c<d;){const x=r[c++],T=Math.floor(x/t),b=x%t;if(u.push(x),T<m&&(m=T),T>f&&(f=T),b<g&&(g=b),b>_&&(_=b),T>0){const v=x-t;i[v]===1&&!n[v]&&(n[v]=1,r[d++]=v)}if(T<e-1){const v=x+t;i[v]===1&&!n[v]&&(n[v]=1,r[d++]=v)}if(b>0){const v=x-1;i[v]===1&&!n[v]&&(n[v]=1,r[d++]=v)}if(b<t-1){const v=x+1;i[v]===1&&!n[v]&&(n[v]=1,r[d++]=v)}}const p=_-g+1,h=f-m+1,M=(g+_+1)*.5-t*.5,y=(m+f+1)*.5-e*.5;s.push({id:s.length+1,cells:u,minR:m,maxR:f,minC:g,maxC:_,spanW:p,spanD:h,centerX:M,centerZ:y,area:u.length,height:4})}return s}function gg(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d");t.fillStyle="#dde3ec",t.fillRect(0,0,256,512),t.fillStyle="#cfd7e3";for(let n=0;n<256;n+=64)t.fillRect(n,0,8,512);for(let n=12;n<480;n+=24){t.fillStyle="#b4c0d0",t.fillRect(0,n+17,256,4);for(let s=14;s<246;s+=24)t.fillStyle="#64748b",t.fillRect(s-1,n-1,16,15),t.fillStyle=(s+n)%48===0?"#263b59":"#38547a",t.fillRect(s,n,14,13),t.fillStyle="rgba(186, 230, 253, 0.22)",t.fillRect(s+1,n+1,12,4)}t.fillStyle="#475569",t.fillRect(0,484,256,28);const e=new ta(i);return e.wrapS=ns,e.wrapT=ns,e.colorSpace=we,e}function _g(i,t,e,n){const r=t*4,o=e*4,a=new Uint8Array(r*o*4),l=(d,u,m)=>d>=0&&d<e&&u>=0&&u<t&&i[d*t+u]===m;for(let d=0;d<e;d++)for(let u=0;u<t;u++){const m=i[d*t+u],f=Math.round((n()-.5)*9),g=l(d-1,u,0)||l(d+1,u,0)||l(d,u-1,0)||l(d,u+1,0),_=l(d-1,u,4)||l(d+1,u,4)||l(d,u-1,4)||l(d,u+1,4);let p;if(m===0)p=[38+f,41+f,48+f];else if(m===1)p=[52,56,65];else if(m===2){const b=(Math.floor(d/2)+Math.floor(u/2))%2===0;if(g)p=[174+f,178+f,184+f];else{const v=b?6:-4;p=[148+f+v,144+f+v,138+f+v]}}else m===3?_?p=[122+f,118+f,94+f]:p=(d%32===16||u%32===16)&&l(d-2,u,3)&&l(d+2,u,3)?[148+f,144+f,132+f]:[44+f,114+f,64+f]:p=[20,84,152];const h=m===0&&l(d-1,u,0)&&l(d+1,u,0),M=m===0&&l(d,u-1,0)&&l(d,u+1,0),y=m===0&&l(d-2,u,0)&&l(d+2,u,0)&&!l(d-3,u,0),x=m===0&&l(d,u-2,0)&&l(d,u+2,0)&&!l(d,u-3,0),T=m===0&&(h&&!M&&l(d,u-4,0)!==l(d,u+4,0)||M&&!h&&l(d-4,u,0)!==l(d+4,u,0));for(let b=0;b<4;b++)for(let v=0;v<4;v++){let w=[...p];m===0?y&&!M&&b===1&&u%5<3?w=[220,188,84]:x&&!h&&v===1&&d%5<3?w=[220,188,84]:T&&(h&&b%2===0||M&&v%2===0)&&(w=[226,232,240]):m===2&&g?(l(d-1,u,0)&&b===0||l(d+1,u,0)&&b===3||l(d,u-1,0)&&v===0||l(d,u+1,0)&&v===3)&&(w=[206,214,224]):m===2&&!g&&(d%2===0&&b===0||u%2===0&&v===0)&&(w=[w[0]-14,w[1]-14,w[2]-12]);const E=d*4+b,S=u*4+v,C=(E*r+S)*4;a[C]=Math.min(255,Math.max(0,w[0])),a[C+1]=Math.min(255,Math.max(0,w[1])),a[C+2]=Math.min(255,Math.max(0,w[2])),a[C+3]=255}}const c=new rr(a,r,o,Ne);return c.flipY=!0,c.magFilter=en,c.minFilter=Un,c.generateMipmaps=!0,c.colorSpace=we,c.needsUpdate=!0,c}function xg({scene:i,materials:t,width:e,height:n,seed:s=42}){const r=pg(s+101),o=new vn;o.name="UrbanCityGroup";const a=_g(t,e,n,r),l=mg(t,e,n),c=[new it("#c7ced8"),new it("#9aa6b8"),new it("#b89f8d"),new it("#7f94ad"),new it("#d2c7b8")],d=[new it("#9c4a42"),new it("#7a4b47"),new it("#5a6270"),new it("#8c5a3c")],u=gg(),m=new Ct(1,1,1),f=new St({map:u,roughness:.72,metalness:.15}),g=new Ct(1,1,1),_=new St({roughness:.65,metalness:.1}),p=new Ct(1,1,1),h=new St({color:4937059,roughness:.8,metalness:.2}),M=new Ct(1,1,1),y=new St({color:3359061,roughness:.85,metalness:.1}),x=new Ct(1,.14,1),T=new St({color:1981066,roughness:.25,metalness:.65}),b=l.length,v=new mt(m,f,b),w=new mt(g,_,b),E=new mt(p,h,b),S=new mt(M,y,b),C=new mt(x,T,b);v.castShadow=!0,v.receiveShadow=!0,w.castShadow=!0,w.receiveShadow=!0,E.castShadow=!1,E.receiveShadow=!0,S.castShadow=!1,S.receiveShadow=!0,C.castShadow=!1,C.receiveShadow=!0;const P=new ae;l.forEach((ut,ct)=>{const Bt=Math.hypot(ut.centerX,ut.centerZ)/(e*.5),wt=Math.max(0,1-Bt)*10,At=4+Math.min(1,ut.area/220)*11+wt*(.4+r()*.6)+r()*4.5;ut.height=At;const L=Math.max(1,ut.spanW*.92),A=Math.max(1,ut.spanD*.92),$=Math.min(1.1,At*.18);P.position.set(ut.centerX,$*.5,ut.centerZ),P.scale.set(L*1.04,$,A*1.04),P.rotation.set(0,0,0),P.updateMatrix(),S.setMatrixAt(ct,P.matrix),P.position.set(ut.centerX,At*.5,ut.centerZ),P.scale.set(L,At,A),P.rotation.set(0,0,0),P.updateMatrix(),v.setMatrixAt(ct,P.matrix),v.setColorAt(ct,c[Math.floor(r()*c.length)]);const et=.55;if(P.position.set(ut.centerX,At+et*.5,ut.centerZ),P.scale.set(L*1.02,et,A*1.02),P.updateMatrix(),w.setMatrixAt(ct,P.matrix),w.setColorAt(ct,d[Math.floor(r()*d.length)]),ut.area>=40&&r()>.35){const rt=1+r()*1.6;P.position.set(ut.centerX+(r()-.5)*L*.25,At+et+rt*.5,ut.centerZ+(r()-.5)*A*.25),P.scale.set(L*.32,rt,A*.32)}else P.position.set(0,-50,0),P.scale.set(.001,.001,.001);P.updateMatrix(),E.setMatrixAt(ct,P.matrix),ut.area>=60&&r()>.55?(P.position.set(ut.centerX-L*.16,At+et+.32,ut.centerZ+A*.16),P.scale.set(L*.36,1,A*.28),P.rotation.set(.28,0,0)):(P.position.set(0,-50,0),P.scale.set(.001,.001,.001),P.rotation.set(0,0,0)),P.updateMatrix(),C.setMatrixAt(ct,P.matrix)}),v.instanceMatrix.needsUpdate=!0,v.instanceColor&&(v.instanceColor.needsUpdate=!0),w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),E.instanceMatrix.needsUpdate=!0,S.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,o.add(S,v,w,E,C);const D=[];for(let ut=2;ut<n-2;ut+=2)for(let ct=2;ct<e-2;ct+=2){const Bt=ut*e+ct;if(t[Bt]!==3)continue;!(t[(ut-1)*e+ct]===4||t[(ut+1)*e+ct]===4||t[ut*e+(ct-1)]===4||t[ut*e+(ct+1)]===4)&&r()>.42&&D.push({r:ut,c:ct})}const I=new fe(.16,.25,1.4,6),N=new St({color:6045747,roughness:.9}),W=new Fi(1,0),V=new St({roughness:.85,metalness:.02}),B=new ea(.9,2.5,6),U=D.length,O=new mt(I,N,U),j=new mt(W,V,U),Q=new mt(B,V,U);j.castShadow=!0,j.receiveShadow=!0,Q.castShadow=!0,Q.receiveShadow=!0;const yt=[new it("#2d7a47"),new it("#388e52"),new it("#236339"),new it("#479b5c")];D.forEach((ut,ct)=>{const Bt=ut.c-e*.5+.5+(r()-.5)*.6,wt=ut.r-n*.5+.5+(r()-.5)*.6,Yt=.75+r()*.85,At=r()>.65,L=yt[Math.floor(r()*yt.length)];P.position.set(Bt,.7*Yt,wt),P.scale.set(Yt,Yt,Yt),P.rotation.set(0,r()*Math.PI*2,0),P.updateMatrix(),O.setMatrixAt(ct,P.matrix),At?(P.position.set(Bt,2.15*Yt,wt),P.scale.set(Yt*.95,Yt*1.1,Yt*.95),P.updateMatrix(),Q.setMatrixAt(ct,P.matrix),Q.setColorAt(ct,L),P.position.set(0,-50,0),P.scale.set(.001,.001,.001),P.updateMatrix(),j.setMatrixAt(ct,P.matrix),j.setColorAt(ct,L)):(P.position.set(Bt,1.9*Yt,wt),P.scale.set(Yt*1.05,Yt*1.15,Yt*1.05),P.updateMatrix(),j.setMatrixAt(ct,P.matrix),j.setColorAt(ct,L),P.position.set(0,-50,0),P.scale.set(.001,.001,.001),P.updateMatrix(),Q.setMatrixAt(ct,P.matrix),Q.setColorAt(ct,L))}),O.instanceMatrix.needsUpdate=!0,j.instanceMatrix.needsUpdate=!0,Q.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),Q.instanceColor&&(Q.instanceColor.needsUpdate=!0),o.add(O,j,Q);const X=[];for(let ut=4;ut<n-4;ut+=10)for(let ct=4;ct<e-4;ct+=10){const Bt=ut*e+ct;t[Bt]===0&&(t[(ut-1)*e+ct]===2||t[(ut+1)*e+ct]===2||t[ut*e+(ct-1)]===2||t[ut*e+(ct+1)]===2)&&X.push({r:ut,c:ct})}const J=new fe(.1,.12,3,5),at=new St({color:3621201,metalness:.6,roughness:.4}),ot=new zi(.24,6,6),ft=new Ae({color:16639626}),dt=new mt(J,at,X.length),Rt=new mt(ot,ft,X.length);X.forEach((ut,ct)=>{const Bt=ut.c-e*.5+.5,wt=ut.r-n*.5+.5;P.position.set(Bt,1.5,wt),P.scale.set(1,1,1),P.rotation.set(0,0,0),P.updateMatrix(),dt.setMatrixAt(ct,P.matrix),P.position.set(Bt,3.05,wt),P.updateMatrix(),Rt.setMatrixAt(ct,P.matrix)}),dt.instanceMatrix.needsUpdate=!0,Rt.instanceMatrix.needsUpdate=!0,o.add(dt,Rt);const zt=[];for(let ut=0;ut<n;ut++)for(let ct=0;ct<e;ct++)t[ut*e+ct]===4&&zt.push({r:ut,c:ct});const Ot=new sn(1.02,1.02);Ot.rotateX(-Math.PI/2);const qt=new St({color:2001125,roughness:.18,metalness:.35,transparent:!0,opacity:.82}),F=new mt(Ot,qt,zt.length);return F.receiveShadow=!0,zt.forEach((ut,ct)=>{P.position.set(ut.c-e*.5+.5,.12,ut.r-n*.5+.5),P.scale.set(1,1,1),P.rotation.set(0,0,0),P.updateMatrix(),F.setMatrixAt(ct,P.matrix)}),F.instanceMatrix.needsUpdate=!0,o.add(F),i.add(o),{cityGroup:o,buildings:l,bodyMesh:v,roofMesh:w,detailMesh:E,podiumMesh:S,solarMesh:C,trunkMesh:O,crownMesh:j,pineMesh:Q,poleMesh:dt,bulbMesh:Rt,waterMesh:F,waterMat:qt,realisticGroundTexture:a,roofPalette:d,stats:{buildingCount:l.length,treeCount:U,streetlightCount:X.length,waterTileCount:zt.length},setVisible(ut){o.visible=ut},updateWater(ut){!o.visible||!F.visible||(qt.opacity=.78+Math.sin(ut*2)*.05,F.position.y=Math.sin(ut*1.6)*.03)}}}function Mg({parentGroup:i,materials:t,width:e,height:n,rng:s}){const r=(C,P)=>C>=3&&C<n-3&&P>=3&&P<e-3&&(t[C*e+P]===2||t[C*e+P]===3),o=[];for(let C=0;C<900&&o.length<36;C++){const P=4+Math.floor(s()*(n-8)),D=4+Math.floor(s()*(e-8));if(!r(P,D))continue;const I=s()>.5;let N=0;for(let V=1;V<=14;V++){const B=I?P:P+V,U=I?D+V:D;if(!r(B,U))break;N=V}N<7||o.some(V=>Math.hypot(V.baseR-P,V.baseC-D)<8)||o.push({baseR:P,baseC:D,horizontal:I,span:N-1,speed:.45+s()*.45,phase:s()*Math.PI*2,scale:.92+s()*.22})}const l=o.length;if(l===0)return{count:0,update:()=>{}};const c=new zi(.18,7,6),d=new Ct(.42,.62,.24),u=new Ct(.14,.52,.14),m=new Ct(.16,.58,.16),f=new St({roughness:.75}),g=new St({roughness:.8}),_=new St({roughness:.85}),p=new mt(c,f,l),h=new mt(d,g,l),M=new mt(u,g,l),y=new mt(u,g,l),x=new mt(m,_,l),T=new mt(m,_,l),b=[new it("#f1c27d"),new it("#e0ac69"),new it("#c68642"),new it("#8d5524")],v=[new it("#e11d48"),new it("#2563eb"),new it("#f59e0b"),new it("#10b981"),new it("#f8fafc"),new it("#8b5cf6"),new it("#06b6d4")],w=[new it("#1e293b"),new it("#334155"),new it("#475569"),new it("#1e3a8a")];o.forEach((C,P)=>{const D=b[Math.floor(s()*b.length)],I=v[Math.floor(s()*v.length)],N=w[Math.floor(s()*w.length)];p.setColorAt(P,D),h.setColorAt(P,I),M.setColorAt(P,I),y.setColorAt(P,I),x.setColorAt(P,N),T.setColorAt(P,N)}),[p,h,M,y,x,T].forEach(C=>{C.instanceColor&&(C.instanceColor.needsUpdate=!0),i.add(C)});const E=new ae;function S(C){for(let P=0;P<l;P++){const D=o[P],I=.5+.5*Math.sin(C*D.speed+D.phase),N=Math.cos(C*D.speed+D.phase)>=0?1:-1,W=D.baseC+(D.horizontal?I*D.span:0),V=D.baseR+(D.horizontal?0:I*D.span),B=W-e*.5+.5,U=V-n*.5+.5,O=D.horizontal?N>0?Math.PI*.5:-Math.PI*.5:N>0?0:Math.PI,j=D.scale,Q=Math.sin(C*D.speed*7.5+D.phase)*.45;E.position.set(B,.92*j,U),E.rotation.set(0,O,0),E.scale.set(j,j,j),E.updateMatrix(),h.setMatrixAt(P,E.matrix),E.position.set(B,1.44*j,U),E.updateMatrix(),p.setMatrixAt(P,E.matrix);const yt=Math.cos(O)*.29*j,X=-Math.sin(O)*.29*j,J=Math.cos(O)*.11*j,at=-Math.sin(O)*.11*j;E.position.set(B-yt,.9*j,U-X),E.rotation.set(Q,O,0),E.updateMatrix(),M.setMatrixAt(P,E.matrix),E.position.set(B+yt,.9*j,U+X),E.rotation.set(-Q,O,0),E.updateMatrix(),y.setMatrixAt(P,E.matrix),E.position.set(B-J,.3*j,U-at),E.rotation.set(-Q*.9,O,0),E.updateMatrix(),x.setMatrixAt(P,E.matrix),E.position.set(B+J,.3*j,U+at),E.rotation.set(Q*.9,O,0),E.updateMatrix(),T.setMatrixAt(P,E.matrix)}p.instanceMatrix.needsUpdate=!0,h.instanceMatrix.needsUpdate=!0,M.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0}return S(0),{count:l,update:S}}function vg({parentGroup:i,materials:t,width:e,height:n,rng:s}){const r=(D,I)=>D>=3&&D<n-3&&I>=3&&I<e-3&&t[D*e+I]===0,o={compact:{len:1.9,wid:1,h:.65,cabLen:1,cabH:.45},sedan:{len:2.3,wid:1.08,h:.68,cabLen:1.2,cabH:.48},suv:{len:2.5,wid:1.18,h:.82,cabLen:1.55,cabH:.56},bike:{len:1.25,wid:.42,h:.55,cabLen:.5,cabH:.32},bus:{len:4.2,wid:1.32,h:1.45,cabLen:3.8,cabH:.52}},a=[],l=[24,26,49,51,74,76,174,176,199,201,224,226];for(let D=0;D<l.length&&a.length<12;D++){const I=D%2===0,N=l[D],W=N%2===0?-1:1;let V=-1,B=0,U=-1,O=0;for(let j=8;j<(I?e:n)-8;j++)(I?r(N,j):r(j,N))?(U<0&&(U=j),O++,O>B&&(B=O,V=U)):(U=-1,O=0);if(B>=30){const Q=D===1||D===8?"bus":D===3||D===10?"bike":["compact","sedan","suv","bike","bus"][D%3];a.push({type:Q,moving:!0,horizontal:I,fixedCoord:N,start:V+2,span:B-4,dir:W,speed:Q==="bus"?2.6:3.4+s()*2,offset:s()*(B-4)})}}for(let D=0;D<500&&a.length<22;D++){const I=6+Math.floor(s()*(n-12)),N=6+Math.floor(s()*(e-12));if(!r(I,N))continue;const W=t[(I-1)*e+N]===2||t[(I+1)*e+N]===2,V=t[I*e+(N-1)]===2||t[I*e+(N+1)]===2;if(!W&&!V)continue;const B=W;if(!(B?r(I,N-1)&&r(I,N+1):r(I-1,N)&&r(I+1,N))||a.some(Q=>!Q.moving&&Math.hypot(Q.r-I,Q.c-N)<8))continue;const j=["compact","sedan","suv","bike"];a.push({type:j[Math.floor(s()*j.length)],moving:!1,horizontal:B,r:I,c:N,dir:s()>.5?1:-1})}const c=a.length;if(c===0)return{count:0,update:()=>{}};const d=new Ct(1,1,1),u=new Ct(1,1,1),m=new fe(.24,.24,.16,8);m.rotateZ(Math.PI/2);const f=new Ct(.18,.14,.12),g=new St({roughness:.35,metalness:.45}),_=new St({color:1976635,roughness:.2,metalness:.7}),p=new St({color:1120295,roughness:.9}),h=new Ae({color:16708551}),M=new Ae({color:15680580}),y=new mt(d,g,c),x=new mt(u,_,c),T=new mt(m,p,c*4),b=new mt(f,h,c*2),v=new mt(f,M,c*2),w=[new it("#dc2626"),new it("#2563eb"),new it("#e2e8f0"),new it("#475569"),new it("#0d9488"),new it("#f59e0b"),new it("#1f2937")],E=new it("#eab308");a.forEach((D,I)=>{y.setColorAt(I,D.type==="bus"?E:w[Math.floor(s()*w.length)])}),y.instanceColor&&(y.instanceColor.needsUpdate=!0),[y,x,T,b,v].forEach(D=>i.add(D));const S=new ae;function C(D,I,N,W){const V=o[I.type],B=W-e*.5+.5,U=N-n*.5+.5,O=I.horizontal?I.dir>0?Math.PI*.5:-Math.PI*.5:I.dir>0?0:Math.PI;S.position.set(B,.22+V.h*.5,U),S.rotation.set(0,O,0),S.scale.set(V.wid,V.h,V.len),S.updateMatrix(),y.setMatrixAt(D,S.matrix),S.position.set(B,.22+V.h+V.cabH*.45,U),S.scale.set(V.wid*.88,V.cabH,V.cabLen),S.updateMatrix(),x.setMatrixAt(D,S.matrix);const j=Math.sin(O),Q=Math.cos(O),yt=(dt,Rt,zt)=>[B+dt*Q+zt*j,Rt,U-dt*j+zt*Q],X=I.type==="bike"?0:V.wid*.46,J=V.len*.32,at=[[-X,.24,J],[X,.24,J],[-X,.24,-J],[X,.24,-J]];for(let dt=0;dt<4;dt++){const[Rt,zt,Ot]=yt(...at[dt]);S.position.set(Rt,zt,Ot),S.rotation.set(0,O,0),S.scale.set(1,1,1),S.updateMatrix(),T.setMatrixAt(D*4+dt,S.matrix)}const ot=V.wid*.3,ft=V.len*.5;for(let dt=0;dt<2;dt++){const Rt=dt===0?-ot:ot,[zt,Ot,qt]=yt(Rt,.36,ft);S.position.set(zt,Ot,qt),S.rotation.set(0,O,0),S.scale.set(1,1,1),S.updateMatrix(),b.setMatrixAt(D*2+dt,S.matrix);const[F,ut,ct]=yt(Rt,.36,-ft);S.position.set(F,ut,ct),S.updateMatrix(),v.setMatrixAt(D*2+dt,S.matrix)}}a.forEach((D,I)=>{D.moving||C(I,D,D.r,D.c)});function P(D){for(let I=0;I<c;I++){const N=a[I];if(!N.moving)continue;const W=((N.offset+D*N.speed)%N.span+N.span)%N.span,V=N.dir>0?N.start+W:N.start+N.span-W,B=N.horizontal?N.fixedCoord:V,U=N.horizontal?V:N.fixedCoord;C(I,N,B,U)}y.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,T.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,v.instanceMatrix.needsUpdate=!0}return P(0),{count:c,update:P}}function Sg({parentGroup:i,materials:t,width:e,height:n,rng:s}){const r=(h,M,y)=>h>=0&&h<n&&M>=0&&M<e&&t[h*e+M]===y,o=(h,M)=>r(h,M,2)&&(r(h-1,M,0)||r(h+1,M,0)||r(h,M-1,0)||r(h,M+1,0)),a=[],l=[],c=[],d=[],u=[],m=[22,28,72,78,122,128,172,178,222,228],f=[22,28,122,128,172,178,222,228];for(const h of m)for(let M=10;M<e-10;M+=12)o(h,M)&&s()>.25&&a.push({r:h,c:M});for(const h of f)for(let M=10;M<n-10;M+=14)o(M,h)&&!a.some(y=>Math.hypot(y.r-M,y.c-h)<5)&&s()>.35&&a.push({r:M,c:h});for(let h=4;h<n-4;h+=2)for(let M=4;M<e-4;M+=2)t[h*e+M]===3?(r(h-1,M,2)||r(h+1,M,2)||r(h,M-1,2)||r(h,M+1,2))&&s()>.45&&c.length<95?c.push({r:h,c:M}):s()>.74?d.push({r:h,c:M}):s()>.89&&u.length<70&&u.push({r:h,c:M}):o(h,M)&&(h%8===0||M%8===0)&&l.length<36&&!a.some(x=>Math.hypot(x.r-h,x.c-M)<3)&&s()>.45&&l.push({r:h,c:M});const g=new ae;if(a.length>0){const h=new fe(.16,.24,1.8,6),M=new St({color:6045747,roughness:.9}),y=new Fi(1.15,0),x=new St({roughness:.82}),T=new mt(h,M,a.length),b=new mt(y,x,a.length),v=[new it("#2f855a"),new it("#38a169"),new it("#48bb78")];a.forEach((w,E)=>{const S=.85+s()*.45,C=w.c-e*.5+.5,P=w.r-n*.5+.5;g.position.set(C,.9*S,P),g.scale.set(S,S,S),g.rotation.set(0,s()*Math.PI,0),g.updateMatrix(),T.setMatrixAt(E,g.matrix),g.position.set(C,2.35*S,P),g.scale.set(S*1.05,S*1.1,S*1.05),g.updateMatrix(),b.setMatrixAt(E,g.matrix),b.setColorAt(E,v[Math.floor(s()*v.length)])}),T.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,b.instanceColor&&(b.instanceColor.needsUpdate=!0),i.add(T,b)}if(c.length>0){const h=new Ct(1.5,.75,1),M=new St({color:2582345,roughness:.9}),y=new mt(h,M,c.length);c.forEach((x,T)=>{g.position.set(x.c-e*.5+.5,.38,x.r-n*.5+.5),g.scale.set(1,1,1),g.rotation.set(0,0,0),g.updateMatrix(),y.setMatrixAt(T,g.matrix)}),y.instanceMatrix.needsUpdate=!0,i.add(y)}if(d.length>0){const h=new Fi(.48,0),M=new St({roughness:.9}),y=new mt(h,M,d.length),x=[new it("#2f855a"),new it("#276749"),new it("#38a169")];d.forEach((T,b)=>{const v=.75+s()*.65;g.position.set(T.c-e*.5+.5,.34*v,T.r-n*.5+.5),g.scale.set(v*1.2,v*.8,v*1.2),g.rotation.set(0,s()*Math.PI,0),g.updateMatrix(),y.setMatrixAt(b,g.matrix),y.setColorAt(b,x[Math.floor(s()*x.length)])}),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),i.add(y)}if(u.length>0){const h=new Ct(1.3,.28,1.1),M=new St({roughness:.75}),y=new mt(h,M,u.length),x=[new it("#f43f5e"),new it("#facc15"),new it("#ec4899"),new it("#a855f7")];u.forEach((T,b)=>{g.position.set(T.c-e*.5+.5,.14,T.r-n*.5+.5),g.scale.set(1,1,1),g.rotation.set(0,0,0),g.updateMatrix(),y.setMatrixAt(b,g.matrix),y.setColorAt(b,x[Math.floor(s()*x.length)])}),y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),i.add(y)}if(l.length>0){const h=new Ct(.95,.48,.95),M=new St({color:9741240,roughness:.85}),y=new zi(.45,6,5),x=new St({color:3050327,roughness:.85}),T=new mt(h,M,l.length),b=new mt(y,x,l.length);l.forEach((v,w)=>{const E=v.c-e*.5+.5,S=v.r-n*.5+.5;g.position.set(E,.24,S),g.scale.set(1,1,1),g.rotation.set(0,0,0),g.updateMatrix(),T.setMatrixAt(w,g.matrix),g.position.set(E,.62,S),g.updateMatrix(),b.setMatrixAt(w,g.matrix)}),T.instanceMatrix.needsUpdate=!0,b.instanceMatrix.needsUpdate=!0,i.add(T,b)}let _=-1,p=-1;for(let h=40;h<90&&_<0;h++)for(let M=40;M<90;M++)if(r(h,M,3)&&r(h-2,M,3)&&r(h+2,M,3)&&r(h,M-2,3)&&r(h,M+2,3)){_=h,p=M;break}if(_>=0){const h=p-e*.5+.5,M=_-n*.5+.5,y=new te(new fe(2.6,2.8,.55,16),new St({color:13358561,roughness:.7}));y.position.set(h,.28,M);const x=new te(new fe(2.2,2.2,.12,16),new St({color:3718648,roughness:.15,metalness:.35}));x.position.set(h,.54,M);const T=new te(new fe(.28,.45,1.5,10),new St({color:9741240,roughness:.6}));T.position.set(h,.9,M),i.add(y,x,T)}return{roadsideTrees:a.length,hedges:c.length,shrubCount:d.length,flowerCount:u.length,planterCount:l.length}}function yg({parentGroup:i,materials:t,width:e,height:n,rng:s}){const r=(U,O,j)=>U>=0&&U<n&&O>=0&&O<e&&t[Math.round(U)*e+Math.round(O)]===j,o=(U,O)=>r(U,O,2)&&(r(U-1,O,0)||r(U+1,O,0)||r(U,O-1,0)||r(U,O+1,0)),a=(U,O)=>({x:O-e*.5+.5,z:U-n*.5+.5}),l=[],c=[],d=(U,O,j,Q=[2,3],yt=!1)=>{const X=Math.round(U),J=Math.round(O);if(X<2||X>=n-2||J<2||J>=e-2||!Q.includes(t[X*e+J]))return!1;if(l.push({r:U,c:O,rot:j}),yt){const at=J+2<e-2&&Q.includes(t[X*e+J+2])?J+2:J-2;Q.includes(t[X*e+at])&&c.push({r:X,c:at})}return!0};d(49,55,0,[3],!0),d(49,67,0,[3],!1),d(79,55,Math.PI,[3],!0),d(79,67,Math.PI,[3],!1),d(64,46,Math.PI*.5,[3],!1),d(171,163,0,[3],!0),d(171,175,0,[3],!1),d(201,169,Math.PI,[3],!0),d(186,154,Math.PI*.5,[3],!1);const u=a(140.3,91.1),m=[{r:109,c:78,bin:!0},{r:109,c:104,bin:!1},{r:172,c:80,bin:!0},{r:172,c:102,bin:!1},{r:140,c:131,bin:!0}];for(const U of m)if(r(U.r,U.c,3)){const O=a(U.r,U.c),j=Math.atan2(u.x-O.x,u.z-O.z);d(U.r,U.c,j,[3],U.bin)}d(28,42,0,[2],!0),d(72,112,Math.PI,[2],!0),d(178,138,0,[2],!0),d(222,68,Math.PI,[2],!0);const f=[],g=[],_=(U,O,j,Q,yt=-1,X=3)=>{const J=j-U,at=Q-O,ot=Math.hypot(J,at),ft=2,dt=Math.floor(ot/ft),Rt=Math.atan2(-J,at);for(let zt=0;zt<dt;zt++){const Ot=(zt+.5)*ft;if(yt>=0&&Math.abs(Ot-yt)<X)continue;const qt=Ot/ot,F=U+J*qt,ut=O+at*qt;if(r(F,ut,4)||r(F,ut,1))continue;const ct=a(F,ut);f.push({wx:ct.x,wz:ct.z,rot:Rt,len:ft})}};_(46,43,46,79,18,3),_(82,43,82,79,18,3),_(46,43,82,43,18,3),_(46,79,82,79,18,3),g.push({...a(46,61),rot:0}),g.push({...a(82,61),rot:0}),_(168,151,168,187,18,3),_(204,151,204,187,18,3),_(168,151,204,151,18,3),_(168,187,204,187,18,3),g.push({...a(168,169),rot:0}),g.push({...a(186,151),rot:Math.PI*.5});const p=30.5,h=37.5,M=96;for(let U=0;U<M;U++){const O=U/M*Math.PI*2;if(Math.abs(Math.sin(O*2))<.16)continue;const Q=140.3+Math.sin(O)*p,yt=91.1+Math.cos(O)*h;if(!r(Q,yt,3))continue;const X=Math.cos(O)*p,J=-Math.sin(O)*h,at=Math.atan2(-X,J),ot=a(Q,yt);f.push({wx:ot.x,wz:ot.z,rot:at,len:2.15})}_(28,48,28,62,-1,0),_(172,156,172,170,-1,0);const y=[],x=[];for(let U=6;U<n-6;U+=4)for(let O=6;O<e-6;O+=4)o(U,O)&&((O%25===22||U%25===22)&&y.length<28&&s()>.45?y.push({r:U,c:O}):c.length<18&&s()>.88?c.push({r:U,c:O}):x.length<6&&s()>.96&&x.push({r:U,c:O}));const T=new ae;if(l.length>0){const U=new Ct(2.2,.08,.21),O=new Ct(2.2,.17,.08),j=new Ct(.14,.58,.72),Q=new St({color:11817737,roughness:.72}),yt=new St({color:1976635,metalness:.65,roughness:.35}),X=new mt(U,Q,l.length*3),J=new mt(O,Q,l.length*2),at=new mt(j,yt,l.length*2);l.forEach((ot,ft)=>{const dt=a(ot.r,ot.c),Rt=Math.cos(ot.rot),zt=Math.sin(ot.rot),Ot=[-.22,0,.22];for(let F=0;F<3;F++){const ut=Ot[F];T.position.set(dt.x+zt*ut,.48,dt.z+Rt*ut),T.rotation.set(0,ot.rot,0),T.scale.set(1,1,1),T.updateMatrix(),X.setMatrixAt(ft*3+F,T.matrix)}const qt=[.68,.89];for(let F=0;F<2;F++)T.position.set(dt.x-zt*.32,qt[F],dt.z-Rt*.32),T.rotation.set(-.14,ot.rot,0),T.updateMatrix(),J.setMatrixAt(ft*2+F,T.matrix);for(let F=0;F<2;F++){const ut=F===0?-.88:.88;T.position.set(dt.x+ut*Rt,.29,dt.z-ut*zt),T.rotation.set(0,ot.rot,0),T.updateMatrix(),at.setMatrixAt(ft*2+F,T.matrix)}}),X.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,i.add(X,J,at)}if(f.length>0){const U=new Ct(1,.09,.09),O=new Ct(.16,1.12,.16),j=new Ct(.06,.84,.06),Q=new St({color:3359061,metalness:.65,roughness:.38}),yt=new St({color:6583435,metalness:.6,roughness:.35}),X=new mt(U,yt,f.length),J=new mt(U,Q,f.length),at=new mt(O,Q,f.length),ot=new mt(j,Q,f.length*3);f.forEach((ft,dt)=>{const Rt=Math.cos(ft.rot),zt=Math.sin(ft.rot);T.rotation.set(0,ft.rot,0),T.scale.set(ft.len,1,1),T.position.set(ft.wx,1.04,ft.wz),T.updateMatrix(),X.setMatrixAt(dt,T.matrix),T.position.set(ft.wx,.24,ft.wz),T.updateMatrix(),J.setMatrixAt(dt,T.matrix),T.scale.set(1,1,1),T.position.set(ft.wx-Rt*(ft.len*.48),.56,ft.wz+zt*(ft.len*.48)),T.updateMatrix(),at.setMatrixAt(dt,T.matrix);const Ot=[-.55,0,.55];for(let qt=0;qt<3;qt++){const F=Ot[qt];T.position.set(ft.wx+Rt*F,.64,ft.wz-zt*F),T.updateMatrix(),ot.setMatrixAt(dt*3+qt,T.matrix)}}),X.instanceMatrix.needsUpdate=!0,J.instanceMatrix.needsUpdate=!0,at.instanceMatrix.needsUpdate=!0,ot.instanceMatrix.needsUpdate=!0,i.add(X,J,at,ot)}const b=new St({color:4674921,roughness:.7}),v=new St({color:1976635,metalness:.6,roughness:.35});if(g.forEach(U=>{const O=new vn,j=new te(new Ct(.55,2.3,.55),b);j.position.set(-2.9,1.15,0);const Q=new te(new Ct(.55,2.3,.55),b);Q.position.set(2.9,1.15,0);const yt=new te(new Ct(6.4,.32,.45),v);yt.position.set(0,2.35,0),O.add(j,Q,yt),O.position.set(U.wx,0,U.wz),O.rotation.y=U.rot,i.add(O)}),c.length>0){const U=new mt(new fe(.24,.2,.78,8),new St({color:1483594,roughness:.6}),c.length);c.forEach((O,j)=>{const Q=a(O.r,O.c);T.position.set(Q.x,.39,Q.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),U.setMatrixAt(j,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U)}if(y.length>0){const U=new mt(new fe(.14,.16,.85,6),new St({color:16096779,metalness:.4,roughness:.45}),y.length);y.forEach((O,j)=>{const Q=a(O.r,O.c);T.position.set(Q.x,.42,Q.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),U.setMatrixAt(j,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U)}if(x.length>0){const U=new mt(new Ct(.95,1.35,.7),new St({color:6583435,metalness:.35,roughness:.55}),x.length);x.forEach((O,j)=>{const Q=a(O.r,O.c);T.position.set(Q.x,.68,Q.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),U.setMatrixAt(j,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U)}const w=[];for(let U=22;U<n-20;U+=50)for(let O=28;O<e-20;O+=50)o(U,O)&&w.length<14&&w.push({r:U,c:O});if(w.length>0){const U=new mt(new fe(.16,.2,.72,8),new St({color:14427686,roughness:.45}),w.length);w.forEach((O,j)=>{const Q=a(O.r,O.c);T.position.set(Q.x,.36,Q.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),U.setMatrixAt(j,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U)}const E=c.slice(0,Math.min(10,c.length));if(E.length>0){const U=new mt(new fe(.24,.2,.78,8),new St({color:2450411,roughness:.55}),E.length);E.forEach((O,j)=>{const Q=a(O.r,O.c);T.position.set(Q.x+.65,.39,Q.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),U.setMatrixAt(j,T.matrix)}),U.instanceMatrix.needsUpdate=!0,i.add(U)}const S=[{r:28,c:168},{r:72,c:184},{r:78,c:118},{r:178,c:42}].filter(U=>r(U.r,U.c,2));if(S.length>0){const U=new St({color:9741240,metalness:.7,roughness:.3}),O=new mt(new Ct(1.8,.55,.5),U,S.length);S.forEach((j,Q)=>{const yt=a(j.r,j.c);T.position.set(yt.x,.28,yt.z),T.rotation.set(0,0,0),T.scale.set(1,1,1),T.updateMatrix(),O.setMatrixAt(Q,T.matrix)}),O.instanceMatrix.needsUpdate=!0,i.add(O)}const C=[{r:28,c:60,rot:0,bayR:27},{r:72,c:160,rot:Math.PI,bayR:73},{r:122,c:192,rot:Math.PI,bayR:123},{r:178,c:90,rot:0,bayR:177},{r:178,c:215,rot:0,bayR:177},{r:222,c:140,rot:Math.PI,bayR:223}];let P=0;const D=new St({color:3359061,metalness:.6,roughness:.35}),I=new St({color:3718648,roughness:.2,transparent:!0,opacity:.72}),N=new St({color:2450411,roughness:.4}),W=new Ae({color:16436245});C.forEach(U=>{if(!r(U.r,U.c,2))return;P++;const O=new vn,j=a(U.r,U.c),Q=new te(new Ct(3.8,.18,1.7),I);Q.position.set(0,2.35,0);const yt=new te(new Ct(3.6,2.2,.12),I);yt.position.set(0,1.15,-.75);const X=new te(new Ct(2.4,.25,.55),new St({color:11817737}));X.position.set(0,.48,-.35);const J=new te(new fe(.08,.08,2.35,6),D);J.position.set(-1.7,1.18,-.7);const at=J.clone();at.position.set(1.7,1.18,-.7);const ot=new te(new fe(.07,.07,2.9,6),D);ot.position.set(2.2,1.45,.3);const ft=new te(new Ct(.7,.7,.1),N);if(ft.position.set(2.2,2.7,.3),O.add(Q,yt,X,J,at,ot,ft),O.position.set(j.x,0,j.z),O.rotation.y=U.rot,i.add(O),r(U.bayR,U.c,0)){const dt=new te(new sn(4.5,.32),W);dt.rotation.x=-Math.PI/2,dt.position.set(j.x,.06,U.bayR-n*.5+.5),i.add(dt)}});const V=[{r:103,c:140},{r:147,c:190}];let B=0;return V.forEach(U=>{if(!r(U.r,U.c,2))return;B++;const O=a(U.r,U.c),j=new te(new Ct(2,1.9,2),new St({color:14251782,roughness:.6}));j.position.set(O.x,.95,O.z);const Q=new te(new Ct(2.4,.28,2.4),D);Q.position.set(O.x,2.04,O.z),i.add(j,Q)}),{benchCount:l.length,binCount:c.length+E.length,bollardCount:y.length,fenceCount:f.length,gateCount:g.length,cabinetCount:x.length,hydrantCount:w.length,bikeRackCount:S.length,busStopCount:P,kioskCount:B}}function Eg({parentGroup:i,materials:t,width:e,height:n}){const s=(v,w,E)=>v>=0&&v<n&&w>=0&&w<e&&t[v*e+w]===E,r=[{r:25,c:25},{r:25,c:125},{r:25,c:200},{r:50,c:150},{r:75,c:200},{r:125,c:200},{r:175,c:50},{r:175,c:150},{r:200,c:200},{r:225,c:125}].filter(v=>s(v.r,v.c,0)&&s(v.r+3,v.c+3,2)),o=r.length,a=new ae;let l=null,c=null,d=null;if(o>0){const v=new fe(.16,.2,5.2,6),w=new Ct(3.2,.18,.18),E=new Ct(.65,1.75,.55),S=new zi(.22,8,8),C=new St({color:3359061,metalness:.65,roughness:.35}),P=new St({color:988970,roughness:.5}),D=new mt(v,C,o),I=new mt(w,C,o),N=new mt(E,P,o);l=new mt(S,new Ae,o),c=new mt(S,new Ae,o),d=new mt(S,new Ae,o),r.forEach((W,V)=>{const B=W.c+3-e*.5+.5,U=W.r+3-n*.5+.5;a.position.set(B,2.6,U),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),D.setMatrixAt(V,a.matrix),a.position.set(B-1.5,4.95,U),a.updateMatrix(),I.setMatrixAt(V,a.matrix);const O=B-2.6;a.position.set(O,4.4,U),a.updateMatrix(),N.setMatrixAt(V,a.matrix),a.position.set(O,4.95,U+.22),a.updateMatrix(),l.setMatrixAt(V,a.matrix),a.position.set(O,4.4,U+.22),a.updateMatrix(),c.setMatrixAt(V,a.matrix),a.position.set(O,3.85,U+.22),a.updateMatrix(),d.setMatrixAt(V,a.matrix)}),[D,I,N,l,c,d].forEach(W=>{W.instanceMatrix.needsUpdate=!0,i.add(W)})}const u=[],m=[];r.forEach(v=>{u.push({r:v.r+4,c:v.c+1,rot:0}),u.push({r:v.r-4,c:v.c-1,rot:0}),u.push({r:v.r+1,c:v.c-4,rot:Math.PI*.5}),u.push({r:v.r-1,c:v.c+4,rot:Math.PI*.5})});for(let v=15;v<e-15;v+=25)s(26,v,0)&&m.push({r:26,c:v,rot:0}),s(176,v,0)&&m.push({r:176,c:v,rot:0});const f=new Ae({color:14870768});if(u.length>0){const v=new sn(2.2,.32);v.rotateX(-Math.PI/2);const w=new mt(v,f,u.length);u.forEach((E,S)=>{a.position.set(E.c-e*.5+.5,.06,E.r-n*.5+.5),a.rotation.set(0,E.rot,0),a.scale.set(1,1,1),a.updateMatrix(),w.setMatrixAt(S,a.matrix)}),w.instanceMatrix.needsUpdate=!0,i.add(w)}if(m.length>0){const v=new sn(1.4,.42);v.rotateX(-Math.PI/2);const w=new mt(v,f,m.length);m.forEach((E,S)=>{a.position.set(E.c-e*.5+.5,.06,E.r-n*.5+.5),a.rotation.set(0,E.rot,0),a.scale.set(1,1,1),a.updateMatrix(),w.setMatrixAt(S,a.matrix)}),w.instanceMatrix.needsUpdate=!0,i.add(w)}const g=[],_=[];for(let v=18;v<e-18;v+=20)s(25,v,0)&&g.push({r:25,c:v}),s(75,v,0)&&g.push({r:75,c:v}),s(175,v,0)&&g.push({r:175,c:v}),s(225,v,0)&&g.push({r:225,c:v}),s(27,v,0)&&_.push({r:27,c:v}),s(177,v,0)&&_.push({r:177,c:v});if(g.length>0){const v=new fe(.4,.4,.05,10),w=new St({color:2042167,metalness:.7,roughness:.4}),E=new mt(v,w,g.length);g.forEach((S,C)=>{a.position.set(S.c-e*.5+.5,.04,S.r-n*.5+.5),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),E.setMatrixAt(C,a.matrix)}),E.instanceMatrix.needsUpdate=!0,i.add(E)}if(_.length>0){const v=new Ct(.75,.05,.45),w=new St({color:3359061,metalness:.6,roughness:.5}),E=new mt(v,w,_.length);_.forEach((S,C)=>{a.position.set(S.c-e*.5+.5,.04,S.r-n*.5+.5),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),E.setMatrixAt(C,a.matrix)}),E.instanceMatrix.needsUpdate=!0,i.add(E)}const p=[{r:22,c:40,label:"40",bg:"#f8fafc",fg:"#dc2626"},{r:28,c:140,label:"NO P",bg:"#dc2626",fg:"#ffffff"},{r:47,c:140,label:"XING",bg:"#facc15",fg:"#111827"},{r:72,c:88,label:"40",bg:"#f8fafc",fg:"#dc2626"},{r:78,c:182,label:"P",bg:"#2563eb",fg:"#ffffff"},{r:122,c:170,label:"NO P",bg:"#dc2626",fg:"#ffffff"},{r:172,c:80,label:"40",bg:"#f8fafc",fg:"#dc2626"},{r:178,c:162,label:"XING",bg:"#facc15",fg:"#111827"},{r:197,c:210,label:"P",bg:"#2563eb",fg:"#ffffff"},{r:222,c:112,label:"AVE 9",bg:"#15803d",fg:"#ffffff"},{r:110,c:22,label:"AVE 2",bg:"#15803d",fg:"#ffffff"},{r:160,c:172,label:"XING",bg:"#facc15",fg:"#111827"}].filter(v=>s(v.r,v.c,2));if(p.length>0){const v=new St({color:4674921,metalness:.5}),w=new mt(new fe(.08,.09,2.5,5),v,p.length),E=new Ct(.95,.72,.12);p.forEach((S,C)=>{const P=S.c-e*.5+.5,D=S.r-n*.5+.5;a.position.set(P,1.25,D),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),w.setMatrixAt(C,a.matrix);const I=document.createElement("canvas");I.width=64,I.height=48;const N=I.getContext("2d");N.fillStyle=S.bg,N.fillRect(0,0,64,48),N.strokeStyle="#111827",N.lineWidth=3,N.strokeRect(2,2,60,44),N.fillStyle=S.fg,N.font="bold 20px Arial",N.textAlign="center",N.textBaseline="middle",N.fillText(S.label,32,24);const W=new ta(I);W.colorSpace=we;const V=new te(E,new Ae({map:W}));V.position.set(P,2.5,D),i.add(V)}),w.instanceMatrix.needsUpdate=!0,i.add(w)}const h=new it(16723502),M=new it(16498468),y=new it(2278750),x=new it(2042167);let T=-1;function b(v){if(o===0)return;const w=Math.floor(v*2)%16;if(w!==T){T=w;for(let E=0;E<o;E++){const S=(w+E%2*8)%16,C=S<7,P=S===7,D=S>=8;l.setColorAt(E,D?h:x),c.setColorAt(E,P?M:x),d.setColorAt(E,C?y:x)}l.instanceColor&&(l.instanceColor.needsUpdate=!0),c.instanceColor&&(c.instanceColor.needsUpdate=!0),d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}return b(0),{signalCount:o,stopLineCount:u.length,laneArrowCount:m.length,manholeCount:g.length,drainCount:_.length,signCount:p.length,update:b}}function bg(i,t,e="#1e1b18",n="#f59e0b"){const s=document.createElement("canvas");s.width=256,s.height=64;const r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,256,64),r.strokeStyle=n,r.lineWidth=4,r.strokeRect(2,2,252,60),r.fillStyle="#f8fafc",r.font="bold 19px Segoe UI, Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(i,128,t?23:32),t&&(r.fillStyle=n,r.font="bold 11.5px Segoe UI, Arial, sans-serif",r.fillText(t,128,46));const o=new ta(s);return o.colorSpace=we,o}function Tg({parentGroup:i,materials:t,width:e,height:n}){const s=(b,v,w)=>b>=0&&b<n&&v>=0&&v<e&&t[Math.round(b)*e+Math.round(v)]===w,r=(b,v)=>({x:v-e*.5+.5,z:b-n*.5+.5}),o={"25,150":{name:"GREENWOOD RESIDENCY",sub:"RESIDENTIAL COMPLEX",style:"brick_railing",accent:"#4ade80"},"50,175":{name:"TECH PARK",sub:"INNOVATION CAMPUS",style:"charcoal_security",accent:"#38bdf8"},"75,100":{name:"CITY SQUARE",sub:"COMMERCIAL HUB",style:"sandstone_wall",accent:"#fbbf24"},"100,200":{name:"CENTRAL PLAZA",sub:"MIXED-USE DISTRICT",style:"alternating_wall_rail",accent:"#f472b6"},"175,25":{name:"COMMUNITY CENTRE",sub:"PUBLIC & CIVIC",style:"charcoal_security",accent:"#a78bfa"},"175,200":{name:"METRO TOWERS",sub:"OFFICE & CORPORATE",style:"sandstone_wall",accent:"#fb923c"},"0,50":{name:"OAKWOOD HEIGHTS",sub:"RESIDENTIAL ENCLAVE",style:"brick_railing",accent:"#86efac"},"50,125":{name:"CIVIC ENCLAVE",sub:"INSTITUTIONAL",style:"alternating_wall_rail",accent:"#93c5fd"},"100,0":{name:"RIVERVIEW CAMPUS",sub:"OFFICE PARK",style:"charcoal_security",accent:"#67e8f9"},"150,200":{name:"SUNRISE APARTMENTS",sub:"RESIDENTIAL BLOCK",style:"brick_railing",accent:"#fda4af"},"200,75":{name:"EASTGATE BUSINESS",sub:"COMMERCIAL COMPLEX",style:"sandstone_wall",accent:"#fcd34d"},"200,150":{name:"HARBOUR COURT",sub:"MIXED RESIDENCY",style:"alternating_wall_rail",accent:"#c4b5fd"}},a=["brick_railing","sandstone_wall","charcoal_security","alternating_wall_rail"],l=[0,25,50,75,100,125,150,175,200,225],c=[],d=[];for(let b=0;b<l.length;b++)for(let v=0;v<l.length;v++){const w=l[b],E=l[v],S=`${w},${E}`,C=w+3,P=w+22,D=E+3,I=E+22;let N=0,W=0;for(let B=C;B<=P;B++)for(let U=D;U<=I;U++){const O=t[B*e+U];O===1?N++:(O===3||O===4)&&W++}if(N<35)continue;if(Array.from({length:20},(B,U)=>t[C*e+(D+U)]===2).every(Boolean)&&Array.from({length:20},(B,U)=>t[P*e+(D+U)]===2).every(Boolean)&&Array.from({length:20},(B,U)=>t[(C+U)*e+D]===2).every(Boolean)&&Array.from({length:20},(B,U)=>t[(C+U)*e+I]===2).every(Boolean)&&W===0){const B=o[S];if(!(B||(b*3+v*5)%5!==0&&(b+v)%2===0||(b*7+v)%3===0))continue;const O=B?B.style:a[(b+v)%a.length],j=b%2===0?"south":"north",Q=(b+v)%3===0?v%2===0?"west":"east":null;c.push({key:S,name:B?B.name:null,sub:B?B.sub:null,accent:B?B.accent:"#f59e0b",hasBooth:!!(B&&(S==="25,150"||S==="50,175"||S==="175,200"||S==="75,100"||S==="100,0")),r0:C+.3,r1:P-.3,c0:D+.3,c1:I-.3,style:O,gateSide:j,pedGateSide:Q})}else if(W>0&&N>=60){const B=a[(b+v)%a.length];for(let U=C;U<=P;U+=2)for(let O=D;O<=I;O+=2){if(!s(U,O,2))continue;const j=s(U-1,O,0)||s(U-1,O,3),Q=s(U+1,O,0)||s(U+1,O,3),yt=s(U,O-1,0)||s(U,O-1,3),X=s(U,O+1,0)||s(U,O+1,3);if(!j&&!Q&&!yt&&!X||Math.abs(O-(D+I)*.5)<2.2||Math.abs(U-(C+P)*.5)<2.2)continue;const J=j||Q?0:Math.PI*.5,at=r(U,O);d.push({wx:at.x,wz:at.z,rot:J,len:2,style:B})}}}const u=[],m=[],f=[],g=[],_=[],p=[],h={brickWall:new it("#9a4630"),sandstone:new it("#a86444"),concreteWall:new it("#cbd5e1"),darkBrown:new it("#2d1810"),charcoal:new it("#141820"),brownPillar:new it("#7c3f2c"),sandPillar:new it("#b8875e"),darkPillar:new it("#3b2314")};function M(b,v,w,E,S,C){S==="brick_railing"?(u.push({wx:b,wz:v,rot:w,len:E,h:.58,color:h.brickWall}),m.push({wx:b,wz:v,rot:w,len:E,baseY:.58,color:h.darkBrown}),C%2===0&&f.push({wx:b,wz:v,rot:w,h:1.52,color:h.sandPillar})):S==="sandstone_wall"?(u.push({wx:b,wz:v,rot:w,len:E,h:1.18,color:h.sandstone}),C%2===0&&f.push({wx:b,wz:v,rot:w,h:1.54,color:h.darkPillar})):S==="charcoal_security"?(m.push({wx:b,wz:v,rot:w,len:E,baseY:.12,color:h.charcoal}),C%2===0&&f.push({wx:b,wz:v,rot:w,h:1.52,color:h.brownPillar})):(C%2===0?u.push({wx:b,wz:v,rot:w,len:E,h:1.05,color:h.concreteWall}):(u.push({wx:b,wz:v,rot:w,len:E,h:.38,color:h.brickWall}),m.push({wx:b,wz:v,rot:w,len:E,baseY:.38,color:h.darkBrown})),C%2===0&&f.push({wx:b,wz:v,rot:w,h:1.48,color:h.brickWall}))}const y=(b,v,w,E,S,C=0)=>{const P=w-b,D=E-v,I=Math.hypot(P,D),N=2,W=Math.floor(I/N),V=I*.5,B=Math.atan2(-P,D);for(let U=0;U<W;U++){const O=(U+.5)*N;if(C>0&&Math.abs(O-V)<C)continue;const j=O/I,Q=b+P*j,yt=v+D*j;if(s(Q,yt,1)||s(Q,yt,0)||s(Q,yt,4))continue;const X=r(Q,yt);M(X.x,X.z,B,N,S,U)}};c.forEach(b=>{const v=(b.r0+b.r1)*.5,w=(b.c0+b.c1)*.5;y(b.r0,b.c0,b.r0,b.c1,b.style,b.gateSide==="north"?2.4:b.pedGateSide==="north"?1.4:0),y(b.r1,b.c0,b.r1,b.c1,b.style,b.gateSide==="south"?2.4:b.pedGateSide==="south"?1.4:0),y(b.r0,b.c0,b.r1,b.c0,b.style,b.gateSide==="west"?2.4:b.pedGateSide==="west"?1.4:0),y(b.r0,b.c1,b.r1,b.c1,b.style,b.gateSide==="east"?2.4:b.pedGateSide==="east"?1.4:0);const E=b.style==="charcoal_security"?h.brownPillar:h.darkPillar;[[b.r0,b.c0],[b.r0,b.c1],[b.r1,b.c0],[b.r1,b.c1]].forEach(([P,D])=>{const I=r(P,D);f.push({wx:I.x,wz:I.z,rot:0,h:1.62,color:E})});const S=b.gateSide==="north"?b.r0:b.r1,C=r(S,w);if(g.push({wx:C.x,wz:C.z,rot:0,halfW:2.35,isMain:!0}),b.name&&p.push({wx:C.x+3.9,wz:C.z+(b.gateSide==="north"?-.35:.35),rot:b.gateSide==="north"?Math.PI:0,title:b.name,sub:b.sub,accent:b.accent}),b.hasBooth&&_.push({wx:C.x-3.7,wz:C.z+(b.gateSide==="north"?.9:-.9)}),b.pedGateSide){const P=b.pedGateSide==="west"?b.c0:b.c1,D=r(v,P);g.push({wx:D.x,wz:D.z,rot:Math.PI*.5,halfW:1.4,isMain:!1})}}),d.forEach((b,v)=>{M(b.wx,b.wz,b.rot,b.len,b.style,v)});const x=new ae;if(u.length>0){const b=new Ct(1,1,.32),v=new St({roughness:.85,metalness:.05}),w=new mt(b,v,u.length);u.forEach((E,S)=>{x.position.set(E.wx,E.h*.5,E.wz),x.rotation.set(0,E.rot,0),x.scale.set(E.len,E.h,1),x.updateMatrix(),w.setMatrixAt(S,x.matrix),w.setColorAt(S,E.color)}),w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),i.add(w)}if(m.length>0){const b=new Ct(1,.09,.09),v=new Ct(.07,.78,.07),w=new St({metalness:.6,roughness:.38}),E=new mt(b,w,m.length),S=new mt(b,w,m.length),C=new mt(v,w,m.length*3);m.forEach((P,D)=>{const I=Math.cos(P.rot),N=Math.sin(P.rot);x.rotation.set(0,P.rot,0),x.scale.set(P.len,1,1),x.position.set(P.wx,P.baseY+.76,P.wz),x.updateMatrix(),E.setMatrixAt(D,x.matrix),E.setColorAt(D,P.color),x.position.set(P.wx,P.baseY+.08,P.wz),x.updateMatrix(),S.setMatrixAt(D,x.matrix),S.setColorAt(D,P.color),x.scale.set(1,1,1);const W=[-.55,0,.55];for(let V=0;V<3;V++)x.position.set(P.wx+I*W[V],P.baseY+.41,P.wz-N*W[V]),x.updateMatrix(),C.setMatrixAt(D*3+V,x.matrix),C.setColorAt(D*3+V,P.color)}),[E,S,C].forEach(P=>{P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0),i.add(P)})}if(f.length>0){const b=new Ct(.38,1,.38),v=new St({roughness:.75}),w=new mt(b,v,f.length);f.forEach((E,S)=>{x.position.set(E.wx,E.h*.5,E.wz),x.rotation.set(0,E.rot,0),x.scale.set(1,E.h,1),x.updateMatrix(),w.setMatrixAt(S,x.matrix),w.setColorAt(S,E.color)}),w.instanceMatrix.needsUpdate=!0,w.instanceColor&&(w.instanceColor.needsUpdate=!0),i.add(w)}if(g.length>0){const b=new St({color:9127214,roughness:.7}),v=new St({color:1973016,metalness:.65,roughness:.35}),w=new Ae({color:15857145}),E=new mt(new Ct(.58,2.25,.58),b,g.length*2),S=g.filter(I=>I.isMain),C=new mt(new Ct(1.65,1.32,.12),v,Math.max(1,S.length*2)),P=new mt(new sn(3.5,.3),w,Math.max(1,S.length));let D=0;g.forEach((I,N)=>{const W=Math.cos(I.rot),V=Math.sin(I.rot),B=I.isMain?1:.75;x.rotation.set(0,I.rot,0),x.scale.set(B,B,B),x.position.set(I.wx-W*I.halfW,1.12*B,I.wz+V*I.halfW),x.updateMatrix(),E.setMatrixAt(N*2,x.matrix),x.position.set(I.wx+W*I.halfW,1.12*B,I.wz-V*I.halfW),x.updateMatrix(),E.setMatrixAt(N*2+1,x.matrix),I.isMain&&(x.scale.set(1,1,1),x.position.set(I.wx-I.halfW+.4,.72,I.wz+.75),x.rotation.set(0,1.15,0),x.updateMatrix(),C.setMatrixAt(D*2,x.matrix),x.position.set(I.wx+I.halfW-.4,.72,I.wz+.75),x.rotation.set(0,-1.15,0),x.updateMatrix(),C.setMatrixAt(D*2+1,x.matrix),x.position.set(I.wx,.06,I.wz),x.rotation.set(-Math.PI/2,0,0),x.updateMatrix(),P.setMatrixAt(D,x.matrix),D++)}),E.instanceMatrix.needsUpdate=!0,C.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,i.add(E),S.length>0&&i.add(C,P)}if(_.length>0){const b=new mt(new Ct(1.55,1.7,1.45),new St({color:14870768,roughness:.7}),_.length),v=new mt(new Ct(1.62,.55,1.52),new St({color:1981066,roughness:.2,metalness:.5}),_.length),w=new mt(new Ct(1.95,.2,1.85),new St({color:8142636,roughness:.55}),_.length);_.forEach((E,S)=>{x.rotation.set(0,0,0),x.scale.set(1,1,1),x.position.set(E.wx,.85,E.wz),x.updateMatrix(),b.setMatrixAt(S,x.matrix),x.position.set(E.wx,1.22,E.wz),x.updateMatrix(),v.setMatrixAt(S,x.matrix),x.position.set(E.wx,1.8,E.wz),x.updateMatrix(),w.setMatrixAt(S,x.matrix)}),[b,v,w].forEach(E=>{E.instanceMatrix.needsUpdate=!0,i.add(E)})}const T=new St({color:3875604,metalness:.4});return p.forEach(b=>{const v=new vn,w=bg(b.title,b.sub,"#1e1b18",b.accent),E=new te(new Ct(4,1.05,.16),new Ae({map:w}));E.position.set(0,2.4,0);const S=new te(new fe(.08,.08,2.1,6),T);S.position.set(-1.35,1.05,0);const C=S.clone();C.position.set(1.35,1.05,0),v.add(E,S,C),v.position.set(b.wx,0,b.wz),v.rotation.y=b.rot,i.add(v)}),{complexCount:c.length,irregularSegments:d.length,wallSegments:u.length,metalSegments:m.length,pillarCount:f.length,gateCount:g.length,boothCount:_.length,signCount:p.length}}function wg({parentGroup:i,materials:t,width:e,height:n,rng:s}){const r=(_,p,h,M)=>{if(_<2||h>=n-2||p<2||M>=e-2)return!1;for(let y=_;y<=h;y++)for(let x=p;x<=M;x++)if(t[y*e+x]!==2)return!1;return!0},o=(_,p)=>({x:p-e*.5+.5,z:_-n*.5+.5}),a=[],l=[],c=[],d=[],u=[],m=[0,25,50,75,100,125,150,175,200,225];for(let _=0;_<m.length;_++)for(let p=0;p<m.length;p++){const h=m[_],M=m[p];if(r(h+6,M+6,h+18,M+18)){a.push({r0:h+8,c0:M+8,r1:h+16,c1:M+16,w:7,h:7}),c.push({r:h+5,c:M+7,horizontal:!0,slots:4}),d.push({r:h+19,c:M+12});continue}const y=[{pr0:h+13,pc0:M+5,pr1:h+19,pc1:M+11},{pr0:h+13,pc0:M+13,pr1:h+19,pc1:M+19},{pr0:h+5,pc0:M+13,pr1:h+11,pc1:M+19},{pr0:h+11,pc0:M+5,pr1:h+14,pc1:M+17}];let x=!1;for(const T of y)if(r(T.pr0,T.pc0,T.pr1,T.pc1)){const b=T.pc1-T.pc0-1,v=T.pr1-T.pr0-1;if(b>=3&&v>=3){a.push({r0:T.pr0+1,c0:T.pc0+1,r1:T.pr1-1,c1:T.pc1-1,w:Math.min(7,b),h:Math.min(5,v)}),x=!0;break}}r(h+5,M+19,h+19,M+21)&&((_+p)%3===0&&c.length<18?c.push({r:h+8,c:M+20,horizontal:!1,slots:4}):(l.push({r:h+8,c:M+20,w:1.4,h:5.5}),l.push({r:h+16,c:M+20,w:1.4,h:4.5}))),x&&(_+p)%4===0&&d.length<12&&r(h+3,M+18,h+4,M+19)&&d.push({r:h+4,c:M+18}),!x&&(_*3+p)%7===0&&u.length<8&&r(h+19,M+5,h+20,M+6)&&u.push({r:h+19,c:M+6})}const f=new ae,g=a.length+l.length;if(g>0){const _=new Ct(1,.16,1),p=new Ct(1,.2,1),h=new St({color:10115900,roughness:.8}),M=new St({color:3050327,roughness:.9}),y=new mt(_,h,g),x=new mt(p,M,g);let T=0;const b=[];if(a.forEach(v=>{const w=(v.r0+v.r1)*.5,E=(v.c0+v.c1)*.5,S=o(w,E);b.push({wp:S,w:v.w,h:v.h}),f.position.set(S.x,.08,S.z),f.rotation.set(0,0,0),f.scale.set(v.w+.5,1,v.h+.5),f.updateMatrix(),y.setMatrixAt(T,f.matrix),f.position.set(S.x,.11,S.z),f.scale.set(v.w,1,v.h),f.updateMatrix(),x.setMatrixAt(T,f.matrix),T++}),l.forEach(v=>{const w=o(v.r,v.c);f.position.set(w.x,.08,w.z),f.rotation.set(0,0,0),f.scale.set(v.w+.35,1,v.h+.35),f.updateMatrix(),y.setMatrixAt(T,f.matrix),f.position.set(w.x,.11,w.z),f.scale.set(v.w,1,v.h),f.updateMatrix(),x.setMatrixAt(T,f.matrix),T++}),y.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,i.add(y,x),b.length>0){const v=new mt(new fe(.14,.2,1.5,6),new St({color:6045747,roughness:.9}),b.length),w=new mt(new Fi(1.05,0),new St({color:3711337,roughness:.82}),b.length),E=new mt(new Ct(1.4,.28,.8),new St({roughness:.75}),b.length*2),S=new mt(new Ct(1.7,.32,.55),new St({color:11817737,roughness:.75}),b.length*2),C=[new it("#f43f5e"),new it("#facc15"),new it("#a855f7")];b.forEach((P,D)=>{const I=.85+s()*.35;f.rotation.set(0,s()*Math.PI,0),f.scale.set(I,I,I),f.position.set(P.wp.x,.75*I,P.wp.z),f.updateMatrix(),v.setMatrixAt(D,f.matrix),f.position.set(P.wp.x,2*I,P.wp.z),f.updateMatrix(),w.setMatrixAt(D,f.matrix);for(let N=0;N<2;N++){const W=N===0?-1.3:1.3;f.rotation.set(0,0,0),f.scale.set(1,1,1),f.position.set(P.wp.x+W,.24,P.wp.z),f.updateMatrix(),E.setMatrixAt(D*2+N,f.matrix),E.setColorAt(D*2+N,C[(D+N)%C.length]);const V=N===0?-1.45:1.45;f.position.set(P.wp.x,.32,P.wp.z+V),f.updateMatrix(),S.setMatrixAt(D*2+N,f.matrix)}}),v.instanceMatrix.needsUpdate=!0,w.instanceMatrix.needsUpdate=!0,E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),S.instanceMatrix.needsUpdate=!0,i.add(v,w,E,S)}}if(c.length>0){const _=c.reduce((w,E)=>w+E.slots+1,0),p=new sn(2.2,.18);p.rotateX(-Math.PI/2);const h=new mt(p,new Ae({color:15857145}),_),M=new Ct(1.05,.65,1.9),y=new St({roughness:.35,metalness:.45}),x=new mt(M,y,c.length*2),T=[new it("#2563eb"),new it("#dc2626"),new it("#e2e8f0"),new it("#0d9488")];let b=0,v=0;c.forEach((w,E)=>{for(let S=0;S<=w.slots;S++){const C=w.horizontal?w.r:w.r+S*2.2,P=w.horizontal?w.c+S*2.2:w.c,D=o(C,P);f.position.set(D.x,.06,D.z),f.rotation.set(0,w.horizontal?Math.PI*.5:0,0),f.scale.set(1,1,1),f.updateMatrix(),h.setMatrixAt(b++,f.matrix)}for(let S=0;S<2;S++){const C=S*2+.5,P=w.horizontal?w.r:w.r+C*2.2,D=w.horizontal?w.c+C*2.2:w.c,I=o(P,D);f.position.set(I.x,.42,I.z),f.rotation.set(0,w.horizontal?0:Math.PI*.5,0),f.scale.set(1,1,1),f.updateMatrix(),x.setMatrixAt(v,f.matrix),x.setColorAt(v,T[(E+S)%T.length]),v++}}),h.instanceMatrix.needsUpdate=!0,x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),i.add(h,x)}if(d.length>0){const _=new mt(new fe(.07,.07,2,6),new St({color:3359061,metalness:.6}),d.length),p=new mt(new Ct(1.7,1,.14),new St({color:165063,roughness:.45}),d.length);d.forEach((h,M)=>{const y=o(h.r,h.c);f.rotation.set(0,0,0),f.scale.set(1,1,1),f.position.set(y.x,1,y.z),f.updateMatrix(),_.setMatrixAt(M,f.matrix),f.position.set(y.x,1.85,y.z),f.updateMatrix(),p.setMatrixAt(M,f.matrix)}),_.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,i.add(_,p)}if(u.length>0){const _=new mt(new Ct(.9,1.35,.9),new St({color:3718648,roughness:.35,metalness:.3}),u.length);u.forEach((p,h)=>{const M=o(p.r,p.c);f.rotation.set(0,0,0),f.scale.set(1,1,1),f.position.set(M.x,.68,M.z),f.updateMatrix(),_.setMatrixAt(h,f.matrix)}),_.instanceMatrix.needsUpdate=!0,i.add(_)}return{courtyardCount:a.length,greenStripCount:l.length,parkingZoneCount:c.length,infoBoardCount:d.length,waterStationCount:u.length}}function Ag(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Cg({scene:i,materials:t,width:e,height:n,seed:s=42}){const r=Ag(s+777),o=new vn;o.name="UrbanEnvironmentGroup";const a=Mg({parentGroup:o,materials:t,width:e,height:n,rng:r}),l=vg({parentGroup:o,materials:t,width:e,height:n,rng:r}),c=Sg({parentGroup:o,materials:t,width:e,height:n,rng:r}),d=yg({parentGroup:o,materials:t,width:e,height:n,rng:r}),u=Eg({parentGroup:o,materials:t,width:e,height:n}),m=Tg({parentGroup:o,materials:t,width:e,height:n}),f=wg({parentGroup:o,materials:t,width:e,height:n,rng:r});return i.add(o),{envGroup:o,stats:{pedestrians:a.count,vehicles:l.count,...c,...d,...u,compounds:m.complexCount,compoundGates:m.gateCount,compoundBooths:m.boothCount,compoundSigns:m.signCount,...f},setVisible(g){o.visible=g},update(g){o.visible&&(a.update(g),l.update(g),u.update(g))}}}const Rg=[[43,45,51],[184,67,62],[142,148,156],[46,139,87],[30,120,214]],Pg=27,Ig=46,qn=[{temp:27,rgb:[10,22,68]},{temp:30,rgb:[20,64,150]},{temp:32,rgb:[56,145,224]},{temp:35,rgb:[34,211,238]},{temp:37,rgb:[250,230,55]},{temp:39,rgb:[251,176,36]},{temp:41,rgb:[249,115,22]},{temp:43,rgb:[234,56,20]},{temp:45,rgb:[168,12,18]}];function Pl(i){if(i<=qn[0].temp)return qn[0].rgb;const t=qn[qn.length-1];if(i>=t.temp)return t.rgb;for(let e=0;e<qn.length-1;e++){const n=qn[e],s=qn[e+1];if(i>=n.temp&&i<=s.temp){const r=(i-n.temp)/(s.temp-n.temp);return[Math.round(n.rgb[0]+(s.rgb[0]-n.rgb[0])*r),Math.round(n.rgb[1]+(s.rgb[1]-n.rgb[1])*r),Math.round(n.rgb[2]+(s.rgb[2]-n.rgb[2])*r)]}}return t.rgb}function Il(i,t,e){if(i>=42){const s=Math.min(1,(i-42)/Math.max(1,e-42));return[255,Math.round(110-80*s),Math.round(30-30*s)]}if(i<=29.5){const s=Math.min(1,Math.max(0,(i-t)/Math.max(1,29.5-t)));return[Math.round(16+20*s),Math.round(130+70*s),255]}const n=Math.round(45+(i-29.5)/12.5*40);return[n,n+4,n+12]}function Lg(i,t,e,n){const s={uThermalTex:{value:t},uThermalMix:{value:0},uGridSize:{value:new Nt(e,n)}};return i.onBeforeCompile=r=>{r.uniforms.uThermalTex=s.uThermalTex,r.uniforms.uThermalMix=s.uThermalMix,r.uniforms.uGridSize=s.uGridSize,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
         varying vec3 vThermalWorldPos;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
         vec4 thermalWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           thermalWp = instanceMatrix * thermalWp;
         #endif
         thermalWp = modelMatrix * thermalWp;
         vThermalWorldPos = thermalWp.xyz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
         uniform sampler2D uThermalTex;
         uniform float uThermalMix;
         uniform vec2 uGridSize;
         varying vec3 vThermalWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
         if (uThermalMix > 0.01) {
           vec2 tUv = vec2(
             clamp((vThermalWorldPos.x + uGridSize.x * 0.5) / uGridSize.x, 0.0, 1.0),
             clamp(1.0 - (vThermalWorldPos.z + uGridSize.y * 0.5) / uGridSize.y, 0.0, 1.0)
           );
           vec3 tCol = texture2D(uThermalTex, tUv).rgb;
           diffuseColor.rgb = mix(diffuseColor.rgb, tCol, uThermalMix);
         }`)},i.needsUpdate=!0,s}function Dg(i,t){for(let e=0;e<i.length;e++){const n=i[e];let s=0,r=-1/0;for(let o=0;o<n.cells.length;o++){const a=t[n.cells[o]];s+=a,a>r&&(r=a)}n.avgTemp=s/n.cells.length,n.maxTemp=r}}function Ug({viewMode:i,showOverlay:t,frame:e,materials:n,boundaryMask:s,textureData:r,gridTexture:o,cityBuilder:a,roofUniforms:l,originalFacadeColors:c,originalRoofColors:d,metadata:u}){const{width:m,height:f,min_scale_c:g,max_scale_c:_}=u;if(i!=="realistic"){for(let x=0;x<m*f;x++){let T;i==="material"?T=Rg[n[x]]||[255,0,255]:i==="hotspot"?T=Il(e[x],g,_):(T=Pl(e[x]),(i==="overlay"||t)&&s[x]===1&&(T=[Math.round(T[0]*.48),Math.round(T[1]*.48),Math.round(T[2]*.48)]));const b=x*4;r[b]=T[0],r[b+1]=T[1],r[b+2]=T[2],r[b+3]=255}o.needsUpdate=!0}if(!a)return;Dg(a.buildings,e);const p=i==="realistic"||i==="temperature"||i==="overlay"||i==="hotspot";a.setVisible(p);const h=i==="realistic";a.waterMesh.visible=h,a.trunkMesh.visible=h,a.crownMesh.visible=h,a.pineMesh&&(a.pineMesh.visible=h),l&&(l.uThermalMix.value=h?0:1);const M=new it,y=new it;for(let x=0;x<a.buildings.length;x++){const T=a.buildings[x];if(h)a.bodyMesh.setColorAt(x,c[x]),a.roofMesh.setColorAt(x,d[x]);else{const b=i==="hotspot"?Il(T.avgTemp,g,_):Pl(T.avgTemp);M.setRGB(b[0]/255,b[1]/255,b[2]/255),y.copy(c[x]).lerp(M,.45),a.bodyMesh.setColorAt(x,y)}}a.bodyMesh.instanceColor&&(a.bodyMesh.instanceColor.needsUpdate=!0),a.roofMesh.instanceColor&&(a.roofMesh.instanceColor.needsUpdate=!0)}function Ng(i,t,e){const s=new Float32Array(720),r=new Float32Array(240);for(let u=0;u<240;u++)s[u*3]=0,s[u*3+1]=-100,s[u*3+2]=0,r[u]=4+u%7*.9;const o=new Ie;o.setAttribute("position",new Ye(s,3));const a=new pc({color:16752451,size:1.6,transparent:!0,opacity:.45,depthWrite:!1,blending:Wr}),l=new Hm(o,a);l.frustumCulled=!1,i.add(l);let c=[],d=!1;return l.visible=!1,{setEnabled(u){d=u,l.visible=u&&c.length>0},updateHotCells(u,m=41){c=[];for(let g=0;g<u.length;g++)u[g]>=m&&c.push(g);if(l.visible=d&&c.length>0,!l.visible)return;const f=o.attributes.position;for(let g=0;g<240;g++){const _=c[g*97%c.length],p=Math.floor(_/t),h=_%t;f.setXYZ(g,h-t*.5+.5,g%15*1.1,p-e*.5+.5)}f.needsUpdate=!0},update(u){if(!l.visible||c.length===0)return;const m=o.attributes.position;for(let f=0;f<240;f++){let g=m.getY(f)+r[f]*u;if(g>24){const _=c[(f*97+Math.floor(g*13))%c.length],p=Math.floor(_/t),h=_%t;m.setX(f,h-t*.5+.5),m.setZ(f,p-e*.5+.5),g=.5}m.setY(f,g)}m.needsUpdate=!0}}}function oa(i,t,e,n){return{x:i-e*.5+.5,z:t-n*.5+.5}}function Fg(i,t,e,n){return{x:Math.min(e-1,Math.max(0,Math.floor(i+e*.5))),y:Math.min(n-1,Math.max(0,Math.floor(t+n*.5)))}}function Og(i,t,e,n){let s=i.cells[0],r=1/0;for(let o=0;o<i.cells.length;o++){const a=i.cells[o],l=a%n,c=Math.floor(a/n),d=(l-t)*(l-t)+(c-e)*(c-e);if(d<r&&(r=d,s=a,d===0))break}return{x:s%n,y:Math.floor(s/n)}}function Bg(i,t){const e=new Int32Array(t);e.fill(-1);for(let n=0;n<i.length;n++){const s=i[n].cells;for(let r=0;r<s.length;r++)e[s[r]]=n}return e}function vc(i,t,e,n,s){let r=-1/0,o=1/0,a=0,l=0,c=0,d=0;for(let g=0;g<i.length;g++){const _=i[g];_>r&&(r=_,a=g),_<o&&(o=_,l=g),_>=42&&c++,_<=29.5&&d++}let u=null,m=null;for(let g=0;g<e.length;g++){const _=e[g];(!u||_.avgTemp>u.avgTemp)&&(u=_),(!m||_.avgTemp<m.avgTemp)&&(m=_)}let f=null;if(c>0){const g=new Uint8Array(i.length),_=new Int32Array(i.length);let p=0,h=0,M=0;for(let y=0;y<i.length;y++){if(i[y]<42||g[y])continue;let x=0,T=0;_[T++]=y,g[y]=1;let b=0,v=0;for(;x<T;){const w=_[x++],E=Math.floor(w/n),S=w%n;if(b+=E,v+=S,E>0){const C=w-n;i[C]>=42&&!g[C]&&(g[C]=1,_[T++]=C)}if(E<s-1){const C=w+n;i[C]>=42&&!g[C]&&(g[C]=1,_[T++]=C)}if(S>0){const C=w-1;i[C]>=42&&!g[C]&&(g[C]=1,_[T++]=C)}if(S<n-1){const C=w+1;i[C]>=42&&!g[C]&&(g[C]=1,_[T++]=C)}}T>p&&(p=T,h=b,M=v)}p>0&&(f={size:p,x:Math.round(M/p),y:Math.round(h/p)})}return{hottestCell:{x:a%n,y:Math.floor(a/n),temp:r,matId:t[a]},coolestCell:{x:l%n,y:Math.floor(l/n),temp:o,matId:t[l]},hottestBuilding:u,coolestBuilding:m,hotCount:c,coolCount:d,largestCluster:f}}function zg(i,t,e,n){const s=new mc(new Ct(1,1,1)),r=new Qo({color:3718648}),o=new fc(s,r);o.visible=!1,i.add(o);const a=new Uint8Array(e*n*4),l=new rr(a,e,n,Ne);l.flipY=!0,l.magFilter=ye,l.minFilter=ye,l.needsUpdate=!0;const c=new Ae({map:l,transparent:!0,depthWrite:!1,side:Xe}),d=new te(t,c);d.position.y=.16,d.visible=!1,i.add(d);const u=new ia(2.2,3.2,24);u.rotateX(-Math.PI/2);const m=new Ae({color:16729943,side:Xe,transparent:!0,opacity:.9}),f=new te(u,m);f.position.y=.25,f.visible=!1,i.add(f);const g=[[251,191,36],[248,113,113],[226,232,240],[74,222,128],[56,189,248]];return{setSelectedBuilding(_){if(!_){o.visible=!1;return}const p=Math.max(1.2,_.spanW*.96),h=Math.max(1.2,_.spanD*.96),M=_.height+1;o.scale.set(p,M,h),o.position.set(_.centerX,M*.5,_.centerZ),o.visible=!0},updateMaterialHighlight(_,p,h,M){if(_==null){d.visible=!1;return}const y=g[_]||[255,255,255];for(let x=0;x<p.length;x++){const T=x*4;p[x]===_?(a[T]=y[0],a[T+1]=y[1],a[T+2]=y[2],a[T+3]=120):(a[T]=8,a[T+1]=12,a[T+2]=20,a[T+3]=155)}if(l.needsUpdate=!0,d.visible=!0,h&&M!=="material"&&M!=="surface3d"){const x=new it(2042167),T=new it;if(_!==1){for(let b=0;b<h.buildings.length;b++)h.bodyMesh.getColorAt(b,T),T.lerp(x,.55),h.bodyMesh.setColorAt(b,T);h.bodyMesh.instanceColor&&(h.bodyMesh.instanceColor.needsUpdate=!0)}}},updateHotspotBeacon(_,p){if(!_||_.hottestCell.temp<=27.05){f.visible=!1;return}const h=oa(_.hottestCell.x,_.hottestCell.y,e,n);f.position.set(h.x,.3,h.z);const M=1+Math.sin(p*4)*.18;f.scale.set(M,1,M),f.visible=!0}}}const Uo=[{id:0,name:"Asphalt",color:"#94a3b8"},{id:1,name:"Rooftops",color:"#ef4444"},{id:2,name:"Concrete",color:"#cbd5e1"},{id:3,name:"Vegetation",color:"#22c55e"},{id:4,name:"Water",color:"#38bdf8"}],es=[{label:"27–30",min:27,max:30,color:"#144096"},{label:"30–33",min:30,max:33,color:"#3891e0"},{label:"33–36",min:33,max:36,color:"#22d3ee"},{label:"36–39",min:36,max:39,color:"#fae637"},{label:"39–42",min:39,max:42,color:"#fbb024"},{label:"42–45",min:42,max:45,color:"#f97316"},{label:"45–48",min:45,max:48,color:"#dc2626"}];function kg(i,t,e){const n=t.length,s=new Int32Array(5);for(let r=0;r<n;r++)s[t[r]]++;return i.map(r=>{let o=1/0,a=-1/0,l=0,c=0,d=0;const u=new Float64Array(5),m=new Float64Array(5).fill(1/0),f=new Float64Array(5).fill(-1/0),g=new Int32Array(es.length);for(let h=0;h<n;h++){const M=r[h],y=t[h];M<o&&(o=M),M>a&&(a=M),l+=M,M>=42&&c++,M<=29.5&&d++,u[y]+=M,M<m[y]&&(m[y]=M),M>f[y]&&(f[y]=M);let x=Math.floor((M-27)/3);x<0&&(x=0),x>=es.length&&(x=es.length-1),g[x]++}const _=l/n,p=[];for(let h=0;h<5;h++){const M=s[h],y=M>0?u[h]/M:e;p.push({id:h,name:Uo[h].name,color:Uo[h].color,count:M,avg:y,min:M>0?m[h]:e,max:M>0?f[h]:e,avgDelta:y-e})}return{totalCells:n,minTemp:o,maxTemp:a,avgTemp:_,avgDelta:_-e,above42:c,above42Pct:c/n*100,below295:d,byMaterial:p,histCounts:g}})}function Sc(i){const t=Math.min(window.devicePixelRatio||1,2),e=i.clientWidth||520,n=i.clientHeight||240;i.width=Math.round(e*t),i.height=Math.round(n*t);const s=i.getContext("2d");return s.setTransform(t,0,0,t,0,0),{ctx:s,w:e,h:n}}function Ll(i,{labels:t,values:e,colors:n,yLabel:s,xLabel:r,yMin:o=0,valueFormat:a}){const{ctx:l,w:c,h:d}=Sc(i),u={top:22,right:16,bottom:38,left:56},m=c-u.left-u.right,f=d-u.top-u.bottom;l.clearRect(0,0,c,d);let g=Math.max(...e,o+1);g=o+(g-o)*1.15;const _=g-o||1;l.strokeStyle="#262c36",l.fillStyle="#8b949e",l.font="11px ui-monospace, Consolas, monospace",l.textAlign="right",l.textBaseline="middle";for(let M=0;M<=4;M++){const y=o+_*M/4,x=u.top+f-f*M/4;l.beginPath(),l.moveTo(u.left,x),l.lineTo(u.left+m,x),l.stroke(),l.fillText(y>=1e3?`${(y/1e3).toFixed(1)}k`:y.toFixed(1),u.left-8,x)}l.strokeStyle="#484f58",l.beginPath(),l.moveTo(u.left,u.top),l.lineTo(u.left,u.top+f),l.lineTo(u.left+m,u.top+f),l.stroke();const p=m/t.length,h=Math.min(48,p*.62);t.forEach((M,y)=>{const x=e[y],T=u.left+p*(y+.5),v=Math.max(0,(x-o)/_)*f,w=T-h/2,E=u.top+f-v;l.fillStyle=n[y],l.fillRect(w,E,h,v),l.fillStyle="#e6edf3",l.font="10.5px ui-monospace, Consolas, monospace",l.textAlign="center",l.textBaseline="bottom",l.fillText(a(x),T,E-3),l.fillStyle="#8b949e",l.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',l.textBaseline="top",l.fillText(M,T,u.top+f+6)}),l.fillStyle="#8b949e",l.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',l.textAlign="center",l.fillText(r,u.left+m/2,d-14),l.save(),l.translate(14,u.top+f/2),l.rotate(-Math.PI/2),l.fillText(s,0,0),l.restore()}function Dl(i,{iterations:t,series:e,activeIndex:n,yLabel:s,xLabel:r}){const{ctx:o,w:a,h:l}=Sc(i),c={top:24,right:16,bottom:38,left:54},d=a-c.left-c.right,u=l-c.top-c.bottom;o.clearRect(0,0,a,l);const m=26;let f=30;e.forEach(y=>{y.visible&&y.values.forEach(x=>{x>f&&(f=x)})}),f=Math.ceil(f+1);const g=f-m;o.strokeStyle="#262c36",o.fillStyle="#8b949e",o.font="11px ui-monospace, Consolas, monospace",o.textAlign="right",o.textBaseline="middle";for(let y=0;y<=4;y++){const x=m+g*y/4,T=c.top+u-u*y/4;o.beginPath(),o.moveTo(c.left,T),o.lineTo(c.left+d,T),o.stroke(),o.fillText(x.toFixed(1),c.left-8,T)}o.strokeStyle="#484f58",o.beginPath(),o.moveTo(c.left,c.top),o.lineTo(c.left,c.top+u),o.lineTo(c.left+d,c.top+u),o.stroke();const _=y=>c.left+d*y/Math.max(1,t.length-1),p=y=>c.top+u-(y-m)/g*u;if(o.textAlign="center",o.textBaseline="top",t.forEach((y,x)=>{(y%100===0||x===t.length-1)&&(o.fillStyle="#8b949e",o.fillText(String(y),_(x),c.top+u+6))}),n>=0&&n<t.length){const y=_(n);o.save(),o.setLineDash([4,4]),o.strokeStyle="#60a5fa",o.lineWidth=1.5,o.beginPath(),o.moveTo(y,c.top),o.lineTo(y,c.top+u),o.stroke(),o.restore()}e.forEach(y=>{y.visible&&(o.strokeStyle=y.color,o.fillStyle=y.color,o.lineWidth=2,o.beginPath(),y.values.forEach((x,T)=>{const b=_(T),v=p(x);T===0?o.moveTo(b,v):o.lineTo(b,v)}),o.stroke(),n>=0&&n<y.values.length&&(o.beginPath(),o.arc(_(n),p(y.values[n]),4,0,Math.PI*2),o.fill()))});let h=c.left+8;const M=c.top+8;o.font='11px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',o.textAlign="left",o.textBaseline="middle",e.forEach(y=>{y.visible&&(o.fillStyle=y.color,o.fillRect(h,M-4,10,8),o.fillStyle="#c9d1d9",o.fillText(y.label,h+14,M),h+=o.measureText(y.label).width+26)}),o.fillStyle="#8b949e",o.textAlign="center",o.fillText(r,c.left+d/2,l-10),o.save(),o.translate(14,c.top+u/2),o.rotate(-Math.PI/2),o.fillText(s,0,0),o.restore()}function Hg({metadata:i,materials:t,frames:e,getBuildings:n,onSelectFrameIndex:s}){const r=kg(e,t,i.ambient_temp_c),o=[!0,!0,!0,!0,!0];let a=42,l=0;const c={iterBadge:document.getElementById("an-iter-badge"),iterSlider:document.getElementById("an-iter-slider"),min:document.getElementById("an-min"),max:document.getElementById("an-max"),avg:document.getElementById("an-avg"),delta:document.getElementById("an-delta"),above42:document.getElementById("an-above42"),below295:document.getElementById("an-below295"),totalCells:document.getElementById("an-total-cells"),matHottest:document.getElementById("an-mat-hottest"),matCoolest:document.getElementById("an-mat-coolest"),matTableBody:document.getElementById("an-mat-table-body"),hotThreshInput:document.getElementById("an-hot-thresh"),hotThreshVal:document.getElementById("an-hot-thresh-val"),hotCount:document.getElementById("an-hot-count"),hotPct:document.getElementById("an-hot-pct"),coolCount:document.getElementById("an-cool-count"),coolPct:document.getElementById("an-cool-pct"),clusterSize:document.getElementById("an-cluster-size"),hottestCell:document.getElementById("an-hottest-cell"),hottestBldg:document.getElementById("an-hottest-bldg"),matToggleBtns:Array.from(document.querySelectorAll(".an-mat-toggle")),chartMatBar:document.getElementById("chart-an-mat-bar"),chartHist:document.getElementById("chart-an-hist"),chartCityProg:document.getElementById("chart-an-city-prog"),chartMatProg:document.getElementById("chart-an-mat-prog")};c.iterSlider.max=String(e.length-1),c.iterSlider.disabled=!1,c.iterSlider.addEventListener("input",f=>{const g=parseInt(f.target.value,10);s&&s(g)}),c.hotThreshInput.addEventListener("input",f=>{a=parseFloat(f.target.value),c.hotThreshVal.textContent=`${a.toFixed(1)} °C`,d(l)}),c.matToggleBtns.forEach(f=>{f.addEventListener("click",()=>{const g=parseInt(f.dataset.mat,10);o[g]=!o[g],f.classList.toggle("active",o[g]),u(l)})});function d(f){const g=e[f],_=g.length;let p=0,h=0;for(let x=0;x<_;x++)g[x]>=a&&p++,g[x]<=29.5&&h++;const M=n?n():[],y=vc(g,t,M,i.width,i.height);c.hotCount.textContent=`${p.toLocaleString()} cells`,c.hotPct.textContent=`${(p/_*100).toFixed(2)}%`,c.coolCount.textContent=`${h.toLocaleString()} cells`,c.coolPct.textContent=`${(h/_*100).toFixed(2)}%`,c.clusterSize.textContent=y.largestCluster?`${y.largestCluster.size.toLocaleString()} cells`:"0 cells (<42°C)",c.hottestCell.textContent=`(${y.hottestCell.x}, ${y.hottestCell.y}) • ${y.hottestCell.temp.toFixed(2)} °C`,c.hottestBldg.textContent=y.hottestBuilding?`#${y.hottestBuilding.id} • ${y.hottestBuilding.avgTemp.toFixed(2)} °C`:"--"}function u(f){const g=r[f];g&&(Ll(c.chartMatBar,{labels:g.byMaterial.map(_=>_.name),values:g.byMaterial.map(_=>_.avg),colors:g.byMaterial.map(_=>_.color),yLabel:"Avg Temp (°C)",xLabel:"Surface Material",yMin:26,valueFormat:_=>`${_.toFixed(2)}°C`}),Ll(c.chartHist,{labels:es.map(_=>_.label),values:Array.from(g.histCounts),colors:es.map(_=>_.color),yLabel:"Grid Cells",xLabel:"Temperature Bin (°C)",yMin:0,valueFormat:_=>_>=1e3?`${(_/1e3).toFixed(1)}k`:String(_)}),Dl(c.chartCityProg,{iterations:i.frame_iterations,activeIndex:f,yLabel:"Temperature (°C)",xLabel:"Simulation Iteration",series:[{label:"Max City Temp",color:"#ef4444",visible:!0,values:r.map(_=>_.maxTemp)},{label:"Avg City Temp",color:"#f59e0b",visible:!0,values:r.map(_=>_.avgTemp)}]}),Dl(c.chartMatProg,{iterations:i.frame_iterations,activeIndex:f,yLabel:"Avg Temp (°C)",xLabel:"Simulation Iteration",series:Uo.map(_=>({label:_.name,color:_.color,visible:o[_.id],values:r.map(p=>p.byMaterial[_.id].avg)}))}))}function m(f){l=f;const g=r[f];if(!g)return;const _=i.frame_iterations[f];c.iterBadge.textContent=`Iteration ${_} / ${i.iterations}`,c.iterSlider.value=String(f),c.min.textContent=`${g.minTemp.toFixed(2)} °C`,c.max.textContent=`${g.maxTemp.toFixed(2)} °C`,c.avg.textContent=`${g.avgTemp.toFixed(2)} °C`,c.delta.textContent=`+${g.avgDelta.toFixed(2)} °C`,c.above42.textContent=`${g.above42.toLocaleString()} (${g.above42Pct.toFixed(2)}%)`,c.below295.textContent=`${g.below295.toLocaleString()} cells`,c.totalCells.textContent=g.totalCells.toLocaleString();let p=g.byMaterial[0],h=g.byMaterial[0];g.byMaterial.forEach(M=>{M.avg>p.avg&&(p=M),M.avg<h.avg&&(h=M)}),c.matHottest.textContent=`${p.name} (${p.avg.toFixed(2)} °C)`,c.matCoolest.textContent=`${h.name} (${h.avg.toFixed(2)} °C)`,c.matTableBody.innerHTML="",g.byMaterial.forEach(M=>{const y=document.createElement("tr"),x=M.id===p.id?' <span class="tag-hot">Hottest</span>':M.id===h.id?' <span class="tag-cool">Coolest</span>':"";y.innerHTML=`
        <td><span class="swatch" style="background:${M.color}; display:inline-block; vertical-align:middle; margin-right:6px;"></span>${M.name}${x}</td>
        <td>${M.count.toLocaleString()}</td>
        <td>${M.avg.toFixed(2)} °C</td>
        <td>${M.min.toFixed(2)} °C</td>
        <td>${M.max.toFixed(2)} °C</td>
        <td>+${M.avgDelta.toFixed(2)} °C</td>
      `,c.matTableBody.appendChild(y)}),d(f),document.getElementById("view-analytics").classList.contains("hidden")||u(f)}return window.addEventListener("resize",()=>{document.getElementById("view-analytics").classList.contains("hidden")||u(l)}),{update:m,renderCharts:()=>u(l),getCachedFrameStats:f=>r[f]}}function Ul(i,t,e,n=!1){const s=i.trim().split(/\r?\n/);if(s.length!==e)throw new Error(`Expected ${e} rows, got ${s.length}`);const r=n?new Uint8Array(t*e):new Float32Array(t*e);for(let o=0;o<e;o++){const a=s[o].split(",");if(a.length!==t)throw new Error(`Row ${o}: expected ${t} cols, got ${a.length}`);const l=o*t;for(let c=0;c<t;c++){const d=n?parseInt(a[c],10):parseFloat(a[c]);if(!Number.isFinite(d))throw new Error(`Non-finite value at (${c}, ${o})`);r[l+c]=d}}return r}function Gg(i,t){let e=1/0,n=-1/0,s=0;for(let o=0;o<i.length;o++){const a=i[o];a<e&&(e=a),a>n&&(n=a),s+=a}const r=s/i.length;return{min:e,max:n,avg:r,maxDelta:n-t,avgDelta:r-t}}function Vg(i,t,e){const n=new Uint8Array(t*e);for(let s=1;s<e-1;s++)for(let r=1;r<t-1;r++){const o=s*t+r,a=i[o];(i[o-1]!==a||i[o+1]!==a||i[o-t]!==a||i[o+t]!==a)&&(n[o]=1)}return n}const Z={metadata:null,materials:null,boundaryMask:null,frames:[],frameStats:[],currentIndex:0,isPlaying:!1,speed:1,viewMode:"realistic",showOverlay:!1,enable3D:!1,inspectedCell:{x:128,y:128,locked:!1},selectedBuildingIndex:null,highlightedMaterial:null,hotspotSummary:null,lastStepTime:0,cameraTransition:null},nt={statusBadge:document.getElementById("status-badge"),gridDims:document.getElementById("grid-dims"),canvasHost:document.getElementById("canvas-host"),scaleMin:document.getElementById("scale-min"),scaleMid:document.getElementById("scale-mid"),scaleMax:document.getElementById("scale-max"),statIter:document.getElementById("stat-iter"),statAmbient:document.getElementById("stat-ambient"),statMin:document.getElementById("stat-min"),statMax:document.getElementById("stat-max"),statAvg:document.getElementById("stat-avg"),statMaxDelta:document.getElementById("stat-max-delta"),statAvgDelta:document.getElementById("stat-avg-delta"),cellLockBadge:document.getElementById("cell-lock-badge"),cellIter:document.getElementById("cell-iter"),cellX:document.getElementById("cell-x"),cellY:document.getElementById("cell-y"),cellMat:document.getElementById("cell-mat"),cellTemp:document.getElementById("cell-temp"),cellDelta:document.getElementById("cell-delta"),btnClearMat:document.getElementById("btn-clear-mat"),matItems:Array.from(document.querySelectorAll(".mat-item")),hotIter:document.getElementById("hot-iter"),hotCell:document.getElementById("hot-cell"),coolCell:document.getElementById("cool-cell"),hotBldg:document.getElementById("hot-bldg"),coolBldg:document.getElementById("cool-bldg"),hotCluster:document.getElementById("hot-cluster"),hotTarget:document.getElementById("hot-target"),btnFocusHotspot:document.getElementById("btn-focus-hotspot"),btnFocusCluster:document.getElementById("btn-focus-cluster"),btnClearBldg:document.getElementById("btn-clear-bldg"),bldgEmpty:document.getElementById("bldg-empty"),bldgDetails:document.getElementById("bldg-details"),bldgId:document.getElementById("bldg-id"),bldgHeight:document.getElementById("bldg-height"),bldgArea:document.getElementById("bldg-area"),bldgCells:document.getElementById("bldg-cells"),bldgAvgTemp:document.getElementById("bldg-avg-temp"),bldgMaxTemp:document.getElementById("bldg-max-temp"),bldgMat:document.getElementById("bldg-mat"),btnStart:document.getElementById("btn-start"),btnPrev:document.getElementById("btn-prev"),btnPlay:document.getElementById("btn-play"),btnPause:document.getElementById("btn-pause"),btnNext:document.getElementById("btn-next"),btnEnd:document.getElementById("btn-end"),btnReset:document.getElementById("btn-reset"),timelineSlider:document.getElementById("timeline-slider"),timelineLabel:document.getElementById("timeline-label"),speedSelect:document.getElementById("speed-select"),modeRealistic:document.getElementById("mode-realistic"),modeTemp:document.getElementById("mode-temp"),modeMat:document.getElementById("mode-mat"),modeOverlay:document.getElementById("mode-overlay"),modeSurface3D:document.getElementById("mode-surface3d"),modeHotspot:document.getElementById("mode-hotspot"),toggleShimmer:document.getElementById("toggle-shimmer"),camIso:document.getElementById("cam-iso"),camElevated:document.getElementById("cam-elevated"),camTop:document.getElementById("cam-top"),camPersp:document.getElementById("cam-persp"),camReset:document.getElementById("cam-reset")},He=new Bm;He.background=new it(725536);He.fog=new Jo(725536,95e-5);const tn=new We(45,1,.5,2e3),aa={iso:{pos:new z(165,145,165),target:new z(0,0,0)},elevated:{pos:new z(210,120,210),target:new z(0,0,0)},top:{pos:new z(0,290,.5),target:new z(0,0,0)},persp:{pos:new z(0,68,195),target:new z(0,0,0)}};tn.position.copy(aa.iso.pos);const Oe=new Om({antialias:!0});Oe.setPixelRatio(Math.min(window.devicePixelRatio,2));Oe.shadowMap.enabled=!0;Oe.shadowMap.type=Bl;Oe.toneMapping=zl;Oe.toneMappingExposure=1.08;nt.canvasHost.appendChild(Oe.domElement);const hn=new Zm(tn,Oe.domElement);hn.enableDamping=!0;hn.dampingFactor=.08;hn.target.copy(aa.iso.target);hn.maxPolarAngle=Math.PI*.46;hn.minDistance=28;hn.maxDistance=600;hn.addEventListener("start",()=>{Z.cameraTransition=null});He.add(new Vm(10868991,1976635,.78));He.add(new $m(16777215,.18));const qe=new gc(16775149,1.35);qe.position.set(130,200,110);qe.castShadow=!0;qe.shadow.mapSize.width=1024;qe.shadow.mapSize.height=1024;qe.shadow.camera.near=20;qe.shadow.camera.far=520;const or=145;qe.shadow.camera.left=-or;qe.shadow.camera.right=or;qe.shadow.camera.top=or;qe.shadow.camera.bottom=-or;qe.shadow.bias=-7e-4;He.add(qe);const yc=new gc(9684477,.35);yc.position.set(-140,110,-120);He.add(yc);let Se=null,an=null,No=null,Ri=null,Zt=null,ni=null,Ec=null,bc=[],Tc=[],On=null,Sn=null,ss=null,rs=null,Nl=performance.now();function Wg(i,t){No=new Uint8Array(i*t*4),an=new rr(No,i,t,Ne),an.flipY=!0,an.magFilter=ye,an.minFilter=ye,an.needsUpdate=!0;const e=new sn(i,t,i-1,t-1);e.rotateX(-Math.PI/2);const n=new Gm({map:an,side:Xe});Se=new te(e,n),Se.receiveShadow=!0,He.add(Se),Zt=xg({scene:He,materials:Z.materials,width:i,height:t,seed:Z.metadata.seed??42}),ni=Cg({scene:He,materials:Z.materials,width:i,height:t,seed:Z.metadata.seed??42});const s=new it;for(let a=0;a<Zt.buildings.length;a++)Zt.bodyMesh.getColorAt(a,s),bc.push(s.clone()),Zt.roofMesh.getColorAt(a,s),Tc.push(s.clone());Ec=Lg(Zt.roofMesh.material,an,i,t),On=Ng(He,i,t),ss=Bg(Zt.buildings,i*t),Sn=zg(He,e,i,t);const r=new mc(new Ct(1.4,2,1.4)),o=new Qo({color:16777215});Ri=new fc(r,o),Ri.visible=!1,He.add(Ri)}function rn(){if(!Z.metadata||!Se)return;const{ambient_temp_c:i}=Z.metadata,t=Z.frames[Z.currentIndex];Z.viewMode==="realistic"&&Zt?Se.material.map!==Zt.realisticGroundTexture&&(Se.material.map=Zt.realisticGroundTexture,Se.material.needsUpdate=!0):Se.material.map!==an&&(Se.material.map=an,Se.material.needsUpdate=!0),Ug({viewMode:Z.viewMode,showOverlay:Z.showOverlay,frame:t,materials:Z.materials,boundaryMask:Z.boundaryMask,textureData:No,gridTexture:an,cityBuilder:Zt,roofUniforms:Ec,originalFacadeColors:bc,originalRoofColors:Tc,metadata:Z.metadata}),On&&On.updateHotCells(t),ni&&ni.setVisible(Z.viewMode==="realistic");const e=Se.geometry.attributes.position,n=Z.viewMode==="surface3d"?1.6:0;for(let s=0;s<e.count;s++){const r=(t[s]-i)*n;e.setY(s,r)}e.needsUpdate=!0,Z.viewMode==="surface3d"&&Se.geometry.computeVertexNormals(),Sn&&(Sn.updateMaterialHighlight(Z.highlightedMaterial,Z.materials,Zt,Z.viewMode),Z.hotspotSummary=vc(t,Z.materials,Zt?Zt.buildings:[],Z.metadata.width,Z.metadata.height)),Xg(),tr(),er(),$g(),rs&&rs.update(Z.currentIndex)}function Xg(){const{iterations:i,frame_iterations:t,ambient_temp_c:e}=Z.metadata,n=t[Z.currentIndex],s=Z.frameStats[Z.currentIndex];nt.statIter.textContent=`${n} / ${i}`,nt.timelineLabel.textContent=`Current Iteration: ${n} / ${i}`,nt.timelineSlider.value=String(Z.currentIndex),nt.statAmbient.textContent=`${e.toFixed(2)} °C`,nt.statMin.textContent=`${s.min.toFixed(2)} °C`,nt.statMax.textContent=`${s.max.toFixed(2)} °C`,nt.statAvg.textContent=`${s.avg.toFixed(2)} °C`,nt.statMaxDelta.textContent=`+${s.maxDelta.toFixed(2)} °C`,nt.statAvgDelta.textContent=`+${s.avgDelta.toFixed(2)} °C`}function tr(){if(!Z.metadata||!Z.frames.length)return;const{width:i,iterations:t,frame_iterations:e,ambient_temp_c:n,materials:s}=Z.metadata,{x:r,y:o,locked:a}=Z.inspectedCell,l=o*i+r,c=Z.materials[l],d=s[String(c)],u=Z.frames[Z.currentIndex][l],m=u-n,f=e[Z.currentIndex];if(nt.cellLockBadge.textContent=a?"Pinned":"Hover",nt.cellIter.textContent=`${f} / ${t}`,nt.cellX.textContent=String(r),nt.cellY.textContent=String(o),nt.cellMat.textContent=d?`${d.name} (${c})`:String(c),nt.cellTemp.textContent=`${u.toFixed(4)} °C`,nt.cellDelta.textContent=`${m>=0?"+":""}${m.toFixed(4)} °C`,Ri){const g=oa(r,o,i,Z.metadata.height);let _=Z.viewMode==="surface3d"?(u-n)*1.6+.8:.8;if(Zt&&Zt.cityGroup.visible&&ss){const p=ss[l];p>=0&&(_=Zt.buildings[p].height+.9)}Ri.position.set(g.x,_,g.z),Ri.visible=!0}}function er(){if(!Zt||Z.selectedBuildingIndex===null){nt.bldgEmpty.classList.remove("hidden"),nt.bldgDetails.classList.add("hidden"),nt.btnClearBldg.disabled=!0,Sn&&Sn.setSelectedBuilding(null);return}const i=Zt.buildings[Z.selectedBuildingIndex];i&&(nt.bldgEmpty.classList.add("hidden"),nt.bldgDetails.classList.remove("hidden"),nt.btnClearBldg.disabled=!1,nt.bldgId.textContent=`#${i.id}`,nt.bldgHeight.textContent=`${i.height.toFixed(1)} u`,nt.bldgArea.textContent=`${i.area} cells`,nt.bldgCells.textContent=`${i.cells.length} cells`,nt.bldgAvgTemp.textContent=`${(i.avgTemp??27).toFixed(4)} °C`,nt.bldgMaxTemp.textContent=`${(i.maxTemp??27).toFixed(4)} °C`,nt.bldgMat.textContent="Rooftops (1)",Sn&&Sn.setSelectedBuilding(i))}function $g(){var a,l;const i=Z.hotspotSummary;if(!i||!Z.metadata)return;const{iterations:t,frame_iterations:e,materials:n}=Z.metadata,s=e[Z.currentIndex],r=((a=n[String(i.hottestCell.matId)])==null?void 0:a.name)??i.hottestCell.matId,o=((l=n[String(i.coolestCell.matId)])==null?void 0:l.name)??i.coolestCell.matId;nt.hotIter.textContent=`${s} / ${t}`,nt.hotCell.textContent=`(${i.hottestCell.x}, ${i.hottestCell.y}) • ${i.hottestCell.temp.toFixed(2)}°C`,nt.hotCell.title=`${r} at (${i.hottestCell.x}, ${i.hottestCell.y}): ${i.hottestCell.temp.toFixed(4)}°C`,nt.coolCell.textContent=`(${i.coolestCell.x}, ${i.coolestCell.y}) • ${i.coolestCell.temp.toFixed(2)}°C`,nt.coolCell.title=`${o} at (${i.coolestCell.x}, ${i.coolestCell.y}): ${i.coolestCell.temp.toFixed(4)}°C`,nt.hotBldg.textContent=i.hottestBuilding?`#${i.hottestBuilding.id} • ${i.hottestBuilding.avgTemp.toFixed(2)}°C`:"--",nt.coolBldg.textContent=i.coolestBuilding?`#${i.coolestBuilding.id} • ${i.coolestBuilding.avgTemp.toFixed(2)}°C`:"--",nt.hotCluster.textContent=i.largestCluster?`${i.largestCluster.size} cells @ (${i.largestCluster.x}, ${i.largestCluster.y})`:"None (<42°C)",nt.btnFocusCluster.disabled=!i.largestCluster}const Fl=new Ym,Vr=new Nt;let Fo={x:0,y:0};function wc(i,t=!1){if(!Se||!Z.metadata||!t&&Z.inspectedCell.locked)return;const e=Oe.domElement.getBoundingClientRect();Vr.x=(i.clientX-e.left)/e.width*2-1,Vr.y=-((i.clientY-e.top)/e.height)*2+1,Fl.setFromCamera(Vr,tn);const n=Zt&&Zt.cityGroup.visible?[Zt.roofMesh,Zt.detailMesh,Zt.bodyMesh,Se]:[Se],s=Fl.intersectObjects(n,!1);if(s.length===0)return;const r=s[0],{width:o,height:a}=Z.metadata;if(Zt&&r.object!==Se&&r.instanceId!==void 0){const l=r.instanceId,c=Zt.buildings[l],d=Fg(r.point.x,r.point.z,o,a),u=Og(c,d.x,d.y,o);Z.inspectedCell={x:u.x,y:u.y,locked:t},t&&(Z.selectedBuildingIndex=l,er()),tr();return}if(r.object===Se&&r.uv){const l=Math.min(o-1,Math.max(0,Math.floor(r.uv.x*o))),c=Math.min(a-1,Math.max(0,Math.floor((1-r.uv.y)*a)));if(Z.inspectedCell={x:l,y:c,locked:t},t){const d=ss?ss[c*o+l]:-1;Z.selectedBuildingIndex=d>=0?d:null,er()}tr()}}Oe.domElement.addEventListener("pointerdown",i=>{Fo={x:i.clientX,y:i.clientY}});Oe.domElement.addEventListener("pointermove",i=>wc(i,!1));Oe.domElement.addEventListener("click",i=>{Math.hypot(i.clientX-Fo.x,i.clientY-Fo.y)<=5&&wc(i,!0)});Oe.domElement.addEventListener("dblclick",()=>{Z.inspectedCell.locked=!1,tr()});function Ac(i){Z.highlightedMaterial=Z.highlightedMaterial===i?null:i,nt.matItems.forEach(t=>{const e=parseInt(t.dataset.mat,10);t.classList.toggle("active",Z.highlightedMaterial===e)}),nt.btnClearMat.disabled=Z.highlightedMaterial===null,rn()}nt.matItems.forEach(i=>{i.addEventListener("click",()=>{Ac(parseInt(i.dataset.mat,10))})});nt.btnClearMat.addEventListener("click",()=>{Ac(null)});nt.btnClearBldg.addEventListener("click",()=>{Z.selectedBuildingIndex=null,er()});function Cc(i,t,e){if(!Z.metadata)return;const{width:n,height:s}=Z.metadata,r=oa(i,t,n,s);Z.cameraTransition={toPos:new z(r.x+48,58,r.z+48),toTarget:new z(r.x,0,r.z)},[nt.camIso,nt.camElevated,nt.camTop,nt.camPersp].forEach(o=>o.classList.remove("active")),nt.hotTarget.textContent=e}nt.btnFocusHotspot.addEventListener("click",()=>{const i=Z.hotspotSummary;i&&Cc(i.hottestCell.x,i.hottestCell.y,`Cell (${i.hottestCell.x}, ${i.hottestCell.y}) • ${i.hottestCell.temp.toFixed(2)}°C`)});nt.btnFocusCluster.addEventListener("click",()=>{const i=Z.hotspotSummary;if(!i||!i.largestCluster||!Z.metadata)return;const t=Z.frames[Z.currentIndex][i.largestCluster.y*Z.metadata.width+i.largestCluster.x];Cc(i.largestCluster.x,i.largestCluster.y,`Cluster (${i.largestCluster.x}, ${i.largestCluster.y}) • ${t.toFixed(2)}°C`)});nt.btnPlay.addEventListener("click",()=>{Z.currentIndex>=Z.frames.length-1&&(Z.currentIndex=0),Z.isPlaying=!0,Z.lastStepTime=performance.now()});nt.btnPause.addEventListener("click",()=>{Z.isPlaying=!1});nt.btnReset.addEventListener("click",()=>{Z.isPlaying=!1,Z.currentIndex=0,rn()});nt.timelineSlider.addEventListener("input",i=>{Z.isPlaying=!1,Z.currentIndex=parseInt(i.target.value,10),rn()});nt.speedSelect.addEventListener("change",i=>{Z.speed=parseFloat(i.target.value)});nt.btnStart.addEventListener("click",()=>{Z.isPlaying=!1,Z.currentIndex=0,rn()});nt.btnPrev.addEventListener("click",()=>{Z.isPlaying=!1,Z.currentIndex>0&&(Z.currentIndex--,rn())});nt.btnNext.addEventListener("click",()=>{Z.isPlaying=!1,Z.currentIndex<Z.frames.length-1&&(Z.currentIndex++,rn())});nt.btnEnd.addEventListener("click",()=>{Z.isPlaying=!1,Z.currentIndex=Z.frames.length-1,rn()});function ki(i){Z.viewMode=i,Z.enable3D=i==="surface3d",Z.showOverlay=i==="overlay",nt.modeRealistic.classList.toggle("active",i==="realistic"),nt.modeTemp.classList.toggle("active",i==="temperature"),nt.modeMat.classList.toggle("active",i==="material"),nt.modeOverlay.classList.toggle("active",i==="overlay"),nt.modeSurface3D.classList.toggle("active",i==="surface3d"),nt.modeHotspot.classList.toggle("active",i==="hotspot"),rn()}nt.modeRealistic.addEventListener("click",()=>ki("realistic"));nt.modeTemp.addEventListener("click",()=>ki("temperature"));nt.modeMat.addEventListener("click",()=>ki("material"));nt.modeOverlay.addEventListener("click",()=>ki("overlay"));nt.modeSurface3D.addEventListener("click",()=>ki("surface3d"));nt.modeHotspot.addEventListener("click",()=>ki("hotspot"));function cs(i,t){const e=aa[i];e&&(Z.cameraTransition={toPos:e.pos.clone(),toTarget:e.target.clone()},[nt.camIso,nt.camElevated,nt.camTop,nt.camPersp].forEach(n=>n.classList.remove("active")),t&&t.classList.add("active"))}nt.camIso.addEventListener("click",()=>cs("iso",nt.camIso));nt.camElevated.addEventListener("click",()=>cs("elevated",nt.camElevated));nt.camTop.addEventListener("click",()=>cs("top",nt.camTop));nt.camPersp.addEventListener("click",()=>cs("persp",nt.camPersp));nt.camReset.addEventListener("click",()=>cs("iso",nt.camIso));nt.toggleShimmer.addEventListener("click",()=>{const i=!nt.toggleShimmer.classList.contains("active");nt.toggleShimmer.classList.toggle("active",i),nt.toggleShimmer.textContent=`Shimmer: ${i?"On":"Off"}`,On&&(On.setEnabled(i),Z.frames.length>0&&On.updateHotCells(Z.frames[Z.currentIndex]))});function la(){const i=nt.canvasHost.clientWidth,t=nt.canvasHost.clientHeight;i>0&&t>0&&(tn.aspect=i/t,tn.updateProjectionMatrix(),Oe.setSize(i,t))}window.addEventListener("resize",la);la();function Rc(i){if(requestAnimationFrame(Rc),Z.isPlaying&&Z.frames.length>0){const e=500/Z.speed;i-Z.lastStepTime>=e&&(Z.lastStepTime=i,Z.currentIndex<Z.frames.length-1?(Z.currentIndex++,rn()):Z.isPlaying=!1)}Z.cameraTransition&&(tn.position.lerp(Z.cameraTransition.toPos,.12),hn.target.lerp(Z.cameraTransition.toTarget,.12),tn.position.distanceTo(Z.cameraTransition.toPos)<.3&&(tn.position.copy(Z.cameraTransition.toPos),hn.target.copy(Z.cameraTransition.toTarget),Z.cameraTransition=null));const t=Math.min(.1,(i-Nl)*.001);Nl=i,Zt&&Zt.updateWater(i*.001),ni&&ni.update(i*.001),On&&On.update(t),Sn&&Sn.updateHotspotBeacon(Z.hotspotSummary,i*.001),hn.update(),tn.position.y<4&&(tn.position.y=4),Oe.render(He,tn)}async function Yg(){try{const i=await fetch("/simulation_data/metadata.json");if(!i.ok)throw new Error("Failed to load metadata.json");const t=await i.json();Z.metadata=t,nt.gridDims.textContent=`${t.width} × ${t.height}`,nt.scaleMin.textContent=`${Pg.toFixed(0)}°C`,nt.scaleMid.textContent="37°C",nt.scaleMax.textContent=`${Ig.toFixed(0)}°C`;const e=await fetch("/simulation_data/materials.csv");if(!e.ok)throw new Error("Failed to load materials.csv");Z.materials=Ul(await e.text(),t.width,t.height,!0),Z.boundaryMask=Vg(Z.materials,t.width,t.height);const n=t.frame_iterations.map(async s=>{const r=`frame_${String(s).padStart(4,"0")}.csv`,o=await fetch(`/simulation_data/frames/${r}`);if(!o.ok)throw new Error(`Failed to load ${r}`);return Ul(await o.text(),t.width,t.height,!1)});Z.frames=await Promise.all(n),Z.frameStats=Z.frames.map(s=>Gg(s,t.ambient_temp_c)),Wg(t.width,t.height),nt.timelineSlider.max=String(Z.frames.length-1),nt.timelineSlider.disabled=!1,nt.btnStart.disabled=!1,nt.btnPrev.disabled=!1,nt.btnPlay.disabled=!1,nt.btnPause.disabled=!1,nt.btnNext.disabled=!1,nt.btnEnd.disabled=!1,nt.btnReset.disabled=!1,nt.btnFocusHotspot.disabled=!1,window.__uhiDebug={getState:()=>({currentIndex:Z.currentIndex,viewMode:Z.viewMode,buildingCount:Zt?Zt.buildings.length:0,urbanEnvStats:ni?ni.stats:null}),getCellTemp:(s,r)=>Z.frames[Z.currentIndex][r*t.width+s],getBuilding:s=>{const r=Zt==null?void 0:Zt.buildings[s];return r?{id:r.id,area:r.area,avgTemp:r.avgTemp,maxTemp:r.maxTemp,firstCell:r.cells[0]}:null}},nt.statusBadge.textContent=`Ready • ${Z.frames.length} Frames Loaded`,nt.statusBadge.className="badge badge-ready",rs=Hg({metadata:t,materials:Z.materials,frames:Z.frames,getBuildings:()=>Zt?Zt.buildings:[],onSelectFrameIndex:s=>{Z.isPlaying=!1,Z.currentIndex=s,rn()}}),rn()}catch(i){console.error(i),nt.statusBadge.textContent=`Error: ${i.message}`,nt.statusBadge.className="badge badge-error"}}requestAnimationFrame(Rc);Yg();const Pc=document.getElementById("tab-sim"),Ic=document.getElementById("tab-analytics"),Lc=document.getElementById("tab-perf"),Dc=document.getElementById("tab-mpi"),qg=document.getElementById("view-simulation"),jg=document.getElementById("view-analytics"),Zg=document.getElementById("view-performance"),Kg=document.getElementById("view-mpi");let Oo=null;ug().then(i=>{Oo=i});let Bo=null;fg().then(i=>{Bo=i});function ar(i){Pc.classList.toggle("active",i==="sim"),Ic.classList.toggle("active",i==="analytics"),Lc.classList.toggle("active",i==="perf"),Dc.classList.toggle("active",i==="mpi"),qg.classList.toggle("hidden",i!=="sim"),jg.classList.toggle("hidden",i!=="analytics"),Zg.classList.toggle("hidden",i!=="perf"),Kg.classList.toggle("hidden",i!=="mpi"),i==="sim"&&la(),i==="analytics"&&rs&&rs.renderCharts(),i==="perf"&&Oo&&Oo.renderAllCharts(),i==="mpi"&&Bo&&Bo.renderAllCharts()}Pc.addEventListener("click",()=>ar("sim"));Ic.addEventListener("click",()=>ar("analytics"));Lc.addEventListener("click",()=>ar("perf"));Dc.addEventListener("click",()=>ar("mpi"));
