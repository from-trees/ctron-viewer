(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="172",Ui={ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kd=0,dc=1,Bd=2,Cu=1,Pu=2,Sn=3,Vn=0,It=1,Mn=2,zn=0,Oi=1,hc=2,fc=3,pc=4,zd=5,ii=100,$d=101,Vd=102,Hd=103,Gd=104,Wd=200,jd=201,qd=202,Xd=203,Ka=204,Za=205,Yd=206,Kd=207,Zd=208,Jd=209,Qd=210,eh=211,th=212,nh=213,ih=214,Ja=0,Qa=1,eo=2,zi=3,to=4,no=5,io=6,ro=7,Du=0,rh=1,sh=2,$n=0,ah=1,oh=2,ch=3,lh=4,uh=5,dh=6,hh=7,Iu=300,$i=301,Vi=302,so=303,ao=304,qs=306,oo=1e3,si=1001,co=1002,sn=1003,fh=1004,vr=1005,ln=1006,ia=1007,ai=1008,An=1009,Lu=1010,Nu=1011,dr=1012,Vo=1013,oi=1014,En=1015,fr=1016,Ho=1017,Go=1018,Hi=1020,Uu=35902,Ou=1021,Fu=1022,nn=1023,ku=1024,Bu=1025,Fi=1026,Gi=1027,zu=1028,Wo=1029,$u=1030,jo=1031,qo=1033,Ps=33776,Ds=33777,Is=33778,Ls=33779,lo=35840,uo=35841,ho=35842,fo=35843,po=36196,mo=37492,go=37496,_o=37808,yo=37809,vo=37810,xo=37811,bo=37812,So=37813,Mo=37814,Eo=37815,wo=37816,To=37817,Ao=37818,Ro=37819,Co=37820,Po=37821,Ns=36492,Do=36494,Io=36495,Vu=36283,Lo=36284,No=36285,Uo=36286,ph=3200,mh=3201,Hu=0,gh=1,Bn="",Gt="srgb",Wi="srgb-linear",ks="linear",it="srgb",mi=7680,mc=519,_h=512,yh=513,vh=514,Gu=515,xh=516,bh=517,Sh=518,Mh=519,gc=35044,_c="300 es",wn=2e3,Bs=2001;class di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lr=Math.PI/180,Oo=180/Math.PI;function pr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Ge(n,e,t){return Math.max(e,Math.min(t,n))}function Eh(n,e){return(n%e+e)%e}function ra(n,e,t){return(1-t)*n+t*e}function Zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Pt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const wh={DEG2RAD:lr};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,i,r,s,a,o,c,l){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],p=i[2],m=i[5],y=i[8],b=r[0],h=r[3],u=r[6],g=r[1],S=r[4],M=r[7],v=r[2],E=r[5],w=r[8];return s[0]=a*b+o*g+c*v,s[3]=a*h+o*S+c*E,s[6]=a*u+o*M+c*w,s[1]=l*b+d*g+f*v,s[4]=l*h+d*S+f*E,s[7]=l*u+d*M+f*w,s[2]=p*b+m*g+y*v,s[5]=p*h+m*S+y*E,s[8]=p*u+m*M+y*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*a-o*l,p=o*c-d*s,m=l*s-a*c,y=t*f+i*p+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/y;return e[0]=f*b,e[1]=(r*l-d*i)*b,e[2]=(o*i-r*a)*b,e[3]=p*b,e[4]=(d*t-r*c)*b,e[5]=(r*s-o*t)*b,e[6]=m*b,e[7]=(i*c-l*t)*b,e[8]=(a*t-i*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Be;function Wu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Th(){const n=zs("canvas");return n.style.display="block",n}const yc={};function Di(n){n in yc||(yc[n]=!0,console.warn(n))}function Ah(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Rh(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ch(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const vc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ph(){const n={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===it&&(r.r=Tn(r.r),r.g=Tn(r.g),r.b=Tn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===it&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bn?ks:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wi]:{primaries:e,whitePoint:i,transfer:ks,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:it,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}const Ze=Ph();function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ki(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gi;class Dh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gi===void 0&&(gi=zs("canvas")),gi.width=e.width,gi.height=e.height;const i=gi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=zs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ih=0;class ju{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(aa(r[a].image)):s.push(aa(r[a]))}else s=aa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function aa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Lh=0;class Lt extends di{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,i=si,r=si,s=ln,a=ai,o=nn,c=An,l=Lt.DEFAULT_ANISOTROPY,d=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=pr(),this.name="",this.source=new ju(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Iu;Lt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],f=c[8],p=c[1],m=c[5],y=c[9],b=c[2],h=c[6],u=c[10];if(Math.abs(d-p)<.01&&Math.abs(f-b)<.01&&Math.abs(y-h)<.01){if(Math.abs(d+p)<.1&&Math.abs(f+b)<.1&&Math.abs(y+h)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,M=(m+1)/2,v=(u+1)/2,E=(d+p)/4,w=(f+b)/4,L=(y+h)/4;return S>M&&S>v?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=E/i,s=w/i):M>v?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=E/r,s=L/r):v<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),i=w/s,r=L/s),this.set(i,r,s,t),this}let g=Math.sqrt((h-y)*(h-y)+(f-b)*(f-b)+(p-d)*(p-d));return Math.abs(g)<.001&&(g=1),this.x=(h-y)/g,this.y=(f-b)/g,this.z=(p-d)/g,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends di{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Lt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new ju(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Nh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qu extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Uh extends Lt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],f=i[r+3];const p=s[a+0],m=s[a+1],y=s[a+2],b=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=y,e[t+3]=b;return}if(f!==b||c!==p||l!==m||d!==y){let h=1-o;const u=c*p+l*m+d*y+f*b,g=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const v=Math.sqrt(S),E=Math.atan2(v,u*g);h=Math.sin(h*E)/v,o=Math.sin(o*E)/v}const M=o*g;if(c=c*h+p*M,l=l*h+m*M,d=d*h+y*M,f=f*h+b*M,h===1-o){const v=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=v,l*=v,d*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],f=s[a],p=s[a+1],m=s[a+2],y=s[a+3];return e[t]=o*y+d*f+c*m-l*p,e[t+1]=c*y+d*p+l*f-o*m,e[t+2]=l*y+d*m+o*p-c*f,e[t+3]=d*y-o*f-c*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),f=o(s/2),p=c(i/2),m=c(r/2),y=c(s/2);switch(a){case"XYZ":this._x=p*d*f+l*m*y,this._y=l*m*f-p*d*y,this._z=l*d*y+p*m*f,this._w=l*d*f-p*m*y;break;case"YXZ":this._x=p*d*f+l*m*y,this._y=l*m*f-p*d*y,this._z=l*d*y-p*m*f,this._w=l*d*f+p*m*y;break;case"ZXY":this._x=p*d*f-l*m*y,this._y=l*m*f+p*d*y,this._z=l*d*y+p*m*f,this._w=l*d*f-p*m*y;break;case"ZYX":this._x=p*d*f-l*m*y,this._y=l*m*f+p*d*y,this._z=l*d*y-p*m*f,this._w=l*d*f+p*m*y;break;case"YZX":this._x=p*d*f+l*m*y,this._y=l*m*f+p*d*y,this._z=l*d*y-p*m*f,this._w=l*d*f-p*m*y;break;case"XZY":this._x=p*d*f-l*m*y,this._y=l*m*f-p*d*y,this._z=l*d*y+p*m*f,this._w=l*d*f+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],p=i+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>f){const m=2*Math.sqrt(1+i-o-f);this._w=(d-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-i-f);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+f-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),f=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,i=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+c*l+a*f-o*d,this.y=i+c*d+o*l-s*f,this.z=r+c*f+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oa.copy(this).projectOnVector(e),this.sub(oa)}reflect(e){return this.sub(oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const oa=new X,bc=new li;class qi{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xt):Xt.fromBufferAttribute(s,a),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xr.copy(i.boundingBox)),xr.applyMatrix4(e.matrixWorld),this.union(xr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),br.subVectors(this.max,Ji),_i.subVectors(e.a,Ji),yi.subVectors(e.b,Ji),vi.subVectors(e.c,Ji),Pn.subVectors(yi,_i),Dn.subVectors(vi,yi),qn.subVectors(_i,vi);let t=[0,-Pn.z,Pn.y,0,-Dn.z,Dn.y,0,-qn.z,qn.y,Pn.z,0,-Pn.x,Dn.z,0,-Dn.x,qn.z,0,-qn.x,-Pn.y,Pn.x,0,-Dn.y,Dn.x,0,-qn.y,qn.x,0];return!ca(t,_i,yi,vi,br)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,_i,yi,vi,br))?!1:(Sr.crossVectors(Pn,Dn),t=[Sr.x,Sr.y,Sr.z],ca(t,_i,yi,vi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pn=[new X,new X,new X,new X,new X,new X,new X,new X],Xt=new X,xr=new qi,_i=new X,yi=new X,vi=new X,Pn=new X,Dn=new X,qn=new X,Ji=new X,br=new X,Sr=new X,Xn=new X;function ca(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xn.fromArray(n,s);const o=r.x*Math.abs(Xn.x)+r.y*Math.abs(Xn.y)+r.z*Math.abs(Xn.z),c=e.dot(Xn),l=t.dot(Xn),d=i.dot(Xn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Oh=new qi,Qi=new X,la=new X;class Xs{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Oh.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qi,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(la)),this.expandByPoint(Qi.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new X,ua=new X,Mr=new X,In=new X,da=new X,Er=new X,ha=new X;class Xo{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ua.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),In.copy(this.origin).sub(ua);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=In.dot(this.direction),c=-In.dot(Mr),l=In.lengthSq(),d=Math.abs(1-a*a);let f,p,m,y;if(d>0)if(f=a*c-o,p=a*o-c,y=s*d,f>=0)if(p>=-y)if(p<=y){const b=1/d;f*=b,p*=b,m=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p<=-y?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l):p<=y?(f=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+l):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ua).addScaledVector(Mr,p),m}intersectSphere(e,t){mn.subVectors(e.center,this.origin);const i=mn.dot(this.direction),r=mn.dot(mn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),d>=0?(s=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,i,r,s){da.subVectors(t,e),Er.subVectors(i,e),ha.crossVectors(da,Er);let a=this.direction.dot(ha),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;In.subVectors(this.origin,e);const c=o*this.direction.dot(Er.crossVectors(In,Er));if(c<0)return null;const l=o*this.direction.dot(da.cross(In));if(l<0||c+l>a)return null;const d=-o*In.dot(ha);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,r,s,a,o,c,l,d,f,p,m,y,b,h){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,f,p,m,y,b,h)}set(e,t,i,r,s,a,o,c,l,d,f,p,m,y,b,h){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=d,u[10]=f,u[14]=p,u[3]=m,u[7]=y,u[11]=b,u[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/xi.setFromMatrixColumn(e,0).length(),s=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const p=a*d,m=a*f,y=o*d,b=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=m+y*l,t[5]=p-b*l,t[9]=-o*c,t[2]=b-p*l,t[6]=y+m*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*d,m=c*f,y=l*d,b=l*f;t[0]=p+b*o,t[4]=y*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=m*o-y,t[6]=b+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*d,m=c*f,y=l*d,b=l*f;t[0]=p-b*o,t[4]=-a*f,t[8]=y+m*o,t[1]=m+y*o,t[5]=a*d,t[9]=b-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*d,m=a*f,y=o*d,b=o*f;t[0]=c*d,t[4]=y*l-m,t[8]=p*l+b,t[1]=c*f,t[5]=b*l+p,t[9]=m*l-y,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,m=a*l,y=o*c,b=o*l;t[0]=c*d,t[4]=b-p*f,t[8]=y*f+m,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*f+y,t[10]=p-b*f}else if(e.order==="XZY"){const p=a*c,m=a*l,y=o*c,b=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=p*f+b,t[5]=a*d,t[9]=m*f-y,t[2]=y*f-m,t[6]=o*d,t[10]=b*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fh,e,kh)}lookAt(e,t,i){const r=this.elements;return Ut.subVectors(e,t),Ut.lengthSq()===0&&(Ut.z=1),Ut.normalize(),Ln.crossVectors(i,Ut),Ln.lengthSq()===0&&(Math.abs(i.z)===1?Ut.x+=1e-4:Ut.z+=1e-4,Ut.normalize(),Ln.crossVectors(i,Ut)),Ln.normalize(),wr.crossVectors(Ut,Ln),r[0]=Ln.x,r[4]=wr.x,r[8]=Ut.x,r[1]=Ln.y,r[5]=wr.y,r[9]=Ut.y,r[2]=Ln.z,r[6]=wr.z,r[10]=Ut.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],p=i[9],m=i[13],y=i[2],b=i[6],h=i[10],u=i[14],g=i[3],S=i[7],M=i[11],v=i[15],E=r[0],w=r[4],L=r[8],A=r[12],T=r[1],O=r[5],q=r[9],V=r[13],J=r[2],re=r[6],ne=r[10],oe=r[14],Y=r[3],ue=r[7],K=r[11],C=r[15];return s[0]=a*E+o*T+c*J+l*Y,s[4]=a*w+o*O+c*re+l*ue,s[8]=a*L+o*q+c*ne+l*K,s[12]=a*A+o*V+c*oe+l*C,s[1]=d*E+f*T+p*J+m*Y,s[5]=d*w+f*O+p*re+m*ue,s[9]=d*L+f*q+p*ne+m*K,s[13]=d*A+f*V+p*oe+m*C,s[2]=y*E+b*T+h*J+u*Y,s[6]=y*w+b*O+h*re+u*ue,s[10]=y*L+b*q+h*ne+u*K,s[14]=y*A+b*V+h*oe+u*C,s[3]=g*E+S*T+M*J+v*Y,s[7]=g*w+S*O+M*re+v*ue,s[11]=g*L+S*q+M*ne+v*K,s[15]=g*A+S*V+M*oe+v*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],p=e[10],m=e[14],y=e[3],b=e[7],h=e[11],u=e[15];return y*(+s*c*f-r*l*f-s*o*p+i*l*p+r*o*m-i*c*m)+b*(+t*c*m-t*l*p+s*a*p-r*a*m+r*l*d-s*c*d)+h*(+t*l*f-t*o*m-s*a*f+i*a*m+s*o*d-i*l*d)+u*(-r*o*d-t*c*f+t*o*p+r*a*f-i*a*p+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],p=e[10],m=e[11],y=e[12],b=e[13],h=e[14],u=e[15],g=f*h*l-b*p*l+b*c*m-o*h*m-f*c*u+o*p*u,S=y*p*l-d*h*l-y*c*m+a*h*m+d*c*u-a*p*u,M=d*b*l-y*f*l+y*o*m-a*b*m-d*o*u+a*f*u,v=y*f*c-d*b*c-y*o*p+a*b*p+d*o*h-a*f*h,E=t*g+i*S+r*M+s*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=g*w,e[1]=(b*p*s-f*h*s-b*r*m+i*h*m+f*r*u-i*p*u)*w,e[2]=(o*h*s-b*c*s+b*r*l-i*h*l-o*r*u+i*c*u)*w,e[3]=(f*c*s-o*p*s-f*r*l+i*p*l+o*r*m-i*c*m)*w,e[4]=S*w,e[5]=(d*h*s-y*p*s+y*r*m-t*h*m-d*r*u+t*p*u)*w,e[6]=(y*c*s-a*h*s-y*r*l+t*h*l+a*r*u-t*c*u)*w,e[7]=(a*p*s-d*c*s+d*r*l-t*p*l-a*r*m+t*c*m)*w,e[8]=M*w,e[9]=(y*f*s-d*b*s-y*i*m+t*b*m+d*i*u-t*f*u)*w,e[10]=(a*b*s-y*o*s+y*i*l-t*b*l-a*i*u+t*o*u)*w,e[11]=(d*o*s-a*f*s-d*i*l+t*f*l+a*i*m-t*o*m)*w,e[12]=v*w,e[13]=(d*b*r-y*f*r+y*i*p-t*b*p-d*i*h+t*f*h)*w,e[14]=(y*o*r-a*b*r-y*i*c+t*b*c+a*i*h-t*o*h)*w,e[15]=(a*f*r-d*o*r+d*i*c-t*f*c-a*i*p+t*o*p)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,f=o+o,p=s*l,m=s*d,y=s*f,b=a*d,h=a*f,u=o*f,g=c*l,S=c*d,M=c*f,v=i.x,E=i.y,w=i.z;return r[0]=(1-(b+u))*v,r[1]=(m+M)*v,r[2]=(y-S)*v,r[3]=0,r[4]=(m-M)*E,r[5]=(1-(p+u))*E,r[6]=(h+g)*E,r[7]=0,r[8]=(y+S)*w,r[9]=(h-g)*w,r[10]=(1-(p+b))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=xi.set(r[0],r[1],r[2]).length();const a=xi.set(r[4],r[5],r[6]).length(),o=xi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yt.copy(this);const l=1/s,d=1/a,f=1/o;return Yt.elements[0]*=l,Yt.elements[1]*=l,Yt.elements[2]*=l,Yt.elements[4]*=d,Yt.elements[5]*=d,Yt.elements[6]*=d,Yt.elements[8]*=f,Yt.elements[9]*=f,Yt.elements[10]*=f,t.setFromRotationMatrix(Yt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=wn){const c=this.elements,l=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r);let m,y;if(o===wn)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Bs)m=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=wn){const c=this.elements,l=1/(t-e),d=1/(i-r),f=1/(a-s),p=(t+e)*l,m=(i+r)*d;let y,b;if(o===wn)y=(a+s)*f,b=-2*f;else if(o===Bs)y=s*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const xi=new X,Yt=new ct,Fh=new X(0,0,0),kh=new X(1,1,1),Ln=new X,wr=new X,Ut=new X,Sc=new ct,Mc=new li;class hn{constructor(e=0,t=0,i=0,r=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],f=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class Xu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bh=0;const Ec=new X,bi=new li,gn=new ct,Tr=new X,er=new X,zh=new X,$h=new li,wc=new X(1,0,0),Tc=new X(0,1,0),Ac=new X(0,0,1),Rc={type:"added"},Vh={type:"removed"},Si={type:"childadded",child:null},fa={type:"childremoved",child:null};class xt extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new X,t=new hn,i=new li,r=new X(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new Be}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.multiply(bi),this}rotateOnWorldAxis(e,t){return bi.setFromAxisAngle(e,t),this.quaternion.premultiply(bi),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return Ec.copy(e).applyQuaternion(this.quaternion),this.position.add(Ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tr.copy(e):Tr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(er,Tr,this.up):gn.lookAt(Tr,er,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),bi.setFromRotationMatrix(gn),this.quaternion.premultiply(bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Si.child=e,this.dispatchEvent(Si),Si.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vh),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,zh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,$h,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}xt.DEFAULT_UP=new X(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Kt=new X,_n=new X,pa=new X,yn=new X,Mi=new X,Ei=new X,Cc=new X,ma=new X,ga=new X,_a=new X,ya=new dt,va=new dt,xa=new dt;class Wt{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kt.subVectors(e,t),r.cross(Kt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kt.subVectors(r,t),_n.subVectors(i,t),pa.subVectors(e,t);const a=Kt.dot(Kt),o=Kt.dot(_n),c=Kt.dot(pa),l=_n.dot(_n),d=_n.dot(pa),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const p=1/f,m=(l*c-o*d)*p,y=(a*d-o*c)*p;return s.set(1-m-y,y,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return ya.setScalar(0),va.setScalar(0),xa.setScalar(0),ya.fromBufferAttribute(e,t),va.fromBufferAttribute(e,i),xa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ya,s.x),a.addScaledVector(va,s.y),a.addScaledVector(xa,s.z),a}static isFrontFacing(e,t,i,r){return Kt.subVectors(i,t),_n.subVectors(e,t),Kt.cross(_n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kt.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),Kt.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Wt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Mi.subVectors(r,i),Ei.subVectors(s,i),ma.subVectors(e,i);const c=Mi.dot(ma),l=Ei.dot(ma);if(c<=0&&l<=0)return t.copy(i);ga.subVectors(e,r);const d=Mi.dot(ga),f=Ei.dot(ga);if(d>=0&&f<=d)return t.copy(r);const p=c*f-d*l;if(p<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Mi,a);_a.subVectors(e,s);const m=Mi.dot(_a),y=Ei.dot(_a);if(y>=0&&m<=y)return t.copy(s);const b=m*l-c*y;if(b<=0&&l>=0&&y<=0)return o=l/(l-y),t.copy(i).addScaledVector(Ei,o);const h=d*y-m*f;if(h<=0&&f-d>=0&&m-y>=0)return Cc.subVectors(s,r),o=(f-d)/(f-d+(m-y)),t.copy(r).addScaledVector(Cc,o);const u=1/(h+b+p);return a=b*u,o=p*u,t.copy(i).addScaledVector(Mi,a).addScaledVector(Ei,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function ba(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=Eh(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ba(a,s,e+1/3),this.g=ba(a,s,e),this.b=ba(a,s,e-1/3)}return Ze.toWorkingColorSpace(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Yu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ze.fromWorkingColorSpace(wt.copy(this),e),Math.round(Ge(wt.r*255,0,255))*65536+Math.round(Ge(wt.g*255,0,255))*256+Math.round(Ge(wt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(wt.copy(this),t);const i=wt.r,r=wt.g,s=wt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Gt){Ze.fromWorkingColorSpace(wt.copy(this),e);const t=wt.r,i=wt.g,r=wt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Ar);const i=ra(Nn.h,Ar.h,t),r=ra(Nn.s,Ar.s,t),s=ra(Nn.l,Ar.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wt=new Xe;Xe.NAMES=Yu;let Hh=0;class hi extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Oi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=Za,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Oi&&(i.blending=this.blending),this.side!==Vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==ii&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ku extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new X,Rr=new ze;class un{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gc,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Pt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Pt(t,this.array),i=Pt(i,this.array),r=Pt(r,this.array),s=Pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}}class Zu extends un{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ju extends un{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dn extends un{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Gh=0;const Vt=new ct,Sa=new xt,wi=new X,Ot=new qi,tr=new qi,vt=new X;class Rn extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?Ju:Zu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return Sa.lookAt(e),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wi).negate(),this.translate(wi.x,wi.y,wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Ot.min,tr.min),Ot.expandByPoint(vt),vt.addVectors(Ot.max,tr.max),Ot.expandByPoint(vt)):(Ot.expandByPoint(tr.min),Ot.expandByPoint(tr.max))}Ot.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)vt.fromBufferAttribute(o,l),c&&(wi.fromBufferAttribute(e,l),vt.add(wi)),r=Math.max(r,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<i.count;L++)o[L]=new X,c[L]=new X;const l=new X,d=new X,f=new X,p=new ze,m=new ze,y=new ze,b=new X,h=new X;function u(L,A,T){l.fromBufferAttribute(i,L),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,T),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,A),y.fromBufferAttribute(s,T),d.sub(l),f.sub(l),m.sub(p),y.sub(p);const O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(b.copy(d).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(O),h.copy(f).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(O),o[L].add(b),o[A].add(b),o[T].add(b),c[L].add(h),c[A].add(h),c[T].add(h))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let L=0,A=g.length;L<A;++L){const T=g[L],O=T.start,q=T.count;for(let V=O,J=O+q;V<J;V+=3)u(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const S=new X,M=new X,v=new X,E=new X;function w(L){v.fromBufferAttribute(r,L),E.copy(v);const A=o[L];S.copy(A),S.sub(v.multiplyScalar(v.dot(A))).normalize(),M.crossVectors(E,A);const O=M.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,O)}for(let L=0,A=g.length;L<A;++L){const T=g[L],O=T.start,q=T.count;for(let V=O,J=O+q;V<J;V+=3)w(e.getX(V+0)),w(e.getX(V+1)),w(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const r=new X,s=new X,a=new X,o=new X,c=new X,l=new X,d=new X,f=new X;if(e)for(let p=0,m=e.count;p<m;p+=3){const y=e.getX(p+0),b=e.getX(p+1),h=e.getX(p+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,b),a.fromBufferAttribute(t,h),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),o.fromBufferAttribute(i,y),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,h),o.add(d),c.add(d),l.add(d),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(h,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,s),f.subVectors(r,s),d.cross(f),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,f=o.normalized,p=new l.constructor(c.length*d);let m=0,y=0;for(let b=0,h=c.length;b<h;b++){o.isInterleavedBufferAttribute?m=c[b]*o.data.stride+o.offset:m=c[b]*d;for(let u=0;u<d;u++)p[y++]=l[m++]}return new un(p,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rn,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,f=l.length;d<f;d++){const p=l[d],m=e(p,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,p=l.length;f<p;f++){const m=l[f];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],f=s[l];for(let p=0,m=f.length;p<m;p++)d.push(f[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pc=new ct,Yn=new Xo,Cr=new Xs,Dc=new X,Pr=new X,Dr=new X,Ir=new X,Ma=new X,Lr=new X,Ic=new X,Nr=new X;class rn extends xt{constructor(e=new Rn,t=new Ku){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Lr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],f=s[c];d!==0&&(Ma.fromBufferAttribute(f,e),a?Lr.addScaledVector(Ma,d):Lr.addScaledVector(Ma.sub(t),d))}t.add(Lr)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cr.copy(i.boundingSphere),Cr.applyMatrix4(s),Yn.copy(e.ray).recast(e.near),!(Cr.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Cr,Dc)===null||Yn.origin.distanceToSquared(Dc)>(e.far-e.near)**2))&&(Pc.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Pc),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=p.length;y<b;y++){const h=p[y],u=a[h.materialIndex],g=Math.max(h.start,m.start),S=Math.min(o.count,Math.min(h.start+h.count,m.start+m.count));for(let M=g,v=S;M<v;M+=3){const E=o.getX(M),w=o.getX(M+1),L=o.getX(M+2);r=Ur(this,u,e,i,l,d,f,E,w,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const y=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let h=y,u=b;h<u;h+=3){const g=o.getX(h),S=o.getX(h+1),M=o.getX(h+2);r=Ur(this,a,e,i,l,d,f,g,S,M),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,b=p.length;y<b;y++){const h=p[y],u=a[h.materialIndex],g=Math.max(h.start,m.start),S=Math.min(c.count,Math.min(h.start+h.count,m.start+m.count));for(let M=g,v=S;M<v;M+=3){const E=M,w=M+1,L=M+2;r=Ur(this,u,e,i,l,d,f,E,w,L),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=h.materialIndex,t.push(r))}}else{const y=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let h=y,u=b;h<u;h+=3){const g=h,S=h+1,M=h+2;r=Ur(this,a,e,i,l,d,f,g,S,M),r&&(r.faceIndex=Math.floor(h/3),t.push(r))}}}}function Wh(n,e,t,i,r,s,a,o){let c;if(e.side===It?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Vn,o),c===null)return null;Nr.copy(o),Nr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Nr);return l<t.near||l>t.far?null:{distance:l,point:Nr.clone(),object:n}}function Ur(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Pr),n.getVertexPosition(c,Dr),n.getVertexPosition(l,Ir);const d=Wh(n,e,t,i,Pr,Dr,Ir,Ic);if(d){const f=new X;Wt.getBarycoord(Ic,Pr,Dr,Ir,f),r&&(d.uv=Wt.getInterpolatedAttribute(r,o,c,l,f,new ze)),s&&(d.uv1=Wt.getInterpolatedAttribute(s,o,c,l,f,new ze)),a&&(d.normal=Wt.getInterpolatedAttribute(a,o,c,l,f,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new X,materialIndex:0};Wt.getNormal(Pr,Dr,Ir,p.normal),d.face=p,d.barycoord=f}return d}class fi extends Rn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],f=[];let p=0,m=0;y("z","y","x",-1,-1,i,t,e,a,s,0),y("z","y","x",1,-1,i,t,-e,a,s,1),y("x","z","y",1,1,e,i,t,r,a,2),y("x","z","y",1,-1,e,i,-t,r,a,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(f,2));function y(b,h,u,g,S,M,v,E,w,L,A){const T=M/w,O=v/L,q=M/2,V=v/2,J=E/2,re=w+1,ne=L+1;let oe=0,Y=0;const ue=new X;for(let K=0;K<ne;K++){const C=K*O-V;for(let F=0;F<re;F++){const I=F*T-q;ue[b]=I*g,ue[h]=C*S,ue[u]=J,l.push(ue.x,ue.y,ue.z),ue[b]=0,ue[h]=0,ue[u]=E>0?1:-1,d.push(ue.x,ue.y,ue.z),f.push(F/w),f.push(1-K/L),oe+=1}}for(let K=0;K<L;K++)for(let C=0;C<w;C++){const F=p+C+re*K,I=p+C+re*(K+1),_=p+(C+1)+re*(K+1),x=p+(C+1)+re*K;c.push(F,I,x),c.push(I,_,x),Y+=6}o.addGroup(m,Y,A),m+=Y,p+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ji(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rt(n){const e={};for(let t=0;t<n.length;t++){const i=ji(n[t]);for(const r in i)e[r]=i[r]}return e}function jh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const qh={clone:ji,merge:Rt};var Xh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class ed extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=wn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Un=new X,Lc=new ze,Nc=new ze;class Qt extends ed{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,Lc,Nc),t.subVectors(Nc,Lc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ti=-90,Ai=1;class Kh extends xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qt(Ti,Ai,e,t);r.layers=this.layers,this.add(r);const s=new Qt(Ti,Ai,e,t);s.layers=this.layers,this.add(s);const a=new Qt(Ti,Ai,e,t);a.layers=this.layers,this.add(a);const o=new Qt(Ti,Ai,e,t);o.layers=this.layers,this.add(o);const c=new Qt(Ti,Ai,e,t);c.layers=this.layers,this.add(c);const l=new Qt(Ti,Ai,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(f,p,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}}class td extends Lt{constructor(e,t,i,r,s,a,o,c,l,d){e=e!==void 0?e:[],t=t!==void 0?t:$i,super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zh extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new td(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ln}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),s=new Hn({name:"CubemapFromEquirect",uniforms:ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:zn});s.uniforms.tEquirect.value=t;const a=new rn(r,s),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=ln),new Kh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Jh extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ea=new X,Qh=new X,ef=new Be;class kn{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Ea.subVectors(i,t).cross(Qh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ea),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ef.getNormalMatrix(e),r=this.coplanarPoint(Ea).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Xs,Or=new X;class Yo{constructor(e=new kn,t=new kn,i=new kn,r=new kn,s=new kn,a=new kn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],d=r[5],f=r[6],p=r[7],m=r[8],y=r[9],b=r[10],h=r[11],u=r[12],g=r[13],S=r[14],M=r[15];if(i[0].setComponents(c-s,p-l,h-m,M-u).normalize(),i[1].setComponents(c+s,p+l,h+m,M+u).normalize(),i[2].setComponents(c+a,p+d,h+y,M+g).normalize(),i[3].setComponents(c-a,p-d,h-y,M-g).normalize(),i[4].setComponents(c-o,p-f,h-b,M-S).normalize(),t===wn)i[5].setComponents(c+o,p+f,h+b,M+S).normalize();else if(t===Bs)i[5].setComponents(o,f,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Or.x=r.normal.x>0?e.max.x:e.min.x,Or.y=r.normal.y>0?e.max.y:e.min.y,Or.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nd extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $s=new X,Vs=new X,Uc=new ct,nr=new Xo,Fr=new Xs,wa=new X,Oc=new X;class tf extends xt{constructor(e=new Rn,t=new nd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)$s.fromBufferAttribute(t,r-1),Vs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=$s.distanceTo(Vs);e.setAttribute("lineDistance",new dn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fr.copy(i.boundingSphere),Fr.applyMatrix4(r),Fr.radius+=s,e.ray.intersectsSphere(Fr)===!1)return;Uc.copy(r).invert(),nr.copy(e.ray).applyMatrix4(Uc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){const m=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let b=m,h=y-1;b<h;b+=l){const u=d.getX(b),g=d.getX(b+1),S=kr(this,e,nr,c,u,g);S&&t.push(S)}if(this.isLineLoop){const b=d.getX(y-1),h=d.getX(m),u=kr(this,e,nr,c,b,h);u&&t.push(u)}}else{const m=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let b=m,h=y-1;b<h;b+=l){const u=kr(this,e,nr,c,b,b+1);u&&t.push(u)}if(this.isLineLoop){const b=kr(this,e,nr,c,y-1,m);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function kr(n,e,t,i,r,s){const a=n.geometry.attributes.position;if($s.fromBufferAttribute(a,r),Vs.fromBufferAttribute(a,s),t.distanceSqToSegment($s,Vs,wa,Oc)>i)return;wa.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(wa);if(!(c<e.near||c>e.far))return{distance:c,point:Oc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Fc=new X,kc=new X;class id extends tf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Fc.fromBufferAttribute(t,r),kc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Fc.distanceTo(kc);e.setAttribute("lineDistance",new dn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ar extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class rd extends Lt{constructor(e,t,i,r,s,a,o,c,l,d=Fi){if(d!==Fi&&d!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Fi&&(i=oi),i===void 0&&d===Gi&&(i=Hi),super(null,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Br=new X,zr=new X,Ta=new X,$r=new Wt;class sd extends Rn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(lr*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],f=new Array(3),p={},m=[];for(let y=0;y<c;y+=3){a?(l[0]=a.getX(y),l[1]=a.getX(y+1),l[2]=a.getX(y+2)):(l[0]=y,l[1]=y+1,l[2]=y+2);const{a:b,b:h,c:u}=$r;if(b.fromBufferAttribute(o,l[0]),h.fromBufferAttribute(o,l[1]),u.fromBufferAttribute(o,l[2]),$r.getNormal(Ta),f[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,f[1]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,f[2]=`${Math.round(u.x*r)},${Math.round(u.y*r)},${Math.round(u.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let g=0;g<3;g++){const S=(g+1)%3,M=f[g],v=f[S],E=$r[d[g]],w=$r[d[S]],L=`${M}_${v}`,A=`${v}_${M}`;A in p&&p[A]?(Ta.dot(p[A].normal)<=s&&(m.push(E.x,E.y,E.z),m.push(w.x,w.y,w.z)),p[A]=null):L in p||(p[L]={index0:l[g],index1:l[S],normal:Ta.clone()})}}for(const y in p)if(p[y]){const{index0:b,index1:h}=p[y];Br.fromBufferAttribute(o,b),zr.fromBufferAttribute(o,h),m.push(Br.x,Br.y,Br.z),m.push(zr.x,zr.y,zr.z)}this.setAttribute("position",new dn(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class mr extends Rn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,f=e/o,p=t/c,m=[],y=[],b=[],h=[];for(let u=0;u<d;u++){const g=u*p-a;for(let S=0;S<l;S++){const M=S*f-s;y.push(M,-g,0),b.push(0,0,1),h.push(S/o),h.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<o;g++){const S=g+l*u,M=g+l*(u+1),v=g+1+l*(u+1),E=g+1+l*u;m.push(S,M,E),m.push(M,v,E)}this.setIndex(m),this.setAttribute("position",new dn(y,3)),this.setAttribute("normal",new dn(b,3)),this.setAttribute("uv",new dn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.widthSegments,e.heightSegments)}}class nf extends hi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class rf extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sf extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class af extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ad extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class of extends ad{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Aa=new ct,Bc=new X,zc=new X;class cf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Aa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Aa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Aa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ko extends ed{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lf extends cf{constructor(){super(new Ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uf extends ad{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new lf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class df extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $c{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ge(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class hf extends di{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Vc(n,e,t,i){const r=ff(i);switch(t){case Ou:return n*e;case ku:return n*e;case Bu:return n*e*2;case zu:return n*e/r.components*r.byteLength;case Wo:return n*e/r.components*r.byteLength;case $u:return n*e*2/r.components*r.byteLength;case jo:return n*e*2/r.components*r.byteLength;case Fu:return n*e*3/r.components*r.byteLength;case nn:return n*e*4/r.components*r.byteLength;case qo:return n*e*4/r.components*r.byteLength;case Ps:case Ds:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Is:case Ls:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:case fo:return Math.max(n,16)*Math.max(e,8)/4;case lo:case ho:return Math.max(n,8)*Math.max(e,8)/2;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Co:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ns:case Do:case Io:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Vu:case Lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case Uo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ff(n){switch(n){case An:case Lu:return{byteLength:1,components:1};case dr:case Nu:case fr:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case oi:case Vo:case En:return{byteLength:4,components:1};case Uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function od(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function pf(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,d),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,d);else{f.sort((m,y)=>m.start-y.start);let p=0;for(let m=1;m<f.length;m++){const y=f[p],b=f[m];b.start<=y.start+y.count+1?y.count=Math.max(y.count,b.start+b.count-y.start):(++p,f[p]=b)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){const b=f[m];n.bufferSubData(l,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Sf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Bf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qf=`#ifdef USE_ENVMAP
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
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,np=`#ifdef USE_GRADIENTMAP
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
}`,ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ap=`uniform bool receiveShadow;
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
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,fp=`struct PhysicalMaterial {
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
}`,pp=`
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_p=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,wp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_m=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Sm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tm=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Dm=`#define LAMBERT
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Om=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Bm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,$m=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Wm=`uniform vec3 color;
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
}`,jm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:_f,alphamap_pars_fragment:yf,alphatest_fragment:vf,alphatest_pars_fragment:xf,aomap_fragment:bf,aomap_pars_fragment:Sf,batching_pars_vertex:Mf,batching_vertex:Ef,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:Af,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:If,clipping_planes_vertex:Lf,color_fragment:Nf,color_pars_fragment:Uf,color_pars_vertex:Of,color_vertex:Ff,common:kf,cube_uv_reflection_fragment:Bf,defaultnormal_vertex:zf,displacementmap_pars_vertex:$f,displacementmap_vertex:Vf,emissivemap_fragment:Hf,emissivemap_pars_fragment:Gf,colorspace_fragment:Wf,colorspace_pars_fragment:jf,envmap_fragment:qf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:Yf,envmap_pars_vertex:Kf,envmap_physical_pars_fragment:op,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:Qf,fog_fragment:ep,fog_pars_fragment:tp,gradientmap_pars_fragment:np,lightmap_pars_fragment:ip,lights_lambert_fragment:rp,lights_lambert_pars_fragment:sp,lights_pars_begin:ap,lights_toon_fragment:cp,lights_toon_pars_fragment:lp,lights_phong_fragment:up,lights_phong_pars_fragment:dp,lights_physical_fragment:hp,lights_physical_pars_fragment:fp,lights_fragment_begin:pp,lights_fragment_maps:mp,lights_fragment_end:gp,logdepthbuf_fragment:_p,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:bp,map_pars_fragment:Sp,map_particle_fragment:Mp,map_particle_pars_fragment:Ep,metalnessmap_fragment:wp,metalnessmap_pars_fragment:Tp,morphinstance_vertex:Ap,morphcolor_vertex:Rp,morphnormal_vertex:Cp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Dp,normal_fragment_begin:Ip,normal_fragment_maps:Lp,normal_pars_fragment:Np,normal_pars_vertex:Up,normal_vertex:Op,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Bp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:$p,opaque_fragment:Vp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:jp,dithering_pars_fragment:qp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Qp,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:rm,specularmap_pars_fragment:sm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:cm,transmission_pars_fragment:lm,uv_pars_fragment:um,uv_pars_vertex:dm,uv_vertex:hm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:_m,cube_vert:ym,cube_frag:vm,depth_vert:xm,depth_frag:bm,distanceRGBA_vert:Sm,distanceRGBA_frag:Mm,equirect_vert:Em,equirect_frag:wm,linedashed_vert:Tm,linedashed_frag:Am,meshbasic_vert:Rm,meshbasic_frag:Cm,meshlambert_vert:Pm,meshlambert_frag:Dm,meshmatcap_vert:Im,meshmatcap_frag:Lm,meshnormal_vert:Nm,meshnormal_frag:Um,meshphong_vert:Om,meshphong_frag:Fm,meshphysical_vert:km,meshphysical_frag:Bm,meshtoon_vert:zm,meshtoon_frag:$m,points_vert:Vm,points_frag:Hm,shadow_vert:Gm,shadow_frag:Wm,sprite_vert:jm,sprite_frag:qm},ye={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},on={basic:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Rt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Rt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Rt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Rt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Rt([ye.points,ye.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Rt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Rt([ye.common,ye.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Rt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Rt([ye.sprite,ye.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Rt([ye.common,ye.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Rt([ye.lights,ye.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};on.physical={uniforms:Rt([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const Vr={r:0,b:0,g:0},Zn=new hn,Xm=new ct;function Ym(n,e,t,i,r,s,a){const o=new Xe(0);let c=s===!0?0:1,l,d,f=null,p=0,m=null;function y(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function b(S){let M=!1;const v=y(S);v===null?u(o,c):v&&v.isColor&&(u(v,1),M=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(S,M){const v=y(M);v&&(v.isCubeTexture||v.mapping===qs)?(d===void 0&&(d=new rn(new fi(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:ji(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,w,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),Zn.copy(M.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(Zn)),d.material.toneMapped=Ze.getTransfer(v.colorSpace)!==it,(f!==v||p!==v.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,f=v,p=v.version,m=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new rn(new mr(2,2),new Hn({name:"BackgroundMaterial",uniforms:ji(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(v.colorSpace)!==it,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,p=v.version,m=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,M){S.getRGB(Vr,Qu(n)),i.buffers.color.setClear(Vr.r,Vr.g,Vr.b,M,a)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),c=M,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(o,c)},render:b,addToRenderList:h,dispose:g}}function Km(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(T,O,q,V,J){let re=!1;const ne=f(V,q,O);s!==ne&&(s=ne,l(s.object)),re=m(T,V,q,J),re&&y(T,V,q,J),J!==null&&e.update(J,n.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,M(T,O,q,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function d(T){return n.deleteVertexArray(T)}function f(T,O,q){const V=q.wireframe===!0;let J=i[T.id];J===void 0&&(J={},i[T.id]=J);let re=J[O.id];re===void 0&&(re={},J[O.id]=re);let ne=re[V];return ne===void 0&&(ne=p(c()),re[V]=ne),ne}function p(T){const O=[],q=[],V=[];for(let J=0;J<t;J++)O[J]=0,q[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:V,object:T,attributes:{},index:null}}function m(T,O,q,V){const J=s.attributes,re=O.attributes;let ne=0;const oe=q.getAttributes();for(const Y in oe)if(oe[Y].location>=0){const K=J[Y];let C=re[Y];if(C===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(C=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(C=T.instanceColor)),K===void 0||K.attribute!==C||C&&K.data!==C.data)return!0;ne++}return s.attributesNum!==ne||s.index!==V}function y(T,O,q,V){const J={},re=O.attributes;let ne=0;const oe=q.getAttributes();for(const Y in oe)if(oe[Y].location>=0){let K=re[Y];K===void 0&&(Y==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),Y==="instanceColor"&&T.instanceColor&&(K=T.instanceColor));const C={};C.attribute=K,K&&K.data&&(C.data=K.data),J[Y]=C,ne++}s.attributes=J,s.attributesNum=ne,s.index=V}function b(){const T=s.newAttributes;for(let O=0,q=T.length;O<q;O++)T[O]=0}function h(T){u(T,0)}function u(T,O){const q=s.newAttributes,V=s.enabledAttributes,J=s.attributeDivisors;q[T]=1,V[T]===0&&(n.enableVertexAttribArray(T),V[T]=1),J[T]!==O&&(n.vertexAttribDivisor(T,O),J[T]=O)}function g(){const T=s.newAttributes,O=s.enabledAttributes;for(let q=0,V=O.length;q<V;q++)O[q]!==T[q]&&(n.disableVertexAttribArray(q),O[q]=0)}function S(T,O,q,V,J,re,ne){ne===!0?n.vertexAttribIPointer(T,O,q,J,re):n.vertexAttribPointer(T,O,q,V,J,re)}function M(T,O,q,V){b();const J=V.attributes,re=q.getAttributes(),ne=O.defaultAttributeValues;for(const oe in re){const Y=re[oe];if(Y.location>=0){let ue=J[oe];if(ue===void 0&&(oe==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),oe==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),ue!==void 0){const K=ue.normalized,C=ue.itemSize,F=e.get(ue);if(F===void 0)continue;const I=F.buffer,_=F.type,x=F.bytesPerElement,D=_===n.INT||_===n.UNSIGNED_INT||ue.gpuType===Vo;if(ue.isInterleavedBufferAttribute){const k=ue.data,B=k.stride,Z=ue.offset;if(k.isInstancedInterleavedBuffer){for(let de=0;de<Y.locationSize;de++)u(Y.location+de,k.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let de=0;de<Y.locationSize;de++)h(Y.location+de);n.bindBuffer(n.ARRAY_BUFFER,I);for(let de=0;de<Y.locationSize;de++)S(Y.location+de,C/Y.locationSize,_,K,B*x,(Z+C/Y.locationSize*de)*x,D)}else{if(ue.isInstancedBufferAttribute){for(let k=0;k<Y.locationSize;k++)u(Y.location+k,ue.meshPerAttribute);T.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let k=0;k<Y.locationSize;k++)h(Y.location+k);n.bindBuffer(n.ARRAY_BUFFER,I);for(let k=0;k<Y.locationSize;k++)S(Y.location+k,C/Y.locationSize,_,K,C*x,C/Y.locationSize*k*x,D)}}else if(ne!==void 0){const K=ne[oe];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(Y.location,K);break;case 3:n.vertexAttrib3fv(Y.location,K);break;case 4:n.vertexAttrib4fv(Y.location,K);break;default:n.vertexAttrib1fv(Y.location,K)}}}}g()}function v(){L();for(const T in i){const O=i[T];for(const q in O){const V=O[q];for(const J in V)d(V[J].object),delete V[J];delete O[q]}delete i[T]}}function E(T){if(i[T.id]===void 0)return;const O=i[T.id];for(const q in O){const V=O[q];for(const J in V)d(V[J].object),delete V[J];delete O[q]}delete i[T.id]}function w(T){for(const O in i){const q=i[O];if(q[T.id]===void 0)continue;const V=q[T.id];for(const J in V)d(V[J].object),delete V[J];delete q[T.id]}}function L(){A(),a=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:L,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:h,disableUnusedAttributes:g}}function Zm(n,e,t){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,f){f!==0&&(n.drawArraysInstanced(i,l,d,f),t.update(d,i,f))}function o(l,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,f);let m=0;for(let y=0;y<f;y++)m+=d[y];t.update(m,i,1)}function c(l,d,f,p){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<l.length;y++)a(l[y],d[y],p[y]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,d,0,p,0,f);let y=0;for(let b=0;b<f;b++)y+=d[b]*p[b];t.update(y,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==nn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const L=w===fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==An&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==En&&!L)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),h=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=y>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:h,maxAttributes:u,maxVertexUniforms:g,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:v,maxSamples:E}}function Qm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new kn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||i!==0||r;return r=p,i=f.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=d(f,p,0)},this.setState=function(f,p,m){const y=f.clippingPlanes,b=f.clipIntersection,h=f.clipShadows,u=n.get(f);if(!r||y===null||y.length===0||s&&!h)s?d(null):l();else{const g=s?0:i,S=g*4;let M=u.clippingState||null;c.value=M,M=d(y,p,S,m);for(let v=0;v!==S;++v)M[v]=t[v];u.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,p,m,y){const b=f!==null?f.length:0;let h=null;if(b!==0){if(h=c.value,y!==!0||h===null){const u=m+b*4,g=p.matrixWorldInverse;o.getNormalMatrix(g),(h===null||h.length<u)&&(h=new Float32Array(u));for(let S=0,M=m;S!==b;++S,M+=4)a.copy(f[S]).applyMatrix4(g,o),a.normal.toArray(h,M),h[M+3]=a.constant}c.value=h,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,h}}function eg(n){let e=new WeakMap;function t(a,o){return o===so?a.mapping=$i:o===ao&&(a.mapping=Vi),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===so||o===ao)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Zh(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Li=4,Hc=[.125,.215,.35,.446,.526,.582],ri=20,Ra=new Ko,Gc=new Xe;let Ca=null,Pa=0,Da=0,Ia=!1;const ni=(1+Math.sqrt(5))/2,Ri=1/ni,Wc=[new X(-ni,Ri,0),new X(ni,Ri,0),new X(-Ri,0,ni),new X(Ri,0,ni),new X(0,ni,-Ri),new X(0,ni,Ri),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class jc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ca,Pa,Da),this._renderer.xr.enabled=Ia,e.scissorTest=!1,Hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ca=this._renderer.getRenderTarget(),Pa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:fr,format:nn,colorSpace:Wi,depthBuffer:!1},r=qc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=tg(s)),this._blurMaterial=ng(s,e,t)}return r}_compileMaterial(e){const t=new rn(this._lodPlanes[0],e);this._renderer.compile(t,Ra)}_sceneToCubeUV(e,t,i,r){const o=new Qt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(Gc),d.toneMapping=$n,d.autoClear=!1;const m=new Ku({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1}),y=new rn(new fi,m);let b=!1;const h=e.background;h?h.isColor&&(m.color.copy(h),e.background=null,b=!0):(m.color.copy(Gc),b=!0);for(let u=0;u<6;u++){const g=u%3;g===0?(o.up.set(0,c[u],0),o.lookAt(l[u],0,0)):g===1?(o.up.set(0,0,c[u]),o.lookAt(0,l[u],0)):(o.up.set(0,c[u],0),o.lookAt(0,0,l[u]));const S=this._cubeSize;Hr(r,g*S,u>2?S:0,S,S),d.setRenderTarget(r),b&&d.render(y,o),d.render(e,o)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=h}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===$i||e.mapping===Vi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new rn(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Hr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ra)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wc[(r-s-1)%Wc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new rn(this._lodPlanes[r],l),p=l.uniforms,m=this._sizeLods[i]-1,y=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*ri-1),b=s/y,h=isFinite(s)?1+Math.floor(d*b):ri;h>ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${ri}`);const u=[];let g=0;for(let w=0;w<ri;++w){const L=w/b,A=Math.exp(-L*L/2);u.push(A),w===0?g+=A:w<h&&(g+=2*A)}for(let w=0;w<u.length;w++)u[w]=u[w]/g;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=y,p.mipInt.value=S-i;const M=this._sizeLods[r],v=3*M*(r>S-Li?r-S+Li:0),E=4*(this._cubeSize-M);Hr(t,v,E,3*M,2*M),c.setRenderTarget(t),c.render(f,Ra)}}function tg(n){const e=[],t=[],i=[];let r=n;const s=n-Li+1+Hc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Li?c=Hc[a-n+Li-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,f=1+l,p=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,y=6,b=3,h=2,u=1,g=new Float32Array(b*y*m),S=new Float32Array(h*y*m),M=new Float32Array(u*y*m);for(let E=0;E<m;E++){const w=E%3*2/3-1,L=E>2?0:-1,A=[w,L,0,w+2/3,L,0,w+2/3,L+1,0,w,L,0,w+2/3,L+1,0,w,L+1,0];g.set(A,b*y*E),S.set(p,h*y*E);const T=[E,E,E,E,E,E];M.set(T,u*y*E)}const v=new Rn;v.setAttribute("position",new un(g,b)),v.setAttribute("uv",new un(S,h)),v.setAttribute("faceIndex",new un(M,u)),e.push(v),r>Li&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function qc(n,e,t){const i=new ci(n,e,t);return i.texture.mapping=qs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hr(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ng(n,e,t){const i=new Float32Array(ri),r=new X(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Xc(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Yc(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function ig(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===so||c===ao,d=c===$i||c===Vi;if(l||d){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new jc(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return l&&m&&m.height>0||d&&m&&r(m)?(t===null&&(t=new jc(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function rg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Di("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function sg(n,e,t,i){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const y in p.attributes)e.remove(p.attributes[y]);p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(e.remove(m),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(f){const p=f.attributes;for(const m in p)e.update(p[m],n.ARRAY_BUFFER)}function l(f){const p=[],m=f.index,y=f.attributes.position;let b=0;if(m!==null){const g=m.array;b=m.version;for(let S=0,M=g.length;S<M;S+=3){const v=g[S+0],E=g[S+1],w=g[S+2];p.push(v,E,E,w,w,v)}}else if(y!==void 0){const g=y.array;b=y.version;for(let S=0,M=g.length/3-1;S<M;S+=3){const v=S+0,E=S+1,w=S+2;p.push(v,E,E,w,w,v)}}else return;const h=new(Wu(p)?Ju:Zu)(p,1);h.version=b;const u=s.get(f);u&&e.remove(u),s.set(f,h)}function d(f){const p=s.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:d}}function ag(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,m){n.drawElements(i,m,s,p*a),t.update(m,i,1)}function l(p,m,y){y!==0&&(n.drawElementsInstanced(i,m,s,p*a,y),t.update(m,i,y))}function d(p,m,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,p,0,y);let h=0;for(let u=0;u<y;u++)h+=m[u];t.update(h,i,1)}function f(p,m,y,b){if(y===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let u=0;u<p.length;u++)l(p[u]/a,m[u],b[u]);else{h.multiDrawElementsInstancedWEBGL(i,m,0,s,p,0,b,0,y);let u=0;for(let g=0;g<y;g++)u+=m[g]*b[g];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function og(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cg(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let T=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",T)};var m=T;p!==void 0&&p.texture.dispose();const y=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let M=0;y===!0&&(M=1),b===!0&&(M=2),h===!0&&(M=3);let v=o.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*E*4*f),L=new qu(w,v,E,f);L.type=En,L.needsUpdate=!0;const A=M*4;for(let O=0;O<f;O++){const q=u[O],V=g[O],J=S[O],re=v*E*4*O;for(let ne=0;ne<q.count;ne++){const oe=ne*A;y===!0&&(r.fromBufferAttribute(q,ne),w[re+oe+0]=r.x,w[re+oe+1]=r.y,w[re+oe+2]=r.z,w[re+oe+3]=0),b===!0&&(r.fromBufferAttribute(V,ne),w[re+oe+4]=r.x,w[re+oe+5]=r.y,w[re+oe+6]=r.z,w[re+oe+7]=0),h===!0&&(r.fromBufferAttribute(J,ne),w[re+oe+8]=r.x,w[re+oe+9]=r.y,w[re+oe+10]=r.z,w[re+oe+11]=J.itemSize===4?r.w:1)}}p={count:f,texture:L,size:new ze(v,E)},i.set(o,p),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let y=0;for(let h=0;h<l.length;h++)y+=l[h];const b=o.morphTargetsRelative?1:1-y;c.getUniforms().setValue(n,"morphTargetBaseInfluence",b),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function lg(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const cd=new Lt,Kc=new rd(1,1),ld=new qu,ud=new Uh,dd=new td,Zc=[],Jc=[],Qc=new Float32Array(16),el=new Float32Array(9),tl=new Float32Array(4);function Xi(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Zc[r];if(s===void 0&&(s=new Float32Array(r),Zc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function _t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ys(n,e){let t=Jc[e];t===void 0&&(t=new Int32Array(e),Jc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2fv(this.addr,e),yt(t,e)}}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;n.uniform3fv(this.addr,e),yt(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4fv(this.addr,e),yt(t,e)}}function pg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;tl.set(i),n.uniformMatrix2fv(this.addr,!1,tl),yt(t,i)}}function mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;el.set(i),n.uniformMatrix3fv(this.addr,!1,el),yt(t,i)}}function gg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(_t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(_t(t,i))return;Qc.set(i),n.uniformMatrix4fv(this.addr,!1,Qc),yt(t,i)}}function _g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2iv(this.addr,e),yt(t,e)}}function vg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3iv(this.addr,e),yt(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4iv(this.addr,e),yt(t,e)}}function bg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;n.uniform2uiv(this.addr,e),yt(t,e)}}function Mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;n.uniform3uiv(this.addr,e),yt(t,e)}}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;n.uniform4uiv(this.addr,e),yt(t,e)}}function wg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Kc.compareFunction=Gu,s=Kc):s=cd,t.setTexture2D(e||s,r)}function Tg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ud,r)}function Ag(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||dd,r)}function Rg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ld,r)}function Cg(n){switch(n){case 5126:return ug;case 35664:return dg;case 35665:return hg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return bg;case 36294:return Sg;case 36295:return Mg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(n,e){n.uniform1fv(this.addr,e)}function Dg(n,e){const t=Xi(e,this.size,2);n.uniform2fv(this.addr,t)}function Ig(n,e){const t=Xi(e,this.size,3);n.uniform3fv(this.addr,t)}function Lg(n,e){const t=Xi(e,this.size,4);n.uniform4fv(this.addr,t)}function Ng(n,e){const t=Xi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ug(n,e){const t=Xi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Og(n,e){const t=Xi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Fg(n,e){n.uniform1iv(this.addr,e)}function kg(n,e){n.uniform2iv(this.addr,e)}function Bg(n,e){n.uniform3iv(this.addr,e)}function zg(n,e){n.uniform4iv(this.addr,e)}function $g(n,e){n.uniform1uiv(this.addr,e)}function Vg(n,e){n.uniform2uiv(this.addr,e)}function Hg(n,e){n.uniform3uiv(this.addr,e)}function Gg(n,e){n.uniform4uiv(this.addr,e)}function Wg(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);_t(i,s)||(n.uniform1iv(this.addr,s),yt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||cd,s[a])}function jg(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);_t(i,s)||(n.uniform1iv(this.addr,s),yt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ud,s[a])}function qg(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);_t(i,s)||(n.uniform1iv(this.addr,s),yt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||dd,s[a])}function Xg(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);_t(i,s)||(n.uniform1iv(this.addr,s),yt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ld,s[a])}function Yg(n){switch(n){case 5126:return Pg;case 35664:return Dg;case 35665:return Ig;case 35666:return Lg;case 35674:return Ng;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Fg;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return $g;case 36294:return Vg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Xg}}class Kg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}}class Zg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function nl(n,e){n.seq.push(e),n.map[e.id]=e}function Qg(n,e,t){const i=n.name,r=i.length;for(La.lastIndex=0;;){const s=La.exec(i),a=La.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){nl(t,l===void 0?new Kg(o,n,e):new Zg(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Jg(o),nl(t,f)),t=f}}}class Us{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Qg(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function il(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const e_=37297;let t_=0;function n_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const rl=new Be;function i_(n){Ze._getMatrix(rl,Ze.workingColorSpace,n);const e=`mat3( ${rl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ks:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+n_(n.getShaderSource(e),a)}else return r}function r_(n,e){const t=i_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s_(n,e){let t;switch(e){case ah:t="Linear";break;case oh:t="Reinhard";break;case ch:t="Cineon";break;case lh:t="ACESFilmic";break;case dh:t="AgX";break;case hh:t="Neutral";break;case uh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gr=new X;function a_(){Ze.getLuminanceCoefficients(Gr);const n=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function c_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function or(n){return n!==""}function al(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ol(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(n){return n.replace(u_,h_)}const d_=new Map;function h_(n,e){let t=Ve[e];if(t===void 0){const i=d_.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fo(t)}const f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(n){return n.replace(f_,p_)}function p_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ll(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function m_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function g_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $i:case Vi:e="ENVMAP_TYPE_CUBE";break;case qs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function __(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function y_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Du:e="ENVMAP_BLENDING_MULTIPLY";break;case rh:e="ENVMAP_BLENDING_MIX";break;case sh:e="ENVMAP_BLENDING_ADD";break}return e}function v_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function x_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=m_(t),l=g_(t),d=__(t),f=y_(t),p=v_(t),m=o_(t),y=c_(s),b=r.createProgram();let h,u,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(or).join(`
`),h.length>0&&(h+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(or).join(`
`),u.length>0&&(u+=`
`)):(h=[ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),u=[ll(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?Ve.tonemapping_pars_fragment:"",t.toneMapping!==$n?s_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,r_("linearToOutputTexel",t.outputColorSpace),a_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),a=Fo(a),a=al(a,t),a=ol(a,t),o=Fo(o),o=al(o,t),o=ol(o,t),a=cl(a),o=cl(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,h=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,u=["#define varying in",t.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=g+h+a,M=g+u+o,v=il(r,r.VERTEX_SHADER,S),E=il(r,r.FRAGMENT_SHADER,M);r.attachShader(b,v),r.attachShader(b,E),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function w(O){if(n.debug.checkShaderErrors){const q=r.getProgramInfoLog(b).trim(),V=r.getShaderInfoLog(v).trim(),J=r.getShaderInfoLog(E).trim();let re=!0,ne=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,b,v,E);else{const oe=sl(r,v,"vertex"),Y=sl(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+q+`
`+oe+`
`+Y)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||J==="")&&(ne=!1);ne&&(O.diagnostics={runnable:re,programLog:q,vertexShader:{log:V,prefix:h},fragmentShader:{log:J,prefix:u}})}r.deleteShader(v),r.deleteShader(E),L=new Us(r,b),A=l_(r,b)}let L;this.getUniforms=function(){return L===void 0&&w(this),L};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(b,e_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=t_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=v,this.fragmentShader=E,this}let b_=0;class S_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new M_(e),t.set(e,i)),i}}class M_{constructor(e){this.id=b_++,this.code=e,this.usedTimes=0}}function E_(n,e,t,i,r,s,a){const o=new Xu,c=new S_,l=new Set,d=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(A){return l.add(A),A===0?"uv":`uv${A}`}function h(A,T,O,q,V){const J=q.fog,re=V.geometry,ne=A.isMeshStandardMaterial?q.environment:null,oe=(A.isMeshStandardMaterial?t:e).get(A.envMap||ne),Y=oe&&oe.mapping===qs?oe.image.height:null,ue=y[A.type];A.precision!==null&&(m=r.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const K=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,C=K!==void 0?K.length:0;let F=0;re.morphAttributes.position!==void 0&&(F=1),re.morphAttributes.normal!==void 0&&(F=2),re.morphAttributes.color!==void 0&&(F=3);let I,_,x,D;if(ue){const tt=on[ue];I=tt.vertexShader,_=tt.fragmentShader}else I=A.vertexShader,_=A.fragmentShader,c.update(A),x=c.getVertexShaderID(A),D=c.getFragmentShaderID(A);const k=n.getRenderTarget(),B=n.state.buffers.depth.getReversed(),Z=V.isInstancedMesh===!0,de=V.isBatchedMesh===!0,z=!!A.map,$=!!A.matcap,te=!!oe,N=!!A.aoMap,he=!!A.lightMap,_e=!!A.bumpMap,Pe=!!A.normalMap,ge=!!A.displacementMap,Ne=!!A.emissiveMap,me=!!A.metalnessMap,U=!!A.roughnessMap,R=A.anisotropy>0,W=A.clearcoat>0,se=A.dispersion>0,le=A.iridescence>0,ae=A.sheen>0,Ce=A.transmission>0,ve=R&&!!A.anisotropyMap,Ee=W&&!!A.clearcoatMap,je=W&&!!A.clearcoatNormalMap,pe=W&&!!A.clearcoatRoughnessMap,Te=le&&!!A.iridescenceMap,Le=le&&!!A.iridescenceThicknessMap,Ue=ae&&!!A.sheenColorMap,Ae=ae&&!!A.sheenRoughnessMap,qe=!!A.specularMap,$e=!!A.specularColorMap,st=!!A.specularIntensityMap,H=Ce&&!!A.transmissionMap,xe=Ce&&!!A.thicknessMap,ie=!!A.gradientMap,ce=!!A.alphaMap,Me=A.alphaTest>0,Se=!!A.alphaHash,ke=!!A.extensions;let lt=$n;A.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(lt=n.toneMapping);const Mt={shaderID:ue,shaderType:A.type,shaderName:A.name,vertexShader:I,fragmentShader:_,defines:A.defines,customVertexShaderID:x,customFragmentShaderID:D,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:de,batchingColor:de&&V._colorsTexture!==null,instancing:Z,instancingColor:Z&&V.instanceColor!==null,instancingMorph:Z&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Wi,alphaToCoverage:!!A.alphaToCoverage,map:z,matcap:$,envMap:te,envMapMode:te&&oe.mapping,envMapCubeUVHeight:Y,aoMap:N,lightMap:he,bumpMap:_e,normalMap:Pe,displacementMap:p&&ge,emissiveMap:Ne,normalMapObjectSpace:Pe&&A.normalMapType===gh,normalMapTangentSpace:Pe&&A.normalMapType===Hu,metalnessMap:me,roughnessMap:U,anisotropy:R,anisotropyMap:ve,clearcoat:W,clearcoatMap:Ee,clearcoatNormalMap:je,clearcoatRoughnessMap:pe,dispersion:se,iridescence:le,iridescenceMap:Te,iridescenceThicknessMap:Le,sheen:ae,sheenColorMap:Ue,sheenRoughnessMap:Ae,specularMap:qe,specularColorMap:$e,specularIntensityMap:st,transmission:Ce,transmissionMap:H,thicknessMap:xe,gradientMap:ie,opaque:A.transparent===!1&&A.blending===Oi&&A.alphaToCoverage===!1,alphaMap:ce,alphaTest:Me,alphaHash:Se,combine:A.combine,mapUv:z&&b(A.map.channel),aoMapUv:N&&b(A.aoMap.channel),lightMapUv:he&&b(A.lightMap.channel),bumpMapUv:_e&&b(A.bumpMap.channel),normalMapUv:Pe&&b(A.normalMap.channel),displacementMapUv:ge&&b(A.displacementMap.channel),emissiveMapUv:Ne&&b(A.emissiveMap.channel),metalnessMapUv:me&&b(A.metalnessMap.channel),roughnessMapUv:U&&b(A.roughnessMap.channel),anisotropyMapUv:ve&&b(A.anisotropyMap.channel),clearcoatMapUv:Ee&&b(A.clearcoatMap.channel),clearcoatNormalMapUv:je&&b(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&b(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&b(A.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&b(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&b(A.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&b(A.sheenRoughnessMap.channel),specularMapUv:qe&&b(A.specularMap.channel),specularColorMapUv:$e&&b(A.specularColorMap.channel),specularIntensityMapUv:st&&b(A.specularIntensityMap.channel),transmissionMapUv:H&&b(A.transmissionMap.channel),thicknessMapUv:xe&&b(A.thicknessMap.channel),alphaMapUv:ce&&b(A.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(Pe||R),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!re.attributes.uv&&(z||ce),fog:!!J,useFog:A.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:B,skinning:V.isSkinnedMesh===!0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:F,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:z&&A.map.isVideoTexture===!0&&Ze.getTransfer(A.map.colorSpace)===it,decodeVideoTextureEmissive:Ne&&A.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(A.emissiveMap.colorSpace)===it,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Mn,flipSided:A.side===It,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ke&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&A.extensions.multiDraw===!0||de)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Mt.vertexUv1s=l.has(1),Mt.vertexUv2s=l.has(2),Mt.vertexUv3s=l.has(3),l.clear(),Mt}function u(A){const T=[];if(A.shaderID?T.push(A.shaderID):(T.push(A.customVertexShaderID),T.push(A.customFragmentShaderID)),A.defines!==void 0)for(const O in A.defines)T.push(O),T.push(A.defines[O]);return A.isRawShaderMaterial===!1&&(g(T,A),S(T,A),T.push(n.outputColorSpace)),T.push(A.customProgramCacheKey),T.join()}function g(A,T){A.push(T.precision),A.push(T.outputColorSpace),A.push(T.envMapMode),A.push(T.envMapCubeUVHeight),A.push(T.mapUv),A.push(T.alphaMapUv),A.push(T.lightMapUv),A.push(T.aoMapUv),A.push(T.bumpMapUv),A.push(T.normalMapUv),A.push(T.displacementMapUv),A.push(T.emissiveMapUv),A.push(T.metalnessMapUv),A.push(T.roughnessMapUv),A.push(T.anisotropyMapUv),A.push(T.clearcoatMapUv),A.push(T.clearcoatNormalMapUv),A.push(T.clearcoatRoughnessMapUv),A.push(T.iridescenceMapUv),A.push(T.iridescenceThicknessMapUv),A.push(T.sheenColorMapUv),A.push(T.sheenRoughnessMapUv),A.push(T.specularMapUv),A.push(T.specularColorMapUv),A.push(T.specularIntensityMapUv),A.push(T.transmissionMapUv),A.push(T.thicknessMapUv),A.push(T.combine),A.push(T.fogExp2),A.push(T.sizeAttenuation),A.push(T.morphTargetsCount),A.push(T.morphAttributeCount),A.push(T.numDirLights),A.push(T.numPointLights),A.push(T.numSpotLights),A.push(T.numSpotLightMaps),A.push(T.numHemiLights),A.push(T.numRectAreaLights),A.push(T.numDirLightShadows),A.push(T.numPointLightShadows),A.push(T.numSpotLightShadows),A.push(T.numSpotLightShadowsWithMaps),A.push(T.numLightProbes),A.push(T.shadowMapType),A.push(T.toneMapping),A.push(T.numClippingPlanes),A.push(T.numClipIntersection),A.push(T.depthPacking)}function S(A,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),A.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reverseDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),A.push(o.mask)}function M(A){const T=y[A.type];let O;if(T){const q=on[T];O=qh.clone(q.uniforms)}else O=A.uniforms;return O}function v(A,T){let O;for(let q=0,V=d.length;q<V;q++){const J=d[q];if(J.cacheKey===T){O=J,++O.usedTimes;break}}return O===void 0&&(O=new x_(n,T,A,s),d.push(O)),O}function E(A){if(--A.usedTimes===0){const T=d.indexOf(A);d[T]=d[d.length-1],d.pop(),A.destroy()}}function w(A){c.remove(A)}function L(){c.dispose()}return{getParameters:h,getProgramCacheKey:u,getUniforms:M,acquireProgram:v,releaseProgram:E,releaseShaderCache:w,programs:d,dispose:L}}function w_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function T_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ul(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,p,m,y,b,h){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:y,renderOrder:f.renderOrder,z:b,group:h},n[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=y,u.renderOrder=f.renderOrder,u.z=b,u.group=h),e++,u}function o(f,p,m,y,b,h){const u=a(f,p,m,y,b,h);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):t.push(u)}function c(f,p,m,y,b,h){const u=a(f,p,m,y,b,h);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,p){t.length>1&&t.sort(f||T_),i.length>1&&i.sort(p||ul),r.length>1&&r.sort(p||ul)}function d(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function A_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new dl,n.set(i,[a])):r>=s.length?(a=new dl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function R_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Xe};break;case"SpotLight":t={position:new X,direction:new X,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function C_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let P_=0;function D_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function I_(n){const e=new R_,t=C_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const r=new X,s=new ct,a=new ct;function o(l){let d=0,f=0,p=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let m=0,y=0,b=0,h=0,u=0,g=0,S=0,M=0,v=0,E=0,w=0;l.sort(D_);for(let A=0,T=l.length;A<T;A++){const O=l[A],q=O.color,V=O.intensity,J=O.distance,re=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)d+=q.r*V,f+=q.g*V,p+=q.b*V;else if(O.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(O.sh.coefficients[ne],V);w++}else if(O.isDirectionalLight){const ne=e.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const oe=O.shadow,Y=t.get(O);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=re,i.directionalShadowMatrix[m]=O.shadow.matrix,g++}i.directional[m]=ne,m++}else if(O.isSpotLight){const ne=e.get(O);ne.position.setFromMatrixPosition(O.matrixWorld),ne.color.copy(q).multiplyScalar(V),ne.distance=J,ne.coneCos=Math.cos(O.angle),ne.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ne.decay=O.decay,i.spot[b]=ne;const oe=O.shadow;if(O.map&&(i.spotLightMap[v]=O.map,v++,oe.updateMatrices(O),O.castShadow&&E++),i.spotLightMatrix[b]=oe.matrix,O.castShadow){const Y=t.get(O);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=re,M++}b++}else if(O.isRectAreaLight){const ne=e.get(O);ne.color.copy(q).multiplyScalar(V),ne.halfWidth.set(O.width*.5,0,0),ne.halfHeight.set(0,O.height*.5,0),i.rectArea[h]=ne,h++}else if(O.isPointLight){const ne=e.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),ne.distance=O.distance,ne.decay=O.decay,O.castShadow){const oe=O.shadow,Y=t.get(O);Y.shadowIntensity=oe.intensity,Y.shadowBias=oe.bias,Y.shadowNormalBias=oe.normalBias,Y.shadowRadius=oe.radius,Y.shadowMapSize=oe.mapSize,Y.shadowCameraNear=oe.camera.near,Y.shadowCameraFar=oe.camera.far,i.pointShadow[y]=Y,i.pointShadowMap[y]=re,i.pointShadowMatrix[y]=O.shadow.matrix,S++}i.point[y]=ne,y++}else if(O.isHemisphereLight){const ne=e.get(O);ne.skyColor.copy(O.color).multiplyScalar(V),ne.groundColor.copy(O.groundColor).multiplyScalar(V),i.hemi[u]=ne,u++}}h>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=p;const L=i.hash;(L.directionalLength!==m||L.pointLength!==y||L.spotLength!==b||L.rectAreaLength!==h||L.hemiLength!==u||L.numDirectionalShadows!==g||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==v||L.numLightProbes!==w)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=h,i.point.length=y,i.hemi.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=g,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,L.directionalLength=m,L.pointLength=y,L.spotLength=b,L.rectAreaLength=h,L.hemiLength=u,L.numDirectionalShadows=g,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=v,L.numLightProbes=w,i.version=P_++)}function c(l,d){let f=0,p=0,m=0,y=0,b=0;const h=d.matrixWorldInverse;for(let u=0,g=l.length;u<g;u++){const S=l[u];if(S.isDirectionalLight){const M=i.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(h),f++}else if(S.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(h),m++}else if(S.isRectAreaLight){const M=i.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),a.identity(),s.copy(S.matrixWorld),s.premultiply(h),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const M=i.hemi[b];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(h),b++}}}return{setup:o,setupView:c,state:i}}function hl(n){const e=new I_(n),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function L_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new hl(n),e.set(r,[o])):s>=a.length?(o=new hl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const N_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`;function O_(n,e,t){let i=new Yo;const r=new ze,s=new ze,a=new dt,o=new sf({depthPacking:mh}),c=new af,l={},d=t.maxTextureSize,f={[Vn]:It,[It]:Vn,[Mn]:Mn},p=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:N_,fragmentShader:U_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const y=new Rn;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new rn(y,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cu;let u=this.type;this.render=function(E,w,L){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||E.length===0)return;const A=n.getRenderTarget(),T=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),q=n.state;q.setBlending(zn),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=u!==Sn&&this.type===Sn,J=u===Sn&&this.type!==Sn;for(let re=0,ne=E.length;re<ne;re++){const oe=E[re],Y=oe.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const ue=Y.getFrameExtents();if(r.multiply(ue),s.copy(Y.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ue.x),r.x=s.x*ue.x,Y.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ue.y),r.y=s.y*ue.y,Y.mapSize.y=s.y)),Y.map===null||V===!0||J===!0){const C=this.type!==Sn?{minFilter:sn,magFilter:sn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ci(r.x,r.y,C),Y.map.texture.name=oe.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const K=Y.getViewportCount();for(let C=0;C<K;C++){const F=Y.getViewport(C);a.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),q.viewport(a),Y.updateMatrices(oe,C),i=Y.getFrustum(),M(w,L,Y.camera,oe,this.type)}Y.isPointLightShadow!==!0&&this.type===Sn&&g(Y,L),Y.needsUpdate=!1}u=this.type,h.needsUpdate=!1,n.setRenderTarget(A,T,O)};function g(E,w){const L=e.update(b);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,L,p,b,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,L,m,b,null)}function S(E,w,L,A){let T=null;const O=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)T=O;else if(T=L.isPointLight===!0?c:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const q=T.uuid,V=w.uuid;let J=l[q];J===void 0&&(J={},l[q]=J);let re=J[V];re===void 0&&(re=T.clone(),J[V]=re,w.addEventListener("dispose",v)),T=re}if(T.visible=w.visible,T.wireframe=w.wireframe,A===Sn?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const q=n.properties.get(T);q.light=L}return T}function M(E,w,L,A,T){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Sn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const V=e.update(E),J=E.material;if(Array.isArray(J)){const re=V.groups;for(let ne=0,oe=re.length;ne<oe;ne++){const Y=re[ne],ue=J[Y.materialIndex];if(ue&&ue.visible){const K=S(E,ue,A,T);E.onBeforeShadow(n,E,w,L,V,K,Y),n.renderBufferDirect(L,null,V,K,E,Y),E.onAfterShadow(n,E,w,L,V,K,Y)}}}else if(J.visible){const re=S(E,J,A,T);E.onBeforeShadow(n,E,w,L,V,re,null),n.renderBufferDirect(L,null,V,re,E,null),E.onAfterShadow(n,E,w,L,V,re,null)}}const q=E.children;for(let V=0,J=q.length;V<J;V++)M(q[V],w,L,A,T)}function v(E){E.target.removeEventListener("dispose",v);for(const L in l){const A=l[L],T=E.target.uuid;T in A&&(A[T].dispose(),delete A[T])}}}const F_={[Ja]:Qa,[eo]:io,[to]:ro,[zi]:no,[Qa]:Ja,[io]:eo,[ro]:to,[no]:zi};function k_(n,e){function t(){let H=!1;const xe=new dt;let ie=null;const ce=new dt(0,0,0,0);return{setMask:function(Me){ie!==Me&&!H&&(n.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){H=Me},setClear:function(Me,Se,ke,lt,Mt){Mt===!0&&(Me*=lt,Se*=lt,ke*=lt),xe.set(Me,Se,ke,lt),ce.equals(xe)===!1&&(n.clearColor(Me,Se,ke,lt),ce.copy(xe))},reset:function(){H=!1,ie=null,ce.set(-1,0,0,0)}}}function i(){let H=!1,xe=!1,ie=null,ce=null,Me=null;return{setReversed:function(Se){if(xe!==Se){const ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const lt=Me;Me=null,this.setClear(lt)}xe=Se},getReversed:function(){return xe},setTest:function(Se){Se?k(n.DEPTH_TEST):B(n.DEPTH_TEST)},setMask:function(Se){ie!==Se&&!H&&(n.depthMask(Se),ie=Se)},setFunc:function(Se){if(xe&&(Se=F_[Se]),ce!==Se){switch(Se){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case eo:n.depthFunc(n.LESS);break;case zi:n.depthFunc(n.LEQUAL);break;case to:n.depthFunc(n.EQUAL);break;case no:n.depthFunc(n.GEQUAL);break;case io:n.depthFunc(n.GREATER);break;case ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Se}},setLocked:function(Se){H=Se},setClear:function(Se){Me!==Se&&(xe&&(Se=1-Se),n.clearDepth(Se),Me=Se)},reset:function(){H=!1,ie=null,ce=null,Me=null,xe=!1}}}function r(){let H=!1,xe=null,ie=null,ce=null,Me=null,Se=null,ke=null,lt=null,Mt=null;return{setTest:function(tt){H||(tt?k(n.STENCIL_TEST):B(n.STENCIL_TEST))},setMask:function(tt){xe!==tt&&!H&&(n.stencilMask(tt),xe=tt)},setFunc:function(tt,jt,fn){(ie!==tt||ce!==jt||Me!==fn)&&(n.stencilFunc(tt,jt,fn),ie=tt,ce=jt,Me=fn)},setOp:function(tt,jt,fn){(Se!==tt||ke!==jt||lt!==fn)&&(n.stencilOp(tt,jt,fn),Se=tt,ke=jt,lt=fn)},setLocked:function(tt){H=tt},setClear:function(tt){Mt!==tt&&(n.clearStencil(tt),Mt=tt)},reset:function(){H=!1,xe=null,ie=null,ce=null,Me=null,Se=null,ke=null,lt=null,Mt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let d={},f={},p=new WeakMap,m=[],y=null,b=!1,h=null,u=null,g=null,S=null,M=null,v=null,E=null,w=new Xe(0,0,0),L=0,A=!1,T=null,O=null,q=null,V=null,J=null;const re=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,oe=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),ne=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),ne=oe>=2);let ue=null,K={};const C=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),I=new dt().fromArray(C),_=new dt().fromArray(F);function x(H,xe,ie,ce){const Me=new Uint8Array(4),Se=n.createTexture();n.bindTexture(H,Se),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ie;ke++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(xe+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Se}const D={};D[n.TEXTURE_2D]=x(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=x(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=x(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=x(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),k(n.DEPTH_TEST),a.setFunc(zi),_e(!1),Pe(dc),k(n.CULL_FACE),N(zn);function k(H){d[H]!==!0&&(n.enable(H),d[H]=!0)}function B(H){d[H]!==!1&&(n.disable(H),d[H]=!1)}function Z(H,xe){return f[H]!==xe?(n.bindFramebuffer(H,xe),f[H]=xe,H===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xe),H===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function de(H,xe){let ie=m,ce=!1;if(H){ie=p.get(xe),ie===void 0&&(ie=[],p.set(xe,ie));const Me=H.textures;if(ie.length!==Me.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,ke=Me.length;Se<ke;Se++)ie[Se]=n.COLOR_ATTACHMENT0+Se;ie.length=Me.length,ce=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ie)}function z(H){return y!==H?(n.useProgram(H),y=H,!0):!1}const $={[ii]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};$[Hd]=n.MIN,$[Gd]=n.MAX;const te={[Wd]:n.ZERO,[jd]:n.ONE,[qd]:n.SRC_COLOR,[Ka]:n.SRC_ALPHA,[Qd]:n.SRC_ALPHA_SATURATE,[Zd]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Kd]:n.ONE_MINUS_DST_ALPHA,[eh]:n.CONSTANT_COLOR,[th]:n.ONE_MINUS_CONSTANT_COLOR,[nh]:n.CONSTANT_ALPHA,[ih]:n.ONE_MINUS_CONSTANT_ALPHA};function N(H,xe,ie,ce,Me,Se,ke,lt,Mt,tt){if(H===zn){b===!0&&(B(n.BLEND),b=!1);return}if(b===!1&&(k(n.BLEND),b=!0),H!==zd){if(H!==h||tt!==A){if((u!==ii||M!==ii)&&(n.blendEquation(n.FUNC_ADD),u=ii,M=ii),tt)switch(H){case Oi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.ONE,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}g=null,S=null,v=null,E=null,w.set(0,0,0),L=0,h=H,A=tt}return}Me=Me||xe,Se=Se||ie,ke=ke||ce,(xe!==u||Me!==M)&&(n.blendEquationSeparate($[xe],$[Me]),u=xe,M=Me),(ie!==g||ce!==S||Se!==v||ke!==E)&&(n.blendFuncSeparate(te[ie],te[ce],te[Se],te[ke]),g=ie,S=ce,v=Se,E=ke),(lt.equals(w)===!1||Mt!==L)&&(n.blendColor(lt.r,lt.g,lt.b,Mt),w.copy(lt),L=Mt),h=H,A=!1}function he(H,xe){H.side===Mn?B(n.CULL_FACE):k(n.CULL_FACE);let ie=H.side===It;xe&&(ie=!ie),_e(ie),H.blending===Oi&&H.transparent===!1?N(zn):N(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),s.setMask(H.colorWrite);const ce=H.stencilWrite;o.setTest(ce),ce&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ne(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):B(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(H){T!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),T=H)}function Pe(H){H!==kd?(k(n.CULL_FACE),H!==O&&(H===dc?n.cullFace(n.BACK):H===Bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):B(n.CULL_FACE),O=H}function ge(H){H!==q&&(ne&&n.lineWidth(H),q=H)}function Ne(H,xe,ie){H?(k(n.POLYGON_OFFSET_FILL),(V!==xe||J!==ie)&&(n.polygonOffset(xe,ie),V=xe,J=ie)):B(n.POLYGON_OFFSET_FILL)}function me(H){H?k(n.SCISSOR_TEST):B(n.SCISSOR_TEST)}function U(H){H===void 0&&(H=n.TEXTURE0+re-1),ue!==H&&(n.activeTexture(H),ue=H)}function R(H,xe,ie){ie===void 0&&(ue===null?ie=n.TEXTURE0+re-1:ie=ue);let ce=K[ie];ce===void 0&&(ce={type:void 0,texture:void 0},K[ie]=ce),(ce.type!==H||ce.texture!==xe)&&(ue!==ie&&(n.activeTexture(ie),ue=ie),n.bindTexture(H,xe||D[H]),ce.type=H,ce.texture=xe)}function W(){const H=K[ue];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ue(H){I.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),I.copy(H))}function Ae(H){_.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),_.copy(H))}function qe(H,xe){let ie=l.get(xe);ie===void 0&&(ie=new WeakMap,l.set(xe,ie));let ce=ie.get(H);ce===void 0&&(ce=n.getUniformBlockIndex(xe,H.name),ie.set(H,ce))}function $e(H,xe){const ce=l.get(xe).get(H);c.get(xe)!==ce&&(n.uniformBlockBinding(xe,ce,H.__bindingPointIndex),c.set(xe,ce))}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ue=null,K={},f={},p=new WeakMap,m=[],y=null,b=!1,h=null,u=null,g=null,S=null,M=null,v=null,E=null,w=new Xe(0,0,0),L=0,A=!1,T=null,O=null,q=null,V=null,J=null,I.set(0,0,n.canvas.width,n.canvas.height),_.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:k,disable:B,bindFramebuffer:Z,drawBuffers:de,useProgram:z,setBlending:N,setMaterial:he,setFlipSided:_e,setCullFace:Pe,setLineWidth:ge,setPolygonOffset:Ne,setScissorTest:me,activeTexture:U,bindTexture:R,unbindTexture:W,compressedTexImage2D:se,compressedTexImage3D:le,texImage2D:Te,texImage3D:Le,updateUBOMapping:qe,uniformBlockBinding:$e,texStorage2D:je,texStorage3D:pe,texSubImage2D:ae,texSubImage3D:Ce,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Ue,viewport:Ae,reset:st}}function B_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,d=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,R){return m?new OffscreenCanvas(U,R):zs("canvas")}function b(U,R,W){let se=1;const le=me(U);if((le.width>W||le.height>W)&&(se=W/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ae=Math.floor(se*le.width),Ce=Math.floor(se*le.height);f===void 0&&(f=y(ae,Ce));const ve=R?y(ae,Ce):f;return ve.width=ae,ve.height=Ce,ve.getContext("2d").drawImage(U,0,0,ae,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ae+"x"+Ce+")."),ve}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function h(U){return U.generateMipmaps}function u(U){n.generateMipmap(U)}function g(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(U,R,W,se,le=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ae=R;if(R===n.RED&&(W===n.FLOAT&&(ae=n.R32F),W===n.HALF_FLOAT&&(ae=n.R16F),W===n.UNSIGNED_BYTE&&(ae=n.R8)),R===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.R8UI),W===n.UNSIGNED_SHORT&&(ae=n.R16UI),W===n.UNSIGNED_INT&&(ae=n.R32UI),W===n.BYTE&&(ae=n.R8I),W===n.SHORT&&(ae=n.R16I),W===n.INT&&(ae=n.R32I)),R===n.RG&&(W===n.FLOAT&&(ae=n.RG32F),W===n.HALF_FLOAT&&(ae=n.RG16F),W===n.UNSIGNED_BYTE&&(ae=n.RG8)),R===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RG8UI),W===n.UNSIGNED_SHORT&&(ae=n.RG16UI),W===n.UNSIGNED_INT&&(ae=n.RG32UI),W===n.BYTE&&(ae=n.RG8I),W===n.SHORT&&(ae=n.RG16I),W===n.INT&&(ae=n.RG32I)),R===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),W===n.UNSIGNED_INT&&(ae=n.RGB32UI),W===n.BYTE&&(ae=n.RGB8I),W===n.SHORT&&(ae=n.RGB16I),W===n.INT&&(ae=n.RGB32I)),R===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),W===n.UNSIGNED_INT&&(ae=n.RGBA32UI),W===n.BYTE&&(ae=n.RGBA8I),W===n.SHORT&&(ae=n.RGBA16I),W===n.INT&&(ae=n.RGBA32I)),R===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),R===n.RGBA){const Ce=le?ks:Ze.getTransfer(se);W===n.FLOAT&&(ae=n.RGBA32F),W===n.HALF_FLOAT&&(ae=n.RGBA16F),W===n.UNSIGNED_BYTE&&(ae=Ce===it?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function M(U,R){let W;return U?R===null||R===oi||R===Hi?W=n.DEPTH24_STENCIL8:R===En?W=n.DEPTH32F_STENCIL8:R===dr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===oi||R===Hi?W=n.DEPTH_COMPONENT24:R===En?W=n.DEPTH_COMPONENT32F:R===dr&&(W=n.DEPTH_COMPONENT16),W}function v(U,R){return h(U)===!0||U.isFramebufferTexture&&U.minFilter!==sn&&U.minFilter!==ln?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function E(U){const R=U.target;R.removeEventListener("dispose",E),L(R),R.isVideoTexture&&d.delete(R)}function w(U){const R=U.target;R.removeEventListener("dispose",w),T(R)}function L(U){const R=i.get(U);if(R.__webglInit===void 0)return;const W=U.source,se=p.get(W);if(se){const le=se[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&A(U),Object.keys(se).length===0&&p.delete(W)}i.remove(U)}function A(U){const R=i.get(U);n.deleteTexture(R.__webglTexture);const W=U.source,se=p.get(W);delete se[R.__cacheKey],a.memory.textures--}function T(U){const R=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(R.__webglFramebuffer[se]))for(let le=0;le<R.__webglFramebuffer[se].length;le++)n.deleteFramebuffer(R.__webglFramebuffer[se][le]);else n.deleteFramebuffer(R.__webglFramebuffer[se]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[se])}else{if(Array.isArray(R.__webglFramebuffer))for(let se=0;se<R.__webglFramebuffer.length;se++)n.deleteFramebuffer(R.__webglFramebuffer[se]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let se=0;se<R.__webglColorRenderbuffer.length;se++)R.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[se]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const W=U.textures;for(let se=0,le=W.length;se<le;se++){const ae=i.get(W[se]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(W[se])}i.remove(U)}let O=0;function q(){O=0}function V(){const U=O;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),O+=1,U}function J(U){const R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function re(U,R){const W=i.get(U);if(U.isVideoTexture&&ge(U),U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){const se=U.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_(W,U,R);return}}t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+R)}function ne(U,R){const W=i.get(U);if(U.version>0&&W.__version!==U.version){_(W,U,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+R)}function oe(U,R){const W=i.get(U);if(U.version>0&&W.__version!==U.version){_(W,U,R);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+R)}function Y(U,R){const W=i.get(U);if(U.version>0&&W.__version!==U.version){x(W,U,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+R)}const ue={[oo]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[co]:n.MIRRORED_REPEAT},K={[sn]:n.NEAREST,[fh]:n.NEAREST_MIPMAP_NEAREST,[vr]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[ia]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},C={[_h]:n.NEVER,[Mh]:n.ALWAYS,[yh]:n.LESS,[Gu]:n.LEQUAL,[vh]:n.EQUAL,[Sh]:n.GEQUAL,[xh]:n.GREATER,[bh]:n.NOTEQUAL};function F(U,R){if(R.type===En&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ln||R.magFilter===ia||R.magFilter===vr||R.magFilter===ai||R.minFilter===ln||R.minFilter===ia||R.minFilter===vr||R.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,ue[R.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,ue[R.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,ue[R.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,K[R.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,K[R.minFilter]),R.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,C[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===sn||R.minFilter!==vr&&R.minFilter!==ai||R.type===En&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function I(U,R){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",E));const se=R.source;let le=p.get(se);le===void 0&&(le={},p.set(se,le));const ae=J(R);if(ae!==U.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),le[ae].usedTimes++;const Ce=le[U.__cacheKey];Ce!==void 0&&(le[U.__cacheKey].usedTimes--,Ce.usedTimes===0&&A(R)),U.__cacheKey=ae,U.__webglTexture=le[ae].texture}return W}function _(U,R,W){let se=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(se=n.TEXTURE_3D);const le=I(U,R),ae=R.source;t.bindTexture(se,U.__webglTexture,n.TEXTURE0+W);const Ce=i.get(ae);if(ae.version!==Ce.__version||le===!0){t.activeTexture(n.TEXTURE0+W);const ve=Ze.getPrimaries(Ze.workingColorSpace),Ee=R.colorSpace===Bn?null:Ze.getPrimaries(R.colorSpace),je=R.colorSpace===Bn||ve===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let pe=b(R.image,!1,r.maxTextureSize);pe=Ne(R,pe);const Te=s.convert(R.format,R.colorSpace),Le=s.convert(R.type);let Ue=S(R.internalFormat,Te,Le,R.colorSpace,R.isVideoTexture);F(se,R);let Ae;const qe=R.mipmaps,$e=R.isVideoTexture!==!0,st=Ce.__version===void 0||le===!0,H=ae.dataReady,xe=v(R,pe);if(R.isDepthTexture)Ue=M(R.format===Gi,R.type),st&&($e?t.texStorage2D(n.TEXTURE_2D,1,Ue,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Ue,pe.width,pe.height,0,Te,Le,null));else if(R.isDataTexture)if(qe.length>0){$e&&st&&t.texStorage2D(n.TEXTURE_2D,xe,Ue,qe[0].width,qe[0].height);for(let ie=0,ce=qe.length;ie<ce;ie++)Ae=qe[ie],$e?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,Te,Le,Ae.data):t.texImage2D(n.TEXTURE_2D,ie,Ue,Ae.width,Ae.height,0,Te,Le,Ae.data);R.generateMipmaps=!1}else $e?(st&&t.texStorage2D(n.TEXTURE_2D,xe,Ue,pe.width,pe.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Te,Le,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,pe.width,pe.height,0,Te,Le,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){$e&&st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ue,qe[0].width,qe[0].height,pe.depth);for(let ie=0,ce=qe.length;ie<ce;ie++)if(Ae=qe[ie],R.format!==nn)if(Te!==null)if($e){if(H)if(R.layerUpdates.size>0){const Me=Vc(Ae.width,Ae.height,R.format,R.type);for(const Se of R.layerUpdates){const ke=Ae.data.subarray(Se*Me/Ae.data.BYTES_PER_ELEMENT,(Se+1)*Me/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Se,Ae.width,Ae.height,1,Te,ke)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ae.width,Ae.height,pe.depth,Te,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Ue,Ae.width,Ae.height,pe.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ae.width,Ae.height,pe.depth,Te,Le,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Ue,Ae.width,Ae.height,pe.depth,0,Te,Le,Ae.data)}else{$e&&st&&t.texStorage2D(n.TEXTURE_2D,xe,Ue,qe[0].width,qe[0].height);for(let ie=0,ce=qe.length;ie<ce;ie++)Ae=qe[ie],R.format!==nn?Te!==null?$e?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Ue,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ae.width,Ae.height,Te,Le,Ae.data):t.texImage2D(n.TEXTURE_2D,ie,Ue,Ae.width,Ae.height,0,Te,Le,Ae.data)}else if(R.isDataArrayTexture)if($e){if(st&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ue,pe.width,pe.height,pe.depth),H)if(R.layerUpdates.size>0){const ie=Vc(pe.width,pe.height,R.format,R.type);for(const ce of R.layerUpdates){const Me=pe.data.subarray(ce*ie/pe.data.BYTES_PER_ELEMENT,(ce+1)*ie/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,pe.width,pe.height,1,Te,Le,Me)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Te,Le,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,pe.width,pe.height,pe.depth,0,Te,Le,pe.data);else if(R.isData3DTexture)$e?(st&&t.texStorage3D(n.TEXTURE_3D,xe,Ue,pe.width,pe.height,pe.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Te,Le,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,pe.width,pe.height,pe.depth,0,Te,Le,pe.data);else if(R.isFramebufferTexture){if(st)if($e)t.texStorage2D(n.TEXTURE_2D,xe,Ue,pe.width,pe.height);else{let ie=pe.width,ce=pe.height;for(let Me=0;Me<xe;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ue,ie,ce,0,Te,Le,null),ie>>=1,ce>>=1}}else if(qe.length>0){if($e&&st){const ie=me(qe[0]);t.texStorage2D(n.TEXTURE_2D,xe,Ue,ie.width,ie.height)}for(let ie=0,ce=qe.length;ie<ce;ie++)Ae=qe[ie],$e?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Te,Le,Ae):t.texImage2D(n.TEXTURE_2D,ie,Ue,Te,Le,Ae);R.generateMipmaps=!1}else if($e){if(st){const ie=me(pe);t.texStorage2D(n.TEXTURE_2D,xe,Ue,ie.width,ie.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Le,pe)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Te,Le,pe);h(R)&&u(se),Ce.__version=ae.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function x(U,R,W){if(R.image.length!==6)return;const se=I(U,R),le=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);const ae=i.get(le);if(le.version!==ae.__version||se===!0){t.activeTexture(n.TEXTURE0+W);const Ce=Ze.getPrimaries(Ze.workingColorSpace),ve=R.colorSpace===Bn?null:Ze.getPrimaries(R.colorSpace),Ee=R.colorSpace===Bn||Ce===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const je=R.isCompressedTexture||R.image[0].isCompressedTexture,pe=R.image[0]&&R.image[0].isDataTexture,Te=[];for(let ce=0;ce<6;ce++)!je&&!pe?Te[ce]=b(R.image[ce],!0,r.maxCubemapSize):Te[ce]=pe?R.image[ce].image:R.image[ce],Te[ce]=Ne(R,Te[ce]);const Le=Te[0],Ue=s.convert(R.format,R.colorSpace),Ae=s.convert(R.type),qe=S(R.internalFormat,Ue,Ae,R.colorSpace),$e=R.isVideoTexture!==!0,st=ae.__version===void 0||se===!0,H=le.dataReady;let xe=v(R,Le);F(n.TEXTURE_CUBE_MAP,R);let ie;if(je){$e&&st&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,qe,Le.width,Le.height);for(let ce=0;ce<6;ce++){ie=Te[ce].mipmaps;for(let Me=0;Me<ie.length;Me++){const Se=ie[Me];R.format!==nn?Ue!==null?$e?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Se.width,Se.height,Ue,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,qe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Se.width,Se.height,Ue,Ae,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,qe,Se.width,Se.height,0,Ue,Ae,Se.data)}}}else{if(ie=R.mipmaps,$e&&st){ie.length>0&&xe++;const ce=me(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,qe,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(pe){$e?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Te[ce].width,Te[ce].height,Ue,Ae,Te[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,qe,Te[ce].width,Te[ce].height,0,Ue,Ae,Te[ce].data);for(let Me=0;Me<ie.length;Me++){const ke=ie[Me].image[ce].image;$e?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,ke.width,ke.height,Ue,Ae,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,qe,ke.width,ke.height,0,Ue,Ae,ke.data)}}else{$e?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ue,Ae,Te[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,qe,Ue,Ae,Te[ce]);for(let Me=0;Me<ie.length;Me++){const Se=ie[Me];$e?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Ue,Ae,Se.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,qe,Ue,Ae,Se.image[ce])}}}h(R)&&u(n.TEXTURE_CUBE_MAP),ae.__version=le.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function D(U,R,W,se,le,ae){const Ce=s.convert(W.format,W.colorSpace),ve=s.convert(W.type),Ee=S(W.internalFormat,Ce,ve,W.colorSpace),je=i.get(R),pe=i.get(W);if(pe.__renderTarget=R,!je.__hasExternalTextures){const Te=Math.max(1,R.width>>ae),Le=Math.max(1,R.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Ee,Te,Le,R.depth,0,Ce,ve,null):t.texImage2D(le,ae,Ee,Te,Le,0,Ce,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Pe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,le,pe.__webglTexture,0,_e(R)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,le,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(U,R,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),R.depthBuffer){const se=R.depthTexture,le=se&&se.isDepthTexture?se.type:null,ae=M(R.stencilBuffer,le),Ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=_e(R);Pe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ae,R.width,R.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ae,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,U)}else{const se=R.textures;for(let le=0;le<se.length;le++){const ae=se[le],Ce=s.convert(ae.format,ae.colorSpace),ve=s.convert(ae.type),Ee=S(ae.internalFormat,Ce,ve,ae.colorSpace),je=_e(R);W&&Pe(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Ee,R.width,R.height):Pe(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,Ee,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function B(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const se=i.get(R.depthTexture);se.__renderTarget=R,(!se.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),re(R.depthTexture,0);const le=se.__webglTexture,ae=_e(R);if(R.depthTexture.format===Fi)Pe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(R.depthTexture.format===Gi)Pe(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Z(U){const R=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){const se=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),se){const le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=se}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");B(R.__webglFramebuffer,U)}else if(W){R.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[se]),R.__webglDepthbuffer[se]===void 0)R.__webglDepthbuffer[se]=n.createRenderbuffer(),k(R.__webglDepthbuffer[se],U,!1);else{const le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=R.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),k(R.__webglDepthbuffer,U,!1);else{const se=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(U,R,W){const se=i.get(U);R!==void 0&&D(se.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Z(U)}function z(U){const R=U.texture,W=i.get(U),se=i.get(R);U.addEventListener("dispose",w);const le=U.textures,ae=U.isWebGLCubeRenderTarget===!0,Ce=le.length>1;if(Ce||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=R.version,a.memory.textures++),ae){W.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)W.__webglFramebuffer[ve][Ee]=n.createFramebuffer()}else W.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let ve=0;ve<R.mipmaps.length;ve++)W.__webglFramebuffer[ve]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let ve=0,Ee=le.length;ve<Ee;ve++){const je=i.get(le[ve]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Pe(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ve=0;ve<le.length;ve++){const Ee=le[ve];W.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ve]);const je=s.convert(Ee.format,Ee.colorSpace),pe=s.convert(Ee.type),Te=S(Ee.internalFormat,je,pe,Ee.colorSpace,U.isXRRenderTarget===!0),Le=_e(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Te,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,W.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),k(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),F(n.TEXTURE_CUBE_MAP,R);for(let ve=0;ve<6;ve++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)D(W.__webglFramebuffer[ve][Ee],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else D(W.__webglFramebuffer[ve],U,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);h(R)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ve=0,Ee=le.length;ve<Ee;ve++){const je=le[ve],pe=i.get(je);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),F(n.TEXTURE_2D,je),D(W.__webglFramebuffer,U,je,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),h(je)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ve=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,se.__webglTexture),F(ve,R),R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)D(W.__webglFramebuffer[Ee],U,R,n.COLOR_ATTACHMENT0,ve,Ee);else D(W.__webglFramebuffer,U,R,n.COLOR_ATTACHMENT0,ve,0);h(R)&&u(ve),t.unbindTexture()}U.depthBuffer&&Z(U)}function $(U){const R=U.textures;for(let W=0,se=R.length;W<se;W++){const le=R[W];if(h(le)){const ae=g(U),Ce=i.get(le).__webglTexture;t.bindTexture(ae,Ce),u(ae),t.unbindTexture()}}}const te=[],N=[];function he(U){if(U.samples>0){if(Pe(U)===!1){const R=U.textures,W=U.width,se=U.height;let le=n.COLOR_BUFFER_BIT;const ae=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(U),ve=R.length>1;if(ve)for(let Ee=0;Ee<R.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ee=0;Ee<R.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const je=i.get(R[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,le,n.NEAREST),c===!0&&(te.length=0,N.length=0,te.push(n.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(te.push(ae),N.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<R.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ee]);const je=i.get(R[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const R=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function _e(U){return Math.min(r.maxSamples,U.samples)}function Pe(U){const R=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ge(U){const R=a.render.frame;d.get(U)!==R&&(d.set(U,R),U.update())}function Ne(U,R){const W=U.colorSpace,se=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==Wi&&W!==Bn&&(Ze.getTransfer(W)===it?(se!==nn||le!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function me(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=re,this.setTexture2DArray=ne,this.setTexture3D=oe,this.setTextureCube=Y,this.rebindTextures=de,this.setupRenderTarget=z,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=D,this.useMultisampledRTT=Pe}function z_(n,e){function t(i,r=Bn){let s;const a=Ze.getTransfer(r);if(i===An)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Go)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lu)return n.BYTE;if(i===Nu)return n.SHORT;if(i===dr)return n.UNSIGNED_SHORT;if(i===Vo)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===En)return n.FLOAT;if(i===fr)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===Fu)return n.RGB;if(i===nn)return n.RGBA;if(i===ku)return n.LUMINANCE;if(i===Bu)return n.LUMINANCE_ALPHA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===zu)return n.RED;if(i===Wo)return n.RED_INTEGER;if(i===$u)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===qo)return n.RGBA_INTEGER;if(i===Ps||i===Ds||i===Is||i===Ls)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ps)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ps)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Is)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===uo||i===ho||i===fo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===po||i===mo||i===go)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===po||i===mo)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===go)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_o||i===yo||i===vo||i===xo||i===bo||i===So||i===Mo||i===Eo||i===wo||i===To||i===Ao||i===Ro||i===Co||i===Po)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_o)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===So)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ao)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ro)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Co)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Po)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ns||i===Do||i===Io)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ns)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Do)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Io)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vu||i===Lo||i===No||i===Uo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ns)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Lo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const $_={type:"move"};class Na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ar,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ar,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ar,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const h=t.getJointPose(b,i),u=this._getHandJoint(l,b);h!==null&&(u.matrix.fromArray(h.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=h.radius),u.visible=h!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=d.position.distanceTo(f.position),m=.02,y=.005;l.inputState.pinching&&p>m+y?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-y&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($_)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ar;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`;class G_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Lt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Hn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W_ extends di{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,p=null,m=null,y=null;const b=new G_,h=t.getContextAttributes();let u=null,g=null;const S=[],M=[],v=new ze;let E=null;const w=new Qt;w.viewport=new dt;const L=new Qt;L.viewport=new dt;const A=[w,L],T=new df;let O=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(_){let x=S[_];return x===void 0&&(x=new Na,S[_]=x),x.getTargetRaySpace()},this.getControllerGrip=function(_){let x=S[_];return x===void 0&&(x=new Na,S[_]=x),x.getGripSpace()},this.getHand=function(_){let x=S[_];return x===void 0&&(x=new Na,S[_]=x),x.getHandSpace()};function V(_){const x=M.indexOf(_.inputSource);if(x===-1)return;const D=S[x];D!==void 0&&(D.update(_.inputSource,_.frame,l||a),D.dispatchEvent({type:_.type,data:_.inputSource}))}function J(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",re);for(let _=0;_<S.length;_++){const x=M[_];x!==null&&(M[_]=null,S[_].disconnect(x))}O=null,q=null,b.reset(),e.setRenderTarget(u),m=null,p=null,f=null,r=null,g=null,I.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(_){s=_,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(_){o=_,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(_){l=_},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(_){if(r=_,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",J),r.addEventListener("inputsourceschange",re),h.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let D=null,k=null,B=null;h.depth&&(B=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=h.stencil?Gi:Fi,k=h.stencil?Hi:oi);const Z={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:s};f=new XRWebGLBinding(r,t),p=f.createProjectionLayer(Z),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new ci(p.textureWidth,p.textureHeight,{format:nn,type:An,depthTexture:new rd(p.textureWidth,p.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const D={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,D),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new ci(m.framebufferWidth,m.framebufferHeight,{format:nn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function re(_){for(let x=0;x<_.removed.length;x++){const D=_.removed[x],k=M.indexOf(D);k>=0&&(M[k]=null,S[k].disconnect(D))}for(let x=0;x<_.added.length;x++){const D=_.added[x];let k=M.indexOf(D);if(k===-1){for(let Z=0;Z<S.length;Z++)if(Z>=M.length){M.push(D),k=Z;break}else if(M[Z]===null){M[Z]=D,k=Z;break}if(k===-1)break}const B=S[k];B&&B.connect(D)}}const ne=new X,oe=new X;function Y(_,x,D){ne.setFromMatrixPosition(x.matrixWorld),oe.setFromMatrixPosition(D.matrixWorld);const k=ne.distanceTo(oe),B=x.projectionMatrix.elements,Z=D.projectionMatrix.elements,de=B[14]/(B[10]-1),z=B[14]/(B[10]+1),$=(B[9]+1)/B[5],te=(B[9]-1)/B[5],N=(B[8]-1)/B[0],he=(Z[8]+1)/Z[0],_e=de*N,Pe=de*he,ge=k/(-N+he),Ne=ge*-N;if(x.matrixWorld.decompose(_.position,_.quaternion,_.scale),_.translateX(Ne),_.translateZ(ge),_.matrixWorld.compose(_.position,_.quaternion,_.scale),_.matrixWorldInverse.copy(_.matrixWorld).invert(),B[10]===-1)_.projectionMatrix.copy(x.projectionMatrix),_.projectionMatrixInverse.copy(x.projectionMatrixInverse);else{const me=de+ge,U=z+ge,R=_e-Ne,W=Pe+(k-Ne),se=$*z/U*me,le=te*z/U*me;_.projectionMatrix.makePerspective(R,W,se,le,me,U),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}function ue(_,x){x===null?_.matrixWorld.copy(_.matrix):_.matrixWorld.multiplyMatrices(x.matrixWorld,_.matrix),_.matrixWorldInverse.copy(_.matrixWorld).invert()}this.updateCamera=function(_){if(r===null)return;let x=_.near,D=_.far;b.texture!==null&&(b.depthNear>0&&(x=b.depthNear),b.depthFar>0&&(D=b.depthFar)),T.near=L.near=w.near=x,T.far=L.far=w.far=D,(O!==T.near||q!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),O=T.near,q=T.far),w.layers.mask=_.layers.mask|2,L.layers.mask=_.layers.mask|4,T.layers.mask=w.layers.mask|L.layers.mask;const k=_.parent,B=T.cameras;ue(T,k);for(let Z=0;Z<B.length;Z++)ue(B[Z],k);B.length===2?Y(T,w,L):T.projectionMatrix.copy(w.projectionMatrix),K(_,T,k)};function K(_,x,D){D===null?_.matrix.copy(x.matrixWorld):(_.matrix.copy(D.matrixWorld),_.matrix.invert(),_.matrix.multiply(x.matrixWorld)),_.matrix.decompose(_.position,_.quaternion,_.scale),_.updateMatrixWorld(!0),_.projectionMatrix.copy(x.projectionMatrix),_.projectionMatrixInverse.copy(x.projectionMatrixInverse),_.isPerspectiveCamera&&(_.fov=Oo*2*Math.atan(1/_.projectionMatrix.elements[5]),_.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(_){c=_,p!==null&&(p.fixedFoveation=_),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=_)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(T)};let C=null;function F(_,x){if(d=x.getViewerPose(l||a),y=x,d!==null){const D=d.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let k=!1;D.length!==T.cameras.length&&(T.cameras.length=0,k=!0);for(let Z=0;Z<D.length;Z++){const de=D[Z];let z=null;if(m!==null)z=m.getViewport(de);else{const te=f.getViewSubImage(p,de);z=te.viewport,Z===0&&(e.setRenderTargetTextures(g,te.colorTexture,p.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(g))}let $=A[Z];$===void 0&&($=new Qt,$.layers.enable(Z),$.viewport=new dt,A[Z]=$),$.matrix.fromArray(de.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(de.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(z.x,z.y,z.width,z.height),Z===0&&(T.matrix.copy($.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),k===!0&&T.cameras.push($)}const B=r.enabledFeatures;if(B&&B.includes("depth-sensing")){const Z=f.getDepthInformation(D[0]);Z&&Z.isValid&&Z.texture&&b.init(e,Z,r.renderState)}}for(let D=0;D<S.length;D++){const k=M[D],B=S[D];k!==null&&B!==void 0&&B.update(k,x,l||a)}C&&C(_,x),x.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:x}),y=null}const I=new od;I.setAnimationLoop(F),this.setAnimationLoop=function(_){C=_},this.dispose=function(){}}}const Jn=new hn,j_=new ct;function q_(n,e){function t(h,u){h.matrixAutoUpdate===!0&&h.updateMatrix(),u.value.copy(h.matrix)}function i(h,u){u.color.getRGB(h.fogColor.value,Qu(n)),u.isFog?(h.fogNear.value=u.near,h.fogFar.value=u.far):u.isFogExp2&&(h.fogDensity.value=u.density)}function r(h,u,g,S,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(h,u):u.isMeshToonMaterial?(s(h,u),f(h,u)):u.isMeshPhongMaterial?(s(h,u),d(h,u)):u.isMeshStandardMaterial?(s(h,u),p(h,u),u.isMeshPhysicalMaterial&&m(h,u,M)):u.isMeshMatcapMaterial?(s(h,u),y(h,u)):u.isMeshDepthMaterial?s(h,u):u.isMeshDistanceMaterial?(s(h,u),b(h,u)):u.isMeshNormalMaterial?s(h,u):u.isLineBasicMaterial?(a(h,u),u.isLineDashedMaterial&&o(h,u)):u.isPointsMaterial?c(h,u,g,S):u.isSpriteMaterial?l(h,u):u.isShadowMaterial?(h.color.value.copy(u.color),h.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(h,u){h.opacity.value=u.opacity,u.color&&h.diffuse.value.copy(u.color),u.emissive&&h.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.bumpMap&&(h.bumpMap.value=u.bumpMap,t(u.bumpMap,h.bumpMapTransform),h.bumpScale.value=u.bumpScale,u.side===It&&(h.bumpScale.value*=-1)),u.normalMap&&(h.normalMap.value=u.normalMap,t(u.normalMap,h.normalMapTransform),h.normalScale.value.copy(u.normalScale),u.side===It&&h.normalScale.value.negate()),u.displacementMap&&(h.displacementMap.value=u.displacementMap,t(u.displacementMap,h.displacementMapTransform),h.displacementScale.value=u.displacementScale,h.displacementBias.value=u.displacementBias),u.emissiveMap&&(h.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,h.emissiveMapTransform)),u.specularMap&&(h.specularMap.value=u.specularMap,t(u.specularMap,h.specularMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest);const g=e.get(u),S=g.envMap,M=g.envMapRotation;S&&(h.envMap.value=S,Jn.copy(M),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(Jn)),h.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=u.reflectivity,h.ior.value=u.ior,h.refractionRatio.value=u.refractionRatio),u.lightMap&&(h.lightMap.value=u.lightMap,h.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,h.lightMapTransform)),u.aoMap&&(h.aoMap.value=u.aoMap,h.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,h.aoMapTransform))}function a(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform))}function o(h,u){h.dashSize.value=u.dashSize,h.totalSize.value=u.dashSize+u.gapSize,h.scale.value=u.scale}function c(h,u,g,S){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.size.value=u.size*g,h.scale.value=S*.5,u.map&&(h.map.value=u.map,t(u.map,h.uvTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function l(h,u){h.diffuse.value.copy(u.color),h.opacity.value=u.opacity,h.rotation.value=u.rotation,u.map&&(h.map.value=u.map,t(u.map,h.mapTransform)),u.alphaMap&&(h.alphaMap.value=u.alphaMap,t(u.alphaMap,h.alphaMapTransform)),u.alphaTest>0&&(h.alphaTest.value=u.alphaTest)}function d(h,u){h.specular.value.copy(u.specular),h.shininess.value=Math.max(u.shininess,1e-4)}function f(h,u){u.gradientMap&&(h.gradientMap.value=u.gradientMap)}function p(h,u){h.metalness.value=u.metalness,u.metalnessMap&&(h.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,h.metalnessMapTransform)),h.roughness.value=u.roughness,u.roughnessMap&&(h.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,h.roughnessMapTransform)),u.envMap&&(h.envMapIntensity.value=u.envMapIntensity)}function m(h,u,g){h.ior.value=u.ior,u.sheen>0&&(h.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),h.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(h.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,h.sheenColorMapTransform)),u.sheenRoughnessMap&&(h.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,h.sheenRoughnessMapTransform))),u.clearcoat>0&&(h.clearcoat.value=u.clearcoat,h.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(h.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,h.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(h.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===It&&h.clearcoatNormalScale.value.negate())),u.dispersion>0&&(h.dispersion.value=u.dispersion),u.iridescence>0&&(h.iridescence.value=u.iridescence,h.iridescenceIOR.value=u.iridescenceIOR,h.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(h.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,h.iridescenceMapTransform)),u.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),u.transmission>0&&(h.transmission.value=u.transmission,h.transmissionSamplerMap.value=g.texture,h.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(h.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,h.transmissionMapTransform)),h.thickness.value=u.thickness,u.thicknessMap&&(h.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=u.attenuationDistance,h.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(h.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(h.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=u.specularIntensity,h.specularColor.value.copy(u.specularColor),u.specularColorMap&&(h.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,h.specularColorMapTransform)),u.specularIntensityMap&&(h.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,h.specularIntensityMapTransform))}function y(h,u){u.matcap&&(h.matcap.value=u.matcap)}function b(h,u){const g=e.get(u).light;h.referencePosition.value.setFromMatrixPosition(g.matrixWorld),h.nearDistance.value=g.shadow.camera.near,h.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(g,S){const M=S.program;i.uniformBlockBinding(g,M)}function l(g,S){let M=r[g.id];M===void 0&&(y(g),M=d(g),r[g.id]=M,g.addEventListener("dispose",h));const v=S.program;i.updateUBOMapping(g,v);const E=e.render.frame;s[g.id]!==E&&(p(g),s[g.id]=E)}function d(g){const S=f();g.__bindingPointIndex=S;const M=n.createBuffer(),v=g.__size,E=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function f(){for(let g=0;g<o;g++)if(a.indexOf(g)===-1)return a.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(g){const S=r[g.id],M=g.uniforms,v=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,w=M.length;E<w;E++){const L=Array.isArray(M[E])?M[E]:[M[E]];for(let A=0,T=L.length;A<T;A++){const O=L[A];if(m(O,E,A,v)===!0){const q=O.__offset,V=Array.isArray(O.value)?O.value:[O.value];let J=0;for(let re=0;re<V.length;re++){const ne=V[re],oe=b(ne);typeof ne=="number"||typeof ne=="boolean"?(O.__data[0]=ne,n.bufferSubData(n.UNIFORM_BUFFER,q+J,O.__data)):ne.isMatrix3?(O.__data[0]=ne.elements[0],O.__data[1]=ne.elements[1],O.__data[2]=ne.elements[2],O.__data[3]=0,O.__data[4]=ne.elements[3],O.__data[5]=ne.elements[4],O.__data[6]=ne.elements[5],O.__data[7]=0,O.__data[8]=ne.elements[6],O.__data[9]=ne.elements[7],O.__data[10]=ne.elements[8],O.__data[11]=0):(ne.toArray(O.__data,J),J+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(g,S,M,v){const E=g.value,w=S+"_"+M;if(v[w]===void 0)return typeof E=="number"||typeof E=="boolean"?v[w]=E:v[w]=E.clone(),!0;{const L=v[w];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return v[w]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function y(g){const S=g.uniforms;let M=0;const v=16;for(let w=0,L=S.length;w<L;w++){const A=Array.isArray(S[w])?S[w]:[S[w]];for(let T=0,O=A.length;T<O;T++){const q=A[T],V=Array.isArray(q.value)?q.value:[q.value];for(let J=0,re=V.length;J<re;J++){const ne=V[J],oe=b(ne),Y=M%v,ue=Y%oe.boundary,K=Y+ue;M+=ue,K!==0&&v-K<oe.storage&&(M+=v-K),q.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=oe.storage}}}const E=M%v;return E>0&&(M+=v-E),g.__size=M,g.__cache={},this}function b(g){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=48,S.storage=48):g.isMatrix4?(S.boundary=64,S.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),S}function h(g){const S=g.target;S.removeEventListener("dispose",h);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function u(){for(const g in r)n.deleteBuffer(r[g]);a=[],r={},s={}}return{bind:c,update:l,dispose:u}}class Y_{constructor(e={}){const{canvas:t=Th(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=new Uint32Array(4),b=new Int32Array(4);let h=null,u=null;const g=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=$n,this.toneMappingExposure=1;const M=this;let v=!1,E=0,w=0,L=null,A=-1,T=null;const O=new dt,q=new dt;let V=null;const J=new Xe(0);let re=0,ne=t.width,oe=t.height,Y=1,ue=null,K=null;const C=new dt(0,0,ne,oe),F=new dt(0,0,ne,oe);let I=!1;const _=new Yo;let x=!1,D=!1;this.transmissionResolutionScale=1;const k=new ct,B=new ct,Z=new X,de=new dt,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function te(){return L===null?Y:1}let N=i;function he(P,G){return t.getContext(P,G)}try{const P={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",Se,!1),N===null){const G="webgl2";if(N=he(G,P),N===null)throw he(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let _e,Pe,ge,Ne,me,U,R,W,se,le,ae,Ce,ve,Ee,je,pe,Te,Le,Ue,Ae,qe,$e,st,H;function xe(){_e=new rg(N),_e.init(),$e=new z_(N,_e),Pe=new Jm(N,_e,e,$e),ge=new k_(N,_e),Pe.reverseDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),Ne=new og(N),me=new w_,U=new B_(N,_e,ge,me,Pe,$e,Ne),R=new eg(M),W=new ig(M),se=new pf(N),st=new Km(N,se),le=new sg(N,se,Ne,st),ae=new lg(N,le,se,Ne),Ue=new cg(N,Pe,U),pe=new Qm(me),Ce=new E_(M,R,W,_e,Pe,st,pe),ve=new q_(M,me),Ee=new A_,je=new L_(_e),Le=new Ym(M,R,W,ge,ae,m,c),Te=new O_(M,ae,Pe),H=new X_(N,Ne,Pe,ge),Ae=new Zm(N,_e,Ne),qe=new ag(N,_e,Ne),Ne.programs=Ce.programs,M.capabilities=Pe,M.extensions=_e,M.properties=me,M.renderLists=Ee,M.shadowMap=Te,M.state=ge,M.info=Ne}xe();const ie=new W_(M,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=_e.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=_e.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(P){P!==void 0&&(Y=P,this.setSize(ne,oe,!1))},this.getSize=function(P){return P.set(ne,oe)},this.setSize=function(P,G,Q=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=P,oe=G,t.width=Math.floor(P*Y),t.height=Math.floor(G*Y),Q===!0&&(t.style.width=P+"px",t.style.height=G+"px"),this.setViewport(0,0,P,G)},this.getDrawingBufferSize=function(P){return P.set(ne*Y,oe*Y).floor()},this.setDrawingBufferSize=function(P,G,Q){ne=P,oe=G,Y=Q,t.width=Math.floor(P*Q),t.height=Math.floor(G*Q),this.setViewport(0,0,P,G)},this.getCurrentViewport=function(P){return P.copy(O)},this.getViewport=function(P){return P.copy(C)},this.setViewport=function(P,G,Q,ee){P.isVector4?C.set(P.x,P.y,P.z,P.w):C.set(P,G,Q,ee),ge.viewport(O.copy(C).multiplyScalar(Y).round())},this.getScissor=function(P){return P.copy(F)},this.setScissor=function(P,G,Q,ee){P.isVector4?F.set(P.x,P.y,P.z,P.w):F.set(P,G,Q,ee),ge.scissor(q.copy(F).multiplyScalar(Y).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(P){ge.setScissorTest(I=P)},this.setOpaqueSort=function(P){ue=P},this.setTransparentSort=function(P){K=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(P=!0,G=!0,Q=!0){let ee=0;if(P){let j=!1;if(L!==null){const fe=L.texture.format;j=fe===qo||fe===jo||fe===Wo}if(j){const fe=L.texture.type,be=fe===An||fe===oi||fe===dr||fe===Hi||fe===Ho||fe===Go,we=Le.getClearColor(),Re=Le.getClearAlpha(),Oe=we.r,Fe=we.g,De=we.b;be?(y[0]=Oe,y[1]=Fe,y[2]=De,y[3]=Re,N.clearBufferuiv(N.COLOR,0,y)):(b[0]=Oe,b[1]=Fe,b[2]=De,b[3]=Re,N.clearBufferiv(N.COLOR,0,b))}else ee|=N.COLOR_BUFFER_BIT}G&&(ee|=N.DEPTH_BUFFER_BIT),Q&&(ee|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Le.dispose(),Ee.dispose(),je.dispose(),me.dispose(),R.dispose(),W.dispose(),ae.dispose(),st.dispose(),H.dispose(),Ce.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",rc),ie.removeEventListener("sessionend",sc),Wn.stop()};function ce(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;const P=Ne.autoReset,G=Te.enabled,Q=Te.autoUpdate,ee=Te.needsUpdate,j=Te.type;xe(),Ne.autoReset=P,Te.enabled=G,Te.autoUpdate=Q,Te.needsUpdate=ee,Te.type=j}function Se(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ke(P){const G=P.target;G.removeEventListener("dispose",ke),lt(G)}function lt(P){Mt(P),me.remove(P)}function Mt(P){const G=me.get(P).programs;G!==void 0&&(G.forEach(function(Q){Ce.releaseProgram(Q)}),P.isShaderMaterial&&Ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,G,Q,ee,j,fe){G===null&&(G=z);const be=j.isMesh&&j.matrixWorld.determinant()<0,we=Id(P,G,Q,ee,j);ge.setMaterial(ee,be);let Re=Q.index,Oe=1;if(ee.wireframe===!0){if(Re=le.getWireframeAttribute(Q),Re===void 0)return;Oe=2}const Fe=Q.drawRange,De=Q.attributes.position;let Ye=Fe.start*Oe,Qe=(Fe.start+Fe.count)*Oe;fe!==null&&(Ye=Math.max(Ye,fe.start*Oe),Qe=Math.min(Qe,(fe.start+fe.count)*Oe)),Re!==null?(Ye=Math.max(Ye,0),Qe=Math.min(Qe,Re.count)):De!=null&&(Ye=Math.max(Ye,0),Qe=Math.min(Qe,De.count));const ht=Qe-Ye;if(ht<0||ht===1/0)return;st.setup(j,ee,we,Q,Re);let ut,Ke=Ae;if(Re!==null&&(ut=se.get(Re),Ke=qe,Ke.setIndex(ut)),j.isMesh)ee.wireframe===!0?(ge.setLineWidth(ee.wireframeLinewidth*te()),Ke.setMode(N.LINES)):Ke.setMode(N.TRIANGLES);else if(j.isLine){let Ie=ee.linewidth;Ie===void 0&&(Ie=1),ge.setLineWidth(Ie*te()),j.isLineSegments?Ke.setMode(N.LINES):j.isLineLoop?Ke.setMode(N.LINE_LOOP):Ke.setMode(N.LINE_STRIP)}else j.isPoints?Ke.setMode(N.POINTS):j.isSprite&&Ke.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ke.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))Ke.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ie=j._multiDrawStarts,bt=j._multiDrawCounts,et=j._multiDrawCount,qt=Re?se.get(Re).bytesPerElement:1,pi=me.get(ee).currentProgram.getUniforms();for(let Nt=0;Nt<et;Nt++)pi.setValue(N,"_gl_DrawID",Nt),Ke.render(Ie[Nt]/qt,bt[Nt])}else if(j.isInstancedMesh)Ke.renderInstances(Ye,ht,j.count);else if(Q.isInstancedBufferGeometry){const Ie=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,bt=Math.min(Q.instanceCount,Ie);Ke.renderInstances(Ye,ht,bt)}else Ke.render(Ye,ht)};function tt(P,G,Q){P.transparent===!0&&P.side===Mn&&P.forceSinglePass===!1?(P.side=It,P.needsUpdate=!0,yr(P,G,Q),P.side=Vn,P.needsUpdate=!0,yr(P,G,Q),P.side=Mn):yr(P,G,Q)}this.compile=function(P,G,Q=null){Q===null&&(Q=P),u=je.get(Q),u.init(G),S.push(u),Q.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),P!==Q&&P.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();const ee=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const fe=j.material;if(fe)if(Array.isArray(fe))for(let be=0;be<fe.length;be++){const we=fe[be];tt(we,Q,j),ee.add(we)}else tt(fe,Q,j),ee.add(fe)}),S.pop(),u=null,ee},this.compileAsync=function(P,G,Q=null){const ee=this.compile(P,G,Q);return new Promise(j=>{function fe(){if(ee.forEach(function(be){me.get(be).currentProgram.isReady()&&ee.delete(be)}),ee.size===0){j(P);return}setTimeout(fe,10)}_e.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let jt=null;function fn(P){jt&&jt(P)}function rc(){Wn.stop()}function sc(){Wn.start()}const Wn=new od;Wn.setAnimationLoop(fn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(P){jt=P,ie.setAnimationLoop(P),P===null?Wn.stop():Wn.start()},ie.addEventListener("sessionstart",rc),ie.addEventListener("sessionend",sc),this.render=function(P,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),P.isScene===!0&&P.onBeforeRender(M,P,G,L),u=je.get(P,S.length),u.init(G),S.push(u),B.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),_.setFromProjectionMatrix(B),D=this.localClippingEnabled,x=pe.init(this.clippingPlanes,D),h=Ee.get(P,g.length),h.init(),g.push(h),ie.enabled===!0&&ie.isPresenting===!0){const fe=M.xr.getDepthSensingMesh();fe!==null&&ta(fe,G,-1/0,M.sortObjects)}ta(P,G,0,M.sortObjects),h.finish(),M.sortObjects===!0&&h.sort(ue,K),$=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,$&&Le.addToRenderList(h,P),this.info.render.frame++,x===!0&&pe.beginShadows();const Q=u.state.shadowsArray;Te.render(Q,P,G),x===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=h.opaque,j=h.transmissive;if(u.setupLights(),G.isArrayCamera){const fe=G.cameras;if(j.length>0)for(let be=0,we=fe.length;be<we;be++){const Re=fe[be];oc(ee,j,P,Re)}$&&Le.render(P);for(let be=0,we=fe.length;be<we;be++){const Re=fe[be];ac(h,P,Re,Re.viewport)}}else j.length>0&&oc(ee,j,P,G),$&&Le.render(P),ac(h,P,G);L!==null&&w===0&&(U.updateMultisampleRenderTarget(L),U.updateRenderTargetMipmap(L)),P.isScene===!0&&P.onAfterRender(M,P,G),st.resetDefaultState(),A=-1,T=null,S.pop(),S.length>0?(u=S[S.length-1],x===!0&&pe.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,g.pop(),g.length>0?h=g[g.length-1]:h=null};function ta(P,G,Q,ee){if(P.visible===!1)return;if(P.layers.test(G.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(G);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||_.intersectsSprite(P)){ee&&de.setFromMatrixPosition(P.matrixWorld).applyMatrix4(B);const be=ae.update(P),we=P.material;we.visible&&h.push(P,be,we,Q,de.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||_.intersectsObject(P))){const be=ae.update(P),we=P.material;if(ee&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),de.copy(P.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),de.copy(be.boundingSphere.center)),de.applyMatrix4(P.matrixWorld).applyMatrix4(B)),Array.isArray(we)){const Re=be.groups;for(let Oe=0,Fe=Re.length;Oe<Fe;Oe++){const De=Re[Oe],Ye=we[De.materialIndex];Ye&&Ye.visible&&h.push(P,be,Ye,Q,de.z,De)}}else we.visible&&h.push(P,be,we,Q,de.z,null)}}const fe=P.children;for(let be=0,we=fe.length;be<we;be++)ta(fe[be],G,Q,ee)}function ac(P,G,Q,ee){const j=P.opaque,fe=P.transmissive,be=P.transparent;u.setupLightsView(Q),x===!0&&pe.setGlobalState(M.clippingPlanes,Q),ee&&ge.viewport(O.copy(ee)),j.length>0&&_r(j,G,Q),fe.length>0&&_r(fe,G,Q),be.length>0&&_r(be,G,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function oc(P,G,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ee.id]===void 0&&(u.state.transmissionRenderTarget[ee.id]=new ci(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?fr:An,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const fe=u.state.transmissionRenderTarget[ee.id],be=ee.viewport||O;fe.setSize(be.z*M.transmissionResolutionScale,be.w*M.transmissionResolutionScale);const we=M.getRenderTarget();M.setRenderTarget(fe),M.getClearColor(J),re=M.getClearAlpha(),re<1&&M.setClearColor(16777215,.5),M.clear(),$&&Le.render(Q);const Re=M.toneMapping;M.toneMapping=$n;const Oe=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),u.setupLightsView(ee),x===!0&&pe.setGlobalState(M.clippingPlanes,ee),_r(P,Q,ee),U.updateMultisampleRenderTarget(fe),U.updateRenderTargetMipmap(fe),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let De=0,Ye=G.length;De<Ye;De++){const Qe=G[De],ht=Qe.object,ut=Qe.geometry,Ke=Qe.material,Ie=Qe.group;if(Ke.side===Mn&&ht.layers.test(ee.layers)){const bt=Ke.side;Ke.side=It,Ke.needsUpdate=!0,cc(ht,Q,ee,ut,Ke,Ie),Ke.side=bt,Ke.needsUpdate=!0,Fe=!0}}Fe===!0&&(U.updateMultisampleRenderTarget(fe),U.updateRenderTargetMipmap(fe))}M.setRenderTarget(we),M.setClearColor(J,re),Oe!==void 0&&(ee.viewport=Oe),M.toneMapping=Re}function _r(P,G,Q){const ee=G.isScene===!0?G.overrideMaterial:null;for(let j=0,fe=P.length;j<fe;j++){const be=P[j],we=be.object,Re=be.geometry,Oe=ee===null?be.material:ee,Fe=be.group;we.layers.test(Q.layers)&&cc(we,G,Q,Re,Oe,Fe)}}function cc(P,G,Q,ee,j,fe){P.onBeforeRender(M,G,Q,ee,j,fe),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(M,G,Q,ee,P,fe),j.transparent===!0&&j.side===Mn&&j.forceSinglePass===!1?(j.side=It,j.needsUpdate=!0,M.renderBufferDirect(Q,G,ee,j,P,fe),j.side=Vn,j.needsUpdate=!0,M.renderBufferDirect(Q,G,ee,j,P,fe),j.side=Mn):M.renderBufferDirect(Q,G,ee,j,P,fe),P.onAfterRender(M,G,Q,ee,j,fe)}function yr(P,G,Q){G.isScene!==!0&&(G=z);const ee=me.get(P),j=u.state.lights,fe=u.state.shadowsArray,be=j.state.version,we=Ce.getParameters(P,j.state,fe,G,Q),Re=Ce.getProgramCacheKey(we);let Oe=ee.programs;ee.environment=P.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(P.isMeshStandardMaterial?W:R).get(P.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&P.envMap===null?G.environmentRotation:P.envMapRotation,Oe===void 0&&(P.addEventListener("dispose",ke),Oe=new Map,ee.programs=Oe);let Fe=Oe.get(Re);if(Fe!==void 0){if(ee.currentProgram===Fe&&ee.lightsStateVersion===be)return uc(P,we),Fe}else we.uniforms=Ce.getUniforms(P),P.onBeforeCompile(we,M),Fe=Ce.acquireProgram(we,Re),Oe.set(Re,Fe),ee.uniforms=we.uniforms;const De=ee.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(De.clippingPlanes=pe.uniform),uc(P,we),ee.needsLights=Nd(P),ee.lightsStateVersion=be,ee.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.lightProbe.value=j.state.probe,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.directionalShadowMap.value=j.state.directionalShadowMap,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotShadowMap.value=j.state.spotShadowMap,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMap.value=j.state.pointShadowMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.currentProgram=Fe,ee.uniformsList=null,Fe}function lc(P){if(P.uniformsList===null){const G=P.currentProgram.getUniforms();P.uniformsList=Us.seqWithValue(G.seq,P.uniforms)}return P.uniformsList}function uc(P,G){const Q=me.get(P);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Id(P,G,Q,ee,j){G.isScene!==!0&&(G=z),U.resetTextureUnits();const fe=G.fog,be=ee.isMeshStandardMaterial?G.environment:null,we=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Wi,Re=(ee.isMeshStandardMaterial?W:R).get(ee.envMap||be),Oe=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Fe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),De=!!Q.morphAttributes.position,Ye=!!Q.morphAttributes.normal,Qe=!!Q.morphAttributes.color;let ht=$n;ee.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ht=M.toneMapping);const ut=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ke=ut!==void 0?ut.length:0,Ie=me.get(ee),bt=u.state.lights;if(x===!0&&(D===!0||P!==T)){const Tt=P===T&&ee.id===A;pe.setState(ee,P,Tt)}let et=!1;ee.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==bt.state.version||Ie.outputColorSpace!==we||j.isBatchedMesh&&Ie.batching===!1||!j.isBatchedMesh&&Ie.batching===!0||j.isBatchedMesh&&Ie.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ie.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ie.instancing===!1||!j.isInstancedMesh&&Ie.instancing===!0||j.isSkinnedMesh&&Ie.skinning===!1||!j.isSkinnedMesh&&Ie.skinning===!0||j.isInstancedMesh&&Ie.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ie.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ie.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ie.instancingMorph===!1&&j.morphTexture!==null||Ie.envMap!==Re||ee.fog===!0&&Ie.fog!==fe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==pe.numPlanes||Ie.numIntersection!==pe.numIntersection)||Ie.vertexAlphas!==Oe||Ie.vertexTangents!==Fe||Ie.morphTargets!==De||Ie.morphNormals!==Ye||Ie.morphColors!==Qe||Ie.toneMapping!==ht||Ie.morphTargetsCount!==Ke)&&(et=!0):(et=!0,Ie.__version=ee.version);let qt=Ie.currentProgram;et===!0&&(qt=yr(ee,G,j));let pi=!1,Nt=!1,Ki=!1;const ot=qt.getUniforms(),zt=Ie.uniforms;if(ge.useProgram(qt.program)&&(pi=!0,Nt=!0,Ki=!0),ee.id!==A&&(A=ee.id,Nt=!0),pi||T!==P){ge.buffers.depth.getReversed()?(k.copy(P.projectionMatrix),Rh(k),Ch(k),ot.setValue(N,"projectionMatrix",k)):ot.setValue(N,"projectionMatrix",P.projectionMatrix),ot.setValue(N,"viewMatrix",P.matrixWorldInverse);const Ct=ot.map.cameraPosition;Ct!==void 0&&Ct.setValue(N,Z.setFromMatrixPosition(P.matrixWorld)),Pe.logarithmicDepthBuffer&&ot.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ot.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Nt=!0,Ki=!0)}if(j.isSkinnedMesh){ot.setOptional(N,j,"bindMatrix"),ot.setOptional(N,j,"bindMatrixInverse");const Tt=j.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ot.setValue(N,"boneTexture",Tt.boneTexture,U))}j.isBatchedMesh&&(ot.setOptional(N,j,"batchingTexture"),ot.setValue(N,"batchingTexture",j._matricesTexture,U),ot.setOptional(N,j,"batchingIdTexture"),ot.setValue(N,"batchingIdTexture",j._indirectTexture,U),ot.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&ot.setValue(N,"batchingColorTexture",j._colorsTexture,U));const $t=Q.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&Ue.update(j,Q,qt),(Nt||Ie.receiveShadow!==j.receiveShadow)&&(Ie.receiveShadow=j.receiveShadow,ot.setValue(N,"receiveShadow",j.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(zt.envMap.value=Re,zt.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(zt.envMapIntensity.value=G.environmentIntensity),Nt&&(ot.setValue(N,"toneMappingExposure",M.toneMappingExposure),Ie.needsLights&&Ld(zt,Ki),fe&&ee.fog===!0&&ve.refreshFogUniforms(zt,fe),ve.refreshMaterialUniforms(zt,ee,Y,oe,u.state.transmissionRenderTarget[P.id]),Us.upload(N,lc(Ie),zt,U)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Us.upload(N,lc(Ie),zt,U),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ot.setValue(N,"center",j.center),ot.setValue(N,"modelViewMatrix",j.modelViewMatrix),ot.setValue(N,"normalMatrix",j.normalMatrix),ot.setValue(N,"modelMatrix",j.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const Tt=ee.uniformsGroups;for(let Ct=0,na=Tt.length;Ct<na;Ct++){const jn=Tt[Ct];H.update(jn,qt),H.bind(jn,qt)}}return qt}function Ld(P,G){P.ambientLightColor.needsUpdate=G,P.lightProbe.needsUpdate=G,P.directionalLights.needsUpdate=G,P.directionalLightShadows.needsUpdate=G,P.pointLights.needsUpdate=G,P.pointLightShadows.needsUpdate=G,P.spotLights.needsUpdate=G,P.spotLightShadows.needsUpdate=G,P.rectAreaLights.needsUpdate=G,P.hemisphereLights.needsUpdate=G}function Nd(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(P,G,Q){me.get(P.texture).__webglTexture=G,me.get(P.depthTexture).__webglTexture=Q;const ee=me.get(P);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||_e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,G){const Q=me.get(P);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0};const Ud=N.createFramebuffer();this.setRenderTarget=function(P,G=0,Q=0){L=P,E=G,w=Q;let ee=!0,j=null,fe=!1,be=!1;if(P){const Re=me.get(P);if(Re.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(N.FRAMEBUFFER,null),ee=!1;else if(Re.__webglFramebuffer===void 0)U.setupRenderTarget(P);else if(Re.__hasExternalTextures)U.rebindTextures(P,me.get(P.texture).__webglTexture,me.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const De=P.depthTexture;if(Re.__boundDepthTexture!==De){if(De!==null&&me.has(De)&&(P.width!==De.image.width||P.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(be=!0);const Fe=me.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Fe[G])?j=Fe[G][Q]:j=Fe[G],fe=!0):P.samples>0&&U.useMultisampledRTT(P)===!1?j=me.get(P).__webglMultisampledFramebuffer:Array.isArray(Fe)?j=Fe[Q]:j=Fe,O.copy(P.viewport),q.copy(P.scissor),V=P.scissorTest}else O.copy(C).multiplyScalar(Y).floor(),q.copy(F).multiplyScalar(Y).floor(),V=I;if(Q!==0&&(j=Ud),ge.bindFramebuffer(N.FRAMEBUFFER,j)&&ee&&ge.drawBuffers(P,j),ge.viewport(O),ge.scissor(q),ge.setScissorTest(V),fe){const Re=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,Q)}else if(be){const Re=me.get(P.texture),Oe=G;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.__webglTexture,Q,Oe)}else if(P!==null&&Q!==0){const Re=me.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Re.__webglTexture,Q)}A=-1},this.readRenderTargetPixels=function(P,G,Q,ee,j,fe,be){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){ge.bindFramebuffer(N.FRAMEBUFFER,we);try{const Re=P.texture,Oe=Re.format,Fe=Re.type;if(!Pe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=P.width-ee&&Q>=0&&Q<=P.height-j&&N.readPixels(G,Q,ee,j,$e.convert(Oe),$e.convert(Fe),fe)}finally{const Re=L!==null?me.get(L).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(P,G,Q,ee,j,fe,be){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=me.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),we){const Re=P.texture,Oe=Re.format,Fe=Re.type;if(!Pe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=P.width-ee&&Q>=0&&Q<=P.height-j){ge.bindFramebuffer(N.FRAMEBUFFER,we);const De=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.bufferData(N.PIXEL_PACK_BUFFER,fe.byteLength,N.STREAM_READ),N.readPixels(G,Q,ee,j,$e.convert(Oe),$e.convert(Fe),0);const Ye=L!==null?me.get(L).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Ye);const Qe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ah(N,Qe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,De),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,fe),N.deleteBuffer(De),N.deleteSync(Qe),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,G=null,Q=0){P.isTexture!==!0&&(Di("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,P=arguments[1]);const ee=Math.pow(2,-Q),j=Math.floor(P.image.width*ee),fe=Math.floor(P.image.height*ee),be=G!==null?G.x:0,we=G!==null?G.y:0;U.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,Q,0,0,be,we,j,fe),ge.unbindTexture()};const Od=N.createFramebuffer(),Fd=N.createFramebuffer();this.copyTextureToTexture=function(P,G,Q=null,ee=null,j=0,fe=null){P.isTexture!==!0&&(Di("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,P=arguments[1],G=arguments[2],fe=arguments[3]||0,Q=null),fe===null&&(j!==0?(Di("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=j,j=0):fe=0);let be,we,Re,Oe,Fe,De,Ye,Qe,ht;const ut=P.isCompressedTexture?P.mipmaps[fe]:P.image;if(Q!==null)be=Q.max.x-Q.min.x,we=Q.max.y-Q.min.y,Re=Q.isBox3?Q.max.z-Q.min.z:1,Oe=Q.min.x,Fe=Q.min.y,De=Q.isBox3?Q.min.z:0;else{const $t=Math.pow(2,-j);be=Math.floor(ut.width*$t),we=Math.floor(ut.height*$t),P.isDataArrayTexture?Re=ut.depth:P.isData3DTexture?Re=Math.floor(ut.depth*$t):Re=1,Oe=0,Fe=0,De=0}ee!==null?(Ye=ee.x,Qe=ee.y,ht=ee.z):(Ye=0,Qe=0,ht=0);const Ke=$e.convert(G.format),Ie=$e.convert(G.type);let bt;G.isData3DTexture?(U.setTexture3D(G,0),bt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),bt=N.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),bt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const et=N.getParameter(N.UNPACK_ROW_LENGTH),qt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),pi=N.getParameter(N.UNPACK_SKIP_PIXELS),Nt=N.getParameter(N.UNPACK_SKIP_ROWS),Ki=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,De);const ot=P.isDataArrayTexture||P.isData3DTexture,zt=G.isDataArrayTexture||G.isData3DTexture;if(P.isDepthTexture){const $t=me.get(P),Tt=me.get(G),Ct=me.get($t.__renderTarget),na=me.get(Tt.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,na.__webglFramebuffer);for(let jn=0;jn<Re;jn++)ot&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(P).__webglTexture,j,De+jn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,me.get(G).__webglTexture,fe,ht+jn)),N.blitFramebuffer(Oe,Fe,be,we,Ye,Qe,be,we,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||me.has(P)){const $t=me.get(P),Tt=me.get(G);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Od),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Fd);for(let Ct=0;Ct<Re;Ct++)ot?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.__webglTexture,j,De+Ct):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$t.__webglTexture,j),zt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Tt.__webglTexture,fe,ht+Ct):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tt.__webglTexture,fe),j!==0?N.blitFramebuffer(Oe,Fe,be,we,Ye,Qe,be,we,N.COLOR_BUFFER_BIT,N.NEAREST):zt?N.copyTexSubImage3D(bt,fe,Ye,Qe,ht+Ct,Oe,Fe,be,we):N.copyTexSubImage2D(bt,fe,Ye,Qe,Oe,Fe,be,we);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else zt?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(bt,fe,Ye,Qe,ht,be,we,Re,Ke,Ie,ut.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,fe,Ye,Qe,ht,be,we,Re,Ke,ut.data):N.texSubImage3D(bt,fe,Ye,Qe,ht,be,we,Re,Ke,Ie,ut):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,fe,Ye,Qe,be,we,Ke,Ie,ut.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,fe,Ye,Qe,ut.width,ut.height,Ke,ut.data):N.texSubImage2D(N.TEXTURE_2D,fe,Ye,Qe,be,we,Ke,Ie,ut);N.pixelStorei(N.UNPACK_ROW_LENGTH,et),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,pi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ki),fe===0&&G.generateMipmaps&&N.generateMipmap(bt),ge.unbindTexture()},this.copyTextureToTexture3D=function(P,G,Q=null,ee=null,j=0){return P.isTexture!==!0&&(Di("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,P=arguments[2],G=arguments[3],j=arguments[4]||0),Di('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,G,Q,ee,j)},this.initRenderTarget=function(P){me.get(P).__webglFramebuffer===void 0&&U.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?U.setTextureCube(P,0):P.isData3DTexture?U.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?U.setTexture2DArray(P,0):U.setTexture2D(P,0),ge.unbindTexture()},this.resetState=function(){E=0,w=0,L=null,ge.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const fl={type:"change"},Jo={type:"start"},hd={type:"end"},Wr=new Xo,pl=new kn,K_=Math.cos(70*wh.DEG2RAD),pt=new X,Dt=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ua=1e-6;class Z_ extends hf{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new li,this._lastTargetPosition=new X,this._quat=new li().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $c,this._sphericalDelta=new $c,this._scale=1,this._panOffset=new X,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new X,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q_.bind(this),this._onPointerDown=J_.bind(this),this._onPointerUp=ey.bind(this),this._onContextMenu=oy.bind(this),this._onMouseWheel=iy.bind(this),this._onKeyDown=ry.bind(this),this._onTouchStart=sy.bind(this),this._onTouchMove=ay.bind(this),this._onMouseDown=ty.bind(this),this._onMouseMove=ny.bind(this),this._interceptControlDown=cy.bind(this),this._interceptControlUp=ly.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fl),this.update(),this.state=rt.NONE}update(e=null){const t=this.object.position;pt.copy(t).sub(this.target),pt.applyQuaternion(this._quat),this._spherical.setFromVector3(pt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Dt:i>Math.PI&&(i-=Dt),r<-Math.PI?r+=Dt:r>Math.PI&&(r-=Dt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(pt.setFromSpherical(this._spherical),pt.applyQuaternion(this._quatInverse),t.copy(this.target).add(pt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=pt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=pt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wr.origin.copy(this.object.position),Wr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wr.direction))<K_?this.object.lookAt(this.target):(pl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wr.intersectPlane(pl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ua||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ua||this._lastTargetPosition.distanceToSquared(this.target)>Ua?(this.dispatchEvent(fl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Dt/60*this.autoRotateSpeed*e:Dt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pt.setFromMatrixColumn(t,0),pt.multiplyScalar(-e),this._panOffset.add(pt)}_panUp(e,t){this.screenSpacePanning===!0?pt.setFromMatrixColumn(t,1):(pt.setFromMatrixColumn(t,0),pt.crossVectors(this.object.up,pt)),pt.multiplyScalar(e),this._panOffset.add(pt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;pt.copy(r).sub(this.target);let s=pt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Dt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Dt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Dt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Dt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function J_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Q_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ey(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(hd),this.state=rt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ty(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=rt.DOLLY;break;case Ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}break;case Ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Jo)}function ny(n){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function iy(n){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(n.preventDefault(),this.dispatchEvent(Jo),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(hd))}function ry(n){this.enabled!==!1&&this._handleKeyDown(n)}function sy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=rt.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=rt.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(Jo)}function ay(n){switch(this._trackPointer(n),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=rt.NONE}}function oy(n){this.enabled!==!1&&n.preventDefault()}function cy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ly(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bt=Uint8Array,Ni=Uint16Array,uy=Int32Array,fd=new Bt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pd=new Bt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dy=new Bt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),md=function(n,e){for(var t=new Ni(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new uy(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},gd=md(fd,2),_d=gd.b,hy=gd.r;_d[28]=258,hy[258]=28;var fy=md(pd,0),py=fy.b,ko=new Ni(32768);for(var at=0;at<32768;++at){var On=(at&43690)>>1|(at&21845)<<1;On=(On&52428)>>2|(On&13107)<<2,On=(On&61680)>>4|(On&3855)<<4,ko[at]=((On&65280)>>8|(On&255)<<8)>>1}var ur=(function(n,e,t){for(var i=n.length,r=0,s=new Ni(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Ni(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Ni(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],d=e-n[r],f=a[n[r]-1]++<<d,p=f|(1<<d)-1;f<=p;++f)o[ko[f]>>c]=l}else for(o=new Ni(i),r=0;r<i;++r)n[r]&&(o[r]=ko[a[n[r]-1]++]>>15-n[r]);return o}),gr=new Bt(288);for(var at=0;at<144;++at)gr[at]=8;for(var at=144;at<256;++at)gr[at]=9;for(var at=256;at<280;++at)gr[at]=7;for(var at=280;at<288;++at)gr[at]=8;var yd=new Bt(32);for(var at=0;at<32;++at)yd[at]=5;var my=ur(gr,9,1),gy=ur(yd,5,1),Oa=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Zt=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Fa=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},_y=function(n){return(n+7)/8|0},Qo=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Bt(n.subarray(e,t))},yy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Ht=function(n,e,t){var i=new Error(e||yy[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Ht),!t)throw i;return i},vy=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Bt(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Bt(r*3));var l=function(z){var $=t.length;if(z>$){var te=new Bt(Math.max($*2,z));te.set(t),t=te}},d=e.f||0,f=e.p||0,p=e.b||0,m=e.l,y=e.d,b=e.m,h=e.n,u=r*8;do{if(!m){d=Zt(n,f,1);var g=Zt(n,f+1,3);if(f+=3,g)if(g==1)m=my,y=gy,b=9,h=5;else if(g==2){var E=Zt(n,f,31)+257,w=Zt(n,f+10,15)+4,L=E+Zt(n,f+5,31)+1;f+=14;for(var A=new Bt(L),T=new Bt(19),O=0;O<w;++O)T[dy[O]]=Zt(n,f+O*3,7);f+=w*3;for(var q=Oa(T),V=(1<<q)-1,J=ur(T,q,1),O=0;O<L;){var re=J[Zt(n,f,V)];f+=re&15;var S=re>>4;if(S<16)A[O++]=S;else{var ne=0,oe=0;for(S==16?(oe=3+Zt(n,f,3),f+=2,ne=A[O-1]):S==17?(oe=3+Zt(n,f,7),f+=3):S==18&&(oe=11+Zt(n,f,127),f+=7);oe--;)A[O++]=ne}}var Y=A.subarray(0,E),ue=A.subarray(E);b=Oa(Y),h=Oa(ue),m=ur(Y,b,1),y=ur(ue,h,1)}else Ht(1);else{var S=_y(f)+4,M=n[S-4]|n[S-3]<<8,v=S+M;if(v>r){c&&Ht(0);break}o&&l(p+M),t.set(n.subarray(S,v),p),e.b=p+=M,e.p=f=v*8,e.f=d;continue}if(f>u){c&&Ht(0);break}}o&&l(p+131072);for(var K=(1<<b)-1,C=(1<<h)-1,F=f;;F=f){var ne=m[Fa(n,f)&K],I=ne>>4;if(f+=ne&15,f>u){c&&Ht(0);break}if(ne||Ht(2),I<256)t[p++]=I;else if(I==256){F=f,m=null;break}else{var _=I-254;if(I>264){var O=I-257,x=fd[O];_=Zt(n,f,(1<<x)-1)+_d[O],f+=x}var D=y[Fa(n,f)&C],k=D>>4;D||Ht(3),f+=D&15;var ue=py[k];if(k>3){var x=pd[k];ue+=Fa(n,f)&(1<<x)-1,f+=x}if(f>u){c&&Ht(0);break}o&&l(p+131072);var B=p+_;if(p<ue){var Z=s-ue,de=Math.min(ue,B);for(Z+p<0&&Ht(3);p<de;++p)t[p]=i[Z+p]}for(;p<B;++p)t[p]=t[p-ue]}}e.l=m,e.p=F,e.b=p,e.f=d,m&&(d=1,e.m=b,e.d=y,e.n=h)}while(!d);return p!=t.length&&a?Qo(t,0,p):t.subarray(0,p)},xy=new Bt(0),cn=function(n,e){return n[e]|n[e+1]<<8},en=function(n,e){return(n[e]|n[e+1]<<8|n[e+2]<<16|n[e+3]<<24)>>>0},ka=function(n,e){return en(n,e)+en(n,e+4)*4294967296};function by(n,e){return vy(n,{i:2},e&&e.out,e&&e.dictionary)}var Bo=typeof TextDecoder<"u"&&new TextDecoder,Sy=0;try{Bo.decode(xy,{stream:!0}),Sy=1}catch{}var My=function(n){for(var e="",t=0;;){var i=n[t++],r=(i>127)+(i>223)+(i>239);if(t+r>n.length)return{s:e,r:Qo(n,t-1)};r?r==3?(i=((i&15)<<18|(n[t++]&63)<<12|(n[t++]&63)<<6|n[t++]&63)-65536,e+=String.fromCharCode(55296|i>>10,56320|i&1023)):r&1?e+=String.fromCharCode((i&31)<<6|n[t++]&63):e+=String.fromCharCode((i&15)<<12|(n[t++]&63)<<6|n[t++]&63):e+=String.fromCharCode(i)}};function vd(n,e){if(e){for(var t="",i=0;i<n.length;i+=16384)t+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return t}else{if(Bo)return Bo.decode(n);var r=My(n),s=r.s,t=r.r;return t.length&&Ht(8),s}}var Ey=function(n,e){return e+30+cn(n,e+26)+cn(n,e+28)},wy=function(n,e,t){var i=cn(n,e+28),r=vd(n.subarray(e+46,e+46+i),!(cn(n,e+8)&2048)),s=e+46+i,a=en(n,e+20),o=t&&a==4294967295?Ty(n,s):[a,en(n,e+24),en(n,e+42)],c=o[0],l=o[1],d=o[2];return[cn(n,e+10),c,l,r,s+cn(n,e+30)+cn(n,e+32),d]},Ty=function(n,e){for(;cn(n,e)!=1;e+=4+cn(n,e+2));return[ka(n,e+12),ka(n,e+4),ka(n,e+20)]};function Ay(n,e){for(var t={},i=n.length-22;en(n,i)!=101010256;--i)(!i||n.length-i>65558)&&Ht(13);var r=cn(n,i+8);if(!r)return{};var s=en(n,i+16),a=s==4294967295||r==65535;if(a){var o=en(n,i-12);a=en(n,o)==101075792,a&&(r=en(n,o+32),s=en(n,o+48))}for(var c=e&&e.filter,l=0;l<r;++l){var d=wy(n,s,a),f=d[0],p=d[1],m=d[2],y=d[3],b=d[4],h=d[5],u=Ey(n,h);s=b,(!c||c({name:y,size:p,originalSize:m,compression:f}))&&(f?f==8?t[y]=by(n.subarray(u,u+p),{out:new Bt(m)}):Ht(14,"unknown compression type "+f):t[y]=Qo(n,u,u+p))}return t}function Ry(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var jr={exports:{}},Ba={},vn={},Qn={},za={},$a={},Va={},ml;function Hs(){return ml||(ml=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.regexpCode=n.getEsmExportName=n.getProperty=n.safeStringify=n.stringify=n.strConcat=n.addCodeArg=n.str=n._=n.nil=n._Code=n.Name=n.IDENTIFIER=n._CodeOrName=void 0;class e{}n._CodeOrName=e,n.IDENTIFIER=/^[a-z$_][a-z$_0-9]*$/i;class t extends e{constructor(g){if(super(),!n.IDENTIFIER.test(g))throw new Error("CodeGen: name must be a valid identifier");this.str=g}toString(){return this.str}emptyStr(){return!1}get names(){return{[this.str]:1}}}n.Name=t;class i extends e{constructor(g){super(),this._items=typeof g=="string"?[g]:g}toString(){return this.str}emptyStr(){if(this._items.length>1)return!1;const g=this._items[0];return g===""||g==='""'}get str(){var g;return(g=this._str)!==null&&g!==void 0?g:this._str=this._items.reduce((S,M)=>`${S}${M}`,"")}get names(){var g;return(g=this._names)!==null&&g!==void 0?g:this._names=this._items.reduce((S,M)=>(M instanceof t&&(S[M.str]=(S[M.str]||0)+1),S),{})}}n._Code=i,n.nil=new i("");function r(u,...g){const S=[u[0]];let M=0;for(;M<g.length;)o(S,g[M]),S.push(u[++M]);return new i(S)}n._=r;const s=new i("+");function a(u,...g){const S=[m(u[0])];let M=0;for(;M<g.length;)S.push(s),o(S,g[M]),S.push(s,m(u[++M]));return c(S),new i(S)}n.str=a;function o(u,g){g instanceof i?u.push(...g._items):g instanceof t?u.push(g):u.push(f(g))}n.addCodeArg=o;function c(u){let g=1;for(;g<u.length-1;){if(u[g]===s){const S=l(u[g-1],u[g+1]);if(S!==void 0){u.splice(g-1,3,S);continue}u[g++]="+"}g++}}function l(u,g){if(g==='""')return u;if(u==='""')return g;if(typeof u=="string")return g instanceof t||u[u.length-1]!=='"'?void 0:typeof g!="string"?`${u.slice(0,-1)}${g}"`:g[0]==='"'?u.slice(0,-1)+g.slice(1):void 0;if(typeof g=="string"&&g[0]==='"'&&!(u instanceof t))return`"${u}${g.slice(1)}`}function d(u,g){return g.emptyStr()?u:u.emptyStr()?g:a`${u}${g}`}n.strConcat=d;function f(u){return typeof u=="number"||typeof u=="boolean"||u===null?u:m(Array.isArray(u)?u.join(","):u)}function p(u){return new i(m(u))}n.stringify=p;function m(u){return JSON.stringify(u).replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}n.safeStringify=m;function y(u){return typeof u=="string"&&n.IDENTIFIER.test(u)?new i(`.${u}`):r`[${u}]`}n.getProperty=y;function b(u){if(typeof u=="string"&&n.IDENTIFIER.test(u))return new i(`${u}`);throw new Error(`CodeGen: invalid export name: ${u}, use explicit $id name mapping`)}n.getEsmExportName=b;function h(u){return new i(u.toString())}n.regexpCode=h})(Va)),Va}var Ha={},gl;function _l(){return gl||(gl=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.ValueScope=n.ValueScopeName=n.Scope=n.varKinds=n.UsedValueState=void 0;const e=Hs();class t extends Error{constructor(l){super(`CodeGen: "code" for ${l} not defined`),this.value=l.value}}var i;(function(c){c[c.Started=0]="Started",c[c.Completed=1]="Completed"})(i||(n.UsedValueState=i={})),n.varKinds={const:new e.Name("const"),let:new e.Name("let"),var:new e.Name("var")};class r{constructor({prefixes:l,parent:d}={}){this._names={},this._prefixes=l,this._parent=d}toName(l){return l instanceof e.Name?l:this.name(l)}name(l){return new e.Name(this._newName(l))}_newName(l){const d=this._names[l]||this._nameGroup(l);return`${l}${d.index++}`}_nameGroup(l){var d,f;if(!((f=(d=this._parent)===null||d===void 0?void 0:d._prefixes)===null||f===void 0)&&f.has(l)||this._prefixes&&!this._prefixes.has(l))throw new Error(`CodeGen: prefix "${l}" is not allowed in this scope`);return this._names[l]={prefix:l,index:0}}}n.Scope=r;class s extends e.Name{constructor(l,d){super(d),this.prefix=l}setValue(l,{property:d,itemIndex:f}){this.value=l,this.scopePath=(0,e._)`.${new e.Name(d)}[${f}]`}}n.ValueScopeName=s;const a=(0,e._)`\n`;class o extends r{constructor(l){super(l),this._values={},this._scope=l.scope,this.opts={...l,_n:l.lines?a:e.nil}}get(){return this._scope}name(l){return new s(l,this._newName(l))}value(l,d){var f;if(d.ref===void 0)throw new Error("CodeGen: ref must be passed in value");const p=this.toName(l),{prefix:m}=p,y=(f=d.key)!==null&&f!==void 0?f:d.ref;let b=this._values[m];if(b){const g=b.get(y);if(g)return g}else b=this._values[m]=new Map;b.set(y,p);const h=this._scope[m]||(this._scope[m]=[]),u=h.length;return h[u]=d.ref,p.setValue(d,{property:m,itemIndex:u}),p}getValue(l,d){const f=this._values[l];if(f)return f.get(d)}scopeRefs(l,d=this._values){return this._reduceValues(d,f=>{if(f.scopePath===void 0)throw new Error(`CodeGen: name "${f}" has no value`);return(0,e._)`${l}${f.scopePath}`})}scopeCode(l=this._values,d,f){return this._reduceValues(l,p=>{if(p.value===void 0)throw new Error(`CodeGen: name "${p}" has no value`);return p.value.code},d,f)}_reduceValues(l,d,f={},p){let m=e.nil;for(const y in l){const b=l[y];if(!b)continue;const h=f[y]=f[y]||new Map;b.forEach(u=>{if(h.has(u))return;h.set(u,i.Started);let g=d(u);if(g){const S=this.opts.es5?n.varKinds.var:n.varKinds.const;m=(0,e._)`${m}${S} ${u} = ${g};${this.opts._n}`}else if(g=p==null?void 0:p(u))m=(0,e._)`${m}${g}${this.opts._n}`;else throw new t(u);h.set(u,i.Completed)})}return m}}n.ValueScope=o})(Ha)),Ha}var yl;function We(){return yl||(yl=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.or=n.and=n.not=n.CodeGen=n.operators=n.varKinds=n.ValueScopeName=n.ValueScope=n.Scope=n.Name=n.regexpCode=n.stringify=n.getProperty=n.nil=n.strConcat=n.str=n._=void 0;const e=Hs(),t=_l();var i=Hs();Object.defineProperty(n,"_",{enumerable:!0,get:function(){return i._}}),Object.defineProperty(n,"str",{enumerable:!0,get:function(){return i.str}}),Object.defineProperty(n,"strConcat",{enumerable:!0,get:function(){return i.strConcat}}),Object.defineProperty(n,"nil",{enumerable:!0,get:function(){return i.nil}}),Object.defineProperty(n,"getProperty",{enumerable:!0,get:function(){return i.getProperty}}),Object.defineProperty(n,"stringify",{enumerable:!0,get:function(){return i.stringify}}),Object.defineProperty(n,"regexpCode",{enumerable:!0,get:function(){return i.regexpCode}}),Object.defineProperty(n,"Name",{enumerable:!0,get:function(){return i.Name}});var r=_l();Object.defineProperty(n,"Scope",{enumerable:!0,get:function(){return r.Scope}}),Object.defineProperty(n,"ValueScope",{enumerable:!0,get:function(){return r.ValueScope}}),Object.defineProperty(n,"ValueScopeName",{enumerable:!0,get:function(){return r.ValueScopeName}}),Object.defineProperty(n,"varKinds",{enumerable:!0,get:function(){return r.varKinds}}),n.operators={GT:new e._Code(">"),GTE:new e._Code(">="),LT:new e._Code("<"),LTE:new e._Code("<="),EQ:new e._Code("==="),NEQ:new e._Code("!=="),NOT:new e._Code("!"),OR:new e._Code("||"),AND:new e._Code("&&"),ADD:new e._Code("+")};class s{optimizeNodes(){return this}optimizeNames(_,x){return this}}class a extends s{constructor(_,x,D){super(),this.varKind=_,this.name=x,this.rhs=D}render({es5:_,_n:x}){const D=_?t.varKinds.var:this.varKind,k=this.rhs===void 0?"":` = ${this.rhs}`;return`${D} ${this.name}${k};`+x}optimizeNames(_,x){if(_[this.name.str])return this.rhs&&(this.rhs=J(this.rhs,_,x)),this}get names(){return this.rhs instanceof e._CodeOrName?this.rhs.names:{}}}class o extends s{constructor(_,x,D){super(),this.lhs=_,this.rhs=x,this.sideEffects=D}render({_n:_}){return`${this.lhs} = ${this.rhs};`+_}optimizeNames(_,x){if(!(this.lhs instanceof e.Name&&!_[this.lhs.str]&&!this.sideEffects))return this.rhs=J(this.rhs,_,x),this}get names(){const _=this.lhs instanceof e.Name?{}:{...this.lhs.names};return V(_,this.rhs)}}class c extends o{constructor(_,x,D,k){super(_,D,k),this.op=x}render({_n:_}){return`${this.lhs} ${this.op}= ${this.rhs};`+_}}class l extends s{constructor(_){super(),this.label=_,this.names={}}render({_n:_}){return`${this.label}:`+_}}class d extends s{constructor(_){super(),this.label=_,this.names={}}render({_n:_}){return`break${this.label?` ${this.label}`:""};`+_}}class f extends s{constructor(_){super(),this.error=_}render({_n:_}){return`throw ${this.error};`+_}get names(){return this.error.names}}class p extends s{constructor(_){super(),this.code=_}render({_n:_}){return`${this.code};`+_}optimizeNodes(){return`${this.code}`?this:void 0}optimizeNames(_,x){return this.code=J(this.code,_,x),this}get names(){return this.code instanceof e._CodeOrName?this.code.names:{}}}class m extends s{constructor(_=[]){super(),this.nodes=_}render(_){return this.nodes.reduce((x,D)=>x+D.render(_),"")}optimizeNodes(){const{nodes:_}=this;let x=_.length;for(;x--;){const D=_[x].optimizeNodes();Array.isArray(D)?_.splice(x,1,...D):D?_[x]=D:_.splice(x,1)}return _.length>0?this:void 0}optimizeNames(_,x){const{nodes:D}=this;let k=D.length;for(;k--;){const B=D[k];B.optimizeNames(_,x)||(re(_,B.names),D.splice(k,1))}return D.length>0?this:void 0}get names(){return this.nodes.reduce((_,x)=>q(_,x.names),{})}}class y extends m{render(_){return"{"+_._n+super.render(_)+"}"+_._n}}class b extends m{}class h extends y{}h.kind="else";class u extends y{constructor(_,x){super(x),this.condition=_}render(_){let x=`if(${this.condition})`+super.render(_);return this.else&&(x+="else "+this.else.render(_)),x}optimizeNodes(){super.optimizeNodes();const _=this.condition;if(_===!0)return this.nodes;let x=this.else;if(x){const D=x.optimizeNodes();x=this.else=Array.isArray(D)?new h(D):D}if(x)return _===!1?x instanceof u?x:x.nodes:this.nodes.length?this:new u(ne(_),x instanceof u?[x]:x.nodes);if(!(_===!1||!this.nodes.length))return this}optimizeNames(_,x){var D;if(this.else=(D=this.else)===null||D===void 0?void 0:D.optimizeNames(_,x),!!(super.optimizeNames(_,x)||this.else))return this.condition=J(this.condition,_,x),this}get names(){const _=super.names;return V(_,this.condition),this.else&&q(_,this.else.names),_}}u.kind="if";class g extends y{}g.kind="for";class S extends g{constructor(_){super(),this.iteration=_}render(_){return`for(${this.iteration})`+super.render(_)}optimizeNames(_,x){if(super.optimizeNames(_,x))return this.iteration=J(this.iteration,_,x),this}get names(){return q(super.names,this.iteration.names)}}class M extends g{constructor(_,x,D,k){super(),this.varKind=_,this.name=x,this.from=D,this.to=k}render(_){const x=_.es5?t.varKinds.var:this.varKind,{name:D,from:k,to:B}=this;return`for(${x} ${D}=${k}; ${D}<${B}; ${D}++)`+super.render(_)}get names(){const _=V(super.names,this.from);return V(_,this.to)}}class v extends g{constructor(_,x,D,k){super(),this.loop=_,this.varKind=x,this.name=D,this.iterable=k}render(_){return`for(${this.varKind} ${this.name} ${this.loop} ${this.iterable})`+super.render(_)}optimizeNames(_,x){if(super.optimizeNames(_,x))return this.iterable=J(this.iterable,_,x),this}get names(){return q(super.names,this.iterable.names)}}class E extends y{constructor(_,x,D){super(),this.name=_,this.args=x,this.async=D}render(_){return`${this.async?"async ":""}function ${this.name}(${this.args})`+super.render(_)}}E.kind="func";class w extends m{render(_){return"return "+super.render(_)}}w.kind="return";class L extends y{render(_){let x="try"+super.render(_);return this.catch&&(x+=this.catch.render(_)),this.finally&&(x+=this.finally.render(_)),x}optimizeNodes(){var _,x;return super.optimizeNodes(),(_=this.catch)===null||_===void 0||_.optimizeNodes(),(x=this.finally)===null||x===void 0||x.optimizeNodes(),this}optimizeNames(_,x){var D,k;return super.optimizeNames(_,x),(D=this.catch)===null||D===void 0||D.optimizeNames(_,x),(k=this.finally)===null||k===void 0||k.optimizeNames(_,x),this}get names(){const _=super.names;return this.catch&&q(_,this.catch.names),this.finally&&q(_,this.finally.names),_}}class A extends y{constructor(_){super(),this.error=_}render(_){return`catch(${this.error})`+super.render(_)}}A.kind="catch";class T extends y{render(_){return"finally"+super.render(_)}}T.kind="finally";class O{constructor(_,x={}){this._values={},this._blockStarts=[],this._constants={},this.opts={...x,_n:x.lines?`
`:""},this._extScope=_,this._scope=new t.Scope({parent:_}),this._nodes=[new b]}toString(){return this._root.render(this.opts)}name(_){return this._scope.name(_)}scopeName(_){return this._extScope.name(_)}scopeValue(_,x){const D=this._extScope.value(_,x);return(this._values[D.prefix]||(this._values[D.prefix]=new Set)).add(D),D}getScopeValue(_,x){return this._extScope.getValue(_,x)}scopeRefs(_){return this._extScope.scopeRefs(_,this._values)}scopeCode(){return this._extScope.scopeCode(this._values)}_def(_,x,D,k){const B=this._scope.toName(x);return D!==void 0&&k&&(this._constants[B.str]=D),this._leafNode(new a(_,B,D)),B}const(_,x,D){return this._def(t.varKinds.const,_,x,D)}let(_,x,D){return this._def(t.varKinds.let,_,x,D)}var(_,x,D){return this._def(t.varKinds.var,_,x,D)}assign(_,x,D){return this._leafNode(new o(_,x,D))}add(_,x){return this._leafNode(new c(_,n.operators.ADD,x))}code(_){return typeof _=="function"?_():_!==e.nil&&this._leafNode(new p(_)),this}object(..._){const x=["{"];for(const[D,k]of _)x.length>1&&x.push(","),x.push(D),(D!==k||this.opts.es5)&&(x.push(":"),(0,e.addCodeArg)(x,k));return x.push("}"),new e._Code(x)}if(_,x,D){if(this._blockNode(new u(_)),x&&D)this.code(x).else().code(D).endIf();else if(x)this.code(x).endIf();else if(D)throw new Error('CodeGen: "else" body without "then" body');return this}elseIf(_){return this._elseNode(new u(_))}else(){return this._elseNode(new h)}endIf(){return this._endBlockNode(u,h)}_for(_,x){return this._blockNode(_),x&&this.code(x).endFor(),this}for(_,x){return this._for(new S(_),x)}forRange(_,x,D,k,B=this.opts.es5?t.varKinds.var:t.varKinds.let){const Z=this._scope.toName(_);return this._for(new M(B,Z,x,D),()=>k(Z))}forOf(_,x,D,k=t.varKinds.const){const B=this._scope.toName(_);if(this.opts.es5){const Z=x instanceof e.Name?x:this.var("_arr",x);return this.forRange("_i",0,(0,e._)`${Z}.length`,de=>{this.var(B,(0,e._)`${Z}[${de}]`),D(B)})}return this._for(new v("of",k,B,x),()=>D(B))}forIn(_,x,D,k=this.opts.es5?t.varKinds.var:t.varKinds.const){if(this.opts.ownProperties)return this.forOf(_,(0,e._)`Object.keys(${x})`,D);const B=this._scope.toName(_);return this._for(new v("in",k,B,x),()=>D(B))}endFor(){return this._endBlockNode(g)}label(_){return this._leafNode(new l(_))}break(_){return this._leafNode(new d(_))}return(_){const x=new w;if(this._blockNode(x),this.code(_),x.nodes.length!==1)throw new Error('CodeGen: "return" should have one node');return this._endBlockNode(w)}try(_,x,D){if(!x&&!D)throw new Error('CodeGen: "try" without "catch" and "finally"');const k=new L;if(this._blockNode(k),this.code(_),x){const B=this.name("e");this._currNode=k.catch=new A(B),x(B)}return D&&(this._currNode=k.finally=new T,this.code(D)),this._endBlockNode(A,T)}throw(_){return this._leafNode(new f(_))}block(_,x){return this._blockStarts.push(this._nodes.length),_&&this.code(_).endBlock(x),this}endBlock(_){const x=this._blockStarts.pop();if(x===void 0)throw new Error("CodeGen: not in self-balancing block");const D=this._nodes.length-x;if(D<0||_!==void 0&&D!==_)throw new Error(`CodeGen: wrong number of nodes: ${D} vs ${_} expected`);return this._nodes.length=x,this}func(_,x=e.nil,D,k){return this._blockNode(new E(_,x,D)),k&&this.code(k).endFunc(),this}endFunc(){return this._endBlockNode(E)}optimize(_=1){for(;_-- >0;)this._root.optimizeNodes(),this._root.optimizeNames(this._root.names,this._constants)}_leafNode(_){return this._currNode.nodes.push(_),this}_blockNode(_){this._currNode.nodes.push(_),this._nodes.push(_)}_endBlockNode(_,x){const D=this._currNode;if(D instanceof _||x&&D instanceof x)return this._nodes.pop(),this;throw new Error(`CodeGen: not in block "${x?`${_.kind}/${x.kind}`:_.kind}"`)}_elseNode(_){const x=this._currNode;if(!(x instanceof u))throw new Error('CodeGen: "else" without "if"');return this._currNode=x.else=_,this}get _root(){return this._nodes[0]}get _currNode(){const _=this._nodes;return _[_.length-1]}set _currNode(_){const x=this._nodes;x[x.length-1]=_}}n.CodeGen=O;function q(I,_){for(const x in _)I[x]=(I[x]||0)+(_[x]||0);return I}function V(I,_){return _ instanceof e._CodeOrName?q(I,_.names):I}function J(I,_,x){if(I instanceof e.Name)return D(I);if(!k(I))return I;return new e._Code(I._items.reduce((B,Z)=>(Z instanceof e.Name&&(Z=D(Z)),Z instanceof e._Code?B.push(...Z._items):B.push(Z),B),[]));function D(B){const Z=x[B.str];return Z===void 0||_[B.str]!==1?B:(delete _[B.str],Z)}function k(B){return B instanceof e._Code&&B._items.some(Z=>Z instanceof e.Name&&_[Z.str]===1&&x[Z.str]!==void 0)}}function re(I,_){for(const x in _)I[x]=(I[x]||0)-(_[x]||0)}function ne(I){return typeof I=="boolean"||typeof I=="number"||I===null?!I:(0,e._)`!${F(I)}`}n.not=ne;const oe=C(n.operators.AND);function Y(...I){return I.reduce(oe)}n.and=Y;const ue=C(n.operators.OR);function K(...I){return I.reduce(ue)}n.or=K;function C(I){return(_,x)=>_===e.nil?x:x===e.nil?_:(0,e._)`${F(_)} ${I} ${F(x)}`}function F(I){return I instanceof e.Name?I:(0,e._)`(${I})`}})($a)),$a}var He={},vl;function Je(){if(vl)return He;vl=1,Object.defineProperty(He,"__esModule",{value:!0}),He.checkStrictMode=He.getErrorPath=He.Type=He.useFunc=He.setEvaluated=He.evaluatedPropsToName=He.mergeEvaluated=He.eachItem=He.unescapeJsonPointer=He.escapeJsonPointer=He.escapeFragment=He.unescapeFragment=He.schemaRefOrVal=He.schemaHasRulesButRef=He.schemaHasRules=He.checkUnknownRules=He.alwaysValidSchema=He.toHash=void 0;const n=We(),e=Hs();function t(v){const E={};for(const w of v)E[w]=!0;return E}He.toHash=t;function i(v,E){return typeof E=="boolean"?E:Object.keys(E).length===0?!0:(r(v,E),!s(E,v.self.RULES.all))}He.alwaysValidSchema=i;function r(v,E=v.schema){const{opts:w,self:L}=v;if(!w.strictSchema||typeof E=="boolean")return;const A=L.RULES.keywords;for(const T in E)A[T]||M(v,`unknown keyword: "${T}"`)}He.checkUnknownRules=r;function s(v,E){if(typeof v=="boolean")return!v;for(const w in v)if(E[w])return!0;return!1}He.schemaHasRules=s;function a(v,E){if(typeof v=="boolean")return!v;for(const w in v)if(w!=="$ref"&&E.all[w])return!0;return!1}He.schemaHasRulesButRef=a;function o({topSchemaRef:v,schemaPath:E},w,L,A){if(!A){if(typeof w=="number"||typeof w=="boolean")return w;if(typeof w=="string")return(0,n._)`${w}`}return(0,n._)`${v}${E}${(0,n.getProperty)(L)}`}He.schemaRefOrVal=o;function c(v){return f(decodeURIComponent(v))}He.unescapeFragment=c;function l(v){return encodeURIComponent(d(v))}He.escapeFragment=l;function d(v){return typeof v=="number"?`${v}`:v.replace(/~/g,"~0").replace(/\//g,"~1")}He.escapeJsonPointer=d;function f(v){return v.replace(/~1/g,"/").replace(/~0/g,"~")}He.unescapeJsonPointer=f;function p(v,E){if(Array.isArray(v))for(const w of v)E(w);else E(v)}He.eachItem=p;function m({mergeNames:v,mergeToName:E,mergeValues:w,resultToName:L}){return(A,T,O,q)=>{const V=O===void 0?T:O instanceof n.Name?(T instanceof n.Name?v(A,T,O):E(A,T,O),O):T instanceof n.Name?(E(A,O,T),T):w(T,O);return q===n.Name&&!(V instanceof n.Name)?L(A,V):V}}He.mergeEvaluated={props:m({mergeNames:(v,E,w)=>v.if((0,n._)`${w} !== true && ${E} !== undefined`,()=>{v.if((0,n._)`${E} === true`,()=>v.assign(w,!0),()=>v.assign(w,(0,n._)`${w} || {}`).code((0,n._)`Object.assign(${w}, ${E})`))}),mergeToName:(v,E,w)=>v.if((0,n._)`${w} !== true`,()=>{E===!0?v.assign(w,!0):(v.assign(w,(0,n._)`${w} || {}`),b(v,w,E))}),mergeValues:(v,E)=>v===!0?!0:{...v,...E},resultToName:y}),items:m({mergeNames:(v,E,w)=>v.if((0,n._)`${w} !== true && ${E} !== undefined`,()=>v.assign(w,(0,n._)`${E} === true ? true : ${w} > ${E} ? ${w} : ${E}`)),mergeToName:(v,E,w)=>v.if((0,n._)`${w} !== true`,()=>v.assign(w,E===!0?!0:(0,n._)`${w} > ${E} ? ${w} : ${E}`)),mergeValues:(v,E)=>v===!0?!0:Math.max(v,E),resultToName:(v,E)=>v.var("items",E)})};function y(v,E){if(E===!0)return v.var("props",!0);const w=v.var("props",(0,n._)`{}`);return E!==void 0&&b(v,w,E),w}He.evaluatedPropsToName=y;function b(v,E,w){Object.keys(w).forEach(L=>v.assign((0,n._)`${E}${(0,n.getProperty)(L)}`,!0))}He.setEvaluated=b;const h={};function u(v,E){return v.scopeValue("func",{ref:E,code:h[E.code]||(h[E.code]=new e._Code(E.code))})}He.useFunc=u;var g;(function(v){v[v.Num=0]="Num",v[v.Str=1]="Str"})(g||(He.Type=g={}));function S(v,E,w){if(v instanceof n.Name){const L=E===g.Num;return w?L?(0,n._)`"[" + ${v} + "]"`:(0,n._)`"['" + ${v} + "']"`:L?(0,n._)`"/" + ${v}`:(0,n._)`"/" + ${v}.replace(/~/g, "~0").replace(/\\//g, "~1")`}return w?(0,n.getProperty)(v).toString():"/"+d(v)}He.getErrorPath=S;function M(v,E,w=v.opts.strictSchema){if(w){if(E=`strict mode: ${E}`,w===!0)throw new Error(E);v.self.logger.warn(E)}}return He.checkStrictMode=M,He}var qr={},xl;function Gn(){if(xl)return qr;xl=1,Object.defineProperty(qr,"__esModule",{value:!0});const n=We(),e={data:new n.Name("data"),valCxt:new n.Name("valCxt"),instancePath:new n.Name("instancePath"),parentData:new n.Name("parentData"),parentDataProperty:new n.Name("parentDataProperty"),rootData:new n.Name("rootData"),dynamicAnchors:new n.Name("dynamicAnchors"),vErrors:new n.Name("vErrors"),errors:new n.Name("errors"),this:new n.Name("this"),self:new n.Name("self"),scope:new n.Name("scope"),json:new n.Name("json"),jsonPos:new n.Name("jsonPos"),jsonLen:new n.Name("jsonLen"),jsonPart:new n.Name("jsonPart")};return qr.default=e,qr}var bl;function Ks(){return bl||(bl=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.extendErrors=n.resetErrorsCount=n.reportExtraError=n.reportError=n.keyword$DataError=n.keywordError=void 0;const e=We(),t=Je(),i=Gn();n.keywordError={message:({keyword:h})=>(0,e.str)`must pass "${h}" keyword validation`},n.keyword$DataError={message:({keyword:h,schemaType:u})=>u?(0,e.str)`"${h}" keyword must be ${u} ($data)`:(0,e.str)`"${h}" keyword is invalid ($data)`};function r(h,u=n.keywordError,g,S){const{it:M}=h,{gen:v,compositeRule:E,allErrors:w}=M,L=f(h,u,g);S??(E||w)?c(v,L):l(M,(0,e._)`[${L}]`)}n.reportError=r;function s(h,u=n.keywordError,g){const{it:S}=h,{gen:M,compositeRule:v,allErrors:E}=S,w=f(h,u,g);c(M,w),v||E||l(S,i.default.vErrors)}n.reportExtraError=s;function a(h,u){h.assign(i.default.errors,u),h.if((0,e._)`${i.default.vErrors} !== null`,()=>h.if(u,()=>h.assign((0,e._)`${i.default.vErrors}.length`,u),()=>h.assign(i.default.vErrors,null)))}n.resetErrorsCount=a;function o({gen:h,keyword:u,schemaValue:g,data:S,errsCount:M,it:v}){if(M===void 0)throw new Error("ajv implementation error");const E=h.name("err");h.forRange("i",M,i.default.errors,w=>{h.const(E,(0,e._)`${i.default.vErrors}[${w}]`),h.if((0,e._)`${E}.instancePath === undefined`,()=>h.assign((0,e._)`${E}.instancePath`,(0,e.strConcat)(i.default.instancePath,v.errorPath))),h.assign((0,e._)`${E}.schemaPath`,(0,e.str)`${v.errSchemaPath}/${u}`),v.opts.verbose&&(h.assign((0,e._)`${E}.schema`,g),h.assign((0,e._)`${E}.data`,S))})}n.extendErrors=o;function c(h,u){const g=h.const("err",u);h.if((0,e._)`${i.default.vErrors} === null`,()=>h.assign(i.default.vErrors,(0,e._)`[${g}]`),(0,e._)`${i.default.vErrors}.push(${g})`),h.code((0,e._)`${i.default.errors}++`)}function l(h,u){const{gen:g,validateName:S,schemaEnv:M}=h;M.$async?g.throw((0,e._)`new ${h.ValidationError}(${u})`):(g.assign((0,e._)`${S}.errors`,u),g.return(!1))}const d={keyword:new e.Name("keyword"),schemaPath:new e.Name("schemaPath"),params:new e.Name("params"),propertyName:new e.Name("propertyName"),message:new e.Name("message"),schema:new e.Name("schema"),parentSchema:new e.Name("parentSchema")};function f(h,u,g){const{createErrors:S}=h.it;return S===!1?(0,e._)`{}`:p(h,u,g)}function p(h,u,g={}){const{gen:S,it:M}=h,v=[m(M,g),y(h,g)];return b(h,u,v),S.object(...v)}function m({errorPath:h},{instancePath:u}){const g=u?(0,e.str)`${h}${(0,t.getErrorPath)(u,t.Type.Str)}`:h;return[i.default.instancePath,(0,e.strConcat)(i.default.instancePath,g)]}function y({keyword:h,it:{errSchemaPath:u}},{schemaPath:g,parentSchema:S}){let M=S?u:(0,e.str)`${u}/${h}`;return g&&(M=(0,e.str)`${M}${(0,t.getErrorPath)(g,t.Type.Str)}`),[d.schemaPath,M]}function b(h,{params:u,message:g},S){const{keyword:M,data:v,schemaValue:E,it:w}=h,{opts:L,propertyName:A,topSchemaRef:T,schemaPath:O}=w;S.push([d.keyword,M],[d.params,typeof u=="function"?u(h):u||(0,e._)`{}`]),L.messages&&S.push([d.message,typeof g=="function"?g(h):g]),L.verbose&&S.push([d.schema,E],[d.parentSchema,(0,e._)`${T}${O}`],[i.default.data,v]),A&&S.push([d.propertyName,A])}})(za)),za}var Sl;function Cy(){if(Sl)return Qn;Sl=1,Object.defineProperty(Qn,"__esModule",{value:!0}),Qn.boolOrEmptySchema=Qn.topBoolOrEmptySchema=void 0;const n=Ks(),e=We(),t=Gn(),i={message:"boolean schema is false"};function r(o){const{gen:c,schema:l,validateName:d}=o;l===!1?a(o,!1):typeof l=="object"&&l.$async===!0?c.return(t.default.data):(c.assign((0,e._)`${d}.errors`,null),c.return(!0))}Qn.topBoolOrEmptySchema=r;function s(o,c){const{gen:l,schema:d}=o;d===!1?(l.var(c,!1),a(o)):l.var(c,!0)}Qn.boolOrEmptySchema=s;function a(o,c){const{gen:l,data:d}=o,f={gen:l,keyword:"false schema",data:d,schema:!1,schemaCode:!1,schemaValue:!1,params:{},it:o};(0,n.reportError)(f,i,void 0,c)}return Qn}var St={},ei={},Ml;function xd(){if(Ml)return ei;Ml=1,Object.defineProperty(ei,"__esModule",{value:!0}),ei.getRules=ei.isJSONType=void 0;const n=["string","number","integer","boolean","null","object","array"],e=new Set(n);function t(r){return typeof r=="string"&&e.has(r)}ei.isJSONType=t;function i(){const r={number:{type:"number",rules:[]},string:{type:"string",rules:[]},array:{type:"array",rules:[]},object:{type:"object",rules:[]}};return{types:{...r,integer:!0,boolean:!0,null:!0},rules:[{rules:[]},r.number,r.string,r.array,r.object],post:{rules:[]},all:{},keywords:{}}}return ei.getRules=i,ei}var xn={},El;function bd(){if(El)return xn;El=1,Object.defineProperty(xn,"__esModule",{value:!0}),xn.shouldUseRule=xn.shouldUseGroup=xn.schemaHasRulesForType=void 0;function n({schema:i,self:r},s){const a=r.RULES.types[s];return a&&a!==!0&&e(i,a)}xn.schemaHasRulesForType=n;function e(i,r){return r.rules.some(s=>t(i,s))}xn.shouldUseGroup=e;function t(i,r){var s;return i[r.keyword]!==void 0||((s=r.definition.implements)===null||s===void 0?void 0:s.some(a=>i[a]!==void 0))}return xn.shouldUseRule=t,xn}var wl;function Gs(){if(wl)return St;wl=1,Object.defineProperty(St,"__esModule",{value:!0}),St.reportTypeError=St.checkDataTypes=St.checkDataType=St.coerceAndCheckDataType=St.getJSONTypes=St.getSchemaTypes=St.DataType=void 0;const n=xd(),e=bd(),t=Ks(),i=We(),r=Je();var s;(function(g){g[g.Correct=0]="Correct",g[g.Wrong=1]="Wrong"})(s||(St.DataType=s={}));function a(g){const S=o(g.type);if(S.includes("null")){if(g.nullable===!1)throw new Error("type: null contradicts nullable: false")}else{if(!S.length&&g.nullable!==void 0)throw new Error('"nullable" cannot be used without "type"');g.nullable===!0&&S.push("null")}return S}St.getSchemaTypes=a;function o(g){const S=Array.isArray(g)?g:g?[g]:[];if(S.every(n.isJSONType))return S;throw new Error("type must be JSONType or JSONType[]: "+S.join(","))}St.getJSONTypes=o;function c(g,S){const{gen:M,data:v,opts:E}=g,w=d(S,E.coerceTypes),L=S.length>0&&!(w.length===0&&S.length===1&&(0,e.schemaHasRulesForType)(g,S[0]));if(L){const A=y(S,v,E.strictNumbers,s.Wrong);M.if(A,()=>{w.length?f(g,S,w):h(g)})}return L}St.coerceAndCheckDataType=c;const l=new Set(["string","number","integer","boolean","null"]);function d(g,S){return S?g.filter(M=>l.has(M)||S==="array"&&M==="array"):[]}function f(g,S,M){const{gen:v,data:E,opts:w}=g,L=v.let("dataType",(0,i._)`typeof ${E}`),A=v.let("coerced",(0,i._)`undefined`);w.coerceTypes==="array"&&v.if((0,i._)`${L} == 'object' && Array.isArray(${E}) && ${E}.length == 1`,()=>v.assign(E,(0,i._)`${E}[0]`).assign(L,(0,i._)`typeof ${E}`).if(y(S,E,w.strictNumbers),()=>v.assign(A,E))),v.if((0,i._)`${A} !== undefined`);for(const O of M)(l.has(O)||O==="array"&&w.coerceTypes==="array")&&T(O);v.else(),h(g),v.endIf(),v.if((0,i._)`${A} !== undefined`,()=>{v.assign(E,A),p(g,A)});function T(O){switch(O){case"string":v.elseIf((0,i._)`${L} == "number" || ${L} == "boolean"`).assign(A,(0,i._)`"" + ${E}`).elseIf((0,i._)`${E} === null`).assign(A,(0,i._)`""`);return;case"number":v.elseIf((0,i._)`${L} == "boolean" || ${E} === null
              || (${L} == "string" && ${E} && ${E} == +${E})`).assign(A,(0,i._)`+${E}`);return;case"integer":v.elseIf((0,i._)`${L} === "boolean" || ${E} === null
              || (${L} === "string" && ${E} && ${E} == +${E} && !(${E} % 1))`).assign(A,(0,i._)`+${E}`);return;case"boolean":v.elseIf((0,i._)`${E} === "false" || ${E} === 0 || ${E} === null`).assign(A,!1).elseIf((0,i._)`${E} === "true" || ${E} === 1`).assign(A,!0);return;case"null":v.elseIf((0,i._)`${E} === "" || ${E} === 0 || ${E} === false`),v.assign(A,null);return;case"array":v.elseIf((0,i._)`${L} === "string" || ${L} === "number"
              || ${L} === "boolean" || ${E} === null`).assign(A,(0,i._)`[${E}]`)}}}function p({gen:g,parentData:S,parentDataProperty:M},v){g.if((0,i._)`${S} !== undefined`,()=>g.assign((0,i._)`${S}[${M}]`,v))}function m(g,S,M,v=s.Correct){const E=v===s.Correct?i.operators.EQ:i.operators.NEQ;let w;switch(g){case"null":return(0,i._)`${S} ${E} null`;case"array":w=(0,i._)`Array.isArray(${S})`;break;case"object":w=(0,i._)`${S} && typeof ${S} == "object" && !Array.isArray(${S})`;break;case"integer":w=L((0,i._)`!(${S} % 1) && !isNaN(${S})`);break;case"number":w=L();break;default:return(0,i._)`typeof ${S} ${E} ${g}`}return v===s.Correct?w:(0,i.not)(w);function L(A=i.nil){return(0,i.and)((0,i._)`typeof ${S} == "number"`,A,M?(0,i._)`isFinite(${S})`:i.nil)}}St.checkDataType=m;function y(g,S,M,v){if(g.length===1)return m(g[0],S,M,v);let E;const w=(0,r.toHash)(g);if(w.array&&w.object){const L=(0,i._)`typeof ${S} != "object"`;E=w.null?L:(0,i._)`!${S} || ${L}`,delete w.null,delete w.array,delete w.object}else E=i.nil;w.number&&delete w.integer;for(const L in w)E=(0,i.and)(E,m(L,S,M,v));return E}St.checkDataTypes=y;const b={message:({schema:g})=>`must be ${g}`,params:({schema:g,schemaValue:S})=>typeof g=="string"?(0,i._)`{type: ${g}}`:(0,i._)`{type: ${S}}`};function h(g){const S=u(g);(0,t.reportError)(S,b)}St.reportTypeError=h;function u(g){const{gen:S,data:M,schema:v}=g,E=(0,r.schemaRefOrVal)(g,v,"type");return{gen:S,keyword:"type",data:M,schema:v.type,schemaCode:E,schemaValue:E,parentSchema:v,params:{},it:g}}return St}var ir={},Tl;function Py(){if(Tl)return ir;Tl=1,Object.defineProperty(ir,"__esModule",{value:!0}),ir.assignDefaults=void 0;const n=We(),e=Je();function t(r,s){const{properties:a,items:o}=r.schema;if(s==="object"&&a)for(const c in a)i(r,c,a[c].default);else s==="array"&&Array.isArray(o)&&o.forEach((c,l)=>i(r,l,c.default))}ir.assignDefaults=t;function i(r,s,a){const{gen:o,compositeRule:c,data:l,opts:d}=r;if(a===void 0)return;const f=(0,n._)`${l}${(0,n.getProperty)(s)}`;if(c){(0,e.checkStrictMode)(r,`default is ignored for: ${f}`);return}let p=(0,n._)`${f} === undefined`;d.useDefaults==="empty"&&(p=(0,n._)`${p} || ${f} === null || ${f} === ""`),o.if(p,(0,n._)`${f} = ${(0,n.stringify)(a)}`)}return ir}var Jt={},nt={},Al;function an(){if(Al)return nt;Al=1,Object.defineProperty(nt,"__esModule",{value:!0}),nt.validateUnion=nt.validateArray=nt.usePattern=nt.callValidateCode=nt.schemaProperties=nt.allSchemaProperties=nt.noPropertyInData=nt.propertyInData=nt.isOwnProperty=nt.hasPropFunc=nt.reportMissingProp=nt.checkMissingProp=nt.checkReportMissingProp=void 0;const n=We(),e=Je(),t=Gn(),i=Je();function r(g,S){const{gen:M,data:v,it:E}=g;M.if(d(M,v,S,E.opts.ownProperties),()=>{g.setParams({missingProperty:(0,n._)`${S}`},!0),g.error()})}nt.checkReportMissingProp=r;function s({gen:g,data:S,it:{opts:M}},v,E){return(0,n.or)(...v.map(w=>(0,n.and)(d(g,S,w,M.ownProperties),(0,n._)`${E} = ${w}`)))}nt.checkMissingProp=s;function a(g,S){g.setParams({missingProperty:S},!0),g.error()}nt.reportMissingProp=a;function o(g){return g.scopeValue("func",{ref:Object.prototype.hasOwnProperty,code:(0,n._)`Object.prototype.hasOwnProperty`})}nt.hasPropFunc=o;function c(g,S,M){return(0,n._)`${o(g)}.call(${S}, ${M})`}nt.isOwnProperty=c;function l(g,S,M,v){const E=(0,n._)`${S}${(0,n.getProperty)(M)} !== undefined`;return v?(0,n._)`${E} && ${c(g,S,M)}`:E}nt.propertyInData=l;function d(g,S,M,v){const E=(0,n._)`${S}${(0,n.getProperty)(M)} === undefined`;return v?(0,n.or)(E,(0,n.not)(c(g,S,M))):E}nt.noPropertyInData=d;function f(g){return g?Object.keys(g).filter(S=>S!=="__proto__"):[]}nt.allSchemaProperties=f;function p(g,S){return f(S).filter(M=>!(0,e.alwaysValidSchema)(g,S[M]))}nt.schemaProperties=p;function m({schemaCode:g,data:S,it:{gen:M,topSchemaRef:v,schemaPath:E,errorPath:w},it:L},A,T,O){const q=O?(0,n._)`${g}, ${S}, ${v}${E}`:S,V=[[t.default.instancePath,(0,n.strConcat)(t.default.instancePath,w)],[t.default.parentData,L.parentData],[t.default.parentDataProperty,L.parentDataProperty],[t.default.rootData,t.default.rootData]];L.opts.dynamicRef&&V.push([t.default.dynamicAnchors,t.default.dynamicAnchors]);const J=(0,n._)`${q}, ${M.object(...V)}`;return T!==n.nil?(0,n._)`${A}.call(${T}, ${J})`:(0,n._)`${A}(${J})`}nt.callValidateCode=m;const y=(0,n._)`new RegExp`;function b({gen:g,it:{opts:S}},M){const v=S.unicodeRegExp?"u":"",{regExp:E}=S.code,w=E(M,v);return g.scopeValue("pattern",{key:w.toString(),ref:w,code:(0,n._)`${E.code==="new RegExp"?y:(0,i.useFunc)(g,E)}(${M}, ${v})`})}nt.usePattern=b;function h(g){const{gen:S,data:M,keyword:v,it:E}=g,w=S.name("valid");if(E.allErrors){const A=S.let("valid",!0);return L(()=>S.assign(A,!1)),A}return S.var(w,!0),L(()=>S.break()),w;function L(A){const T=S.const("len",(0,n._)`${M}.length`);S.forRange("i",0,T,O=>{g.subschema({keyword:v,dataProp:O,dataPropType:e.Type.Num},w),S.if((0,n.not)(w),A)})}}nt.validateArray=h;function u(g){const{gen:S,schema:M,keyword:v,it:E}=g;if(!Array.isArray(M))throw new Error("ajv implementation error");if(M.some(T=>(0,e.alwaysValidSchema)(E,T))&&!E.opts.unevaluated)return;const L=S.let("valid",!1),A=S.name("_valid");S.block(()=>M.forEach((T,O)=>{const q=g.subschema({keyword:v,schemaProp:O,compositeRule:!0},A);S.assign(L,(0,n._)`${L} || ${A}`),g.mergeValidEvaluated(q,A)||S.if((0,n.not)(L))})),g.result(L,()=>g.reset(),()=>g.error(!0))}return nt.validateUnion=u,nt}var Rl;function Dy(){if(Rl)return Jt;Rl=1,Object.defineProperty(Jt,"__esModule",{value:!0}),Jt.validateKeywordUsage=Jt.validSchemaType=Jt.funcKeywordCode=Jt.macroKeywordCode=void 0;const n=We(),e=Gn(),t=an(),i=Ks();function r(p,m){const{gen:y,keyword:b,schema:h,parentSchema:u,it:g}=p,S=m.macro.call(g.self,h,u,g),M=l(y,b,S);g.opts.validateSchema!==!1&&g.self.validateSchema(S,!0);const v=y.name("valid");p.subschema({schema:S,schemaPath:n.nil,errSchemaPath:`${g.errSchemaPath}/${b}`,topSchemaRef:M,compositeRule:!0},v),p.pass(v,()=>p.error(!0))}Jt.macroKeywordCode=r;function s(p,m){var y;const{gen:b,keyword:h,schema:u,parentSchema:g,$data:S,it:M}=p;c(M,m);const v=!S&&m.compile?m.compile.call(M.self,u,g,M):m.validate,E=l(b,h,v),w=b.let("valid");p.block$data(w,L),p.ok((y=m.valid)!==null&&y!==void 0?y:w);function L(){if(m.errors===!1)O(),m.modifying&&a(p),q(()=>p.error());else{const V=m.async?A():T();m.modifying&&a(p),q(()=>o(p,V))}}function A(){const V=b.let("ruleErrs",null);return b.try(()=>O((0,n._)`await `),J=>b.assign(w,!1).if((0,n._)`${J} instanceof ${M.ValidationError}`,()=>b.assign(V,(0,n._)`${J}.errors`),()=>b.throw(J))),V}function T(){const V=(0,n._)`${E}.errors`;return b.assign(V,null),O(n.nil),V}function O(V=m.async?(0,n._)`await `:n.nil){const J=M.opts.passContext?e.default.this:e.default.self,re=!("compile"in m&&!S||m.schema===!1);b.assign(w,(0,n._)`${V}${(0,t.callValidateCode)(p,E,J,re)}`,m.modifying)}function q(V){var J;b.if((0,n.not)((J=m.valid)!==null&&J!==void 0?J:w),V)}}Jt.funcKeywordCode=s;function a(p){const{gen:m,data:y,it:b}=p;m.if(b.parentData,()=>m.assign(y,(0,n._)`${b.parentData}[${b.parentDataProperty}]`))}function o(p,m){const{gen:y}=p;y.if((0,n._)`Array.isArray(${m})`,()=>{y.assign(e.default.vErrors,(0,n._)`${e.default.vErrors} === null ? ${m} : ${e.default.vErrors}.concat(${m})`).assign(e.default.errors,(0,n._)`${e.default.vErrors}.length`),(0,i.extendErrors)(p)},()=>p.error())}function c({schemaEnv:p},m){if(m.async&&!p.$async)throw new Error("async keyword in sync schema")}function l(p,m,y){if(y===void 0)throw new Error(`keyword "${m}" failed to compile`);return p.scopeValue("keyword",typeof y=="function"?{ref:y}:{ref:y,code:(0,n.stringify)(y)})}function d(p,m,y=!1){return!m.length||m.some(b=>b==="array"?Array.isArray(p):b==="object"?p&&typeof p=="object"&&!Array.isArray(p):typeof p==b||y&&typeof p>"u")}Jt.validSchemaType=d;function f({schema:p,opts:m,self:y,errSchemaPath:b},h,u){if(Array.isArray(h.keyword)?!h.keyword.includes(u):h.keyword!==u)throw new Error("ajv implementation error");const g=h.dependencies;if(g!=null&&g.some(S=>!Object.prototype.hasOwnProperty.call(p,S)))throw new Error(`parent schema must have dependencies of ${u}: ${g.join(",")}`);if(h.validateSchema&&!h.validateSchema(p[u])){const M=`keyword "${u}" value is invalid at path "${b}": `+y.errorsText(h.validateSchema.errors);if(m.validateSchema==="log")y.logger.error(M);else throw new Error(M)}}return Jt.validateKeywordUsage=f,Jt}var bn={},Cl;function Iy(){if(Cl)return bn;Cl=1,Object.defineProperty(bn,"__esModule",{value:!0}),bn.extendSubschemaMode=bn.extendSubschemaData=bn.getSubschema=void 0;const n=We(),e=Je();function t(s,{keyword:a,schemaProp:o,schema:c,schemaPath:l,errSchemaPath:d,topSchemaRef:f}){if(a!==void 0&&c!==void 0)throw new Error('both "keyword" and "schema" passed, only one allowed');if(a!==void 0){const p=s.schema[a];return o===void 0?{schema:p,schemaPath:(0,n._)`${s.schemaPath}${(0,n.getProperty)(a)}`,errSchemaPath:`${s.errSchemaPath}/${a}`}:{schema:p[o],schemaPath:(0,n._)`${s.schemaPath}${(0,n.getProperty)(a)}${(0,n.getProperty)(o)}`,errSchemaPath:`${s.errSchemaPath}/${a}/${(0,e.escapeFragment)(o)}`}}if(c!==void 0){if(l===void 0||d===void 0||f===void 0)throw new Error('"schemaPath", "errSchemaPath" and "topSchemaRef" are required with "schema"');return{schema:c,schemaPath:l,topSchemaRef:f,errSchemaPath:d}}throw new Error('either "keyword" or "schema" must be passed')}bn.getSubschema=t;function i(s,a,{dataProp:o,dataPropType:c,data:l,dataTypes:d,propertyName:f}){if(l!==void 0&&o!==void 0)throw new Error('both "data" and "dataProp" passed, only one allowed');const{gen:p}=a;if(o!==void 0){const{errorPath:y,dataPathArr:b,opts:h}=a,u=p.let("data",(0,n._)`${a.data}${(0,n.getProperty)(o)}`,!0);m(u),s.errorPath=(0,n.str)`${y}${(0,e.getErrorPath)(o,c,h.jsPropertySyntax)}`,s.parentDataProperty=(0,n._)`${o}`,s.dataPathArr=[...b,s.parentDataProperty]}if(l!==void 0){const y=l instanceof n.Name?l:p.let("data",l,!0);m(y),f!==void 0&&(s.propertyName=f)}d&&(s.dataTypes=d);function m(y){s.data=y,s.dataLevel=a.dataLevel+1,s.dataTypes=[],a.definedProperties=new Set,s.parentData=a.data,s.dataNames=[...a.dataNames,y]}}bn.extendSubschemaData=i;function r(s,{jtdDiscriminator:a,jtdMetadata:o,compositeRule:c,createErrors:l,allErrors:d}){c!==void 0&&(s.compositeRule=c),l!==void 0&&(s.createErrors=l),d!==void 0&&(s.allErrors=d),s.jtdDiscriminator=a,s.jtdMetadata=o}return bn.extendSubschemaMode=r,bn}var At={},Ga,Pl;function Sd(){return Pl||(Pl=1,Ga=function n(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var i,r,s;if(Array.isArray(e)){if(i=e.length,i!=t.length)return!1;for(r=i;r--!==0;)if(!n(e[r],t[r]))return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();if(s=Object.keys(e),i=s.length,i!==Object.keys(t).length)return!1;for(r=i;r--!==0;)if(!Object.prototype.hasOwnProperty.call(t,s[r]))return!1;for(r=i;r--!==0;){var a=s[r];if(!n(e[a],t[a]))return!1}return!0}return e!==e&&t!==t}),Ga}var Wa={exports:{}},Dl;function Ly(){if(Dl)return Wa.exports;Dl=1;var n=Wa.exports=function(i,r,s){typeof r=="function"&&(s=r,r={}),s=r.cb||s;var a=typeof s=="function"?s:s.pre||function(){},o=s.post||function(){};e(r,a,o,i,"",i)};n.keywords={additionalItems:!0,items:!0,contains:!0,additionalProperties:!0,propertyNames:!0,not:!0,if:!0,then:!0,else:!0},n.arrayKeywords={items:!0,allOf:!0,anyOf:!0,oneOf:!0},n.propsKeywords={$defs:!0,definitions:!0,properties:!0,patternProperties:!0,dependencies:!0},n.skipKeywords={default:!0,enum:!0,const:!0,required:!0,maximum:!0,minimum:!0,exclusiveMaximum:!0,exclusiveMinimum:!0,multipleOf:!0,maxLength:!0,minLength:!0,pattern:!0,format:!0,maxItems:!0,minItems:!0,uniqueItems:!0,maxProperties:!0,minProperties:!0};function e(i,r,s,a,o,c,l,d,f,p){if(a&&typeof a=="object"&&!Array.isArray(a)){r(a,o,c,l,d,f,p);for(var m in a){var y=a[m];if(Array.isArray(y)){if(m in n.arrayKeywords)for(var b=0;b<y.length;b++)e(i,r,s,y[b],o+"/"+m+"/"+b,c,o,m,a,b)}else if(m in n.propsKeywords){if(y&&typeof y=="object")for(var h in y)e(i,r,s,y[h],o+"/"+m+"/"+t(h),c,o,m,a,h)}else(m in n.keywords||i.allKeys&&!(m in n.skipKeywords))&&e(i,r,s,y,o+"/"+m,c,o,m,a)}s(a,o,c,l,d,f,p)}}function t(i){return i.replace(/~/g,"~0").replace(/\//g,"~1")}return Wa.exports}var Il;function Zs(){if(Il)return At;Il=1,Object.defineProperty(At,"__esModule",{value:!0}),At.getSchemaRefs=At.resolveUrl=At.normalizeId=At._getFullPath=At.getFullPath=At.inlineRef=void 0;const n=Je(),e=Sd(),t=Ly(),i=new Set(["type","format","pattern","maxLength","minLength","maxProperties","minProperties","maxItems","minItems","maximum","minimum","uniqueItems","multipleOf","required","enum","const"]);function r(b,h=!0){return typeof b=="boolean"?!0:h===!0?!a(b):h?o(b)<=h:!1}At.inlineRef=r;const s=new Set(["$ref","$recursiveRef","$recursiveAnchor","$dynamicRef","$dynamicAnchor"]);function a(b){for(const h in b){if(s.has(h))return!0;const u=b[h];if(Array.isArray(u)&&u.some(a)||typeof u=="object"&&a(u))return!0}return!1}function o(b){let h=0;for(const u in b){if(u==="$ref")return 1/0;if(h++,!i.has(u)&&(typeof b[u]=="object"&&(0,n.eachItem)(b[u],g=>h+=o(g)),h===1/0))return 1/0}return h}function c(b,h="",u){u!==!1&&(h=f(h));const g=b.parse(h);return l(b,g)}At.getFullPath=c;function l(b,h){return b.serialize(h).split("#")[0]+"#"}At._getFullPath=l;const d=/#\/?$/;function f(b){return b?b.replace(d,""):""}At.normalizeId=f;function p(b,h,u){return u=f(u),b.resolve(h,u)}At.resolveUrl=p;const m=/^[a-z_][-a-z0-9._]*$/i;function y(b,h){if(typeof b=="boolean")return{};const{schemaId:u,uriResolver:g}=this.opts,S=f(b[u]||h),M={"":S},v=c(g,S,!1),E={},w=new Set;return t(b,{allKeys:!0},(T,O,q,V)=>{if(V===void 0)return;const J=v+O;let re=M[V];typeof T[u]=="string"&&(re=ne.call(this,T[u])),oe.call(this,T.$anchor),oe.call(this,T.$dynamicAnchor),M[O]=re;function ne(Y){const ue=this.opts.uriResolver.resolve;if(Y=f(re?ue(re,Y):Y),w.has(Y))throw A(Y);w.add(Y);let K=this.refs[Y];return typeof K=="string"&&(K=this.refs[K]),typeof K=="object"?L(T,K.schema,Y):Y!==f(J)&&(Y[0]==="#"?(L(T,E[Y],Y),E[Y]=T):this.refs[Y]=J),Y}function oe(Y){if(typeof Y=="string"){if(!m.test(Y))throw new Error(`invalid anchor "${Y}"`);ne.call(this,`#${Y}`)}}}),E;function L(T,O,q){if(O!==void 0&&!e(T,O))throw A(q)}function A(T){return new Error(`reference "${T}" resolves to more than one schema`)}}return At.getSchemaRefs=y,At}var Ll;function Js(){if(Ll)return vn;Ll=1,Object.defineProperty(vn,"__esModule",{value:!0}),vn.getData=vn.KeywordCxt=vn.validateFunctionCode=void 0;const n=Cy(),e=Gs(),t=bd(),i=Gs(),r=Py(),s=Dy(),a=Iy(),o=We(),c=Gn(),l=Zs(),d=Je(),f=Ks();function p(z){if(v(z)&&(w(z),M(z))){h(z);return}m(z,()=>(0,n.topBoolOrEmptySchema)(z))}vn.validateFunctionCode=p;function m({gen:z,validateName:$,schema:te,schemaEnv:N,opts:he},_e){he.code.es5?z.func($,(0,o._)`${c.default.data}, ${c.default.valCxt}`,N.$async,()=>{z.code((0,o._)`"use strict"; ${g(te,he)}`),b(z,he),z.code(_e)}):z.func($,(0,o._)`${c.default.data}, ${y(he)}`,N.$async,()=>z.code(g(te,he)).code(_e))}function y(z){return(0,o._)`{${c.default.instancePath}="", ${c.default.parentData}, ${c.default.parentDataProperty}, ${c.default.rootData}=${c.default.data}${z.dynamicRef?(0,o._)`, ${c.default.dynamicAnchors}={}`:o.nil}}={}`}function b(z,$){z.if(c.default.valCxt,()=>{z.var(c.default.instancePath,(0,o._)`${c.default.valCxt}.${c.default.instancePath}`),z.var(c.default.parentData,(0,o._)`${c.default.valCxt}.${c.default.parentData}`),z.var(c.default.parentDataProperty,(0,o._)`${c.default.valCxt}.${c.default.parentDataProperty}`),z.var(c.default.rootData,(0,o._)`${c.default.valCxt}.${c.default.rootData}`),$.dynamicRef&&z.var(c.default.dynamicAnchors,(0,o._)`${c.default.valCxt}.${c.default.dynamicAnchors}`)},()=>{z.var(c.default.instancePath,(0,o._)`""`),z.var(c.default.parentData,(0,o._)`undefined`),z.var(c.default.parentDataProperty,(0,o._)`undefined`),z.var(c.default.rootData,c.default.data),$.dynamicRef&&z.var(c.default.dynamicAnchors,(0,o._)`{}`)})}function h(z){const{schema:$,opts:te,gen:N}=z;m(z,()=>{te.$comment&&$.$comment&&V(z),T(z),N.let(c.default.vErrors,null),N.let(c.default.errors,0),te.unevaluated&&u(z),L(z),J(z)})}function u(z){const{gen:$,validateName:te}=z;z.evaluated=$.const("evaluated",(0,o._)`${te}.evaluated`),$.if((0,o._)`${z.evaluated}.dynamicProps`,()=>$.assign((0,o._)`${z.evaluated}.props`,(0,o._)`undefined`)),$.if((0,o._)`${z.evaluated}.dynamicItems`,()=>$.assign((0,o._)`${z.evaluated}.items`,(0,o._)`undefined`))}function g(z,$){const te=typeof z=="object"&&z[$.schemaId];return te&&($.code.source||$.code.process)?(0,o._)`/*# sourceURL=${te} */`:o.nil}function S(z,$){if(v(z)&&(w(z),M(z))){E(z,$);return}(0,n.boolOrEmptySchema)(z,$)}function M({schema:z,self:$}){if(typeof z=="boolean")return!z;for(const te in z)if($.RULES.all[te])return!0;return!1}function v(z){return typeof z.schema!="boolean"}function E(z,$){const{schema:te,gen:N,opts:he}=z;he.$comment&&te.$comment&&V(z),O(z),q(z);const _e=N.const("_errs",c.default.errors);L(z,_e),N.var($,(0,o._)`${_e} === ${c.default.errors}`)}function w(z){(0,d.checkUnknownRules)(z),A(z)}function L(z,$){if(z.opts.jtd)return ne(z,[],!1,$);const te=(0,e.getSchemaTypes)(z.schema),N=(0,e.coerceAndCheckDataType)(z,te);ne(z,te,!N,$)}function A(z){const{schema:$,errSchemaPath:te,opts:N,self:he}=z;$.$ref&&N.ignoreKeywordsWithRef&&(0,d.schemaHasRulesButRef)($,he.RULES)&&he.logger.warn(`$ref: keywords ignored in schema at path "${te}"`)}function T(z){const{schema:$,opts:te}=z;$.default!==void 0&&te.useDefaults&&te.strictSchema&&(0,d.checkStrictMode)(z,"default is ignored in the schema root")}function O(z){const $=z.schema[z.opts.schemaId];$&&(z.baseId=(0,l.resolveUrl)(z.opts.uriResolver,z.baseId,$))}function q(z){if(z.schema.$async&&!z.schemaEnv.$async)throw new Error("async schema in sync schema")}function V({gen:z,schemaEnv:$,schema:te,errSchemaPath:N,opts:he}){const _e=te.$comment;if(he.$comment===!0)z.code((0,o._)`${c.default.self}.logger.log(${_e})`);else if(typeof he.$comment=="function"){const Pe=(0,o.str)`${N}/$comment`,ge=z.scopeValue("root",{ref:$.root});z.code((0,o._)`${c.default.self}.opts.$comment(${_e}, ${Pe}, ${ge}.schema)`)}}function J(z){const{gen:$,schemaEnv:te,validateName:N,ValidationError:he,opts:_e}=z;te.$async?$.if((0,o._)`${c.default.errors} === 0`,()=>$.return(c.default.data),()=>$.throw((0,o._)`new ${he}(${c.default.vErrors})`)):($.assign((0,o._)`${N}.errors`,c.default.vErrors),_e.unevaluated&&re(z),$.return((0,o._)`${c.default.errors} === 0`))}function re({gen:z,evaluated:$,props:te,items:N}){te instanceof o.Name&&z.assign((0,o._)`${$}.props`,te),N instanceof o.Name&&z.assign((0,o._)`${$}.items`,N)}function ne(z,$,te,N){const{gen:he,schema:_e,data:Pe,allErrors:ge,opts:Ne,self:me}=z,{RULES:U}=me;if(_e.$ref&&(Ne.ignoreKeywordsWithRef||!(0,d.schemaHasRulesButRef)(_e,U))){he.block(()=>k(z,"$ref",U.all.$ref.definition));return}Ne.jtd||Y(z,$),he.block(()=>{for(const W of U.rules)R(W);R(U.post)});function R(W){(0,t.shouldUseGroup)(_e,W)&&(W.type?(he.if((0,i.checkDataType)(W.type,Pe,Ne.strictNumbers)),oe(z,W),$.length===1&&$[0]===W.type&&te&&(he.else(),(0,i.reportTypeError)(z)),he.endIf()):oe(z,W),ge||he.if((0,o._)`${c.default.errors} === ${N||0}`))}}function oe(z,$){const{gen:te,schema:N,opts:{useDefaults:he}}=z;he&&(0,r.assignDefaults)(z,$.type),te.block(()=>{for(const _e of $.rules)(0,t.shouldUseRule)(N,_e)&&k(z,_e.keyword,_e.definition,$.type)})}function Y(z,$){z.schemaEnv.meta||!z.opts.strictTypes||(ue(z,$),z.opts.allowUnionTypes||K(z,$),C(z,z.dataTypes))}function ue(z,$){if($.length){if(!z.dataTypes.length){z.dataTypes=$;return}$.forEach(te=>{I(z.dataTypes,te)||x(z,`type "${te}" not allowed by context "${z.dataTypes.join(",")}"`)}),_(z,$)}}function K(z,$){$.length>1&&!($.length===2&&$.includes("null"))&&x(z,"use allowUnionTypes to allow union type keyword")}function C(z,$){const te=z.self.RULES.all;for(const N in te){const he=te[N];if(typeof he=="object"&&(0,t.shouldUseRule)(z.schema,he)){const{type:_e}=he.definition;_e.length&&!_e.some(Pe=>F($,Pe))&&x(z,`missing type "${_e.join(",")}" for keyword "${N}"`)}}}function F(z,$){return z.includes($)||$==="number"&&z.includes("integer")}function I(z,$){return z.includes($)||$==="integer"&&z.includes("number")}function _(z,$){const te=[];for(const N of z.dataTypes)I($,N)?te.push(N):$.includes("integer")&&N==="number"&&te.push("integer");z.dataTypes=te}function x(z,$){const te=z.schemaEnv.baseId+z.errSchemaPath;$+=` at "${te}" (strictTypes)`,(0,d.checkStrictMode)(z,$,z.opts.strictTypes)}class D{constructor($,te,N){if((0,s.validateKeywordUsage)($,te,N),this.gen=$.gen,this.allErrors=$.allErrors,this.keyword=N,this.data=$.data,this.schema=$.schema[N],this.$data=te.$data&&$.opts.$data&&this.schema&&this.schema.$data,this.schemaValue=(0,d.schemaRefOrVal)($,this.schema,N,this.$data),this.schemaType=te.schemaType,this.parentSchema=$.schema,this.params={},this.it=$,this.def=te,this.$data)this.schemaCode=$.gen.const("vSchema",de(this.$data,$));else if(this.schemaCode=this.schemaValue,!(0,s.validSchemaType)(this.schema,te.schemaType,te.allowUndefined))throw new Error(`${N} value must be ${JSON.stringify(te.schemaType)}`);("code"in te?te.trackErrors:te.errors!==!1)&&(this.errsCount=$.gen.const("_errs",c.default.errors))}result($,te,N){this.failResult((0,o.not)($),te,N)}failResult($,te,N){this.gen.if($),N?N():this.error(),te?(this.gen.else(),te(),this.allErrors&&this.gen.endIf()):this.allErrors?this.gen.endIf():this.gen.else()}pass($,te){this.failResult((0,o.not)($),void 0,te)}fail($){if($===void 0){this.error(),this.allErrors||this.gen.if(!1);return}this.gen.if($),this.error(),this.allErrors?this.gen.endIf():this.gen.else()}fail$data($){if(!this.$data)return this.fail($);const{schemaCode:te}=this;this.fail((0,o._)`${te} !== undefined && (${(0,o.or)(this.invalid$data(),$)})`)}error($,te,N){if(te){this.setParams(te),this._error($,N),this.setParams({});return}this._error($,N)}_error($,te){($?f.reportExtraError:f.reportError)(this,this.def.error,te)}$dataError(){(0,f.reportError)(this,this.def.$dataError||f.keyword$DataError)}reset(){if(this.errsCount===void 0)throw new Error('add "trackErrors" to keyword definition');(0,f.resetErrorsCount)(this.gen,this.errsCount)}ok($){this.allErrors||this.gen.if($)}setParams($,te){te?Object.assign(this.params,$):this.params=$}block$data($,te,N=o.nil){this.gen.block(()=>{this.check$data($,N),te()})}check$data($=o.nil,te=o.nil){if(!this.$data)return;const{gen:N,schemaCode:he,schemaType:_e,def:Pe}=this;N.if((0,o.or)((0,o._)`${he} === undefined`,te)),$!==o.nil&&N.assign($,!0),(_e.length||Pe.validateSchema)&&(N.elseIf(this.invalid$data()),this.$dataError(),$!==o.nil&&N.assign($,!1)),N.else()}invalid$data(){const{gen:$,schemaCode:te,schemaType:N,def:he,it:_e}=this;return(0,o.or)(Pe(),ge());function Pe(){if(N.length){if(!(te instanceof o.Name))throw new Error("ajv implementation error");const Ne=Array.isArray(N)?N:[N];return(0,o._)`${(0,i.checkDataTypes)(Ne,te,_e.opts.strictNumbers,i.DataType.Wrong)}`}return o.nil}function ge(){if(he.validateSchema){const Ne=$.scopeValue("validate$data",{ref:he.validateSchema});return(0,o._)`!${Ne}(${te})`}return o.nil}}subschema($,te){const N=(0,a.getSubschema)(this.it,$);(0,a.extendSubschemaData)(N,this.it,$),(0,a.extendSubschemaMode)(N,$);const he={...this.it,...N,items:void 0,props:void 0};return S(he,te),he}mergeEvaluated($,te){const{it:N,gen:he}=this;N.opts.unevaluated&&(N.props!==!0&&$.props!==void 0&&(N.props=d.mergeEvaluated.props(he,$.props,N.props,te)),N.items!==!0&&$.items!==void 0&&(N.items=d.mergeEvaluated.items(he,$.items,N.items,te)))}mergeValidEvaluated($,te){const{it:N,gen:he}=this;if(N.opts.unevaluated&&(N.props!==!0||N.items!==!0))return he.if(te,()=>this.mergeEvaluated($,o.Name)),!0}}vn.KeywordCxt=D;function k(z,$,te,N){const he=new D(z,te,$);"code"in te?te.code(he,N):he.$data&&te.validate?(0,s.funcKeywordCode)(he,te):"macro"in te?(0,s.macroKeywordCode)(he,te):(te.compile||te.validate)&&(0,s.funcKeywordCode)(he,te)}const B=/^\/(?:[^~]|~0|~1)*$/,Z=/^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;function de(z,{dataLevel:$,dataNames:te,dataPathArr:N}){let he,_e;if(z==="")return c.default.rootData;if(z[0]==="/"){if(!B.test(z))throw new Error(`Invalid JSON-pointer: ${z}`);he=z,_e=c.default.rootData}else{const me=Z.exec(z);if(!me)throw new Error(`Invalid JSON-pointer: ${z}`);const U=+me[1];if(he=me[2],he==="#"){if(U>=$)throw new Error(Ne("property/index",U));return N[$-U]}if(U>$)throw new Error(Ne("data",U));if(_e=te[$-U],!he)return _e}let Pe=_e;const ge=he.split("/");for(const me of ge)me&&(_e=(0,o._)`${_e}${(0,o.getProperty)((0,d.unescapeJsonPointer)(me))}`,Pe=(0,o._)`${Pe} && ${_e}`);return Pe;function Ne(me,U){return`Cannot access ${me} ${U} levels up, current level is ${$}`}}return vn.getData=de,vn}var Xr={},Nl;function ec(){if(Nl)return Xr;Nl=1,Object.defineProperty(Xr,"__esModule",{value:!0});class n extends Error{constructor(t){super("validation failed"),this.errors=t,this.ajv=this.validation=!0}}return Xr.default=n,Xr}var Yr={},Ul;function Qs(){if(Ul)return Yr;Ul=1,Object.defineProperty(Yr,"__esModule",{value:!0});const n=Zs();class e extends Error{constructor(i,r,s,a){super(a||`can't resolve reference ${s} from id ${r}`),this.missingRef=(0,n.resolveUrl)(i,r,s),this.missingSchema=(0,n.normalizeId)((0,n.getFullPath)(i,this.missingRef))}}return Yr.default=e,Yr}var Ft={},Ol;function tc(){if(Ol)return Ft;Ol=1,Object.defineProperty(Ft,"__esModule",{value:!0}),Ft.resolveSchema=Ft.getCompilingSchema=Ft.resolveRef=Ft.compileSchema=Ft.SchemaEnv=void 0;const n=We(),e=ec(),t=Gn(),i=Zs(),r=Je(),s=Js();class a{constructor(u){var g;this.refs={},this.dynamicAnchors={};let S;typeof u.schema=="object"&&(S=u.schema),this.schema=u.schema,this.schemaId=u.schemaId,this.root=u.root||this,this.baseId=(g=u.baseId)!==null&&g!==void 0?g:(0,i.normalizeId)(S==null?void 0:S[u.schemaId||"$id"]),this.schemaPath=u.schemaPath,this.localRefs=u.localRefs,this.meta=u.meta,this.$async=S==null?void 0:S.$async,this.refs={}}}Ft.SchemaEnv=a;function o(h){const u=d.call(this,h);if(u)return u;const g=(0,i.getFullPath)(this.opts.uriResolver,h.root.baseId),{es5:S,lines:M}=this.opts.code,{ownProperties:v}=this.opts,E=new n.CodeGen(this.scope,{es5:S,lines:M,ownProperties:v});let w;h.$async&&(w=E.scopeValue("Error",{ref:e.default,code:(0,n._)`require("ajv/dist/runtime/validation_error").default`}));const L=E.scopeName("validate");h.validateName=L;const A={gen:E,allErrors:this.opts.allErrors,data:t.default.data,parentData:t.default.parentData,parentDataProperty:t.default.parentDataProperty,dataNames:[t.default.data],dataPathArr:[n.nil],dataLevel:0,dataTypes:[],definedProperties:new Set,topSchemaRef:E.scopeValue("schema",this.opts.code.source===!0?{ref:h.schema,code:(0,n.stringify)(h.schema)}:{ref:h.schema}),validateName:L,ValidationError:w,schema:h.schema,schemaEnv:h,rootId:g,baseId:h.baseId||g,schemaPath:n.nil,errSchemaPath:h.schemaPath||(this.opts.jtd?"":"#"),errorPath:(0,n._)`""`,opts:this.opts,self:this};let T;try{this._compilations.add(h),(0,s.validateFunctionCode)(A),E.optimize(this.opts.code.optimize);const O=E.toString();T=`${E.scopeRefs(t.default.scope)}return ${O}`,this.opts.code.process&&(T=this.opts.code.process(T,h));const V=new Function(`${t.default.self}`,`${t.default.scope}`,T)(this,this.scope.get());if(this.scope.value(L,{ref:V}),V.errors=null,V.schema=h.schema,V.schemaEnv=h,h.$async&&(V.$async=!0),this.opts.code.source===!0&&(V.source={validateName:L,validateCode:O,scopeValues:E._values}),this.opts.unevaluated){const{props:J,items:re}=A;V.evaluated={props:J instanceof n.Name?void 0:J,items:re instanceof n.Name?void 0:re,dynamicProps:J instanceof n.Name,dynamicItems:re instanceof n.Name},V.source&&(V.source.evaluated=(0,n.stringify)(V.evaluated))}return h.validate=V,h}catch(O){throw delete h.validate,delete h.validateName,T&&this.logger.error("Error compiling schema, function code:",T),O}finally{this._compilations.delete(h)}}Ft.compileSchema=o;function c(h,u,g){var S;g=(0,i.resolveUrl)(this.opts.uriResolver,u,g);const M=h.refs[g];if(M)return M;let v=p.call(this,h,g);if(v===void 0){const E=(S=h.localRefs)===null||S===void 0?void 0:S[g],{schemaId:w}=this.opts;E&&(v=new a({schema:E,schemaId:w,root:h,baseId:u}))}if(v!==void 0)return h.refs[g]=l.call(this,v)}Ft.resolveRef=c;function l(h){return(0,i.inlineRef)(h.schema,this.opts.inlineRefs)?h.schema:h.validate?h:o.call(this,h)}function d(h){for(const u of this._compilations)if(f(u,h))return u}Ft.getCompilingSchema=d;function f(h,u){return h.schema===u.schema&&h.root===u.root&&h.baseId===u.baseId}function p(h,u){let g;for(;typeof(g=this.refs[u])=="string";)u=g;return g||this.schemas[u]||m.call(this,h,u)}function m(h,u){const g=this.opts.uriResolver.parse(u),S=(0,i._getFullPath)(this.opts.uriResolver,g);let M=(0,i.getFullPath)(this.opts.uriResolver,h.baseId,void 0);if(Object.keys(h.schema).length>0&&S===M)return b.call(this,g,h);const v=(0,i.normalizeId)(S),E=this.refs[v]||this.schemas[v];if(typeof E=="string"){const w=m.call(this,h,E);return typeof(w==null?void 0:w.schema)!="object"?void 0:b.call(this,g,w)}if(typeof(E==null?void 0:E.schema)=="object"){if(E.validate||o.call(this,E),v===(0,i.normalizeId)(u)){const{schema:w}=E,{schemaId:L}=this.opts,A=w[L];return A&&(M=(0,i.resolveUrl)(this.opts.uriResolver,M,A)),new a({schema:w,schemaId:L,root:h,baseId:M})}return b.call(this,g,E)}}Ft.resolveSchema=m;const y=new Set(["properties","patternProperties","enum","dependencies","definitions"]);function b(h,{baseId:u,schema:g,root:S}){var M;if(((M=h.fragment)===null||M===void 0?void 0:M[0])!=="/")return;for(const w of h.fragment.slice(1).split("/")){if(typeof g=="boolean")return;const L=g[(0,r.unescapeFragment)(w)];if(L===void 0)return;g=L;const A=typeof g=="object"&&g[this.opts.schemaId];!y.has(w)&&A&&(u=(0,i.resolveUrl)(this.opts.uriResolver,u,A))}let v;if(typeof g!="boolean"&&g.$ref&&!(0,r.schemaHasRulesButRef)(g,this.RULES)){const w=(0,i.resolveUrl)(this.opts.uriResolver,u,g.$ref);v=m.call(this,S,w)}const{schemaId:E}=this.opts;if(v=v||new a({schema:g,schemaId:E,root:S,baseId:u}),v.schema!==v.root.schema)return v}return Ft}const Ny="https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#",Uy="Meta-schema for $data reference (JSON AnySchema extension proposal)",Oy="object",Fy=["$data"],ky={$data:{type:"string",anyOf:[{format:"relative-json-pointer"},{format:"json-pointer"}]}},By=!1,zy={$id:Ny,description:Uy,type:Oy,required:Fy,properties:ky,additionalProperties:By};var Kr={},rr={exports:{}},ja,Fl;function Md(){if(Fl)return ja;Fl=1;const n=RegExp.prototype.test.bind(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/iu),e=RegExp.prototype.test.bind(/^(?:(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d{2}|[1-9]\d|\d)$/u),t=RegExp.prototype.test.bind(/^\d*$/u),i=RegExp.prototype.test.bind(/^[\da-f]{2}$/iu),r=RegExp.prototype.test.bind(/^[\da-z\-._~]$/iu),s=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/]$/u),a=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:@/?]$/u),o=RegExp.prototype.test.bind(/^[A-Za-z0-9\-._~!$&'()*+,;=:]$/u),c=new Array(256);{const C="0123456789ABCDEF";for(let F=0;F<256;F++)c[F]="%"+C[F>>4]+C[F&15]}function l(C){return C<2048?c[192|C>>6]+c[128|C&63]:C<65536?c[224|C>>12]+c[128|C>>6&63]+c[128|C&63]:c[240|C>>18]+c[128|C>>12&63]+c[128|C>>6&63]+c[128|C&63]}function d(C){let F="",I=0,_=0;for(_=0;_<C.length;_++)if(I=C[_].charCodeAt(0),I!==48){if(!(I>=48&&I<=57||I>=65&&I<=70||I>=97&&I<=102))return"";F+=C[_];break}for(_+=1;_<C.length;_++){if(I=C[_].charCodeAt(0),!(I>=48&&I<=57||I>=65&&I<=70||I>=97&&I<=102))return"";F+=C[_]}return F}const f=RegExp.prototype.test.bind(/^[\dA-Fa-f]{1,4}$/),p=RegExp.prototype.test.bind(/^[vV][\dA-Fa-f]+\.[A-Za-z\d\-._~!$&'()*+,;=:]+$/),m=RegExp.prototype.test.bind(/^[A-Za-z\d\-._~]$/),y=RegExp.prototype.test.bind(/[^!"$&'()*+,\-.;=_`a-z{}~]/u);function b(C){if(C.length===0)return!1;for(let F=0;F<C.length;F++)if(!m(C[F])){if(C[F]==="%"&&F+2<C.length&&i(C.slice(F+1,F+3))){F+=2;continue}return!1}return!0}function h(C){let F=-1,I=0,_=-1,x=0;for(let B=0;B<C.length;B++)C[B]==="0"?(_===-1&&(_=B),x++,x>I&&(I=x,F=_)):(_=-1,x=0);if(I<2)return C.join(":");const D=C.slice(0,F).join(":"),k=C.slice(F+I).join(":");return D+"::"+k}function u(C){const F=C.indexOf("::");if(F!==-1&&C.indexOf("::",F+1)!==-1)return;const I=F===-1?C.split(":"):C.slice(0,F).split(":"),_=F===-1?[]:C.slice(F+2).split(":");F!==-1&&(I.length===1&&I[0]===""&&(I.length=0),_.length===1&&_[0]===""&&(_.length=0));const x=I.concat(_);let D=0;for(let B=0;B<x.length;B++){const Z=x[B];if(Z==="")return;if(Z.indexOf(".")!==-1){if(B!==x.length-1||F!==-1&&_.length===0||!e(Z))return;D+=2;continue}if(!f(Z))return;x[B]=parseInt(Z,16).toString(16),D++}if(F===-1)return D!==8?void 0:h(x);if(D>=8)return;const k=x.slice(0,I.length);for(let B=D;B<8;B++)k.push("0");for(let B=I.length;B<x.length;B++)k.push(x[B]);return h(k)}function g(C){const F=C[0]==="["&&C[C.length-1]==="]";if((C[0]==="["||C[C.length-1]==="]")&&!F)return{host:C,isIPV6:!1,error:!0};let _=F?C.slice(1,-1):C;if(F&&p(_))return _=_.toLowerCase(),{host:`[${_}]`,escapedHost:_,isIPV6:!1,isIPVFuture:!0};if(S(_,":")<2)return{host:C,isIPV6:!1,error:F};let x="";const D=_.indexOf("%");if(D!==-1){const B=_.slice(D,D+3).toLowerCase()==="%25"?3:1;if(x=_.slice(D+B),!b(x))return{host:C,isIPV6:!1,error:!0};_=_.slice(0,D)}const k=u(_);return k===void 0?{host:C,isIPV6:!1,error:!0}:{host:k+(x?"%"+x:""),escapedHost:k+(x?"%25"+x:""),isIPV6:!0}}function S(C,F){let I=0;for(let _=0;_<C.length;_++)C[_]===F&&I++;return I}function M(C){let F=C;const I=[];let _=-1,x=0;for(;x=F.length;){if(x===1){if(F===".")break;if(F==="/"){I.push("/");break}else{I.push(F);break}}else if(x===2){if(F[0]==="."){if(F[1]===".")break;if(F[1]==="/"){F=F.slice(2);continue}}else if(F[0]==="/"&&(F[1]==="."||F[1]==="/")){I.push("/");break}}else if(x===3&&F==="/.."){I.length!==0&&I.pop(),I.push("/");break}if(F[0]==="."){if(F[1]==="."){if(F[2]==="/"){F=F.slice(3);continue}}else if(F[1]==="/"){F=F.slice(2);continue}}else if(F[0]==="/"&&F[1]==="."){if(F[2]==="/"){F=F.slice(2);continue}else if(F[2]==="."&&F[3]==="/"){F=F.slice(3),I.length!==0&&I.pop();continue}}if((_=F.indexOf("/",1))===-1){I.push(F);break}else I.push(F.slice(0,_)),F=F.slice(_)}return I.join("")}function v(C){if(C===""||C[0]==="/")return M(C);const F=C.split("/"),I=F.length-1,_=[];let x=!1;for(let D=0;D<=I;D++){const k=F[D];k==="."||k===".."?(k===".."&&(_.length!==0&&_[_.length-1]!==".."?_.pop():_.push("..")),x=D===I):_.push(k)}return x&&_[_.length-1]!==".."&&_.push(""),(_.length===0||_[0]===""||_[0].includes(":"))&&_.unshift("."),_.join("/")}const E={"@":"%40","/":"%2F","?":"%3F","#":"%23",":":"%3A"},w=/[@/?#:]/g,L=/[@/?#]/g;function A(C,F){const I=F?L:w;return I.lastIndex=0,C.replace(I,_=>E[_])}function T(C,F=!1){if(C.indexOf("%")===-1)return C;let I="";for(let _=0;_<C.length;_++){if(C[_]==="%"&&_+2<C.length){const x=C.slice(_+1,_+3);if(i(x)){const D=x.toUpperCase(),k=String.fromCharCode(parseInt(D,16));F&&r(k)?I+=k:I+="%"+D,_+=2;continue}}I+=C[_]}return I}function O(C){let F="";for(let I=0;I<C.length;I++){const _=C[I];if(_==="%"&&I+2<C.length){const x=C.slice(I+1,I+3);if(i(x)){const D=x.toUpperCase(),k=String.fromCharCode(parseInt(D,16));k!=="."&&r(k)?F+=k:F+="%"+D,I+=2;continue}}if(s(_))F+=_;else{const x=C.charCodeAt(I);if(x<128)F+=oe(x)?_:c[x];else if(x<55296||x>57343)F+=l(x);else if(x<=56319&&I+1<C.length){const D=C.charCodeAt(I+1);D>=56320&&D<=57343?(F+=l(65536+(x-55296<<10)+(D-56320)),I++):F+=l(65533)}else F+=l(65533)}}return F}function q(C,F=!1){let I="",_=F&&C[0]!=="/";for(let x=0;x<C.length;x++){const D=C[x];if(D==="%"&&x+2<C.length){const k=C.slice(x+1,x+3);if(i(k)){I+="%"+k.toUpperCase(),x+=2;continue}}if(D==="/"&&(_=!1),s(D)&&(D!==":"||!_))I+=D;else{const k=C.charCodeAt(x);if(k<128)I+=c[k];else if(k<55296||k>57343)I+=l(k);else if(k<=56319&&x+1<C.length){const B=C.charCodeAt(x+1);B>=56320&&B<=57343?(I+=l(65536+(k-55296<<10)+(B-56320)),x++):I+=l(65533)}else I+=l(65533)}}return I}function V(C,F){let I="";for(let _=0;_<C.length;_++){const x=C[_];if(x==="%"&&_+2<C.length){const D=C.slice(_+1,_+3);if(i(D)){I+="%"+D.toUpperCase(),_+=2;continue}}if(F(x))I+=x;else{const D=C.charCodeAt(_);if(D<128)I+=c[D];else if(D<55296||D>57343)I+=l(D);else if(D<=56319&&_+1<C.length){const k=C.charCodeAt(_+1);k>=56320&&k<=57343?(I+=l(65536+(D-55296<<10)+(k-56320)),_++):I+=l(65533)}else I+=l(65533)}}return I}function J(C){return V(C,o)}function re(C){return V(C,a)}function ne(C){return V(C,a)}function oe(C){return C>=48&&C<=57||C>=65&&C<=90||C>=97&&C<=122||C===42||C===43||C===45||C===46||C===47||C===64||C===95}function Y(C){let F="";for(let I=0;I<C.length;I++){const _=C[I];if(_==="%"&&I+2<C.length){const x=C.slice(I+1,I+3);if(i(x)){const D=x.toUpperCase(),k=String.fromCharCode(parseInt(D,16));r(k)?F+=k:F+="%"+D,I+=2;continue}}if(a(_))F+=_;else{const x=C.charCodeAt(I);if(x<128)F+=oe(x)?_:c[x];else if(x<55296||x>57343)F+=l(x);else if(x<=56319&&I+1<C.length){const D=C.charCodeAt(I+1);D>=56320&&D<=57343?(F+=l(65536+(x-55296<<10)+(D-56320)),I++):F+=l(65533)}else F+=l(65533)}}return F}function ue(C){let F="";for(let I=0;I<C.length;I++){if(C[I]==="%"&&I+2<C.length){const _=C.slice(I+1,I+3);if(i(_)){F+="%"+_.toUpperCase(),I+=2;continue}}F+=escape(C[I])}return F}function K(C){const F=[];if(C.userinfo!==void 0&&(F.push(J(C.userinfo)),F.push("@")),C.host!==void 0){let I=C.host;if(!e(I)){let _=g(I);_.isIPV6!==!0&&_.isIPVFuture!==!0&&(I=T(I,!0),_=g(I)),_.isIPV6===!0||_.isIPVFuture===!0?I=`[${_.escapedHost}]`:I=A(I,!1)}F.push(I)}if(typeof C.port=="number"||typeof C.port=="string"){const I=String(C.port);if(!t(I))throw new TypeError("URI port is malformed.");F.push(":"),F.push(I)}return F.length?F.join(""):void 0}return ja={nonSimpleDomain:y,recomposeAuthority:K,reescapeHostDelimiters:A,normalizePercentEncoding:T,normalizePathEncoding:O,serializePathEncoding:q,normalizeQueryFragmentEncoding:Y,encodeUserinfo:J,encodeQuery:re,encodeFragment:ne,escapePreservingEscapes:ue,removeDotSegments:M,removeDotSegmentsRelative:v,isIPv4:e,isUUID:n,normalizeIPv6:g,stringArrayToHexStripped:d},ja}var qa,kl;function $y(){if(kl)return qa;kl=1;const{isUUID:n}=Md(),e=/^([\da-z][\d\-a-z]{0,31}):((?:[\w!$'()*+,\-./:;=@]|%[\da-f]{2})+)$/iu,t=["http","https","ws","wss","urn","urn:uuid"];function i(v){return t.indexOf(v)!==-1}function r(v){return v.secure===!0?!0:v.secure===!1?!1:v.scheme?v.scheme.length===3&&(v.scheme[0]==="w"||v.scheme[0]==="W")&&(v.scheme[1]==="s"||v.scheme[1]==="S")&&(v.scheme[2]==="s"||v.scheme[2]==="S"):!1}function s(v){return v.host||(v.error=v.error||"HTTP URIs must have a host."),v}function a(v){const E=String(v.scheme).toLowerCase()==="https";return(v.port===(E?443:80)||v.port==="")&&(v.port=void 0),v.path||(v.path="/"),v}function o(v){return v.secure=r(v),v.resourceName=(v.path||"/")+(v.query?"?"+v.query:""),v.path=void 0,v.query=void 0,v}function c(v){if((v.port===(r(v)?443:80)||v.port==="")&&(v.port=void 0),typeof v.secure=="boolean"&&(v.scheme=v.secure?"wss":"ws",v.secure=void 0),v.resourceName){const E=v.resourceName.indexOf("?"),w=E===-1?v.resourceName:v.resourceName.slice(0,E);v.path=w&&w!=="/"?w:void 0,v.query=E===-1?void 0:v.resourceName.slice(E+1),v.resourceName=void 0}return v.fragment=void 0,v}function l(v,E){if(!v.path)return v.error="URN can not be parsed",v;const w=v.path.match(e);if(w&&w[0]===v.path){const L=E.scheme||v.scheme||"urn";v.nid=w[1].toLowerCase(),v.nss=w[2];const A=`${L}:${E.nid||v.nid}`,T=M(A);v.path=void 0,T&&(v=T.parse(v,E))}else v.error=v.error||"URN can not be parsed.";return v}function d(v,E){if(v.nid===void 0)throw new Error("URN without nid cannot be serialized");const w=E.scheme||v.scheme||"urn",L=v.nid.toLowerCase(),A=`${w}:${E.nid||L}`,T=M(A);T&&(v=T.serialize(v,E));const O=v,q=v.nss;return O.path=`${L||E.nid}:${q}`,E.skipEscape=!0,O}function f(v,E){const w=v;return w.uuid=w.nss,w.nss=void 0,!E.tolerant&&(!w.uuid||!n(w.uuid))&&(w.error=w.error||"UUID is not valid."),w}function p(v){const E=v;return E.nss=(v.uuid||"").toLowerCase(),E}const m={scheme:"http",domainHost:!0,parse:s,serialize:a},y={scheme:"https",domainHost:m.domainHost,parse:s,serialize:a},b={scheme:"ws",domainHost:!0,parse:o,serialize:c},h={scheme:"wss",domainHost:b.domainHost,parse:b.parse,serialize:b.serialize},S={http:m,https:y,ws:b,wss:h,urn:{scheme:"urn",parse:l,serialize:d,skipNormalize:!0},"urn:uuid":{scheme:"urn:uuid",parse:f,serialize:p,skipNormalize:!0}};Object.setPrototypeOf(S,null);function M(v){return v&&(S[v]||S[v.toLowerCase()])||void 0}return qa={wsIsSecure:r,SCHEMES:S,isValidSchemeName:i,getSchemeHandler:M},qa}var Bl;function Vy(){if(Bl)return rr.exports;Bl=1;const{normalizeIPv6:n,removeDotSegments:e,removeDotSegmentsRelative:t,recomposeAuthority:i,normalizePercentEncoding:r,normalizePathEncoding:s,serializePathEncoding:a,normalizeQueryFragmentEncoding:o,encodeQuery:c,encodeFragment:l,reescapeHostDelimiters:d,isIPv4:f,nonSimpleDomain:p}=Md(),{SCHEMES:m,getSchemeHandler:y}=$y(),b=/^[A-Za-z][A-Za-z0-9+.-]*$/u,h="URI scheme is malformed.",u="URI host is malformed.",g=/[\0-\x20"#/:<>?@[\\\]^`{|}\x7F]/u;function S(x){const D=String(x);if(!b.test(D))throw new TypeError(h);return D}function M(x,D){return typeof x=="string"?x=C(x,D):typeof x=="object"&&(x=K(L(x,D),D)),x}function v(x,D,k){const B=k?Object.assign({scheme:"null"},k):{scheme:"null"},{parsed:Z,malformedAuthorityOrPort:de,malformedPercentEncoding:z,malformedSchemeSpecific:$,malformedHost:te,malformedScheme:N}=ue(x,B),{parsed:he,malformedAuthorityOrPort:_e,malformedPercentEncoding:Pe,malformedSchemeSpecific:ge,malformedHost:Ne,malformedScheme:me}=ue(D,B);if(de||_e||z||Pe||$||ge||te||Ne||N||me)throw new Error(Z.error||he.error||"URI is malformed.");const U=E(Z,he,B,!0),R=y(k&&k.scheme||U.scheme),W=U.host,se=W!==void 0&&W!==""&&(f(W)||n(W).isIPV6);if(oe(U,k||{},R,se))throw new Error(u);ne(U,k||{},R,se);const le=W&&W.indexOf("%")!==-1&&!new RegExp("\\P{ASCII}","u").test(W);if(U.error&&!le)throw new Error(U.error);return B.skipEscape=!0,L(U,B)}function E(x,D,k,B){const Z={};if(B||(x=K(L(x,k),k),D=K(L(D,k),k)),k=k||{},!k.tolerant&&D.scheme)Z.scheme=D.scheme,Z.userinfo=D.userinfo,Z.host=D.host,Z.port=D.port,Z.path=e(D.path||""),Z.query=D.query;else{if(D.userinfo!==void 0||D.host!==void 0||D.port!==void 0)Z.userinfo=D.userinfo,Z.host=D.host,Z.port=D.port,Z.path=e(D.path||""),Z.query=D.query;else{if(!D.path)Z.path=x.path,D.query!==void 0?Z.query=D.query:Z.query=x.query;else{if(D.path[0]==="/")Z.path=e(D.path);else{const de=x.userinfo!==void 0||x.host!==void 0||x.port!==void 0;de&&!x.path?Z.path="/"+D.path:x.path?Z.path=x.path.slice(0,x.path.lastIndexOf("/")+1)+D.path:Z.path=D.path,Z.path=x.scheme===void 0&&!de&&Z.path[0]!=="/"?t(Z.path):e(Z.path)}Z.query=D.query}Z.userinfo=x.userinfo,Z.host=x.host,Z.port=x.port}Z.scheme=x.scheme}return Z.fragment=D.fragment,Z}function w(x,D,k){const B=I(x,k),Z=I(D,k);return B!==void 0&&Z!==void 0&&B===Z}function L(x,D){const k={host:x.host,scheme:x.scheme,userinfo:x.userinfo,port:x.port,path:x.path,query:x.query,nid:x.nid,nss:x.nss,uuid:x.uuid,fragment:x.fragment,reference:x.reference,resourceName:x.resourceName,secure:x.secure,error:""},B=Object.assign({},D),Z=[];k.scheme&&(k.scheme=S(k.scheme));const de=y(B.scheme||k.scheme);de&&de.serialize&&de.serialize(k,B);const z=k.userinfo!==void 0||k.host!==void 0||k.port!==void 0,$=(k.scheme===void 0||B.reference==="suffix")&&!z,te=!B.skipEscape&&$;k.path!==void 0&&(B.skipEscape?k.path=r(k.path):k.path=a(k.path,te)),B.reference!=="suffix"&&k.scheme&&(k.scheme=S(k.scheme),Z.push(k.scheme,":"));const N=i(k);if(N!==void 0&&(B.reference!=="suffix"&&Z.push("//"),Z.push(N),k.path&&k.path[0]!=="/"&&Z.push("/")),k.path!==void 0){let he=k.path;!B.absolutePath&&(!de||!de.absolutePath)&&(he=$&&he[0]!=="/"?t(he):e(he)),$&&(he=a(he,!0)),N===void 0&&he[0]==="/"&&he[1]==="/"&&(he="/%2F"+he.slice(2)),Z.push(he)}return k.query!==void 0&&Z.push("?",c(k.query)),k.fragment!==void 0&&Z.push("#",l(k.fragment)),Z.join("")}const A=/^(?:([^#/:?]+):)?(?:\/\/((?:([^#/?@]*)@)?(\[[^#/?\]]+\]|[^#/:?]*)(?::(\d*))?))?([^#?]*)(?:\?([^#]*))?(?:#((?:.|[\n\r])*))?/u,T=/^(?:[^#/:?]+:)?\/\/([^/?#]*)/,O=/^(?:[^#/:?]+:)?([/\\\t\n\r]*)/;function q(x,D){if(D[2]!==void 0&&x.path&&x.path[0]!=="/")return'URI path must start with "/" when authority is present.';if(typeof x.port=="number"&&(x.port<0||x.port>65535))return"URI port is malformed."}function V(x){if(x===void 0)return!1;let D=x.indexOf("%");for(;D!==-1;){if(D+2>=x.length||!/^[\da-f]{2}$/iu.test(x.slice(D+1,D+3)))return!0;D=x.indexOf("%",D+3)}return!1}function J(x){return x[0]==="["&&x[x.length-1]==="]"}function re(x){const D=x[4];return V(x[3])||D!==void 0&&!J(D)&&V(D)||V(x[6])||V(x[7])||V(x[8])}function ne(x,D,k,B){if(oe(x,D,k,B))return x.error=x.error||u,!0;if(!D.unicodeSupport&&(!k||!k.unicodeSupport)&&x.host&&!J(x.host)&&(D.domainHost||k&&k.domainHost)&&B===!1&&p(x.host)){let Z;try{Z=new URL("http://"+x.host)}catch(de){return x.error=x.error||"Host's domain name can not be converted to ASCII: "+de,!0}if(!Y(Z))return x.error=x.error||u,!0;x.host=Z.hostname}return!1}function oe(x,D,k,B){return!!(x.host&&B===!1&&!J(x.host)&&(D.domainHost||k&&k.domainHost)&&g.test(x.host))}function Y(x){return x.username===""&&x.password===""&&x.port===""&&x.pathname==="/"&&x.search===""&&x.hash===""&&x.hostname!==""}function ue(x,D){const k=Object.assign({},D),B={scheme:void 0,userinfo:void 0,host:"",port:void 0,path:"",query:void 0,fragment:void 0};let Z=!1,de=!1,z=!1,$=!1,te=!1,N=!1,he=!1;k.reference==="suffix"&&(k.scheme?x=k.scheme+":"+x:x="//"+x);const _e=x.match(T);_e!==null&&_e[1].indexOf("\\")!==-1&&(B.error="URI authority must not contain a literal backslash.",Z=!0);const Pe=x.match(O);if(Pe!==null){const Ne=Pe[1],me=Ne.replace(/[\t\n\r]/g,"");me.length>=2&&(me.slice(0,2)!=="//"?(B.error=B.error||"URI authority must not contain a literal backslash.",Z=!0):Ne.length!==me.length&&(B.error=B.error||"URI authority introducer must not contain whitespace.",Z=!0))}const ge=x.match(A);if(ge){B.scheme=ge[1],B.userinfo=ge[3],B.host=ge[4],B.port=parseInt(ge[5],10),B.path=ge[6]||"",B.query=ge[7],B.fragment=ge[8],B.scheme!==void 0&&(b.test(B.scheme)?B.scheme=B.scheme.toLowerCase():(B.error=B.error||h,N=!0)),de=re(ge),de&&(B.error=B.error||"URI contains malformed percent-encoding."),isNaN(B.port)&&(B.port=ge[5]);const Ne=q(B,ge);if(Ne!==void 0&&(B.error=B.error||Ne,Z=!0),B.host)if(f(B.host)===!1){const R=J(B.host),W=B.host.indexOf("[")!==-1||B.host.indexOf("]")!==-1,se=n(B.host);he=se.isIPV6||se.isIPVFuture===!0,te=W&&(!R||se.error===!0),B.host=he?se.host:se.host.toLowerCase(),te&&(B.error=B.error||u,Z=!0)}else he=!0;B.scheme===void 0&&B.userinfo===void 0&&B.host===void 0&&B.port===void 0&&B.query===void 0&&!B.path?B.reference="same-document":B.scheme===void 0?B.reference="relative":B.fragment===void 0?B.reference="absolute":B.reference="uri",k.reference&&k.reference!=="suffix"&&k.reference!==B.reference&&(B.error=B.error||"URI is not a "+k.reference+" reference.");const me=y(k.scheme||B.scheme);if(te||($=ne(B,k,me,he)),x.indexOf("%")!==-1&&B.host!==void 0&&!te){let U=he?B.host:r(B.host,!0);he||(U=r(U.toLowerCase())),B.host=he||k.scheme!=="null"?d(U,he):U}(!me||me&&!me.skipNormalize)&&(B.path&&(B.path=s(B.path)),B.query&&(B.query=o(B.query)),B.fragment&&(B.fragment=o(B.fragment))),me&&me.parse&&(me.parse(B,k),me===m.urn&&B.nid===void 0&&(z=!0))}else B.error=B.error||"URI can not be parsed.";return{parsed:B,malformedAuthorityOrPort:Z,malformedPercentEncoding:de,malformedSchemeSpecific:z,malformedHost:$,malformedScheme:N}}function K(x,D){return ue(x,D).parsed}function C(x,D){return F(x,D).normalized}function F(x,D){const{parsed:k,malformedAuthorityOrPort:B,malformedPercentEncoding:Z,malformedSchemeSpecific:de,malformedHost:z,malformedScheme:$}=ue(x,D);return{normalized:B||Z||de||z||$?x:L(k,D),malformedAuthorityOrPort:B,malformedPercentEncoding:Z,malformedSchemeSpecific:de,malformedHost:z,malformedScheme:$}}function I(x,D){if(typeof x!="string"&&typeof x!="object")return;let k;try{k=typeof x=="string"?x:L(x,D)}catch{return}const{normalized:B,malformedAuthorityOrPort:Z,malformedPercentEncoding:de,malformedSchemeSpecific:z,malformedHost:$,malformedScheme:te}=F(k,D);return Z||de||z||$||te?void 0:B}const _={SCHEMES:m,normalize:M,resolve:v,resolveComponent:E,equal:w,serialize:L,parse:K};return rr.exports=_,rr.exports.default=_,rr.exports.fastUri=_,rr.exports}var zl;function Hy(){if(zl)return Kr;zl=1,Object.defineProperty(Kr,"__esModule",{value:!0});const n=Vy();return n.code='require("ajv/dist/runtime/uri").default',Kr.default=n,Kr}var $l;function Gy(){return $l||($l=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.CodeGen=n.Name=n.nil=n.stringify=n.str=n._=n.KeywordCxt=void 0;var e=Js();Object.defineProperty(n,"KeywordCxt",{enumerable:!0,get:function(){return e.KeywordCxt}});var t=We();Object.defineProperty(n,"_",{enumerable:!0,get:function(){return t._}}),Object.defineProperty(n,"str",{enumerable:!0,get:function(){return t.str}}),Object.defineProperty(n,"stringify",{enumerable:!0,get:function(){return t.stringify}}),Object.defineProperty(n,"nil",{enumerable:!0,get:function(){return t.nil}}),Object.defineProperty(n,"Name",{enumerable:!0,get:function(){return t.Name}}),Object.defineProperty(n,"CodeGen",{enumerable:!0,get:function(){return t.CodeGen}});const i=ec(),r=Qs(),s=xd(),a=tc(),o=We(),c=Zs(),l=Gs(),d=Je(),f=zy,p=Hy(),m=(K,C)=>new RegExp(K,C);m.code="new RegExp";const y=["removeAdditional","useDefaults","coerceTypes"],b=new Set(["validate","serialize","parse","wrapper","root","schema","keyword","pattern","formats","validate$data","func","obj","Error"]),h={errorDataPath:"",format:"`validateFormats: false` can be used instead.",nullable:'"nullable" keyword is supported by default.',jsonPointers:"Deprecated jsPropertySyntax can be used instead.",extendRefs:"Deprecated ignoreKeywordsWithRef can be used instead.",missingRefs:"Pass empty schema with $id that should be ignored to ajv.addSchema.",processCode:"Use option `code: {process: (code, schemaEnv: object) => string}`",sourceCode:"Use option `code: {source: true}`",strictDefaults:"It is default now, see option `strict`.",strictKeywords:"It is default now, see option `strict`.",uniqueItems:'"uniqueItems" keyword is always validated.',unknownFormats:"Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",cache:"Map is used as cache, schema object as key.",serialize:"Map is used as cache, schema object as key.",ajvErrors:"It is default now."},u={ignoreKeywordsWithRef:"",jsPropertySyntax:"",unicode:'"minLength"/"maxLength" account for unicode characters by default.'},g=200;function S(K){var C,F,I,_,x,D,k,B,Z,de,z,$,te,N,he,_e,Pe,ge,Ne,me,U,R,W,se,le;const ae=K.strict,Ce=(C=K.code)===null||C===void 0?void 0:C.optimize,ve=Ce===!0||Ce===void 0?1:Ce||0,Ee=(I=(F=K.code)===null||F===void 0?void 0:F.regExp)!==null&&I!==void 0?I:m,je=(_=K.uriResolver)!==null&&_!==void 0?_:p.default;return{strictSchema:(D=(x=K.strictSchema)!==null&&x!==void 0?x:ae)!==null&&D!==void 0?D:!0,strictNumbers:(B=(k=K.strictNumbers)!==null&&k!==void 0?k:ae)!==null&&B!==void 0?B:!0,strictTypes:(de=(Z=K.strictTypes)!==null&&Z!==void 0?Z:ae)!==null&&de!==void 0?de:"log",strictTuples:($=(z=K.strictTuples)!==null&&z!==void 0?z:ae)!==null&&$!==void 0?$:"log",strictRequired:(N=(te=K.strictRequired)!==null&&te!==void 0?te:ae)!==null&&N!==void 0?N:!1,code:K.code?{...K.code,optimize:ve,regExp:Ee}:{optimize:ve,regExp:Ee},loopRequired:(he=K.loopRequired)!==null&&he!==void 0?he:g,loopEnum:(_e=K.loopEnum)!==null&&_e!==void 0?_e:g,meta:(Pe=K.meta)!==null&&Pe!==void 0?Pe:!0,messages:(ge=K.messages)!==null&&ge!==void 0?ge:!0,inlineRefs:(Ne=K.inlineRefs)!==null&&Ne!==void 0?Ne:!0,schemaId:(me=K.schemaId)!==null&&me!==void 0?me:"$id",addUsedSchema:(U=K.addUsedSchema)!==null&&U!==void 0?U:!0,validateSchema:(R=K.validateSchema)!==null&&R!==void 0?R:!0,validateFormats:(W=K.validateFormats)!==null&&W!==void 0?W:!0,unicodeRegExp:(se=K.unicodeRegExp)!==null&&se!==void 0?se:!0,int32range:(le=K.int32range)!==null&&le!==void 0?le:!0,uriResolver:je}}class M{constructor(C={}){this.schemas={},this.refs={},this.formats={},this._compilations=new Set,this._loading={},this._cache=new Map,C=this.opts={...C,...S(C)};const{es5:F,lines:I}=this.opts.code;this.scope=new o.ValueScope({scope:{},prefixes:b,es5:F,lines:I}),this.logger=q(C.logger);const _=C.validateFormats;C.validateFormats=!1,this.RULES=(0,s.getRules)(),v.call(this,h,C,"NOT SUPPORTED"),v.call(this,u,C,"DEPRECATED","warn"),this._metaOpts=T.call(this),C.formats&&L.call(this),this._addVocabularies(),this._addDefaultMetaSchema(),C.keywords&&A.call(this,C.keywords),typeof C.meta=="object"&&this.addMetaSchema(C.meta),w.call(this),C.validateFormats=_}_addVocabularies(){this.addKeyword("$async")}_addDefaultMetaSchema(){const{$data:C,meta:F,schemaId:I}=this.opts;let _=f;I==="id"&&(_={...f},_.id=_.$id,delete _.$id),F&&C&&this.addMetaSchema(_,_[I],!1)}defaultMeta(){const{meta:C,schemaId:F}=this.opts;return this.opts.defaultMeta=typeof C=="object"?C[F]||C:void 0}validate(C,F){let I;if(typeof C=="string"){if(I=this.getSchema(C),!I)throw new Error(`no schema with key or ref "${C}"`)}else I=this.compile(C);const _=I(F);return"$async"in I||(this.errors=I.errors),_}compile(C,F){const I=this._addSchema(C,F);return I.validate||this._compileSchemaEnv(I)}compileAsync(C,F){if(typeof this.opts.loadSchema!="function")throw new Error("options.loadSchema should be a function");const{loadSchema:I}=this.opts;return _.call(this,C,F);async function _(de,z){await x.call(this,de.$schema);const $=this._addSchema(de,z);return $.validate||D.call(this,$)}async function x(de){de&&!this.getSchema(de)&&await _.call(this,{$ref:de},!0)}async function D(de){try{return this._compileSchemaEnv(de)}catch(z){if(!(z instanceof r.default))throw z;return k.call(this,z),await B.call(this,z.missingSchema),D.call(this,de)}}function k({missingSchema:de,missingRef:z}){if(this.refs[de])throw new Error(`AnySchema ${de} is loaded but ${z} cannot be resolved`)}async function B(de){const z=await Z.call(this,de);this.refs[de]||await x.call(this,z.$schema),this.refs[de]||this.addSchema(z,de,F)}async function Z(de){const z=this._loading[de];if(z)return z;try{return await(this._loading[de]=I(de))}finally{delete this._loading[de]}}}addSchema(C,F,I,_=this.opts.validateSchema){if(Array.isArray(C)){for(const D of C)this.addSchema(D,void 0,I,_);return this}let x;if(typeof C=="object"){const{schemaId:D}=this.opts;if(x=C[D],x!==void 0&&typeof x!="string")throw new Error(`schema ${D} must be string`)}return F=(0,c.normalizeId)(F||x),this._checkUnique(F),this.schemas[F]=this._addSchema(C,I,F,_,!0),this}addMetaSchema(C,F,I=this.opts.validateSchema){return this.addSchema(C,F,!0,I),this}validateSchema(C,F){if(typeof C=="boolean")return!0;let I;if(I=C.$schema,I!==void 0&&typeof I!="string")throw new Error("$schema must be a string");if(I=I||this.opts.defaultMeta||this.defaultMeta(),!I)return this.logger.warn("meta-schema not available"),this.errors=null,!0;const _=this.validate(I,C);if(!_&&F){const x="schema is invalid: "+this.errorsText();if(this.opts.validateSchema==="log")this.logger.error(x);else throw new Error(x)}return _}getSchema(C){let F;for(;typeof(F=E.call(this,C))=="string";)C=F;if(F===void 0){const{schemaId:I}=this.opts,_=new a.SchemaEnv({schema:{},schemaId:I});if(F=a.resolveSchema.call(this,_,C),!F)return;this.refs[C]=F}return F.validate||this._compileSchemaEnv(F)}removeSchema(C){if(C instanceof RegExp)return this._removeAllSchemas(this.schemas,C),this._removeAllSchemas(this.refs,C),this;switch(typeof C){case"undefined":return this._removeAllSchemas(this.schemas),this._removeAllSchemas(this.refs),this._cache.clear(),this;case"string":{const F=E.call(this,C);return typeof F=="object"&&this._cache.delete(F.schema),delete this.schemas[C],delete this.refs[C],this}case"object":{const F=C;this._cache.delete(F);let I=C[this.opts.schemaId];return I&&(I=(0,c.normalizeId)(I),delete this.schemas[I],delete this.refs[I]),this}default:throw new Error("ajv.removeSchema: invalid parameter")}}addVocabulary(C){for(const F of C)this.addKeyword(F);return this}addKeyword(C,F){let I;if(typeof C=="string")I=C,typeof F=="object"&&(this.logger.warn("these parameters are deprecated, see docs for addKeyword"),F.keyword=I);else if(typeof C=="object"&&F===void 0){if(F=C,I=F.keyword,Array.isArray(I)&&!I.length)throw new Error("addKeywords: keyword must be string or non-empty array")}else throw new Error("invalid addKeywords parameters");if(J.call(this,I,F),!F)return(0,d.eachItem)(I,x=>re.call(this,x)),this;oe.call(this,F);const _={...F,type:(0,l.getJSONTypes)(F.type),schemaType:(0,l.getJSONTypes)(F.schemaType)};return(0,d.eachItem)(I,_.type.length===0?x=>re.call(this,x,_):x=>_.type.forEach(D=>re.call(this,x,_,D))),this}getKeyword(C){const F=this.RULES.all[C];return typeof F=="object"?F.definition:!!F}removeKeyword(C){const{RULES:F}=this;delete F.keywords[C],delete F.all[C];for(const I of F.rules){const _=I.rules.findIndex(x=>x.keyword===C);_>=0&&I.rules.splice(_,1)}return this}addFormat(C,F){return typeof F=="string"&&(F=new RegExp(F)),this.formats[C]=F,this}errorsText(C=this.errors,{separator:F=", ",dataVar:I="data"}={}){return!C||C.length===0?"No errors":C.map(_=>`${I}${_.instancePath} ${_.message}`).reduce((_,x)=>_+F+x)}$dataMetaSchema(C,F){const I=this.RULES.all;C=JSON.parse(JSON.stringify(C));for(const _ of F){const x=_.split("/").slice(1);let D=C;for(const k of x)D=D[k];for(const k in I){const B=I[k];if(typeof B!="object")continue;const{$data:Z}=B.definition,de=D[k];Z&&de&&(D[k]=ue(de))}}return C}_removeAllSchemas(C,F){for(const I in C){const _=C[I];(!F||F.test(I))&&(typeof _=="string"?delete C[I]:_&&!_.meta&&(this._cache.delete(_.schema),delete C[I]))}}_addSchema(C,F,I,_=this.opts.validateSchema,x=this.opts.addUsedSchema){let D;const{schemaId:k}=this.opts;if(typeof C=="object")D=C[k];else{if(this.opts.jtd)throw new Error("schema must be object");if(typeof C!="boolean")throw new Error("schema must be object or boolean")}let B=this._cache.get(C);if(B!==void 0)return B;I=(0,c.normalizeId)(D||I);const Z=c.getSchemaRefs.call(this,C,I);return B=new a.SchemaEnv({schema:C,schemaId:k,meta:F,baseId:I,localRefs:Z}),this._cache.set(B.schema,B),x&&!I.startsWith("#")&&(I&&this._checkUnique(I),this.refs[I]=B),_&&this.validateSchema(C,!0),B}_checkUnique(C){if(this.schemas[C]||this.refs[C])throw new Error(`schema with key or id "${C}" already exists`)}_compileSchemaEnv(C){if(C.meta?this._compileMetaSchema(C):a.compileSchema.call(this,C),!C.validate)throw new Error("ajv implementation error");return C.validate}_compileMetaSchema(C){const F=this.opts;this.opts=this._metaOpts;try{a.compileSchema.call(this,C)}finally{this.opts=F}}}M.ValidationError=i.default,M.MissingRefError=r.default,n.default=M;function v(K,C,F,I="error"){for(const _ in K){const x=_;x in C&&this.logger[I](`${F}: option ${_}. ${K[x]}`)}}function E(K){return K=(0,c.normalizeId)(K),this.schemas[K]||this.refs[K]}function w(){const K=this.opts.schemas;if(K)if(Array.isArray(K))this.addSchema(K);else for(const C in K)this.addSchema(K[C],C)}function L(){for(const K in this.opts.formats){const C=this.opts.formats[K];C&&this.addFormat(K,C)}}function A(K){if(Array.isArray(K)){this.addVocabulary(K);return}this.logger.warn("keywords option as map is deprecated, pass array");for(const C in K){const F=K[C];F.keyword||(F.keyword=C),this.addKeyword(F)}}function T(){const K={...this.opts};for(const C of y)delete K[C];return K}const O={log(){},warn(){},error(){}};function q(K){if(K===!1)return O;if(K===void 0)return console;if(K.log&&K.warn&&K.error)return K;throw new Error("logger must implement log, warn and error methods")}const V=/^[a-z_$][a-z0-9_$:-]*$/i;function J(K,C){const{RULES:F}=this;if((0,d.eachItem)(K,I=>{if(F.keywords[I])throw new Error(`Keyword ${I} is already defined`);if(!V.test(I))throw new Error(`Keyword ${I} has invalid name`)}),!!C&&C.$data&&!("code"in C||"validate"in C))throw new Error('$data keyword must have "code" or "validate" function')}function re(K,C,F){var I;const _=C==null?void 0:C.post;if(F&&_)throw new Error('keyword with "post" flag cannot have "type"');const{RULES:x}=this;let D=_?x.post:x.rules.find(({type:B})=>B===F);if(D||(D={type:F,rules:[]},x.rules.push(D)),x.keywords[K]=!0,!C)return;const k={keyword:K,definition:{...C,type:(0,l.getJSONTypes)(C.type),schemaType:(0,l.getJSONTypes)(C.schemaType)}};C.before?ne.call(this,D,k,C.before):D.rules.push(k),x.all[K]=k,(I=C.implements)===null||I===void 0||I.forEach(B=>this.addKeyword(B))}function ne(K,C,F){const I=K.rules.findIndex(_=>_.keyword===F);I>=0?K.rules.splice(I,0,C):(K.rules.push(C),this.logger.warn(`rule ${F} is not defined`))}function oe(K){let{metaSchema:C}=K;C!==void 0&&(K.$data&&this.opts.$data&&(C=ue(C)),K.validateSchema=this.compile(C,!0))}const Y={$ref:"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"};function ue(K){return{anyOf:[K,Y]}}})(Ba)),Ba}var Zr={},Jr={},Qr={},Vl;function Wy(){if(Vl)return Qr;Vl=1,Object.defineProperty(Qr,"__esModule",{value:!0});const n={keyword:"id",code(){throw new Error('NOT SUPPORTED: keyword "id", use "$id" for schema ID')}};return Qr.default=n,Qr}var Fn={},Hl;function jy(){if(Hl)return Fn;Hl=1,Object.defineProperty(Fn,"__esModule",{value:!0}),Fn.callRef=Fn.getValidate=void 0;const n=Qs(),e=an(),t=We(),i=Gn(),r=tc(),s=Je(),a={keyword:"$ref",schemaType:"string",code(l){const{gen:d,schema:f,it:p}=l,{baseId:m,schemaEnv:y,validateName:b,opts:h,self:u}=p,{root:g}=y;if((f==="#"||f==="#/")&&m===g.baseId)return M();const S=r.resolveRef.call(u,g,m,f);if(S===void 0)throw new n.default(p.opts.uriResolver,m,f);if(S instanceof r.SchemaEnv)return v(S);return E(S);function M(){if(y===g)return c(l,b,y,y.$async);const w=d.scopeValue("root",{ref:g});return c(l,(0,t._)`${w}.validate`,g,g.$async)}function v(w){const L=o(l,w);c(l,L,w,w.$async)}function E(w){const L=d.scopeValue("schema",h.code.source===!0?{ref:w,code:(0,t.stringify)(w)}:{ref:w}),A=d.name("valid"),T=l.subschema({schema:w,dataTypes:[],schemaPath:t.nil,topSchemaRef:L,errSchemaPath:f},A);l.mergeEvaluated(T),l.ok(A)}}};function o(l,d){const{gen:f}=l;return d.validate?f.scopeValue("validate",{ref:d.validate}):(0,t._)`${f.scopeValue("wrapper",{ref:d})}.validate`}Fn.getValidate=o;function c(l,d,f,p){const{gen:m,it:y}=l,{allErrors:b,schemaEnv:h,opts:u}=y,g=u.passContext?i.default.this:t.nil;p?S():M();function S(){if(!h.$async)throw new Error("async schema referenced by sync schema");const w=m.let("valid");m.try(()=>{m.code((0,t._)`await ${(0,e.callValidateCode)(l,d,g)}`),E(d),b||m.assign(w,!0)},L=>{m.if((0,t._)`!(${L} instanceof ${y.ValidationError})`,()=>m.throw(L)),v(L),b||m.assign(w,!1)}),l.ok(w)}function M(){l.result((0,e.callValidateCode)(l,d,g),()=>E(d),()=>v(d))}function v(w){const L=(0,t._)`${w}.errors`;m.assign(i.default.vErrors,(0,t._)`${i.default.vErrors} === null ? ${L} : ${i.default.vErrors}.concat(${L})`),m.assign(i.default.errors,(0,t._)`${i.default.vErrors}.length`)}function E(w){var L;if(!y.opts.unevaluated)return;const A=(L=f==null?void 0:f.validate)===null||L===void 0?void 0:L.evaluated;if(y.props!==!0)if(A&&!A.dynamicProps)A.props!==void 0&&(y.props=s.mergeEvaluated.props(m,A.props,y.props));else{const T=m.var("props",(0,t._)`${w}.evaluated.props`);y.props=s.mergeEvaluated.props(m,T,y.props,t.Name)}if(y.items!==!0)if(A&&!A.dynamicItems)A.items!==void 0&&(y.items=s.mergeEvaluated.items(m,A.items,y.items));else{const T=m.var("items",(0,t._)`${w}.evaluated.items`);y.items=s.mergeEvaluated.items(m,T,y.items,t.Name)}}}return Fn.callRef=c,Fn.default=a,Fn}var Gl;function qy(){if(Gl)return Jr;Gl=1,Object.defineProperty(Jr,"__esModule",{value:!0});const n=Wy(),e=jy(),t=["$schema","$id","$defs","$vocabulary",{keyword:"$comment"},"definitions",n.default,e.default];return Jr.default=t,Jr}var es={},ts={},Wl;function Xy(){if(Wl)return ts;Wl=1,Object.defineProperty(ts,"__esModule",{value:!0});const n=We(),e=n.operators,t={maximum:{okStr:"<=",ok:e.LTE,fail:e.GT},minimum:{okStr:">=",ok:e.GTE,fail:e.LT},exclusiveMaximum:{okStr:"<",ok:e.LT,fail:e.GTE},exclusiveMinimum:{okStr:">",ok:e.GT,fail:e.LTE}},i={message:({keyword:s,schemaCode:a})=>(0,n.str)`must be ${t[s].okStr} ${a}`,params:({keyword:s,schemaCode:a})=>(0,n._)`{comparison: ${t[s].okStr}, limit: ${a}}`},r={keyword:Object.keys(t),type:"number",schemaType:"number",$data:!0,error:i,code(s){const{keyword:a,data:o,schemaCode:c}=s;s.fail$data((0,n._)`${o} ${t[a].fail} ${c} || isNaN(${o})`)}};return ts.default=r,ts}var ns={},jl;function Yy(){if(jl)return ns;jl=1,Object.defineProperty(ns,"__esModule",{value:!0});const n=We(),t={keyword:"multipleOf",type:"number",schemaType:"number",$data:!0,error:{message:({schemaCode:i})=>(0,n.str)`must be multiple of ${i}`,params:({schemaCode:i})=>(0,n._)`{multipleOf: ${i}}`},code(i){const{gen:r,data:s,schemaCode:a,it:o}=i,c=o.opts.multipleOfPrecision,l=r.let("res"),d=c?(0,n._)`Math.abs(Math.round(${l}) - ${l}) > 1e-${c}`:(0,n._)`${l} !== parseInt(${l})`;i.fail$data((0,n._)`(${a} === 0 || (${l} = ${s}/${a}, ${d}))`)}};return ns.default=t,ns}var is={},rs={},ql;function Ky(){if(ql)return rs;ql=1,Object.defineProperty(rs,"__esModule",{value:!0});function n(e){const t=e.length;let i=0,r=0,s;for(;r<t;)i++,s=e.charCodeAt(r++),s>=55296&&s<=56319&&r<t&&(s=e.charCodeAt(r),(s&64512)===56320&&r++);return i}return rs.default=n,n.code='require("ajv/dist/runtime/ucs2length").default',rs}var Xl;function Zy(){if(Xl)return is;Xl=1,Object.defineProperty(is,"__esModule",{value:!0});const n=We(),e=Je(),t=Ky(),r={keyword:["maxLength","minLength"],type:"string",schemaType:"number",$data:!0,error:{message({keyword:s,schemaCode:a}){const o=s==="maxLength"?"more":"fewer";return(0,n.str)`must NOT have ${o} than ${a} characters`},params:({schemaCode:s})=>(0,n._)`{limit: ${s}}`},code(s){const{keyword:a,data:o,schemaCode:c,it:l}=s,d=a==="maxLength"?n.operators.GT:n.operators.LT,f=l.opts.unicode===!1?(0,n._)`${o}.length`:(0,n._)`${(0,e.useFunc)(s.gen,t.default)}(${o})`;s.fail$data((0,n._)`${f} ${d} ${c}`)}};return is.default=r,is}var ss={},Yl;function Jy(){if(Yl)return ss;Yl=1,Object.defineProperty(ss,"__esModule",{value:!0});const n=an(),e=We(),i={keyword:"pattern",type:"string",schemaType:"string",$data:!0,error:{message:({schemaCode:r})=>(0,e.str)`must match pattern "${r}"`,params:({schemaCode:r})=>(0,e._)`{pattern: ${r}}`},code(r){const{data:s,$data:a,schema:o,schemaCode:c,it:l}=r,d=l.opts.unicodeRegExp?"u":"",f=a?(0,e._)`(new RegExp(${c}, ${d}))`:(0,n.usePattern)(r,o);r.fail$data((0,e._)`!${f}.test(${s})`)}};return ss.default=i,ss}var as={},Kl;function Qy(){if(Kl)return as;Kl=1,Object.defineProperty(as,"__esModule",{value:!0});const n=We(),t={keyword:["maxProperties","minProperties"],type:"object",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){const s=i==="maxProperties"?"more":"fewer";return(0,n.str)`must NOT have ${s} than ${r} properties`},params:({schemaCode:i})=>(0,n._)`{limit: ${i}}`},code(i){const{keyword:r,data:s,schemaCode:a}=i,o=r==="maxProperties"?n.operators.GT:n.operators.LT;i.fail$data((0,n._)`Object.keys(${s}).length ${o} ${a}`)}};return as.default=t,as}var os={},Zl;function ev(){if(Zl)return os;Zl=1,Object.defineProperty(os,"__esModule",{value:!0});const n=an(),e=We(),t=Je(),r={keyword:"required",type:"object",schemaType:"array",$data:!0,error:{message:({params:{missingProperty:s}})=>(0,e.str)`must have required property '${s}'`,params:({params:{missingProperty:s}})=>(0,e._)`{missingProperty: ${s}}`},code(s){const{gen:a,schema:o,schemaCode:c,data:l,$data:d,it:f}=s,{opts:p}=f;if(!d&&o.length===0)return;const m=o.length>=p.loopRequired;if(f.allErrors?y():b(),p.strictRequired){const g=s.parentSchema.properties,{definedProperties:S}=s.it;for(const M of o)if((g==null?void 0:g[M])===void 0&&!S.has(M)){const v=f.schemaEnv.baseId+f.errSchemaPath,E=`required property "${M}" is not defined at "${v}" (strictRequired)`;(0,t.checkStrictMode)(f,E,f.opts.strictRequired)}}function y(){if(m||d)s.block$data(e.nil,h);else for(const g of o)(0,n.checkReportMissingProp)(s,g)}function b(){const g=a.let("missing");if(m||d){const S=a.let("valid",!0);s.block$data(S,()=>u(g,S)),s.ok(S)}else a.if((0,n.checkMissingProp)(s,o,g)),(0,n.reportMissingProp)(s,g),a.else()}function h(){a.forOf("prop",c,g=>{s.setParams({missingProperty:g}),a.if((0,n.noPropertyInData)(a,l,g,p.ownProperties),()=>s.error())})}function u(g,S){s.setParams({missingProperty:g}),a.forOf(g,c,()=>{a.assign(S,(0,n.propertyInData)(a,l,g,p.ownProperties)),a.if((0,e.not)(S),()=>{s.error(),a.break()})},e.nil)}}};return os.default=r,os}var cs={},Jl;function tv(){if(Jl)return cs;Jl=1,Object.defineProperty(cs,"__esModule",{value:!0});const n=We(),t={keyword:["maxItems","minItems"],type:"array",schemaType:"number",$data:!0,error:{message({keyword:i,schemaCode:r}){const s=i==="maxItems"?"more":"fewer";return(0,n.str)`must NOT have ${s} than ${r} items`},params:({schemaCode:i})=>(0,n._)`{limit: ${i}}`},code(i){const{keyword:r,data:s,schemaCode:a}=i,o=r==="maxItems"?n.operators.GT:n.operators.LT;i.fail$data((0,n._)`${s}.length ${o} ${a}`)}};return cs.default=t,cs}var ls={},us={},Ql;function nc(){if(Ql)return us;Ql=1,Object.defineProperty(us,"__esModule",{value:!0});const n=Sd();return n.code='require("ajv/dist/runtime/equal").default',us.default=n,us}var eu;function nv(){if(eu)return ls;eu=1,Object.defineProperty(ls,"__esModule",{value:!0});const n=Gs(),e=We(),t=Je(),i=nc(),s={keyword:"uniqueItems",type:"array",schemaType:"boolean",$data:!0,error:{message:({params:{i:a,j:o}})=>(0,e.str)`must NOT have duplicate items (items ## ${o} and ${a} are identical)`,params:({params:{i:a,j:o}})=>(0,e._)`{i: ${a}, j: ${o}}`},code(a){const{gen:o,data:c,$data:l,schema:d,parentSchema:f,schemaCode:p,it:m}=a;if(!l&&!d)return;const y=o.let("valid"),b=f.items?(0,n.getSchemaTypes)(f.items):[];a.block$data(y,h,(0,e._)`${p} === false`),a.ok(y);function h(){const M=o.let("i",(0,e._)`${c}.length`),v=o.let("j");a.setParams({i:M,j:v}),o.assign(y,!0),o.if((0,e._)`${M} > 1`,()=>(u()?g:S)(M,v))}function u(){return b.length>0&&!b.some(M=>M==="object"||M==="array")}function g(M,v){const E=o.name("item"),w=(0,n.checkDataTypes)(b,E,m.opts.strictNumbers,n.DataType.Wrong),L=o.const("indices",(0,e._)`{}`);o.for((0,e._)`;${M}--;`,()=>{o.let(E,(0,e._)`${c}[${M}]`),o.if(w,(0,e._)`continue`),b.length>1&&o.if((0,e._)`typeof ${E} == "string"`,(0,e._)`${E} += "_"`),o.if((0,e._)`typeof ${L}[${E}] == "number"`,()=>{o.assign(v,(0,e._)`${L}[${E}]`),a.error(),o.assign(y,!1).break()}).code((0,e._)`${L}[${E}] = ${M}`)})}function S(M,v){const E=(0,t.useFunc)(o,i.default),w=o.name("outer");o.label(w).for((0,e._)`;${M}--;`,()=>o.for((0,e._)`${v} = ${M}; ${v}--;`,()=>o.if((0,e._)`${E}(${c}[${M}], ${c}[${v}])`,()=>{a.error(),o.assign(y,!1).break(w)})))}}};return ls.default=s,ls}var ds={},tu;function iv(){if(tu)return ds;tu=1,Object.defineProperty(ds,"__esModule",{value:!0});const n=We(),e=Je(),t=nc(),r={keyword:"const",$data:!0,error:{message:"must be equal to constant",params:({schemaCode:s})=>(0,n._)`{allowedValue: ${s}}`},code(s){const{gen:a,data:o,$data:c,schemaCode:l,schema:d}=s;c||d&&typeof d=="object"?s.fail$data((0,n._)`!${(0,e.useFunc)(a,t.default)}(${o}, ${l})`):s.fail((0,n._)`${d} !== ${o}`)}};return ds.default=r,ds}var hs={},nu;function rv(){if(nu)return hs;nu=1,Object.defineProperty(hs,"__esModule",{value:!0});const n=We(),e=Je(),t=nc(),r={keyword:"enum",schemaType:"array",$data:!0,error:{message:"must be equal to one of the allowed values",params:({schemaCode:s})=>(0,n._)`{allowedValues: ${s}}`},code(s){const{gen:a,data:o,$data:c,schema:l,schemaCode:d,it:f}=s;if(!c&&l.length===0)throw new Error("enum must have non-empty array");const p=l.length>=f.opts.loopEnum;let m;const y=()=>m??(m=(0,e.useFunc)(a,t.default));let b;if(p||c)b=a.let("valid"),s.block$data(b,h);else{if(!Array.isArray(l))throw new Error("ajv implementation error");const g=a.const("vSchema",d);b=(0,n.or)(...l.map((S,M)=>u(g,M)))}s.pass(b);function h(){a.assign(b,!1),a.forOf("v",d,g=>a.if((0,n._)`${y()}(${o}, ${g})`,()=>a.assign(b,!0).break()))}function u(g,S){const M=l[S];return typeof M=="object"&&M!==null?(0,n._)`${y()}(${o}, ${g}[${S}])`:(0,n._)`${o} === ${M}`}}};return hs.default=r,hs}var iu;function sv(){if(iu)return es;iu=1,Object.defineProperty(es,"__esModule",{value:!0});const n=Xy(),e=Yy(),t=Zy(),i=Jy(),r=Qy(),s=ev(),a=tv(),o=nv(),c=iv(),l=rv(),d=[n.default,e.default,t.default,i.default,r.default,s.default,a.default,o.default,{keyword:"type",schemaType:["string","array"]},{keyword:"nullable",schemaType:"boolean"},c.default,l.default];return es.default=d,es}var fs={},Ci={},ru;function Ed(){if(ru)return Ci;ru=1,Object.defineProperty(Ci,"__esModule",{value:!0}),Ci.validateAdditionalItems=void 0;const n=We(),e=Je(),i={keyword:"additionalItems",type:"array",schemaType:["boolean","object"],before:"uniqueItems",error:{message:({params:{len:s}})=>(0,n.str)`must NOT have more than ${s} items`,params:({params:{len:s}})=>(0,n._)`{limit: ${s}}`},code(s){const{parentSchema:a,it:o}=s,{items:c}=a;if(!Array.isArray(c)){(0,e.checkStrictMode)(o,'"additionalItems" is ignored when "items" is not an array of schemas');return}r(s,c)}};function r(s,a){const{gen:o,schema:c,data:l,keyword:d,it:f}=s;f.items=!0;const p=o.const("len",(0,n._)`${l}.length`);if(c===!1)s.setParams({len:a.length}),s.pass((0,n._)`${p} <= ${a.length}`);else if(typeof c=="object"&&!(0,e.alwaysValidSchema)(f,c)){const y=o.var("valid",(0,n._)`${p} <= ${a.length}`);o.if((0,n.not)(y),()=>m(y)),s.ok(y)}function m(y){o.forRange("i",a.length,p,b=>{s.subschema({keyword:d,dataProp:b,dataPropType:e.Type.Num},y),f.allErrors||o.if((0,n.not)(y),()=>o.break())})}}return Ci.validateAdditionalItems=r,Ci.default=i,Ci}var ps={},Pi={},su;function wd(){if(su)return Pi;su=1,Object.defineProperty(Pi,"__esModule",{value:!0}),Pi.validateTuple=void 0;const n=We(),e=Je(),t=an(),i={keyword:"items",type:"array",schemaType:["object","array","boolean"],before:"uniqueItems",code(s){const{schema:a,it:o}=s;if(Array.isArray(a))return r(s,"additionalItems",a);o.items=!0,!(0,e.alwaysValidSchema)(o,a)&&s.ok((0,t.validateArray)(s))}};function r(s,a,o=s.schema){const{gen:c,parentSchema:l,data:d,keyword:f,it:p}=s;b(l),p.opts.unevaluated&&o.length&&p.items!==!0&&(p.items=e.mergeEvaluated.items(c,o.length,p.items));const m=c.name("valid"),y=c.const("len",(0,n._)`${d}.length`);o.forEach((h,u)=>{(0,e.alwaysValidSchema)(p,h)||(c.if((0,n._)`${y} > ${u}`,()=>s.subschema({keyword:f,schemaProp:u,dataProp:u},m)),s.ok(m))});function b(h){const{opts:u,errSchemaPath:g}=p,S=o.length,M=S===h.minItems&&(S===h.maxItems||h[a]===!1);if(u.strictTuples&&!M){const v=`"${f}" is ${S}-tuple, but minItems or maxItems/${a} are not specified or different at path "${g}"`;(0,e.checkStrictMode)(p,v,u.strictTuples)}}}return Pi.validateTuple=r,Pi.default=i,Pi}var au;function av(){if(au)return ps;au=1,Object.defineProperty(ps,"__esModule",{value:!0});const n=wd(),e={keyword:"prefixItems",type:"array",schemaType:["array"],before:"uniqueItems",code:t=>(0,n.validateTuple)(t,"items")};return ps.default=e,ps}var ms={},ou;function ov(){if(ou)return ms;ou=1,Object.defineProperty(ms,"__esModule",{value:!0});const n=We(),e=Je(),t=an(),i=Ed(),s={keyword:"items",type:"array",schemaType:["object","boolean"],before:"uniqueItems",error:{message:({params:{len:a}})=>(0,n.str)`must NOT have more than ${a} items`,params:({params:{len:a}})=>(0,n._)`{limit: ${a}}`},code(a){const{schema:o,parentSchema:c,it:l}=a,{prefixItems:d}=c;l.items=!0,!(0,e.alwaysValidSchema)(l,o)&&(d?(0,i.validateAdditionalItems)(a,d):a.ok((0,t.validateArray)(a)))}};return ms.default=s,ms}var gs={},cu;function cv(){if(cu)return gs;cu=1,Object.defineProperty(gs,"__esModule",{value:!0});const n=We(),e=Je(),i={keyword:"contains",type:"array",schemaType:["object","boolean"],before:"uniqueItems",trackErrors:!0,error:{message:({params:{min:r,max:s}})=>s===void 0?(0,n.str)`must contain at least ${r} valid item(s)`:(0,n.str)`must contain at least ${r} and no more than ${s} valid item(s)`,params:({params:{min:r,max:s}})=>s===void 0?(0,n._)`{minContains: ${r}}`:(0,n._)`{minContains: ${r}, maxContains: ${s}}`},code(r){const{gen:s,schema:a,parentSchema:o,data:c,it:l}=r;let d,f;const{minContains:p,maxContains:m}=o;l.opts.next?(d=p===void 0?1:p,f=m):d=1;const y=s.const("len",(0,n._)`${c}.length`);if(r.setParams({min:d,max:f}),f===void 0&&d===0){(0,e.checkStrictMode)(l,'"minContains" == 0 without "maxContains": "contains" keyword ignored');return}if(f!==void 0&&d>f){(0,e.checkStrictMode)(l,'"minContains" > "maxContains" is always invalid'),r.fail();return}if((0,e.alwaysValidSchema)(l,a)){let S=(0,n._)`${y} >= ${d}`;f!==void 0&&(S=(0,n._)`${S} && ${y} <= ${f}`),r.pass(S);return}l.items=!0;const b=s.name("valid");f===void 0&&d===1?u(b,()=>s.if(b,()=>s.break())):d===0?(s.let(b,!0),f!==void 0&&s.if((0,n._)`${c}.length > 0`,h)):(s.let(b,!1),h()),r.result(b,()=>r.reset());function h(){const S=s.name("_valid"),M=s.let("count",0);u(S,()=>s.if(S,()=>g(M)))}function u(S,M){s.forRange("i",0,y,v=>{r.subschema({keyword:"contains",dataProp:v,dataPropType:e.Type.Num,compositeRule:!0},S),M()})}function g(S){s.code((0,n._)`${S}++`),f===void 0?s.if((0,n._)`${S} >= ${d}`,()=>s.assign(b,!0).break()):(s.if((0,n._)`${S} > ${f}`,()=>s.assign(b,!1).break()),d===1?s.assign(b,!0):s.if((0,n._)`${S} >= ${d}`,()=>s.assign(b,!0)))}}};return gs.default=i,gs}var Xa={},lu;function lv(){return lu||(lu=1,(function(n){Object.defineProperty(n,"__esModule",{value:!0}),n.validateSchemaDeps=n.validatePropertyDeps=n.error=void 0;const e=We(),t=Je(),i=an();n.error={message:({params:{property:c,depsCount:l,deps:d}})=>{const f=l===1?"property":"properties";return(0,e.str)`must have ${f} ${d} when property ${c} is present`},params:({params:{property:c,depsCount:l,deps:d,missingProperty:f}})=>(0,e._)`{property: ${c},
    missingProperty: ${f},
    depsCount: ${l},
    deps: ${d}}`};const r={keyword:"dependencies",type:"object",schemaType:"object",error:n.error,code(c){const[l,d]=s(c);a(c,l),o(c,d)}};function s({schema:c}){const l={},d={};for(const f in c){if(f==="__proto__")continue;const p=Array.isArray(c[f])?l:d;p[f]=c[f]}return[l,d]}function a(c,l=c.schema){const{gen:d,data:f,it:p}=c;if(Object.keys(l).length===0)return;const m=d.let("missing");for(const y in l){const b=l[y];if(b.length===0)continue;const h=(0,i.propertyInData)(d,f,y,p.opts.ownProperties);c.setParams({property:y,depsCount:b.length,deps:b.join(", ")}),p.allErrors?d.if(h,()=>{for(const u of b)(0,i.checkReportMissingProp)(c,u)}):(d.if((0,e._)`${h} && (${(0,i.checkMissingProp)(c,b,m)})`),(0,i.reportMissingProp)(c,m),d.else())}}n.validatePropertyDeps=a;function o(c,l=c.schema){const{gen:d,data:f,keyword:p,it:m}=c,y=d.name("valid");for(const b in l)(0,t.alwaysValidSchema)(m,l[b])||(d.if((0,i.propertyInData)(d,f,b,m.opts.ownProperties),()=>{const h=c.subschema({keyword:p,schemaProp:b},y);c.mergeValidEvaluated(h,y)},()=>d.var(y,!0)),c.ok(y))}n.validateSchemaDeps=o,n.default=r})(Xa)),Xa}var _s={},uu;function uv(){if(uu)return _s;uu=1,Object.defineProperty(_s,"__esModule",{value:!0});const n=We(),e=Je(),i={keyword:"propertyNames",type:"object",schemaType:["object","boolean"],error:{message:"property name must be valid",params:({params:r})=>(0,n._)`{propertyName: ${r.propertyName}}`},code(r){const{gen:s,schema:a,data:o,it:c}=r;if((0,e.alwaysValidSchema)(c,a))return;const l=s.name("valid");s.forIn("key",o,d=>{r.setParams({propertyName:d}),r.subschema({keyword:"propertyNames",data:d,dataTypes:["string"],propertyName:d,compositeRule:!0},l),s.if((0,n.not)(l),()=>{r.error(!0),c.allErrors||s.break()})}),r.ok(l)}};return _s.default=i,_s}var ys={},du;function Td(){if(du)return ys;du=1,Object.defineProperty(ys,"__esModule",{value:!0});const n=an(),e=We(),t=Gn(),i=Je(),s={keyword:"additionalProperties",type:["object"],schemaType:["boolean","object"],allowUndefined:!0,trackErrors:!0,error:{message:"must NOT have additional properties",params:({params:a})=>(0,e._)`{additionalProperty: ${a.additionalProperty}}`},code(a){const{gen:o,schema:c,parentSchema:l,data:d,errsCount:f,it:p}=a;if(!f)throw new Error("ajv implementation error");const{allErrors:m,opts:y}=p;if(p.props=!0,y.removeAdditional!=="all"&&(0,i.alwaysValidSchema)(p,c))return;const b=(0,n.allSchemaProperties)(l.properties),h=(0,n.allSchemaProperties)(l.patternProperties);u(),a.ok((0,e._)`${f} === ${t.default.errors}`);function u(){o.forIn("key",d,E=>{!b.length&&!h.length?M(E):o.if(g(E),()=>M(E))})}function g(E){let w;if(b.length>8){const L=(0,i.schemaRefOrVal)(p,l.properties,"properties");w=(0,n.isOwnProperty)(o,L,E)}else b.length?w=(0,e.or)(...b.map(L=>(0,e._)`${E} === ${L}`)):w=e.nil;return h.length&&(w=(0,e.or)(w,...h.map(L=>(0,e._)`${(0,n.usePattern)(a,L)}.test(${E})`))),(0,e.not)(w)}function S(E){o.code((0,e._)`delete ${d}[${E}]`)}function M(E){if(y.removeAdditional==="all"||y.removeAdditional&&c===!1){S(E);return}if(c===!1){a.setParams({additionalProperty:E}),a.error(),m||o.break();return}if(typeof c=="object"&&!(0,i.alwaysValidSchema)(p,c)){const w=o.name("valid");y.removeAdditional==="failing"?(v(E,w,!1),o.if((0,e.not)(w),()=>{a.reset(),S(E)})):(v(E,w),m||o.if((0,e.not)(w),()=>o.break()))}}function v(E,w,L){const A={keyword:"additionalProperties",dataProp:E,dataPropType:i.Type.Str};L===!1&&Object.assign(A,{compositeRule:!0,createErrors:!1,allErrors:!1}),a.subschema(A,w)}}};return ys.default=s,ys}var vs={},hu;function dv(){if(hu)return vs;hu=1,Object.defineProperty(vs,"__esModule",{value:!0});const n=Js(),e=an(),t=Je(),i=Td(),r={keyword:"properties",type:"object",schemaType:"object",code(s){const{gen:a,schema:o,parentSchema:c,data:l,it:d}=s;d.opts.removeAdditional==="all"&&c.additionalProperties===void 0&&i.default.code(new n.KeywordCxt(d,i.default,"additionalProperties"));const f=(0,e.allSchemaProperties)(o);for(const h of f)d.definedProperties.add(h);d.opts.unevaluated&&f.length&&d.props!==!0&&(d.props=t.mergeEvaluated.props(a,(0,t.toHash)(f),d.props));const p=f.filter(h=>!(0,t.alwaysValidSchema)(d,o[h]));if(p.length===0)return;const m=a.name("valid");for(const h of p)y(h)?b(h):(a.if((0,e.propertyInData)(a,l,h,d.opts.ownProperties)),b(h),d.allErrors||a.else().var(m,!0),a.endIf()),s.it.definedProperties.add(h),s.ok(m);function y(h){return d.opts.useDefaults&&!d.compositeRule&&o[h].default!==void 0}function b(h){s.subschema({keyword:"properties",schemaProp:h,dataProp:h},m)}}};return vs.default=r,vs}var xs={},fu;function hv(){if(fu)return xs;fu=1,Object.defineProperty(xs,"__esModule",{value:!0});const n=an(),e=We(),t=Je(),i=Je(),r={keyword:"patternProperties",type:"object",schemaType:"object",code(s){const{gen:a,schema:o,data:c,parentSchema:l,it:d}=s,{opts:f}=d,p=(0,n.allSchemaProperties)(o),m=p.filter(M=>(0,t.alwaysValidSchema)(d,o[M]));if(p.length===0||m.length===p.length&&(!d.opts.unevaluated||d.props===!0))return;const y=f.strictSchema&&!f.allowMatchingProperties&&l.properties,b=a.name("valid");d.props!==!0&&!(d.props instanceof e.Name)&&(d.props=(0,i.evaluatedPropsToName)(a,d.props));const{props:h}=d;u();function u(){for(const M of p)y&&g(M),d.allErrors?S(M):(a.var(b,!0),S(M),a.if(b))}function g(M){for(const v in y)new RegExp(M).test(v)&&(0,t.checkStrictMode)(d,`property ${v} matches pattern ${M} (use allowMatchingProperties)`)}function S(M){a.forIn("key",c,v=>{a.if((0,e._)`${(0,n.usePattern)(s,M)}.test(${v})`,()=>{const E=m.includes(M);E||s.subschema({keyword:"patternProperties",schemaProp:M,dataProp:v,dataPropType:i.Type.Str},b),d.opts.unevaluated&&h!==!0?a.assign((0,e._)`${h}[${v}]`,!0):!E&&!d.allErrors&&a.if((0,e.not)(b),()=>a.break())})})}}};return xs.default=r,xs}var bs={},pu;function fv(){if(pu)return bs;pu=1,Object.defineProperty(bs,"__esModule",{value:!0});const n=Je(),e={keyword:"not",schemaType:["object","boolean"],trackErrors:!0,code(t){const{gen:i,schema:r,it:s}=t;if((0,n.alwaysValidSchema)(s,r)){t.fail();return}const a=i.name("valid");t.subschema({keyword:"not",compositeRule:!0,createErrors:!1,allErrors:!1},a),t.failResult(a,()=>t.reset(),()=>t.error())},error:{message:"must NOT be valid"}};return bs.default=e,bs}var Ss={},mu;function pv(){if(mu)return Ss;mu=1,Object.defineProperty(Ss,"__esModule",{value:!0});const e={keyword:"anyOf",schemaType:"array",trackErrors:!0,code:an().validateUnion,error:{message:"must match a schema in anyOf"}};return Ss.default=e,Ss}var Ms={},gu;function mv(){if(gu)return Ms;gu=1,Object.defineProperty(Ms,"__esModule",{value:!0});const n=We(),e=Je(),i={keyword:"oneOf",schemaType:"array",trackErrors:!0,error:{message:"must match exactly one schema in oneOf",params:({params:r})=>(0,n._)`{passingSchemas: ${r.passing}}`},code(r){const{gen:s,schema:a,parentSchema:o,it:c}=r;if(!Array.isArray(a))throw new Error("ajv implementation error");if(c.opts.discriminator&&o.discriminator)return;const l=a,d=s.let("valid",!1),f=s.let("passing",null),p=s.name("_valid");r.setParams({passing:f}),s.block(m),r.result(d,()=>r.reset(),()=>r.error(!0));function m(){l.forEach((y,b)=>{let h;(0,e.alwaysValidSchema)(c,y)?s.var(p,!0):h=r.subschema({keyword:"oneOf",schemaProp:b,compositeRule:!0},p),b>0&&s.if((0,n._)`${p} && ${d}`).assign(d,!1).assign(f,(0,n._)`[${f}, ${b}]`).else(),s.if(p,()=>{s.assign(d,!0),s.assign(f,b),h&&r.mergeEvaluated(h,n.Name)})})}}};return Ms.default=i,Ms}var Es={},_u;function gv(){if(_u)return Es;_u=1,Object.defineProperty(Es,"__esModule",{value:!0});const n=Je(),e={keyword:"allOf",schemaType:"array",code(t){const{gen:i,schema:r,it:s}=t;if(!Array.isArray(r))throw new Error("ajv implementation error");const a=i.name("valid");r.forEach((o,c)=>{if((0,n.alwaysValidSchema)(s,o))return;const l=t.subschema({keyword:"allOf",schemaProp:c},a);t.ok(a),t.mergeEvaluated(l)})}};return Es.default=e,Es}var ws={},yu;function _v(){if(yu)return ws;yu=1,Object.defineProperty(ws,"__esModule",{value:!0});const n=We(),e=Je(),i={keyword:"if",schemaType:["object","boolean"],trackErrors:!0,error:{message:({params:s})=>(0,n.str)`must match "${s.ifClause}" schema`,params:({params:s})=>(0,n._)`{failingKeyword: ${s.ifClause}}`},code(s){const{gen:a,parentSchema:o,it:c}=s;o.then===void 0&&o.else===void 0&&(0,e.checkStrictMode)(c,'"if" without "then" and "else" is ignored');const l=r(c,"then"),d=r(c,"else");if(!l&&!d)return;const f=a.let("valid",!0),p=a.name("_valid");if(m(),s.reset(),l&&d){const b=a.let("ifClause");s.setParams({ifClause:b}),a.if(p,y("then",b),y("else",b))}else l?a.if(p,y("then")):a.if((0,n.not)(p),y("else"));s.pass(f,()=>s.error(!0));function m(){const b=s.subschema({keyword:"if",compositeRule:!0,createErrors:!1,allErrors:!1},p);s.mergeEvaluated(b)}function y(b,h){return()=>{const u=s.subschema({keyword:b},p);a.assign(f,p),s.mergeValidEvaluated(u,f),h?a.assign(h,(0,n._)`${b}`):s.setParams({ifClause:b})}}}};function r(s,a){const o=s.schema[a];return o!==void 0&&!(0,e.alwaysValidSchema)(s,o)}return ws.default=i,ws}var Ts={},vu;function yv(){if(vu)return Ts;vu=1,Object.defineProperty(Ts,"__esModule",{value:!0});const n=Je(),e={keyword:["then","else"],schemaType:["object","boolean"],code({keyword:t,parentSchema:i,it:r}){i.if===void 0&&(0,n.checkStrictMode)(r,`"${t}" without "if" is ignored`)}};return Ts.default=e,Ts}var xu;function vv(){if(xu)return fs;xu=1,Object.defineProperty(fs,"__esModule",{value:!0});const n=Ed(),e=av(),t=wd(),i=ov(),r=cv(),s=lv(),a=uv(),o=Td(),c=dv(),l=hv(),d=fv(),f=pv(),p=mv(),m=gv(),y=_v(),b=yv();function h(u=!1){const g=[d.default,f.default,p.default,m.default,y.default,b.default,a.default,o.default,s.default,c.default,l.default];return u?g.push(e.default,i.default):g.push(n.default,t.default),g.push(r.default),g}return fs.default=h,fs}var As={},Rs={},bu;function xv(){if(bu)return Rs;bu=1,Object.defineProperty(Rs,"__esModule",{value:!0});const n=We(),t={keyword:"format",type:["number","string"],schemaType:"string",$data:!0,error:{message:({schemaCode:i})=>(0,n.str)`must match format "${i}"`,params:({schemaCode:i})=>(0,n._)`{format: ${i}}`},code(i,r){const{gen:s,data:a,$data:o,schema:c,schemaCode:l,it:d}=i,{opts:f,errSchemaPath:p,schemaEnv:m,self:y}=d;if(!f.validateFormats)return;o?b():h();function b(){const u=s.scopeValue("formats",{ref:y.formats,code:f.code.formats}),g=s.const("fDef",(0,n._)`${u}[${l}]`),S=s.let("fType"),M=s.let("format");s.if((0,n._)`typeof ${g} == "object" && !(${g} instanceof RegExp)`,()=>s.assign(S,(0,n._)`${g}.type || "string"`).assign(M,(0,n._)`${g}.validate`),()=>s.assign(S,(0,n._)`"string"`).assign(M,g)),i.fail$data((0,n.or)(v(),E()));function v(){return f.strictSchema===!1?n.nil:(0,n._)`${l} && !${M}`}function E(){const w=m.$async?(0,n._)`(${g}.async ? await ${M}(${a}) : ${M}(${a}))`:(0,n._)`${M}(${a})`,L=(0,n._)`(typeof ${M} == "function" ? ${w} : ${M}.test(${a}))`;return(0,n._)`${M} && ${M} !== true && ${S} === ${r} && !${L}`}}function h(){const u=y.formats[c];if(!u){v();return}if(u===!0)return;const[g,S,M]=E(u);g===r&&i.pass(w());function v(){if(f.strictSchema===!1){y.logger.warn(L());return}throw new Error(L());function L(){return`unknown format "${c}" ignored in schema at path "${p}"`}}function E(L){const A=L instanceof RegExp?(0,n.regexpCode)(L):f.code.formats?(0,n._)`${f.code.formats}${(0,n.getProperty)(c)}`:void 0,T=s.scopeValue("formats",{key:c,ref:L,code:A});return typeof L=="object"&&!(L instanceof RegExp)?[L.type||"string",L.validate,(0,n._)`${T}.validate`]:["string",L,T]}function w(){if(typeof u=="object"&&!(u instanceof RegExp)&&u.async){if(!m.$async)throw new Error("async format in sync schema");return(0,n._)`await ${M}(${a})`}return typeof S=="function"?(0,n._)`${M}(${a})`:(0,n._)`${M}.test(${a})`}}}};return Rs.default=t,Rs}var Su;function bv(){if(Su)return As;Su=1,Object.defineProperty(As,"__esModule",{value:!0});const e=[xv().default];return As.default=e,As}var ti={},Mu;function Sv(){return Mu||(Mu=1,Object.defineProperty(ti,"__esModule",{value:!0}),ti.contentVocabulary=ti.metadataVocabulary=void 0,ti.metadataVocabulary=["title","description","default","deprecated","readOnly","writeOnly","examples"],ti.contentVocabulary=["contentMediaType","contentEncoding","contentSchema"]),ti}var Eu;function Mv(){if(Eu)return Zr;Eu=1,Object.defineProperty(Zr,"__esModule",{value:!0});const n=qy(),e=sv(),t=vv(),i=bv(),r=Sv(),s=[n.default,e.default,(0,t.default)(),i.default,r.metadataVocabulary,r.contentVocabulary];return Zr.default=s,Zr}var Cs={},sr={},wu;function Ev(){if(wu)return sr;wu=1,Object.defineProperty(sr,"__esModule",{value:!0}),sr.DiscrError=void 0;var n;return(function(e){e.Tag="tag",e.Mapping="mapping"})(n||(sr.DiscrError=n={})),sr}var Tu;function wv(){if(Tu)return Cs;Tu=1,Object.defineProperty(Cs,"__esModule",{value:!0});const n=We(),e=Ev(),t=tc(),i=Qs(),r=Je(),a={keyword:"discriminator",type:"object",schemaType:"object",error:{message:({params:{discrError:o,tagName:c}})=>o===e.DiscrError.Tag?`tag "${c}" must be string`:`value of tag "${c}" must be in oneOf`,params:({params:{discrError:o,tag:c,tagName:l}})=>(0,n._)`{error: ${o}, tag: ${l}, tagValue: ${c}}`},code(o){const{gen:c,data:l,schema:d,parentSchema:f,it:p}=o,{oneOf:m}=f;if(!p.opts.discriminator)throw new Error("discriminator: requires discriminator option");const y=d.propertyName;if(typeof y!="string")throw new Error("discriminator: requires propertyName");if(d.mapping)throw new Error("discriminator: mapping is not supported");if(!m)throw new Error("discriminator: requires oneOf keyword");const b=c.let("valid",!1),h=c.const("tag",(0,n._)`${l}${(0,n.getProperty)(y)}`);c.if((0,n._)`typeof ${h} == "string"`,()=>u(),()=>o.error(!1,{discrError:e.DiscrError.Tag,tag:h,tagName:y})),o.ok(b);function u(){const M=S();c.if(!1);for(const v in M)c.elseIf((0,n._)`${h} === ${v}`),c.assign(b,g(M[v]));c.else(),o.error(!1,{discrError:e.DiscrError.Mapping,tag:h,tagName:y}),c.endIf()}function g(M){const v=c.name("valid"),E=o.subschema({keyword:"oneOf",schemaProp:M},v);return o.mergeEvaluated(E,n.Name),v}function S(){var M;const v={},E=L(f);let w=!0;for(let O=0;O<m.length;O++){let q=m[O];if(q!=null&&q.$ref&&!(0,r.schemaHasRulesButRef)(q,p.self.RULES)){const J=q.$ref;if(q=t.resolveRef.call(p.self,p.schemaEnv.root,p.baseId,J),q instanceof t.SchemaEnv&&(q=q.schema),q===void 0)throw new i.default(p.opts.uriResolver,p.baseId,J)}const V=(M=q==null?void 0:q.properties)===null||M===void 0?void 0:M[y];if(typeof V!="object")throw new Error(`discriminator: oneOf subschemas (or referenced schemas) must have "properties/${y}"`);w=w&&(E||L(q)),A(V,O)}if(!w)throw new Error(`discriminator: "${y}" must be required`);return v;function L({required:O}){return Array.isArray(O)&&O.includes(y)}function A(O,q){if(O.const)T(O.const,q);else if(O.enum)for(const V of O.enum)T(V,q);else throw new Error(`discriminator: "properties/${y}" must have "const" or "enum"`)}function T(O,q){if(typeof O!="string"||O in v)throw new Error(`discriminator: "${y}" values must be unique strings`);v[O]=q}}}};return Cs.default=a,Cs}const Tv="http://json-schema.org/draft-07/schema#",Av="http://json-schema.org/draft-07/schema#",Rv="Core schema meta-schema",Cv={schemaArray:{type:"array",minItems:1,items:{$ref:"#"}},nonNegativeInteger:{type:"integer",minimum:0},nonNegativeIntegerDefault0:{allOf:[{$ref:"#/definitions/nonNegativeInteger"},{default:0}]},simpleTypes:{enum:["array","boolean","integer","null","number","object","string"]},stringArray:{type:"array",items:{type:"string"},uniqueItems:!0,default:[]}},Pv=["object","boolean"],Dv={$id:{type:"string",format:"uri-reference"},$schema:{type:"string",format:"uri"},$ref:{type:"string",format:"uri-reference"},$comment:{type:"string"},title:{type:"string"},description:{type:"string"},default:!0,readOnly:{type:"boolean",default:!1},examples:{type:"array",items:!0},multipleOf:{type:"number",exclusiveMinimum:0},maximum:{type:"number"},exclusiveMaximum:{type:"number"},minimum:{type:"number"},exclusiveMinimum:{type:"number"},maxLength:{$ref:"#/definitions/nonNegativeInteger"},minLength:{$ref:"#/definitions/nonNegativeIntegerDefault0"},pattern:{type:"string",format:"regex"},additionalItems:{$ref:"#"},items:{anyOf:[{$ref:"#"},{$ref:"#/definitions/schemaArray"}],default:!0},maxItems:{$ref:"#/definitions/nonNegativeInteger"},minItems:{$ref:"#/definitions/nonNegativeIntegerDefault0"},uniqueItems:{type:"boolean",default:!1},contains:{$ref:"#"},maxProperties:{$ref:"#/definitions/nonNegativeInteger"},minProperties:{$ref:"#/definitions/nonNegativeIntegerDefault0"},required:{$ref:"#/definitions/stringArray"},additionalProperties:{$ref:"#"},definitions:{type:"object",additionalProperties:{$ref:"#"},default:{}},properties:{type:"object",additionalProperties:{$ref:"#"},default:{}},patternProperties:{type:"object",additionalProperties:{$ref:"#"},propertyNames:{format:"regex"},default:{}},dependencies:{type:"object",additionalProperties:{anyOf:[{$ref:"#"},{$ref:"#/definitions/stringArray"}]}},propertyNames:{$ref:"#"},const:!0,enum:{type:"array",items:!0,minItems:1,uniqueItems:!0},type:{anyOf:[{$ref:"#/definitions/simpleTypes"},{type:"array",items:{$ref:"#/definitions/simpleTypes"},minItems:1,uniqueItems:!0}]},format:{type:"string"},contentMediaType:{type:"string"},contentEncoding:{type:"string"},if:{$ref:"#"},then:{$ref:"#"},else:{$ref:"#"},allOf:{$ref:"#/definitions/schemaArray"},anyOf:{$ref:"#/definitions/schemaArray"},oneOf:{$ref:"#/definitions/schemaArray"},not:{$ref:"#"}},Iv={$schema:Tv,$id:Av,title:Rv,definitions:Cv,type:Pv,properties:Dv,default:!0};var Au;function Lv(){return Au||(Au=1,(function(n,e){Object.defineProperty(e,"__esModule",{value:!0}),e.MissingRefError=e.ValidationError=e.CodeGen=e.Name=e.nil=e.stringify=e.str=e._=e.KeywordCxt=e.Ajv=void 0;const t=Gy(),i=Mv(),r=wv(),s=Iv,a=["/properties"],o="http://json-schema.org/draft-07/schema";class c extends t.default{_addVocabularies(){super._addVocabularies(),i.default.forEach(y=>this.addVocabulary(y)),this.opts.discriminator&&this.addKeyword(r.default)}_addDefaultMetaSchema(){if(super._addDefaultMetaSchema(),!this.opts.meta)return;const y=this.opts.$data?this.$dataMetaSchema(s,a):s;this.addMetaSchema(y,o,!1),this.refs["http://json-schema.org/schema"]=o}defaultMeta(){return this.opts.defaultMeta=super.defaultMeta()||(this.getSchema(o)?o:void 0)}}e.Ajv=c,n.exports=e=c,n.exports.Ajv=c,Object.defineProperty(e,"__esModule",{value:!0}),e.default=c;var l=Js();Object.defineProperty(e,"KeywordCxt",{enumerable:!0,get:function(){return l.KeywordCxt}});var d=We();Object.defineProperty(e,"_",{enumerable:!0,get:function(){return d._}}),Object.defineProperty(e,"str",{enumerable:!0,get:function(){return d.str}}),Object.defineProperty(e,"stringify",{enumerable:!0,get:function(){return d.stringify}}),Object.defineProperty(e,"nil",{enumerable:!0,get:function(){return d.nil}}),Object.defineProperty(e,"Name",{enumerable:!0,get:function(){return d.Name}}),Object.defineProperty(e,"CodeGen",{enumerable:!0,get:function(){return d.CodeGen}});var f=ec();Object.defineProperty(e,"ValidationError",{enumerable:!0,get:function(){return f.default}});var p=Qs();Object.defineProperty(e,"MissingRefError",{enumerable:!0,get:function(){return p.default}})})(jr,jr.exports)),jr.exports}var Nv=Lv();const Uv=Ry(Nv),Ov="http://json-schema.org/draft-07/schema#",Fv="https://raw.githubusercontent.com/from-trees/ctron-parametric-object/v1.0.0/schemas/v1/types.json",kv=JSON.parse(`{"__type":{"type":"object","properties":{"constructionProfile":{"$ref":"#/definitions/Partial"},"partObjects":{"type":"array","items":{"description":"A purchased component, separate from fabricated stock and immutable library data.","type":"object","properties":{"id":{"type":"string"},"object":{"$ref":"#/definitions/GlbObjectInstance"},"targetId":{"description":"Absent means the cabinet body; otherwise a physical panel/section part ID.","type":"string"},"anchor":{"$ref":"#/definitions/ObjectVector","description":"Fractions of the host envelope. Offsets stay in inches when the host resizes."},"origin":{"$ref":"#/definitions/ObjectVector","description":"Fractions of the object's envelope, before its instance rotation."},"offset":{"$ref":"#/definitions/ObjectVector"},"rotation":{"$ref":"#/definitions/ObjectVector"},"dimensions":{"$ref":"#/definitions/ObjectDimensions"},"materialMode":{"enum":["cabinet","custom","original"],"type":"string"}},"required":["anchor","dimensions","id","materialMode","object","offset","origin","rotation"]}},"cabinetCategory":{"enum":["base","tall","wall-cabinet"],"type":"string"},"corner":{"type":"object","properties":{"legDepth":{"type":"number"},"overlay":{"enum":["full-overlay","inset","partial-overlay"],"type":"string"},"interior":{"enum":["lazy-susan","shelf"],"type":"string"},"hinge":{"enum":["left","right"],"type":"string"}},"required":["hinge","interior","legDepth","overlay"]},"version":{"type":"number","const":1},"id":{"type":"string"},"name":{"type":"string"},"width":{"type":"number"},"height":{"type":"number"},"depth":{"type":"number"},"reveal":{"type":"number"},"root":{"$ref":"#/definitions/CustomUnitNode"},"parts":{"description":"Optional explicit physical layout. Legacy region definitions remain supported.","type":"array","items":{"$ref":"#/definitions/CabinetPart"}},"frontArch":{"description":"One continuous arch across the full cabinet front.","const":"simple","type":"string"},"archedOpenings":{"description":"Legacy opening-owned arch choices; IDs refer to doors or open/shelved sections.","type":"array","items":{"type":"string"}},"curve":{"$ref":"#/definitions/CabinetCurve"},"profile":{"$ref":"#/definitions/NonNullable","description":"One front outline shared by all cabinet parts unless explicitly detached."}},"required":["depth","height","id","name","reveal","root","version","width"]},"Partial":{"$ref":"#/definitions/Partial_1"},"__type_1":{"type":"object","properties":{"carcassThickness":{"type":"number"},"dadoDepth":{"type":"number"},"backThickness":{"type":"number"},"backGrooveDepth":{"type":"number"},"stretcherWidth":{"type":"number"},"drawerThickness":{"type":"number"},"drawerRabbetDepth":{"type":"number"},"drawerBottomThickness":{"type":"number"},"drawerGrooveDepth":{"type":"number"},"drawerBottomInset":{"type":"number"},"drawerSideHeight":{"type":"number"},"drawerWidthDeduction":{"type":"number"},"drawerDepthDeduction":{"type":"number"},"shakerRailWidth":{"type":"number"},"shakerPanelThickness":{"type":"number"},"shakerGrooveDepth":{"type":"number"},"frameJoint":{"anyOf":[{"type":"object","properties":{"length":{"type":"number"},"thickness":{"type":"number"},"shoulder":{"type":"number"}},"required":["length","shoulder","thickness"]},{"const":"butt","type":"string"}]},"hingeSystem":{"$ref":"#/definitions/HingeSystem"},"hingePlate":{"$ref":"#/definitions/HingePlate"},"connections":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"kind":{"$ref":"#/definitions/FastenerKind"},"spec":{"type":"string"},"target":{"$ref":"#/definitions/JointTarget"},"entryComponent":{"type":"string"},"receiverComponent":{"type":"string"},"face":{"enum":["X+","X-","Y+","Y-","Z+","Z-"],"type":"string"},"side":{"enum":["both","left","right"],"type":"string"},"diameter":{"type":"number"},"length":{"type":"number"},"width":{"description":"Head diameter for headed fasteners, outside crown width for staples.","type":"number"},"headHeight":{"type":"number"},"seat":{"type":"number"},"stations":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"edge":{"enum":["front","rear"],"type":"string"},"distance":{"type":"number"},"rightDistance":{"type":"number"},"crossOffset":{"type":"number"}},"required":["distance","edge","id"]}},"holes":{"type":"array","items":{"type":"object","properties":{"kind":{"enum":["bore","clearance","counterbore","countersink","pilot","threaded hole"],"type":"string"},"member":{"enum":["entry","receiver"],"type":"string"},"diameter":{"type":"number"},"depth":{"type":"number"},"process":{"enum":["CNC","manual"],"type":"string"},"endDiameter":{"type":"number"},"thread":{"type":"string"}},"required":["depth","diameter","kind","member","process"]}},"objectId":{"type":"string"},"extraMinutes":{"type":"number"}},"required":["diameter","holes","id","kind","length","seat","side","spec","stations","target"]}},"supportSystem":{"$ref":"#/definitions/SupportSelection"},"supportPlinth":{"enum":["axilo-clips","independent"],"type":"string"},"supportLoadKgPerFoot":{"type":"number"},"supportMinutesPerFoot":{"type":"number"},"doorLeafWeightLb":{"type":"number"},"drawerSlide":{"$ref":"#/definitions/DrawerSlideSelection"},"drawerJoinery":{"enum":["rabbet","through-dovetail"],"type":"string"}}},"HingeSystem":{"enum":["blum-clip-110","unresolved"],"type":"string"},"HingePlate":{"enum":["173H7100","173H7130","175H5030.21","175H6000","175H6030"],"type":"string"},"FastenerKind":{"enum":["bolt","dowel","nail","other connector","screw","staple","threaded insert"],"type":"string"},"JointTarget":{"enum":["AXILO mounting plate","Blum TANDEM runner","Blum panel hinge plate","Bottom","Front top stretcher","Rear top stretcher","Selected component pair","Top"],"type":"string"},"SupportSelection":{"enum":["axilo-100","axilo-125","axilo-150","axilo-180","axilo-200","axilo-60","axilo-80","axilo-auto","existing"],"type":"string"},"DrawerSlideSelection":{"enum":["563F-auto","563F2290B10","563F3050B","563F3810B","563F4570B","563F5330B","unresolved"],"type":"string"},"Partial_1":{"$ref":"#/definitions/__type_1"},"__type_2":{"type":"object","properties":{"definition":{"$ref":"#/definitions/ObjectDefinition"},"asset":{"$ref":"#/definitions/CanonicalObjectAsset"},"loadRevision":{"type":"number"}},"required":["asset","definition"]},"__type_3":{"type":"object","properties":{"functionalHardware":{"$ref":"#/definitions/FunctionalHardware"},"id":{"type":"string"},"libraryId":{"type":"string"},"tenantId":{"type":["null","string"]},"name":{"type":"string"},"category":{"type":"string"},"type":{"$ref":"#/definitions/ObjectType"},"receiveCountertop":{"description":"Opt in to a separate designer countertop above this object.","type":"boolean"},"placement":{"$ref":"#/definitions/ObjectPlacement","description":"Correction of a centered source model. Offsets are inches from the standard mounting target."},"materialOverrides":{"$ref":"#/definitions/Record","description":"Saved library appearance, copied into each placed instance."},"manufacturer":{"type":["null","string"]},"collection":{"type":["null","string"]},"sku":{"type":["null","string"]},"source":{"type":"string"},"sourceUrl":{"type":["null","string"]},"sourceFormat":{"enum":["fbx","glb","gltf","obj","procedural","step"],"type":"string"},"canonicalAssetId":{"description":"Procedural Core objects have no baked GLB. Never invent a file reference.","type":["null","string"]},"proceduralAssetId":{"type":["null","string"]},"dimensions":{"$ref":"#/definitions/ObjectDimensions","description":"Designer units: inches; X width, Y up, Z depth, front toward +Z."},"insertionOrigin":{"$ref":"#/definitions/ObjectVector"},"mountingPlane":{"anyOf":[{"enum":["countertop","floor","front","wall"],"type":"string"},{"type":"null"}]},"mountingPoints":{"type":"array","items":{"$ref":"#/definitions/ObjectVector","description":"Metadata is JSON data, independent of meshes, materials and renderer state."}},"clearanceEnvelope":{"description":"Unknown clearance is null, not a claim that zero clearance is safe.","anyOf":[{"type":"object","properties":{"min":{"$ref":"#/definitions/ObjectVector"},"max":{"$ref":"#/definitions/ObjectVector"}},"required":["max","min"]},{"type":"null"}]},"defaultOrientation":{"$ref":"#/definitions/ObjectVector","description":"Euler degrees; same yaw convention as the existing designer."},"configurableDimensions":{"type":"array","items":{"enum":["depth","height","width"],"type":"string"}},"finishes":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"name":{"type":"string"}},"required":["id","name"]}},"tags":{"type":"array","items":{"type":"string"}},"visibility":{"description":"Legacy design snapshots may be private; current objects are always public.","enum":["private","public"],"type":"string"}},"required":["canonicalAssetId","category","clearanceEnvelope","collection","configurableDimensions","defaultOrientation","dimensions","finishes","id","insertionOrigin","libraryId","manufacturer","mountingPlane","mountingPoints","name","proceduralAssetId","sku","source","sourceFormat","sourceUrl","tags","tenantId","visibility"]},"FunctionalHardware":{"$ref":"#/definitions/FunctionalHardware_1"},"__type_4":{"type":"object","properties":{"version":{"type":"number","const":1},"revision":{"description":"A variant is a particular object definition; placements snapshot the selected revision.","type":["null","string"]},"variant":{"type":["null","string"]},"specification":{"type":"object","properties":{"status":{"enum":["unresolved","verified"],"type":"string"},"source":{"type":["null","string"]}},"required":["source","status"]},"compatibility":{"anyOf":[{"type":"array","items":{"type":"object","properties":{"dimension":{"enum":["depth","height","width"],"type":"string"},"min":{"type":"number"},"max":{"type":"number"}},"required":["dimension","max","min"]}},{"type":"null"}]},"primaryMount":{"description":"Optional mounting interface used to initialize a newly attached cabinet part.","type":"string"},"components":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"sku":{"type":["null","string"]},"purchaseUnit":{"enum":["each","pack","pair","set"],"type":"string"},"quantity":{"description":"Number of catalog purchasing units needed for one assembly.","type":"number"},"catalogObjectId":{"type":["null","string"]},"geometryNode":{"type":["null","string"]},"motion":{"anyOf":[{"enum":["moving","stationary"],"type":"string"},{"type":"null"}]},"mounts":{"anyOf":[{"type":"array","items":{"description":"Inch coordinates are local to the authorized object asset. Named nodes never load other assets.","type":"object","properties":{"id":{"type":"string"},"anchor":{"$ref":"#/definitions/ObjectVector"},"offset":{"$ref":"#/definitions/ObjectVector"},"matesWith":{"type":["null","string"]}},"required":["anchor","id","matesWith","offset"]}},{"type":"null"}]},"clearance":{"anyOf":[{"type":"object","properties":{"min":{"$ref":"#/definitions/ObjectVector"},"max":{"$ref":"#/definitions/ObjectVector"}},"required":["max","min"]},{"type":"null"}]},"machining":{"anyOf":[{"type":"array","items":{"type":"object","properties":{"mountId":{"type":"string"},"operation":{"enum":["bore","drill","mortise","notch"],"type":"string"},"size":{"$ref":"#/definitions/ObjectDimensions"}},"required":["mountId","operation","size"]}},{"type":"null"}]}},"required":["catalogObjectId","clearance","geometryNode","id","machining","motion","mounts","purchaseUnit","quantity","sku"]}}},"required":["compatibility","components","revision","specification","variant","version"]},"__type_5":{"description":"Metadata is JSON data, independent of meshes, materials and renderer state.","type":"object","properties":{"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"}},"required":["x","y","z"]},"ObjectVector":{"$ref":"#/definitions/__type_5"},"__type_6":{"type":"object","properties":{"width":{"type":"number"},"depth":{"type":"number"},"height":{"type":"number"}},"required":["depth","height","width"]},"ObjectDimensions":{"$ref":"#/definitions/__type_6"},"FunctionalHardware_1":{"$ref":"#/definitions/__type_4"},"ObjectType":{"enum":["basin-sink","cabinet-part","farmhouse-sink","faucet","leg","object","pull","undermount-sink"],"type":"string"},"ObjectPlacement":{"$ref":"#/definitions/ObjectPlacement_1"},"__type_7":{"type":"object","properties":{"rotation":{"$ref":"#/definitions/ObjectVector"},"scale":{"type":"number"},"offset":{"$ref":"#/definitions/ObjectVector"}},"required":["offset","rotation","scale"]},"ObjectPlacement_1":{"$ref":"#/definitions/__type_7"},"Record":{"$ref":"#/definitions/Record_1"},"__type_8":{"type":"object"},"Record_1":{"$ref":"#/definitions/__type_8"},"ObjectDefinition":{"$ref":"#/definitions/__type_3"},"__type_9":{"description":"Imported assets always refer to a validated, normalized GLB in meters.","type":"object","properties":{"id":{"type":"string"},"tenantId":{"type":["null","string"]},"format":{"type":"string","const":"glb"},"units":{"type":"string","const":"meters"},"url":{"type":"string"}},"required":["format","id","tenantId","units","url"]},"CanonicalObjectAsset":{"$ref":"#/definitions/__type_9"},"GlbObjectInstance":{"$ref":"#/definitions/__type_2"},"CustomUnitNode":{"anyOf":[{"$ref":"#/definitions/CustomUnitSection"},{"$ref":"#/definitions/CustomUnitDivision"}]},"__type_10":{"type":"object","properties":{"id":{"type":"string"},"type":{"type":"string","const":"section"},"sectionType":{"$ref":"#/definitions/SectionType"},"properties":{"$ref":"#/definitions/SectionProperties"}},"required":["id","sectionType","type"]},"SectionType":{"enum":["doors","drawer-stack","drawers","hanging","open","open-lower","shelves"],"type":"string"},"SectionProperties":{"$ref":"#/definitions/SectionProperties_1"},"__type_11":{"type":"object","properties":{"shelfCount":{"type":"number"},"drawerCount":{"type":"number"},"doorCount":{"enum":[1,2],"type":"number"},"rodHeight":{"type":"number"}}},"SectionProperties_1":{"$ref":"#/definitions/__type_11"},"CustomUnitSection":{"$ref":"#/definitions/__type_10"},"__type_12":{"type":"object","properties":{"id":{"type":"string"},"type":{"type":"string","const":"division"},"axis":{"enum":["horizontal","vertical"],"type":"string"},"children":{"type":"array","items":{"$ref":"#/definitions/CustomUnitNode"}},"weights":{"description":"Relative sizes. They are normalized when layout is calculated.","type":"array","items":{"type":"number"}}},"required":["axis","children","id","type","weights"]},"CustomUnitDivision":{"$ref":"#/definitions/__type_12"},"CabinetPart":{"allOf":[{"type":"object","properties":{"pullPlacement":{"$ref":"#/definitions/PullPlacement"},"drawerSlide":{"$ref":"#/definitions/DrawerSlideSelection"},"drawerJoinery":{"enum":["rabbet","through-dovetail"],"type":"string"},"drawerBoxThickness":{"enum":[0.5,0.625,0.75],"type":"number"},"tray":{"description":"Per-row tray dimensions; the allocated opening remains unchanged.","type":"boolean"},"trayHeight":{"type":"number"},"pull":{"anyOf":[{"$ref":"#/definitions/GlbObjectInstance"},{"type":"null"}]},"openingMethod":{"enum":["finger-profile","pulls","push-to-open"],"type":"string"},"fingerProfile":{"type":"object","properties":{"height":{"type":"number"},"depth":{"type":"number"}},"required":["depth","height"]},"plumbingNotch":{"anyOf":[{"type":"object","properties":{"width":{"type":"number"},"depth":{"type":"number"},"offset":{"type":"number"}},"required":["depth","offset","width"]},{"type":"null"}]}}},{"type":"object","properties":{"appliedMoulding":{"$ref":"#/definitions/AppliedMoulding"},"thicknessAxis":{"description":"Stock axis stays explicit after editing, even for narrow or thick panels.","enum":["depth","height","width"],"type":"string"},"arch":{"description":"The opening and this corresponding door use the shared circular arch.","const":"simple","type":"string"},"materialApplication":{"$ref":"#/definitions/MaterialApplication"},"id":{"type":"string"},"kind":{"enum":["carcass","divider","door","drawer","dummy-panel","panel","rod","shelf","shelf-array"],"type":"string"},"name":{"type":"string"},"pullHardware":{"description":"Decorative pull on a fixed front; dummy panels have no motion hardware.","type":"boolean"},"pull":{"description":"Undefined inherits style; null removes the pull.","anyOf":[{"$ref":"#/definitions/GlbObjectInstance"},{"type":"null"}]},"backStyle":{"$ref":"#/definitions/BackPanelStyle"},"faceStyle":{"enum":["beaded-flat","beaded-shaker","panel-arched-flat-beaded","panel-arched-flat-classical","panel-arched-flat-ogee","panel-arched-glass-beaded","panel-arched-glass-classical","panel-arched-glass-ogee","panel-arched-raised-beaded","panel-arched-raised-classical","panel-arched-raised-ogee","panel-square-flat-beaded","panel-square-flat-classical","panel-square-flat-ogee","panel-square-glass-beaded","panel-square-glass-classical","panel-square-glass-ogee","panel-square-raised-beaded","panel-square-raised-classical","panel-square-raised-ogee","shaker","shaker-glass","slab","slim-shaker","vertical-slat","inset-shaker"],"type":"string"},"door":{"type":"object","properties":{"mechanism":{"$ref":"#/definitions/DoorMechanism"},"side":{"enum":["left","right"],"type":"string"},"travel":{"type":"number"},"slatSize":{"type":"number"},"direction":{"enum":["horizontal","vertical"],"type":"string"},"maxOpeningAngle":{"description":"Maximum swing in degrees; omitted preserves the legacy 90° opening.","type":"number"},"weightLb":{"type":"number"}},"required":["mechanism","side","slatSize","travel"]},"x":{"type":"number"},"y":{"type":"number"},"z":{"type":"number"},"width":{"type":"number"},"height":{"type":"number"},"depth":{"type":"number"},"sectionId":{"type":"string"},"drawerArray":{"description":"One opening-owned array; heights are front sizes ordered bottom to top.","type":"object","properties":{"overallHeight":{"description":"Fixed total front height including reveals; omitted fills the opening.","type":"number"},"bottomOffset":{"description":"Upward shift from the normal bottom-aligned front position, in inches.","type":"number"},"stretchers":{"type":"object","properties":{"thickness":{"type":"number"},"depth":{"type":"number"},"setback":{"type":"number"}},"required":["depth","setback","thickness"]},"overrides":{"$ref":"#/definitions/Array","description":"Per-drawer overrides, ordered top to bottom."},"face":{"enum":["external","internal"],"type":"string"},"opening":{"type":"object","properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number"},"height":{"type":"number"}},"required":["height","width","x","y"]},"heights":{"type":"array","items":{"type":"number"}}},"required":["face","heights","opening"]},"shelfArray":{"$ref":"#/definitions/ShelfArray"},"outline":{"$ref":"#/definitions/Array_1","description":"Generated authoritative front outline, local to this stock component."},"planCutout":{"description":"Normalized rectangular notch at the front-right of a horizontal panel.","type":"object","properties":{"width":{"type":"number"},"depth":{"type":"number"}},"required":["depth","width"]},"cornerStock":{"enum":["back","bottom","front","left","right","shelf","top"],"type":"string"},"profileMode":{"enum":["cabinet","independent"],"type":"string"},"shape":{"enum":["rectangular","round-left","round-right"],"type":"string"},"edges":{"type":"object","properties":{"left":{"enum":["concave","convex","square"],"type":"string"},"right":{"enum":["concave","convex","square"],"type":"string"},"radius":{"type":"number"}},"required":["left","radius","right"]}},"required":["depth","height","id","kind","width","x","y","z"]}]},"PullPlacement":{"description":"Optional, copied placement rules. Inches; floor heights refer to grip centers.","$ref":"#/definitions/PullPlacement_1"},"__type_13":{"description":"Optional, copied placement rules. Inches; floor heights refer to grip centers.","type":"object","properties":{"orientation":{"enum":["auto","horizontal","vertical"],"type":"string"},"horizontal":{"enum":["auto","center","left-edge","left-stile","right-edge","right-stile"],"type":"string"},"vertical":{"enum":["auto","bottom-edge","bottom-rail","center","floor","top-edge","top-rail"],"type":"string"},"marginX":{"type":"number"},"marginY":{"type":"number"},"offsetX":{"type":"number"},"offsetY":{"type":"number"},"floorHeight":{"type":"number"}}},"PullPlacement_1":{"$ref":"#/definitions/__type_13"},"__type_14":{"type":"object","properties":{"profile":{"$ref":"#/definitions/MouldingProfile"},"inset":{"type":"number"}},"required":["inset","profile"]},"__type_15":{"description":"Stock section in inches: X is thickness, Y is face width, bottom to top.","type":"object","properties":{"id":{"type":"string"},"name":{"type":"string"},"family":{"type":"string"},"version":{"type":"number"},"width":{"type":"number"},"thickness":{"type":"number"},"springAngle":{"type":"number"},"points":{"type":"array","items":{"type":"array","items":[{"type":"number"},{"type":"number"}],"minItems":2,"maxItems":2}},"source":{"type":"string"},"sourceUrl":{"type":"string"},"accuracy":{"enum":["business","generic","reference-based"],"type":"string"}},"required":["accuracy","family","id","name","points","source","springAngle","thickness","version","width"]},"MouldingProfile":{"$ref":"#/definitions/__type_15"},"AppliedMoulding":{"$ref":"#/definitions/__type_14"},"__type_16":{"type":"object","properties":{"grainAxis":{"$ref":"#/definitions/GrainAxis"},"rotation":{"enum":[0,180,270,90],"type":"number"},"offset":{"type":"object","properties":{"u":{"type":"number"},"v":{"type":"number"},"unit":{"$ref":"#/definitions/LengthUnit"}},"required":["u","unit","v"]}}},"GrainAxis":{"enum":["x","y","z"],"type":"string"},"LengthUnit":{"description":"JSON-only specifications. Missing fields mean unspecified, not measured facts.","enum":["in","m","mm"],"type":"string"},"MaterialApplication":{"$ref":"#/definitions/__type_16"},"BackPanelStyle":{"enum":["flat","vertical-plank","vertical-shiplap"],"type":"string"},"DoorMechanism":{"enum":["bifold","hinged","lift-up","pocket","pull-down","tambour"],"type":"string"},"Array":{"type":"array","items":{"anyOf":[{"$ref":"#/definitions/DrawerOptions"},{"type":"null"}]}},"__type_17":{"type":"object","properties":{"pullPlacement":{"$ref":"#/definitions/PullPlacement"},"drawerSlide":{"$ref":"#/definitions/DrawerSlideSelection"},"drawerJoinery":{"enum":["rabbet","through-dovetail"],"type":"string"},"drawerBoxThickness":{"enum":[0.5,0.625,0.75],"type":"number"},"tray":{"description":"Per-row tray dimensions; the allocated opening remains unchanged.","type":"boolean"},"trayHeight":{"type":"number"},"pull":{"anyOf":[{"$ref":"#/definitions/GlbObjectInstance"},{"type":"null"}]},"openingMethod":{"enum":["finger-profile","pulls","push-to-open"],"type":"string"},"fingerProfile":{"type":"object","properties":{"height":{"type":"number"},"depth":{"type":"number"}},"required":["depth","height"]},"plumbingNotch":{"anyOf":[{"type":"object","properties":{"width":{"type":"number"},"depth":{"type":"number"},"offset":{"type":"number"}},"required":["depth","offset","width"]},{"type":"null"}]}}},"DrawerOptions":{"$ref":"#/definitions/__type_17"},"ShelfArray":{"$ref":"#/definitions/ShelfArray_1"},"__type_18":{"type":"object","properties":{"opening":{"$ref":"#/definitions/Opening"},"count":{"type":"number"},"overallHeight":{"type":"number"},"bottomOffset":{"type":"number"},"angle":{"type":"number"},"rail":{"type":"object","properties":{"height":{"type":"number"},"gap":{"type":"number"}},"required":["gap","height"]}},"required":["angle","count","opening"]},"__type_19":{"type":"object","properties":{"x":{"type":"number"},"y":{"type":"number"},"width":{"type":"number"},"height":{"type":"number"}},"required":["height","width","x","y"]},"Opening":{"$ref":"#/definitions/__type_19"},"ShelfArray_1":{"$ref":"#/definitions/__type_18"},"Array_1":{"type":"array","items":{"type":"object","properties":{"x":{"type":"number"},"y":{"type":"number"}},"required":["x","y"]}},"CabinetCurve":{"$ref":"#/definitions/CabinetCurve_1"},"__type_20":{"type":"object","properties":{"scope":{"enum":["cabinet","front"],"type":"string"},"profile":{"enum":["arc","rounded-both","rounded-left","rounded-right"],"type":"string"},"radius":{"type":"number"},"direction":{"enum":["inward","outward"],"type":"string"}},"required":["direction","profile","radius","scope"]},"CabinetCurve_1":{"$ref":"#/definitions/__type_20"},"NonNullable":{"type":"object","properties":{"left":{"enum":["concave","convex","square"],"type":"string"},"right":{"enum":["concave","convex","square"],"type":"string"},"radius":{"type":"number"}},"required":["left","radius","right"]},"CustomUnitDefinition":{"$ref":"#/definitions/__type"},"IncludedHardware":{"description":"Selections identified against an existing hardware allowance during a rolling upgrade.","$ref":"#/definitions/IncludedHardware_1"},"__type_21":{"description":"Selections identified against an existing hardware allowance during a rolling upgrade.","type":"object","properties":{"drawerSlide":{"const":"563F-auto","type":"string"},"hingeSystem":{"const":"blum-clip-110","type":"string"},"supportSystem":{"const":"axilo-auto","type":"string"}}},"IncludedHardware_1":{"$ref":"#/definitions/__type_21"},"__type_22":{"type":"object","properties":{"profile":{"$ref":"#/definitions/MouldingProfile"},"scale":{"type":"number"},"finish":{"$ref":"#/definitions/MaterialSelection","description":"Omitted finish follows the cabinet. Room crown defaults to white paint."}},"required":["profile","scale"]},"MaterialSelection":{"$ref":"#/definitions/MaterialSelection_1"},"__type_23":{"type":"object","properties":{"materialSheen":{"$ref":"#/definitions/MaterialSheen"},"texture":{"$ref":"#/definitions/BusinessTexture"},"flatGrain":{"enum":["automatic","horizontal","vertical"],"type":"string"},"material":{"$ref":"#/definitions/CabinetMaterial"},"paintColor":{"$ref":"#/definitions/CabinetPaint"},"materialDefinition":{"$ref":"#/definitions/MaterialDefinition","description":"Optional versioned snapshot, persisted with the design. Identity matches selection."}}},"MaterialSheen":{"enum":["matte","polished","satin","source"],"type":"string"},"BusinessTexture":{"$ref":"#/definitions/BusinessTexture_1"},"__type_24":{"type":"object","properties":{"wallpaper":{"$ref":"#/definitions/WallpaperFinish"},"sheetStock":{"type":"array","items":{"description":"Public, cost-free stock snapshot retained with the saved construction.","type":"object","properties":{"id":{"type":"string"},"length":{"type":"number"},"width":{"type":"number"},"thickness":{"type":"number"},"grain":{"enum":["free","length"],"type":"string"}},"required":["grain","id","length","thickness","width"]}},"paint":{"$ref":"#/definitions/PaintFinish"},"uses":{"type":"array","items":{"enum":["cabinet","countertop","floor","object","walls"],"type":"string"}},"materialKey":{"type":"string"},"libraryId":{"type":"string"},"id":{"type":"string"},"tenantId":{"type":"string"},"name":{"type":"string"},"width":{"description":"The real-world footprint of one image tile, in inches.","type":"number"},"height":{"type":"number"},"roughness":{"type":"number"},"maps":{"$ref":"#/definitions/Partial_2"}},"required":["height","id","maps","name","roughness","tenantId","uses","width"]},"WallpaperFinish":{"$ref":"#/definitions/WallpaperFinish_1"},"__type_25":{"type":"object","properties":{"brand":{"enum":["fb","morris"],"type":"string"},"pattern":{"type":"string"},"code":{"type":"string"},"colorway":{"type":"string"},"sourceUrl":{"type":"string"},"rollWidth":{"type":"number"},"verticalRepeat":{"type":"number"}},"required":["brand","code","colorway","pattern","rollWidth","sourceUrl"]},"WallpaperFinish_1":{"$ref":"#/definitions/__type_25"},"PaintFinish":{"$ref":"#/definitions/PaintFinish_1"},"PaintFinish_1":{"allOf":[{"type":"object","properties":{"brand":{"enum":["behr","bm","de","fb","glidden","sw","valspar"],"type":"string"},"code":{"type":"string"},"name":{"type":"string"},"hex":{"type":"string"}},"required":["brand","code","hex","name"]},{"type":"object","properties":{"surface":{"enum":["cabinet","drywall","plaster"],"type":"string"},"texture":{"type":"string"},"sheen":{"enum":["Eggshell","Flat","Matte","Satin","Semi-gloss"],"type":"string"},"source":{"enum":["catalog","manual"],"type":"string"}},"required":["sheen","source","surface","texture"]}]},"__type_26":{"type":"object","properties":{"normal":{"type":"object","properties":{"id":{"type":"string"},"url":{"type":"string"}},"required":["id","url"]},"albedo":{"type":"object","properties":{"id":{"type":"string"},"url":{"type":"string"}},"required":["id","url"]},"roughness":{"type":"object","properties":{"id":{"type":"string"},"url":{"type":"string"}},"required":["id","url"]},"metalness":{"type":"object","properties":{"id":{"type":"string"},"url":{"type":"string"}},"required":["id","url"]},"ao":{"type":"object","properties":{"id":{"type":"string"},"url":{"type":"string"}},"required":["id","url"]}}},"Partial_2":{"$ref":"#/definitions/__type_26"},"BusinessTexture_1":{"$ref":"#/definitions/__type_24"},"CabinetMaterial":{"enum":["cherry","maple","paint-grade","plain-white-oak","rift-white-oak","walnut"],"type":"string"},"CabinetPaint":{"enum":["navy-blue","sage-green","warm-cream","warm-gray","white"],"type":"string"},"MaterialDefinition":{"$ref":"#/definitions/MaterialDefinition_1"},"__type_27":{"type":"object","properties":{"version":{"type":"number","const":1},"id":{"type":"string"},"label":{"type":"string"},"substrate":{"type":"object","properties":{"type":{"enum":["mdf","paint-grade","particleboard","plywood","solid-wood","unspecified","wood"],"type":"string"},"species":{"type":"string"},"cut":{"enum":["plain-sawn","rift-sawn","unspecified"],"type":"string"}},"required":["type"]},"finish":{"type":"object","properties":{"system":{"type":"string"},"color":{"type":"string"}}},"pbr":{"description":"Preview values are inherited from the designer; they are not finish measurements.","type":"object","properties":{"color":{"type":"string"},"albedoTint":{"description":"Optional neutral/color multiplier for an albedo map; color is the fallback.","type":"string"},"roughness":{"type":"number"},"metalness":{"type":"number"},"ior":{"type":"number"},"specularIntensity":{"type":"number"},"normalStrength":{"type":"number"},"clearcoat":{"type":"number"},"clearcoatRoughness":{"type":"number"},"roughnessMapRange":{"description":"Linear roughness remap of the source scan, before its scalar multiplier.","type":"array","items":[{"type":"number"},{"type":"number"}],"minItems":2,"maxItems":2}},"required":["color"]},"textures":{"type":"object","properties":{"albedo":{"$ref":"#/definitions/TextureAsset"},"normal":{"$ref":"#/definitions/TextureAsset"},"roughness":{"$ref":"#/definitions/TextureAsset"},"metalness":{"$ref":"#/definitions/TextureAsset"},"ao":{"$ref":"#/definitions/TextureAsset"}}},"textureSize":{"description":"One tile: width across grain, height along grain. Shared by all slots.","type":"object","properties":{"width":{"type":"number"},"height":{"type":"number"},"unit":{"$ref":"#/definitions/LengthUnit"}},"required":["height","unit","width"]},"textureGrainAxis":{"description":"Source image direction along grain; independent of each part's grain axis.","enum":["u","v"],"type":"string"}},"required":["finish","id","label","pbr","substrate","version"]},"TextureAsset":{"$ref":"#/definitions/TextureAsset_1"},"__type_28":{"type":"object","properties":{"uri":{"type":"string"},"provenance":{"type":"object","properties":{"source":{"type":"string"},"license":{"type":"string"},"notes":{"type":"string"}},"required":["license","source"]}},"required":["provenance","uri"]},"TextureAsset_1":{"$ref":"#/definitions/__type_28"},"MaterialDefinition_1":{"$ref":"#/definitions/__type_27"},"MaterialSelection_1":{"$ref":"#/definitions/__type_23"},"CrownMoulding":{"$ref":"#/definitions/__type_22"},"FixtureSide":{"enum":["back","front","left","right"],"type":"string"},"__type_29":{"description":"Inches relative to countertop center; dimensions never resize the cabinet.","type":"object","properties":{"kind":{"$ref":"#/definitions/SinkKind"},"libraryObject":{"$ref":"#/definitions/GlbObjectInstance_1"},"faucet":{"anyOf":[{"$ref":"#/definitions/GlbObjectInstance"},{"type":"null"}]},"x":{"type":"number"},"width":{"type":"number"},"depth":{"type":"number"}},"required":["depth","kind","width","x"]},"SinkKind":{"enum":["farmhouse","oval","undermount","vessel"],"type":"string"},"GlbObjectInstance_1":{"$ref":"#/definitions/GlbObjectInstance"},"SinkAttachment":{"$ref":"#/definitions/__type_29"},"__type_30":{"type":"object","properties":{"scope":{"const":"design","type":"string"},"libraryId":{"type":"string"},"libraryVersion":{"type":"number"},"definition":{"$ref":"#/definitions/CustomUnitDefinition","description":"Immutable snapshot: publishing a later revision never changes a room."}},"required":["definition","libraryId","libraryVersion"]},"CustomCabinetInstance":{"$ref":"#/definitions/__type_30"},"__type_31":{"type":"object","properties":{"type":{"$ref":"#/definitions/StorageKind"},"shelves":{"type":"number"},"drawers":{"type":"number"},"rodHeight":{"type":"number"},"lowerRodHeight":{"type":"number"},"shelfSpacing":{"type":"number"},"dividerPercent":{"type":"number"},"doors":{"type":"boolean"},"back":{"type":"boolean"},"backStyle":{"$ref":"#/definitions/BackPanelStyle","description":"Missing on legacy rooms and interpreted as flat."},"angled":{"type":"boolean"}},"required":["angled","back","dividerPercent","doors","drawers","lowerRodHeight","rodHeight","shelfSpacing","shelves","type"]},"StorageKind":{"enum":["combination","double-hang","drawers","floating-shelves","overhead","shelving","shoes","single-hang"],"type":"string"},"OpenStorage":{"$ref":"#/definitions/__type_31"},"__type_32":{"type":"object","properties":{"texture":{"$ref":"#/definitions/BusinessTexture_1"},"sheets":{"type":"array","items":{"description":"Public, cost-free stock snapshot retained with the saved construction.","type":"object","properties":{"id":{"type":"string"},"length":{"type":"number"},"width":{"type":"number"},"thickness":{"type":"number"},"grain":{"enum":["free","length"],"type":"string"}},"required":["grain","id","length","thickness","width"]}}},"required":["sheets","texture"]},"InternalMaterial":{"$ref":"#/definitions/__type_32"},"Overlay":{"enum":["full-overlay","inset","partial-overlay"],"type":"string"},"ElementKind":{"enum":["appliance","base","fixture","object","panel","tall","wall-cabinet"],"type":"string"},"ApplianceFront":{"enum":["shaker","slab","stainless","style","vertical-slat"],"type":"string"},"RefrigeratorDoors":{"enum":["double","single-left","single-right","top-bottom-left","top-bottom-right"],"type":"string"},"ApplianceKind":{"enum":["coffee-maker","dishwasher","fisher-paykel-dd24dctx9","fisher-paykel-dd24dti9","microwave","miele-k-31222-ui","miele-ku-7175-d","miele-kwt-6322-ug","miele-t1-dryer","miele-w1-t1-stacked","miele-w1-washer","range","refrigerator","wall-oven"],"type":"string"},"BaseConfiguration":{"enum":["corner","door-drawer","farmhouse-sink","microwave-drawer","pullout","single-door","sink","three-drawer"],"type":"string"},"Placement":{"anyOf":[{"type":"object","properties":{"mode":{"type":"string","const":"wall"},"wall":{"$ref":"#/definitions/Wall"},"offset":{"type":"number"},"elevation":{"type":"number"},"rotation":{"type":"number"}},"required":["elevation","mode","offset","wall"]},{"type":"object","properties":{"mode":{"type":"string","const":"floor"},"x":{"type":"number"},"z":{"type":"number"},"rotation":{"type":"number"},"elevation":{"type":"number"}},"required":["mode","rotation","x","z"]},{"type":"object","properties":{"mode":{"type":"string","const":"hosted"},"hostId":{"type":"string"},"x":{"type":"number"},"z":{"type":"number"},"elevation":{"type":"number"},"rotation":{"type":"number"}},"required":["elevation","hostId","mode","rotation","x","z"]}]},"Wall":{"anyOf":[{"type":"string","pattern":"^segment-.*$"},{"enum":["back","front","left","right"],"type":"string"}]},"NativeDesignSnapshot":{"description":"Preserve all shared configuration, placement, reference and coordinate frames in a revision snapshot.","type":"object","properties":{"format":{"type":"string","const":"cabinitron-construction-design"},"version":{"type":"number","const":1},"provenance":{"type":"object","properties":{"workspace":{"type":"string"},"design":{"type":"string"},"revision":{"type":"number"}},"required":["design","revision","workspace"]},"study":{"$ref":"#/definitions/unknown"}},"required":["format","provenance","study","version"]},"unknown":{},"__type_33":{"type":"object","properties":{"connections":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"cabinetId":{"type":"string"},"ruleId":{"type":"string"},"kind":{"$ref":"#/definitions/FastenerKind"},"spec":{"type":"string"},"entryId":{"type":"string"},"receiverId":{"type":"string"},"position":{"$ref":"#/definitions/Vec3"},"axis":{"$ref":"#/definitions/Vec3"},"length":{"type":"number"},"diameter":{"type":"number"},"width":{"type":"number"},"headHeight":{"type":"number"},"penetration":{"type":"number"},"quantity":{"type":"number","const":1},"objectId":{"type":"string"},"extraMinutes":{"type":"number"},"replacesSupportScrew":{"type":"boolean"},"operations":{"type":"array","items":{"type":"object","properties":{"partId":{"type":"string"},"operation":{"$ref":"#/definitions/MachiningOperation"}},"required":["operation","partId"]}}},"required":["axis","cabinetId","diameter","entryId","extraMinutes","id","kind","length","operations","penetration","position","quantity","receiverId","replacesSupportScrew","ruleId","spec"]}},"unresolvedHardware":{"type":"array","items":{"type":"object","properties":{"cabinetId":{"type":"string"},"requirement":{"type":"string"}},"required":["cabinetId","requirement"]}},"unresolvedFastening":{"type":"array","items":{"type":"object","properties":{"cabinetId":{"type":"string"},"requirement":{"type":"string"}},"required":["cabinetId","requirement"]}},"supports":{"type":"array","items":{"$ref":"#/definitions/AxiloAssembly"}},"doorHinges":{"type":"array","items":{"allOf":[{"$ref":"#/definitions/ConcealedHingeAssembly"},{"type":"object","properties":{"cabinetId":{"type":"string"},"doorId":{"type":"string"}},"required":["cabinetId","doorId"]}]}},"drawerSlides":{"type":"array","items":{"type":"object","properties":{"cabinetId":{"type":"string"},"drawerId":{"type":"string"},"sku":{"type":"string"},"mount":{"enum":["side-mount","undermount"],"type":"string"},"travel":{"type":"number"},"contract":{"$ref":"#/definitions/FunctionalHardware_1"},"components":{"type":"array","items":{"type":"object","properties":{"sku":{"type":"string"},"hand":{"enum":["left","right"],"type":"string"},"role":{"enum":["carriage","lock","runner"],"type":"string"},"motion":{"$ref":"#/definitions/NonNullable_1"},"origin":{"$ref":"#/definitions/Vec3"},"size":{"$ref":"#/definitions/Vec3"}},"required":["hand","motion","origin","role","size","sku"]}},"mountingHoles":{"type":"array","items":{"$ref":"#/definitions/Vec3"}},"wallFeet":{"type":"number"},"bottomArea":{"type":"number"},"purchases":{"type":"array","items":{"type":"object","properties":{"sku":{"type":"string"},"unit":{"enum":["each","pack","pair","set"],"type":"string"},"quantity":{"type":"number"}},"required":["quantity","sku","unit"]}}},"required":["bottomArea","cabinetId","components","contract","drawerId","mount","mountingHoles","purchases","sku","travel","wallFeet"]}},"hardware":{"type":"array","items":{"$ref":"#/definitions/FabricationHardware"}},"schema":{"type":"string","const":"from-trees-fabrication"},"version":{"type":"number","const":2},"units":{"type":"string","const":"in"},"design":{"type":"object","properties":{"slug":{"type":"string"},"revision":{"type":"number"},"updatedAt":{"type":"string"}},"required":["revision","slug","updatedAt"]},"profile":{"$ref":"#/definitions/ConstructionProfile"},"assemblies":{"type":"array","items":{"type":"object","properties":{"profile":{"$ref":"#/definitions/ConstructionProfile_1"},"cabinetDesignations":{"type":"array","items":{"type":"string"}},"id":{"type":"string"},"name":{"type":"string"},"origin":{"$ref":"#/definitions/Vec3"},"rotation":{"type":"number"}},"required":["id","name","origin","rotation"]}},"parts":{"type":"array","items":{"type":"object","properties":{"purchase":{"description":"Stable construction identity alongside the original export row ID.","type":"object","properties":{"sku":{"type":"string"},"occurrence":{"type":"string"}},"required":["occurrence","sku"]},"drawerId":{"type":"string"},"connectionId":{"type":"string"},"componentId":{"type":"string"},"source":{"type":"object","properties":{"cabinetId":{"type":"string"},"definitionId":{"type":"string"},"partId":{"type":"string"},"occurrenceId":{"type":"string"}},"required":["cabinetId"]},"joinery":{"const":"through-dovetail","type":"string"},"machining":{"type":"array","items":{"$ref":"#/definitions/__type_34","description":"The local blank and its axes at the time of the cut. Later shaping may\\nrefit or rotate the finished stock, so keep that datum with the operation."}},"internalStock":{"type":"boolean"},"id":{"type":"string"},"assemblyId":{"type":"string"},"cabinetDesignations":{"type":"array","items":{"type":"string"}},"name":{"type":"string"},"front":{"description":"Optional parent front assembly; every stock member remains a separate part.","type":"object","properties":{"id":{"type":"string"},"name":{"type":"string"},"member":{"type":"string"}},"required":["id","member","name"]},"origin":{"$ref":"#/definitions/Vec3"},"size":{"$ref":"#/definitions/Vec3"},"grainAxis":{"enum":[0,1,2],"type":"number"},"thicknessAxis":{"description":"Explicit stock thickness for narrow strips whose width is below thickness.","enum":[0,1,2],"type":"number"},"stockThickness":{"description":"Purchased stock thickness when machining leaves a thinner finished section.","type":"number"},"backPanel":{"description":"Recognized back panel even when its user-facing name is generic.","type":"boolean"},"material":{"type":"string"},"materialKey":{"description":"Stable material identity; labels alone need not be unique.","type":"string"},"appearance":{"$ref":"#/definitions/SketchupAppearance"},"edgeBanding":{"description":"Exposed stock boundary, in this part's local machining coordinates.","type":"array","items":{"type":"object","properties":{"axis":{"enum":[0,1,2],"type":"number"},"side":{"enum":["max","min"],"type":"string"},"material":{"type":"string"},"materialKey":{"type":"string"},"appearance":{"$ref":"#/definitions/SketchupAppearance_1"}},"required":["appearance","axis","material","side"]}},"stockType":{"enum":["hardware","sheet","solid"],"type":"string"},"pockets":{"type":"array","items":{"type":"object","properties":{"source":{"enum":["hardware","sink"],"type":"string"},"origin":{"$ref":"#/definitions/Vec3"},"size":{"$ref":"#/definitions/Vec3"},"operation":{"enum":["dado","groove","mortise","rabbet"],"type":"string"}},"required":["operation","origin","size"]}},"mesh":{"type":"object","properties":{"vertices":{"type":"array","items":{"$ref":"#/definitions/Vec3"}},"faces":{"type":"array","items":{"type":"array","items":{"type":"number"}}}},"required":["faces","vertices"]},"basis":{"type":"array","items":[{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"}],"minItems":3,"maxItems":3}},"required":["assemblyId","grainAxis","id","material","name","origin","pockets","size","stockType"]}},"assumptions":{"type":"array","items":{"type":"string"}},"excluded":{"type":"array","items":{"type":"string"}},"roomObjects":{"type":"array","items":{"description":"Presentation geometry in world-space SketchUp inches; not fabrication stock.","type":"object","properties":{"id":{"type":"string"},"name":{"type":"string"},"category":{"$ref":"#/definitions/RoomObjectCategory"},"color":{"type":"string"},"opacity":{"type":"number"},"appearance":{"$ref":"#/definitions/SketchupAppearance"},"uv":{"type":"array","items":{"type":"array","items":[{"type":"number"},{"type":"number"}],"minItems":2,"maxItems":2}},"mesh":{"type":"object","properties":{"vertices":{"type":"array","items":{"$ref":"#/definitions/Vec3"}},"faces":{"type":"array","items":{"type":"array","items":{"type":"number"}}}},"required":["faces","vertices"]}},"required":["category","color","id","mesh","name","opacity"]}},"textures":{"$ref":"#/definitions/Record_2"}},"required":["assemblies","assumptions","design","excluded","parts","profile","schema","units","version"]},"Vec3":{"type":"array","items":[{"type":"number"},{"type":"number"},{"type":"number"}],"minItems":3,"maxItems":3},"__type_34":{"description":"The local blank and its axes at the time of the cut. Later shaping may\\nrefit or rotate the finished stock, so keep that datum with the operation.","type":"object","properties":{"kind":{"enum":["bore","clearance","counterbore","countersink","dado","dovetail-pins","dovetail-tails","groove","miter","mortise","notch","pilot","profile","rabbet","template","tenon","threaded hole"],"type":"string"},"source":{"enum":["construction","front","hardware","outline","shelf","sink","wall"],"type":"string"},"diameter":{"type":"number"},"mountId":{"type":"string"},"stationKey":{"type":"string"},"connectionId":{"type":"string"},"process":{"enum":["CNC","manual"],"type":"string"},"direction":{"enum":[-1,1],"type":"number"},"thread":{"type":"string"},"endDiameter":{"type":"number"},"template":{"type":"string"},"stock":{"$ref":"#/definitions/Vec3"},"origin":{"$ref":"#/definitions/Vec3_1"},"size":{"$ref":"#/definitions/Vec3_1"},"basis":{"type":"array","items":[{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"}],"minItems":3,"maxItems":3},"outline":{"type":"array","items":{"type":"array","items":[{"type":"number"},{"type":"number"}],"minItems":2,"maxItems":2}},"axis":{"enum":[0,1,2],"type":"number"},"cutter":{"type":"object","properties":{"vertices":{"type":"array","items":{"$ref":"#/definitions/Vec3"}},"faces":{"type":"array","items":{"type":"array","items":{"type":"number"}}}},"required":["faces","vertices"]},"mate":{"type":"string"},"depth":{"type":"number"},"thickness":{"type":"number"},"profile":{"type":"string"}},"required":["kind","source","stock"]},"Vec3_1":{"$ref":"#/definitions/Vec3"},"MachiningOperation":{"$ref":"#/definitions/__type_34"},"AxiloAssembly":{"type":"object","properties":{"system":{"type":"string","const":"adjustable-feet"},"nominal":{"type":"number"},"min":{"type":"number"},"max":{"type":"number"},"stations":{"type":"array","items":{"type":"object","properties":{"x":{"type":"number"},"depth":{"type":"number"},"hand":{"type":"number"},"clip":{"type":"boolean"}},"required":["clip","depth","hand","x"]}},"slabThickness":{"type":"number"},"setback":{"type":"number"},"extraMinutes":{"type":"number"},"cabinetId":{"type":"string"},"installedHeight":{"type":"number"},"purchases":{"type":"array","items":{"type":"object","properties":{"sku":{"type":"string"},"description":{"type":"string"},"quantity":{"type":"number"}},"required":["description","quantity","sku"]}}},"required":["cabinetId","extraMinutes","installedHeight","max","min","nominal","purchases","setback","slabThickness","stations","system"]},"ConcealedHingeAssembly":{"type":"object","properties":{"mechanism":{"type":"string","const":"hinged"},"hinge":{"type":"string"},"plate":{"$ref":"#/definitions/HingePlate_1"},"side":{"enum":["left","right"],"type":"string"},"cupFromEdge":{"type":"number"},"supportFromEdge":{"type":"number"},"plateFromBack":{"type":"number"},"plateHoleSpacing":{"type":"number"},"width":{"type":"number"},"height":{"type":"number"},"thickness":{"type":"number"},"stations":{"type":"array","items":{"type":"number"}},"weightLb":{"type":"number"},"estimatedWeight":{"type":"boolean"},"angle":{"type":"number"},"contract":{"$ref":"#/definitions/FunctionalHardware_1"}},"required":["angle","contract","cupFromEdge","estimatedWeight","height","hinge","mechanism","plate","plateFromBack","plateHoleSpacing","side","stations","supportFromEdge","thickness","weightLb","width"]},"HingePlate_1":{"enum":["173H7100","173H7130","175H5030.21","175H6000","175H6030"],"type":"string"},"NonNullable_1":{"enum":["moving","stationary"],"type":"string"},"FabricationHardware":{"allOf":[{"type":"object","properties":{"ownerId":{"type":"string"},"selection":{"type":"string"},"objectId":{"type":"string"},"assetId":{"type":"string"},"manufacturer":{"type":["null","string"]},"family":{"type":["null","string"]},"sku":{"type":["null","string"]},"contract":{"$ref":"#/definitions/FunctionalHardware_1"},"placement":{"$ref":"#/definitions/Omit"}},"required":["assetId","family","manufacturer","objectId","ownerId","selection","sku"]},{"type":"object","properties":{"mounts":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"matesWith":{"type":["null","string"]},"position":{"$ref":"#/definitions/ObjectVector","description":"Metadata is JSON data, independent of meshes, materials and renderer state."}},"required":["id","matesWith","position"]}},"unresolved":{"type":"array","items":{"type":"string"}},"incompatible":{"type":"array","items":{"type":"object","properties":{"dimension":{"enum":["depth","height","width"],"type":"string"},"min":{"type":"number"},"max":{"type":"number"}},"required":["dimension","max","min"]}}},"required":["incompatible","mounts","unresolved"]}]},"Omit":{"$ref":"#/definitions/Omit_1"},"__type_35":{"type":"object","properties":{"origin":{"$ref":"#/definitions/ObjectVector","description":"Fractions of the object's envelope, before its instance rotation."},"id":{"type":"string"},"rotation":{"$ref":"#/definitions/ObjectVector"},"anchor":{"$ref":"#/definitions/ObjectVector","description":"Fractions of the host envelope. Offsets stay in inches when the host resizes."},"offset":{"$ref":"#/definitions/ObjectVector"},"targetId":{"description":"Absent means the cabinet body; otherwise a physical panel/section part ID.","type":"string"},"dimensions":{"$ref":"#/definitions/ObjectDimensions"},"materialMode":{"enum":["cabinet","custom","original"],"type":"string"}},"required":["anchor","dimensions","id","materialMode","offset","origin","rotation"]},"Omit_1":{"$ref":"#/definitions/__type_35"},"ConstructionProfile":{"allOf":[{"description":"Inches. These are editable fabrication assumptions, never saved design edits.","type":"object","properties":{"carcassThickness":{"type":"number","default":0.75},"dadoDepth":{"type":"number","default":0.375},"backThickness":{"type":"number","default":0.25},"backGrooveDepth":{"type":"number","default":0.25},"stretcherWidth":{"type":"number","default":3},"drawerThickness":{"type":"number","default":0.625},"drawerRabbetDepth":{"type":"number","default":0.3125},"drawerBottomThickness":{"type":"number","default":0.375},"drawerGrooveDepth":{"type":"number","default":0.25},"drawerBottomInset":{"type":"number","default":0.5},"drawerSideHeight":{"type":"number","default":6},"drawerWidthDeduction":{"type":"number","default":1.25},"drawerDepthDeduction":{"type":"number","default":3},"shakerRailWidth":{"type":"number","default":2},"shakerPanelThickness":{"type":"number","default":0.25},"shakerGrooveDepth":{"type":"number","default":0.25}},"required":["backGrooveDepth","backThickness","carcassThickness","dadoDepth","drawerBottomInset","drawerBottomThickness","drawerDepthDeduction","drawerGrooveDepth","drawerRabbetDepth","drawerSideHeight","drawerThickness","drawerWidthDeduction","shakerGrooveDepth","shakerPanelThickness","shakerRailWidth","stretcherWidth"]},{"type":"object","properties":{"frameJoint":{"anyOf":[{"type":"object","properties":{"length":{"type":"number"},"thickness":{"type":"number"},"shoulder":{"type":"number"}},"required":["length","shoulder","thickness"]},{"const":"butt","type":"string"}]},"hingeSystem":{"$ref":"#/definitions/HingeSystem"},"hingePlate":{"$ref":"#/definitions/HingePlate"},"connections":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"kind":{"$ref":"#/definitions/FastenerKind"},"spec":{"type":"string"},"target":{"$ref":"#/definitions/JointTarget"},"entryComponent":{"type":"string"},"receiverComponent":{"type":"string"},"face":{"enum":["X+","X-","Y+","Y-","Z+","Z-"],"type":"string"},"side":{"enum":["both","left","right"],"type":"string"},"diameter":{"type":"number"},"length":{"type":"number"},"width":{"description":"Head diameter for headed fasteners, outside crown width for staples.","type":"number"},"headHeight":{"type":"number"},"seat":{"type":"number"},"stations":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"edge":{"enum":["front","rear"],"type":"string"},"distance":{"type":"number"},"rightDistance":{"type":"number"},"crossOffset":{"type":"number"}},"required":["distance","edge","id"]}},"holes":{"type":"array","items":{"type":"object","properties":{"kind":{"enum":["bore","clearance","counterbore","countersink","pilot","threaded hole"],"type":"string"},"member":{"enum":["entry","receiver"],"type":"string"},"diameter":{"type":"number"},"depth":{"type":"number"},"process":{"enum":["CNC","manual"],"type":"string"},"endDiameter":{"type":"number"},"thread":{"type":"string"}},"required":["depth","diameter","kind","member","process"]}},"objectId":{"type":"string"},"extraMinutes":{"type":"number"}},"required":["diameter","holes","id","kind","length","seat","side","spec","stations","target"]}},"supportSystem":{"$ref":"#/definitions/SupportSelection"},"supportPlinth":{"enum":["axilo-clips","independent"],"type":"string"},"supportLoadKgPerFoot":{"type":"number"},"supportMinutesPerFoot":{"type":"number"},"doorLeafWeightLb":{"type":"number"},"drawerSlide":{"$ref":"#/definitions/DrawerSlideSelection"},"drawerJoinery":{"enum":["rabbet","through-dovetail"],"type":"string"}}}]},"ConstructionProfile_1":{"$ref":"#/definitions/ConstructionProfile"},"SketchupAppearance":{"$ref":"#/definitions/SketchupAppearance_1"},"__type_36":{"type":"object","properties":{"color":{"type":"string"},"opacity":{"type":"number"},"definition":{"$ref":"#/definitions/MaterialDefinition"},"texture":{"type":"string"},"textureSize":{"type":"array","items":[{"type":"number"},{"type":"number"}],"minItems":2,"maxItems":2},"grainAxis":{"enum":["u","v"],"type":"string"}},"required":["color","opacity"]},"SketchupAppearance_1":{"$ref":"#/definitions/__type_36"},"RoomObjectCategory":{"enum":["Appliances","Countertops","Doors","Fixtures","Floors","Hardware","Mouldings","Objects","Openings","Sinks","Walls","Windows"],"type":"string"},"Record_2":{"$ref":"#/definitions/Record_3"},"__type_37":{"type":"object"},"Record_3":{"$ref":"#/definitions/__type_37"},"FabricationManifest":{"$ref":"#/definitions/__type_33"},"__type_38":{"type":"object","properties":{"purchase":{"description":"Stable construction identity alongside the original export row ID.","type":"object","properties":{"sku":{"type":"string"},"occurrence":{"type":"string"}},"required":["occurrence","sku"]},"drawerId":{"type":"string"},"connectionId":{"type":"string"},"componentId":{"type":"string"},"source":{"type":"object","properties":{"cabinetId":{"type":"string"},"definitionId":{"type":"string"},"partId":{"type":"string"},"occurrenceId":{"type":"string"}},"required":["cabinetId"]},"joinery":{"const":"through-dovetail","type":"string"},"machining":{"type":"array","items":{"$ref":"#/definitions/MachiningOperation","description":"The local blank and its axes at the time of the cut. Later shaping may\\nrefit or rotate the finished stock, so keep that datum with the operation."}},"internalStock":{"type":"boolean"},"id":{"type":"string"},"assemblyId":{"type":"string"},"cabinetDesignations":{"type":"array","items":{"type":"string"}},"name":{"type":"string"},"front":{"description":"Optional parent front assembly; every stock member remains a separate part.","type":"object","properties":{"id":{"type":"string"},"name":{"type":"string"},"member":{"type":"string"}},"required":["id","member","name"]},"origin":{"$ref":"#/definitions/Vec3"},"size":{"$ref":"#/definitions/Vec3"},"grainAxis":{"enum":[0,1,2],"type":"number"},"thicknessAxis":{"description":"Explicit stock thickness for narrow strips whose width is below thickness.","enum":[0,1,2],"type":"number"},"stockThickness":{"description":"Purchased stock thickness when machining leaves a thinner finished section.","type":"number"},"backPanel":{"description":"Recognized back panel even when its user-facing name is generic.","type":"boolean"},"material":{"type":"string"},"materialKey":{"description":"Stable material identity; labels alone need not be unique.","type":"string"},"appearance":{"$ref":"#/definitions/SketchupAppearance"},"edgeBanding":{"description":"Exposed stock boundary, in this part's local machining coordinates.","type":"array","items":{"type":"object","properties":{"axis":{"enum":[0,1,2],"type":"number"},"side":{"enum":["max","min"],"type":"string"},"material":{"type":"string"},"materialKey":{"type":"string"},"appearance":{"$ref":"#/definitions/SketchupAppearance_1"}},"required":["appearance","axis","material","side"]}},"stockType":{"enum":["hardware","sheet","solid"],"type":"string"},"pockets":{"type":"array","items":{"type":"object","properties":{"source":{"enum":["hardware","sink"],"type":"string"},"origin":{"$ref":"#/definitions/Vec3"},"size":{"$ref":"#/definitions/Vec3"},"operation":{"enum":["dado","groove","mortise","rabbet"],"type":"string"}},"required":["operation","origin","size"]}},"mesh":{"type":"object","properties":{"vertices":{"type":"array","items":{"$ref":"#/definitions/Vec3"}},"faces":{"type":"array","items":{"type":"array","items":{"type":"number"}}}},"required":["faces","vertices"]},"basis":{"type":"array","items":[{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"},{"$ref":"#/definitions/Vec3"}],"minItems":3,"maxItems":3}},"required":["assemblyId","grainAxis","id","material","name","origin","pockets","size","stockType"]},"FabricationPart":{"$ref":"#/definitions/__type_38"},"__type_39":{"type":"object","properties":{"id":{"type":"string"},"kind":{"$ref":"#/definitions/FastenerKind"},"spec":{"type":"string"},"target":{"$ref":"#/definitions/JointTarget"},"entryComponent":{"type":"string"},"receiverComponent":{"type":"string"},"face":{"enum":["X+","X-","Y+","Y-","Z+","Z-"],"type":"string"},"side":{"enum":["both","left","right"],"type":"string"},"diameter":{"type":"number"},"length":{"type":"number"},"width":{"description":"Head diameter for headed fasteners, outside crown width for staples.","type":"number"},"headHeight":{"type":"number"},"seat":{"type":"number"},"stations":{"type":"array","items":{"type":"object","properties":{"id":{"type":"string"},"edge":{"enum":["front","rear"],"type":"string"},"distance":{"type":"number"},"rightDistance":{"type":"number"},"crossOffset":{"type":"number"}},"required":["distance","edge","id"]}},"holes":{"type":"array","items":{"type":"object","properties":{"kind":{"enum":["bore","clearance","counterbore","countersink","pilot","threaded hole"],"type":"string"},"member":{"enum":["entry","receiver"],"type":"string"},"diameter":{"type":"number"},"depth":{"type":"number"},"process":{"enum":["CNC","manual"],"type":"string"},"endDiameter":{"type":"number"},"thread":{"type":"string"}},"required":["depth","diameter","kind","member","process"]}},"objectId":{"type":"string"},"extraMinutes":{"type":"number"}},"required":["diameter","holes","id","kind","length","seat","side","spec","stations","target"]},"ConnectionRule":{"$ref":"#/definitions/__type_39"},"__type_40":{"type":"object","properties":{"id":{"type":"string"},"cabinetId":{"type":"string"},"ruleId":{"type":"string"},"kind":{"$ref":"#/definitions/FastenerKind"},"spec":{"type":"string"},"entryId":{"type":"string"},"receiverId":{"type":"string"},"position":{"$ref":"#/definitions/Vec3"},"axis":{"$ref":"#/definitions/Vec3"},"length":{"type":"number"},"diameter":{"type":"number"},"width":{"type":"number"},"headHeight":{"type":"number"},"penetration":{"type":"number"},"quantity":{"type":"number","const":1},"objectId":{"type":"string"},"extraMinutes":{"type":"number"},"replacesSupportScrew":{"type":"boolean"},"operations":{"type":"array","items":{"type":"object","properties":{"partId":{"type":"string"},"operation":{"$ref":"#/definitions/MachiningOperation"}},"required":["operation","partId"]}}},"required":["axis","cabinetId","diameter","entryId","extraMinutes","id","kind","length","operations","penetration","position","quantity","receiverId","replacesSupportScrew","ruleId","spec"]},"FastenerOccurrence":{"$ref":"#/definitions/__type_40"},"NativeLibraryPackage":{"type":"object","properties":{"format":{"type":"string","const":"cabinitron-construction-library"},"version":{"type":"number","const":1},"units":{"type":"string","const":"in"},"entries":{"type":"array","items":{"$ref":"#/definitions/NativeLibraryEntry"}},"dependencies":{"type":"array","items":{"$ref":"#/definitions/LibraryDependency"}}},"required":["dependencies","entries","format","units","version"]},"NativeLibraryEntry":{"type":"object","properties":{"name":{"type":"string"},"description":{"type":"string"},"tags":{"type":"array","items":{"type":"string"}},"provenance":{"type":"object","properties":{"id":{"type":"string"},"revision":{"type":["null","number"]}},"required":["id","revision"]},"definition":{"$ref":"#/definitions/CustomUnitDefinition"}},"required":["definition","description","name","provenance","tags"]},"LibraryDependency":{"type":"object","properties":{"object":{"$ref":"#/definitions/GlbObjectInstance","description":"Immutable source snapshot. Destination catalogs supply their own identities and rates."},"sha256":{"type":"string"},"maps":{"$ref":"#/definitions/Record_4"}},"required":["maps","object","sha256"]},"__type_41":{"type":"object"},"Record_4":{"$ref":"#/definitions/__type_41"},"CompatibilityDiagnostic":{"type":"object","properties":{"status":{"enum":["exact","unresolved","unsupported"],"type":"string"},"path":{"type":"string"},"message":{"type":"string"}},"required":["message","path","status"]}}`),Bv={$schema:Ov,$id:Fv,definitions:kv},zv="http://json-schema.org/draft-07/schema#",$v="https://raw.githubusercontent.com/from-trees/ctron-parametric-object/v1.0.0/schemas/v1/cabinetDefinition.json",Vv="types.json#/definitions/CustomUnitDefinition",Hv={$schema:zv,$id:$v,$ref:Vv},Ad=new Uv({strict:!1});Ad.addSchema(Bv);const Gv=Ad.compile(Hv),ui=["width","height","depth"],Wv=["x","y","z"],Ru=32*1024*1024;function jv(n){var i,r,s,a,o;if(!n.length||n.length>Ru)throw Error("Choose a file up to 32 MiB.");let e;if(n[0]===80&&n[1]===75){let c=0,l=0;const d=new Set,f=Ay(n,{filter:p=>{if(l+=p.originalSize,++c>1024||l>Ru||p.compression!==0||d.has(p.name)||!(p.name==="library.json"||/^assets\/[a-f0-9]{64}$/.test(p.name)))throw Error("Invalid native library archive.");return d.add(p.name),p.name==="library.json"}});if(!f["library.json"])throw Error("Missing library manifest.");e=JSON.parse(vd(f["library.json"]))}else e=JSON.parse(new TextDecoder().decode(n));let t;if((e==null?void 0:e.format)==="cabinitron-construction-library"&&e.version===1&&e.units==="in"?t=(i=e.entries)==null?void 0:i.map(c=>c.definition):(e==null?void 0:e.format)==="cabinitron-construction-design"&&e.version===1?t=(s=(r=e.study)==null?void 0:r.elements)==null?void 0:s.map(c=>{var l;return(l=c.customCabinet)==null?void 0:l.definition}).filter(Boolean):t=[e],!(t!=null&&t.length)||t.length>100)throw Error("Choose a cabinet definition or a v1 package with 1–100 editable cabinets.");for(const c of t){if(!Gv(c)||ui.some(l=>!(c[l]>0)||c[l]>1e4))throw Error("Invalid or unsupported cabinet definition.");if(((a=c.parts)==null?void 0:a.length)>5e3)throw Error("This viewer supports up to 5,000 parts per cabinet.");if((o=c.parts)!=null&&o.some(l=>ui.some(d=>!(l[d]>0))))throw Error("Part dimensions must be positive.")}return t}function qv(n,e){return(n.parts??[]).map(t=>{const i={...t},r=t.thicknessAxis??(t.kind==="shelf"?"height":t.kind==="dummy-panel"?"depth":["panel","carcass","divider"].includes(t.kind)?ui.reduce((s,a)=>t[s]<=t[a]?s:a):null);return ui.forEach((s,a)=>{const o=Wv[a],c=e[s]/n[s];i[s]=s!==r&&t[s]>.75?t[s]*c:t[s],Math.abs(t[o]+t[s]-n[s])<.001?i[o]=e[s]-i[s]:o==="z"&&["door","drawer","dummy-panel"].includes(t.kind)||(i[o]=t[o]*c)}),i})}const Xv=1,Yv="unit-mwdwoejf-a",Kv="Floating Vanity",Zv=29,Jv=30,Qv=20.125,e0=.125,t0={id:"section-mwdwoejf-9",type:"section",sectionType:"doors",properties:{doorCount:2}},n0=[{kind:"carcass",name:"Left side panel",x:0,y:0,z:0,width:.75,height:30,depth:20.125,id:"unit-mwdwoejf-a-carcass-0"},{kind:"carcass",name:"Right side panel",x:28.25,y:0,z:0,width:.75,height:30,depth:20.125,id:"unit-mwdwoejf-a-carcass-1"},{kind:"carcass",name:"Bottom panel",x:0,y:0,z:0,width:29,height:.75,depth:20.125,id:"unit-mwdwoejf-a-carcass-2"},{kind:"carcass",name:"Top panel",x:0,y:29.25,z:0,width:29,height:.75,depth:20.125,id:"unit-mwdwoejf-a-carcass-3"},{id:"part-mwdwon8t-c",kind:"panel",profileMode:"cabinet",x:.75,y:.75,z:19.625,width:27.5,height:28.5,depth:.5},{id:"part-mwdwphjk-e",kind:"shelf",profileMode:"cabinet",x:.75,y:24.5,z:.47352941176470587,width:27.5,height:.75,depth:18.941176470588236},{id:"part-mwdwqbad-h",kind:"door",profileMode:"cabinet",x:.875,y:.875,z:-.75,width:13.5625,height:23.5,depth:.75,name:"Left door",door:{mechanism:"hinged",travel:21.25,slatSize:1,side:"left"}},{id:"part-mwdwqbad-i",kind:"door",profileMode:"cabinet",x:14.5625,y:.875,z:-.75,width:13.5625,height:23.5,depth:.75,name:"Right door",door:{mechanism:"hinged",travel:21.25,slatSize:1,side:"right"}},{id:"part-mwdwxx3c-x",kind:"door",profileMode:"cabinet",x:.875,y:25.375,z:-.75,width:27.25,height:3.75,depth:.75,door:{mechanism:"pull-down",side:"left",travel:27.25,slatSize:1}}],Rd={version:Xv,id:Yv,name:Kv,width:Zv,height:Jv,depth:Qv,reveal:e0,root:t0,parts:n0},gt=n=>document.getElementById(n),Ws=gt("scene"),Yi=new Jh,kt=new Ko,Bi=new ar,Cn=new Y_({antialias:!0});Cn.setPixelRatio(Math.min(devicePixelRatio,2));Cn.setClearColor(15658727);Cn.shadowMap.enabled=!0;Cn.shadowMap.type=Pu;Cn.domElement.setAttribute("aria-label","3D cabinet preview");Ws.append(Cn.domElement);Yi.add(Bi);const js=new Z_(kt,Cn.domElement);js.maxPolarAngle=Math.PI*.93;js.addEventListener("change",ic);Yi.add(new of(16774886,12634814,2.3));const tn=new uf(16773337,2.6);tn.position.set(80,140,90);tn.castShadow=!0;tn.shadow.mapSize.set(2048,2048);tn.shadow.normalBias=.04;Yi.add(tn);const hr=new rn(new mr(1,1),new nf({opacity:.14}));hr.rotation.x=-Math.PI/2;hr.receiveShadow=!0;Yi.add(hr);const Ya=new Map;function i0(n){return Ya.has(n)||Ya.set(n,new rf({color:n,roughness:.76})),Ya.get(n)}const Cd=new nd({color:6770231,transparent:!0,opacity:.45});let Os=[Rd],Fs=Rd,mt={},cr=48;function ic(){Cn.render(Yi,kt)}function Pd(){const n=Ws.clientWidth,e=Ws.clientHeight;if(!n||!e)return;Cn.setSize(n,e,!1);const t=n/e,i=cr/2;kt.left=-i*Math.max(1,t),kt.right=-kt.left,kt.top=i*Math.max(1,1/t),kt.bottom=-kt.top,kt.updateProjectionMatrix(),ic()}function Dd(){const n=new qi().setFromObject(Bi);if(n.isEmpty())return;const e=n.getSize(new X),t=n.getCenter(new X);cr=Math.max(e.length()*1.22,1),kt.near=.001*cr,kt.far=cr*15,js.target.copy(t),kt.position.copy(t).addScaledVector(new X(1,.66,1.5).normalize(),cr*2),kt.zoom=1,js.update(),Pd()}function r0(n){const e=new fi(n.width,n.height,n.depth),t=["door","drawer","dummy-panel"].includes(n.kind),i=new rn(e,i0(t?12819827:n.kind==="shelf"?12560263:11900272));i.position.set(n.x+n.width/2,n.y+n.height/2,-n.z-n.depth/2),i.castShadow=i.receiveShadow=!0;const r=new id(new sd(e),Cd);r.visible=gt("edges").checked,i.add(r),i.visible=!t||gt("fronts").checked,Bi.add(i)}function zo(n=!1){for(const i of[...Bi.children])Bi.remove(i),i.traverse(r=>{var s;return(s=r.geometry)==null?void 0:s.dispose()});const e=qv(Fs,mt);if(e.length)e.forEach(r0);else{const i=new fi(mt.width,mt.height,mt.depth),r=new id(new sd(i),Cd);i.dispose(),r.position.set(mt.width/2,mt.height/2,-mt.depth/2),Bi.add(r)}gt("details").textContent=e.length?e.length+" part envelopes. Hardware, profiles and machining details are omitted.":"Envelope only. This cabinet has no explicit part layout.";const t=Math.max(...Object.values(mt));hr.scale.setScalar(t*20),hr.position.y=-.04,tn.target.position.set(mt.width/2,0,-mt.depth/2),Yi.add(tn.target),tn.position.copy(tn.target.position).add(new X(t*2,t*4,t*3)),Object.assign(tn.shadow.camera,{left:-t*2,right:t*2,top:t*2,bottom:-t*2,near:.01,far:t*12}),tn.shadow.camera.updateProjectionMatrix(),gt("dimensions").textContent=ui.map(i=>Number(mt[i].toFixed(3))).join(" × ")+" in",n?Dd():ic()}function ea(n){Fs=Os[n],mt=Object.fromEntries(ui.map(t=>[t,Fs[t]])),gt("title").textContent=Fs.name,gt("controls").replaceChildren();for(const t of ui){let o=function(c){const l=c.valueAsNumber;if(!Number.isFinite(l)||l<Number(c.min)||l>Number(c.max)){c.value=mt[t];return}mt[t]=Number(l.toFixed(4)),a.value=s.value=mt[t],zo()};var e=o;const i=document.createElement("div");i.className="dimension";const r=document.createElement("label");r.textContent=t[0].toUpperCase()+t.slice(1),r.htmlFor=t;const s=document.createElement("input"),a=document.createElement("input");s.type="number",s.id=t,a.type="range",a.setAttribute("aria-label","Explore "+t);for(const c of[s,a])c.min=Math.min(mt[t],Math.max(.125,mt[t]/2)),c.max=Math.max(mt[t]*1.75,1),c.step="any",c.value=mt[t];s.addEventListener("change",()=>o(s)),a.addEventListener("input",()=>o(a)),i.append(r,s,a),gt("controls").append(i)}zo(!0)}gt("fit").onclick=Dd;gt("reset").onclick=()=>ea(Number(gt("choose").value)||0);gt("fronts").onchange=gt("edges").onchange=()=>zo();gt("choose").onchange=n=>ea(Number(n.target.value));gt("file").onchange=async n=>{const e=n.target.files[0];if(n.target.value="",!!e)try{if(e.size>32*1024*1024)throw Error("Choose a file up to 32 MiB.");Os=jv(new Uint8Array(await e.arrayBuffer())),gt("choose").replaceChildren(...Os.map((i,r)=>new Option(i.name,String(r)))),gt("chooser").hidden=Os.length===1,ea(0),gt("message").textContent=""}catch(t){gt("message").textContent=t instanceof SyntaxError?"This file does not contain valid JSON.":t.message}};new ResizeObserver(Pd).observe(Ws);ea(0);
