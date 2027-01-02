
(()=>{var zn="128";var S6=0,Q9=1,I6=2;var Vn=1,F6=2,Ze=3,X3=0,y1=1,e0=2,On=1;var je=0,Ke=1,M9=2,C9=3,T9=4,U6=5,ee=100,D6=101,R6=102,P9=103,_9=104,G6=200,L6=201,H6=202,N6=203,Wn=204,Jn=205,k6=206,Y6=207,z6=208,V6=209,O6=210,W6=0,J6=1,Z6=2,o4=3,X6=4,j6=5,K6=6,q6=7,j3=0,$6=1,A7=2,qe=0,e7=1,t7=2,n7=3,i7=4,r7=5,Zn=300,g5=301,m5=302,b9=303,S9=304,B5=306,E5=307,se=1e3,r2=1001,a4=1002,m1=1003,I9=1004;var F9=1005;var K1=1006,s7=1007;var w5=1008;var x5=1009,o7=1010,a7=1011,B3=1012,c7=1013,g3=1014,O2=1015,E3=1016,l7=1017,h7=1018,f7=1019,$e=1020,u7=1021,E0=1022,R1=1023,d7=1024,p7=1025;var re=1026,it=1027,g7=1028,m7=1029,B7=1030,E7=1031,w7=1032,x7=1033,U9=33776,D9=33777,R9=33778,G9=33779,L9=35840,H9=35841,N9=35842,k9=35843,v7=36196,Y9=37492,z9=37496,y7=37808,Q7=37809,M7=37810,C7=37811,T7=37812,P7=37813,_7=37814,b7=37815,S7=37816,I7=37817,F7=37818,U7=37819,D7=37820,R7=37821,G7=36492,L7=37840,H7=37841,N7=37842,k7=37843,Y7=37844,z7=37845,V7=37846,O7=37847,W7=37848,J7=37849,Z7=37850,X7=37851,j7=37852,K7=37853,q7=2200,$7=2201,Ar=2202,w3=2300,x3=2301,C8=2302,te=2400,ne=2401,v3=2402,v5=2500,Xn=2501,er=0;var Qe=3e3,y5=3001,jn=3007,Kn=3002,tr=3003,qn=3004,$n=3005,Ai=3006,nr=3200,ir=3201,Me=0,rr=1;var T8=7680;var sr=519,rt=35044,y3=35048;var V9="300 es",_2=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[A]===void 0&&(n[A]=[]),n[A].indexOf(e)===-1&&n[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[A]!==void 0&&n[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let n=this._listeners[A.type];if(n!==void 0){A.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,A);A.target=null}}},C1=[];for(let t=0;t<256;t++)C1[t]=(t<16?"0":"")+t.toString(16);var P8=Math.PI/180,c4=180/Math.PI;function s2(){let t=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(C1[t&255]+C1[t>>8&255]+C1[t>>16&255]+C1[t>>24&255]+"-"+C1[A&255]+C1[A>>8&255]+"-"+C1[A>>16&15|64]+C1[A>>24&255]+"-"+C1[e&63|128]+C1[e>>8&255]+"-"+C1[e>>16&255]+C1[e>>24&255]+C1[n&255]+C1[n>>8&255]+C1[n>>16&255]+C1[n>>24&255]).toUpperCase()}function k1(t,A,e){return Math.max(A,Math.min(e,t))}function or(t,A){return(t%A+A)%A}function _8(t,A,e){return(1-e)*t+e*A}function O9(t){return(t&t-1)===0&&t!==0}function ar(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function cr(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}var Z=class{constructor(A=0,e=0){this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A,e){return e!==void 0?(console.warn("THREE.Vector2: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(A,e)):(this.x+=A.x,this.y+=A.y,this)}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A,e){return e!==void 0?(console.warn("THREE.Vector2: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(A,e)):(this.x-=A.x,this.y-=A.y,this)}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,n=this.y,i=A.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,n=this.y-A.y;return e*e+n*n}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e,n){return n!==void 0&&console.warn("THREE.Vector2: offset has been removed from .fromBufferAttribute()."),this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-A.x,s=this.y-A.y;return this.x=r*n-s*i+A.x,this.y=r*i+s*n+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}};Z.prototype.isVector2=!0;var B1=class{constructor(){this.elements=[1,0,0,0,1,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix3: the constructor no longer reads arguments. use .set() instead.")}set(A,e,n,i,r,s,o,a,c){let l=this.elements;return l[0]=A,l[1]=i,l[2]=o,l[3]=e,l[4]=r,l[5]=a,l[6]=n,l[7]=s,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,n=A.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(A,e,n){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let n=A.elements,i=e.elements,r=this.elements,s=n[0],o=n[3],a=n[6],c=n[1],l=n[4],h=n[7],f=n[2],u=n[5],p=n[8],m=i[0],B=i[3],g=i[6],d=i[1],w=i[4],y=i[7],M=i[2],E=i[5],_=i[8];return r[0]=s*m+o*d+a*M,r[3]=s*B+o*w+a*E,r[6]=s*g+o*y+a*_,r[1]=c*m+l*d+h*M,r[4]=c*B+l*w+h*E,r[7]=c*g+l*y+h*_,r[2]=f*m+u*d+p*M,r[5]=f*B+u*w+p*E,r[8]=f*g+u*y+p*_,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],n=A[1],i=A[2],r=A[3],s=A[4],o=A[5],a=A[6],c=A[7],l=A[8];return e*s*l-e*o*c-n*r*l+n*o*a+i*r*c-i*s*a}invert(){let A=this.elements,e=A[0],n=A[1],i=A[2],r=A[3],s=A[4],o=A[5],a=A[6],c=A[7],l=A[8],h=l*s-o*c,f=o*a-l*r,u=c*r-s*a,p=e*h+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return A[0]=h*m,A[1]=(i*c-l*n)*m,A[2]=(o*n-i*s)*m,A[3]=f*m,A[4]=(l*e-i*a)*m,A[5]=(i*r-o*e)*m,A[6]=u*m,A[7]=(n*a-c*e)*m,A[8]=(s*e-n*r)*m,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,n,i,r,s,o){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*s+c*o)+s+A,-i*c,i*a,-i*(-c*s+a*o)+o+e,0,0,1),this}scale(A,e){let n=this.elements;return n[0]*=A,n[3]*=A,n[6]*=A,n[1]*=e,n[4]*=e,n[7]*=e,this}rotate(A){let e=Math.cos(A),n=Math.sin(A),i=this.elements,r=i[0],s=i[3],o=i[6],a=i[1],c=i[4],l=i[7];return i[0]=e*r+n*a,i[3]=e*s+n*c,i[6]=e*o+n*l,i[1]=-n*r+e*a,i[4]=-n*s+e*c,i[7]=-n*o+e*l,this}translate(A,e){let n=this.elements;return n[0]+=A*n[2],n[3]+=A*n[5],n[6]+=A*n[8],n[1]+=e*n[2],n[4]+=e*n[5],n[7]+=e*n[8],this}equals(A){let e=this.elements,n=A.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(A,e=0){for(let n=0;n<9;n++)this.elements[n]=A[n+e];return this}toArray(A=[],e=0){let n=this.elements;return A[e]=n[0],A[e+1]=n[1],A[e+2]=n[2],A[e+3]=n[3],A[e+4]=n[4],A[e+5]=n[5],A[e+6]=n[6],A[e+7]=n[7],A[e+8]=n[8],A}clone(){return new this.constructor().fromArray(this.elements)}};B1.prototype.isMatrix3=!0;var G0,Z2=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{G0===void 0&&(G0=document.createElementNS("http://www.w3.org/1999/xhtml","canvas")),G0.width=A.width,G0.height=A.height;let n=G0.getContext("2d");A instanceof ImageData?n.putImageData(A,0,0):n.drawImage(A,0,0,A.width,A.height),e=G0}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}},lr=0,_1=class t extends _2{constructor(A=t.DEFAULT_IMAGE,e=t.DEFAULT_MAPPING,n=r2,i=r2,r=K1,s=w5,o=R1,a=x5,c=1,l=Qe){super(),Object.defineProperty(this,"id",{value:lr++}),this.uuid=s2(),this.name="",this.image=A,this.mipmaps=[],this.mapping=e,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Z(0,0),this.repeat=new Z(1,1),this.center=new Z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=l,this.version=0,this.onUpdate=null}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.image=A.image,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.encoding=A.encoding,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(this.image!==void 0){let i=this.image;if(i.uuid===void 0&&(i.uuid=s2()),!e&&A.images[i.uuid]===void 0){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(b8(i[s].image)):r.push(b8(i[s]))}else r=b8(i);A.images[i.uuid]={uuid:i.uuid,url:r}}n.image=i.uuid}return e||(A.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Zn)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case se:A.x=A.x-Math.floor(A.x);break;case r2:A.x=A.x<0?0:1;break;case a4:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case se:A.y=A.y-Math.floor(A.y);break;case r2:A.y=A.y<0?0:1;break;case a4:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&this.version++}};_1.DEFAULT_IMAGE=void 0;_1.DEFAULT_MAPPING=Zn;_1.prototype.isTexture=!0;function b8(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Z2.getDataURL(t):t.data?{data:Array.prototype.slice.call(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var WA=class{constructor(A=0,e=0,n=0,i=1){this.x=A,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,n,i){return this.x=A,this.y=e,this.z=n,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A,e){return e!==void 0?(console.warn("THREE.Vector4: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(A,e)):(this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this)}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A,e){return e!==void 0?(console.warn("THREE.Vector4: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(A,e)):(this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this)}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,n=this.y,i=this.z,r=this.w,s=A.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*r,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,n,i,r,a=A.elements,c=a[0],l=a[4],h=a[8],f=a[1],u=a[5],p=a[9],m=a[2],B=a[6],g=a[10];if(Math.abs(l-f)<.01&&Math.abs(h-m)<.01&&Math.abs(p-B)<.01){if(Math.abs(l+f)<.1&&Math.abs(h+m)<.1&&Math.abs(p+B)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(u+1)/2,M=(g+1)/2,E=(l+f)/4,_=(h+m)/4,F=(p+B)/4;return w>y&&w>M?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=_/n):y>M?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=F/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=_/r,i=F/r),this.set(n,i,r,e),this}let d=Math.sqrt((B-p)*(B-p)+(h-m)*(h-m)+(f-l)*(f-l));return Math.abs(d)<.001&&(d=1),this.x=(B-p)/d,this.y=(h-m)/d,this.z=(f-l)/d,this.w=Math.acos((c+u+g-1)/2),this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this.z=Math.max(A.z,Math.min(e.z,this.z)),this.w=Math.max(A.w,Math.min(e.w,this.w)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this.z=Math.max(A,Math.min(e,this.z)),this.w=Math.max(A,Math.min(e,this.w)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this.z=A.z+(e.z-A.z)*n,this.w=A.w+(e.w-A.w)*n,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e,n){return n!==void 0&&console.warn("THREE.Vector4: offset has been removed from .fromBufferAttribute()."),this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}};WA.prototype.isVector4=!0;var T2=class extends _2{constructor(A,e,n){super(),this.width=A,this.height=e,this.depth=1,this.scissor=new WA(0,0,A,e),this.scissorTest=!1,this.viewport=new WA(0,0,A,e),n=n||{},this.texture=new _1(void 0,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.image={},this.texture.image.width=A,this.texture.image.height=e,this.texture.image.depth=1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:K1,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null}setTexture(A){A.image={width:this.width,height:this.height,depth:this.depth},this.texture=A}setSize(A,e,n=1){(this.width!==A||this.height!==e||this.depth!==n)&&(this.width=A,this.height=e,this.depth=n,this.texture.image.width=A,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.width=A.width,this.height=A.height,this.depth=A.depth,this.viewport.copy(A.viewport),this.texture=A.texture.clone(),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.depthTexture=A.depthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}};T2.prototype.isWebGLRenderTarget=!0;var l4=class extends T2{constructor(A,e,n){super(A,e,n),this.samples=4}copy(A){return super.copy.call(this,A),this.samples=A.samples,this}};l4.prototype.isWebGLMultisampleRenderTarget=!0;var E1=class{constructor(A=0,e=0,n=0,i=1){this._x=A,this._y=e,this._z=n,this._w=i}static slerp(A,e,n,i){return console.warn("THREE.Quaternion: Static .slerp() has been deprecated. Use qm.slerpQuaternions( qa, qb, t ) instead."),n.slerpQuaternions(A,e,i)}static slerpFlat(A,e,n,i,r,s,o){let a=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],f=r[s+0],u=r[s+1],p=r[s+2],m=r[s+3];if(o===0){A[e+0]=a,A[e+1]=c,A[e+2]=l,A[e+3]=h;return}if(o===1){A[e+0]=f,A[e+1]=u,A[e+2]=p,A[e+3]=m;return}if(h!==m||a!==f||c!==u||l!==p){let B=1-o,g=a*f+c*u+l*p+h*m,d=g>=0?1:-1,w=1-g*g;if(w>Number.EPSILON){let M=Math.sqrt(w),E=Math.atan2(M,g*d);B=Math.sin(B*E)/M,o=Math.sin(o*E)/M}let y=o*d;if(a=a*B+f*y,c=c*B+u*y,l=l*B+p*y,h=h*B+m*y,B===1-o){let M=1/Math.sqrt(a*a+c*c+l*l+h*h);a*=M,c*=M,l*=M,h*=M}}A[e]=a,A[e+1]=c,A[e+2]=l,A[e+3]=h}static multiplyQuaternionsFlat(A,e,n,i,r,s){let o=n[i],a=n[i+1],c=n[i+2],l=n[i+3],h=r[s],f=r[s+1],u=r[s+2],p=r[s+3];return A[e]=o*p+l*h+a*u-c*f,A[e+1]=a*p+l*f+c*h-o*u,A[e+2]=c*p+l*u+o*f-a*h,A[e+3]=l*p-o*h-a*f-c*u,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,n,i){return this._x=A,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e){if(!(A&&A.isEuler))throw new Error("THREE.Quaternion: .setFromEuler() now expects an Euler rotation rather than a Vector3 and order.");let n=A._x,i=A._y,r=A._z,s=A._order,o=Math.cos,a=Math.sin,c=o(n/2),l=o(i/2),h=o(r/2),f=a(n/2),u=a(i/2),p=a(r/2);switch(s){case"XYZ":this._x=f*l*h+c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h-f*u*p;break;case"YXZ":this._x=f*l*h+c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h+f*u*p;break;case"ZXY":this._x=f*l*h-c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h-f*u*p;break;case"ZYX":this._x=f*l*h-c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h+f*u*p;break;case"YZX":this._x=f*l*h+c*u*p,this._y=c*u*h+f*l*p,this._z=c*l*p-f*u*h,this._w=c*l*h-f*u*p;break;case"XZY":this._x=f*l*h-c*u*p,this._y=c*u*h-f*l*p,this._z=c*l*p+f*u*h,this._w=c*l*h+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e!==!1&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let n=e/2,i=Math.sin(n);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10],f=n+o+h;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(l-a)*u,this._y=(r-c)*u,this._z=(s-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(l-a)/u,this._x=.25*u,this._y=(i+s)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-c)/u,this._x=(i+s)/u,this._y=.25*u,this._z=(a+l)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(s-i)/u,this._x=(r+c)/u,this._y=(a+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let n=A.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=n):(this._x=0,this._y=-A.z,this._z=A.y,this._w=n)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=n),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(k1(this.dot(A),-1,1)))}rotateTowards(A,e){let n=this.angleTo(A);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A,e){return e!==void 0?(console.warn("THREE.Quaternion: .multiply() now only accepts one argument. Use .multiplyQuaternions( a, b ) instead."),this.multiplyQuaternions(A,e)):this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let n=A._x,i=A._y,r=A._z,s=A._w,o=e._x,a=e._y,c=e._z,l=e._w;return this._x=n*l+s*o+i*c-r*a,this._y=i*l+s*a+r*o-n*c,this._z=r*l+s*c+n*a-i*o,this._w=s*l-n*o-i*a-r*c,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let n=this._x,i=this._y,r=this._z,s=this._w,o=s*A._w+n*A._x+i*A._y+r*A._z;if(o<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,o=-o):this.copy(A),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let a=1-o*o;if(a<=Number.EPSILON){let u=1-e;return this._w=u*s+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this._onChangeCallback(),this}let c=Math.sqrt(a),l=Math.atan2(c,o),h=Math.sin((1-e)*l)/c,f=Math.sin(e*l)/c;return this._w=s*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(A,e,n){this.copy(A).slerp(e,n)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}};E1.prototype.isQuaternion=!0;var x=class{constructor(A=0,e=0,n=0){this.x=A,this.y=e,this.z=n}set(A,e,n){return n===void 0&&(n=this.z),this.x=A,this.y=e,this.z=n,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A,e){return e!==void 0?(console.warn("THREE.Vector3: .add() now only accepts one argument. Use .addVectors( a, b ) instead."),this.addVectors(A,e)):(this.x+=A.x,this.y+=A.y,this.z+=A.z,this)}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A,e){return e!==void 0?(console.warn("THREE.Vector3: .sub() now only accepts one argument. Use .subVectors( a, b ) instead."),this.subVectors(A,e)):(this.x-=A.x,this.y-=A.y,this.z-=A.z,this)}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A,e){return e!==void 0?(console.warn("THREE.Vector3: .multiply() now only accepts one argument. Use .multiplyVectors( a, b ) instead."),this.multiplyVectors(A,e)):(this.x*=A.x,this.y*=A.y,this.z*=A.z,this)}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return A&&A.isEuler||console.error("THREE.Vector3: .applyEuler() now expects an Euler rotation rather than a Vector3 and order."),this.applyQuaternion(W9.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion(W9.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,n=this.y,i=this.z,r=A.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,n=this.y,i=this.z,r=A.elements,s=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(A){let e=this.x,n=this.y,i=this.z,r=A.x,s=A.y,o=A.z,a=A.w,c=a*e+s*i-o*n,l=a*n+o*e-r*i,h=a*i+r*n-s*e,f=-r*e-s*n-o*i;return this.x=c*a+f*-r+l*-o-h*-s,this.y=l*a+f*-s+h*-r-c*-o,this.z=h*a+f*-o+c*-s-l*-r,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,n=this.y,i=this.z,r=A.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this.z=Math.max(A.z,Math.min(e.z,this.z)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this.z=Math.max(A,Math.min(e,this.z)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this.z=A.z+(e.z-A.z)*n,this}cross(A,e){return e!==void 0?(console.warn("THREE.Vector3: .cross() now only accepts one argument. Use .crossVectors( a, b ) instead."),this.crossVectors(A,e)):this.crossVectors(this,A)}crossVectors(A,e){let n=A.x,i=A.y,r=A.z,s=e.x,o=e.y,a=e.z;return this.x=i*a-r*o,this.y=r*s-n*a,this.z=n*o-i*s,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let n=A.dot(this)/e;return this.copy(A).multiplyScalar(n)}projectOnPlane(A){return S8.copy(this).projectOnVector(A),this.sub(S8)}reflect(A){return this.sub(S8.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(A)/e;return Math.acos(k1(n,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,n=this.y-A.y,i=this.z-A.z;return e*e+n*n+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,n){let i=Math.sin(e)*A;return this.x=i*Math.sin(n),this.y=Math.cos(e)*A,this.z=i*Math.cos(n),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,n){return this.x=A*Math.sin(e),this.y=n,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),n=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e,n){return n!==void 0&&console.warn("THREE.Vector3: offset has been removed from .fromBufferAttribute()."),this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}};x.prototype.isVector3=!0;var S8=new x,W9=new E1,h1=class{constructor(A=new x(1/0,1/0,1/0),e=new x(-1/0,-1/0,-1/0)){this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,o=-1/0;for(let a=0,c=A.length;a<c;a+=3){let l=A[a],h=A[a+1],f=A[a+2];l<e&&(e=l),h<n&&(n=h),f<i&&(i=f),l>r&&(r=l),h>s&&(s=h),f>o&&(o=f)}return this.min.set(e,n,i),this.max.set(r,s,o),this}setFromBufferAttribute(A){let e=1/0,n=1/0,i=1/0,r=-1/0,s=-1/0,o=-1/0;for(let a=0,c=A.count;a<c;a++){let l=A.getX(a),h=A.getY(a),f=A.getZ(a);l<e&&(e=l),h<n&&(n=h),f<i&&(i=f),l>r&&(r=l),h>s&&(s=h),f>o&&(o=f)}return this.min.set(e,n,i),this.max.set(r,s,o),this}setFromPoints(A){this.makeEmpty();for(let e=0,n=A.length;e<n;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let n=Le.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(n),this.max.copy(A).add(n),this}setFromObject(A){return this.makeEmpty(),this.expandByObject(A)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return A===void 0&&(console.warn("THREE.Box3: .getCenter() target is now required"),A=new x),this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return A===void 0&&(console.warn("THREE.Box3: .getSize() target is now required"),A=new x),this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A){A.updateWorldMatrix(!1,!1);let e=A.geometry;e!==void 0&&(e.boundingBox===null&&e.computeBoundingBox(),I8.copy(e.boundingBox),I8.applyMatrix4(A.matrixWorld),this.union(I8));let n=A.children;for(let i=0,r=n.length;i<r;i++)this.expandByObject(n[i]);return this}containsPoint(A){return!(A.x<this.min.x||A.x>this.max.x||A.y<this.min.y||A.y>this.max.y||A.z<this.min.z||A.z>this.max.z)}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e===void 0&&(console.warn("THREE.Box3: .getParameter() target is now required"),e=new x),e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return!(A.max.x<this.min.x||A.min.x>this.max.x||A.max.y<this.min.y||A.min.y>this.max.y||A.max.z<this.min.z||A.min.z>this.max.z)}intersectsSphere(A){return this.clampPoint(A.center,Le),Le.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,n;return A.normal.x>0?(e=A.normal.x*this.min.x,n=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,n=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,n+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,n+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,n+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,n+=A.normal.z*this.min.z),e<=-A.constant&&n>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(He),Nt.subVectors(this.max,He),L0.subVectors(A.a,He),H0.subVectors(A.b,He),N0.subVectors(A.c,He),G2.subVectors(H0,L0),L2.subVectors(N0,H0),g0.subVectors(L0,N0);let e=[0,-G2.z,G2.y,0,-L2.z,L2.y,0,-g0.z,g0.y,G2.z,0,-G2.x,L2.z,0,-L2.x,g0.z,0,-g0.x,-G2.y,G2.x,0,-L2.y,L2.x,0,-g0.y,g0.x,0];return!F8(e,L0,H0,N0,Nt)||(e=[1,0,0,0,1,0,0,0,1],!F8(e,L0,H0,N0,Nt))?!1:(kt.crossVectors(G2,L2),e=[kt.x,kt.y,kt.z],F8(e,L0,H0,N0,Nt))}clampPoint(A,e){return e===void 0&&(console.warn("THREE.Box3: .clampPoint() target is now required"),e=new x),e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return Le.copy(A).clamp(this.min,this.max).sub(A).length()}getBoundingSphere(A){return A===void 0&&console.error("THREE.Box3: .getBoundingSphere() target is now required"),this.getCenter(A.center),A.radius=this.getSize(Le).length()*.5,A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(v2[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),v2[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),v2[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),v2[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),v2[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),v2[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),v2[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),v2[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(v2),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}};h1.prototype.isBox3=!0;var v2=[new x,new x,new x,new x,new x,new x,new x,new x],Le=new x,I8=new h1,L0=new x,H0=new x,N0=new x,G2=new x,L2=new x,g0=new x,He=new x,Nt=new x,kt=new x,m0=new x;function F8(t,A,e,n,i){for(let r=0,s=t.length-3;r<=s;r+=3){m0.fromArray(t,r);let o=i.x*Math.abs(m0.x)+i.y*Math.abs(m0.y)+i.z*Math.abs(m0.z),a=A.dot(m0),c=e.dot(m0),l=n.dot(m0);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>o)return!1}return!0}var hr=new h1,J9=new x,U8=new x,D8=new x,X2=class{constructor(A=new x,e=-1){this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let n=this.center;e!==void 0?n.copy(e):hr.setFromPoints(A).getCenter(n);let i=0;for(let r=0,s=A.length;r<s;r++)i=Math.max(i,n.distanceToSquared(A[r]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let n=this.center.distanceToSquared(A);return e===void 0&&(console.warn("THREE.Sphere: .clampPoint() target is now required"),e=new x),e.copy(A),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return A===void 0&&(console.warn("THREE.Sphere: .getBoundingBox() target is now required"),A=new h1),this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){D8.subVectors(A,this.center);let e=D8.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.add(D8.multiplyScalar(i/n)),this.radius+=i}return this}union(A){return U8.subVectors(A.center,this.center).normalize().multiplyScalar(A.radius),this.expandByPoint(J9.copy(A.center).add(U8)),this.expandByPoint(J9.copy(A.center).sub(U8)),this}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},y2=new x,R8=new x,Yt=new x,H2=new x,G8=new x,zt=new x,L8=new x,j2=class{constructor(A=new x,e=new x(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e===void 0&&(console.warn("THREE.Ray: .at() target is now required"),e=new x),e.copy(this.direction).multiplyScalar(A).add(this.origin)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,y2)),this}closestPointToPoint(A,e){e===void 0&&(console.warn("THREE.Ray: .closestPointToPoint() target is now required"),e=new x),e.subVectors(A,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=y2.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(y2.copy(this.direction).multiplyScalar(e).add(this.origin),y2.distanceToSquared(A))}distanceSqToSegment(A,e,n,i){R8.copy(A).add(e).multiplyScalar(.5),Yt.copy(e).sub(A).normalize(),H2.copy(this.origin).sub(R8);let r=A.distanceTo(e)*.5,s=-this.direction.dot(Yt),o=H2.dot(this.direction),a=-H2.dot(Yt),c=H2.lengthSq(),l=Math.abs(1-s*s),h,f,u,p;if(l>0)if(h=s*a-o,f=s*o-a,p=r*l,h>=0)if(f>=-p)if(f<=p){let m=1/l;h*=m,f*=m,u=h*(h+s*f+2*o)+f*(s*h+f+2*a)+c}else f=r,h=Math.max(0,-(s*f+o)),u=-h*h+f*(f+2*a)+c;else f=-r,h=Math.max(0,-(s*f+o)),u=-h*h+f*(f+2*a)+c;else f<=-p?(h=Math.max(0,-(-s*r+o)),f=h>0?-r:Math.min(Math.max(-r,-a),r),u=-h*h+f*(f+2*a)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-a),r),u=f*(f+2*a)+c):(h=Math.max(0,-(s*r+o)),f=h>0?r:Math.min(Math.max(-r,-a),r),u=-h*h+f*(f+2*a)+c);else f=s>0?-r:r,h=Math.max(0,-(s*f+o)),u=-h*h+f*(f+2*a)+c;return n&&n.copy(this.direction).multiplyScalar(h).add(this.origin),i&&i.copy(Yt).multiplyScalar(f).add(R8),u}intersectSphere(A,e){y2.subVectors(A.center,this.origin);let n=y2.dot(this.direction),i=y2.dot(y2)-n*n,r=A.radius*A.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=n-s,a=n+s;return o<0&&a<0?null:o<0?this.at(a,e):this.at(o,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(A.normal)+A.constant)/e;return n>=0?n:null}intersectPlane(A,e){let n=this.distanceToPlane(A);return n===null?null:this.at(n,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let n,i,r,s,o,a,c=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(A.min.x-f.x)*c,i=(A.max.x-f.x)*c):(n=(A.max.x-f.x)*c,i=(A.min.x-f.x)*c),l>=0?(r=(A.min.y-f.y)*l,s=(A.max.y-f.y)*l):(r=(A.max.y-f.y)*l,s=(A.min.y-f.y)*l),n>s||r>i||((r>n||n!==n)&&(n=r),(s<i||i!==i)&&(i=s),h>=0?(o=(A.min.z-f.z)*h,a=(A.max.z-f.z)*h):(o=(A.max.z-f.z)*h,a=(A.min.z-f.z)*h),n>a||o>i)||((o>n||n!==n)&&(n=o),(a<i||i!==i)&&(i=a),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(A){return this.intersectBox(A,y2)!==null}intersectTriangle(A,e,n,i,r){G8.subVectors(e,A),zt.subVectors(n,A),L8.crossVectors(G8,zt);let s=this.direction.dot(L8),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;H2.subVectors(this.origin,A);let a=o*this.direction.dot(zt.crossVectors(H2,zt));if(a<0)return null;let c=o*this.direction.dot(G8.cross(H2));if(c<0||a+c>s)return null;let l=-o*H2.dot(L8);return l<0?null:this.at(l/s,r)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},uA=class t{constructor(){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],arguments.length>0&&console.error("THREE.Matrix4: the constructor no longer reads arguments. use .set() instead.")}set(A,e,n,i,r,s,o,a,c,l,h,f,u,p,m,B){let g=this.elements;return g[0]=A,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=s,g[9]=o,g[13]=a,g[2]=c,g[6]=l,g[10]=h,g[14]=f,g[3]=u,g[7]=p,g[11]=m,g[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(A){let e=this.elements,n=A.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(A){let e=this.elements,n=A.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,n){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(A,e,n){return this.set(A.x,e.x,n.x,0,A.y,e.y,n.y,0,A.z,e.z,n.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,n=A.elements,i=1/k0.setFromMatrixColumn(A,0).length(),r=1/k0.setFromMatrixColumn(A,1).length(),s=1/k0.setFromMatrixColumn(A,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){A&&A.isEuler||console.error("THREE.Matrix4: .makeRotationFromEuler() now expects a Euler rotation rather than a Vector3 and order.");let e=this.elements,n=A.x,i=A.y,r=A.z,s=Math.cos(n),o=Math.sin(n),a=Math.cos(i),c=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(A.order==="XYZ"){let f=s*l,u=s*h,p=o*l,m=o*h;e[0]=a*l,e[4]=-a*h,e[8]=c,e[1]=u+p*c,e[5]=f-m*c,e[9]=-o*a,e[2]=m-f*c,e[6]=p+u*c,e[10]=s*a}else if(A.order==="YXZ"){let f=a*l,u=a*h,p=c*l,m=c*h;e[0]=f+m*o,e[4]=p*o-u,e[8]=s*c,e[1]=s*h,e[5]=s*l,e[9]=-o,e[2]=u*o-p,e[6]=m+f*o,e[10]=s*a}else if(A.order==="ZXY"){let f=a*l,u=a*h,p=c*l,m=c*h;e[0]=f-m*o,e[4]=-s*h,e[8]=p+u*o,e[1]=u+p*o,e[5]=s*l,e[9]=m-f*o,e[2]=-s*c,e[6]=o,e[10]=s*a}else if(A.order==="ZYX"){let f=s*l,u=s*h,p=o*l,m=o*h;e[0]=a*l,e[4]=p*c-u,e[8]=f*c+m,e[1]=a*h,e[5]=m*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*a,e[10]=s*a}else if(A.order==="YZX"){let f=s*a,u=s*c,p=o*a,m=o*c;e[0]=a*l,e[4]=m-f*h,e[8]=p*h+u,e[1]=h,e[5]=s*l,e[9]=-o*l,e[2]=-c*l,e[6]=u*h+p,e[10]=f-m*h}else if(A.order==="XZY"){let f=s*a,u=s*c,p=o*a,m=o*c;e[0]=a*l,e[4]=-h,e[8]=c*l,e[1]=f*h+m,e[5]=s*l,e[9]=u*h-p,e[2]=p*h-u,e[6]=o*l,e[10]=m*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(fr,A,ur)}lookAt(A,e,n){let i=this.elements;return W1.subVectors(A,e),W1.lengthSq()===0&&(W1.z=1),W1.normalize(),N2.crossVectors(n,W1),N2.lengthSq()===0&&(Math.abs(n.z)===1?W1.x+=1e-4:W1.z+=1e-4,W1.normalize(),N2.crossVectors(n,W1)),N2.normalize(),Vt.crossVectors(W1,N2),i[0]=N2.x,i[4]=Vt.x,i[8]=W1.x,i[1]=N2.y,i[5]=Vt.y,i[9]=W1.y,i[2]=N2.z,i[6]=Vt.z,i[10]=W1.z,this}multiply(A,e){return e!==void 0?(console.warn("THREE.Matrix4: .multiply() now only accepts one argument. Use .multiplyMatrices( a, b ) instead."),this.multiplyMatrices(A,e)):this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let n=A.elements,i=e.elements,r=this.elements,s=n[0],o=n[4],a=n[8],c=n[12],l=n[1],h=n[5],f=n[9],u=n[13],p=n[2],m=n[6],B=n[10],g=n[14],d=n[3],w=n[7],y=n[11],M=n[15],E=i[0],_=i[4],F=i[8],U=i[12],L=i[1],k=i[5],R=i[9],P=i[13],S=i[2],D=i[6],I=i[10],J=i[14],AA=i[3],j=i[7],aA=i[11],oA=i[15];return r[0]=s*E+o*L+a*S+c*AA,r[4]=s*_+o*k+a*D+c*j,r[8]=s*F+o*R+a*I+c*aA,r[12]=s*U+o*P+a*J+c*oA,r[1]=l*E+h*L+f*S+u*AA,r[5]=l*_+h*k+f*D+u*j,r[9]=l*F+h*R+f*I+u*aA,r[13]=l*U+h*P+f*J+u*oA,r[2]=p*E+m*L+B*S+g*AA,r[6]=p*_+m*k+B*D+g*j,r[10]=p*F+m*R+B*I+g*aA,r[14]=p*U+m*P+B*J+g*oA,r[3]=d*E+w*L+y*S+M*AA,r[7]=d*_+w*k+y*D+M*j,r[11]=d*F+w*R+y*I+M*aA,r[15]=d*U+w*P+y*J+M*oA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],n=A[4],i=A[8],r=A[12],s=A[1],o=A[5],a=A[9],c=A[13],l=A[2],h=A[6],f=A[10],u=A[14],p=A[3],m=A[7],B=A[11],g=A[15];return p*(+r*a*h-i*c*h-r*o*f+n*c*f+i*o*u-n*a*u)+m*(+e*a*u-e*c*f+r*s*f-i*s*u+i*c*l-r*a*l)+B*(+e*c*h-e*o*u-r*s*h+n*s*u+r*o*l-n*c*l)+g*(-i*o*l-e*a*h+e*o*f+i*s*h-n*s*f+n*a*l)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,n){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=n),this}invert(){let A=this.elements,e=A[0],n=A[1],i=A[2],r=A[3],s=A[4],o=A[5],a=A[6],c=A[7],l=A[8],h=A[9],f=A[10],u=A[11],p=A[12],m=A[13],B=A[14],g=A[15],d=h*B*c-m*f*c+m*a*u-o*B*u-h*a*g+o*f*g,w=p*f*c-l*B*c-p*a*u+s*B*u+l*a*g-s*f*g,y=l*m*c-p*h*c+p*o*u-s*m*u-l*o*g+s*h*g,M=p*h*a-l*m*a-p*o*f+s*m*f+l*o*B-s*h*B,E=e*d+n*w+i*y+r*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let _=1/E;return A[0]=d*_,A[1]=(m*f*r-h*B*r-m*i*u+n*B*u+h*i*g-n*f*g)*_,A[2]=(o*B*r-m*a*r+m*i*c-n*B*c-o*i*g+n*a*g)*_,A[3]=(h*a*r-o*f*r-h*i*c+n*f*c+o*i*u-n*a*u)*_,A[4]=w*_,A[5]=(l*B*r-p*f*r+p*i*u-e*B*u-l*i*g+e*f*g)*_,A[6]=(p*a*r-s*B*r-p*i*c+e*B*c+s*i*g-e*a*g)*_,A[7]=(s*f*r-l*a*r+l*i*c-e*f*c-s*i*u+e*a*u)*_,A[8]=y*_,A[9]=(p*h*r-l*m*r-p*n*u+e*m*u+l*n*g-e*h*g)*_,A[10]=(s*m*r-p*o*r+p*n*c-e*m*c-s*n*g+e*o*g)*_,A[11]=(l*o*r-s*h*r-l*n*c+e*h*c+s*n*u-e*o*u)*_,A[12]=M*_,A[13]=(l*m*i-p*h*i+p*n*f-e*m*f-l*n*B+e*h*B)*_,A[14]=(p*o*i-s*m*i-p*n*a+e*m*a+s*n*B-e*o*B)*_,A[15]=(s*h*i-l*o*i+l*n*a-e*h*a-s*n*f+e*o*f)*_,this}scale(A){let e=this.elements,n=A.x,i=A.y,r=A.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],n=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(A,e,n){return this.set(1,0,0,A,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),n=Math.sin(A);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),n=Math.sin(A);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),n=Math.sin(A);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,s=A.x,o=A.y,a=A.z,c=r*s,l=r*o;return this.set(c*s+n,c*o-i*a,c*a+i*o,0,c*o+i*a,l*o+n,l*a-i*s,0,c*a-i*o,l*a+i*s,r*a*a+n,0,0,0,0,1),this}makeScale(A,e,n){return this.set(A,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(A,e,n){return this.set(1,e,n,0,A,1,n,0,A,e,1,0,0,0,0,1),this}compose(A,e,n){let i=this.elements,r=e._x,s=e._y,o=e._z,a=e._w,c=r+r,l=s+s,h=o+o,f=r*c,u=r*l,p=r*h,m=s*l,B=s*h,g=o*h,d=a*c,w=a*l,y=a*h,M=n.x,E=n.y,_=n.z;return i[0]=(1-(m+g))*M,i[1]=(u+y)*M,i[2]=(p-w)*M,i[3]=0,i[4]=(u-y)*E,i[5]=(1-(f+g))*E,i[6]=(B+d)*E,i[7]=0,i[8]=(p+w)*_,i[9]=(B-d)*_,i[10]=(1-(f+m))*_,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,n){let i=this.elements,r=k0.set(i[0],i[1],i[2]).length(),s=k0.set(i[4],i[5],i[6]).length(),o=k0.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),A.x=i[12],A.y=i[13],A.z=i[14],e2.copy(this);let c=1/r,l=1/s,h=1/o;return e2.elements[0]*=c,e2.elements[1]*=c,e2.elements[2]*=c,e2.elements[4]*=l,e2.elements[5]*=l,e2.elements[6]*=l,e2.elements[8]*=h,e2.elements[9]*=h,e2.elements[10]*=h,e.setFromRotationMatrix(e2),n.x=r,n.y=s,n.z=o,this}makePerspective(A,e,n,i,r,s){s===void 0&&console.warn("THREE.Matrix4: .makePerspective() has been redefined and has a new signature. Please check the docs.");let o=this.elements,a=2*r/(e-A),c=2*r/(n-i),l=(e+A)/(e-A),h=(n+i)/(n-i),f=-(s+r)/(s-r),u=-2*s*r/(s-r);return o[0]=a,o[4]=0,o[8]=l,o[12]=0,o[1]=0,o[5]=c,o[9]=h,o[13]=0,o[2]=0,o[6]=0,o[10]=f,o[14]=u,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,e,n,i,r,s){let o=this.elements,a=1/(e-A),c=1/(n-i),l=1/(s-r),h=(e+A)*a,f=(n+i)*c,u=(s+r)*l;return o[0]=2*a,o[4]=0,o[8]=0,o[12]=-h,o[1]=0,o[5]=2*c,o[9]=0,o[13]=-f,o[2]=0,o[6]=0,o[10]=-2*l,o[14]=-u,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let e=this.elements,n=A.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(A,e=0){for(let n=0;n<16;n++)this.elements[n]=A[n+e];return this}toArray(A=[],e=0){let n=this.elements;return A[e]=n[0],A[e+1]=n[1],A[e+2]=n[2],A[e+3]=n[3],A[e+4]=n[4],A[e+5]=n[5],A[e+6]=n[6],A[e+7]=n[7],A[e+8]=n[8],A[e+9]=n[9],A[e+10]=n[10],A[e+11]=n[11],A[e+12]=n[12],A[e+13]=n[13],A[e+14]=n[14],A[e+15]=n[15],A}};uA.prototype.isMatrix4=!0;var k0=new x,e2=new uA,fr=new x(0,0,0),ur=new x(1,1,1),N2=new x,Vt=new x,W1=new x,Z9=new uA,X9=new E1,oe=class t{constructor(A=0,e=0,n=0,i=t.DefaultOrder){this._x=A,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,n,i){return this._x=A,this._y=e,this._z=n,this._order=i||this._order,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e,n){let i=A.elements,r=i[0],s=i[4],o=i[8],a=i[1],c=i[5],l=i[9],h=i[2],f=i[6],u=i[10];switch(e=e||this._order,e){case"XYZ":this._y=Math.asin(k1(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-k1(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(k1(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-k1(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(k1(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-k1(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n!==!1&&this._onChangeCallback(),this}setFromQuaternion(A,e,n){return Z9.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Z9,e,n)}setFromVector3(A,e){return this.set(A.x,A.y,A.z,e||this._order)}reorder(A){return X9.setFromEuler(this),this.setFromQuaternion(X9,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}toVector3(A){return A?A.set(this._x,this._y,this._z):new x(this._x,this._y,this._z)}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}};oe.prototype.isEuler=!0;oe.DefaultOrder="XYZ";oe.RotationOrders=["XYZ","YZX","ZXY","XZY","YXZ","ZYX"];var h4=class{constructor(){this.mask=1}set(A){this.mask=1<<A|0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}},dr=0,j9=new x,Y0=new E1,Q2=new uA,Ot=new x,Ne=new x,pr=new x,gr=new E1,K9=new x(1,0,0),q9=new x(0,1,0),$9=new x(0,0,1),mr={type:"added"},An={type:"removed"},jA=class t extends _2{constructor(){super(),Object.defineProperty(this,"id",{value:dr++}),this.uuid=s2(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DefaultUp.clone();let A=new x,e=new oe,n=new E1,i=new x(1,1,1);function r(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new uA},normalMatrix:{value:new B1}}),this.matrix=new uA,this.matrixWorld=new uA,this.matrixAutoUpdate=t.DefaultMatrixAutoUpdate,this.matrixWorldNeedsUpdate=!1,this.layers=new h4,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return Y0.setFromAxisAngle(A,e),this.quaternion.multiply(Y0),this}rotateOnWorldAxis(A,e){return Y0.setFromAxisAngle(A,e),this.quaternion.premultiply(Y0),this}rotateX(A){return this.rotateOnAxis(K9,A)}rotateY(A){return this.rotateOnAxis(q9,A)}rotateZ(A){return this.rotateOnAxis($9,A)}translateOnAxis(A,e){return j9.copy(A).applyQuaternion(this.quaternion),this.position.add(j9.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(K9,A)}translateY(A){return this.translateOnAxis(q9,A)}translateZ(A){return this.translateOnAxis($9,A)}localToWorld(A){return A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return A.applyMatrix4(Q2.copy(this.matrixWorld).invert())}lookAt(A,e,n){A.isVector3?Ot.copy(A):Ot.set(A,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ne.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Q2.lookAt(Ne,Ot,this.up):Q2.lookAt(Ot,Ne,this.up),this.quaternion.setFromRotationMatrix(Q2),i&&(Q2.extractRotation(i.matrixWorld),Y0.setFromRotationMatrix(Q2),this.quaternion.premultiply(Y0.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.parent!==null&&A.parent.remove(A),A.parent=this,this.children.push(A),A.dispatchEvent(mr)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(An)),this}clear(){for(let A=0;A<this.children.length;A++){let e=this.children[A];e.parent=null,e.dispatchEvent(An)}return this.children.length=0,this}attach(A){return this.updateWorldMatrix(!0,!1),Q2.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Q2.multiply(A.parent.matrixWorld)),A.applyMatrix4(Q2),this.add(A),A.updateWorldMatrix(!1,!0),this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(A,e);if(s!==void 0)return s}}getWorldPosition(A){return A===void 0&&(console.warn("THREE.Object3D: .getWorldPosition() target is now required"),A=new x),this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return A===void 0&&(console.warn("THREE.Object3D: .getWorldQuaternion() target is now required"),A=new E1),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ne,A,pr),A}getWorldScale(A){return A===void 0&&(console.warn("THREE.Object3D: .getWorldScale() target is now required"),A=new x),this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ne,gr,A),A}getWorldDirection(A){A===void 0&&(console.warn("THREE.Object3D: .getWorldDirection() target is now required"),A=new x),this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(A)}updateWorldMatrix(A,e){let n=this.parent;if(A===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",n={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),JSON.stringify(this.userData)!=="{}"&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,a){return o[a.uuid]===void 0&&(o[a.uuid]=a.toJSON(A)),a.uuid}if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(A.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let h=a[c];r(A.shapes,h)}else r(A.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,c=this.material.length;a<c;a++)o.push(r(A.materials,this.material[a]));i.material=o}else i.material=r(A.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(r(A.animations,a))}}if(e){let o=s(A.geometries),a=s(A.materials),c=s(A.textures),l=s(A.images),h=s(A.shapes),f=s(A.skeletons),u=s(A.animations);o.length>0&&(n.geometries=o),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u)}return n.object=i,n;function s(o){let a=[];for(let c in o){let l=o[c];delete l.metadata,a.push(l)}return a}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let n=0;n<A.children.length;n++){let i=A.children[n];this.add(i.clone())}return this}};jA.DefaultUp=new x(0,1,0);jA.DefaultMatrixAutoUpdate=!0;jA.prototype.isObject3D=!0;var H8=new x,Br=new x,Er=new B1,j1=class{constructor(A=new x(1,0,0),e=0){this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,n,i){return this.normal.set(A,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,n){let i=H8.subVectors(n,e).cross(Br.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e===void 0&&(console.warn("THREE.Plane: .projectPoint() target is now required"),e=new x),e.copy(this.normal).multiplyScalar(-this.distanceToPoint(A)).add(A)}intersectLine(A,e){e===void 0&&(console.warn("THREE.Plane: .intersectLine() target is now required"),e=new x);let n=A.delta(H8),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let r=-(A.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(n).multiplyScalar(r).add(A.start)}intersectsLine(A){let e=this.distanceToPoint(A.start),n=this.distanceToPoint(A.end);return e<0&&n>0||n<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A===void 0&&(console.warn("THREE.Plane: .coplanarPoint() target is now required"),A=new x),A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let n=e||Er.getNormalMatrix(A),i=this.coplanarPoint(H8).applyMatrix4(A),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}};j1.prototype.isPlane=!0;var t2=new x,M2=new x,N8=new x,C2=new x,z0=new x,V0=new x,en=new x,k8=new x,Y8=new x,z8=new x,P1=class t{constructor(A=new x,e=new x,n=new x){this.a=A,this.b=e,this.c=n}static getNormal(A,e,n,i){i===void 0&&(console.warn("THREE.Triangle: .getNormal() target is now required"),i=new x),i.subVectors(n,e),t2.subVectors(A,e),i.cross(t2);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(A,e,n,i,r){t2.subVectors(i,e),M2.subVectors(n,e),N8.subVectors(A,e);let s=t2.dot(t2),o=t2.dot(M2),a=t2.dot(N8),c=M2.dot(M2),l=M2.dot(N8),h=s*c-o*o;if(r===void 0&&(console.warn("THREE.Triangle: .getBarycoord() target is now required"),r=new x),h===0)return r.set(-2,-1,-1);let f=1/h,u=(c*a-o*l)*f,p=(s*l-o*a)*f;return r.set(1-u-p,p,u)}static containsPoint(A,e,n,i){return this.getBarycoord(A,e,n,i,C2),C2.x>=0&&C2.y>=0&&C2.x+C2.y<=1}static getUV(A,e,n,i,r,s,o,a){return this.getBarycoord(A,e,n,i,C2),a.set(0,0),a.addScaledVector(r,C2.x),a.addScaledVector(s,C2.y),a.addScaledVector(o,C2.z),a}static isFrontFacing(A,e,n,i){return t2.subVectors(n,e),M2.subVectors(A,e),t2.cross(M2).dot(i)<0}set(A,e,n){return this.a.copy(A),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(A,e,n,i){return this.a.copy(A[e]),this.b.copy(A[n]),this.c.copy(A[i]),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return t2.subVectors(this.c,this.b),M2.subVectors(this.a,this.b),t2.cross(M2).length()*.5}getMidpoint(A){return A===void 0&&(console.warn("THREE.Triangle: .getMidpoint() target is now required"),A=new x),A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return t.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A===void 0&&(console.warn("THREE.Triangle: .getPlane() target is now required"),A=new j1),A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return t.getBarycoord(A,this.a,this.b,this.c,e)}getUV(A,e,n,i,r){return t.getUV(A,this.a,this.b,this.c,e,n,i,r)}containsPoint(A){return t.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return t.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){e===void 0&&(console.warn("THREE.Triangle: .closestPointToPoint() target is now required"),e=new x);let n=this.a,i=this.b,r=this.c,s,o;z0.subVectors(i,n),V0.subVectors(r,n),k8.subVectors(A,n);let a=z0.dot(k8),c=V0.dot(k8);if(a<=0&&c<=0)return e.copy(n);Y8.subVectors(A,i);let l=z0.dot(Y8),h=V0.dot(Y8);if(l>=0&&h<=l)return e.copy(i);let f=a*h-l*c;if(f<=0&&a>=0&&l<=0)return s=a/(a-l),e.copy(n).addScaledVector(z0,s);z8.subVectors(A,r);let u=z0.dot(z8),p=V0.dot(z8);if(p>=0&&u<=p)return e.copy(r);let m=u*c-a*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(V0,o);let B=l*p-u*h;if(B<=0&&h-l>=0&&u-p>=0)return en.subVectors(r,i),o=(h-l)/(h-l+(u-p)),e.copy(i).addScaledVector(en,o);let g=1/(B+m+f);return s=m*g,o=f*g,e.copy(n).addScaledVector(z0,s).addScaledVector(V0,o)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},wr=0;function M1(){Object.defineProperty(this,"id",{value:wr++}),this.uuid=s2(),this.name="",this.type="Material",this.fog=!0,this.blending=Ke,this.side=X3,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Wn,this.blendDst=Jn,this.blendEquation=ee,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=o4,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=T8,this.stencilZFail=T8,this.stencilZPass=T8,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaTest=0,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0}M1.prototype=Object.assign(Object.create(_2.prototype),{constructor:M1,isMaterial:!0,onBuild:function(){},onBeforeCompile:function(){},customProgramCacheKey:function(){return this.onBeforeCompile.toString()},setValues:function(t){if(t!==void 0)for(let A in t){let e=t[A];if(e===void 0){console.warn("THREE.Material: '"+A+"' parameter is undefined.");continue}if(A==="shading"){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=e===On;continue}let n=this[A];if(n===void 0){console.warn("THREE."+this.type+": '"+A+"' is not a property of this material.");continue}n&&n.isColor?n.set(e):n&&n.isVector3&&e&&e.isVector3?n.copy(e):this[A]=e}},toJSON:function(t){let A=t===void 0||typeof t=="string";A&&(t={textures:{},images:{}});let e={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen&&this.sheen.isColor&&(e.sheen=this.sheen.getHex()),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(t).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(t).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(t).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(t).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(t).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(t).uuid),this.size!==void 0&&(e.size=this.size),this.shadowSide!==null&&(e.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),this.blending!==Ke&&(e.blending=this.blending),this.side!==X3&&(e.side=this.side),this.vertexColors&&(e.vertexColors=!0),this.opacity<1&&(e.opacity=this.opacity),this.transparent===!0&&(e.transparent=this.transparent),e.depthFunc=this.depthFunc,e.depthTest=this.depthTest,e.depthWrite=this.depthWrite,e.colorWrite=this.colorWrite,e.stencilWrite=this.stencilWrite,e.stencilWriteMask=this.stencilWriteMask,e.stencilFunc=this.stencilFunc,e.stencilRef=this.stencilRef,e.stencilFuncMask=this.stencilFuncMask,e.stencilFail=this.stencilFail,e.stencilZFail=this.stencilZFail,e.stencilZPass=this.stencilZPass,this.rotation&&this.rotation!==0&&(e.rotation=this.rotation),this.polygonOffset===!0&&(e.polygonOffset=!0),this.polygonOffsetFactor!==0&&(e.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(e.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth&&this.linewidth!==1&&(e.linewidth=this.linewidth),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.dithering===!0&&(e.dithering=!0),this.alphaTest>0&&(e.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(e.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(e.premultipliedAlpha=this.premultipliedAlpha),this.wireframe===!0&&(e.wireframe=this.wireframe),this.wireframeLinewidth>1&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(e.wireframeLinejoin=this.wireframeLinejoin),this.morphTargets===!0&&(e.morphTargets=!0),this.morphNormals===!0&&(e.morphNormals=!0),this.skinning===!0&&(e.skinning=!0),this.flatShading===!0&&(e.flatShading=this.flatShading),this.visible===!1&&(e.visible=!1),this.toneMapped===!1&&(e.toneMapped=!1),JSON.stringify(this.userData)!=="{}"&&(e.userData=this.userData);function n(i){let r=[];for(let s in i){let o=i[s];delete o.metadata,r.push(o)}return r}if(A){let i=n(t.textures),r=n(t.images);i.length>0&&(e.textures=i),r.length>0&&(e.images=r)}return e},clone:function(){return new this.constructor().copy(this)},copy:function(t){this.name=t.name,this.fog=t.fog,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let A=t.clippingPlanes,e=null;if(A!==null){let n=A.length;e=new Array(n);for(let i=0;i!==n;++i)e[i]=A[i].clone()}return this.clippingPlanes=e,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this},dispose:function(){this.dispatchEvent({type:"dispose"})}});Object.defineProperty(M1.prototype,"needsUpdate",{set:function(t){t===!0&&this.version++}});var ei={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},n2={h:0,s:0,l:0},Wt={h:0,s:0,l:0};function V8(t,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(A-t)*6*e:e<1/2?A:e<2/3?t+(A-t)*6*(2/3-e):t}function O8(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function W8(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var cA=class{constructor(A,e,n){return e===void 0&&n===void 0?this.set(A):this.setRGB(A,e,n)}set(A){return A&&A.isColor?this.copy(A):typeof A=="number"?this.setHex(A):typeof A=="string"&&this.setStyle(A),this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,this}setRGB(A,e,n){return this.r=A,this.g=e,this.b=n,this}setHSL(A,e,n){if(A=or(A,1),e=k1(e,0,1),n=k1(n,0,1),e===0)this.r=this.g=this.b=n;else{let i=n<=.5?n*(1+e):n+e-n*e,r=2*n-i;this.r=V8(r,i,A+1/3),this.g=V8(r,i,A),this.b=V8(r,i,A-1/3)}return this}setStyle(A){function e(i){i!==void 0&&parseFloat(i)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let n;if(n=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(A)){let i,r=n[1],s=n[2];switch(r){case"rgb":case"rgba":if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(255,parseInt(i[1],10))/255,this.g=Math.min(255,parseInt(i[2],10))/255,this.b=Math.min(255,parseInt(i[3],10))/255,e(i[4]),this;if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return this.r=Math.min(100,parseInt(i[1],10))/100,this.g=Math.min(100,parseInt(i[2],10))/100,this.b=Math.min(100,parseInt(i[3],10))/100,e(i[4]),this;break;case"hsl":case"hsla":if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s)){let o=parseFloat(i[1])/360,a=parseInt(i[2],10)/100,c=parseInt(i[3],10)/100;return e(i[4]),this.setHSL(o,a,c)}break}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(A)){let i=n[1],r=i.length;if(r===3)return this.r=parseInt(i.charAt(0)+i.charAt(0),16)/255,this.g=parseInt(i.charAt(1)+i.charAt(1),16)/255,this.b=parseInt(i.charAt(2)+i.charAt(2),16)/255,this;if(r===6)return this.r=parseInt(i.charAt(0)+i.charAt(1),16)/255,this.g=parseInt(i.charAt(2)+i.charAt(3),16)/255,this.b=parseInt(i.charAt(4)+i.charAt(5),16)/255,this}return A&&A.length>0?this.setColorName(A):this}setColorName(A){let e=ei[A.toLowerCase()];return e!==void 0?this.setHex(e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copyGammaToLinear(A,e=2){return this.r=Math.pow(A.r,e),this.g=Math.pow(A.g,e),this.b=Math.pow(A.b,e),this}copyLinearToGamma(A,e=2){let n=e>0?1/e:1;return this.r=Math.pow(A.r,n),this.g=Math.pow(A.g,n),this.b=Math.pow(A.b,n),this}convertGammaToLinear(A){return this.copyGammaToLinear(this,A),this}convertLinearToGamma(A){return this.copyLinearToGamma(this,A),this}copySRGBToLinear(A){return this.r=O8(A.r),this.g=O8(A.g),this.b=O8(A.b),this}copyLinearToSRGB(A){return this.r=W8(A.r),this.g=W8(A.g),this.b=W8(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(){return this.r*255<<16^this.g*255<<8^this.b*255<<0}getHexString(){return("000000"+this.getHex().toString(16)).slice(-6)}getHSL(A){A===void 0&&(console.warn("THREE.Color: .getHSL() target is now required"),A={h:0,s:0,l:0});let e=this.r,n=this.g,i=this.b,r=Math.max(e,n,i),s=Math.min(e,n,i),o,a,c=(s+r)/2;if(s===r)o=0,a=0;else{let l=r-s;switch(a=c<=.5?l/(r+s):l/(2-r-s),r){case e:o=(n-i)/l+(n<i?6:0);break;case n:o=(i-e)/l+2;break;case i:o=(e-n)/l+4;break}o/=6}return A.h=o,A.s=a,A.l=c,A}getStyle(){return"rgb("+(this.r*255|0)+","+(this.g*255|0)+","+(this.b*255|0)+")"}offsetHSL(A,e,n){return this.getHSL(n2),n2.h+=A,n2.s+=e,n2.l+=n,this.setHSL(n2.h,n2.s,n2.l),this}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,n){return this.r=A.r+(e.r-A.r)*n,this.g=A.g+(e.g-A.g)*n,this.b=A.b+(e.b-A.b)*n,this}lerpHSL(A,e){this.getHSL(n2),A.getHSL(Wt);let n=_8(n2.h,Wt.h,e),i=_8(n2.s,Wt.s,e),r=_8(n2.l,Wt.l,e);return this.setHSL(n,i,r),this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),A.normalized===!0&&(this.r/=255,this.g/=255,this.b/=255),this}toJSON(){return this.getHex()}};cA.NAMES=ei;cA.prototype.isColor=!0;cA.prototype.r=1;cA.prototype.g=1;cA.prototype.b=1;var d2=class extends M1{constructor(A){super(),this.type="MeshBasicMaterial",this.color=new cA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=j3,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this}};d2.prototype.isMeshBasicMaterial=!0;var n1=new x,Jt=new Z,VA=class{constructor(A,e,n){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=n===!0,this.usage=rt,this.updateRange={offset:0,count:-1},this.version=0,this.onUploadCallback=function(){}}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this}copyAt(A,e,n){A*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[A+i]=e.array[n+i];return this}copyArray(A){return this.array.set(A),this}copyColorsArray(A){let e=this.array,n=0;for(let i=0,r=A.length;i<r;i++){let s=A[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyColorsArray(): color is undefined",i),s=new cA),e[n++]=s.r,e[n++]=s.g,e[n++]=s.b}return this}copyVector2sArray(A){let e=this.array,n=0;for(let i=0,r=A.length;i<r;i++){let s=A[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector2sArray(): vector is undefined",i),s=new Z),e[n++]=s.x,e[n++]=s.y}return this}copyVector3sArray(A){let e=this.array,n=0;for(let i=0,r=A.length;i<r;i++){let s=A[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector3sArray(): vector is undefined",i),s=new x),e[n++]=s.x,e[n++]=s.y,e[n++]=s.z}return this}copyVector4sArray(A){let e=this.array,n=0;for(let i=0,r=A.length;i<r;i++){let s=A[i];s===void 0&&(console.warn("THREE.BufferAttribute.copyVector4sArray(): vector is undefined",i),s=new WA),e[n++]=s.x,e[n++]=s.y,e[n++]=s.z,e[n++]=s.w}return this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jt.fromBufferAttribute(this,e),Jt.applyMatrix3(A),this.setXY(e,Jt.x,Jt.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)n1.fromBufferAttribute(this,e),n1.applyMatrix3(A),this.setXYZ(e,n1.x,n1.y,n1.z);return this}applyMatrix4(A){for(let e=0,n=this.count;e<n;e++)n1.x=this.getX(e),n1.y=this.getY(e),n1.z=this.getZ(e),n1.applyMatrix4(A),this.setXYZ(e,n1.x,n1.y,n1.z);return this}applyNormalMatrix(A){for(let e=0,n=this.count;e<n;e++)n1.x=this.getX(e),n1.y=this.getY(e),n1.z=this.getZ(e),n1.applyNormalMatrix(A),this.setXYZ(e,n1.x,n1.y,n1.z);return this}transformDirection(A){for(let e=0,n=this.count;e<n;e++)n1.x=this.getX(e),n1.y=this.getY(e),n1.z=this.getZ(e),n1.transformDirection(A),this.setXYZ(e,n1.x,n1.y,n1.z);return this}set(A,e=0){return this.array.set(A,e),this}getX(A){return this.array[A*this.itemSize]}setX(A,e){return this.array[A*this.itemSize]=e,this}getY(A){return this.array[A*this.itemSize+1]}setY(A,e){return this.array[A*this.itemSize+1]=e,this}getZ(A){return this.array[A*this.itemSize+2]}setZ(A,e){return this.array[A*this.itemSize+2]=e,this}getW(A){return this.array[A*this.itemSize+3]}setW(A,e){return this.array[A*this.itemSize+3]=e,this}setXY(A,e,n){return A*=this.itemSize,this.array[A+0]=e,this.array[A+1]=n,this}setXYZ(A,e,n,i){return A*=this.itemSize,this.array[A+0]=e,this.array[A+1]=n,this.array[A+2]=i,this}setXYZW(A,e,n,i,r){return A*=this.itemSize,this.array[A+0]=e,this.array[A+1]=n,this.array[A+2]=i,this.array[A+3]=r,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.prototype.slice.call(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==rt&&(A.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(A.updateRange=this.updateRange),A}};VA.prototype.isBufferAttribute=!0;var Q3=class extends VA{constructor(A,e,n){super(new Uint16Array(A),e,n)}};var M3=class extends VA{constructor(A,e,n){super(new Uint32Array(A),e,n)}},f4=class extends VA{constructor(A,e,n){super(new Uint16Array(A),e,n)}};f4.prototype.isFloat16BufferAttribute=!0;var i1=class extends VA{constructor(A,e,n){super(new Float32Array(A),e,n)}};function ti(t){if(t.length===0)return-1/0;let A=t[0];for(let e=1,n=t.length;e<n;++e)t[e]>A&&(A=t[e]);return A}var xr=0,f2=new uA,J8=new jA,O0=new x,J1=new h1,ke=new h1,v1=new x,YA=class t extends _2{constructor(){super(),Object.defineProperty(this,"id",{value:xr++}),this.uuid=s2(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(ti(A)>65535?M3:Q3)(A,1):this.index=A,this}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,n=0){this.groups.push({start:A,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new B1().getNormalMatrix(A);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}rotateX(A){return f2.makeRotationX(A),this.applyMatrix4(f2),this}rotateY(A){return f2.makeRotationY(A),this.applyMatrix4(f2),this}rotateZ(A){return f2.makeRotationZ(A),this.applyMatrix4(f2),this}translate(A,e,n){return f2.makeTranslation(A,e,n),this.applyMatrix4(f2),this}scale(A,e,n){return f2.makeScale(A,e,n),this.applyMatrix4(f2),this}lookAt(A){return J8.lookAt(A),J8.updateMatrix(),this.applyMatrix4(J8.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(O0).negate(),this.translate(O0.x,O0.y,O0.z),this}setFromPoints(A){let e=[];for(let n=0,i=A.length;n<i;n++){let r=A[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new i1(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new h1);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];J1.setFromBufferAttribute(r),this.morphTargetsRelative?(v1.addVectors(this.boundingBox.min,J1.min),this.boundingBox.expandByPoint(v1),v1.addVectors(this.boundingBox.max,J1.max),this.boundingBox.expandByPoint(v1)):(this.boundingBox.expandByPoint(J1.min),this.boundingBox.expandByPoint(J1.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new X2);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new x,1/0);return}if(A){let n=this.boundingSphere.center;if(J1.setFromBufferAttribute(A),e)for(let r=0,s=e.length;r<s;r++){let o=e[r];ke.setFromBufferAttribute(o),this.morphTargetsRelative?(v1.addVectors(J1.min,ke.min),J1.expandByPoint(v1),v1.addVectors(J1.max,ke.max),J1.expandByPoint(v1)):(J1.expandByPoint(ke.min),J1.expandByPoint(ke.max))}J1.getCenter(n);let i=0;for(let r=0,s=A.count;r<s;r++)v1.fromBufferAttribute(A,r),i=Math.max(i,n.distanceToSquared(v1));if(e)for(let r=0,s=e.length;r<s;r++){let o=e[r],a=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)v1.fromBufferAttribute(o,c),a&&(O0.fromBufferAttribute(A,c),v1.add(O0)),i=Math.max(i,n.distanceToSquared(v1))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeFaceNormals(){}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=A.array,i=e.position.array,r=e.normal.array,s=e.uv.array,o=i.length/3;e.tangent===void 0&&this.setAttribute("tangent",new VA(new Float32Array(4*o),4));let a=e.tangent.array,c=[],l=[];for(let L=0;L<o;L++)c[L]=new x,l[L]=new x;let h=new x,f=new x,u=new x,p=new Z,m=new Z,B=new Z,g=new x,d=new x;function w(L,k,R){h.fromArray(i,L*3),f.fromArray(i,k*3),u.fromArray(i,R*3),p.fromArray(s,L*2),m.fromArray(s,k*2),B.fromArray(s,R*2),f.sub(h),u.sub(h),m.sub(p),B.sub(p);let P=1/(m.x*B.y-B.x*m.y);isFinite(P)&&(g.copy(f).multiplyScalar(B.y).addScaledVector(u,-m.y).multiplyScalar(P),d.copy(u).multiplyScalar(m.x).addScaledVector(f,-B.x).multiplyScalar(P),c[L].add(g),c[k].add(g),c[R].add(g),l[L].add(d),l[k].add(d),l[R].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let L=0,k=y.length;L<k;++L){let R=y[L],P=R.start,S=R.count;for(let D=P,I=P+S;D<I;D+=3)w(n[D+0],n[D+1],n[D+2])}let M=new x,E=new x,_=new x,F=new x;function U(L){_.fromArray(r,L*3),F.copy(_);let k=c[L];M.copy(k),M.sub(_.multiplyScalar(_.dot(k))).normalize(),E.crossVectors(F,k);let P=E.dot(l[L])<0?-1:1;a[L*4]=M.x,a[L*4+1]=M.y,a[L*4+2]=M.z,a[L*4+3]=P}for(let L=0,k=y.length;L<k;++L){let R=y[L],P=R.start,S=R.count;for(let D=P,I=P+S;D<I;D+=3)U(n[D+0]),U(n[D+1]),U(n[D+2])}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new VA(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new x,r=new x,s=new x,o=new x,a=new x,c=new x,l=new x,h=new x;if(A)for(let f=0,u=A.count;f<u;f+=3){let p=A.getX(f+0),m=A.getX(f+1),B=A.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),s.fromBufferAttribute(e,B),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,B),o.add(l),a.add(l),c.add(l),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(B,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),s.fromBufferAttribute(e,f+2),l.subVectors(s,r),h.subVectors(i,r),l.cross(h),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(A,e){if(!(A&&A.isBufferGeometry)){console.error("THREE.BufferGeometry.merge(): geometry not an instance of THREE.BufferGeometry.",A);return}e===void 0&&(e=0,console.warn("THREE.BufferGeometry.merge(): Overwriting original geometry, starting at offset=0. Use BufferGeometryUtils.mergeBufferGeometries() for lossless merge."));let n=this.attributes;for(let i in n){if(A.attributes[i]===void 0)continue;let s=n[i].array,o=A.attributes[i],a=o.array,c=o.itemSize*e,l=Math.min(a.length,s.length-c);for(let h=0,f=c;h<l;h++,f++)s[f]=a[h]}return this}normalizeNormals(){let A=this.attributes.normal;for(let e=0,n=A.count;e<n;e++)v1.fromBufferAttribute(A,e),v1.normalize(),A.setXYZ(e,v1.x,v1.y,v1.z)}toNonIndexed(){function A(o,a){let c=o.array,l=o.itemSize,h=o.normalized,f=new c.constructor(a.length*l),u=0,p=0;for(let m=0,B=a.length;m<B;m++){u=a[m]*l;for(let g=0;g<l;g++)f[p++]=c[u++]}return new VA(f,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new t,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],c=A(a,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let a=[],c=r[o];for(let l=0,h=c.length;l<h;l++){let f=c[l],u=A(f,n);a.push(u)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,a=s.length;o<a;o++){let c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let A={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(A[c]=a[c]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];A.data.attributes[a]=c.toJSON(A.data)}let i={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let h=0,f=c.length;h<f;h++){let u=c[h];l.push(u.toJSON(A.data))}l.length>0&&(i[a]=l,r=!0)}r&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(A.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(A.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),A}clone(){return new t().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let n=A.index;n!==null&&this.setIndex(n.clone(e));let i=A.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let r=A.morphAttributes;for(let c in r){let l=[],h=r[c];for(let f=0,u=h.length;f<u;f++)l.push(h[f].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=A.morphTargetsRelative;let s=A.groups;for(let c=0,l=s.length;c<l;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=A.boundingBox;o!==null&&(this.boundingBox=o.clone());let a=A.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};YA.prototype.isBufferGeometry=!0;var tn=new uA,W0=new j2,Z8=new X2,k2=new x,Y2=new x,z2=new x,X8=new x,j8=new x,K8=new x,Zt=new x,Xt=new x,jt=new x,Kt=new Z,qt=new Z,$t=new Z,q8=new x,A3=new x,OA=class extends jA{constructor(A=new YA,e=new d2){super(),this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A){return super.copy(A),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=A.material,this.geometry=A.geometry,this}updateMorphTargets(){let A=this.geometry;if(A.isBufferGeometry){let e=A.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}else{let e=A.morphTargets;e!==void 0&&e.length>0&&console.error("THREE.Mesh.updateMorphTargets() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}}raycast(A,e){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Z8.copy(n.boundingSphere),Z8.applyMatrix4(r),A.ray.intersectsSphere(Z8)===!1)||(tn.copy(r).invert(),W0.copy(A.ray).applyMatrix4(tn),n.boundingBox!==null&&W0.intersectsBox(n.boundingBox)===!1))return;let s;if(n.isBufferGeometry){let o=n.index,a=n.attributes.position,c=n.morphAttributes.position,l=n.morphTargetsRelative,h=n.attributes.uv,f=n.attributes.uv2,u=n.groups,p=n.drawRange;if(o!==null)if(Array.isArray(i))for(let m=0,B=u.length;m<B;m++){let g=u[m],d=i[g.materialIndex],w=Math.max(g.start,p.start),y=Math.min(g.start+g.count,p.start+p.count);for(let M=w,E=y;M<E;M+=3){let _=o.getX(M),F=o.getX(M+1),U=o.getX(M+2);s=e3(this,d,A,W0,a,c,l,h,f,_,F,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),B=Math.min(o.count,p.start+p.count);for(let g=m,d=B;g<d;g+=3){let w=o.getX(g),y=o.getX(g+1),M=o.getX(g+2);s=e3(this,i,A,W0,a,c,l,h,f,w,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(i))for(let m=0,B=u.length;m<B;m++){let g=u[m],d=i[g.materialIndex],w=Math.max(g.start,p.start),y=Math.min(g.start+g.count,p.start+p.count);for(let M=w,E=y;M<E;M+=3){let _=M,F=M+1,U=M+2;s=e3(this,d,A,W0,a,c,l,h,f,_,F,U),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),B=Math.min(a.count,p.start+p.count);for(let g=m,d=B;g<d;g+=3){let w=g,y=g+1,M=g+2;s=e3(this,i,A,W0,a,c,l,h,f,w,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}else n.isGeometry&&console.error("THREE.Mesh.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}};OA.prototype.isMesh=!0;function vr(t,A,e,n,i,r,s,o){let a;if(A.side===y1?a=n.intersectTriangle(s,r,i,!0,o):a=n.intersectTriangle(i,r,s,A.side!==e0,o),a===null)return null;A3.copy(o),A3.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(A3);return c<e.near||c>e.far?null:{distance:c,point:A3.clone(),object:t}}function e3(t,A,e,n,i,r,s,o,a,c,l,h){k2.fromBufferAttribute(i,c),Y2.fromBufferAttribute(i,l),z2.fromBufferAttribute(i,h);let f=t.morphTargetInfluences;if(A.morphTargets&&r&&f){Zt.set(0,0,0),Xt.set(0,0,0),jt.set(0,0,0);for(let p=0,m=r.length;p<m;p++){let B=f[p],g=r[p];B!==0&&(X8.fromBufferAttribute(g,c),j8.fromBufferAttribute(g,l),K8.fromBufferAttribute(g,h),s?(Zt.addScaledVector(X8,B),Xt.addScaledVector(j8,B),jt.addScaledVector(K8,B)):(Zt.addScaledVector(X8.sub(k2),B),Xt.addScaledVector(j8.sub(Y2),B),jt.addScaledVector(K8.sub(z2),B)))}k2.add(Zt),Y2.add(Xt),z2.add(jt)}t.isSkinnedMesh&&A.skinning&&(t.boneTransform(c,k2),t.boneTransform(l,Y2),t.boneTransform(h,z2));let u=vr(t,A,e,n,k2,Y2,z2,q8);if(u){o&&(Kt.fromBufferAttribute(o,c),qt.fromBufferAttribute(o,l),$t.fromBufferAttribute(o,h),u.uv=P1.getUV(q8,k2,Y2,z2,Kt,qt,$t,new Z)),a&&(Kt.fromBufferAttribute(a,c),qt.fromBufferAttribute(a,l),$t.fromBufferAttribute(a,h),u.uv2=P1.getUV(q8,k2,Y2,z2,Kt,qt,$t,new Z));let p={a:c,b:l,c:h,normal:new x,materialIndex:0};P1.getNormal(k2,Y2,z2,p.normal),u.face=p}return u}var Y1=class extends YA{constructor(A=1,e=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let a=[],c=[],l=[],h=[],f=0,u=0;p("z","y","x",-1,-1,n,e,A,s,r,0),p("z","y","x",1,-1,n,e,-A,s,r,1),p("x","z","y",1,1,A,n,e,i,s,2),p("x","z","y",1,-1,A,n,-e,i,s,3),p("x","y","z",1,-1,A,e,n,i,r,4),p("x","y","z",-1,-1,A,e,-n,i,r,5),this.setIndex(a),this.setAttribute("position",new i1(c,3)),this.setAttribute("normal",new i1(l,3)),this.setAttribute("uv",new i1(h,2));function p(m,B,g,d,w,y,M,E,_,F,U){let L=y/_,k=M/F,R=y/2,P=M/2,S=E/2,D=_+1,I=F+1,J=0,AA=0,j=new x;for(let aA=0;aA<I;aA++){let oA=aA*k-P;for(let mA=0;mA<D;mA++){let QA=mA*L-R;j[m]=QA*d,j[B]=oA*w,j[g]=S,c.push(j.x,j.y,j.z),j[m]=0,j[B]=0,j[g]=E>0?1:-1,l.push(j.x,j.y,j.z),h.push(mA/_),h.push(1-aA/F),J+=1}}for(let aA=0;aA<F;aA++)for(let oA=0;oA<_;oA++){let mA=f+oA+D*aA,QA=f+oA+D*(aA+1),z=f+(oA+1)+D*(aA+1),$A=f+(oA+1)+D*aA;a.push(mA,QA,$A),a.push(QA,z,$A),AA+=6}o.addGroup(u,AA,U),u+=AA,f+=J}}};function ae(t){let A={};for(let e in t){A[e]={};for(let n in t[e]){let i=t[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?A[e][n]=i.clone():Array.isArray(i)?A[e][n]=i.slice():A[e][n]=i}}return A}function T1(t){let A={};for(let e=0;e<t.length;e++){let n=ae(t[e]);for(let i in n)A[i]=n[i]}return A}var yr={clone:ae,merge:T1},Qr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,b2=class extends M1{constructor(A){super(),this.type="ShaderMaterial",this.defines={},this.uniforms={},this.vertexShader=Qr,this.fragmentShader=Mr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&(A.attributes!==void 0&&console.error("THREE.ShaderMaterial: attributes should now be defined in THREE.BufferGeometry instead."),this.setValues(A))}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=ae(A.uniforms),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.lights=A.lights,this.clipping=A.clipping,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(A).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}};b2.prototype.isShaderMaterial=!0;var st=class extends jA{constructor(){super(),this.type="Camera",this.matrixWorldInverse=new uA,this.projectionMatrix=new uA,this.projectionMatrixInverse=new uA}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this}getWorldDirection(A){A===void 0&&(console.warn("THREE.Camera: .getWorldDirection() target is now required"),A=new x),this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(-e[8],-e[9],-e[10]).normalize()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};st.prototype.isCamera=!0;var Q1=class extends st{constructor(A=50,e=1,n=.1,i=2e3){super(),this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=c4*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(P8*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return c4*2*Math.atan(Math.tan(P8*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(A,e,n,i,r,s){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(P8*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let a=s.fullWidth,c=s.fullHeight;r+=s.offsetX*i/a,e-=s.offsetY*n/c,i*=s.width/a,n*=s.height/c}let o=this.filmOffset;o!==0&&(r+=A*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,A,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};Q1.prototype.isPerspectiveCamera=!0;var J0=90,Z0=1,ot=class extends jA{constructor(A,e,n){if(super(),this.type="CubeCamera",n.isWebGLCubeRenderTarget!==!0){console.error("THREE.CubeCamera: The constructor now expects an instance of WebGLCubeRenderTarget as third parameter.");return}this.renderTarget=n;let i=new Q1(J0,Z0,A,e);i.layers=this.layers,i.up.set(0,-1,0),i.lookAt(new x(1,0,0)),this.add(i);let r=new Q1(J0,Z0,A,e);r.layers=this.layers,r.up.set(0,-1,0),r.lookAt(new x(-1,0,0)),this.add(r);let s=new Q1(J0,Z0,A,e);s.layers=this.layers,s.up.set(0,0,1),s.lookAt(new x(0,1,0)),this.add(s);let o=new Q1(J0,Z0,A,e);o.layers=this.layers,o.up.set(0,0,-1),o.lookAt(new x(0,-1,0)),this.add(o);let a=new Q1(J0,Z0,A,e);a.layers=this.layers,a.up.set(0,-1,0),a.lookAt(new x(0,0,1)),this.add(a);let c=new Q1(J0,Z0,A,e);c.layers=this.layers,c.up.set(0,-1,0),c.lookAt(new x(0,0,-1)),this.add(c)}update(A,e){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,r,s,o,a,c]=this.children,l=A.xr.enabled,h=A.getRenderTarget();A.xr.enabled=!1;let f=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,A.setRenderTarget(n,0),A.render(e,i),A.setRenderTarget(n,1),A.render(e,r),A.setRenderTarget(n,2),A.render(e,s),A.setRenderTarget(n,3),A.render(e,o),A.setRenderTarget(n,4),A.render(e,a),n.texture.generateMipmaps=f,A.setRenderTarget(n,5),A.render(e,c),A.setRenderTarget(h),A.xr.enabled=l}},ce=class extends _1{constructor(A,e,n,i,r,s,o,a,c,l){A=A!==void 0?A:[],e=e!==void 0?e:g5,o=o!==void 0?o:E0,super(A,e,n,i,r,s,o,a,c,l),this._needsFlipEnvMap=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}};ce.prototype.isCubeTexture=!0;var C3=class extends T2{constructor(A,e,n){Number.isInteger(e)&&(console.warn("THREE.WebGLCubeRenderTarget: constructor signature is now WebGLCubeRenderTarget( size, options )"),e=n),super(A,A,e),e=e||{},this.texture=new ce(void 0,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.encoding),this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:K1,this.texture._needsFlipEnvMap=!1}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.format=R1,this.texture.encoding=e.encoding,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Y1(5,5,5),r=new b2({name:"CubemapFromEquirect",uniforms:ae(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:y1,blending:je});r.uniforms.tEquirect.value=e;let s=new OA(i,r),o=e.minFilter;return e.minFilter===w5&&(e.minFilter=K1),new ot(1,10,this).update(A,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(A,e,n,i){let r=A.getRenderTarget();for(let s=0;s<6;s++)A.setRenderTarget(this,s),A.clear(e,n,i);A.setRenderTarget(r)}};C3.prototype.isWebGLCubeRenderTarget=!0;var K2=class extends _1{constructor(A,e,n,i,r,s,o,a,c,l,h,f){super(null,s,o,a,c,l,i,r,h,f),this.image={data:A||null,width:e||1,height:n||1},this.magFilter=c!==void 0?c:m1,this.minFilter=l!==void 0?l:m1,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};K2.prototype.isDataTexture=!0;var X0=new X2,t3=new x,le=class{constructor(A=new j1,e=new j1,n=new j1,i=new j1,r=new j1,s=new j1){this.planes=[A,e,n,i,r,s]}set(A,e,n,i,r,s){let o=this.planes;return o[0].copy(A),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(A){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(A.planes[n]);return this}setFromProjectionMatrix(A){let e=this.planes,n=A.elements,i=n[0],r=n[1],s=n[2],o=n[3],a=n[4],c=n[5],l=n[6],h=n[7],f=n[8],u=n[9],p=n[10],m=n[11],B=n[12],g=n[13],d=n[14],w=n[15];return e[0].setComponents(o-i,h-a,m-f,w-B).normalize(),e[1].setComponents(o+i,h+a,m+f,w+B).normalize(),e[2].setComponents(o+r,h+c,m+u,w+g).normalize(),e[3].setComponents(o-r,h-c,m-u,w-g).normalize(),e[4].setComponents(o-s,h-l,m-p,w-d).normalize(),e[5].setComponents(o+s,h+l,m+p,w+d).normalize(),this}intersectsObject(A){let e=A.geometry;return e.boundingSphere===null&&e.computeBoundingSphere(),X0.copy(e.boundingSphere).applyMatrix4(A.matrixWorld),this.intersectsSphere(X0)}intersectsSprite(A){return X0.center.set(0,0,0),X0.radius=.7071067811865476,X0.applyMatrix4(A.matrixWorld),this.intersectsSphere(X0)}intersectsSphere(A){let e=this.planes,n=A.center,i=-A.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(t3.x=i.normal.x>0?A.max.x:A.min.x,t3.y=i.normal.y>0?A.max.y:A.min.y,t3.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(t3)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ni(){let t=null,A=!1,e=null,n=null;function i(r,s){e(r,s),n=t.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(n=t.requestAnimationFrame(i),A=!0)},stop:function(){t.cancelAnimationFrame(n),A=!1},setAnimationLoop:function(r){e=r},setContext:function(r){t=r}}}function Cr(t,A){let e=A.isWebGL2,n=new WeakMap;function i(c,l){let h=c.array,f=c.usage,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,h,f),c.onUploadCallback();let p=5126;return h instanceof Float32Array?p=5126:h instanceof Float64Array?console.warn("THREE.WebGLAttributes: Unsupported data buffer format: Float64Array."):h instanceof Uint16Array?c.isFloat16BufferAttribute?e?p=5131:console.warn("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2."):p=5123:h instanceof Int16Array?p=5122:h instanceof Uint32Array?p=5125:h instanceof Int32Array?p=5124:h instanceof Int8Array?p=5120:h instanceof Uint8Array&&(p=5121),{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version}}function r(c,l,h){let f=l.array,u=l.updateRange;t.bindBuffer(h,c),u.count===-1?t.bufferSubData(h,0,f):(e?t.bufferSubData(h,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):t.bufferSubData(h,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1)}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=n.get(c);l&&(t.deleteBuffer(l.buffer),n.delete(c))}function a(c,l){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h===void 0?n.set(c,i(c,l)):h.version<c.version&&(r(h.buffer,c,l),h.version=c.version)}return{get:s,remove:o,update:a}}var he=class extends YA{constructor(A=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:n,heightSegments:i};let r=A/2,s=e/2,o=Math.floor(n),a=Math.floor(i),c=o+1,l=a+1,h=A/o,f=e/a,u=[],p=[],m=[],B=[];for(let g=0;g<l;g++){let d=g*f-s;for(let w=0;w<c;w++){let y=w*h-r;p.push(y,-d,0),m.push(0,0,1),B.push(w/o),B.push(1-g/a)}}for(let g=0;g<a;g++)for(let d=0;d<o;d++){let w=d+c*g,y=d+c*(g+1),M=d+1+c*(g+1),E=d+1+c*g;u.push(w,y,E),u.push(y,M,E)}this.setIndex(u),this.setAttribute("position",new i1(p,3)),this.setAttribute("normal",new i1(m,3)),this.setAttribute("uv",new i1(B,2))}},Tr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,Pr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_r=`#ifdef ALPHATEST
	if ( diffuseColor.a < ALPHATEST ) discard;
#endif`,br=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.specularRoughness );
	#endif
#endif`,Sr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ir="vec3 transformed = vec3( position );",Fr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ur=`vec2 integrateSpecularBRDF( const in float dotNV, const in float roughness ) {
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	return vec2( -1.04, 1.04 ) * a004 + r.zw;
}
float punctualLightIntensityToIrradianceFactor( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
#if defined ( PHYSICALLY_CORRECT_LIGHTS )
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
#else
	if( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
		return pow( saturate( -lightDistance / cutoffDistance + 1.0 ), decayExponent );
	}
	return 1.0;
#endif
}
vec3 BRDF_Diffuse_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 specularColor, const in float dotLH ) {
	float fresnel = exp2( ( -5.55473 * dotLH - 6.98316 ) * dotLH );
	return ( 1.0 - specularColor ) * fresnel + specularColor;
}
vec3 F_Schlick_RoughnessDependent( const in vec3 F0, const in float dotNV, const in float roughness ) {
	float fresnel = exp2( ( -5.55473 * dotNV - 6.98316 ) * dotNV );
	vec3 Fr = max( vec3( 1.0 - roughness ), F0 ) - F0;
	return Fr * fresnel + F0;
}
float G_GGX_Smith( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gl = dotNL + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	float gv = dotNV + sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	return 1.0 / ( gl * gv );
}
float G_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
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
vec3 BRDF_Specular_GGX( const in IncidentLight incidentLight, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( incidentLight.direction + viewDir );
	float dotNL = saturate( dot( normal, incidentLight.direction ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_GGX_SmithCorrelated( alpha, dotNL, dotNV );
	float D = D_GGX( alpha, dotNH );
	return F * ( G * D );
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
vec3 BRDF_Specular_GGX_Environment( const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	return specularColor * brdf.x + brdf.y;
}
void BRDF_Specular_Multiscattering_Environment( const in GeometricContext geometry, const in vec3 specularColor, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
	float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
	vec3 F = F_Schlick_RoughnessDependent( specularColor, dotNV, roughness );
	vec2 brdf = integrateSpecularBRDF( dotNV, roughness );
	vec3 FssEss = F * brdf.x + brdf.y;
	float Ess = brdf.x + brdf.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = specularColor + ( 1.0 - specularColor ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_Specular_BlinnPhong( const in IncidentLight incidentLight, const in GeometricContext geometry, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( incidentLight.direction + geometry.viewDir );
	float dotNH = saturate( dot( geometry.normal, halfDir ) );
	float dotLH = saturate( dot( incidentLight.direction, halfDir ) );
	vec3 F = F_Schlick( specularColor, dotLH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
}
float GGXRoughnessToBlinnExponent( const in float ggxRoughness ) {
	return ( 2.0 / pow2( ggxRoughness + 0.0001 ) - 2.0 );
}
float BlinnExponentToGGXRoughness( const in float blinnExponent ) {
	return sqrt( 2.0 / ( blinnExponent + 2.0 ) );
}
#if defined( USE_SHEEN )
float D_Charlie(float roughness, float NoH) {
	float invAlpha = 1.0 / roughness;
	float cos2h = NoH * NoH;
	float sin2h = max(1.0 - cos2h, 0.0078125);	return (2.0 + invAlpha) * pow(sin2h, invAlpha * 0.5) / (2.0 * PI);
}
float V_Neubelt(float NoV, float NoL) {
	return saturate(1.0 / (4.0 * (NoL + NoV - NoL * NoV)));
}
vec3 BRDF_Specular_Sheen( const in float roughness, const in vec3 L, const in GeometricContext geometry, vec3 specularColor ) {
	vec3 N = geometry.normal;
	vec3 V = geometry.viewDir;
	vec3 H = normalize( V + L );
	float dotNH = saturate( dot( N, H ) );
	return specularColor * D_Charlie( roughness, dotNH ) * V_Neubelt( dot(N, V), dot(N, L) );
}
#endif`,Dr=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = vec3( dFdx( surf_pos.x ), dFdx( surf_pos.y ), dFdx( surf_pos.z ) );
		vec3 vSigmaY = vec3( dFdy( surf_pos.x ), dFdy( surf_pos.y ), dFdy( surf_pos.z ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zr=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vr=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement(a) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float average( const in vec3 color ) { return dot( color, vec3( 0.3333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract(sin(sn) * c);
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float max3( vec3 v ) { return max( max( v.x, v.y ), v.z ); }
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
vec3 projectOnPlane(in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	float distance = dot( planeNormal, point - pointOnPlane );
	return - distance * planeNormal + point;
}
float sideOfPlane( in vec3 point, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return sign( dot( point - pointOnPlane, planeNormal ) );
}
vec3 linePlaneIntersect( in vec3 pointOnLine, in vec3 lineDirection, in vec3 pointOnPlane, in vec3 planeNormal ) {
	return lineDirection * ( dot( planeNormal, pointOnPlane - pointOnLine ) / dot( planeNormal, lineDirection ) ) + pointOnLine;
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float linearToRelativeLuminance( const in vec3 color ) {
	vec3 weights = vec3( 0.2126, 0.7152, 0.0722 );
	return dot( weights, color.rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,Or=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_maxMipLevel 8.0
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_maxTileSize 256.0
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
		float texelSize = 1.0 / ( 3.0 * cubeUV_maxTileSize );
		vec2 uv = getUV( direction, face ) * ( faceSize - 1.0 );
		vec2 f = fract( uv );
		uv += 0.5 - f;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		if ( mipInt < cubeUV_maxMipLevel ) {
			uv.y += 2.0 * cubeUV_maxTileSize;
		}
		uv.y += filterInt * 2.0 * cubeUV_minTileSize;
		uv.x += 3.0 * max( 0.0, cubeUV_maxTileSize - 2.0 * faceSize );
		uv *= texelSize;
		vec3 tl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x += texelSize;
		vec3 tr = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.y += texelSize;
		vec3 br = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		uv.x -= texelSize;
		vec3 bl = envMapTexelToLinear( texture2D( envMap, uv ) ).rgb;
		vec3 tm = mix( tl, tr, f.x );
		vec3 bm = mix( bl, br, f.x );
		return mix( tm, bm, f.y );
	}
	#define r0 1.0
	#define v0 0.339
	#define m0 - 2.0
	#define r1 0.8
	#define v1 0.276
	#define m1 - 1.0
	#define r4 0.4
	#define v4 0.046
	#define m4 2.0
	#define r5 0.305
	#define v5 0.016
	#define m5 3.0
	#define r6 0.21
	#define v6 0.0038
	#define m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= r1 ) {
			mip = ( r0 - roughness ) * ( m1 - m0 ) / ( r0 - r1 ) + m0;
		} else if ( roughness >= r4 ) {
			mip = ( r1 - roughness ) * ( m4 - m1 ) / ( r1 - r4 ) + m1;
		} else if ( roughness >= r5 ) {
			mip = ( r4 - roughness ) * ( m5 - m4 ) / ( r4 - r5 ) + m4;
		} else if ( roughness >= r6 ) {
			mip = ( r5 - roughness ) * ( m6 - m5 ) / ( r5 - r6 ) + m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), m0, cubeUV_maxMipLevel );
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
#endif`,Wr=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Xr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	emissiveColor.rgb = emissiveMapTexelToLinear( emissiveColor ).rgb;
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kr="gl_FragColor = linearToOutputTexel( gl_FragColor );",qr=`
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 GammaToLinear( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( gammaFactor ) ), value.a );
}
vec4 LinearToGamma( in vec4 value, in float gammaFactor ) {
	return vec4( pow( value.rgb, vec3( 1.0 / gammaFactor ) ), value.a );
}
vec4 sRGBToLinear( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 RGBEToLinear( in vec4 value ) {
	return vec4( value.rgb * exp2( value.a * 255.0 - 128.0 ), 1.0 );
}
vec4 LinearToRGBE( in vec4 value ) {
	float maxComponent = max( max( value.r, value.g ), value.b );
	float fExp = clamp( ceil( log2( maxComponent ) ), -128.0, 127.0 );
	return vec4( value.rgb / exp2( fExp ), ( fExp + 128.0 ) / 255.0 );
}
vec4 RGBMToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * value.a * maxRange, 1.0 );
}
vec4 LinearToRGBM( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float M = clamp( maxRGB / maxRange, 0.0, 1.0 );
	M = ceil( M * 255.0 ) / 255.0;
	return vec4( value.rgb / ( M * maxRange ), M );
}
vec4 RGBDToLinear( in vec4 value, in float maxRange ) {
	return vec4( value.rgb * ( ( maxRange / 255.0 ) / value.a ), 1.0 );
}
vec4 LinearToRGBD( in vec4 value, in float maxRange ) {
	float maxRGB = max( value.r, max( value.g, value.b ) );
	float D = max( maxRange / maxRGB, 1.0 );
	D = clamp( floor( D ) / 255.0, 0.0, 1.0 );
	return vec4( value.rgb * ( D * ( 255.0 / maxRange ) ), D );
}
const mat3 cLogLuvM = mat3( 0.2209, 0.3390, 0.4184, 0.1138, 0.6780, 0.7319, 0.0102, 0.1130, 0.2969 );
vec4 LinearToLogLuv( in vec4 value ) {
	vec3 Xp_Y_XYZp = cLogLuvM * value.rgb;
	Xp_Y_XYZp = max( Xp_Y_XYZp, vec3( 1e-6, 1e-6, 1e-6 ) );
	vec4 vResult;
	vResult.xy = Xp_Y_XYZp.xy / Xp_Y_XYZp.z;
	float Le = 2.0 * log2(Xp_Y_XYZp.y) + 127.0;
	vResult.w = fract( Le );
	vResult.z = ( Le - ( floor( vResult.w * 255.0 ) ) / 255.0 ) / 255.0;
	return vResult;
}
const mat3 cLogLuvInverseM = mat3( 6.0014, -2.7008, -1.7996, -1.3320, 3.1029, -5.7721, 0.3008, -1.0882, 5.6268 );
vec4 LogLuvToLinear( in vec4 value ) {
	float Le = value.z * 255.0 + value.w;
	vec3 Xp_Y_XYZp;
	Xp_Y_XYZp.y = exp2( ( Le - 127.0 ) / 2.0 );
	Xp_Y_XYZp.z = Xp_Y_XYZp.y / value.y;
	Xp_Y_XYZp.x = value.x * Xp_Y_XYZp.z;
	vec3 vRGB = cLogLuvInverseM * Xp_Y_XYZp.rgb;
	return vec4( max( vRGB, 0.0 ), 1.0 );
}`,$r=`#ifdef USE_ENVMAP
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
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 envColor = textureCubeUV( envMap, reflectVec, 0.0 );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifndef ENVMAP_TYPE_CUBE_UV
		envColor = envMapTexelToLinear( envColor );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,As=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform int maxMipLevel;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,es=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ts=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) ||defined( PHONG )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ns=`#ifdef USE_ENVMAP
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
#endif`,is=`#ifdef USE_FOG
	fogDepth = - mvPosition.z;
#endif`,rs=`#ifdef USE_FOG
	varying float fogDepth;
#endif`,ss=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, fogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,os=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float fogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,as=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return texture2D( gradientMap, coord ).rgb;
	#else
		return ( coord.x < 0.7 ) ? vec3( 0.7 ) : vec3( 1.0 );
	#endif
}`,cs=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel= texture2D( lightMap, vUv2 );
	reflectedLight.indirectDiffuse += PI * lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
#endif`,ls=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hs=`vec3 diffuse = vec3( 1.0 );
GeometricContext geometry;
geometry.position = mvPosition.xyz;
geometry.normal = normalize( transformedNormal );
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( -mvPosition.xyz );
GeometricContext backGeometry;
backGeometry.position = geometry.position;
backGeometry.normal = -geometry.normal;
backGeometry.viewDir = geometry.viewDir;
vLightFront = vec3( 0.0 );
vIndirectFront = vec3( 0.0 );
#ifdef DOUBLE_SIDED
	vLightBack = vec3( 0.0 );
	vIndirectBack = vec3( 0.0 );
#endif
IncidentLight directLight;
float dotNL;
vec3 directLightColor_Diffuse;
vIndirectFront += getAmbientLightIrradiance( ambientLightColor );
vIndirectFront += getLightProbeIrradiance( lightProbe, geometry );
#ifdef DOUBLE_SIDED
	vIndirectBack += getAmbientLightIrradiance( ambientLightColor );
	vIndirectBack += getLightProbeIrradiance( lightProbe, backGeometry );
#endif
#if NUM_POINT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		getPointDirectLightIrradiance( pointLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_SPOT_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		getSpotDirectLightIrradiance( spotLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_DIR_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		getDirectionalDirectLightIrradiance( directionalLights[ i ], geometry, directLight );
		dotNL = dot( geometry.normal, directLight.direction );
		directLightColor_Diffuse = PI * directLight.color;
		vLightFront += saturate( dotNL ) * directLightColor_Diffuse;
		#ifdef DOUBLE_SIDED
			vLightBack += saturate( -dotNL ) * directLightColor_Diffuse;
		#endif
	}
	#pragma unroll_loop_end
#endif
#if NUM_HEMI_LIGHTS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
		vIndirectFront += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		#ifdef DOUBLE_SIDED
			vIndirectBack += getHemisphereLightIrradiance( hemisphereLights[ i ], backGeometry );
		#endif
	}
	#pragma unroll_loop_end
#endif`,fs=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in GeometricContext geometry ) {
	vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	return irradiance;
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalDirectLightIrradiance( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		directLight.color = directionalLight.color;
		directLight.direction = directionalLight.direction;
		directLight.visible = true;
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
	void getPointDirectLightIrradiance( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = pointLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		directLight.color = pointLight.color;
		directLight.color *= punctualLightIntensityToIrradianceFactor( lightDistance, pointLight.distance, pointLight.decay );
		directLight.visible = ( directLight.color != vec3( 0.0 ) );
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
	void getSpotDirectLightIrradiance( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight directLight ) {
		vec3 lVector = spotLight.position - geometry.position;
		directLight.direction = normalize( lVector );
		float lightDistance = length( lVector );
		float angleCos = dot( directLight.direction, spotLight.direction );
		if ( angleCos > spotLight.coneCos ) {
			float spotEffect = smoothstep( spotLight.coneCos, spotLight.penumbraCos, angleCos );
			directLight.color = spotLight.color;
			directLight.color *= spotEffect * punctualLightIntensityToIrradianceFactor( lightDistance, spotLight.distance, spotLight.decay );
			directLight.visible = true;
		} else {
			directLight.color = vec3( 0.0 );
			directLight.visible = false;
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
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in GeometricContext geometry ) {
		float dotNL = dot( geometry.normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			irradiance *= PI;
		#endif
		return irradiance;
	}
#endif`,us=`#if defined( USE_ENVMAP )
	#ifdef ENVMAP_MODE_REFRACTION
		uniform float refractionRatio;
	#endif
	vec3 getLightProbeIndirectIrradiance( const in GeometricContext geometry, const in int maxMIPLevel ) {
		vec3 worldNormal = inverseTransformDirection( geometry.normal, viewMatrix );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryVec = vec3( flipEnvMap * worldNormal.x, worldNormal.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryVec, float( maxMIPLevel ) );
			#else
				vec4 envMapColor = textureCube( envMap, queryVec, float( maxMIPLevel ) );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
		#else
			vec4 envMapColor = vec4( 0.0 );
		#endif
		return PI * envMapColor.rgb * envMapIntensity;
	}
	float getSpecularMIPLevel( const in float roughness, const in int maxMIPLevel ) {
		float maxMIPLevelScalar = float( maxMIPLevel );
		float sigma = PI * roughness * roughness / ( 1.0 + roughness );
		float desiredMIPLevel = maxMIPLevelScalar + log2( sigma );
		return clamp( desiredMIPLevel, 0.0, maxMIPLevelScalar );
	}
	vec3 getLightProbeIndirectRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in int maxMIPLevel ) {
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( -viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
		#else
			vec3 reflectVec = refract( -viewDir, normal, refractionRatio );
		#endif
		reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
		float specularMIPLevel = getSpecularMIPLevel( roughness, maxMIPLevel );
		#ifdef ENVMAP_TYPE_CUBE
			vec3 queryReflectVec = vec3( flipEnvMap * reflectVec.x, reflectVec.yz );
			#ifdef TEXTURE_LOD_EXT
				vec4 envMapColor = textureCubeLodEXT( envMap, queryReflectVec, specularMIPLevel );
			#else
				vec4 envMapColor = textureCube( envMap, queryReflectVec, specularMIPLevel );
			#endif
			envMapColor.rgb = envMapTexelToLinear( envMapColor ).rgb;
		#elif defined( ENVMAP_TYPE_CUBE_UV )
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
		#endif
		return envMapColor.rgb * envMapIntensity;
	}
#endif`,ds=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ps=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
#define Material_LightProbeLOD( material )	(0)`,gs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ms=`varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_Specular_BlinnPhong( directLight, geometry, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
#define Material_LightProbeLOD( material )	(0)`,Bs=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.specularRoughness = max( roughnessFactor, 0.0525 );material.specularRoughness += geometryRoughness;
material.specularRoughness = min( material.specularRoughness, 1.0 );
#ifdef REFLECTIVITY
	material.specularColor = mix( vec3( MAXIMUM_SPECULAR_COEFFICIENT * pow2( reflectivity ) ), diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( DEFAULT_SPECULAR_COEFFICIENT ), diffuseColor.rgb, metalnessFactor );
#endif
#ifdef CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheen;
#endif`,Es=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float specularRoughness;
	vec3 specularColor;
#ifdef CLEARCOAT
	float clearcoat;
	float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	vec3 sheenColor;
#endif
};
#define MAXIMUM_SPECULAR_COEFFICIENT 0.16
#define DEFAULT_SPECULAR_COEFFICIENT 0.04
float clearcoatDHRApprox( const in float roughness, const in float dotNL ) {
	return DEFAULT_SPECULAR_COEFFICIENT + ( 1.0 - DEFAULT_SPECULAR_COEFFICIENT ) * ( pow( 1.0 - dotNL, 5.0 ) * pow( 1.0 - roughness, 2.0 ) );
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.specularRoughness;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifndef PHYSICALLY_CORRECT_LIGHTS
		irradiance *= PI;
	#endif
	#ifdef CLEARCOAT
		float ccDotNL = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = ccDotNL * directLight.color;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			ccIrradiance *= PI;
		#endif
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
		reflectedLight.directSpecular += ccIrradiance * material.clearcoat * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
	#else
		float clearcoatDHR = 0.0;
	#endif
	#ifdef USE_SHEEN
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_Sheen(
			material.specularRoughness,
			directLight.direction,
			geometry,
			material.sheenColor
		);
	#else
		reflectedLight.directSpecular += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Specular_GGX( directLight, geometry.viewDir, geometry.normal, material.specularColor, material.specularRoughness);
	#endif
	reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Diffuse_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef CLEARCOAT
		float ccDotNV = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		reflectedLight.indirectSpecular += clearcoatRadiance * material.clearcoat * BRDF_Specular_GGX_Environment( geometry.viewDir, geometry.clearcoatNormal, vec3( DEFAULT_SPECULAR_COEFFICIENT ), material.clearcoatRoughness );
		float ccDotNL = ccDotNV;
		float clearcoatDHR = material.clearcoat * clearcoatDHRApprox( material.clearcoatRoughness, ccDotNL );
	#else
		float clearcoatDHR = 0.0;
	#endif
	float clearcoatInv = 1.0 - clearcoatDHR;
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	BRDF_Specular_Multiscattering_Environment( geometry, material.specularColor, material.specularRoughness, singleScattering, multiScattering );
	vec3 diffuse = material.diffuseColor * ( 1.0 - ( singleScattering + multiScattering ) );
	reflectedLight.indirectSpecular += clearcoatInv * radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ws=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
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
		getPointDirectLightIrradiance( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotDirectLightIrradiance( spotLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
		#ifndef PHYSICALLY_CORRECT_LIGHTS
			lightMapIrradiance *= PI;
		#endif
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getLightProbeIndirectIrradiance( geometry, maxMipLevel );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.normal, material.specularRoughness, maxMipLevel );
	#ifdef CLEARCOAT
		clearcoatRadiance += getLightProbeIndirectRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness, maxMipLevel );
	#endif
#endif`,vs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,ys=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qs=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ms=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Cs=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ts=`#ifdef USE_MAP
	vec4 texelColor = texture2D( map, vUv );
	texelColor = mapTexelToLinear( texelColor );
	diffuseColor *= texelColor;
#endif`,Ps=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_s=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	vec4 mapTexel = texture2D( map, uv );
	diffuseColor *= mapTexelToLinear( mapTexel );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ss=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Is=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
	objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
	objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
	objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
#endif`,Us=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifndef USE_MORPHNORMALS
		uniform float morphTargetInfluences[ 8 ];
	#else
		uniform float morphTargetInfluences[ 4 ];
	#endif
#endif`,Ds=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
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
#endif`,Rs=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = vec3( dFdx( vViewPosition.x ), dFdx( vViewPosition.y ), dFdx( vViewPosition.z ) );
	vec3 fdy = vec3( dFdy( vViewPosition.x ), dFdy( vViewPosition.y ), dFdy( vViewPosition.z ) );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Gs=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( -vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( -vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ls=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
		vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Hs=`#ifdef CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Ns=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,ks=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Ys=`vec3 packNormalToRGB( const in vec3 normal ) {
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
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ));
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w);
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return (( near + viewZ ) * far ) / (( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,zs=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vs=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Os=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ws=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Js=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zs=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xs=`#ifdef USE_SHADOWMAP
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
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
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
		bvec4 inFrustumVec = bvec4 ( shadowCoord.x >= 0.0, shadowCoord.x <= 1.0, shadowCoord.y >= 0.0, shadowCoord.y <= 1.0 );
		bool inFrustum = all( inFrustumVec );
		bvec2 frustumTestVec = bvec2( inFrustum, shadowCoord.z <= 1.0 );
		bool frustumTest = all( frustumTestVec );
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
#endif`,js=`#ifdef USE_SHADOWMAP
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
		uniform mat4 spotShadowMatrix[ NUM_SPOT_LIGHT_SHADOWS ];
		varying vec4 vSpotShadowCoord[ NUM_SPOT_LIGHT_SHADOWS ];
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
#endif`,Ks=`#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SPOT_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		vec4 shadowWorldPosition;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
		vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias, 0 );
		vSpotShadowCoord[ i ] = spotShadowMatrix[ i ] * shadowWorldPosition;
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
#endif`,qs=`float getShadowMask() {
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
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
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
}`,$s=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ao=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	#ifdef BONE_TEXTURE
		uniform highp sampler2D boneTexture;
		uniform int boneTextureSize;
		mat4 getBoneMatrix( const in float i ) {
			float j = i * 4.0;
			float x = mod( j, float( boneTextureSize ) );
			float y = floor( j / float( boneTextureSize ) );
			float dx = 1.0 / float( boneTextureSize );
			float dy = 1.0 / float( boneTextureSize );
			y = dy * ( y + 0.5 );
			vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
			vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
			vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
			vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
			mat4 bone = mat4( v1, v2, v3, v4 );
			return bone;
		}
	#else
		uniform mat4 boneMatrices[ MAX_BONES ];
		mat4 getBoneMatrix( const in float i ) {
			mat4 bone = boneMatrices[ int(i) ];
			return bone;
		}
	#endif
#endif`,eo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,to=`#ifdef USE_SKINNING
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
#endif`,no=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,io=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ro=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,so=`#ifndef saturate
#define saturate(a) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,oo=`#ifdef USE_TRANSMISSIONMAP
	totalTransmission *= texture2D( transmissionMap, vUv ).r;
#endif`,ao=`#ifdef USE_TRANSMISSIONMAP
	uniform sampler2D transmissionMap;
#endif`,co=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,lo=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,ho=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,fo=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,uo=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,po=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,go=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP )
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mo=`uniform sampler2D t2D;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Bo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eo=`#include <envmap_common_pars_fragment>
uniform float opacity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	vec3 vReflect = vWorldDirection;
	#include <envmap_fragment>
	gl_FragColor = envColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,wo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xo=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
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
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,vo=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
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
}`,yo=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qo=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
}`,Mo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	vec4 texColor = texture2D( tEquirect, sampleUV );
	gl_FragColor = mapTexelToLinear( texColor );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,Co=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,To=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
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
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Po=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_o=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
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
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
	
		vec4 lightMapTexel= texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexelToLinear( lightMapTexel ).rgb * lightMapIntensity;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bo=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <skinbase_vertex>
	#ifdef USE_ENVMAP
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,So=`uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <fog_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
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
	#include <specularmap_fragment>
	#include <emissivemap_fragment>
	#ifdef DOUBLE_SIDED
		reflectedLight.indirectDiffuse += ( gl_FrontFacing ) ? vIndirectFront : vIndirectBack;
	#else
		reflectedLight.indirectDiffuse += vIndirectFront;
	#endif
	#include <lightmap_fragment>
	reflectedLight.indirectDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb );
	#ifdef DOUBLE_SIDED
		reflectedLight.directDiffuse = ( gl_FrontFacing ) ? vLightFront : vLightBack;
	#else
		reflectedLight.directDiffuse = vLightFront;
	#endif
	reflectedLight.directDiffuse *= BRDF_Diffuse_Lambert( diffuseColor.rgb ) * getShadowMask();
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Io=`#define LAMBERT
varying vec3 vLightFront;
varying vec3 vIndirectFront;
#ifdef DOUBLE_SIDED
	varying vec3 vLightBack;
	varying vec3 vIndirectBack;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <bsdfs>
#include <lights_pars_begin>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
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
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <lights_lambert_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fo=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <fog_pars_fragment>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
		matcapColor = matcapTexelToLinear( matcapColor );
	#else
		vec4 matcapColor = vec4( 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uo=`#define MATCAP
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#ifndef FLAT_SHADED
		vNormal = normalize( transformedNormal );
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Do=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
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
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ro=`#define TOON
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,Go=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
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
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lo=`#define PHONG
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
#endif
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
}`,Ho=`#define STANDARD
#ifdef PHYSICAL
	#define REFLECTIVITY
	#define CLEARCOAT
	#define TRANSMISSION
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef TRANSMISSION
	uniform float transmission;
#endif
#ifdef REFLECTIVITY
	uniform float reflectivity;
#endif
#ifdef CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheen;
#endif
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <transmissionmap_pars_fragment>
#include <bsdfs>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <lights_physical_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#ifdef TRANSMISSION
		float totalTransmission = transmission;
	#endif
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <transmissionmap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#ifdef TRANSMISSION
		diffuseColor.a *= mix( saturate( 1. - totalTransmission + linearToRelativeLuminance( reflectedLight.directSpecular + reflectedLight.indirectSpecular ) ), 1.0, metalness );
	#endif
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,No=`#define STANDARD
varying vec3 vViewPosition;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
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
}`,ko=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <packing>
#include <uv_pars_fragment>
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
}`,Yo=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,zo=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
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
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vo=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,Oo=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Wo=`#include <common>
#include <fog_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <begin_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jo=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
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
	outgoingLight = diffuseColor.rgb;
	gl_FragColor = vec4( outgoingLight, diffuseColor.a );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,Zo=`uniform float rotation;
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
}`,IA={alphamap_fragment:Tr,alphamap_pars_fragment:Pr,alphatest_fragment:_r,aomap_fragment:br,aomap_pars_fragment:Sr,begin_vertex:Ir,beginnormal_vertex:Fr,bsdfs:Ur,bumpmap_pars_fragment:Dr,clipping_planes_fragment:Rr,clipping_planes_pars_fragment:Gr,clipping_planes_pars_vertex:Lr,clipping_planes_vertex:Hr,color_fragment:Nr,color_pars_fragment:kr,color_pars_vertex:Yr,color_vertex:zr,common:Vr,cube_uv_reflection_fragment:Or,defaultnormal_vertex:Wr,displacementmap_pars_vertex:Jr,displacementmap_vertex:Zr,emissivemap_fragment:Xr,emissivemap_pars_fragment:jr,encodings_fragment:Kr,encodings_pars_fragment:qr,envmap_fragment:$r,envmap_common_pars_fragment:As,envmap_pars_fragment:es,envmap_pars_vertex:ts,envmap_physical_pars_fragment:us,envmap_vertex:ns,fog_vertex:is,fog_pars_vertex:rs,fog_fragment:ss,fog_pars_fragment:os,gradientmap_pars_fragment:as,lightmap_fragment:cs,lightmap_pars_fragment:ls,lights_lambert_vertex:hs,lights_pars_begin:fs,lights_toon_fragment:ds,lights_toon_pars_fragment:ps,lights_phong_fragment:gs,lights_phong_pars_fragment:ms,lights_physical_fragment:Bs,lights_physical_pars_fragment:Es,lights_fragment_begin:ws,lights_fragment_maps:xs,lights_fragment_end:vs,logdepthbuf_fragment:ys,logdepthbuf_pars_fragment:Qs,logdepthbuf_pars_vertex:Ms,logdepthbuf_vertex:Cs,map_fragment:Ts,map_pars_fragment:Ps,map_particle_fragment:_s,map_particle_pars_fragment:bs,metalnessmap_fragment:Ss,metalnessmap_pars_fragment:Is,morphnormal_vertex:Fs,morphtarget_pars_vertex:Us,morphtarget_vertex:Ds,normal_fragment_begin:Rs,normal_fragment_maps:Gs,normalmap_pars_fragment:Ls,clearcoat_normal_fragment_begin:Hs,clearcoat_normal_fragment_maps:Ns,clearcoat_pars_fragment:ks,packing:Ys,premultiplied_alpha_fragment:zs,project_vertex:Vs,dithering_fragment:Os,dithering_pars_fragment:Ws,roughnessmap_fragment:Js,roughnessmap_pars_fragment:Zs,shadowmap_pars_fragment:Xs,shadowmap_pars_vertex:js,shadowmap_vertex:Ks,shadowmask_pars_fragment:qs,skinbase_vertex:$s,skinning_pars_vertex:Ao,skinning_vertex:eo,skinnormal_vertex:to,specularmap_fragment:no,specularmap_pars_fragment:io,tonemapping_fragment:ro,tonemapping_pars_fragment:so,transmissionmap_fragment:oo,transmissionmap_pars_fragment:ao,uv_pars_fragment:co,uv_pars_vertex:lo,uv_vertex:ho,uv2_pars_fragment:fo,uv2_pars_vertex:uo,uv2_vertex:po,worldpos_vertex:go,background_frag:mo,background_vert:Bo,cube_frag:Eo,cube_vert:wo,depth_frag:xo,depth_vert:vo,distanceRGBA_frag:yo,distanceRGBA_vert:Qo,equirect_frag:Mo,equirect_vert:Co,linedashed_frag:To,linedashed_vert:Po,meshbasic_frag:_o,meshbasic_vert:bo,meshlambert_frag:So,meshlambert_vert:Io,meshmatcap_frag:Fo,meshmatcap_vert:Uo,meshtoon_frag:Do,meshtoon_vert:Ro,meshphong_frag:Go,meshphong_vert:Lo,meshphysical_frag:Ho,meshphysical_vert:No,normal_frag:ko,normal_vert:Yo,points_frag:zo,points_vert:Vo,shadow_frag:Oo,shadow_vert:Wo,sprite_frag:Jo,sprite_vert:Zo},tA={common:{diffuse:{value:new cA(15658734)},opacity:{value:1},map:{value:null},uvTransform:{value:new B1},uv2Transform:{value:new B1},alphaMap:{value:null}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},refractionRatio:{value:.98},maxMipLevel:{value:0}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Z(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new cA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotShadowMap:{value:[]},spotShadowMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new cA(15658734)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},uvTransform:{value:new B1}},sprite:{diffuse:{value:new cA(15658734)},opacity:{value:1},center:{value:new Z(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},uvTransform:{value:new B1}}},u2={basic:{uniforms:T1([tA.common,tA.specularmap,tA.envmap,tA.aomap,tA.lightmap,tA.fog]),vertexShader:IA.meshbasic_vert,fragmentShader:IA.meshbasic_frag},lambert:{uniforms:T1([tA.common,tA.specularmap,tA.envmap,tA.aomap,tA.lightmap,tA.emissivemap,tA.fog,tA.lights,{emissive:{value:new cA(0)}}]),vertexShader:IA.meshlambert_vert,fragmentShader:IA.meshlambert_frag},phong:{uniforms:T1([tA.common,tA.specularmap,tA.envmap,tA.aomap,tA.lightmap,tA.emissivemap,tA.bumpmap,tA.normalmap,tA.displacementmap,tA.fog,tA.lights,{emissive:{value:new cA(0)},specular:{value:new cA(1118481)},shininess:{value:30}}]),vertexShader:IA.meshphong_vert,fragmentShader:IA.meshphong_frag},standard:{uniforms:T1([tA.common,tA.envmap,tA.aomap,tA.lightmap,tA.emissivemap,tA.bumpmap,tA.normalmap,tA.displacementmap,tA.roughnessmap,tA.metalnessmap,tA.fog,tA.lights,{emissive:{value:new cA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:IA.meshphysical_vert,fragmentShader:IA.meshphysical_frag},toon:{uniforms:T1([tA.common,tA.aomap,tA.lightmap,tA.emissivemap,tA.bumpmap,tA.normalmap,tA.displacementmap,tA.gradientmap,tA.fog,tA.lights,{emissive:{value:new cA(0)}}]),vertexShader:IA.meshtoon_vert,fragmentShader:IA.meshtoon_frag},matcap:{uniforms:T1([tA.common,tA.bumpmap,tA.normalmap,tA.displacementmap,tA.fog,{matcap:{value:null}}]),vertexShader:IA.meshmatcap_vert,fragmentShader:IA.meshmatcap_frag},points:{uniforms:T1([tA.points,tA.fog]),vertexShader:IA.points_vert,fragmentShader:IA.points_frag},dashed:{uniforms:T1([tA.common,tA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:IA.linedashed_vert,fragmentShader:IA.linedashed_frag},depth:{uniforms:T1([tA.common,tA.displacementmap]),vertexShader:IA.depth_vert,fragmentShader:IA.depth_frag},normal:{uniforms:T1([tA.common,tA.bumpmap,tA.normalmap,tA.displacementmap,{opacity:{value:1}}]),vertexShader:IA.normal_vert,fragmentShader:IA.normal_frag},sprite:{uniforms:T1([tA.sprite,tA.fog]),vertexShader:IA.sprite_vert,fragmentShader:IA.sprite_frag},background:{uniforms:{uvTransform:{value:new B1},t2D:{value:null}},vertexShader:IA.background_vert,fragmentShader:IA.background_frag},cube:{uniforms:T1([tA.envmap,{opacity:{value:1}}]),vertexShader:IA.cube_vert,fragmentShader:IA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:IA.equirect_vert,fragmentShader:IA.equirect_frag},distanceRGBA:{uniforms:T1([tA.common,tA.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:IA.distanceRGBA_vert,fragmentShader:IA.distanceRGBA_frag},shadow:{uniforms:T1([tA.lights,tA.fog,{color:{value:new cA(0)},opacity:{value:1}}]),vertexShader:IA.shadow_vert,fragmentShader:IA.shadow_frag}};u2.physical={uniforms:T1([u2.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Z(1,1)},clearcoatNormalMap:{value:null},sheen:{value:new cA(0)},transmission:{value:0},transmissionMap:{value:null}}]),vertexShader:IA.meshphysical_vert,fragmentShader:IA.meshphysical_frag};function Xo(t,A,e,n,i){let r=new cA(0),s=0,o,a,c=null,l=0,h=null;function f(p,m,B,g){let d=m.isScene===!0?m.background:null;d&&d.isTexture&&(d=A.get(d));let w=t.xr,y=w.getSession&&w.getSession();y&&y.environmentBlendMode==="additive"&&(d=null),d===null?u(r,s):d&&d.isColor&&(u(d,1),g=!0),(t.autoClear||g)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),d&&(d.isCubeTexture||d.mapping===B5)?(a===void 0&&(a=new OA(new Y1(1,1,1),new b2({name:"BackgroundCubeMaterial",uniforms:ae(u2.cube.uniforms),vertexShader:u2.cube.vertexShader,fragmentShader:u2.cube.fragmentShader,side:y1,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(M,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=d,a.material.uniforms.flipEnvMap.value=d.isCubeTexture&&d._needsFlipEnvMap?-1:1,(c!==d||l!==d.version||h!==t.toneMapping)&&(a.material.needsUpdate=!0,c=d,l=d.version,h=t.toneMapping),p.unshift(a,a.geometry,a.material,0,0,null)):d&&d.isTexture&&(o===void 0&&(o=new OA(new he(2,2),new b2({name:"BackgroundMaterial",uniforms:ae(u2.background.uniforms),vertexShader:u2.background.vertexShader,fragmentShader:u2.background.fragmentShader,side:X3,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=d,d.matrixAutoUpdate===!0&&d.updateMatrix(),o.material.uniforms.uvTransform.value.copy(d.matrix),(c!==d||l!==d.version||h!==t.toneMapping)&&(o.material.needsUpdate=!0,c=d,l=d.version,h=t.toneMapping),p.unshift(o,o.geometry,o.material,0,0,null))}function u(p,m){e.buffers.color.setClear(p.r,p.g,p.b,m,i)}return{getClearColor:function(){return r},setClearColor:function(p,m=1){r.set(p),s=m,u(r,s)},getClearAlpha:function(){return s},setClearAlpha:function(p){s=p,u(r,s)},render:f}}function jo(t,A,e,n){let i=t.getParameter(34921),r=n.isWebGL2?null:A.get("OES_vertex_array_object"),s=n.isWebGL2||r!==null,o={},a=m(null),c=a;function l(P,S,D,I,J){let AA=!1;if(s){let j=p(I,D,S);c!==j&&(c=j,f(c.object)),AA=B(I,J),AA&&g(I,J)}else{let j=S.wireframe===!0;(c.geometry!==I.id||c.program!==D.id||c.wireframe!==j)&&(c.geometry=I.id,c.program=D.id,c.wireframe=j,AA=!0)}P.isInstancedMesh===!0&&(AA=!0),J!==null&&e.update(J,34963),AA&&(_(P,S,D,I),J!==null&&t.bindBuffer(34963,e.get(J).buffer))}function h(){return n.isWebGL2?t.createVertexArray():r.createVertexArrayOES()}function f(P){return n.isWebGL2?t.bindVertexArray(P):r.bindVertexArrayOES(P)}function u(P){return n.isWebGL2?t.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function p(P,S,D){let I=D.wireframe===!0,J=o[P.id];J===void 0&&(J={},o[P.id]=J);let AA=J[S.id];AA===void 0&&(AA={},J[S.id]=AA);let j=AA[I];return j===void 0&&(j=m(h()),AA[I]=j),j}function m(P){let S=[],D=[],I=[];for(let J=0;J<i;J++)S[J]=0,D[J]=0,I[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:D,attributeDivisors:I,object:P,attributes:{},index:null}}function B(P,S){let D=c.attributes,I=P.attributes,J=0;for(let AA in I){let j=D[AA],aA=I[AA];if(j===void 0||j.attribute!==aA||j.data!==aA.data)return!0;J++}return c.attributesNum!==J||c.index!==S}function g(P,S){let D={},I=P.attributes,J=0;for(let AA in I){let j=I[AA],aA={};aA.attribute=j,j.data&&(aA.data=j.data),D[AA]=aA,J++}c.attributes=D,c.attributesNum=J,c.index=S}function d(){let P=c.newAttributes;for(let S=0,D=P.length;S<D;S++)P[S]=0}function w(P){y(P,0)}function y(P,S){let D=c.newAttributes,I=c.enabledAttributes,J=c.attributeDivisors;D[P]=1,I[P]===0&&(t.enableVertexAttribArray(P),I[P]=1),J[P]!==S&&((n.isWebGL2?t:A.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,S),J[P]=S)}function M(){let P=c.newAttributes,S=c.enabledAttributes;for(let D=0,I=S.length;D<I;D++)S[D]!==P[D]&&(t.disableVertexAttribArray(D),S[D]=0)}function E(P,S,D,I,J,AA){n.isWebGL2===!0&&(D===5124||D===5125)?t.vertexAttribIPointer(P,S,D,J,AA):t.vertexAttribPointer(P,S,D,I,J,AA)}function _(P,S,D,I){if(n.isWebGL2===!1&&(P.isInstancedMesh||I.isInstancedBufferGeometry)&&A.get("ANGLE_instanced_arrays")===null)return;d();let J=I.attributes,AA=D.getAttributes(),j=S.defaultAttributeValues;for(let aA in AA){let oA=AA[aA];if(oA>=0){let mA=J[aA];if(mA!==void 0){let QA=mA.normalized,z=mA.itemSize,$A=e.get(mA);if($A===void 0)continue;let DA=$A.buffer,MA=$A.type,BA=$A.bytesPerElement;if(mA.isInterleavedBufferAttribute){let HA=mA.data,bA=HA.stride,FA=mA.offset;HA&&HA.isInstancedInterleavedBuffer?(y(oA,HA.meshPerAttribute),I._maxInstanceCount===void 0&&(I._maxInstanceCount=HA.meshPerAttribute*HA.count)):w(oA),t.bindBuffer(34962,DA),E(oA,z,MA,QA,bA*BA,FA*BA)}else mA.isInstancedBufferAttribute?(y(oA,mA.meshPerAttribute),I._maxInstanceCount===void 0&&(I._maxInstanceCount=mA.meshPerAttribute*mA.count)):w(oA),t.bindBuffer(34962,DA),E(oA,z,MA,QA,0,0)}else if(aA==="instanceMatrix"){let QA=e.get(P.instanceMatrix);if(QA===void 0)continue;let z=QA.buffer,$A=QA.type;y(oA+0,1),y(oA+1,1),y(oA+2,1),y(oA+3,1),t.bindBuffer(34962,z),t.vertexAttribPointer(oA+0,4,$A,!1,64,0),t.vertexAttribPointer(oA+1,4,$A,!1,64,16),t.vertexAttribPointer(oA+2,4,$A,!1,64,32),t.vertexAttribPointer(oA+3,4,$A,!1,64,48)}else if(aA==="instanceColor"){let QA=e.get(P.instanceColor);if(QA===void 0)continue;let z=QA.buffer,$A=QA.type;y(oA,1),t.bindBuffer(34962,z),t.vertexAttribPointer(oA,3,$A,!1,12,0)}else if(j!==void 0){let QA=j[aA];if(QA!==void 0)switch(QA.length){case 2:t.vertexAttrib2fv(oA,QA);break;case 3:t.vertexAttrib3fv(oA,QA);break;case 4:t.vertexAttrib4fv(oA,QA);break;default:t.vertexAttrib1fv(oA,QA)}}}}M()}function F(){k();for(let P in o){let S=o[P];for(let D in S){let I=S[D];for(let J in I)u(I[J].object),delete I[J];delete S[D]}delete o[P]}}function U(P){if(o[P.id]===void 0)return;let S=o[P.id];for(let D in S){let I=S[D];for(let J in I)u(I[J].object),delete I[J];delete S[D]}delete o[P.id]}function L(P){for(let S in o){let D=o[S];if(D[P.id]===void 0)continue;let I=D[P.id];for(let J in I)u(I[J].object),delete I[J];delete D[P.id]}}function k(){R(),c!==a&&(c=a,f(c.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:k,resetDefaultState:R,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfProgram:L,initAttributes:d,enableAttribute:w,disableUnusedAttributes:M}}function Ko(t,A,e,n){let i=n.isWebGL2,r;function s(c){r=c}function o(c,l){t.drawArrays(r,c,l),e.update(l,r,1)}function a(c,l,h){if(h===0)return;let f,u;if(i)f=t,u="drawArraysInstanced";else if(f=A.get("ANGLE_instanced_arrays"),u="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[u](r,c,l,h),e.update(l,r,h)}this.setMode=s,this.render=o,this.renderInstances=a}function qo(t,A,e){let n;function i(){if(n!==void 0)return n;if(A.has("EXT_texture_filter_anisotropic")===!0){let E=A.get("EXT_texture_filter_anisotropic");n=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(t.getShaderPrecisionFormat(35633,36338).precision>0&&t.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(35633,36337).precision>0&&t.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext||typeof WebGL2ComputeRenderingContext<"u"&&t instanceof WebGL2ComputeRenderingContext,o=e.precision!==void 0?e.precision:"highp",a=r(o);a!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let c=e.logarithmicDepthBuffer===!0,l=t.getParameter(34930),h=t.getParameter(35660),f=t.getParameter(3379),u=t.getParameter(34076),p=t.getParameter(34921),m=t.getParameter(36347),B=t.getParameter(36348),g=t.getParameter(36349),d=h>0,w=s||A.has("OES_texture_float"),y=d&&w,M=s?t.getParameter(36183):0;return{isWebGL2:s,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:l,maxVertexTextures:h,maxTextureSize:f,maxCubemapSize:u,maxAttributes:p,maxVertexUniforms:m,maxVaryings:B,maxFragmentUniforms:g,vertexTextures:d,floatFragmentTextures:w,floatVertexTextures:y,maxSamples:M}}function $o(t){let A=this,e=null,n=0,i=!1,r=!1,s=new j1,o=new B1,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f,u){let p=h.length!==0||f||n!==0||i;return i=f,e=l(h,u,0),n=h.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1,c()},this.setState=function(h,f,u){let p=h.clippingPlanes,m=h.clipIntersection,B=h.clipShadows,g=t.get(h);if(!i||p===null||p.length===0||r&&!B)r?l(null):c();else{let d=r?0:n,w=d*4,y=g.clippingState||null;a.value=y,y=l(p,f,w,u);for(let M=0;M!==w;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=d}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),A.numPlanes=n,A.numIntersection=0}function l(h,f,u,p){let m=h!==null?h.length:0,B=null;if(m!==0){if(B=a.value,p!==!0||B===null){let g=u+m*4,d=f.matrixWorldInverse;o.getNormalMatrix(d),(B===null||B.length<g)&&(B=new Float32Array(g));for(let w=0,y=u;w!==m;++w,y+=4)s.copy(h[w]).applyMatrix4(d,o),s.normal.toArray(B,y),B[y+3]=s.constant}a.value=B,a.needsUpdate=!0}return A.numPlanes=m,A.numIntersection=0,B}}function Aa(t){let A=new WeakMap;function e(s,o){return o===b9?s.mapping=g5:o===S9&&(s.mapping=m5),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===b9||o===S9)if(A.has(s)){let a=A.get(s).texture;return e(a,s.mapping)}else{let a=s.image;if(a&&a.height>0){let c=t.getRenderTarget(),l=new C3(a.height/2);return l.fromEquirectangularTexture(t,s),A.set(s,l),t.setRenderTarget(c),s.addEventListener("dispose",i),e(l.texture,s.mapping)}else return null}}return s}function i(s){let o=s.target;o.removeEventListener("dispose",i);let a=A.get(o);a!==void 0&&(A.delete(o),a.dispose())}function r(){A=new WeakMap}return{get:n,dispose:r}}function ea(t){let A={};function e(n){if(A[n]!==void 0)return A[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return A[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?e("EXT_color_buffer_float"):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ta(t,A,e,n){let i={},r=new WeakMap;function s(h){let f=h.target;f.index!==null&&A.remove(f.index);for(let p in f.attributes)A.remove(f.attributes[p]);f.removeEventListener("dispose",s),delete i[f.id];let u=r.get(f);u&&(A.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",s),i[f.id]=!0,e.memory.geometries++),f}function a(h){let f=h.attributes;for(let p in f)A.update(f[p],34962);let u=h.morphAttributes;for(let p in u){let m=u[p];for(let B=0,g=m.length;B<g;B++)A.update(m[B],34962)}}function c(h){let f=[],u=h.index,p=h.attributes.position,m=0;if(u!==null){let d=u.array;m=u.version;for(let w=0,y=d.length;w<y;w+=3){let M=d[w+0],E=d[w+1],_=d[w+2];f.push(M,E,E,_,_,M)}}else{let d=p.array;m=p.version;for(let w=0,y=d.length/3-1;w<y;w+=3){let M=w+0,E=w+1,_=w+2;f.push(M,E,E,_,_,M)}}let B=new(ti(f)>65535?M3:Q3)(f,1);B.version=m;let g=r.get(h);g&&A.remove(g),r.set(h,B)}function l(h){let f=r.get(h);if(f){let u=h.index;u!==null&&f.version<u.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:a,getWireframeAttribute:l}}function na(t,A,e,n){let i=n.isWebGL2,r;function s(f){r=f}let o,a;function c(f){o=f.type,a=f.bytesPerElement}function l(f,u){t.drawElements(r,u,o,f*a),e.update(u,r,1)}function h(f,u,p){if(p===0)return;let m,B;if(i)m=t,B="drawElementsInstanced";else if(m=A.get("ANGLE_instanced_arrays"),B="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[B](r,u,o,f*a,p),e.update(u,r,p)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=h}function ia(t){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(e.calls++,s){case 4:e.triangles+=o*(r/3);break;case 1:e.lines+=o*(r/2);break;case 3:e.lines+=o*(r-1);break;case 2:e.lines+=o*r;break;case 0:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){e.frame++,e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ra(t,A){return t[0]-A[0]}function sa(t,A){return Math.abs(A[1])-Math.abs(t[1])}function oa(t){let A={},e=new Float32Array(8),n=[];for(let r=0;r<8;r++)n[r]=[r,0];function i(r,s,o,a){let c=r.morphTargetInfluences,l=c===void 0?0:c.length,h=A[s.id];if(h===void 0){h=[];for(let B=0;B<l;B++)h[B]=[B,0];A[s.id]=h}for(let B=0;B<l;B++){let g=h[B];g[0]=B,g[1]=c[B]}h.sort(sa);for(let B=0;B<8;B++)B<l&&h[B][1]?(n[B][0]=h[B][0],n[B][1]=h[B][1]):(n[B][0]=Number.MAX_SAFE_INTEGER,n[B][1]=0);n.sort(ra);let f=o.morphTargets&&s.morphAttributes.position,u=o.morphNormals&&s.morphAttributes.normal,p=0;for(let B=0;B<8;B++){let g=n[B],d=g[0],w=g[1];d!==Number.MAX_SAFE_INTEGER&&w?(f&&s.getAttribute("morphTarget"+B)!==f[d]&&s.setAttribute("morphTarget"+B,f[d]),u&&s.getAttribute("morphNormal"+B)!==u[d]&&s.setAttribute("morphNormal"+B,u[d]),e[B]=w,p+=w):(f&&s.hasAttribute("morphTarget"+B)===!0&&s.deleteAttribute("morphTarget"+B),u&&s.hasAttribute("morphNormal"+B)===!0&&s.deleteAttribute("morphNormal"+B),e[B]=0)}let m=s.morphTargetsRelative?1:1-p;a.getUniforms().setValue(t,"morphTargetBaseInfluence",m),a.getUniforms().setValue(t,"morphTargetInfluences",e)}return{update:i}}function aa(t,A,e,n){let i=new WeakMap;function r(a){let c=n.render.frame,l=a.geometry,h=A.get(a,l);return i.get(h)!==c&&(A.update(h),i.set(h,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),e.update(a.instanceMatrix,34962),a.instanceColor!==null&&e.update(a.instanceColor,34962)),h}function s(){i=new WeakMap}function o(a){let c=a.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:s}}var T3=class extends _1{constructor(A=null,e=1,n=1,i=1){super(null),this.image={data:A,width:e,height:n,depth:i},this.magFilter=m1,this.minFilter=m1,this.wrapR=r2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};T3.prototype.isDataTexture2DArray=!0;var P3=class extends _1{constructor(A=null,e=1,n=1,i=1){super(null),this.image={data:A,width:e,height:n,depth:i},this.magFilter=m1,this.minFilter=m1,this.wrapR=r2,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.needsUpdate=!0}};P3.prototype.isDataTexture3D=!0;var ii=new _1,ca=new T3,la=new P3,ri=new ce,nn=[],rn=[],sn=new Float32Array(16),on=new Float32Array(9),an=new Float32Array(4);function Ce(t,A,e){let n=t[0];if(n<=0||n>0)return t;let i=A*e,r=nn[i];if(r===void 0&&(r=new Float32Array(i),nn[i]=r),A!==0){n.toArray(r,0);for(let s=1,o=0;s!==A;++s)o+=e,t[s].toArray(r,o)}return r}function G1(t,A){if(t.length!==A.length)return!1;for(let e=0,n=t.length;e<n;e++)if(t[e]!==A[e])return!1;return!0}function b1(t,A){for(let e=0,n=A.length;e<n;e++)t[e]=A[e]}function si(t,A){let e=rn[A];e===void 0&&(e=new Int32Array(A),rn[A]=e);for(let n=0;n!==A;++n)e[n]=t.allocateTextureUnit();return e}function ha(t,A){let e=this.cache;e[0]!==A&&(t.uniform1f(this.addr,A),e[0]=A)}function fa(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(t.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(G1(e,A))return;t.uniform2fv(this.addr,A),b1(e,A)}}function ua(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(t.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(t.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(G1(e,A))return;t.uniform3fv(this.addr,A),b1(e,A)}}function da(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(t.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(G1(e,A))return;t.uniform4fv(this.addr,A),b1(e,A)}}function pa(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(G1(e,A))return;t.uniformMatrix2fv(this.addr,!1,A),b1(e,A)}else{if(G1(e,n))return;an.set(n),t.uniformMatrix2fv(this.addr,!1,an),b1(e,n)}}function ga(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(G1(e,A))return;t.uniformMatrix3fv(this.addr,!1,A),b1(e,A)}else{if(G1(e,n))return;on.set(n),t.uniformMatrix3fv(this.addr,!1,on),b1(e,n)}}function ma(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(G1(e,A))return;t.uniformMatrix4fv(this.addr,!1,A),b1(e,A)}else{if(G1(e,n))return;sn.set(n),t.uniformMatrix4fv(this.addr,!1,sn),b1(e,n)}}function Ba(t,A){let e=this.cache;e[0]!==A&&(t.uniform1i(this.addr,A),e[0]=A)}function Ea(t,A){let e=this.cache;G1(e,A)||(t.uniform2iv(this.addr,A),b1(e,A))}function wa(t,A){let e=this.cache;G1(e,A)||(t.uniform3iv(this.addr,A),b1(e,A))}function xa(t,A){let e=this.cache;G1(e,A)||(t.uniform4iv(this.addr,A),b1(e,A))}function va(t,A){let e=this.cache;e[0]!==A&&(t.uniform1ui(this.addr,A),e[0]=A)}function ya(t,A){let e=this.cache;G1(e,A)||(t.uniform2uiv(this.addr,A),b1(e,A))}function Qa(t,A){let e=this.cache;G1(e,A)||(t.uniform3uiv(this.addr,A),b1(e,A))}function Ma(t,A){let e=this.cache;G1(e,A)||(t.uniform4uiv(this.addr,A),b1(e,A))}function Ca(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.safeSetTexture2D(A||ii,i)}function Ta(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(A||la,i)}function Pa(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.safeSetTextureCube(A||ri,i)}function _a(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(A||ca,i)}function ba(t){switch(t){case 5126:return ha;case 35664:return fa;case 35665:return ua;case 35666:return da;case 35674:return pa;case 35675:return ga;case 35676:return ma;case 5124:case 35670:return Ba;case 35667:case 35671:return Ea;case 35668:case 35672:return wa;case 35669:case 35673:return xa;case 5125:return va;case 36294:return ya;case 36295:return Qa;case 36296:return Ma;case 35678:case 36198:case 36298:case 36306:case 35682:return Ca;case 35679:case 36299:case 36307:return Ta;case 35680:case 36300:case 36308:case 36293:return Pa;case 36289:case 36303:case 36311:case 36292:return _a}}function Sa(t,A){t.uniform1fv(this.addr,A)}function Ia(t,A){let e=Ce(A,this.size,2);t.uniform2fv(this.addr,e)}function Fa(t,A){let e=Ce(A,this.size,3);t.uniform3fv(this.addr,e)}function Ua(t,A){let e=Ce(A,this.size,4);t.uniform4fv(this.addr,e)}function Da(t,A){let e=Ce(A,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function Ra(t,A){let e=Ce(A,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function Ga(t,A){let e=Ce(A,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function La(t,A){t.uniform1iv(this.addr,A)}function Ha(t,A){t.uniform2iv(this.addr,A)}function Na(t,A){t.uniform3iv(this.addr,A)}function ka(t,A){t.uniform4iv(this.addr,A)}function Ya(t,A){t.uniform1uiv(this.addr,A)}function za(t,A){t.uniform2uiv(this.addr,A)}function Va(t,A){t.uniform3uiv(this.addr,A)}function Oa(t,A){t.uniform4uiv(this.addr,A)}function Wa(t,A,e){let n=A.length,i=si(e,n);t.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)e.safeSetTexture2D(A[r]||ii,i[r])}function Ja(t,A,e){let n=A.length,i=si(e,n);t.uniform1iv(this.addr,i);for(let r=0;r!==n;++r)e.safeSetTextureCube(A[r]||ri,i[r])}function Za(t){switch(t){case 5126:return Sa;case 35664:return Ia;case 35665:return Fa;case 35666:return Ua;case 35674:return Da;case 35675:return Ra;case 35676:return Ga;case 5124:case 35670:return La;case 35667:case 35671:return Ha;case 35668:case 35672:return Na;case 35669:case 35673:return ka;case 5125:return Ya;case 36294:return za;case 36295:return Va;case 36296:return Oa;case 35678:case 36198:case 36298:case 36306:case 35682:return Wa;case 35680:case 36300:case 36308:case 36293:return Ja}}function Xa(t,A,e){this.id=t,this.addr=e,this.cache=[],this.setValue=ba(A.type)}function oi(t,A,e){this.id=t,this.addr=e,this.cache=[],this.size=A.size,this.setValue=Za(A.type)}oi.prototype.updateCache=function(t){let A=this.cache;t instanceof Float32Array&&A.length!==t.length&&(this.cache=new Float32Array(t.length)),b1(A,t)};function ai(t){this.id=t,this.seq=[],this.map={}}ai.prototype.setValue=function(t,A,e){let n=this.seq;for(let i=0,r=n.length;i!==r;++i){let s=n[i];s.setValue(t,A[s.id],e)}};var $8=/(\w+)(\])?(\[|\.)?/g;function cn(t,A){t.seq.push(A),t.map[A.id]=A}function ja(t,A,e){let n=t.name,i=n.length;for($8.lastIndex=0;;){let r=$8.exec(n),s=$8.lastIndex,o=r[1],a=r[2]==="]",c=r[3];if(a&&(o=o|0),c===void 0||c==="["&&s+2===i){cn(e,c===void 0?new Xa(o,t,A):new oi(o,t,A));break}else{let h=e.map[o];h===void 0&&(h=new ai(o),cn(e,h)),e=h}}}function W2(t,A){this.seq=[],this.map={};let e=t.getProgramParameter(A,35718);for(let n=0;n<e;++n){let i=t.getActiveUniform(A,n),r=t.getUniformLocation(A,i.name);ja(i,r,this)}}W2.prototype.setValue=function(t,A,e,n){let i=this.map[A];i!==void 0&&i.setValue(t,e,n)};W2.prototype.setOptional=function(t,A,e){let n=A[e];n!==void 0&&this.setValue(t,e,n)};W2.upload=function(t,A,e,n){for(let i=0,r=A.length;i!==r;++i){let s=A[i],o=e[s.id];o.needsUpdate!==!1&&s.setValue(t,o.value,n)}};W2.seqWithValue=function(t,A){let e=[];for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.id in A&&e.push(r)}return e};function ln(t,A,e){let n=t.createShader(A);return t.shaderSource(n,e),t.compileShader(n),n}var Ka=0;function qa(t){let A=t.split(`
`);for(let e=0;e<A.length;e++)A[e]=e+1+": "+A[e];return A.join(`
`)}function ci(t){switch(t){case Qe:return["Linear","( value )"];case y5:return["sRGB","( value )"];case Kn:return["RGBE","( value )"];case qn:return["RGBM","( value, 7.0 )"];case $n:return["RGBM","( value, 16.0 )"];case Ai:return["RGBD","( value, 256.0 )"];case jn:return["Gamma","( value, float( GAMMA_FACTOR ) )"];case tr:return["LogLuv","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",t),["Linear","( value )"]}}function hn(t,A,e){let n=t.getShaderParameter(A,35713),i=t.getShaderInfoLog(A).trim();if(n&&i==="")return"";let r=t.getShaderSource(A);return"THREE.WebGLShader: gl.getShaderInfoLog() "+e+`
`+i+qa(r)}function Ye(t,A){let e=ci(A);return"vec4 "+t+"( vec4 value ) { return "+e[0]+"ToLinear"+e[1]+"; }"}function $a(t,A){let e=ci(A);return"vec4 "+t+"( vec4 value ) { return LinearTo"+e[0]+e[1]+"; }"}function Ac(t,A){let e;switch(A){case e7:e="Linear";break;case t7:e="Reinhard";break;case n7:e="OptimizedCineon";break;case i7:e="ACESFilmic";break;case r7:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ec(t){return[t.extensionDerivatives||t.envMapCubeUV||t.bumpMap||t.tangentSpaceNormalMap||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Xe).join(`
`)}function tc(t){let A=[];for(let e in t){let n=t[e];n!==!1&&A.push("#define "+e+" "+n)}return A.join(`
`)}function nc(t,A){let e={},n=t.getProgramParameter(A,35721);for(let i=0;i<n;i++){let s=t.getActiveAttrib(A,i).name;e[s]=t.getAttribLocation(A,s)}return e}function Xe(t){return t!==""}function fn(t,A){return t.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function un(t,A){return t.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var ic=/^[ \t]*#include +<([\w\d./]+)>/gm;function u4(t){return t.replace(ic,rc)}function rc(t,A){let e=IA[A];if(e===void 0)throw new Error("Can not resolve #include <"+A+">");return u4(e)}var sc=/#pragma unroll_loop[\s]+?for \( int i \= (\d+)\; i < (\d+)\; i \+\+ \) \{([\s\S]+?)(?=\})\}/g,oc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dn(t){return t.replace(oc,li).replace(sc,ac)}function ac(t,A,e,n){return console.warn("WebGLProgram: #pragma unroll_loop shader syntax is deprecated. Please use #pragma unroll_loop_start syntax instead."),li(t,A,e,n)}function li(t,A,e,n){let i="";for(let r=parseInt(A);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pn(t){let A="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?A+=`
#define HIGH_PRECISION`:t.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function cc(t){let A="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Vn?A="SHADOWMAP_TYPE_PCF":t.shadowMapType===F6?A="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ze&&(A="SHADOWMAP_TYPE_VSM"),A}function lc(t){let A="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case g5:case m5:A="ENVMAP_TYPE_CUBE";break;case B5:case E5:A="ENVMAP_TYPE_CUBE_UV";break}return A}function hc(t){let A="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case m5:case E5:A="ENVMAP_MODE_REFRACTION";break}return A}function fc(t){let A="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case j3:A="ENVMAP_BLENDING_MULTIPLY";break;case $6:A="ENVMAP_BLENDING_MIX";break;case A7:A="ENVMAP_BLENDING_ADD";break}return A}function uc(t,A,e,n){let i=t.getContext(),r=e.defines,s=e.vertexShader,o=e.fragmentShader,a=cc(e),c=lc(e),l=hc(e),h=fc(e),f=t.gammaFactor>0?t.gammaFactor:1,u=e.isWebGL2?"":ec(e),p=tc(r),m=i.createProgram(),B,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(B=[p].filter(Xe).join(`
`),B.length>0&&(B+=`
`),g=[u,p].filter(Xe).join(`
`),g.length>0&&(g+=`
`)):(B=[pn(e),"#define SHADER_NAME "+e.shaderName,p,e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.supportsVertexTextures?"#define VERTEX_TEXTURES":"","#define GAMMA_FACTOR "+f,"#define MAX_BONES "+e.maxBones,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.displacementMap&&e.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.useVertexTexture?"#define BONE_TEXTURE":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_MORPHTARGETS","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xe).join(`
`),g=[u,pn(e),"#define SHADER_NAME "+e.shaderName,p,e.alphaTest?"#define ALPHATEST "+e.alphaTest+(e.alphaTest%1?"":".0"):"","#define GAMMA_FACTOR "+f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMap&&e.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",e.normalMap&&e.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.sheen?"#define USE_SHEEN":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.vertexTangents?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUvs?"#define USE_UV":"",e.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"",(e.extensionShaderTextureLOD||e.envMap)&&e.rendererExtensionShaderTextureLod?"#define TEXTURE_LOD_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qe?"#define TONE_MAPPING":"",e.toneMapping!==qe?IA.tonemapping_pars_fragment:"",e.toneMapping!==qe?Ac("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",IA.encodings_pars_fragment,e.map?Ye("mapTexelToLinear",e.mapEncoding):"",e.matcap?Ye("matcapTexelToLinear",e.matcapEncoding):"",e.envMap?Ye("envMapTexelToLinear",e.envMapEncoding):"",e.emissiveMap?Ye("emissiveMapTexelToLinear",e.emissiveMapEncoding):"",e.lightMap?Ye("lightMapTexelToLinear",e.lightMapEncoding):"",$a("linearToOutputTexel",e.outputEncoding),e.depthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xe).join(`
`)),s=u4(s),s=fn(s,e),s=un(s,e),o=u4(o),o=fn(o,e),o=un(o,e),s=dn(s),o=dn(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,B=["#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,g=["#define varying in",e.glslVersion===V9?"":"out highp vec4 pc_fragColor;",e.glslVersion===V9?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=d+B+s,y=d+g+o,M=ln(i,35633,w),E=ln(i,35632,y);if(i.attachShader(m,M),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),t.debug.checkShaderErrors){let U=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(M).trim(),k=i.getShaderInfoLog(E).trim(),R=!0,P=!0;if(i.getProgramParameter(m,35714)===!1){R=!1;let S=hn(i,M,"vertex"),D=hn(i,E,"fragment");console.error("THREE.WebGLProgram: shader error: ",i.getError(),"35715",i.getProgramParameter(m,35715),"gl.getProgramInfoLog",U,S,D)}else U!==""?console.warn("THREE.WebGLProgram: gl.getProgramInfoLog()",U):(L===""||k==="")&&(P=!1);P&&(this.diagnostics={runnable:R,programLog:U,vertexShader:{log:L,prefix:B},fragmentShader:{log:k,prefix:g}})}i.deleteShader(M),i.deleteShader(E);let _;this.getUniforms=function(){return _===void 0&&(_=new W2(i,m)),_};let F;return this.getAttributes=function(){return F===void 0&&(F=nc(i,m)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.name=e.shaderName,this.id=Ka++,this.cacheKey=A,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}function dc(t,A,e,n,i,r){let s=[],o=n.isWebGL2,a=n.logarithmicDepthBuffer,c=n.floatVertexTextures,l=n.maxVertexUniforms,h=n.vertexTextures,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"},p=["precision","isWebGL2","supportsVertexTextures","outputEncoding","instancing","instancingColor","map","mapEncoding","matcap","matcapEncoding","envMap","envMapMode","envMapEncoding","envMapCubeUV","lightMap","lightMapEncoding","aoMap","emissiveMap","emissiveMapEncoding","bumpMap","normalMap","objectSpaceNormalMap","tangentSpaceNormalMap","clearcoatMap","clearcoatRoughnessMap","clearcoatNormalMap","displacementMap","specularMap","roughnessMap","metalnessMap","gradientMap","alphaMap","combine","vertexColors","vertexAlphas","vertexTangents","vertexUvs","uvsVertexOnly","fog","useFog","fogExp2","flatShading","sizeAttenuation","logarithmicDepthBuffer","skinning","maxBones","useVertexTexture","morphTargets","morphNormals","premultipliedAlpha","numDirLights","numPointLights","numSpotLights","numHemiLights","numRectAreaLights","numDirLightShadows","numPointLightShadows","numSpotLightShadows","shadowMapEnabled","shadowMapType","toneMapping","physicallyCorrectLights","alphaTest","doubleSided","flipSided","numClippingPlanes","numClipIntersection","depthPacking","dithering","sheen","transmissionMap"];function m(E){let F=E.skeleton.bones;if(c)return 1024;{let L=Math.floor((l-20)/4),k=Math.min(L,F.length);return k<F.length?(console.warn("THREE.WebGLRenderer: Skeleton has "+F.length+" bones. This GPU supports "+k+"."),0):k}}function B(E){let _;return E&&E.isTexture?_=E.encoding:E&&E.isWebGLRenderTarget?(console.warn("THREE.WebGLPrograms.getTextureEncodingFromMap: don't use render targets as textures. Use their .texture property instead."),_=E.texture.encoding):_=Qe,_}function g(E,_,F,U,L){let k=U.fog,R=E.isMeshStandardMaterial?U.environment:null,P=A.get(E.envMap||R),S=u[E.type],D=L.isSkinnedMesh?m(L):0;E.precision!==null&&(f=n.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let I,J;if(S){let aA=u2[S];I=aA.vertexShader,J=aA.fragmentShader}else I=E.vertexShader,J=E.fragmentShader;let AA=t.getRenderTarget();return{isWebGL2:o,shaderID:S,shaderName:E.type,vertexShader:I,fragmentShader:J,defines:E.defines,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,instancing:L.isInstancedMesh===!0,instancingColor:L.isInstancedMesh===!0&&L.instanceColor!==null,supportsVertexTextures:h,outputEncoding:AA!==null?B(AA.texture):t.outputEncoding,map:!!E.map,mapEncoding:B(E.map),matcap:!!E.matcap,matcapEncoding:B(E.matcap),envMap:!!P,envMapMode:P&&P.mapping,envMapEncoding:B(P),envMapCubeUV:!!P&&(P.mapping===B5||P.mapping===E5),lightMap:!!E.lightMap,lightMapEncoding:B(E.lightMap),aoMap:!!E.aoMap,emissiveMap:!!E.emissiveMap,emissiveMapEncoding:B(E.emissiveMap),bumpMap:!!E.bumpMap,normalMap:!!E.normalMap,objectSpaceNormalMap:E.normalMapType===rr,tangentSpaceNormalMap:E.normalMapType===Me,clearcoatMap:!!E.clearcoatMap,clearcoatRoughnessMap:!!E.clearcoatRoughnessMap,clearcoatNormalMap:!!E.clearcoatNormalMap,displacementMap:!!E.displacementMap,roughnessMap:!!E.roughnessMap,metalnessMap:!!E.metalnessMap,specularMap:!!E.specularMap,alphaMap:!!E.alphaMap,gradientMap:!!E.gradientMap,sheen:!!E.sheen,transmissionMap:!!E.transmissionMap,combine:E.combine,vertexTangents:E.normalMap&&E.vertexTangents,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&L.geometry&&L.geometry.attributes.color&&L.geometry.attributes.color.itemSize===4,vertexUvs:!!E.map||!!E.bumpMap||!!E.normalMap||!!E.specularMap||!!E.alphaMap||!!E.emissiveMap||!!E.roughnessMap||!!E.metalnessMap||!!E.clearcoatMap||!!E.clearcoatRoughnessMap||!!E.clearcoatNormalMap||!!E.displacementMap||!!E.transmissionMap,uvsVertexOnly:!(E.map||E.bumpMap||E.normalMap||E.specularMap||E.alphaMap||E.emissiveMap||E.roughnessMap||E.metalnessMap||E.clearcoatNormalMap||E.transmissionMap)&&!!E.displacementMap,fog:!!k,useFog:E.fog,fogExp2:k&&k.isFogExp2,flatShading:!!E.flatShading,sizeAttenuation:E.sizeAttenuation,logarithmicDepthBuffer:a,skinning:E.skinning&&D>0,maxBones:D,useVertexTexture:c,morphTargets:E.morphTargets,morphNormals:E.morphNormals,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:E.toneMapped?t.toneMapping:qe,physicallyCorrectLights:t.physicallyCorrectLights,premultipliedAlpha:E.premultipliedAlpha,alphaTest:E.alphaTest,doubleSided:E.side===e0,flipSided:E.side===y1,depthPacking:E.depthPacking!==void 0?E.depthPacking:!1,index0AttributeName:E.index0AttributeName,extensionDerivatives:E.extensions&&E.extensions.derivatives,extensionFragDepth:E.extensions&&E.extensions.fragDepth,extensionDrawBuffers:E.extensions&&E.extensions.drawBuffers,extensionShaderTextureLOD:E.extensions&&E.extensions.shaderTextureLOD,rendererExtensionFragDepth:o||e.has("EXT_frag_depth"),rendererExtensionDrawBuffers:o||e.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:o||e.has("EXT_shader_texture_lod"),customProgramCacheKey:E.customProgramCacheKey()}}function d(E){let _=[];if(E.shaderID?_.push(E.shaderID):(_.push(E.fragmentShader),_.push(E.vertexShader)),E.defines!==void 0)for(let F in E.defines)_.push(F),_.push(E.defines[F]);if(E.isRawShaderMaterial===!1){for(let F=0;F<p.length;F++)_.push(E[p[F]]);_.push(t.outputEncoding),_.push(t.gammaFactor)}return _.push(E.customProgramCacheKey),_.join()}function w(E){let _=u[E.type],F;if(_){let U=u2[_];F=yr.clone(U.uniforms)}else F=E.uniforms;return F}function y(E,_){let F;for(let U=0,L=s.length;U<L;U++){let k=s[U];if(k.cacheKey===_){F=k,++F.usedTimes;break}}return F===void 0&&(F=new uc(t,_,E,i),s.push(F)),F}function M(E){if(--E.usedTimes===0){let _=s.indexOf(E);s[_]=s[s.length-1],s.pop(),E.destroy()}}return{getParameters:g,getProgramCacheKey:d,getUniforms:w,acquireProgram:y,releaseProgram:M,programs:s}}function pc(){let t=new WeakMap;function A(r){let s=t.get(r);return s===void 0&&(s={},t.set(r,s)),s}function e(r){t.delete(r)}function n(r,s,o){t.get(r)[s]=o}function i(){t=new WeakMap}return{get:A,remove:e,update:n,dispose:i}}function gc(t,A){return t.groupOrder!==A.groupOrder?t.groupOrder-A.groupOrder:t.renderOrder!==A.renderOrder?t.renderOrder-A.renderOrder:t.program!==A.program?t.program.id-A.program.id:t.material.id!==A.material.id?t.material.id-A.material.id:t.z!==A.z?t.z-A.z:t.id-A.id}function mc(t,A){return t.groupOrder!==A.groupOrder?t.groupOrder-A.groupOrder:t.renderOrder!==A.renderOrder?t.renderOrder-A.renderOrder:t.z!==A.z?A.z-t.z:t.id-A.id}function gn(t){let A=[],e=0,n=[],i=[],r={id:-1};function s(){e=0,n.length=0,i.length=0}function o(f,u,p,m,B,g){let d=A[e],w=t.get(p);return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,program:w.program||r,groupOrder:m,renderOrder:f.renderOrder,z:B,group:g},A[e]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.program=w.program||r,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=B,d.group=g),e++,d}function a(f,u,p,m,B,g){let d=o(f,u,p,m,B,g);(p.transparent===!0?i:n).push(d)}function c(f,u,p,m,B,g){let d=o(f,u,p,m,B,g);(p.transparent===!0?i:n).unshift(d)}function l(f,u){n.length>1&&n.sort(f||gc),i.length>1&&i.sort(u||mc)}function h(){for(let f=e,u=A.length;f<u;f++){let p=A[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.program=null,p.group=null}}return{opaque:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function Bc(t){let A=new WeakMap;function e(i,r){let s;return A.has(i)===!1?(s=new gn(t),A.set(i,[s])):r>=A.get(i).length?(s=new gn(t),A.get(i).push(s)):s=A.get(i)[r],s}function n(){A=new WeakMap}return{get:e,dispose:n}}function Ec(){let t={};return{get:function(A){if(t[A.id]!==void 0)return t[A.id];let e;switch(A.type){case"DirectionalLight":e={direction:new x,color:new cA};break;case"SpotLight":e={position:new x,direction:new x,color:new cA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new x,color:new cA,distance:0,decay:0};break;case"HemisphereLight":e={direction:new x,skyColor:new cA,groundColor:new cA};break;case"RectAreaLight":e={color:new cA,position:new x,halfWidth:new x,halfHeight:new x};break}return t[A.id]=e,e}}}function wc(){let t={};return{get:function(A){if(t[A.id]!==void 0)return t[A.id];let e;switch(A.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Z,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[A.id]=e,e}}}var xc=0;function vc(t,A){return(A.castShadow?1:0)-(t.castShadow?1:0)}function yc(t,A){let e=new Ec,n=wc(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotShadow:[],spotShadowMap:[],spotShadowMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[]};for(let l=0;l<9;l++)i.probe.push(new x);let r=new x,s=new uA,o=new uA;function a(l){let h=0,f=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,m=0,B=0,g=0,d=0,w=0,y=0,M=0;l.sort(vc);for(let _=0,F=l.length;_<F;_++){let U=l[_],L=U.color,k=U.intensity,R=U.distance,P=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=L.r*k,f+=L.g*k,u+=L.b*k;else if(U.isLightProbe)for(let S=0;S<9;S++)i.probe[S].addScaledVector(U.sh.coefficients[S],k);else if(U.isDirectionalLight){let S=e.get(U);if(S.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let D=U.shadow,I=n.get(U);I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=P,i.directionalShadowMatrix[p]=U.shadow.matrix,w++}i.directional[p]=S,p++}else if(U.isSpotLight){let S=e.get(U);if(S.position.setFromMatrixPosition(U.matrixWorld),S.color.copy(L).multiplyScalar(k),S.distance=R,S.coneCos=Math.cos(U.angle),S.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),S.decay=U.decay,U.castShadow){let D=U.shadow,I=n.get(U);I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,i.spotShadow[B]=I,i.spotShadowMap[B]=P,i.spotShadowMatrix[B]=U.shadow.matrix,M++}i.spot[B]=S,B++}else if(U.isRectAreaLight){let S=e.get(U);S.color.copy(L).multiplyScalar(k),S.halfWidth.set(U.width*.5,0,0),S.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=S,g++}else if(U.isPointLight){let S=e.get(U);if(S.color.copy(U.color).multiplyScalar(U.intensity),S.distance=U.distance,S.decay=U.decay,U.castShadow){let D=U.shadow,I=n.get(U);I.shadowBias=D.bias,I.shadowNormalBias=D.normalBias,I.shadowRadius=D.radius,I.shadowMapSize=D.mapSize,I.shadowCameraNear=D.camera.near,I.shadowCameraFar=D.camera.far,i.pointShadow[m]=I,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=U.shadow.matrix,y++}i.point[m]=S,m++}else if(U.isHemisphereLight){let S=e.get(U);S.skyColor.copy(U.color).multiplyScalar(k),S.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[d]=S,d++}}g>0&&(A.isWebGL2||t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tA.LTC_FLOAT_1,i.rectAreaLTC2=tA.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=tA.LTC_HALF_1,i.rectAreaLTC2=tA.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==B||E.rectAreaLength!==g||E.hemiLength!==d||E.numDirectionalShadows!==w||E.numPointShadows!==y||E.numSpotShadows!==M)&&(i.directional.length=p,i.spot.length=B,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=y,i.spotShadowMatrix.length=M,E.directionalLength=p,E.pointLength=m,E.spotLength=B,E.rectAreaLength=g,E.hemiLength=d,E.numDirectionalShadows=w,E.numPointShadows=y,E.numSpotShadows=M,i.version=xc++)}function c(l,h){let f=0,u=0,p=0,m=0,B=0,g=h.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let y=l[d];if(y.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),f++}else if(y.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let M=i.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let M=i.hemi[B];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),M.direction.normalize(),B++}}}return{setup:a,setupView:c,state:i}}function mn(t,A){let e=new yc(t,A),n=[],i=[];function r(){n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){e.setup(n)}function c(h){e.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Qc(t,A){let e=new WeakMap;function n(r,s=0){let o;return e.has(r)===!1?(o=new mn(t,A),e.set(r,[o])):s>=e.get(r).length?(o=new mn(t,A),e.get(r).push(o)):o=e.get(r)[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var _3=class extends M1{constructor(A){super(),this.type="MeshDepthMaterial",this.depthPacking=nr,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}};_3.prototype.isMeshDepthMaterial=!0;var b3=class extends M1{constructor(A){super(),this.type="MeshDistanceMaterial",this.referencePosition=new x,this.nearDistance=1,this.farDistance=1e3,this.skinning=!1,this.morphTargets=!1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.fog=!1,this.setValues(A)}copy(A){return super.copy(A),this.referencePosition.copy(A.referencePosition),this.nearDistance=A.nearDistance,this.farDistance=A.farDistance,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}};b3.prototype.isMeshDistanceMaterial=!0;var Mc=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	float mean = 0.0;
	float squared_mean = 0.0;
	float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy ) / resolution ) );
	for ( float i = -1.0; i < 1.0 ; i += SAMPLE_RATE) {
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( i, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, i ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean * HALF_SAMPLE_RATE;
	squared_mean = squared_mean * HALF_SAMPLE_RATE;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`,Cc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`;function hi(t,A,e){let n=new le,i=new Z,r=new Z,s=new WA,o=[],a=[],c={},l=e.maxTextureSize,h={0:y1,1:X3,2:e0},f=new b2({defines:{SAMPLE_RATE:2/8,HALF_SAMPLE_RATE:1/8},uniforms:{shadow_pass:{value:null},resolution:{value:new Z},radius:{value:4}},vertexShader:Cc,fragmentShader:Mc}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new YA;p.setAttribute("position",new VA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new OA(p,f),B=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vn,this.render=function(E,_,F){if(B.enabled===!1||B.autoUpdate===!1&&B.needsUpdate===!1||E.length===0)return;let U=t.getRenderTarget(),L=t.getActiveCubeFace(),k=t.getActiveMipmapLevel(),R=t.state;R.setBlending(je),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);for(let P=0,S=E.length;P<S;P++){let D=E[P],I=D.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);let J=I.getFrameExtents();if(i.multiply(J),r.copy(I.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/J.x),i.x=r.x*J.x,I.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/J.y),i.y=r.y*J.y,I.mapSize.y=r.y)),I.map===null&&!I.isPointLightShadow&&this.type===Ze){let j={minFilter:K1,magFilter:K1,format:R1};I.map=new T2(i.x,i.y,j),I.map.texture.name=D.name+".shadowMap",I.mapPass=new T2(i.x,i.y,j),I.camera.updateProjectionMatrix()}if(I.map===null){let j={minFilter:m1,magFilter:m1,format:R1};I.map=new T2(i.x,i.y,j),I.map.texture.name=D.name+".shadowMap",I.camera.updateProjectionMatrix()}t.setRenderTarget(I.map),t.clear();let AA=I.getViewportCount();for(let j=0;j<AA;j++){let aA=I.getViewport(j);s.set(r.x*aA.x,r.y*aA.y,r.x*aA.z,r.y*aA.w),R.viewport(s),I.updateMatrices(D,j),n=I.getFrustum(),M(_,F,I.camera,D,this.type)}!I.isPointLightShadow&&this.type===Ze&&g(I,F),I.needsUpdate=!1}B.needsUpdate=!1,t.setRenderTarget(U,L,k)};function g(E,_){let F=A.update(m);f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(_,null,F,f,m,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(_,null,F,u,m,null)}function d(E,_,F){let U=E<<0|_<<1|F<<2,L=o[U];return L===void 0&&(L=new _3({depthPacking:ir,morphTargets:E,skinning:_}),o[U]=L),L}function w(E,_,F){let U=E<<0|_<<1|F<<2,L=a[U];return L===void 0&&(L=new b3({morphTargets:E,skinning:_}),a[U]=L),L}function y(E,_,F,U,L,k,R){let P=null,S=d,D=E.customDepthMaterial;if(U.isPointLight===!0&&(S=w,D=E.customDistanceMaterial),D===void 0){let I=!1;F.morphTargets===!0&&(I=_.morphAttributes&&_.morphAttributes.position&&_.morphAttributes.position.length>0);let J=!1;E.isSkinnedMesh===!0&&(F.skinning===!0?J=!0:console.warn("THREE.WebGLShadowMap: THREE.SkinnedMesh with material.skinning set to false:",E));let AA=E.isInstancedMesh===!0;P=S(I,J,AA)}else P=D;if(t.localClippingEnabled&&F.clipShadows===!0&&F.clippingPlanes.length!==0){let I=P.uuid,J=F.uuid,AA=c[I];AA===void 0&&(AA={},c[I]=AA);let j=AA[J];j===void 0&&(j=P.clone(),AA[J]=j),P=j}return P.visible=F.visible,P.wireframe=F.wireframe,R===Ze?P.side=F.shadowSide!==null?F.shadowSide:F.side:P.side=F.shadowSide!==null?F.shadowSide:h[F.side],P.clipShadows=F.clipShadows,P.clippingPlanes=F.clippingPlanes,P.clipIntersection=F.clipIntersection,P.wireframeLinewidth=F.wireframeLinewidth,P.linewidth=F.linewidth,U.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(P.referencePosition.setFromMatrixPosition(U.matrixWorld),P.nearDistance=L,P.farDistance=k),P}function M(E,_,F,U,L){if(E.visible===!1)return;if(E.layers.test(_.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Ze)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld);let P=A.update(E),S=E.material;if(Array.isArray(S)){let D=P.groups;for(let I=0,J=D.length;I<J;I++){let AA=D[I],j=S[AA.materialIndex];if(j&&j.visible){let aA=y(E,P,j,U,F.near,F.far,L);t.renderBufferDirect(F,null,P,aA,E,AA)}}}else if(S.visible){let D=y(E,P,S,U,F.near,F.far,L);t.renderBufferDirect(F,null,P,D,E,null)}}let R=E.children;for(let P=0,S=R.length;P<S;P++)M(R[P],_,F,U,L)}}function Tc(t,A,e){let n=e.isWebGL2;function i(){let b=!1,K=new WA,eA=null,pA=new WA(0,0,0,0);return{setMask:function(W){eA!==W&&!b&&(t.colorMask(W,W,W,W),eA=W)},setLocked:function(W){b=W},setClear:function(W,EA,ZA,d1,f0){f0===!0&&(W*=d1,EA*=d1,ZA*=d1),K.set(W,EA,ZA,d1),pA.equals(K)===!1&&(t.clearColor(W,EA,ZA,d1),pA.copy(K))},reset:function(){b=!1,eA=null,pA.set(-1,0,0,0)}}}function r(){let b=!1,K=null,eA=null,pA=null;return{setTest:function(W){W?mA(2929):QA(2929)},setMask:function(W){K!==W&&!b&&(t.depthMask(W),K=W)},setFunc:function(W){if(eA!==W){if(W)switch(W){case W6:t.depthFunc(512);break;case J6:t.depthFunc(519);break;case Z6:t.depthFunc(513);break;case o4:t.depthFunc(515);break;case X6:t.depthFunc(514);break;case j6:t.depthFunc(518);break;case K6:t.depthFunc(516);break;case q6:t.depthFunc(517);break;default:t.depthFunc(515)}else t.depthFunc(515);eA=W}},setLocked:function(W){b=W},setClear:function(W){pA!==W&&(t.clearDepth(W),pA=W)},reset:function(){b=!1,K=null,eA=null,pA=null}}}function s(){let b=!1,K=null,eA=null,pA=null,W=null,EA=null,ZA=null,d1=null,f0=null;return{setTest:function(c1){b||(c1?mA(2960):QA(2960))},setMask:function(c1){K!==c1&&!b&&(t.stencilMask(c1),K=c1)},setFunc:function(c1,w2,A2){(eA!==c1||pA!==w2||W!==A2)&&(t.stencilFunc(c1,w2,A2),eA=c1,pA=w2,W=A2)},setOp:function(c1,w2,A2){(EA!==c1||ZA!==w2||d1!==A2)&&(t.stencilOp(c1,w2,A2),EA=c1,ZA=w2,d1=A2)},setLocked:function(c1){b=c1},setClear:function(c1){f0!==c1&&(t.clearStencil(c1),f0=c1)},reset:function(){b=!1,K=null,eA=null,pA=null,W=null,EA=null,ZA=null,d1=null,f0=null}}}let o=new i,a=new r,c=new s,l={},h=null,f={},u=null,p=!1,m=null,B=null,g=null,d=null,w=null,y=null,M=null,E=!1,_=null,F=null,U=null,L=null,k=null,R=t.getParameter(35661),P=!1,S=0,D=t.getParameter(7938);D.indexOf("WebGL")!==-1?(S=parseFloat(/^WebGL (\d)/.exec(D)[1]),P=S>=1):D.indexOf("OpenGL ES")!==-1&&(S=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),P=S>=2);let I=null,J={},AA=new WA(0,0,t.canvas.width,t.canvas.height),j=new WA(0,0,t.canvas.width,t.canvas.height);function aA(b,K,eA){let pA=new Uint8Array(4),W=t.createTexture();t.bindTexture(b,W),t.texParameteri(b,10241,9728),t.texParameteri(b,10240,9728);for(let EA=0;EA<eA;EA++)t.texImage2D(K+EA,0,6408,1,1,0,6408,5121,pA);return W}let oA={};oA[3553]=aA(3553,3553,1),oA[34067]=aA(34067,34069,6),o.setClear(0,0,0,1),a.setClear(1),c.setClear(0),mA(2929),a.setFunc(o4),FA(!1),X(Q9),mA(2884),HA(je);function mA(b){l[b]!==!0&&(t.enable(b),l[b]=!0)}function QA(b){l[b]!==!1&&(t.disable(b),l[b]=!1)}function z(b){b!==h&&(t.bindFramebuffer(36160,b),h=b)}function $A(b,K){K===null&&h!==null&&(K=h),f[b]!==K&&(t.bindFramebuffer(b,K),f[b]=K,n&&(b===36009&&(f[36160]=K),b===36160&&(f[36009]=K)))}function DA(b){return u!==b?(t.useProgram(b),u=b,!0):!1}let MA={[ee]:32774,[D6]:32778,[R6]:32779};if(n)MA[P9]=32775,MA[_9]=32776;else{let b=A.get("EXT_blend_minmax");b!==null&&(MA[P9]=b.MIN_EXT,MA[_9]=b.MAX_EXT)}let BA={[G6]:0,[L6]:1,[H6]:768,[Wn]:770,[O6]:776,[z6]:774,[k6]:772,[N6]:769,[Jn]:771,[V6]:775,[Y6]:773};function HA(b,K,eA,pA,W,EA,ZA,d1){if(b===je){p===!0&&(QA(3042),p=!1);return}if(p===!1&&(mA(3042),p=!0),b!==U6){if(b!==m||d1!==E){if((B!==ee||w!==ee)&&(t.blendEquation(32774),B=ee,w=ee),d1)switch(b){case Ke:t.blendFuncSeparate(1,771,1,771);break;case M9:t.blendFunc(1,1);break;case C9:t.blendFuncSeparate(0,0,769,771);break;case T9:t.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}else switch(b){case Ke:t.blendFuncSeparate(770,771,1,771);break;case M9:t.blendFunc(770,1);break;case C9:t.blendFunc(0,769);break;case T9:t.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",b);break}g=null,d=null,y=null,M=null,m=b,E=d1}return}W=W||K,EA=EA||eA,ZA=ZA||pA,(K!==B||W!==w)&&(t.blendEquationSeparate(MA[K],MA[W]),B=K,w=W),(eA!==g||pA!==d||EA!==y||ZA!==M)&&(t.blendFuncSeparate(BA[eA],BA[pA],BA[EA],BA[ZA]),g=eA,d=pA,y=EA,M=ZA),m=b,E=null}function bA(b,K){b.side===e0?QA(2884):mA(2884);let eA=b.side===y1;K&&(eA=!eA),FA(eA),b.blending===Ke&&b.transparent===!1?HA(je):HA(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),o.setMask(b.colorWrite);let pA=b.stencilWrite;c.setTest(pA),pA&&(c.setMask(b.stencilWriteMask),c.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),c.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),nA(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?mA(32926):QA(32926)}function FA(b){_!==b&&(b?t.frontFace(2304):t.frontFace(2305),_=b)}function X(b){b!==S6?(mA(2884),b!==F&&(b===Q9?t.cullFace(1029):b===I6?t.cullFace(1028):t.cullFace(1032))):QA(2884),F=b}function $(b){b!==U&&(P&&t.lineWidth(b),U=b)}function nA(b,K,eA){b?(mA(32823),(L!==K||k!==eA)&&(t.polygonOffset(K,eA),L=K,k=eA)):QA(32823)}function fA(b){b?mA(3089):QA(3089)}function rA(b){b===void 0&&(b=33984+R-1),I!==b&&(t.activeTexture(b),I=b)}function T(b,K){I===null&&rA();let eA=J[I];eA===void 0&&(eA={type:void 0,texture:void 0},J[I]=eA),(eA.type!==b||eA.texture!==K)&&(t.bindTexture(b,K||oA[b]),eA.type=b,eA.texture=K)}function Q(){let b=J[I];b!==void 0&&b.type!==void 0&&(t.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function V(){try{t.compressedTexImage2D.apply(t,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function O(){try{t.texImage2D.apply(t,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function sA(){try{t.texImage3D.apply(t,arguments)}catch(b){console.error("THREE.WebGLState:",b)}}function hA(b){AA.equals(b)===!1&&(t.scissor(b.x,b.y,b.z,b.w),AA.copy(b))}function NA(b){j.equals(b)===!1&&(t.viewport(b.x,b.y,b.z,b.w),j.copy(b))}function xA(){t.disable(3042),t.disable(2884),t.disable(2929),t.disable(32823),t.disable(3089),t.disable(2960),t.disable(32926),t.blendEquation(32774),t.blendFunc(1,0),t.blendFuncSeparate(1,0,1,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(513),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(519,0,4294967295),t.stencilOp(7680,7680,7680),t.clearStencil(0),t.cullFace(1029),t.frontFace(2305),t.polygonOffset(0,0),t.activeTexture(33984),t.bindFramebuffer(36160,null),n===!0&&(t.bindFramebuffer(36009,null),t.bindFramebuffer(36008,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},I=null,J={},h=null,f={},u=null,p=!1,m=null,B=null,g=null,d=null,w=null,y=null,M=null,E=!1,_=null,F=null,U=null,L=null,k=null,AA.set(0,0,t.canvas.width,t.canvas.height),j.set(0,0,t.canvas.width,t.canvas.height),o.reset(),a.reset(),c.reset()}return{buffers:{color:o,depth:a,stencil:c},enable:mA,disable:QA,bindFramebuffer:$A,bindXRFramebuffer:z,useProgram:DA,setBlending:HA,setMaterial:bA,setFlipSided:FA,setCullFace:X,setLineWidth:$,setPolygonOffset:nA,setScissorTest:fA,activeTexture:rA,bindTexture:T,unbindTexture:Q,compressedTexImage2D:V,texImage2D:O,texImage3D:sA,scissor:hA,viewport:NA,reset:xA}}function Pc(t,A,e,n,i,r,s){let o=i.isWebGL2,a=i.maxTextures,c=i.maxCubemapSize,l=i.maxTextureSize,h=i.maxSamples,f=new WeakMap,u,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,Q){return p?new OffscreenCanvas(T,Q):document.createElementNS("http://www.w3.org/1999/xhtml","canvas")}function B(T,Q,V,O){let sA=1;if((T.width>O||T.height>O)&&(sA=O/Math.max(T.width,T.height)),sA<1||Q===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap){let hA=Q?cr:Math.floor,NA=hA(sA*T.width),xA=hA(sA*T.height);u===void 0&&(u=m(NA,xA));let b=V?m(NA,xA):u;return b.width=NA,b.height=xA,b.getContext("2d").drawImage(T,0,0,NA,xA),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+NA+"x"+xA+")."),b}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function g(T){return O9(T.width)&&O9(T.height)}function d(T){return o?!1:T.wrapS!==r2||T.wrapT!==r2||T.minFilter!==m1&&T.minFilter!==K1}function w(T,Q){return T.generateMipmaps&&Q&&T.minFilter!==m1&&T.minFilter!==K1}function y(T,Q,V,O){t.generateMipmap(T);let sA=n.get(Q);sA.__maxMipLevel=Math.log2(Math.max(V,O))}function M(T,Q,V){if(o===!1)return Q;if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let O=Q;return Q===6403&&(V===5126&&(O=33326),V===5131&&(O=33325),V===5121&&(O=33321)),Q===6407&&(V===5126&&(O=34837),V===5131&&(O=34843),V===5121&&(O=32849)),Q===6408&&(V===5126&&(O=34836),V===5131&&(O=34842),V===5121&&(O=32856)),(O===33325||O===33326||O===34842||O===34836)&&A.get("EXT_color_buffer_float"),O}function E(T){return T===m1||T===I9||T===F9?9728:9729}function _(T){let Q=T.target;Q.removeEventListener("dispose",_),U(Q),Q.isVideoTexture&&f.delete(Q),s.memory.textures--}function F(T){let Q=T.target;Q.removeEventListener("dispose",F),L(Q),s.memory.textures--}function U(T){let Q=n.get(T);Q.__webglInit!==void 0&&(t.deleteTexture(Q.__webglTexture),n.remove(T))}function L(T){let Q=T.texture,V=n.get(T),O=n.get(Q);if(T){if(O.__webglTexture!==void 0&&t.deleteTexture(O.__webglTexture),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let sA=0;sA<6;sA++)t.deleteFramebuffer(V.__webglFramebuffer[sA]),V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer[sA]);else t.deleteFramebuffer(V.__webglFramebuffer),V.__webglDepthbuffer&&t.deleteRenderbuffer(V.__webglDepthbuffer),V.__webglMultisampledFramebuffer&&t.deleteFramebuffer(V.__webglMultisampledFramebuffer),V.__webglColorRenderbuffer&&t.deleteRenderbuffer(V.__webglColorRenderbuffer),V.__webglDepthRenderbuffer&&t.deleteRenderbuffer(V.__webglDepthRenderbuffer);n.remove(Q),n.remove(T)}}let k=0;function R(){k=0}function P(){let T=k;return T>=a&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a),k+=1,T}function S(T,Q){let V=n.get(T);if(T.isVideoTexture&&X(T),T.version>0&&V.__version!==T.version){let O=T.image;if(O===void 0)console.warn("THREE.WebGLRenderer: Texture marked for update but image is undefined");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mA(V,T,Q);return}}e.activeTexture(33984+Q),e.bindTexture(3553,V.__webglTexture)}function D(T,Q){let V=n.get(T);if(T.version>0&&V.__version!==T.version){mA(V,T,Q);return}e.activeTexture(33984+Q),e.bindTexture(35866,V.__webglTexture)}function I(T,Q){let V=n.get(T);if(T.version>0&&V.__version!==T.version){mA(V,T,Q);return}e.activeTexture(33984+Q),e.bindTexture(32879,V.__webglTexture)}function J(T,Q){let V=n.get(T);if(T.version>0&&V.__version!==T.version){QA(V,T,Q);return}e.activeTexture(33984+Q),e.bindTexture(34067,V.__webglTexture)}let AA={[se]:10497,[r2]:33071,[a4]:33648},j={[m1]:9728,[I9]:9984,[F9]:9986,[K1]:9729,[s7]:9985,[w5]:9987};function aA(T,Q,V){if(V?(t.texParameteri(T,10242,AA[Q.wrapS]),t.texParameteri(T,10243,AA[Q.wrapT]),(T===32879||T===35866)&&t.texParameteri(T,32882,AA[Q.wrapR]),t.texParameteri(T,10240,j[Q.magFilter]),t.texParameteri(T,10241,j[Q.minFilter])):(t.texParameteri(T,10242,33071),t.texParameteri(T,10243,33071),(T===32879||T===35866)&&t.texParameteri(T,32882,33071),(Q.wrapS!==r2||Q.wrapT!==r2)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(T,10240,E(Q.magFilter)),t.texParameteri(T,10241,E(Q.minFilter)),Q.minFilter!==m1&&Q.minFilter!==K1&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.has("EXT_texture_filter_anisotropic")===!0){let O=A.get("EXT_texture_filter_anisotropic");if(Q.type===O2&&A.has("OES_texture_float_linear")===!1||o===!1&&Q.type===E3&&A.has("OES_texture_half_float_linear")===!1)return;(Q.anisotropy>1||n.get(Q).__currentAnisotropy)&&(t.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(Q.anisotropy,i.getMaxAnisotropy())),n.get(Q).__currentAnisotropy=Q.anisotropy)}}function oA(T,Q){T.__webglInit===void 0&&(T.__webglInit=!0,Q.addEventListener("dispose",_),T.__webglTexture=t.createTexture(),s.memory.textures++)}function mA(T,Q,V){let O=3553;Q.isDataTexture2DArray&&(O=35866),Q.isDataTexture3D&&(O=32879),oA(T,Q),e.activeTexture(33984+V),e.bindTexture(O,T.__webglTexture),t.pixelStorei(37440,Q.flipY),t.pixelStorei(37441,Q.premultiplyAlpha),t.pixelStorei(3317,Q.unpackAlignment),t.pixelStorei(37443,0);let sA=d(Q)&&g(Q.image)===!1,hA=B(Q.image,sA,!1,l),NA=g(hA)||o,xA=r.convert(Q.format),b=r.convert(Q.type),K=M(Q.internalFormat,xA,b);aA(O,Q,NA);let eA,pA=Q.mipmaps;if(Q.isDepthTexture)K=6402,o?Q.type===O2?K=36012:Q.type===g3?K=33190:Q.type===$e?K=35056:K=33189:Q.type===O2&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),Q.format===re&&K===6402&&Q.type!==B3&&Q.type!==g3&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),Q.type=B3,b=r.convert(Q.type)),Q.format===it&&K===6402&&(K=34041,Q.type!==$e&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),Q.type=$e,b=r.convert(Q.type))),e.texImage2D(3553,0,K,hA.width,hA.height,0,xA,b,null);else if(Q.isDataTexture)if(pA.length>0&&NA){for(let W=0,EA=pA.length;W<EA;W++)eA=pA[W],e.texImage2D(3553,W,K,eA.width,eA.height,0,xA,b,eA.data);Q.generateMipmaps=!1,T.__maxMipLevel=pA.length-1}else e.texImage2D(3553,0,K,hA.width,hA.height,0,xA,b,hA.data),T.__maxMipLevel=0;else if(Q.isCompressedTexture){for(let W=0,EA=pA.length;W<EA;W++)eA=pA[W],Q.format!==R1&&Q.format!==E0?xA!==null?e.compressedTexImage2D(3553,W,K,eA.width,eA.height,0,eA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):e.texImage2D(3553,W,K,eA.width,eA.height,0,xA,b,eA.data);T.__maxMipLevel=pA.length-1}else if(Q.isDataTexture2DArray)e.texImage3D(35866,0,K,hA.width,hA.height,hA.depth,0,xA,b,hA.data),T.__maxMipLevel=0;else if(Q.isDataTexture3D)e.texImage3D(32879,0,K,hA.width,hA.height,hA.depth,0,xA,b,hA.data),T.__maxMipLevel=0;else if(pA.length>0&&NA){for(let W=0,EA=pA.length;W<EA;W++)eA=pA[W],e.texImage2D(3553,W,K,xA,b,eA);Q.generateMipmaps=!1,T.__maxMipLevel=pA.length-1}else e.texImage2D(3553,0,K,xA,b,hA),T.__maxMipLevel=0;w(Q,NA)&&y(O,Q,hA.width,hA.height),T.__version=Q.version,Q.onUpdate&&Q.onUpdate(Q)}function QA(T,Q,V){if(Q.image.length!==6)return;oA(T,Q),e.activeTexture(33984+V),e.bindTexture(34067,T.__webglTexture),t.pixelStorei(37440,Q.flipY),t.pixelStorei(37441,Q.premultiplyAlpha),t.pixelStorei(3317,Q.unpackAlignment),t.pixelStorei(37443,0);let O=Q&&(Q.isCompressedTexture||Q.image[0].isCompressedTexture),sA=Q.image[0]&&Q.image[0].isDataTexture,hA=[];for(let W=0;W<6;W++)!O&&!sA?hA[W]=B(Q.image[W],!1,!0,c):hA[W]=sA?Q.image[W].image:Q.image[W];let NA=hA[0],xA=g(NA)||o,b=r.convert(Q.format),K=r.convert(Q.type),eA=M(Q.internalFormat,b,K);aA(34067,Q,xA);let pA;if(O){for(let W=0;W<6;W++){pA=hA[W].mipmaps;for(let EA=0;EA<pA.length;EA++){let ZA=pA[EA];Q.format!==R1&&Q.format!==E0?b!==null?e.compressedTexImage2D(34069+W,EA,eA,ZA.width,ZA.height,0,ZA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):e.texImage2D(34069+W,EA,eA,ZA.width,ZA.height,0,b,K,ZA.data)}}T.__maxMipLevel=pA.length-1}else{pA=Q.mipmaps;for(let W=0;W<6;W++)if(sA){e.texImage2D(34069+W,0,eA,hA[W].width,hA[W].height,0,b,K,hA[W].data);for(let EA=0;EA<pA.length;EA++){let d1=pA[EA].image[W].image;e.texImage2D(34069+W,EA+1,eA,d1.width,d1.height,0,b,K,d1.data)}}else{e.texImage2D(34069+W,0,eA,b,K,hA[W]);for(let EA=0;EA<pA.length;EA++){let ZA=pA[EA];e.texImage2D(34069+W,EA+1,eA,b,K,ZA.image[W])}}T.__maxMipLevel=pA.length}w(Q,xA)&&y(34067,Q,NA.width,NA.height),T.__version=Q.version,Q.onUpdate&&Q.onUpdate(Q)}function z(T,Q,V,O){let sA=Q.texture,hA=r.convert(sA.format),NA=r.convert(sA.type),xA=M(sA.internalFormat,hA,NA);O===32879||O===35866?e.texImage3D(O,0,xA,Q.width,Q.height,Q.depth,0,hA,NA,null):e.texImage2D(O,0,xA,Q.width,Q.height,0,hA,NA,null),e.bindFramebuffer(36160,T),t.framebufferTexture2D(36160,V,O,n.get(sA).__webglTexture,0),e.bindFramebuffer(36160,null)}function $A(T,Q,V){if(t.bindRenderbuffer(36161,T),Q.depthBuffer&&!Q.stencilBuffer){let O=33189;if(V){let sA=Q.depthTexture;sA&&sA.isDepthTexture&&(sA.type===O2?O=36012:sA.type===g3&&(O=33190));let hA=FA(Q);t.renderbufferStorageMultisample(36161,hA,O,Q.width,Q.height)}else t.renderbufferStorage(36161,O,Q.width,Q.height);t.framebufferRenderbuffer(36160,36096,36161,T)}else if(Q.depthBuffer&&Q.stencilBuffer){if(V){let O=FA(Q);t.renderbufferStorageMultisample(36161,O,35056,Q.width,Q.height)}else t.renderbufferStorage(36161,34041,Q.width,Q.height);t.framebufferRenderbuffer(36160,33306,36161,T)}else{let O=Q.texture,sA=r.convert(O.format),hA=r.convert(O.type),NA=M(O.internalFormat,sA,hA);if(V){let xA=FA(Q);t.renderbufferStorageMultisample(36161,xA,NA,Q.width,Q.height)}else t.renderbufferStorage(36161,NA,Q.width,Q.height)}t.bindRenderbuffer(36161,null)}function DA(T,Q){if(Q&&Q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(36160,T),!(Q.depthTexture&&Q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(Q.depthTexture).__webglTexture||Q.depthTexture.image.width!==Q.width||Q.depthTexture.image.height!==Q.height)&&(Q.depthTexture.image.width=Q.width,Q.depthTexture.image.height=Q.height,Q.depthTexture.needsUpdate=!0),S(Q.depthTexture,0);let O=n.get(Q.depthTexture).__webglTexture;if(Q.depthTexture.format===re)t.framebufferTexture2D(36160,36096,3553,O,0);else if(Q.depthTexture.format===it)t.framebufferTexture2D(36160,33306,3553,O,0);else throw new Error("Unknown depthTexture format")}function MA(T){let Q=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture){if(V)throw new Error("target.depthTexture not supported in Cube render targets");DA(Q.__webglFramebuffer,T)}else if(V){Q.__webglDepthbuffer=[];for(let O=0;O<6;O++)e.bindFramebuffer(36160,Q.__webglFramebuffer[O]),Q.__webglDepthbuffer[O]=t.createRenderbuffer(),$A(Q.__webglDepthbuffer[O],T,!1)}else e.bindFramebuffer(36160,Q.__webglFramebuffer),Q.__webglDepthbuffer=t.createRenderbuffer(),$A(Q.__webglDepthbuffer,T,!1);e.bindFramebuffer(36160,null)}function BA(T){let Q=T.texture,V=n.get(T),O=n.get(Q);T.addEventListener("dispose",F),O.__webglTexture=t.createTexture(),O.__version=Q.version,s.memory.textures++;let sA=T.isWebGLCubeRenderTarget===!0,hA=T.isWebGLMultisampleRenderTarget===!0,NA=Q.isDataTexture3D||Q.isDataTexture2DArray,xA=g(T)||o;if(o&&Q.format===E0&&(Q.type===O2||Q.type===E3)&&(Q.format=R1,console.warn("THREE.WebGLRenderer: Rendering to textures with RGB format is not supported. Using RGBA format instead.")),sA){V.__webglFramebuffer=[];for(let b=0;b<6;b++)V.__webglFramebuffer[b]=t.createFramebuffer()}else if(V.__webglFramebuffer=t.createFramebuffer(),hA)if(o){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=t.createRenderbuffer(),t.bindRenderbuffer(36161,V.__webglColorRenderbuffer);let b=r.convert(Q.format),K=r.convert(Q.type),eA=M(Q.internalFormat,b,K),pA=FA(T);t.renderbufferStorageMultisample(36161,pA,eA,T.width,T.height),e.bindFramebuffer(36160,V.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(36160,36064,36161,V.__webglColorRenderbuffer),t.bindRenderbuffer(36161,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),$A(V.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(36160,null)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.");if(sA){e.bindTexture(34067,O.__webglTexture),aA(34067,Q,xA);for(let b=0;b<6;b++)z(V.__webglFramebuffer[b],T,36064,34069+b);w(Q,xA)&&y(34067,Q,T.width,T.height),e.bindTexture(34067,null)}else{let b=3553;NA&&(o?b=Q.isDataTexture3D?32879:35866:console.warn("THREE.DataTexture3D and THREE.DataTexture2DArray only supported with WebGL2.")),e.bindTexture(b,O.__webglTexture),aA(b,Q,xA),z(V.__webglFramebuffer,T,36064,b),w(Q,xA)&&y(3553,Q,T.width,T.height),e.bindTexture(3553,null)}T.depthBuffer&&MA(T)}function HA(T){let Q=T.texture,V=g(T)||o;if(w(Q,V)){let O=T.isWebGLCubeRenderTarget?34067:3553,sA=n.get(Q).__webglTexture;e.bindTexture(O,sA),y(O,Q,T.width,T.height),e.bindTexture(O,null)}}function bA(T){if(T.isWebGLMultisampleRenderTarget)if(o){let Q=T.width,V=T.height,O=16384;T.depthBuffer&&(O|=256),T.stencilBuffer&&(O|=1024);let sA=n.get(T);e.bindFramebuffer(36008,sA.__webglMultisampledFramebuffer),e.bindFramebuffer(36009,sA.__webglFramebuffer),t.blitFramebuffer(0,0,Q,V,0,0,Q,V,O,9728),e.bindFramebuffer(36008,null),e.bindFramebuffer(36009,sA.__webglMultisampledFramebuffer)}else console.warn("THREE.WebGLRenderer: WebGLMultisampleRenderTarget can only be used with WebGL2.")}function FA(T){return o&&T.isWebGLMultisampleRenderTarget?Math.min(h,T.samples):0}function X(T){let Q=s.render.frame;f.get(T)!==Q&&(f.set(T,Q),T.update())}let $=!1,nA=!1;function fA(T,Q){T&&T.isWebGLRenderTarget&&($===!1&&(console.warn("THREE.WebGLTextures.safeSetTexture2D: don't use render targets as textures. Use their .texture property instead."),$=!0),T=T.texture),S(T,Q)}function rA(T,Q){T&&T.isWebGLCubeRenderTarget&&(nA===!1&&(console.warn("THREE.WebGLTextures.safeSetTextureCube: don't use cube render targets as textures. Use their .texture property instead."),nA=!0),T=T.texture),J(T,Q)}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=S,this.setTexture2DArray=D,this.setTexture3D=I,this.setTextureCube=J,this.setupRenderTarget=BA,this.updateRenderTargetMipmap=HA,this.updateMultisampleRenderTarget=bA,this.safeSetTexture2D=fA,this.safeSetTextureCube=rA}function _c(t,A,e){let n=e.isWebGL2;function i(r){let s;if(r===x5)return 5121;if(r===l7)return 32819;if(r===h7)return 32820;if(r===f7)return 33635;if(r===o7)return 5120;if(r===a7)return 5122;if(r===B3)return 5123;if(r===c7)return 5124;if(r===g3)return 5125;if(r===O2)return 5126;if(r===E3)return n?5131:(s=A.get("OES_texture_half_float"),s!==null?s.HALF_FLOAT_OES:null);if(r===u7)return 6406;if(r===E0)return 6407;if(r===R1)return 6408;if(r===d7)return 6409;if(r===p7)return 6410;if(r===re)return 6402;if(r===it)return 34041;if(r===g7)return 6403;if(r===m7)return 36244;if(r===B7)return 33319;if(r===E7)return 33320;if(r===w7)return 36248;if(r===x7)return 36249;if(r===U9||r===D9||r===R9||r===G9)if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(r===U9)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===D9)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===R9)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===G9)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===L9||r===H9||r===N9||r===k9)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(r===L9)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===H9)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===N9)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===k9)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===v7)return s=A.get("WEBGL_compressed_texture_etc1"),s!==null?s.COMPRESSED_RGB_ETC1_WEBGL:null;if((r===Y9||r===z9)&&(s=A.get("WEBGL_compressed_texture_etc"),s!==null)){if(r===Y9)return s.COMPRESSED_RGB8_ETC2;if(r===z9)return s.COMPRESSED_RGBA8_ETC2_EAC}if(r===y7||r===Q7||r===M7||r===C7||r===T7||r===P7||r===_7||r===b7||r===S7||r===I7||r===F7||r===U7||r===D7||r===R7||r===L7||r===H7||r===N7||r===k7||r===Y7||r===z7||r===V7||r===O7||r===W7||r===J7||r===Z7||r===X7||r===j7||r===K7)return s=A.get("WEBGL_compressed_texture_astc"),s!==null?r:null;if(r===G7)return s=A.get("EXT_texture_compression_bptc"),s!==null?r:null;if(r===$e)return n?34042:(s=A.get("WEBGL_depth_texture"),s!==null?s.UNSIGNED_INT_24_8_WEBGL:null)}return{convert:i}}var S3=class extends Q1{constructor(A=[]){super(),this.cameras=A}};S3.prototype.isArrayCamera=!0;var e1=class extends jA{constructor(){super(),this.type="Group"}};e1.prototype.isGroup=!0;var bc={type:"move"},At=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new e1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new e1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new e1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,e,n){let i=null,r=null,s=null,o=this._targetRay,a=this._grip,c=this._hand;if(A&&e.session.visibilityState!=="visible-blurred")if(o!==null&&(i=e.getPose(A.targetRaySpace,n),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bc))),c&&A.hand){s=!0;for(let m of A.hand.values()){let B=e.getJointPose(m,n);if(c.joints[m.jointName]===void 0){let d=new e1;d.matrixAutoUpdate=!1,d.visible=!1,c.joints[m.jointName]=d,c.add(d)}let g=c.joints[m.jointName];B!==null&&(g.matrix.fromArray(B.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.jointRadius=B.radius),g.visible=B!==null}let l=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=l.position.distanceTo(h.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else a!==null&&A.gripSpace&&(r=e.getPose(A.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));return o!==null&&(o.visible=i!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),this}},d4=class extends _2{constructor(A,e){super();let n=this,i=A.state,r=null,s=1,o=null,a="local-floor",c=null,l=[],h=new Map,f=new Q1;f.layers.enable(1),f.viewport=new WA;let u=new Q1;u.layers.enable(2),u.viewport=new WA;let p=[f,u],m=new S3;m.layers.enable(1),m.layers.enable(2);let B=null,g=null;this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let P=l[R];return P===void 0&&(P=new At,l[R]=P),P.getTargetRaySpace()},this.getControllerGrip=function(R){let P=l[R];return P===void 0&&(P=new At,l[R]=P),P.getGripSpace()},this.getHand=function(R){let P=l[R];return P===void 0&&(P=new At,l[R]=P),P.getHandSpace()};function d(R){let P=h.get(R.inputSource);P&&P.dispatchEvent({type:R.type,data:R.inputSource})}function w(){h.forEach(function(R,P){R.disconnect(P)}),h.clear(),B=null,g=null,i.bindXRFramebuffer(null),A.setRenderTarget(A.getRenderTarget()),k.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){s=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){a=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o},this.getSession=function(){return r},this.setSession=async function(R){if(r=R,r!==null){r.addEventListener("select",d),r.addEventListener("selectstart",d),r.addEventListener("selectend",d),r.addEventListener("squeeze",d),r.addEventListener("squeezestart",d),r.addEventListener("squeezeend",d),r.addEventListener("end",w),r.addEventListener("inputsourceschange",y);let P=e.getContextAttributes();P.xrCompatible!==!0&&await e.makeXRCompatible();let S={antialias:P.antialias,alpha:P.alpha,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:s},D=new XRWebGLLayer(r,e,S);r.updateRenderState({baseLayer:D}),o=await r.requestReferenceSpace(a),k.setContext(r),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function y(R){let P=r.inputSources;for(let S=0;S<l.length;S++)h.set(P[S],l[S]);for(let S=0;S<R.removed.length;S++){let D=R.removed[S],I=h.get(D);I&&(I.dispatchEvent({type:"disconnected",data:D}),h.delete(D))}for(let S=0;S<R.added.length;S++){let D=R.added[S],I=h.get(D);I&&I.dispatchEvent({type:"connected",data:D})}}let M=new x,E=new x;function _(R,P,S){M.setFromMatrixPosition(P.matrixWorld),E.setFromMatrixPosition(S.matrixWorld);let D=M.distanceTo(E),I=P.projectionMatrix.elements,J=S.projectionMatrix.elements,AA=I[14]/(I[10]-1),j=I[14]/(I[10]+1),aA=(I[9]+1)/I[5],oA=(I[9]-1)/I[5],mA=(I[8]-1)/I[0],QA=(J[8]+1)/J[0],z=AA*mA,$A=AA*QA,DA=D/(-mA+QA),MA=DA*-mA;P.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(MA),R.translateZ(DA),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert();let BA=AA+DA,HA=j+DA,bA=z-MA,FA=$A+(D-MA),X=aA*j/HA*BA,$=oA*j/HA*BA;R.projectionMatrix.makePerspective(bA,FA,X,$,BA,HA)}function F(R,P){P===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(P.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.getCamera=function(R){m.near=u.near=f.near=R.near,m.far=u.far=f.far=R.far,(B!==m.near||g!==m.far)&&(r.updateRenderState({depthNear:m.near,depthFar:m.far}),B=m.near,g=m.far);let P=R.parent,S=m.cameras;F(m,P);for(let I=0;I<S.length;I++)F(S[I],P);R.matrixWorld.copy(m.matrixWorld),R.matrix.copy(m.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale);let D=R.children;for(let I=0,J=D.length;I<J;I++)D[I].updateMatrixWorld(!0);return S.length===2?_(m,f,u):m.projectionMatrix.copy(f.projectionMatrix),m};let U=null;function L(R,P){if(c=P.getViewerPose(o),c!==null){let D=c.views,I=r.renderState.baseLayer;i.bindXRFramebuffer(I.framebuffer);let J=!1;D.length!==m.cameras.length&&(m.cameras.length=0,J=!0);for(let AA=0;AA<D.length;AA++){let j=D[AA],aA=I.getViewport(j),oA=p[AA];oA.matrix.fromArray(j.transform.matrix),oA.projectionMatrix.fromArray(j.projectionMatrix),oA.viewport.set(aA.x,aA.y,aA.width,aA.height),AA===0&&m.matrix.copy(oA.matrix),J===!0&&m.cameras.push(oA)}}let S=r.inputSources;for(let D=0;D<l.length;D++){let I=l[D],J=S[D];I.update(J,P,o)}U&&U(R,P)}let k=new ni;k.setAnimationLoop(L),this.setAnimationLoop=function(R){U=R},this.dispose=function(){}}};function Sc(t){function A(g,d){g.fogColor.value.copy(d.color),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function e(g,d,w,y){d.isMeshBasicMaterial?n(g,d):d.isMeshLambertMaterial?(n(g,d),a(g,d)):d.isMeshToonMaterial?(n(g,d),l(g,d)):d.isMeshPhongMaterial?(n(g,d),c(g,d)):d.isMeshStandardMaterial?(n(g,d),d.isMeshPhysicalMaterial?f(g,d):h(g,d)):d.isMeshMatcapMaterial?(n(g,d),u(g,d)):d.isMeshDepthMaterial?(n(g,d),p(g,d)):d.isMeshDistanceMaterial?(n(g,d),m(g,d)):d.isMeshNormalMaterial?(n(g,d),B(g,d)):d.isLineBasicMaterial?(i(g,d),d.isLineDashedMaterial&&r(g,d)):d.isPointsMaterial?s(g,d,w,y):d.isSpriteMaterial?o(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function n(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map),d.alphaMap&&(g.alphaMap.value=d.alphaMap),d.specularMap&&(g.specularMap.value=d.specularMap);let w=t.get(d).envMap;if(w){g.envMap.value=w,g.flipEnvMap.value=w.isCubeTexture&&w._needsFlipEnvMap?-1:1,g.reflectivity.value=d.reflectivity,g.refractionRatio.value=d.refractionRatio;let E=t.get(w).__maxMipLevel;E!==void 0&&(g.maxMipLevel.value=E)}d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity);let y;d.map?y=d.map:d.specularMap?y=d.specularMap:d.displacementMap?y=d.displacementMap:d.normalMap?y=d.normalMap:d.bumpMap?y=d.bumpMap:d.roughnessMap?y=d.roughnessMap:d.metalnessMap?y=d.metalnessMap:d.alphaMap?y=d.alphaMap:d.emissiveMap?y=d.emissiveMap:d.clearcoatMap?y=d.clearcoatMap:d.clearcoatNormalMap?y=d.clearcoatNormalMap:d.clearcoatRoughnessMap&&(y=d.clearcoatRoughnessMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),g.uvTransform.value.copy(y.matrix));let M;d.aoMap?M=d.aoMap:d.lightMap&&(M=d.lightMap),M!==void 0&&(M.isWebGLRenderTarget&&(M=M.texture),M.matrixAutoUpdate===!0&&M.updateMatrix(),g.uv2Transform.value.copy(M.matrix))}function i(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity}function r(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function s(g,d,w,y){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*w,g.scale.value=y*.5,d.map&&(g.map.value=d.map),d.alphaMap&&(g.alphaMap.value=d.alphaMap);let M;d.map?M=d.map:d.alphaMap&&(M=d.alphaMap),M!==void 0&&(M.matrixAutoUpdate===!0&&M.updateMatrix(),g.uvTransform.value.copy(M.matrix))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map),d.alphaMap&&(g.alphaMap.value=d.alphaMap);let w;d.map?w=d.map:d.alphaMap&&(w=d.alphaMap),w!==void 0&&(w.matrixAutoUpdate===!0&&w.updateMatrix(),g.uvTransform.value.copy(w.matrix))}function a(g,d){d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap)}function c(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap),d.bumpMap&&(g.bumpMap.value=d.bumpMap,g.bumpScale.value=d.bumpScale,d.side===y1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,g.normalScale.value.copy(d.normalScale),d.side===y1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias)}function l(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap),d.bumpMap&&(g.bumpMap.value=d.bumpMap,g.bumpScale.value=d.bumpScale,d.side===y1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,g.normalScale.value.copy(d.normalScale),d.side===y1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias)}function h(g,d){g.roughness.value=d.roughness,g.metalness.value=d.metalness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap),d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap),d.bumpMap&&(g.bumpMap.value=d.bumpMap,g.bumpScale.value=d.bumpScale,d.side===y1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,g.normalScale.value.copy(d.normalScale),d.side===y1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),t.get(d).envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d){h(g,d),g.reflectivity.value=d.reflectivity,g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.sheen&&g.sheen.value.copy(d.sheen),d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap),d.clearcoatNormalMap&&(g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),g.clearcoatNormalMap.value=d.clearcoatNormalMap,d.side===y1&&g.clearcoatNormalScale.value.negate()),g.transmission.value=d.transmission,d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap)}function u(g,d){d.matcap&&(g.matcap.value=d.matcap),d.bumpMap&&(g.bumpMap.value=d.bumpMap,g.bumpScale.value=d.bumpScale,d.side===y1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,g.normalScale.value.copy(d.normalScale),d.side===y1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias)}function p(g,d){d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias)}function m(g,d){d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),g.referencePosition.value.copy(d.referencePosition),g.nearDistance.value=d.nearDistance,g.farDistance.value=d.farDistance}function B(g,d){d.bumpMap&&(g.bumpMap.value=d.bumpMap,g.bumpScale.value=d.bumpScale,d.side===y1&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,g.normalScale.value.copy(d.normalScale),d.side===y1&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias)}return{refreshFogUniforms:A,refreshMaterialUniforms:e}}function Ic(){let t=document.createElementNS("http://www.w3.org/1999/xhtml","canvas");return t.style.display="block",t}function JA(t){t=t||{};let A=t.canvas!==void 0?t.canvas:Ic(),e=t.context!==void 0?t.context:null,n=t.alpha!==void 0?t.alpha:!1,i=t.depth!==void 0?t.depth:!0,r=t.stencil!==void 0?t.stencil:!0,s=t.antialias!==void 0?t.antialias:!1,o=t.premultipliedAlpha!==void 0?t.premultipliedAlpha:!0,a=t.preserveDrawingBuffer!==void 0?t.preserveDrawingBuffer:!1,c=t.powerPreference!==void 0?t.powerPreference:"default",l=t.failIfMajorPerformanceCaveat!==void 0?t.failIfMajorPerformanceCaveat:!1,h=null,f=null,u=[],p=[];this.domElement=A,this.debug={checkShaderErrors:!1},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.gammaFactor=2,this.outputEncoding=Qe,this.physicallyCorrectLights=!1,this.toneMapping=qe,this.toneMappingExposure=1;let m=this,B=!1,g=0,d=0,w=null,y=-1,M=null,E=new WA,_=new WA,F=null,U=A.width,L=A.height,k=1,R=null,P=null,S=new WA(0,0,U,L),D=new WA(0,0,U,L),I=!1,J=new le,AA=!1,j=!1,aA=new uA,oA=new x,mA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function QA(){return w===null?k:1}let z=e;function $A(v,N){for(let G=0;G<v.length;G++){let Y=v[G],iA=A.getContext(Y,N);if(iA!==null)return iA}return null}try{let v={alpha:n,depth:i,stencil:r,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:a,powerPreference:c,failIfMajorPerformanceCaveat:l};if(A.addEventListener("webglcontextlost",EA,!1),A.addEventListener("webglcontextrestored",ZA,!1),z===null){let N=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&N.shift(),z=$A(N,v),z===null)throw $A(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let DA,MA,BA,HA,bA,FA,X,$,nA,fA,rA,T,Q,V,O,sA,hA,NA,xA,b,K,eA;function pA(){DA=new ea(z),MA=new qo(z,DA,t),DA.init(MA),K=new _c(z,DA,MA),BA=new Tc(z,DA,MA),HA=new ia(z),bA=new pc,FA=new Pc(z,DA,BA,bA,MA,K,HA),X=new Aa(m),$=new Cr(z,MA),eA=new jo(z,DA,$,MA),nA=new ta(z,$,HA,eA),fA=new aa(z,nA,$,HA),NA=new oa(z),O=new $o(bA),rA=new dc(m,X,DA,MA,eA,O),T=new Sc(bA),Q=new Bc(bA),V=new Qc(DA,MA),hA=new Xo(m,X,BA,fA,o),sA=new hi(m,fA,MA),xA=new Ko(z,DA,HA,MA),b=new na(z,DA,HA,MA),HA.programs=rA.programs,m.capabilities=MA,m.extensions=DA,m.properties=bA,m.renderLists=Q,m.shadowMap=sA,m.state=BA,m.info=HA}pA();let W=new d4(m,z);this.xr=W,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let v=DA.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=DA.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v!==void 0&&(k=v,this.setSize(U,L,!1))},this.getSize=function(v){return v===void 0&&(console.warn("WebGLRenderer: .getsize() now requires a Vector2 as an argument"),v=new Z),v.set(U,L)},this.setSize=function(v,N,G){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=v,L=N,A.width=Math.floor(v*k),A.height=Math.floor(N*k),G!==!1&&(A.style.width=v+"px",A.style.height=N+"px"),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v===void 0&&(console.warn("WebGLRenderer: .getdrawingBufferSize() now requires a Vector2 as an argument"),v=new Z),v.set(U*k,L*k).floor()},this.setDrawingBufferSize=function(v,N,G){U=v,L=N,k=G,A.width=Math.floor(v*G),A.height=Math.floor(N*G),this.setViewport(0,0,v,N)},this.getCurrentViewport=function(v){return v===void 0&&(console.warn("WebGLRenderer: .getCurrentViewport() now requires a Vector4 as an argument"),v=new WA),v.copy(E)},this.getViewport=function(v){return v.copy(S)},this.setViewport=function(v,N,G,Y){v.isVector4?S.set(v.x,v.y,v.z,v.w):S.set(v,N,G,Y),BA.viewport(E.copy(S).multiplyScalar(k).floor())},this.getScissor=function(v){return v.copy(D)},this.setScissor=function(v,N,G,Y){v.isVector4?D.set(v.x,v.y,v.z,v.w):D.set(v,N,G,Y),BA.scissor(_.copy(D).multiplyScalar(k).floor())},this.getScissorTest=function(){return I},this.setScissorTest=function(v){BA.setScissorTest(I=v)},this.setOpaqueSort=function(v){R=v},this.setTransparentSort=function(v){P=v},this.getClearColor=function(v){return v===void 0&&(console.warn("WebGLRenderer: .getClearColor() now requires a Color as an argument"),v=new cA),v.copy(hA.getClearColor())},this.setClearColor=function(){hA.setClearColor.apply(hA,arguments)},this.getClearAlpha=function(){return hA.getClearAlpha()},this.setClearAlpha=function(){hA.setClearAlpha.apply(hA,arguments)},this.clear=function(v,N,G){let Y=0;(v===void 0||v)&&(Y|=16384),(N===void 0||N)&&(Y|=256),(G===void 0||G)&&(Y|=1024),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){A.removeEventListener("webglcontextlost",EA,!1),A.removeEventListener("webglcontextrestored",ZA,!1),Q.dispose(),V.dispose(),bA.dispose(),X.dispose(),fA.dispose(),eA.dispose(),W.dispose(),W.removeEventListener("sessionstart",m9),W.removeEventListener("sessionend",B9),u0.stop()};function EA(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ZA(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let v=HA.autoReset,N=sA.enabled,G=sA.autoUpdate,Y=sA.needsUpdate,iA=sA.type;pA(),HA.autoReset=v,sA.enabled=N,sA.autoUpdate=G,sA.needsUpdate=Y,sA.type=iA}function d1(v){let N=v.target;N.removeEventListener("dispose",d1),f0(N)}function f0(v){c1(v),bA.remove(v)}function c1(v){let N=bA.get(v).programs;N!==void 0&&N.forEach(function(G){rA.releaseProgram(G)})}function w2(v,N){v.render(function(G){m.renderBufferImmediate(G,N)})}this.renderBufferImmediate=function(v,N){eA.initAttributes();let G=bA.get(v);v.hasPositions&&!G.position&&(G.position=z.createBuffer()),v.hasNormals&&!G.normal&&(G.normal=z.createBuffer()),v.hasUvs&&!G.uv&&(G.uv=z.createBuffer()),v.hasColors&&!G.color&&(G.color=z.createBuffer());let Y=N.getAttributes();v.hasPositions&&(z.bindBuffer(34962,G.position),z.bufferData(34962,v.positionArray,35048),eA.enableAttribute(Y.position),z.vertexAttribPointer(Y.position,3,5126,!1,0,0)),v.hasNormals&&(z.bindBuffer(34962,G.normal),z.bufferData(34962,v.normalArray,35048),eA.enableAttribute(Y.normal),z.vertexAttribPointer(Y.normal,3,5126,!1,0,0)),v.hasUvs&&(z.bindBuffer(34962,G.uv),z.bufferData(34962,v.uvArray,35048),eA.enableAttribute(Y.uv),z.vertexAttribPointer(Y.uv,2,5126,!1,0,0)),v.hasColors&&(z.bindBuffer(34962,G.color),z.bufferData(34962,v.colorArray,35048),eA.enableAttribute(Y.color),z.vertexAttribPointer(Y.color,3,5126,!1,0,0)),eA.disableUnusedAttributes(),z.drawArrays(4,0,v.count),v.count=0},this.renderBufferDirect=function(v,N,G,Y,iA,RA){N===null&&(N=mA);let vA=iA.isMesh&&iA.matrixWorld.determinant()<0,TA=y9(v,N,Y,iA);BA.setMaterial(Y,vA);let A1=G.index,CA=G.attributes.position;if(A1===null){if(CA===void 0||CA.count===0)return}else if(A1.count===0)return;let kA=1;Y.wireframe===!0&&(A1=nA.getWireframeAttribute(G),kA=2),(Y.morphTargets||Y.morphNormals)&&NA.update(iA,G,Y,TA),eA.setup(iA,Y,TA,G,A1);let yA,XA=xA;A1!==null&&(yA=$.get(A1),XA=b,XA.setIndex(yA));let h2=A1!==null?A1.count:CA.count,D1=G.drawRange.start*kA,d0=G.drawRange.count*kA,g1=RA!==null?RA.start*kA:0,p0=RA!==null?RA.count*kA:1/0,p1=Math.max(D1,g1),M8=Math.min(h2,D1+d0,g1+p0)-1,N1=Math.max(0,M8-p1+1);if(N1!==0){if(iA.isMesh)Y.wireframe===!0?(BA.setLineWidth(Y.wireframeLinewidth*QA()),XA.setMode(1)):XA.setMode(4);else if(iA.isLine){let x2=Y.linewidth;x2===void 0&&(x2=1),BA.setLineWidth(x2*QA()),iA.isLineSegments?XA.setMode(1):iA.isLineLoop?XA.setMode(2):XA.setMode(3)}else iA.isPoints?XA.setMode(0):iA.isSprite&&XA.setMode(4);if(iA.isInstancedMesh)XA.renderInstances(p1,N1,iA.count);else if(G.isInstancedBufferGeometry){let x2=Math.min(G.instanceCount,G._maxInstanceCount);XA.renderInstances(p1,N1,x2)}else XA.render(p1,N1)}},this.compile=function(v,N){f=V.get(v),f.init(),v.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights(),v.traverse(function(G){let Y=G.material;if(Y)if(Array.isArray(Y))for(let iA=0;iA<Y.length;iA++){let RA=Y[iA];Q8(RA,v,G)}else Q8(Y,v,G)})};let A2=null;function T6(v){A2&&A2(v)}function m9(){u0.stop()}function B9(){u0.start()}let u0=new ni;u0.setAnimationLoop(T6),typeof window<"u"&&u0.setContext(window),this.setAnimationLoop=function(v){A2=v,W.setAnimationLoop(v),v===null?u0.stop():u0.start()},W.addEventListener("sessionstart",m9),W.addEventListener("sessionend",B9),this.render=function(v,N){let G,Y;if(arguments[2]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the renderTarget argument has been removed. Use .setRenderTarget() instead."),G=arguments[2]),arguments[3]!==void 0&&(console.warn("THREE.WebGLRenderer.render(): the forceClear argument has been removed. Use .clear() instead."),Y=arguments[3]),N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;v.autoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(N=W.getCamera(N)),v.isScene===!0&&v.onBeforeRender(m,v,N,G||w),f=V.get(v,p.length),f.init(),p.push(f),aA.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(aA),j=this.localClippingEnabled,AA=O.init(this.clippingPlanes,j,N),h=Q.get(v,u.length),h.init(),u.push(h),E9(v,N,0,m.sortObjects),h.finish(),m.sortObjects===!0&&h.sort(R,P),AA===!0&&O.beginShadows();let iA=f.state.shadowsArray;sA.render(iA,v,N),f.setupLights(),f.setupLightsView(N),AA===!0&&O.endShadows(),this.info.autoReset===!0&&this.info.reset(),G!==void 0&&this.setRenderTarget(G),hA.render(h,v,N,Y);let RA=h.opaque,vA=h.transparent;RA.length>0&&w9(RA,v,N),vA.length>0&&w9(vA,v,N),w!==null&&(FA.updateRenderTargetMipmap(w),FA.updateMultisampleRenderTarget(w)),v.isScene===!0&&v.onAfterRender(m,v,N),BA.buffers.depth.setTest(!0),BA.buffers.depth.setMask(!0),BA.buffers.color.setMask(!0),BA.setPolygonOffset(!1),eA.resetDefaultState(),y=-1,M=null,p.pop(),p.length>0?f=p[p.length-1]:f=null,u.pop(),u.length>0?h=u[u.length-1]:h=null};function E9(v,N,G,Y){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||J.intersectsSprite(v)){Y&&oA.setFromMatrixPosition(v.matrixWorld).applyMatrix4(aA);let vA=fA.update(v),TA=v.material;TA.visible&&h.push(v,vA,TA,G,oA.z,null)}}else if(v.isImmediateRenderObject)Y&&oA.setFromMatrixPosition(v.matrixWorld).applyMatrix4(aA),h.push(v,null,v.material,G,oA.z,null);else if((v.isMesh||v.isLine||v.isPoints)&&(v.isSkinnedMesh&&v.skeleton.frame!==HA.render.frame&&(v.skeleton.update(),v.skeleton.frame=HA.render.frame),!v.frustumCulled||J.intersectsObject(v))){Y&&oA.setFromMatrixPosition(v.matrixWorld).applyMatrix4(aA);let vA=fA.update(v),TA=v.material;if(Array.isArray(TA)){let A1=vA.groups;for(let CA=0,kA=A1.length;CA<kA;CA++){let yA=A1[CA],XA=TA[yA.materialIndex];XA&&XA.visible&&h.push(v,vA,XA,G,oA.z,yA)}}else TA.visible&&h.push(v,vA,TA,G,oA.z,null)}}let RA=v.children;for(let vA=0,TA=RA.length;vA<TA;vA++)E9(RA[vA],N,G,Y)}function w9(v,N,G){let Y=N.isScene===!0?N.overrideMaterial:null;for(let iA=0,RA=v.length;iA<RA;iA++){let vA=v[iA],TA=vA.object,A1=vA.geometry,CA=Y===null?vA.material:Y,kA=vA.group;if(G.isArrayCamera){let yA=G.cameras;for(let XA=0,h2=yA.length;XA<h2;XA++){let D1=yA[XA];TA.layers.test(D1.layers)&&(BA.viewport(E.copy(D1.viewport)),f.setupLightsView(D1),x9(TA,N,D1,A1,CA,kA))}}else x9(TA,N,G,A1,CA,kA)}}function x9(v,N,G,Y,iA,RA){if(v.onBeforeRender(m,N,G,Y,iA,RA),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),v.isImmediateRenderObject){let vA=y9(G,N,iA,v);BA.setMaterial(iA),eA.reset(),w2(v,vA)}else m.renderBufferDirect(G,N,Y,iA,v,RA);v.onAfterRender(m,N,G,Y,iA,RA)}function Q8(v,N,G){N.isScene!==!0&&(N=mA);let Y=bA.get(v),iA=f.state.lights,RA=f.state.shadowsArray,vA=iA.state.version,TA=rA.getParameters(v,iA.state,RA,N,G),A1=rA.getProgramCacheKey(TA),CA=Y.programs;Y.environment=v.isMeshStandardMaterial?N.environment:null,Y.fog=N.fog,Y.envMap=X.get(v.envMap||Y.environment),CA===void 0&&(v.addEventListener("dispose",d1),CA=new Map,Y.programs=CA);let kA=CA.get(A1);if(kA!==void 0){if(Y.currentProgram===kA&&Y.lightsStateVersion===vA)return v9(v,TA),kA}else TA.uniforms=rA.getUniforms(v),v.onBuild(TA,m),v.onBeforeCompile(TA,m),kA=rA.acquireProgram(TA,A1),CA.set(A1,kA),Y.uniforms=TA.uniforms;let yA=Y.uniforms;(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(yA.clippingPlanes=O.uniform),v9(v,TA),Y.needsLights=_6(v),Y.lightsStateVersion=vA,Y.needsLights&&(yA.ambientLightColor.value=iA.state.ambient,yA.lightProbe.value=iA.state.probe,yA.directionalLights.value=iA.state.directional,yA.directionalLightShadows.value=iA.state.directionalShadow,yA.spotLights.value=iA.state.spot,yA.spotLightShadows.value=iA.state.spotShadow,yA.rectAreaLights.value=iA.state.rectArea,yA.ltc_1.value=iA.state.rectAreaLTC1,yA.ltc_2.value=iA.state.rectAreaLTC2,yA.pointLights.value=iA.state.point,yA.pointLightShadows.value=iA.state.pointShadow,yA.hemisphereLights.value=iA.state.hemi,yA.directionalShadowMap.value=iA.state.directionalShadowMap,yA.directionalShadowMatrix.value=iA.state.directionalShadowMatrix,yA.spotShadowMap.value=iA.state.spotShadowMap,yA.spotShadowMatrix.value=iA.state.spotShadowMatrix,yA.pointShadowMap.value=iA.state.pointShadowMap,yA.pointShadowMatrix.value=iA.state.pointShadowMatrix);let XA=kA.getUniforms(),h2=W2.seqWithValue(XA.seq,yA);return Y.currentProgram=kA,Y.uniformsList=h2,kA}function v9(v,N){let G=bA.get(v);G.outputEncoding=N.outputEncoding,G.instancing=N.instancing,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas}function y9(v,N,G,Y){N.isScene!==!0&&(N=mA),FA.resetTextureUnits();let iA=N.fog,RA=G.isMeshStandardMaterial?N.environment:null,vA=w===null?m.outputEncoding:w.texture.encoding,TA=X.get(G.envMap||RA),A1=G.vertexColors===!0&&Y.geometry&&Y.geometry.attributes.color&&Y.geometry.attributes.color.itemSize===4,CA=bA.get(G),kA=f.state.lights;if(AA===!0&&(j===!0||v!==M)){let p1=v===M&&G.id===y;O.setState(G,v,p1)}let yA=!1;G.version===CA.__version?(CA.needsLights&&CA.lightsStateVersion!==kA.state.version||CA.outputEncoding!==vA||Y.isInstancedMesh&&CA.instancing===!1||!Y.isInstancedMesh&&CA.instancing===!0||CA.envMap!==TA||G.fog&&CA.fog!==iA||CA.numClippingPlanes!==void 0&&(CA.numClippingPlanes!==O.numPlanes||CA.numIntersection!==O.numIntersection)||CA.vertexAlphas!==A1)&&(yA=!0):(yA=!0,CA.__version=G.version);let XA=CA.currentProgram;yA===!0&&(XA=Q8(G,N,Y));let h2=!1,D1=!1,d0=!1,g1=XA.getUniforms(),p0=CA.uniforms;if(BA.useProgram(XA.program)&&(h2=!0,D1=!0,d0=!0),G.id!==y&&(y=G.id,D1=!0),h2||M!==v){if(g1.setValue(z,"projectionMatrix",v.projectionMatrix),MA.logarithmicDepthBuffer&&g1.setValue(z,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),M!==v&&(M=v,D1=!0,d0=!0),G.isShaderMaterial||G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshStandardMaterial||G.envMap){let p1=g1.map.cameraPosition;p1!==void 0&&p1.setValue(z,oA.setFromMatrixPosition(v.matrixWorld))}(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&g1.setValue(z,"isOrthographic",v.isOrthographicCamera===!0),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial||G.isShadowMaterial||G.skinning)&&g1.setValue(z,"viewMatrix",v.matrixWorldInverse)}if(G.skinning){g1.setOptional(z,Y,"bindMatrix"),g1.setOptional(z,Y,"bindMatrixInverse");let p1=Y.skeleton;if(p1){let M8=p1.bones;if(MA.floatVertexTextures){if(p1.boneTexture===null){let N1=Math.sqrt(M8.length*4);N1=ar(N1),N1=Math.max(N1,4);let x2=new Float32Array(N1*N1*4);x2.set(p1.boneMatrices);let b6=new K2(x2,N1,N1,R1,O2);p1.boneMatrices=x2,p1.boneTexture=b6,p1.boneTextureSize=N1}g1.setValue(z,"boneTexture",p1.boneTexture,FA),g1.setValue(z,"boneTextureSize",p1.boneTextureSize)}else g1.setOptional(z,p1,"boneMatrices")}}return(D1||CA.receiveShadow!==Y.receiveShadow)&&(CA.receiveShadow=Y.receiveShadow,g1.setValue(z,"receiveShadow",Y.receiveShadow)),D1&&(g1.setValue(z,"toneMappingExposure",m.toneMappingExposure),CA.needsLights&&P6(p0,d0),iA&&G.fog&&T.refreshFogUniforms(p0,iA),T.refreshMaterialUniforms(p0,G,k,L),W2.upload(z,CA.uniformsList,p0,FA)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(W2.upload(z,CA.uniformsList,p0,FA),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&g1.setValue(z,"center",Y.center),g1.setValue(z,"modelViewMatrix",Y.modelViewMatrix),g1.setValue(z,"normalMatrix",Y.normalMatrix),g1.setValue(z,"modelMatrix",Y.matrixWorld),XA}function P6(v,N){v.ambientLightColor.needsUpdate=N,v.lightProbe.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function _6(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return g},this.getActiveMipmapLevel=function(){return d},this.getRenderTarget=function(){return w},this.setRenderTarget=function(v,N=0,G=0){w=v,g=N,d=G,v&&bA.get(v).__webglFramebuffer===void 0&&FA.setupRenderTarget(v);let Y=null,iA=!1,RA=!1;if(v){let vA=v.texture;(vA.isDataTexture3D||vA.isDataTexture2DArray)&&(RA=!0);let TA=bA.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Y=TA[N],iA=!0):v.isWebGLMultisampleRenderTarget?Y=bA.get(v).__webglMultisampledFramebuffer:Y=TA,E.copy(v.viewport),_.copy(v.scissor),F=v.scissorTest}else E.copy(S).multiplyScalar(k).floor(),_.copy(D).multiplyScalar(k).floor(),F=I;if(BA.bindFramebuffer(36160,Y),BA.viewport(E),BA.scissor(_),BA.setScissorTest(F),iA){let vA=bA.get(v.texture);z.framebufferTexture2D(36160,36064,34069+N,vA.__webglTexture,G)}else if(RA){let vA=bA.get(v.texture),TA=N||0;z.framebufferTextureLayer(36160,36064,vA.__webglTexture,G||0,TA)}},this.readRenderTargetPixels=function(v,N,G,Y,iA,RA,vA){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let TA=bA.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&vA!==void 0&&(TA=TA[vA]),TA){BA.bindFramebuffer(36160,TA);try{let A1=v.texture,CA=A1.format,kA=A1.type;if(CA!==R1&&K.convert(CA)!==z.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let yA=kA===E3&&(DA.has("EXT_color_buffer_half_float")||MA.isWebGL2&&DA.has("EXT_color_buffer_float"));if(kA!==x5&&K.convert(kA)!==z.getParameter(35738)&&!(kA===O2&&(MA.isWebGL2||DA.has("OES_texture_float")||DA.has("WEBGL_color_buffer_float")))&&!yA){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z.checkFramebufferStatus(36160)===36053?N>=0&&N<=v.width-Y&&G>=0&&G<=v.height-iA&&z.readPixels(N,G,Y,iA,K.convert(CA),K.convert(kA),RA):console.error("THREE.WebGLRenderer.readRenderTargetPixels: readPixels from renderTarget failed. Framebuffer not complete.")}finally{let A1=w!==null?bA.get(w).__webglFramebuffer:null;BA.bindFramebuffer(36160,A1)}}},this.copyFramebufferToTexture=function(v,N,G=0){let Y=Math.pow(2,-G),iA=Math.floor(N.image.width*Y),RA=Math.floor(N.image.height*Y),vA=K.convert(N.format);FA.setTexture2D(N,0),z.copyTexImage2D(3553,G,vA,v.x,v.y,iA,RA,0),BA.unbindTexture()},this.copyTextureToTexture=function(v,N,G,Y=0){let iA=N.image.width,RA=N.image.height,vA=K.convert(G.format),TA=K.convert(G.type);FA.setTexture2D(G,0),z.pixelStorei(37440,G.flipY),z.pixelStorei(37441,G.premultiplyAlpha),z.pixelStorei(3317,G.unpackAlignment),N.isDataTexture?z.texSubImage2D(3553,Y,v.x,v.y,iA,RA,vA,TA,N.image.data):N.isCompressedTexture?z.compressedTexSubImage2D(3553,Y,v.x,v.y,N.mipmaps[0].width,N.mipmaps[0].height,vA,N.mipmaps[0].data):z.texSubImage2D(3553,Y,v.x,v.y,vA,TA,N.image),Y===0&&G.generateMipmaps&&z.generateMipmap(3553),BA.unbindTexture()},this.copyTextureToTexture3D=function(v,N,G,Y,iA=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let{width:RA,height:vA,data:TA}=G.image,A1=K.convert(Y.format),CA=K.convert(Y.type),kA;if(Y.isDataTexture3D)FA.setTexture3D(Y,0),kA=32879;else if(Y.isDataTexture2DArray)FA.setTexture2DArray(Y,0),kA=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(37440,Y.flipY),z.pixelStorei(37441,Y.premultiplyAlpha),z.pixelStorei(3317,Y.unpackAlignment);let yA=z.getParameter(3314),XA=z.getParameter(32878),h2=z.getParameter(3316),D1=z.getParameter(3315),d0=z.getParameter(32877);z.pixelStorei(3314,RA),z.pixelStorei(32878,vA),z.pixelStorei(3316,v.min.x),z.pixelStorei(3315,v.min.y),z.pixelStorei(32877,v.min.z),z.texSubImage3D(kA,iA,N.x,N.y,N.z,v.max.x-v.min.x+1,v.max.y-v.min.y+1,v.max.z-v.min.z+1,A1,CA,TA),z.pixelStorei(3314,yA),z.pixelStorei(32878,XA),z.pixelStorei(3316,h2),z.pixelStorei(3315,D1),z.pixelStorei(32877,d0),iA===0&&Y.generateMipmaps&&z.generateMipmap(kA),BA.unbindTexture()},this.initTexture=function(v){FA.setTexture2D(v,0),BA.unbindTexture()},this.resetState=function(){g=0,d=0,w=null,BA.reset(),eA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var p4=class extends JA{};p4.prototype.isWebGL1Renderer=!0;var g4=class t{constructor(A,e=25e-5){this.name="",this.color=new cA(A),this.density=e}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",color:this.color.getHex(),density:this.density}}};g4.prototype.isFogExp2=!0;var at=class t{constructor(A,e=1,n=1e3){this.name="",this.color=new cA(A),this.near=e,this.far=n}clone(){return new t(this.color,this.near,this.far)}toJSON(){return{type:"Fog",color:this.color.getHex(),near:this.near,far:this.far}}};at.prototype.isFog=!0;var w0=class extends jA{constructor(){super(),this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.overrideMaterial=null,this.autoUpdate=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.autoUpdate=A.autoUpdate,this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.background!==null&&(e.object.background=this.background.toJSON(A)),this.environment!==null&&(e.object.environment=this.environment.toJSON(A)),this.fog!==null&&(e.object.fog=this.fog.toJSON()),e}};w0.prototype.isScene=!0;var x0=class t{constructor(A,e){this.array=A,this.stride=e,this.count=A!==void 0?A.length/e:0,this.usage=rt,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=s2(),this.onUploadCallback=function(){}}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}copy(A){return this.array=new A.array.constructor(A.array),this.count=A.count,this.stride=A.stride,this.usage=A.usage,this}copyAt(A,e,n){A*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[A+i]=e.array[n+i];return this}set(A,e=0){return this.array.set(A,e),this}clone(A){A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=s2()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(A.arrayBuffers[this.array.buffer._uuid]),n=new t(e,this.stride);return n.setUsage(this.usage),n}onUpload(A){return this.onUploadCallback=A,this}toJSON(A){return A.arrayBuffers===void 0&&(A.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=s2()),A.arrayBuffers[this.array.buffer._uuid]===void 0&&(A.arrayBuffers[this.array.buffer._uuid]=Array.prototype.slice.call(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}};x0.prototype.isInterleavedBuffer=!0;var l1=new x,ct=class t{constructor(A,e,n,i){this.name="",this.data=A,this.itemSize=e,this.offset=n,this.normalized=i===!0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(A){this.data.needsUpdate=A}applyMatrix4(A){for(let e=0,n=this.data.count;e<n;e++)l1.x=this.getX(e),l1.y=this.getY(e),l1.z=this.getZ(e),l1.applyMatrix4(A),this.setXYZ(e,l1.x,l1.y,l1.z);return this}applyNormalMatrix(A){for(let e=0,n=this.count;e<n;e++)l1.x=this.getX(e),l1.y=this.getY(e),l1.z=this.getZ(e),l1.applyNormalMatrix(A),this.setXYZ(e,l1.x,l1.y,l1.z);return this}transformDirection(A){for(let e=0,n=this.count;e<n;e++)l1.x=this.getX(e),l1.y=this.getY(e),l1.z=this.getZ(e),l1.transformDirection(A),this.setXYZ(e,l1.x,l1.y,l1.z);return this}setX(A,e){return this.data.array[A*this.data.stride+this.offset]=e,this}setY(A,e){return this.data.array[A*this.data.stride+this.offset+1]=e,this}setZ(A,e){return this.data.array[A*this.data.stride+this.offset+2]=e,this}setW(A,e){return this.data.array[A*this.data.stride+this.offset+3]=e,this}getX(A){return this.data.array[A*this.data.stride+this.offset]}getY(A){return this.data.array[A*this.data.stride+this.offset+1]}getZ(A){return this.data.array[A*this.data.stride+this.offset+2]}getW(A){return this.data.array[A*this.data.stride+this.offset+3]}setXY(A,e,n){return A=A*this.data.stride+this.offset,this.data.array[A+0]=e,this.data.array[A+1]=n,this}setXYZ(A,e,n,i){return A=A*this.data.stride+this.offset,this.data.array[A+0]=e,this.data.array[A+1]=n,this.data.array[A+2]=i,this}setXYZW(A,e,n,i,r){return A=A*this.data.stride+this.offset,this.data.array[A+0]=e,this.data.array[A+1]=n,this.data.array[A+2]=i,this.data.array[A+3]=r,this}clone(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interlaved buffer attribute will deinterleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new VA(new this.array.constructor(e),this.itemSize,this.normalized)}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.clone(A)),new t(A.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(A){if(A===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interlaved buffer attribute will deinterleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return A.interleavedBuffers===void 0&&(A.interleavedBuffers={}),A.interleavedBuffers[this.data.uuid]===void 0&&(A.interleavedBuffers[this.data.uuid]=this.data.toJSON(A)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};ct.prototype.isInterleavedBufferAttribute=!0;var fe=class extends M1{constructor(A){super(),this.type="SpriteMaterial",this.color=new cA(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.rotation=A.rotation,this.sizeAttenuation=A.sizeAttenuation,this}};fe.prototype.isSpriteMaterial=!0;var j0,ze=new x,K0=new x,q0=new x,$0=new Z,Ve=new Z,fi=new uA,n3=new x,Oe=new x,i3=new x,Bn=new Z,A4=new Z,En=new Z,lt=class extends jA{constructor(A){if(super(),this.type="Sprite",j0===void 0){j0=new YA;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new x0(e,5);j0.setIndex([0,1,2,0,2,3]),j0.setAttribute("position",new ct(n,3,0,!1)),j0.setAttribute("uv",new ct(n,2,3,!1))}this.geometry=j0,this.material=A!==void 0?A:new fe,this.center=new Z(.5,.5)}raycast(A,e){A.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),K0.setFromMatrixScale(this.matrixWorld),fi.copy(A.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(A.camera.matrixWorldInverse,this.matrixWorld),q0.setFromMatrixPosition(this.modelViewMatrix),A.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&K0.multiplyScalar(-q0.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let s=this.center;r3(n3.set(-.5,-.5,0),q0,s,K0,i,r),r3(Oe.set(.5,-.5,0),q0,s,K0,i,r),r3(i3.set(.5,.5,0),q0,s,K0,i,r),Bn.set(0,0),A4.set(1,0),En.set(1,1);let o=A.ray.intersectTriangle(n3,Oe,i3,!1,ze);if(o===null&&(r3(Oe.set(-.5,.5,0),q0,s,K0,i,r),A4.set(0,1),o=A.ray.intersectTriangle(n3,i3,Oe,!1,ze),o===null))return;let a=A.ray.origin.distanceTo(ze);a<A.near||a>A.far||e.push({distance:a,point:ze.clone(),uv:P1.getUV(ze,n3,Oe,i3,Bn,A4,En,new Z),face:null,object:this})}copy(A){return super.copy(A),A.center!==void 0&&this.center.copy(A.center),this.material=A.material,this}};lt.prototype.isSprite=!0;function r3(t,A,e,n,i,r){$0.subVectors(t,e).addScalar(.5).multiply(n),i!==void 0?(Ve.x=r*$0.x-i*$0.y,Ve.y=i*$0.x+r*$0.y):Ve.copy($0),t.copy(A),t.x+=Ve.x,t.y+=Ve.y,t.applyMatrix4(fi)}var wn=new x,xn=new WA,vn=new WA,Fc=new x,yn=new uA,I3=class extends OA{constructor(A,e){super(A,e),this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new uA,this.bindMatrixInverse=new uA}copy(A){return super.copy(A),this.bindMode=A.bindMode,this.bindMatrix.copy(A.bindMatrix),this.bindMatrixInverse.copy(A.bindMatrixInverse),this.skeleton=A.skeleton,this}bind(A,e){this.skeleton=A,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let A=new WA,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){A.x=e.getX(n),A.y=e.getY(n),A.z=e.getZ(n),A.w=e.getW(n);let r=1/A.manhattanLength();r!==1/0?A.multiplyScalar(r):A.set(1,0,0,0),e.setXYZW(n,A.x,A.y,A.z,A.w)}}updateMatrixWorld(A){super.updateMatrixWorld(A),this.bindMode==="attached"?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode==="detached"?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}boneTransform(A,e){let n=this.skeleton,i=this.geometry;xn.fromBufferAttribute(i.attributes.skinIndex,A),vn.fromBufferAttribute(i.attributes.skinWeight,A),wn.fromBufferAttribute(i.attributes.position,A).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let s=vn.getComponent(r);if(s!==0){let o=xn.getComponent(r);yn.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Fc.copy(wn).applyMatrix4(yn),s)}}return e.applyMatrix4(this.bindMatrixInverse)}};I3.prototype.isSkinnedMesh=!0;var m4=class extends jA{constructor(){super(),this.type="Bone"}};m4.prototype.isBone=!0;var Qn=new uA,Mn=new uA,s3=[],We=new OA,ue=class extends OA{constructor(A,e,n){super(A,e),this.instanceMatrix=new VA(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.frustumCulled=!1}copy(A){return super.copy(A),this.instanceMatrix.copy(A.instanceMatrix),A.instanceColor!==null&&(this.instanceColor=A.instanceColor.clone()),this.count=A.count,this}getColorAt(A,e){e.fromArray(this.instanceColor.array,A*3)}getMatrixAt(A,e){e.fromArray(this.instanceMatrix.array,A*16)}raycast(A,e){let n=this.matrixWorld,i=this.count;if(We.geometry=this.geometry,We.material=this.material,We.material!==void 0)for(let r=0;r<i;r++){this.getMatrixAt(r,Qn),Mn.multiplyMatrices(n,Qn),We.matrixWorld=Mn,We.raycast(A,s3);for(let s=0,o=s3.length;s<o;s++){let a=s3[s];a.instanceId=r,a.object=this,e.push(a)}s3.length=0}}setColorAt(A,e){this.instanceColor===null&&(this.instanceColor=new VA(new Float32Array(this.count*3),3)),e.toArray(this.instanceColor.array,A*3)}setMatrixAt(A,e){e.toArray(this.instanceMatrix.array,A*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};ue.prototype.isInstancedMesh=!0;var v0=class extends M1{constructor(A){super(),this.type="LineBasicMaterial",this.color=new cA(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.morphTargets=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.linewidth=A.linewidth,this.linecap=A.linecap,this.linejoin=A.linejoin,this.morphTargets=A.morphTargets,this}};v0.prototype.isLineBasicMaterial=!0;var Cn=new x,Tn=new x,Pn=new uA,e4=new j2,o3=new X2,ht=class extends jA{constructor(A=new YA,e=new v0){super(),this.type="Line",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A){return super.copy(A),this.material=A.material,this.geometry=A.geometry,this}computeLineDistances(){let A=this.geometry;if(A.isBufferGeometry)if(A.index===null){let e=A.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Cn.fromBufferAttribute(e,i-1),Tn.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Cn.distanceTo(Tn);A.setAttribute("lineDistance",new i1(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else A.isGeometry&&console.error("THREE.Line.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}raycast(A,e){let n=this.geometry,i=this.matrixWorld,r=A.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),o3.copy(n.boundingSphere),o3.applyMatrix4(i),o3.radius+=r,A.ray.intersectsSphere(o3)===!1)return;Pn.copy(i).invert(),e4.copy(A.ray).applyMatrix4(Pn);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o,c=new x,l=new x,h=new x,f=new x,u=this.isLineSegments?2:1;if(n.isBufferGeometry){let p=n.index,B=n.attributes.position;if(p!==null){let g=Math.max(0,s.start),d=Math.min(p.count,s.start+s.count);for(let w=g,y=d-1;w<y;w+=u){let M=p.getX(w),E=p.getX(w+1);if(c.fromBufferAttribute(B,M),l.fromBufferAttribute(B,E),e4.distanceSqToSegment(c,l,f,h)>a)continue;f.applyMatrix4(this.matrixWorld);let F=A.ray.origin.distanceTo(f);F<A.near||F>A.far||e.push({distance:F,point:h.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,s.start),d=Math.min(B.count,s.start+s.count);for(let w=g,y=d-1;w<y;w+=u){if(c.fromBufferAttribute(B,w),l.fromBufferAttribute(B,w+1),e4.distanceSqToSegment(c,l,f,h)>a)continue;f.applyMatrix4(this.matrixWorld);let E=A.ray.origin.distanceTo(f);E<A.near||E>A.far||e.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:w,face:null,faceIndex:null,object:this})}}}else n.isGeometry&&console.error("THREE.Line.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let A=this.geometry;if(A.isBufferGeometry){let e=A.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}else{let e=A.morphTargets;e!==void 0&&e.length>0&&console.error("THREE.Line.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};ht.prototype.isLine=!0;var _n=new x,bn=new x,ft=class extends ht{constructor(A,e){super(A,e),this.type="LineSegments"}computeLineDistances(){let A=this.geometry;if(A.isBufferGeometry)if(A.index===null){let e=A.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_n.fromBufferAttribute(e,i),bn.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_n.distanceTo(bn);A.setAttribute("lineDistance",new i1(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");else A.isGeometry&&console.error("THREE.LineSegments.computeLineDistances() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.");return this}};ft.prototype.isLineSegments=!0;var B4=class extends ht{constructor(A,e){super(A,e),this.type="LineLoop"}};B4.prototype.isLineLoop=!0;var F3=class extends M1{constructor(A){super(),this.type="PointsMaterial",this.color=new cA(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.morphTargets=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.alphaMap=A.alphaMap,this.size=A.size,this.sizeAttenuation=A.sizeAttenuation,this.morphTargets=A.morphTargets,this}};F3.prototype.isPointsMaterial=!0;var Sn=new uA,E4=new j2,a3=new X2,c3=new x,w4=class extends jA{constructor(A=new YA,e=new F3){super(),this.type="Points",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A){return super.copy(A),this.material=A.material,this.geometry=A.geometry,this}raycast(A,e){let n=this.geometry,i=this.matrixWorld,r=A.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),a3.copy(n.boundingSphere),a3.applyMatrix4(i),a3.radius+=r,A.ray.intersectsSphere(a3)===!1)return;Sn.copy(i).invert(),E4.copy(A.ray).applyMatrix4(Sn);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=o*o;if(n.isBufferGeometry){let c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,s.start),u=Math.min(c.count,s.start+s.count);for(let p=f,m=u;p<m;p++){let B=c.getX(p);c3.fromBufferAttribute(h,B),In(c3,B,a,i,A,e,this)}}else{let f=Math.max(0,s.start),u=Math.min(h.count,s.start+s.count);for(let p=f,m=u;p<m;p++)c3.fromBufferAttribute(h,p),In(c3,p,a,i,A,e,this)}}else console.error("THREE.Points.raycast() no longer supports THREE.Geometry. Use THREE.BufferGeometry instead.")}updateMorphTargets(){let A=this.geometry;if(A.isBufferGeometry){let e=A.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}else{let e=A.morphTargets;e!==void 0&&e.length>0&&console.error("THREE.Points.updateMorphTargets() does not support THREE.Geometry. Use THREE.BufferGeometry instead.")}}};w4.prototype.isPoints=!0;function In(t,A,e,n,i,r,s){let o=E4.distanceSqToPoint(t);if(o<e){let a=new x;E4.closestPointToPoint(t,a),a.applyMatrix4(n);let c=i.ray.origin.distanceTo(a);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:a,index:A,face:null,object:s})}}var x4=class extends _1{constructor(A,e,n,i,r,s,o,a,c){super(A,e,n,i,r,s,o,a,c),this.format=o!==void 0?o:E0,this.minFilter=s!==void 0?s:K1,this.magFilter=r!==void 0?r:K1,this.generateMipmaps=!1;let l=this;function h(){l.needsUpdate=!0,A.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in A&&A.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let A=this.image;"requestVideoFrameCallback"in A===!1&&A.readyState>=A.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}};x4.prototype.isVideoTexture=!0;var v4=class extends _1{constructor(A,e,n,i,r,s,o,a,c,l,h,f){super(null,s,o,a,c,l,i,r,h,f),this.image={width:e,height:n},this.mipmaps=A,this.flipY=!1,this.generateMipmaps=!1}};v4.prototype.isCompressedTexture=!0;var y0=class extends _1{constructor(A,e,n,i,r,s,o,a,c){super(A,e,n,i,r,s,o,a,c),this.needsUpdate=!0}};y0.prototype.isCanvasTexture=!0;var y4=class extends _1{constructor(A,e,n,i,r,s,o,a,c,l){if(l=l!==void 0?l:re,l!==re&&l!==it)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===re&&(n=B3),n===void 0&&l===it&&(n=$e),super(null,i,r,s,o,a,l,n,c),this.image={width:A,height:e},this.magFilter=o!==void 0?o:m1,this.minFilter=a!==void 0?a:m1,this.flipY=!1,this.generateMipmaps=!1}};y4.prototype.isDepthTexture=!0;var de=class extends YA{constructor(A=1,e=1,n=1,i=8,r=1,s=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:A,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a};let c=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],f=[],u=[],p=0,m=[],B=n/2,g=0;d(),s===!1&&(A>0&&w(!0),e>0&&w(!1)),this.setIndex(l),this.setAttribute("position",new i1(h,3)),this.setAttribute("normal",new i1(f,3)),this.setAttribute("uv",new i1(u,2));function d(){let y=new x,M=new x,E=0,_=(e-A)/n;for(let F=0;F<=r;F++){let U=[],L=F/r,k=L*(e-A)+A;for(let R=0;R<=i;R++){let P=R/i,S=P*a+o,D=Math.sin(S),I=Math.cos(S);M.x=k*D,M.y=-L*n+B,M.z=k*I,h.push(M.x,M.y,M.z),y.set(D,_,I).normalize(),f.push(y.x,y.y,y.z),u.push(P,1-L),U.push(p++)}m.push(U)}for(let F=0;F<i;F++)for(let U=0;U<r;U++){let L=m[U][F],k=m[U+1][F],R=m[U+1][F+1],P=m[U][F+1];l.push(L,k,P),l.push(k,R,P),E+=6}c.addGroup(g,E,0),g+=E}function w(y){let M=p,E=new Z,_=new x,F=0,U=y===!0?A:e,L=y===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,B*L,0),f.push(0,L,0),u.push(.5,.5),p++;let k=p;for(let R=0;R<=i;R++){let S=R/i*a+o,D=Math.cos(S),I=Math.sin(S);_.x=U*I,_.y=B*L,_.z=U*D,h.push(_.x,_.y,_.z),f.push(0,L,0),E.x=D*.5+.5,E.y=I*.5*L+.5,u.push(E.x,E.y),p++}for(let R=0;R<i;R++){let P=M+R,S=k+R;y===!0?l.push(S,S+1,P):l.push(S+1,S,P),F+=3}c.addGroup(g,F,y===!0?1:2),g+=F}}},U3=class extends de{constructor(A=1,e=1,n=8,i=1,r=!1,s=0,o=Math.PI*2){super(0,A,e,n,i,r,s,o),this.type="ConeGeometry",this.parameters={radius:A,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:o}}};var lf=new x,hf=new x,ff=new x,uf=new P1;var Uc={triangulate:function(t,A,e){e=e||2;let n=A&&A.length,i=n?A[0]*e:t.length,r=ui(t,0,i,e,!0),s=[];if(!r||r.next===r.prev)return s;let o,a,c,l,h,f,u;if(n&&(r=Hc(t,A,r,e)),t.length>80*e){o=c=t[0],a=l=t[1];for(let p=e;p<i;p+=e)h=t[p],f=t[p+1],h<o&&(o=h),f<a&&(a=f),h>c&&(c=h),f>l&&(l=f);u=Math.max(c-o,l-a),u=u!==0?1/u:0}return ut(r,s,e,o,a,u),s}};function ui(t,A,e,n,i){let r,s;if(i===jc(t,A,e,n)>0)for(r=A;r<e;r+=n)s=Fn(r,t[r],t[r+1],s);else for(r=e-n;r>=A;r-=n)s=Fn(r,t[r],t[r+1],s);return s&&K3(s,s.next)&&(pt(s),s=s.next),s}function q2(t,A){if(!t)return t;A||(A=t);let e=t,n;do if(n=!1,!e.steiner&&(K3(e,e.next)||a1(e.prev,e,e.next)===0)){if(pt(e),e=A=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==A);return A}function ut(t,A,e,n,i,r,s){if(!t)return;!s&&r&&Vc(t,n,i,r);let o=t,a,c;for(;t.prev!==t.next;){if(a=t.prev,c=t.next,r?Rc(t,n,i,r):Dc(t)){A.push(a.i/e),A.push(t.i/e),A.push(c.i/e),pt(t),t=c.next,o=c.next;continue}if(t=c,t===o){s?s===1?(t=Gc(q2(t),A,e),ut(t,A,e,n,i,r,2)):s===2&&Lc(t,A,e,n,i,r):ut(q2(t),A,e,n,i,r,1);break}}}function Dc(t){let A=t.prev,e=t,n=t.next;if(a1(A,e,n)>=0)return!1;let i=t.next.next;for(;i!==t.prev;){if(ie(A.x,A.y,e.x,e.y,n.x,n.y,i.x,i.y)&&a1(i.prev,i,i.next)>=0)return!1;i=i.next}return!0}function Rc(t,A,e,n){let i=t.prev,r=t,s=t.next;if(a1(i,r,s)>=0)return!1;let o=i.x<r.x?i.x<s.x?i.x:s.x:r.x<s.x?r.x:s.x,a=i.y<r.y?i.y<s.y?i.y:s.y:r.y<s.y?r.y:s.y,c=i.x>r.x?i.x>s.x?i.x:s.x:r.x>s.x?r.x:s.x,l=i.y>r.y?i.y>s.y?i.y:s.y:r.y>s.y?r.y:s.y,h=Q4(o,a,A,e,n),f=Q4(c,l,A,e,n),u=t.prevZ,p=t.nextZ;for(;u&&u.z>=h&&p&&p.z<=f;){if(u!==t.prev&&u!==t.next&&ie(i.x,i.y,r.x,r.y,s.x,s.y,u.x,u.y)&&a1(u.prev,u,u.next)>=0||(u=u.prevZ,p!==t.prev&&p!==t.next&&ie(i.x,i.y,r.x,r.y,s.x,s.y,p.x,p.y)&&a1(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;u&&u.z>=h;){if(u!==t.prev&&u!==t.next&&ie(i.x,i.y,r.x,r.y,s.x,s.y,u.x,u.y)&&a1(u.prev,u,u.next)>=0)return!1;u=u.prevZ}for(;p&&p.z<=f;){if(p!==t.prev&&p!==t.next&&ie(i.x,i.y,r.x,r.y,s.x,s.y,p.x,p.y)&&a1(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function Gc(t,A,e){let n=t;do{let i=n.prev,r=n.next.next;!K3(i,r)&&di(i,n,n.next,r)&&dt(i,r)&&dt(r,i)&&(A.push(i.i/e),A.push(n.i/e),A.push(r.i/e),pt(n),pt(n.next),n=t=r),n=n.next}while(n!==t);return q2(n)}function Lc(t,A,e,n,i,r){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Jc(s,o)){let a=pi(s,o);s=q2(s,s.next),a=q2(a,a.next),ut(s,A,e,n,i,r),ut(a,A,e,n,i,r);return}o=o.next}s=s.next}while(s!==t)}function Hc(t,A,e,n){let i=[],r,s,o,a,c;for(r=0,s=A.length;r<s;r++)o=A[r]*n,a=r<s-1?A[r+1]*n:t.length,c=ui(t,o,a,n,!1),c===c.next&&(c.steiner=!0),i.push(Wc(c));for(i.sort(Nc),r=0;r<i.length;r++)kc(i[r],e),e=q2(e,e.next);return e}function Nc(t,A){return t.x-A.x}function kc(t,A){if(A=Yc(t,A),A){let e=pi(A,t);q2(A,A.next),q2(e,e.next)}}function Yc(t,A){let e=A,n=t.x,i=t.y,r=-1/0,s;do{if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r){if(r=f,f===n){if(i===e.y)return e;if(i===e.next.y)return e.next}s=e.x<e.next.x?e:e.next}}e=e.next}while(e!==A);if(!s)return null;if(n===r)return s;let o=s,a=s.x,c=s.y,l=1/0,h;e=s;do n>=e.x&&e.x>=a&&n!==e.x&&ie(i<c?n:r,i,a,c,i<c?r:n,i,e.x,e.y)&&(h=Math.abs(i-e.y)/(n-e.x),dt(e,t)&&(h<l||h===l&&(e.x>s.x||e.x===s.x&&zc(s,e)))&&(s=e,l=h)),e=e.next;while(e!==o);return s}function zc(t,A){return a1(t.prev,t,A.prev)<0&&a1(A.next,t,t.next)<0}function Vc(t,A,e,n){let i=t;do i.z===null&&(i.z=Q4(i.x,i.y,A,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,Oc(i)}function Oc(t){let A,e,n,i,r,s,o,a,c=1;do{for(e=t,t=null,r=null,s=0;e;){for(s++,n=e,o=0,A=0;A<c&&(o++,n=n.nextZ,!!n);A++);for(a=c;o>0||a>0&&n;)o!==0&&(a===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,a--),r?r.nextZ=i:t=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(s>1);return t}function Q4(t,A,e,n,i){return t=32767*(t-e)*i,A=32767*(A-n)*i,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,A=(A|A<<8)&16711935,A=(A|A<<4)&252645135,A=(A|A<<2)&858993459,A=(A|A<<1)&1431655765,t|A<<1}function Wc(t){let A=t,e=t;do(A.x<e.x||A.x===e.x&&A.y<e.y)&&(e=A),A=A.next;while(A!==t);return e}function ie(t,A,e,n,i,r,s,o){return(i-s)*(A-o)-(t-s)*(r-o)>=0&&(t-s)*(n-o)-(e-s)*(A-o)>=0&&(e-s)*(r-o)-(i-s)*(n-o)>=0}function Jc(t,A){return t.next.i!==A.i&&t.prev.i!==A.i&&!Zc(t,A)&&(dt(t,A)&&dt(A,t)&&Xc(t,A)&&(a1(t.prev,t,A.prev)||a1(t,A.prev,A))||K3(t,A)&&a1(t.prev,t,t.next)>0&&a1(A.prev,A,A.next)>0)}function a1(t,A,e){return(A.y-t.y)*(e.x-A.x)-(A.x-t.x)*(e.y-A.y)}function K3(t,A){return t.x===A.x&&t.y===A.y}function di(t,A,e,n){let i=h3(a1(t,A,e)),r=h3(a1(t,A,n)),s=h3(a1(e,n,t)),o=h3(a1(e,n,A));return!!(i!==r&&s!==o||i===0&&l3(t,e,A)||r===0&&l3(t,n,A)||s===0&&l3(e,t,n)||o===0&&l3(e,A,n))}function l3(t,A,e){return A.x<=Math.max(t.x,e.x)&&A.x>=Math.min(t.x,e.x)&&A.y<=Math.max(t.y,e.y)&&A.y>=Math.min(t.y,e.y)}function h3(t){return t>0?1:t<0?-1:0}function Zc(t,A){let e=t;do{if(e.i!==t.i&&e.next.i!==t.i&&e.i!==A.i&&e.next.i!==A.i&&di(e,e.next,t,A))return!0;e=e.next}while(e!==t);return!1}function dt(t,A){return a1(t.prev,t,t.next)<0?a1(t,A,t.next)>=0&&a1(t,t.prev,A)>=0:a1(t,A,t.prev)<0||a1(t,t.next,A)<0}function Xc(t,A){let e=t,n=!1,i=(t.x+A.x)/2,r=(t.y+A.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==t);return n}function pi(t,A){let e=new M4(t.i,t.x,t.y),n=new M4(A.i,A.x,A.y),i=t.next,r=A.prev;return t.next=A,A.prev=t,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fn(t,A,e,n){let i=new M4(t,A,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function pt(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function M4(t,A,e){this.i=t,this.x=A,this.y=e,this.prev=null,this.next=null,this.z=null,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jc(t,A,e,n){let i=0;for(let r=A,s=e-n;r<e;r+=n)i+=(t[s]-t[r])*(t[r+1]+t[s+1]),s=r;return i}var P2=class t{static area(A){let e=A.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=A[i].x*A[r].y-A[r].x*A[i].y;return n*.5}static isClockWise(A){return t.area(A)<0}static triangulateShape(A,e){let n=[],i=[],r=[];Un(A),Dn(n,A);let s=A.length;e.forEach(Un);for(let a=0;a<e.length;a++)i.push(s),s+=e[a].length,Dn(n,e[a]);let o=Uc.triangulate(n,i);for(let a=0;a<o.length;a+=3)r.push(o.slice(a,a+3));return r}};function Un(t){let A=t.length;A>2&&t[A-1].equals(t[0])&&t.pop()}function Dn(t,A){for(let e=0;e<A.length;e++)t.push(A[e].x),t.push(A[e].y)}var pe=class extends YA{constructor(A,e){super(),this.type="ExtrudeGeometry",this.parameters={shapes:A,options:e},A=Array.isArray(A)?A:[A];let n=this,i=[],r=[];for(let o=0,a=A.length;o<a;o++){let c=A[o];s(c)}this.setAttribute("position",new i1(i,3)),this.setAttribute("uv",new i1(r,2)),this.computeVertexNormals();function s(o){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:100,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:6,p=e.bevelSize!==void 0?e.bevelSize:u-2,m=e.bevelOffset!==void 0?e.bevelOffset:0,B=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,d=e.UVGenerator!==void 0?e.UVGenerator:Kc;e.amount!==void 0&&(console.warn("THREE.ExtrudeBufferGeometry: amount has been renamed to depth."),h=e.amount);let w,y=!1,M,E,_,F;g&&(w=g.getSpacedPoints(l),y=!0,f=!1,M=g.computeFrenetFrames(l,!1),E=new x,_=new x,F=new x),f||(B=0,u=0,p=0,m=0);let U=o.extractPoints(c),L=U.shape,k=U.holes;if(!P2.isClockWise(L)){L=L.reverse();for(let X=0,$=k.length;X<$;X++){let nA=k[X];P2.isClockWise(nA)&&(k[X]=nA.reverse())}}let P=P2.triangulateShape(L,k),S=L;for(let X=0,$=k.length;X<$;X++){let nA=k[X];L=L.concat(nA)}function D(X,$,nA){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().multiplyScalar(nA).add(X)}let I=L.length,J=P.length;function AA(X,$,nA){let fA,rA,T,Q=X.x-$.x,V=X.y-$.y,O=nA.x-X.x,sA=nA.y-X.y,hA=Q*Q+V*V,NA=Q*sA-V*O;if(Math.abs(NA)>Number.EPSILON){let xA=Math.sqrt(hA),b=Math.sqrt(O*O+sA*sA),K=$.x-V/xA,eA=$.y+Q/xA,pA=nA.x-sA/b,W=nA.y+O/b,EA=((pA-K)*sA-(W-eA)*O)/(Q*sA-V*O);fA=K+Q*EA-X.x,rA=eA+V*EA-X.y;let ZA=fA*fA+rA*rA;if(ZA<=2)return new Z(fA,rA);T=Math.sqrt(ZA/2)}else{let xA=!1;Q>Number.EPSILON?O>Number.EPSILON&&(xA=!0):Q<-Number.EPSILON?O<-Number.EPSILON&&(xA=!0):Math.sign(V)===Math.sign(sA)&&(xA=!0),xA?(fA=-V,rA=Q,T=Math.sqrt(hA)):(fA=Q,rA=V,T=Math.sqrt(hA/2))}return new Z(fA/T,rA/T)}let j=[];for(let X=0,$=S.length,nA=$-1,fA=X+1;X<$;X++,nA++,fA++)nA===$&&(nA=0),fA===$&&(fA=0),j[X]=AA(S[X],S[nA],S[fA]);let aA=[],oA,mA=j.concat();for(let X=0,$=k.length;X<$;X++){let nA=k[X];oA=[];for(let fA=0,rA=nA.length,T=rA-1,Q=fA+1;fA<rA;fA++,T++,Q++)T===rA&&(T=0),Q===rA&&(Q=0),oA[fA]=AA(nA[fA],nA[T],nA[Q]);aA.push(oA),mA=mA.concat(oA)}for(let X=0;X<B;X++){let $=X/B,nA=u*Math.cos($*Math.PI/2),fA=p*Math.sin($*Math.PI/2)+m;for(let rA=0,T=S.length;rA<T;rA++){let Q=D(S[rA],j[rA],fA);MA(Q.x,Q.y,-nA)}for(let rA=0,T=k.length;rA<T;rA++){let Q=k[rA];oA=aA[rA];for(let V=0,O=Q.length;V<O;V++){let sA=D(Q[V],oA[V],fA);MA(sA.x,sA.y,-nA)}}}let QA=p+m;for(let X=0;X<I;X++){let $=f?D(L[X],mA[X],QA):L[X];y?(_.copy(M.normals[0]).multiplyScalar($.x),E.copy(M.binormals[0]).multiplyScalar($.y),F.copy(w[0]).add(_).add(E),MA(F.x,F.y,F.z)):MA($.x,$.y,0)}for(let X=1;X<=l;X++)for(let $=0;$<I;$++){let nA=f?D(L[$],mA[$],QA):L[$];y?(_.copy(M.normals[X]).multiplyScalar(nA.x),E.copy(M.binormals[X]).multiplyScalar(nA.y),F.copy(w[X]).add(_).add(E),MA(F.x,F.y,F.z)):MA(nA.x,nA.y,h/l*X)}for(let X=B-1;X>=0;X--){let $=X/B,nA=u*Math.cos($*Math.PI/2),fA=p*Math.sin($*Math.PI/2)+m;for(let rA=0,T=S.length;rA<T;rA++){let Q=D(S[rA],j[rA],fA);MA(Q.x,Q.y,h+nA)}for(let rA=0,T=k.length;rA<T;rA++){let Q=k[rA];oA=aA[rA];for(let V=0,O=Q.length;V<O;V++){let sA=D(Q[V],oA[V],fA);y?MA(sA.x,sA.y+w[l-1].y,w[l-1].x+nA):MA(sA.x,sA.y,h+nA)}}}z(),$A();function z(){let X=i.length/3;if(f){let $=0,nA=I*$;for(let fA=0;fA<J;fA++){let rA=P[fA];BA(rA[2]+nA,rA[1]+nA,rA[0]+nA)}$=l+B*2,nA=I*$;for(let fA=0;fA<J;fA++){let rA=P[fA];BA(rA[0]+nA,rA[1]+nA,rA[2]+nA)}}else{for(let $=0;$<J;$++){let nA=P[$];BA(nA[2],nA[1],nA[0])}for(let $=0;$<J;$++){let nA=P[$];BA(nA[0]+I*l,nA[1]+I*l,nA[2]+I*l)}}n.addGroup(X,i.length/3-X,0)}function $A(){let X=i.length/3,$=0;DA(S,$),$+=S.length;for(let nA=0,fA=k.length;nA<fA;nA++){let rA=k[nA];DA(rA,$),$+=rA.length}n.addGroup(X,i.length/3-X,1)}function DA(X,$){let nA=X.length;for(;--nA>=0;){let fA=nA,rA=nA-1;rA<0&&(rA=X.length-1);for(let T=0,Q=l+B*2;T<Q;T++){let V=I*T,O=I*(T+1),sA=$+fA+V,hA=$+rA+V,NA=$+rA+O,xA=$+fA+O;HA(sA,hA,NA,xA)}}}function MA(X,$,nA){a.push(X),a.push($),a.push(nA)}function BA(X,$,nA){bA(X),bA($),bA(nA);let fA=i.length/3,rA=d.generateTopUV(n,i,fA-3,fA-2,fA-1);FA(rA[0]),FA(rA[1]),FA(rA[2])}function HA(X,$,nA,fA){bA(X),bA($),bA(fA),bA($),bA(nA),bA(fA);let rA=i.length/3,T=d.generateSideWallUV(n,i,rA-6,rA-3,rA-2,rA-1);FA(T[0]),FA(T[1]),FA(T[3]),FA(T[1]),FA(T[2]),FA(T[3])}function bA(X){i.push(a[X*3+0]),i.push(a[X*3+1]),i.push(a[X*3+2])}function FA(X){r.push(X.x),r.push(X.y)}}}toJSON(){let A=YA.prototype.toJSON.call(this),e=this.parameters.shapes,n=this.parameters.options;return qc(e,n,A)}},Kc={generateTopUV:function(t,A,e,n,i){let r=A[e*3],s=A[e*3+1],o=A[n*3],a=A[n*3+1],c=A[i*3],l=A[i*3+1];return[new Z(r,s),new Z(o,a),new Z(c,l)]},generateSideWallUV:function(t,A,e,n,i,r){let s=A[e*3],o=A[e*3+1],a=A[e*3+2],c=A[n*3],l=A[n*3+1],h=A[n*3+2],f=A[i*3],u=A[i*3+1],p=A[i*3+2],m=A[r*3],B=A[r*3+1],g=A[r*3+2];return Math.abs(o-l)<.01?[new Z(s,1-a),new Z(c,1-h),new Z(f,1-p),new Z(m,1-g)]:[new Z(o,1-a),new Z(l,1-h),new Z(u,1-p),new Z(B,1-g)]}};function qc(t,A,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let r=t[n];e.shapes.push(r.uuid)}else e.shapes.push(t.uuid);return A.extrudePath!==void 0&&(e.options.extrudePath=A.extrudePath.toJSON()),e}var C4=class extends YA{constructor(A,e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:A,curveSegments:e};let n=[],i=[],r=[],s=[],o=0,a=0;if(Array.isArray(A)===!1)c(A);else for(let l=0;l<A.length;l++)c(A[l]),this.addGroup(o,a,l),o+=a,a=0;this.setIndex(n),this.setAttribute("position",new i1(i,3)),this.setAttribute("normal",new i1(r,3)),this.setAttribute("uv",new i1(s,2));function c(l){let h=i.length/3,f=l.extractPoints(e),u=f.shape,p=f.holes;P2.isClockWise(u)===!1&&(u=u.reverse());for(let B=0,g=p.length;B<g;B++){let d=p[B];P2.isClockWise(d)===!0&&(p[B]=d.reverse())}let m=P2.triangulateShape(u,p);for(let B=0,g=p.length;B<g;B++){let d=p[B];u=u.concat(d)}for(let B=0,g=u.length;B<g;B++){let d=u[B];i.push(d.x,d.y,0),r.push(0,0,1),s.push(d.x,d.y)}for(let B=0,g=m.length;B<g;B++){let d=m[B],w=d[0]+h,y=d[1]+h,M=d[2]+h;n.push(w,y,M),a+=3}}}toJSON(){let A=YA.prototype.toJSON.call(this),e=this.parameters.shapes;return $c(e,A)}};function $c(t,A){if(A.shapes=[],Array.isArray(t))for(let e=0,n=t.length;e<n;e++){let i=t[e];A.shapes.push(i.uuid)}else A.shapes.push(t.uuid);return A}var S2=class extends YA{constructor(A=1,e=8,n=6,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(s+o,Math.PI),c=0,l=[],h=new x,f=new x,u=[],p=[],m=[],B=[];for(let g=0;g<=n;g++){let d=[],w=g/n,y=0;g==0&&s==0?y=.5/e:g==n&&a==Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let E=M/e;h.x=-A*Math.cos(i+E*r)*Math.sin(s+w*o),h.y=A*Math.cos(s+w*o),h.z=A*Math.sin(i+E*r)*Math.sin(s+w*o),p.push(h.x,h.y,h.z),f.copy(h).normalize(),m.push(f.x,f.y,f.z),B.push(E+y,1-w),d.push(c++)}l.push(d)}for(let g=0;g<n;g++)for(let d=0;d<e;d++){let w=l[g][d+1],y=l[g][d],M=l[g+1][d],E=l[g+1][d+1];(g!==0||s>0)&&u.push(w,y,E),(g!==n-1||a<Math.PI)&&u.push(y,M,E)}this.setIndex(u),this.setAttribute("position",new i1(p,3)),this.setAttribute("normal",new i1(m,3)),this.setAttribute("uv",new i1(B,2))}};var T4=class extends M1{constructor(A){super(),this.type="ShadowMaterial",this.color=new cA(0),this.transparent=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this}};T4.prototype.isShadowMaterial=!0;var P4=class extends b2{constructor(A){super(A),this.type="RawShaderMaterial"}};P4.prototype.isRawShaderMaterial=!0;var D3=class extends M1{constructor(A){super(),this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new cA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Me,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.vertexTangents=!1,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapIntensity=A.envMapIntensity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this.flatShading=A.flatShading,this.vertexTangents=A.vertexTangents,this}};D3.prototype.isMeshStandardMaterial=!0;var _4=class extends D3{constructor(A){super(),this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoat=0,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Z(1,1),this.clearcoatNormalMap=null,this.reflectivity=.5,Object.defineProperty(this,"ior",{get:function(){return(1+.4*this.reflectivity)/(1-.4*this.reflectivity)},set:function(e){this.reflectivity=k1(2.5*(e-1)/(e+1),0,1)}}),this.sheen=null,this.transmission=0,this.transmissionMap=null,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=A.clearcoat,this.clearcoatMap=A.clearcoatMap,this.clearcoatRoughness=A.clearcoatRoughness,this.clearcoatRoughnessMap=A.clearcoatRoughnessMap,this.clearcoatNormalMap=A.clearcoatNormalMap,this.clearcoatNormalScale.copy(A.clearcoatNormalScale),this.reflectivity=A.reflectivity,A.sheen?this.sheen=(this.sheen||new cA).copy(A.sheen):this.sheen=null,this.transmission=A.transmission,this.transmissionMap=A.transmissionMap,this}};_4.prototype.isMeshPhysicalMaterial=!0;var b4=class extends M1{constructor(A){super(),this.type="MeshPhongMaterial",this.color=new cA(16777215),this.specular=new cA(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Me,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=j3,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.specular.copy(A.specular),this.shininess=A.shininess,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this.flatShading=A.flatShading,this}};b4.prototype.isMeshPhongMaterial=!0;var S4=class extends M1{constructor(A){super(),this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new cA(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Me,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.gradientMap=A.gradientMap,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this}};S4.prototype.isMeshToonMaterial=!0;var I4=class extends M1{constructor(A){super(),this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Me,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this.flatShading=A.flatShading,this}};I4.prototype.isMeshNormalMaterial=!0;var L1=class extends M1{constructor(A){super(),this.type="MeshLambertMaterial",this.color=new cA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new cA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=j3,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this}};L1.prototype.isMeshLambertMaterial=!0;var F4=class extends M1{constructor(A){super(),this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new cA(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Me,this.normalScale=new Z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.skinning=!1,this.morphTargets=!1,this.morphNormals=!1,this.flatShading=!1,this.setValues(A)}copy(A){return super.copy(A),this.defines={MATCAP:""},this.color.copy(A.color),this.matcap=A.matcap,this.map=A.map,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.alphaMap=A.alphaMap,this.skinning=A.skinning,this.morphTargets=A.morphTargets,this.morphNormals=A.morphNormals,this.flatShading=A.flatShading,this}};F4.prototype.isMeshMatcapMaterial=!0;var U4=class extends v0{constructor(A){super(),this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(A)}copy(A){return super.copy(A),this.scale=A.scale,this.dashSize=A.dashSize,this.gapSize=A.gapSize,this}};U4.prototype.isLineDashedMaterial=!0;var s1={arraySlice:function(t,A,e){return s1.isTypedArray(t)?new t.constructor(t.subarray(A,e!==void 0?e:t.length)):t.slice(A,e)},convertArray:function(t,A,e){return!t||!e&&t.constructor===A?t:typeof A.BYTES_PER_ELEMENT=="number"?new A(t):Array.prototype.slice.call(t)},isTypedArray:function(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)},getKeyframeOrder:function(t){function A(i,r){return t[i]-t[r]}let e=t.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(A),n},sortedArray:function(t,A,e){let n=t.length,i=new t.constructor(n);for(let r=0,s=0;s!==n;++r){let o=e[r]*A;for(let a=0;a!==A;++a)i[s++]=t[o+a]}return i},flattenJSON:function(t,A,e,n){let i=1,r=t[0];for(;r!==void 0&&r[n]===void 0;)r=t[i++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(A.push(r.time),e.push.apply(e,s)),r=t[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(A.push(r.time),s.toArray(e,e.length)),r=t[i++];while(r!==void 0);else do s=r[n],s!==void 0&&(A.push(r.time),e.push(s)),r=t[i++];while(r!==void 0)},subclip:function(t,A,e,n,i=30){let r=t.clone();r.name=A;let s=[];for(let a=0;a<r.tracks.length;++a){let c=r.tracks[a],l=c.getValueSize(),h=[],f=[];for(let u=0;u<c.times.length;++u){let p=c.times[u]*i;if(!(p<e||p>=n)){h.push(c.times[u]);for(let m=0;m<l;++m)f.push(c.values[u*l+m])}}h.length!==0&&(c.times=s1.convertArray(h,c.times.constructor),c.values=s1.convertArray(f,c.values.constructor),s.push(c))}r.tracks=s;let o=1/0;for(let a=0;a<r.tracks.length;++a)o>r.tracks[a].times[0]&&(o=r.tracks[a].times[0]);for(let a=0;a<r.tracks.length;++a)r.tracks[a].shift(-1*o);return r.resetDuration(),r},makeClipAdditive:function(t,A=0,e=t,n=30){n<=0&&(n=30);let i=e.tracks.length,r=A/n;for(let s=0;s<i;++s){let o=e.tracks[s],a=o.ValueTypeName;if(a==="bool"||a==="string")continue;let c=t.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===a});if(c===void 0)continue;let l=0,h=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(l=h/3);let f=0,u=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=u/3);let p=o.times.length-1,m;if(r<=o.times[0]){let g=l,d=h-l;m=s1.arraySlice(o.values,g,d)}else if(r>=o.times[p]){let g=p*h+l,d=g+h-l;m=s1.arraySlice(o.values,g,d)}else{let g=o.createInterpolant(),d=l,w=h-l;g.evaluate(r),m=s1.arraySlice(g.resultBuffer,d,w)}a==="quaternion"&&new E1().fromArray(m).normalize().conjugate().toArray(m);let B=c.times.length;for(let g=0;g<B;++g){let d=g*u+f;if(a==="quaternion")E1.multiplyQuaternionsFlat(c.values,d,m,0,c.values,d);else{let w=u-f*2;for(let y=0;y<w;++y)c.values[d+y]-=m[y]}}}return t.blendMode=Xn,t}},p2=class{constructor(A,e,n,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];A:{e:{let s;t:{n:if(!(A<i)){for(let o=n+2;;){if(i===void 0){if(A<r)break n;return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,A,r)}if(n===o)break;if(r=i,i=e[++n],A<i)break e}s=e.length;break t}if(!(A>=r)){let o=e[1];A<o&&(n=2,r=o);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.beforeStart_(0,A,i);if(n===a)break;if(i=r,r=e[--n-1],A>=r)break e}s=n,n=0;break t}break A}for(;n<s;){let o=n+s>>>1;A<e[o]?s=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.beforeStart_(0,A,i);if(i===void 0)return n=e.length,this._cachedIndex=n,this.afterEnd_(n-1,r,A)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=A*i;for(let s=0;s!==i;++s)e[s]=n[r+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};p2.prototype.beforeStart_=p2.prototype.copySampleValue_;p2.prototype.afterEnd_=p2.prototype.copySampleValue_;var D4=class extends p2{constructor(A,e,n,i){super(A,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:te,endingEnd:te}}intervalChanged_(A,e,n){let i=this.parameterPositions,r=A-2,s=A+1,o=i[r],a=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case ne:r=A,o=2*e-n;break;case v3:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=A,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ne:s=A,a=2*n-e;break;case v3:s=1,a=n+i[1]-i[0];break;default:s=A-1,a=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(a-n),this._offsetPrev=r*l,this._offsetNext=s*l}interpolate_(A,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=A*o,c=a-o,l=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,B=m*p,g=-f*B+2*f*m-f*p,d=(1+f)*B+(-1.5-2*f)*m+(-.5+f)*p+1,w=(-1-u)*B+(1.5+u)*m+.5*p,y=u*B-u*m;for(let M=0;M!==o;++M)r[M]=g*s[l+M]+d*s[c+M]+w*s[a+M]+y*s[h+M];return r}},R3=class extends p2{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=A*o,c=a-o,l=(n-e)/(i-e),h=1-l;for(let f=0;f!==o;++f)r[f]=s[c+f]*h+s[a+f]*l;return r}},R4=class extends p2{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A){return this.copySampleValue_(A-1)}},q1=class{constructor(A,e,n,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=s1.convertArray(e,this.TimeBufferType),this.values=s1.convertArray(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(A);else{n={name:A.name,times:s1.convertArray(A.times,Array),values:s1.convertArray(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(n.interpolation=i)}return n.type=A.ValueTypeName,n}InterpolantFactoryMethodDiscrete(A){return new R4(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new R3(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new D4(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case w3:e=this.InterpolantFactoryMethodDiscrete;break;case x3:e=this.InterpolantFactoryMethodLinear;break;case C8:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return w3;case this.InterpolantFactoryMethodLinear:return x3;case this.InterpolantFactoryMethodSmooth:return C8}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=A}return this}trim(A,e){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<A;)++r;for(;s!==-1&&n[s]>e;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=s1.arraySlice(n,r,s),this.values=s1.arraySlice(this.values,r*o,s*o)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let s=null;for(let o=0;o!==r;o++){let a=n[o];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,a),A=!1;break}if(s!==null&&s>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,a,s),A=!1;break}s=a}if(i!==void 0&&s1.isTypedArray(i))for(let o=0,a=i.length;o!==a;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),A=!1;break}}return A}optimize(){let A=s1.arraySlice(this.times),e=s1.arraySlice(this.values),n=this.getValueSize(),i=this.getInterpolation()===C8,r=A.length-1,s=1;for(let o=1;o<r;++o){let a=!1,c=A[o],l=A[o+1];if(c!==l&&(o!==1||c!==A[0]))if(i)a=!0;else{let h=o*n,f=h-n,u=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[f+p]||m!==e[u+p]){a=!0;break}}}if(a){if(o!==s){A[s]=A[o];let h=o*n,f=s*n;for(let u=0;u!==n;++u)e[f+u]=e[h+u]}++s}}if(r>0){A[s]=A[r];for(let o=r*n,a=s*n,c=0;c!==n;++c)e[a+c]=e[o+c];++s}return s!==A.length?(this.times=s1.arraySlice(A,0,s),this.values=s1.arraySlice(e,0,s*n)):(this.times=A,this.values=e),this}clone(){let A=s1.arraySlice(this.times,0),e=s1.arraySlice(this.values,0),n=this.constructor,i=new n(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};q1.prototype.TimeBufferType=Float32Array;q1.prototype.ValueBufferType=Float32Array;q1.prototype.DefaultInterpolation=x3;var $2=class extends q1{};$2.prototype.ValueTypeName="bool";$2.prototype.ValueBufferType=Array;$2.prototype.DefaultInterpolation=w3;$2.prototype.InterpolantFactoryMethodLinear=void 0;$2.prototype.InterpolantFactoryMethodSmooth=void 0;var G3=class extends q1{};G3.prototype.ValueTypeName="color";var ge=class extends q1{};ge.prototype.ValueTypeName="number";var G4=class extends p2{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A,e,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),c=A*o;for(let l=c+o;c!==l;c+=4)E1.slerpFlat(r,0,s,c-o,s,c,a);return r}},Q0=class extends q1{InterpolantFactoryMethodLinear(A){return new G4(this.times,this.values,this.getValueSize(),A)}};Q0.prototype.ValueTypeName="quaternion";Q0.prototype.DefaultInterpolation=x3;Q0.prototype.InterpolantFactoryMethodSmooth=void 0;var A0=class extends q1{};A0.prototype.ValueTypeName="string";A0.prototype.ValueBufferType=Array;A0.prototype.DefaultInterpolation=w3;A0.prototype.InterpolantFactoryMethodLinear=void 0;A0.prototype.InterpolantFactoryMethodSmooth=void 0;var me=class extends q1{};me.prototype.ValueTypeName="vector";var L3=class{constructor(A,e=-1,n,i=v5){this.name=A,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=s2(),this.duration<0&&this.resetDuration()}static parse(A){let e=[],n=A.tracks,i=1/(A.fps||1);for(let s=0,o=n.length;s!==o;++s)e.push(el(n[s]).scale(i));let r=new this(A.name,A.duration,e,A.blendMode);return r.uuid=A.uuid,r}static toJSON(A){let e=[],n=A.tracks,i={name:A.name,duration:A.duration,tracks:e,uuid:A.uuid,blendMode:A.blendMode};for(let r=0,s=n.length;r!==s;++r)e.push(q1.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(A,e,n,i){let r=e.length,s=[];for(let o=0;o<r;o++){let a=[],c=[];a.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let l=s1.getKeyframeOrder(a);a=s1.sortedArray(a,1,l),c=s1.sortedArray(c,1,l),!i&&a[0]===0&&(a.push(r),c.push(c[0])),s.push(new ge(".morphTargetInfluences["+e[o].name+"]",a,c).scale(1/n))}return new this(A,-1,s)}static findByName(A,e){let n=A;if(!Array.isArray(A)){let i=A;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(A,e,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,a=A.length;o<a;o++){let c=A[o],l=c.name.match(r);if(l&&l.length>1){let h=l[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return s}static parseAnimation(A,e){if(!A)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,u,p,m){if(u.length!==0){let B=[],g=[];s1.flattenJSON(u,B,g,p),B.length!==0&&m.push(new h(f,B,g))}},i=[],r=A.name||"default",s=A.fps||30,o=A.blendMode,a=A.length||-1,c=A.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let u={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let m=0;m<f[p].morphTargets.length;m++)u[f[p].morphTargets[m]]=-1;for(let m in u){let B=[],g=[];for(let d=0;d!==f[p].morphTargets.length;++d){let w=f[p];B.push(w.time),g.push(w.morphTarget===m?1:0)}i.push(new ge(".morphTargetInfluence["+m+"]",B,g))}a=u.length*(s||1)}else{let u=".bones["+e[h].name+"]";n(me,u+".position",f,"pos",i),n(Q0,u+".quaternion",f,"rot",i),n(me,u+".scale",f,"scl",i)}}return i.length===0?null:new this(r,a,i,o)}resetDuration(){let A=this.tracks,e=0;for(let n=0,i=A.length;n!==i;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].trim(0,this.duration);return this}validate(){let A=!0;for(let e=0;e<this.tracks.length;e++)A=A&&this.tracks[e].validate();return A}optimize(){for(let A=0;A<this.tracks.length;A++)this.tracks[A].optimize();return this}clone(){let A=[];for(let e=0;e<this.tracks.length;e++)A.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,A,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Al(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ge;case"vector":case"vector2":case"vector3":case"vector4":return me;case"color":return G3;case"quaternion":return Q0;case"bool":case"boolean":return $2;case"string":return A0}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function el(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let A=Al(t.type);if(t.times===void 0){let e=[],n=[];s1.flattenJSON(t.keys,e,n,"value"),t.times=e,t.values=n}return A.parse!==void 0?A.parse(t):new A(t.name,t.times,t.values,t.interpolation)}var Be={enabled:!1,files:{},add:function(t,A){this.enabled!==!1&&(this.files[t]=A)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},L4=class{constructor(A,e,n){let i=this,r=!1,s=0,o=0,a,c=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=n,this.itemStart=function(l){o++,r===!1&&i.onStart!==void 0&&i.onStart(l,s,o),r=!0},this.itemEnd=function(l){s++,i.onProgress!==void 0&&i.onProgress(l,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,f=c.length;h<f;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null}}},tl=new L4,g2=class{constructor(A){this.manager=A!==void 0?A:tl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let n=this;return new Promise(function(i,r){n.load(A,i,e,r)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}},i2={},H4=class extends g2{constructor(A){super(A)}load(A,e,n,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=Be.get(A);if(s!==void 0)return r.manager.itemStart(A),setTimeout(function(){e&&e(s),r.manager.itemEnd(A)},0),s;if(i2[A]!==void 0){i2[A].push({onLoad:e,onProgress:n,onError:i});return}let o=/^data:(.*?)(;base64)?,(.*)$/,a=A.match(o),c;if(a){let l=a[1],h=!!a[2],f=a[3];f=decodeURIComponent(f),h&&(f=atob(f));try{let u,p=(this.responseType||"").toLowerCase();switch(p){case"arraybuffer":case"blob":let m=new Uint8Array(f.length);for(let g=0;g<f.length;g++)m[g]=f.charCodeAt(g);p==="blob"?u=new Blob([m.buffer],{type:l}):u=m.buffer;break;case"document":u=new DOMParser().parseFromString(f,l);break;case"json":u=JSON.parse(f);break;default:u=f;break}setTimeout(function(){e&&e(u),r.manager.itemEnd(A)},0)}catch(u){setTimeout(function(){i&&i(u),r.manager.itemError(A),r.manager.itemEnd(A)},0)}}else{i2[A]=[],i2[A].push({onLoad:e,onProgress:n,onError:i}),c=new XMLHttpRequest,c.open("GET",A,!0),c.addEventListener("load",function(l){let h=this.response,f=i2[A];if(delete i2[A],this.status===200||this.status===0){this.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),Be.add(A,h);for(let u=0,p=f.length;u<p;u++){let m=f[u];m.onLoad&&m.onLoad(h)}r.manager.itemEnd(A)}else{for(let u=0,p=f.length;u<p;u++){let m=f[u];m.onError&&m.onError(l)}r.manager.itemError(A),r.manager.itemEnd(A)}},!1),c.addEventListener("progress",function(l){let h=i2[A];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onProgress&&p.onProgress(l)}},!1),c.addEventListener("error",function(l){let h=i2[A];delete i2[A];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}r.manager.itemError(A),r.manager.itemEnd(A)},!1),c.addEventListener("abort",function(l){let h=i2[A];delete i2[A];for(let f=0,u=h.length;f<u;f++){let p=h[f];p.onError&&p.onError(l)}r.manager.itemError(A),r.manager.itemEnd(A)},!1),this.responseType!==void 0&&(c.responseType=this.responseType),this.withCredentials!==void 0&&(c.withCredentials=this.withCredentials),c.overrideMimeType&&c.overrideMimeType(this.mimeType!==void 0?this.mimeType:"text/plain");for(let l in this.requestHeader)c.setRequestHeader(l,this.requestHeader[l]);c.send(null)}return r.manager.itemStart(A),c}setResponseType(A){return this.responseType=A,this}setMimeType(A){return this.mimeType=A,this}};var H3=class extends g2{constructor(A){super(A)}load(A,e,n,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=Be.get(A);if(s!==void 0)return r.manager.itemStart(A),setTimeout(function(){e&&e(s),r.manager.itemEnd(A)},0),s;let o=document.createElementNS("http://www.w3.org/1999/xhtml","img");function a(){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1),Be.add(A,this),e&&e(this),r.manager.itemEnd(A)}function c(l){o.removeEventListener("load",a,!1),o.removeEventListener("error",c,!1),i&&i(l),r.manager.itemError(A),r.manager.itemEnd(A)}return o.addEventListener("load",a,!1),o.addEventListener("error",c,!1),A.substr(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(A),o.src=A,o}},N4=class extends g2{constructor(A){super(A)}load(A,e,n,i){let r=new ce,s=new H3(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let o=0;function a(c){s.load(A[c],function(l){r.images[c]=l,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<A.length;++c)a(c);return r}};var k4=class extends g2{constructor(A){super(A)}load(A,e,n,i){let r=new _1,s=new H3(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(A,function(o){r.image=o;let a=A.search(/\.jpe?g($|\?)/i)>0||A.search(/^data\:image\/jpeg/)===0;r.format=a?E0:R1,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},z1=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,e){let n=this.getUtoTmapping(A);return this.getPoint(n,e)}getPoints(A=5){let e=[];for(let n=0;n<=A;n++)e.push(this.getPoint(n/A));return e}getSpacedPoints(A=5){let e=[];for(let n=0;n<=A;n++)e.push(this.getPointAt(n/A));return e}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let s=1;s<=A;s++)n=this.getPoint(s/A),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,e){let n=this.getLengths(),i=0,r=n.length,s;e?s=e:s=A*n[r-1];let o=0,a=r-1,c;for(;o<=a;)if(i=Math.floor(o+(a-o)/2),c=n[i]-s,c<0)o=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,n[i]===s)return i/(r-1);let l=n[i],f=n[i+1]-l,u=(s-l)/f;return(i+u)/(r-1)}getTangent(A,e){let i=A-1e-4,r=A+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),o=this.getPoint(r),a=e||(s.isVector2?new Z:new x);return a.copy(o).sub(s).normalize(),a}getTangentAt(A,e){let n=this.getUtoTmapping(A);return this.getTangent(n,e)}computeFrenetFrames(A,e){let n=new x,i=[],r=[],s=[],o=new x,a=new uA;for(let u=0;u<=A;u++){let p=u/A;i[u]=this.getTangentAt(p,new x),i[u].normalize()}r[0]=new x,s[0]=new x;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);l<=c&&(c=l,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),s[0].crossVectors(i[0],r[0]);for(let u=1;u<=A;u++){if(r[u]=r[u-1].clone(),s[u]=s[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(k1(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(a.makeRotationAxis(o,p))}s[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(k1(r[0].dot(r[A]),-1,1));u/=A,i[0].dot(o.crossVectors(r[0],r[A]))>0&&(u=-u);for(let p=1;p<=A;p++)r[p].applyMatrix4(a.makeRotationAxis(i[p],u*p)),s[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}},Ee=class extends z1{constructor(A=0,e=0,n=1,i=1,r=0,s=Math.PI*2,o=!1,a=0){super(),this.type="EllipseCurve",this.aX=A,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=a}getPoint(A,e){let n=e||new Z,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(s?r=0:r=i),this.aClockwise===!0&&!s&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+A*r,a=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=a-this.aX,u=c-this.aY;a=f*l-u*h+this.aX,c=f*h+u*l+this.aY}return n.set(a,c)}copy(A){return super.copy(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}toJSON(){let A=super.toJSON();return A.aX=this.aX,A.aY=this.aY,A.xRadius=this.xRadius,A.yRadius=this.yRadius,A.aStartAngle=this.aStartAngle,A.aEndAngle=this.aEndAngle,A.aClockwise=this.aClockwise,A.aRotation=this.aRotation,A}fromJSON(A){return super.fromJSON(A),this.aX=A.aX,this.aY=A.aY,this.xRadius=A.xRadius,this.yRadius=A.yRadius,this.aStartAngle=A.aStartAngle,this.aEndAngle=A.aEndAngle,this.aClockwise=A.aClockwise,this.aRotation=A.aRotation,this}};Ee.prototype.isEllipseCurve=!0;var N3=class extends Ee{constructor(A,e,n,i,r,s){super(A,e,n,n,i,r,s),this.type="ArcCurve"}};N3.prototype.isArcCurve=!0;function Q5(){let t=0,A=0,e=0,n=0;function i(r,s,o,a){t=r,A=o,e=-3*r+3*s-2*o-a,n=2*r-2*s+o+a}return{initCatmullRom:function(r,s,o,a,c){i(s,o,c*(o-r),c*(a-s))},initNonuniformCatmullRom:function(r,s,o,a,c,l,h){let f=(s-r)/c-(o-r)/(c+l)+(o-s)/l,u=(o-s)/l-(a-s)/(l+h)+(a-o)/h;f*=l,u*=l,i(s,o,f,u)},calc:function(r){let s=r*r,o=s*r;return t+A*r+e*s+n*o}}}var f3=new x,t4=new Q5,n4=new Q5,i4=new Q5,k3=class extends z1{constructor(A=[],e=!1,n="centripetal",i=.5){super(),this.type="CatmullRomCurve3",this.points=A,this.closed=e,this.curveType=n,this.tension=i}getPoint(A,e=new x){let n=e,i=this.points,r=i.length,s=(r-(this.closed?0:1))*A,o=Math.floor(s),a=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:a===0&&o===r-1&&(o=r-2,a=1);let c,l;this.closed||o>0?c=i[(o-1)%r]:(f3.subVectors(i[0],i[1]).add(i[0]),c=f3);let h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?l=i[(o+2)%r]:(f3.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=f3),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(f),u),B=Math.pow(f.distanceToSquared(l),u);m<1e-4&&(m=1),p<1e-4&&(p=m),B<1e-4&&(B=m),t4.initNonuniformCatmullRom(c.x,h.x,f.x,l.x,p,m,B),n4.initNonuniformCatmullRom(c.y,h.y,f.y,l.y,p,m,B),i4.initNonuniformCatmullRom(c.z,h.z,f.z,l.z,p,m,B)}else this.curveType==="catmullrom"&&(t4.initCatmullRom(c.x,h.x,f.x,l.x,this.tension),n4.initCatmullRom(c.y,h.y,f.y,l.y,this.tension),i4.initCatmullRom(c.z,h.z,f.z,l.z,this.tension));return n.set(t4.calc(a),n4.calc(a),i4.calc(a)),n}copy(A){super.copy(A),this.points=[];for(let e=0,n=A.points.length;e<n;e++){let i=A.points[e];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,n=A.points.length;e<n;e++){let i=A.points[e];this.points.push(new x().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};k3.prototype.isCatmullRomCurve3=!0;function Rn(t,A,e,n,i){let r=(n-A)*.5,s=(i-e)*.5,o=t*t,a=t*o;return(2*e-2*n+r+s)*a+(-3*e+3*n-2*r-s)*o+r*t+e}function nl(t,A){let e=1-t;return e*e*A}function il(t,A){return 2*(1-t)*t*A}function rl(t,A){return t*t*A}function et(t,A,e,n){return nl(t,A)+il(t,e)+rl(t,n)}function sl(t,A){let e=1-t;return e*e*e*A}function ol(t,A){let e=1-t;return 3*e*e*t*A}function al(t,A){return 3*(1-t)*t*t*A}function cl(t,A){return t*t*t*A}function tt(t,A,e,n,i){return sl(t,A)+ol(t,e)+al(t,n)+cl(t,i)}var gt=class extends z1{constructor(A=new Z,e=new Z,n=new Z,i=new Z){super(),this.type="CubicBezierCurve",this.v0=A,this.v1=e,this.v2=n,this.v3=i}getPoint(A,e=new Z){let n=e,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(tt(A,i.x,r.x,s.x,o.x),tt(A,i.y,r.y,s.y,o.y)),n}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}};gt.prototype.isCubicBezierCurve=!0;var Y3=class extends z1{constructor(A=new x,e=new x,n=new x,i=new x){super(),this.type="CubicBezierCurve3",this.v0=A,this.v1=e,this.v2=n,this.v3=i}getPoint(A,e=new x){let n=e,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(tt(A,i.x,r.x,s.x,o.x),tt(A,i.y,r.y,s.y,o.y),tt(A,i.z,r.z,s.z,o.z)),n}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this.v3.copy(A.v3),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A.v3=this.v3.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this.v3.fromArray(A.v3),this}};Y3.prototype.isCubicBezierCurve3=!0;var we=class extends z1{constructor(A=new Z,e=new Z){super(),this.type="LineCurve",this.v1=A,this.v2=e}getPoint(A,e=new Z){let n=e;return A===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(A).add(this.v1)),n}getPointAt(A,e){return this.getPoint(A,e)}getTangent(A,e){let n=e||new Z;return n.copy(this.v2).sub(this.v1).normalize(),n}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}};we.prototype.isLineCurve=!0;var Y4=class extends z1{constructor(A=new x,e=new x){super(),this.type="LineCurve3",this.isLineCurve3=!0,this.v1=A,this.v2=e}getPoint(A,e=new x){let n=e;return A===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(A).add(this.v1)),n}getPointAt(A,e){return this.getPoint(A,e)}copy(A){return super.copy(A),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}},mt=class extends z1{constructor(A=new Z,e=new Z,n=new Z){super(),this.type="QuadraticBezierCurve",this.v0=A,this.v1=e,this.v2=n}getPoint(A,e=new Z){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(et(A,i.x,r.x,s.x),et(A,i.y,r.y,s.y)),n}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}};mt.prototype.isQuadraticBezierCurve=!0;var z3=class extends z1{constructor(A=new x,e=new x,n=new x){super(),this.type="QuadraticBezierCurve3",this.v0=A,this.v1=e,this.v2=n}getPoint(A,e=new x){let n=e,i=this.v0,r=this.v1,s=this.v2;return n.set(et(A,i.x,r.x,s.x),et(A,i.y,r.y,s.y),et(A,i.z,r.z,s.z)),n}copy(A){return super.copy(A),this.v0.copy(A.v0),this.v1.copy(A.v1),this.v2.copy(A.v2),this}toJSON(){let A=super.toJSON();return A.v0=this.v0.toArray(),A.v1=this.v1.toArray(),A.v2=this.v2.toArray(),A}fromJSON(A){return super.fromJSON(A),this.v0.fromArray(A.v0),this.v1.fromArray(A.v1),this.v2.fromArray(A.v2),this}};z3.prototype.isQuadraticBezierCurve3=!0;var Bt=class extends z1{constructor(A=[]){super(),this.type="SplineCurve",this.points=A}getPoint(A,e=new Z){let n=e,i=this.points,r=(i.length-1)*A,s=Math.floor(r),o=r-s,a=i[s===0?s:s-1],c=i[s],l=i[s>i.length-2?i.length-1:s+1],h=i[s>i.length-3?i.length-1:s+2];return n.set(Rn(o,a.x,c.x,l.x,h.x),Rn(o,a.y,c.y,l.y,h.y)),n}copy(A){super.copy(A),this.points=[];for(let e=0,n=A.points.length;e<n;e++){let i=A.points[e];this.points.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];A.points.push(i.toArray())}return A}fromJSON(A){super.fromJSON(A),this.points=[];for(let e=0,n=A.points.length;e<n;e++){let i=A.points[e];this.points.push(new Z().fromArray(i))}return this}};Bt.prototype.isSplineCurve=!0;var ll=Object.freeze({__proto__:null,ArcCurve:N3,CatmullRomCurve3:k3,CubicBezierCurve:gt,CubicBezierCurve3:Y3,EllipseCurve:Ee,LineCurve:we,LineCurve3:Y4,QuadraticBezierCurve:mt,QuadraticBezierCurve3:z3,SplineCurve:Bt}),z4=class extends z1{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(A){this.curves.push(A)}closePath(){let A=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);A.equals(e)||this.curves.push(new we(e,A))}getPoint(A){let e=A*this.getLength(),n=this.getCurveLengths(),i=0;for(;i<n.length;){if(n[i]>=e){let r=n[i]-e,s=this.curves[i],o=s.getLength(),a=o===0?0:1-r/o;return s.getPointAt(a)}i++}return null}getLength(){let A=this.getCurveLengths();return A[A.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let A=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),A.push(e);return this.cacheLengths=A,A}getSpacedPoints(A=40){let e=[];for(let n=0;n<=A;n++)e.push(this.getPoint(n/A));return this.autoClose&&e.push(e[0]),e}getPoints(A=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],o=s&&s.isEllipseCurve?A*2:s&&(s.isLineCurve||s.isLineCurve3)?1:s&&s.isSplineCurve?A*s.points.length:A,a=s.getPoints(o);for(let c=0;c<a.length;c++){let l=a[c];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(A){super.copy(A),this.curves=[];for(let e=0,n=A.curves.length;e<n;e++){let i=A.curves[e];this.curves.push(i.clone())}return this.autoClose=A.autoClose,this}toJSON(){let A=super.toJSON();A.autoClose=this.autoClose,A.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];A.curves.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.autoClose=A.autoClose,this.curves=[];for(let e=0,n=A.curves.length;e<n;e++){let i=A.curves[e];this.curves.push(new ll[i.type]().fromJSON(i))}return this}},xe=class extends z4{constructor(A){super(),this.type="Path",this.currentPoint=new Z,A&&this.setFromPoints(A)}setFromPoints(A){this.moveTo(A[0].x,A[0].y);for(let e=1,n=A.length;e<n;e++)this.lineTo(A[e].x,A[e].y);return this}moveTo(A,e){return this.currentPoint.set(A,e),this}lineTo(A,e){let n=new we(this.currentPoint.clone(),new Z(A,e));return this.curves.push(n),this.currentPoint.set(A,e),this}quadraticCurveTo(A,e,n,i){let r=new mt(this.currentPoint.clone(),new Z(A,e),new Z(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(A,e,n,i,r,s){let o=new gt(this.currentPoint.clone(),new Z(A,e),new Z(n,i),new Z(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(A){let e=[this.currentPoint.clone()].concat(A),n=new Bt(e);return this.curves.push(n),this.currentPoint.copy(A[A.length-1]),this}arc(A,e,n,i,r,s){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(A+o,e+a,n,i,r,s),this}absarc(A,e,n,i,r,s){return this.absellipse(A,e,n,n,i,r,s),this}ellipse(A,e,n,i,r,s,o,a){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(A+c,e+l,n,i,r,s,o,a),this}absellipse(A,e,n,i,r,s,o,a){let c=new Ee(A,e,n,i,r,s,o,a);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(A){return super.copy(A),this.currentPoint.copy(A.currentPoint),this}toJSON(){let A=super.toJSON();return A.currentPoint=this.currentPoint.toArray(),A}fromJSON(A){return super.fromJSON(A),this.currentPoint.fromArray(A.currentPoint),this}},J2=class extends xe{constructor(A){super(A),this.uuid=s2(),this.type="Shape",this.holes=[]}getPointsHoles(A){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(A);return e}extractPoints(A){return{shape:this.getPoints(A),holes:this.getPointsHoles(A)}}copy(A){super.copy(A),this.holes=[];for(let e=0,n=A.holes.length;e<n;e++){let i=A.holes[e];this.holes.push(i.clone())}return this}toJSON(){let A=super.toJSON();A.uuid=this.uuid,A.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];A.holes.push(i.toJSON())}return A}fromJSON(A){super.fromJSON(A),this.uuid=A.uuid,this.holes=[];for(let e=0,n=A.holes.length;e<n;e++){let i=A.holes[e];this.holes.push(new xe().fromJSON(i))}return this}},$1=class extends jA{constructor(A,e=1){super(),this.type="Light",this.color=new cA(A),this.intensity=e}dispose(){}copy(A){return super.copy(A),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let e=super.toJSON(A);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};$1.prototype.isLight=!0;var ve=class extends $1{constructor(A,e,n){super(A,n),this.type="HemisphereLight",this.position.copy(jA.DefaultUp),this.updateMatrix(),this.groundColor=new cA(e)}copy(A){return $1.prototype.copy.call(this,A),this.groundColor.copy(A.groundColor),this}};ve.prototype.isHemisphereLight=!0;var Gn=new uA,Ln=new x,Hn=new x,Et=class{constructor(A){this.camera=A,this.bias=0,this.normalBias=0,this.radius=1,this.mapSize=new Z(512,512),this.map=null,this.mapPass=null,this.matrix=new uA,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new le,this._frameExtents=new Z(1,1),this._viewportCount=1,this._viewports=[new WA(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let e=this.camera,n=this.matrix;Ln.setFromMatrixPosition(A.matrixWorld),e.position.copy(Ln),Hn.setFromMatrixPosition(A.target.matrixWorld),e.lookAt(Hn),e.updateMatrixWorld(),Gn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gn),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(e.projectionMatrix),n.multiply(e.matrixWorldInverse)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}},V3=class extends Et{constructor(){super(new Q1(50,1,.5,500)),this.focus=1}updateMatrices(A){let e=this.camera,n=c4*2*A.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=A.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(A)}copy(A){return super.copy(A),this.focus=A.focus,this}};V3.prototype.isSpotLightShadow=!0;var V4=class extends $1{constructor(A,e,n=0,i=Math.PI/3,r=0,s=1){super(A,e),this.type="SpotLight",this.position.copy(jA.DefaultUp),this.updateMatrix(),this.target=new jA,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.shadow=new V3}get power(){return this.intensity*Math.PI}set power(A){this.intensity=A/Math.PI}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.distance=A.distance,this.angle=A.angle,this.penumbra=A.penumbra,this.decay=A.decay,this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};V4.prototype.isSpotLight=!0;var Nn=new uA,Je=new x,r4=new x,O3=class extends Et{constructor(){super(new Q1(90,1,.5,500)),this._frameExtents=new Z(4,2),this._viewportCount=6,this._viewports=[new WA(2,1,1,1),new WA(0,1,1,1),new WA(3,1,1,1),new WA(1,1,1,1),new WA(3,0,1,1),new WA(1,0,1,1)],this._cubeDirections=[new x(1,0,0),new x(-1,0,0),new x(0,0,1),new x(0,0,-1),new x(0,1,0),new x(0,-1,0)],this._cubeUps=[new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,1,0),new x(0,0,1),new x(0,0,-1)]}updateMatrices(A,e=0){let n=this.camera,i=this.matrix,r=A.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Je.setFromMatrixPosition(A.matrixWorld),n.position.copy(Je),r4.copy(n.position),r4.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(r4),n.updateMatrixWorld(),i.makeTranslation(-Je.x,-Je.y,-Je.z),Nn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nn)}};O3.prototype.isPointLightShadow=!0;var wt=class extends $1{constructor(A,e,n=0,i=1){super(A,e),this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new O3}get power(){return this.intensity*4*Math.PI}set power(A){this.intensity=A/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.distance=A.distance,this.decay=A.decay,this.shadow=A.shadow.clone(),this}};wt.prototype.isPointLight=!0;var W3=class extends st{constructor(A=-1,e=1,n=1,i=-1,r=.1,s=2e3){super(),this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-A,s=n+A,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=l*this.view.offsetY,a=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,a,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};W3.prototype.isOrthographicCamera=!0;var J3=class extends Et{constructor(){super(new W3(-5,5,5,-5,.5,500))}};J3.prototype.isDirectionalLightShadow=!0;var ye=class extends $1{constructor(A,e){super(A,e),this.type="DirectionalLight",this.position.copy(jA.DefaultUp),this.updateMatrix(),this.target=new jA,this.shadow=new J3}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};ye.prototype.isDirectionalLight=!0;var O4=class extends $1{constructor(A,e){super(A,e),this.type="AmbientLight"}};O4.prototype.isAmbientLight=!0;var W4=class extends $1{constructor(A,e,n=10,i=10){super(A,e),this.type="RectAreaLight",this.width=n,this.height=i}copy(A){return super.copy(A),this.width=A.width,this.height=A.height,this}toJSON(A){let e=super.toJSON(A);return e.object.width=this.width,e.object.height=this.height,e}};W4.prototype.isRectAreaLight=!0;var Z3=class{constructor(){this.coefficients=[];for(let A=0;A<9;A++)this.coefficients.push(new x)}set(A){for(let e=0;e<9;e++)this.coefficients[e].copy(A[e]);return this}zero(){for(let A=0;A<9;A++)this.coefficients[A].set(0,0,0);return this}getAt(A,e){let n=A.x,i=A.y,r=A.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.282095),e.addScaledVector(s[1],.488603*i),e.addScaledVector(s[2],.488603*r),e.addScaledVector(s[3],.488603*n),e.addScaledVector(s[4],1.092548*(n*i)),e.addScaledVector(s[5],1.092548*(i*r)),e.addScaledVector(s[6],.315392*(3*r*r-1)),e.addScaledVector(s[7],1.092548*(n*r)),e.addScaledVector(s[8],.546274*(n*n-i*i)),e}getIrradianceAt(A,e){let n=A.x,i=A.y,r=A.z,s=this.coefficients;return e.copy(s[0]).multiplyScalar(.886227),e.addScaledVector(s[1],2*.511664*i),e.addScaledVector(s[2],2*.511664*r),e.addScaledVector(s[3],2*.511664*n),e.addScaledVector(s[4],2*.429043*n*i),e.addScaledVector(s[5],2*.429043*i*r),e.addScaledVector(s[6],.743125*r*r-.247708),e.addScaledVector(s[7],2*.429043*n*r),e.addScaledVector(s[8],.429043*(n*n-i*i)),e}add(A){for(let e=0;e<9;e++)this.coefficients[e].add(A.coefficients[e]);return this}addScaledSH(A,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(A.coefficients[n],e);return this}scale(A){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(A);return this}lerp(A,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(A.coefficients[n],e);return this}equals(A){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(A.coefficients[e]))return!1;return!0}copy(A){return this.set(A.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(A,e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(A,e+i*3);return this}toArray(A=[],e=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(A,e+i*3);return A}static getBasisAt(A,e){let n=A.x,i=A.y,r=A.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}};Z3.prototype.isSphericalHarmonics3=!0;var xt=class extends $1{constructor(A=new Z3,e=1){super(void 0,e),this.sh=A}copy(A){return super.copy(A),this.sh.copy(A.sh),this}fromJSON(A){return this.intensity=A.intensity,this.sh.fromArray(A.sh),this}toJSON(A){let e=super.toJSON(A);return e.object.sh=this.sh.toArray(),e}};xt.prototype.isLightProbe=!0;var J4=class{static decodeText(A){if(typeof TextDecoder<"u")return new TextDecoder().decode(A);let e="";for(let n=0,i=A.length;n<i;n++)e+=String.fromCharCode(A[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(A){let e=A.lastIndexOf("/");return e===-1?"./":A.substr(0,e+1)}},Z4=class extends YA{constructor(){super(),this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(A){return super.copy(A),this.instanceCount=A.instanceCount,this}clone(){return new this.constructor().copy(this)}toJSON(){let A=super.toJSON(this);return A.instanceCount=this.instanceCount,A.isInstancedBufferGeometry=!0,A}};Z4.prototype.isInstancedBufferGeometry=!0;var X4=class extends VA{constructor(A,e,n,i){typeof n=="number"&&(i=n,n=!1,console.error("THREE.InstancedBufferAttribute: The constructor now expects normalized as the third argument.")),super(A,e,n),this.meshPerAttribute=i||1}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}};X4.prototype.isInstancedBufferAttribute=!0;var j4=class extends g2{constructor(A){super(A),typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(A){return this.options=A,this}load(A,e,n,i){A===void 0&&(A=""),this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let r=this,s=Be.get(A);if(s!==void 0)return r.manager.itemStart(A),setTimeout(function(){e&&e(s),r.manager.itemEnd(A)},0),s;let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,fetch(A,o).then(function(a){return a.blob()}).then(function(a){return createImageBitmap(a,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(a){Be.add(A,a),e&&e(a),r.manager.itemEnd(A)}).catch(function(a){i&&i(a),r.manager.itemError(A),r.manager.itemEnd(A)}),r.manager.itemStart(A)}};j4.prototype.isImageBitmapLoader=!0;var K4=class{constructor(){this.type="ShapePath",this.color=new cA,this.subPaths=[],this.currentPath=null}moveTo(A,e){return this.currentPath=new xe,this.subPaths.push(this.currentPath),this.currentPath.moveTo(A,e),this}lineTo(A,e){return this.currentPath.lineTo(A,e),this}quadraticCurveTo(A,e,n,i){return this.currentPath.quadraticCurveTo(A,e,n,i),this}bezierCurveTo(A,e,n,i,r,s){return this.currentPath.bezierCurveTo(A,e,n,i,r,s),this}splineThru(A){return this.currentPath.splineThru(A),this}toShapes(A,e){function n(d){let w=[];for(let y=0,M=d.length;y<M;y++){let E=d[y],_=new J2;_.curves=E.curves,w.push(_)}return w}function i(d,w){let y=w.length,M=!1;for(let E=y-1,_=0;_<y;E=_++){let F=w[E],U=w[_],L=U.x-F.x,k=U.y-F.y;if(Math.abs(k)>Number.EPSILON){if(k<0&&(F=w[_],L=-L,U=w[E],k=-k),d.y<F.y||d.y>U.y)continue;if(d.y===F.y){if(d.x===F.x)return!0}else{let R=k*(d.x-F.x)-L*(d.y-F.y);if(R===0)return!0;if(R<0)continue;M=!M}}else{if(d.y!==F.y)continue;if(U.x<=d.x&&d.x<=F.x||F.x<=d.x&&d.x<=U.x)return!0}}return M}let r=P2.isClockWise,s=this.subPaths;if(s.length===0)return[];if(e===!0)return n(s);let o,a,c,l=[];if(s.length===1)return a=s[0],c=new J2,c.curves=a.curves,l.push(c),l;let h=!r(s[0].getPoints());h=A?!h:h;let f=[],u=[],p=[],m=0,B;u[m]=void 0,p[m]=[];for(let d=0,w=s.length;d<w;d++)a=s[d],B=a.getPoints(),o=r(B),o=A?!o:o,o?(!h&&u[m]&&m++,u[m]={s:new J2,p:B},u[m].s.curves=a.curves,h&&m++,p[m]=[]):p[m].push({h:a,p:B[0]});if(!u[0])return n(s);if(u.length>1){let d=!1,w=[];for(let y=0,M=u.length;y<M;y++)f[y]=[];for(let y=0,M=u.length;y<M;y++){let E=p[y];for(let _=0;_<E.length;_++){let F=E[_],U=!0;for(let L=0;L<u.length;L++)i(F.p,u[L].p)&&(y!==L&&w.push({froms:y,tos:L,hole:_}),U?(U=!1,f[L].push(F)):d=!0);U&&f[y].push(F)}}w.length>0&&(d||(p=f))}let g;for(let d=0,w=u.length;d<w;d++){c=u[d].s,l.push(c),g=p[d];for(let y=0,M=g.length;y<M;y++)c.holes.push(g[y].h)}return l}},q4=class{constructor(A){this.type="Font",this.data=A}generateShapes(A,e=100){let n=[],i=hl(A,e,this.data);for(let r=0,s=i.length;r<s;r++)Array.prototype.push.apply(n,i[r].toShapes());return n}};function hl(t,A,e){let n=Array.from(t),i=A/e.resolution,r=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*i,s=[],o=0,a=0;for(let c=0;c<n.length;c++){let l=n[c];if(l===`
`)o=0,a-=r;else{let h=fl(l,i,o,a,e);o+=h.offsetX,s.push(h.path)}}return s}function fl(t,A,e,n,i){let r=i.glyphs[t]||i.glyphs["?"];if(!r){console.error('THREE.Font: character "'+t+'" does not exists in font family '+i.familyName+".");return}let s=new K4,o,a,c,l,h,f,u,p;if(r.o){let m=r._cachedOutline||(r._cachedOutline=r.o.split(" "));for(let B=0,g=m.length;B<g;)switch(m[B++]){case"m":o=m[B++]*A+e,a=m[B++]*A+n,s.moveTo(o,a);break;case"l":o=m[B++]*A+e,a=m[B++]*A+n,s.lineTo(o,a);break;case"q":c=m[B++]*A+e,l=m[B++]*A+n,h=m[B++]*A+e,f=m[B++]*A+n,s.quadraticCurveTo(h,f,c,l);break;case"b":c=m[B++]*A+e,l=m[B++]*A+n,h=m[B++]*A+e,f=m[B++]*A+n,u=m[B++]*A+e,p=m[B++]*A+n,s.bezierCurveTo(h,f,u,p,c,l);break}}return{offsetX:r.ha*A,path:s}}q4.prototype.isFont=!0;var u3,ul={getContext:function(){return u3===void 0&&(u3=new(window.AudioContext||window.webkitAudioContext)),u3},setContext:function(t){u3=t}},$4=class extends g2{constructor(A){super(A)}load(A,e,n,i){let r=this,s=new H4(this.manager);s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(A,function(o){try{let a=o.slice(0);ul.getContext().decodeAudioData(a,function(l){e(l)})}catch(a){i?i(a):console.error(a),r.manager.itemError(A)}},n,i)}},A5=class extends xt{constructor(A,e,n=1){super(void 0,n);let i=new cA().set(A),r=new cA().set(e),s=new x(i.r,i.g,i.b),o=new x(r.r,r.g,r.b),a=Math.sqrt(Math.PI),c=a*Math.sqrt(.75);this.sh.coefficients[0].copy(s).add(o).multiplyScalar(a),this.sh.coefficients[1].copy(s).sub(o).multiplyScalar(c)}};A5.prototype.isHemisphereLightProbe=!0;var e5=class extends xt{constructor(A,e=1){super(void 0,e);let n=new cA().set(A);this.sh.coefficients[0].set(n.r,n.g,n.b).multiplyScalar(2*Math.sqrt(Math.PI))}};e5.prototype.isAmbientLightProbe=!0;var t5=class extends jA{constructor(A){super(),this.type="Audio",this.listener=A,this.context=A.context,this.gain=this.context.createGain(),this.gain.connect(A.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(A){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=A,this.connect(),this}setMediaElementSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(A),this.connect(),this}setMediaStreamSource(A){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(A),this.connect(),this}setBuffer(A){return this.buffer=A,this.sourceType="buffer",this.autoplay&&this.play(),this}play(A=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+A;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source.stop(),this.source.onended=null,this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let A=1,e=this.filters.length;A<e;A++)this.filters[A-1].connect(this.filters[A]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let A=1,e=this.filters.length;A<e;A++)this.filters[A-1].disconnect(this.filters[A]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(A){return A||(A=[]),this._connected===!0?(this.disconnect(),this.filters=A.slice(),this.connect()):this.filters=A.slice(),this}setDetune(A){if(this.detune=A,this.source.detune!==void 0)return this.isPlaying===!0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(A){return this.setFilters(A?[A]:[])}setPlaybackRate(A){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=A,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(A){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=A,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(A){return this.loopStart=A,this}setLoopEnd(A){return this.loopEnd=A,this}getVolume(){return this.gain.gain.value}setVolume(A){return this.gain.gain.setTargetAtTime(A,this.context.currentTime,.01),this}};var n5=class{constructor(A,e=2048){this.analyser=A.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),A.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let A=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)A+=e[n];return A/e.length}},i5=class{constructor(A,e,n){this.binding=A,this.valueSize=n;let i,r,s;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(A,e){let n=this.buffer,i=this.valueSize,r=A*i+i,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[r+o]=n[o];s=e}else{s+=e;let o=e/s;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(A){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,A,n),this.cumulativeWeightAdditive+=A}apply(A){let e=this.valueSize,n=this.buffer,i=A*e+e,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let a=e*this._origIndex;this._mixBufferRegion(n,i,a,1-r,e)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let a=e,c=e+e;a!==c;++a)if(n[a]!==n[a+e]){o.setValue(n,i);break}}saveOriginalState(){let A=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;A.getValue(e,i);for(let r=n,s=i;r!==s;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let A=this.valueSize*3;this.binding.setValue(this.buffer,A)}_setAdditiveIdentityNumeric(){let A=this._addIndex*this.valueSize,e=A+this.valueSize;for(let n=A;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let A=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[A+n]}_select(A,e,n,i,r){if(i>=.5)for(let s=0;s!==r;++s)A[e+s]=A[n+s]}_slerp(A,e,n,i){E1.slerpFlat(A,e,A,e,A,n,i)}_slerpAdditive(A,e,n,i,r){let s=this._workIndex*r;E1.multiplyQuaternionsFlat(A,s,A,e,A,n),E1.slerpFlat(A,e,A,e,A,s,i)}_lerp(A,e,n,i,r){let s=1-i;for(let o=0;o!==r;++o){let a=e+o;A[a]=A[a]*s+A[n+o]*i}}_lerpAdditive(A,e,n,i,r){for(let s=0;s!==r;++s){let o=e+s;A[o]=A[o]+A[n+s]*i}}},M5="\\[\\]\\.:\\/",dl=new RegExp("["+M5+"]","g"),C5="[^"+M5+"]",pl="[^"+M5.replace("\\.","")+"]",gl=/((?:WC+[\/:])*)/.source.replace("WC",C5),ml=/(WCOD+)?/.source.replace("WCOD",pl),Bl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",C5),El=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",C5),wl=new RegExp("^"+gl+ml+Bl+El+"$"),xl=["material","materials","bones"],r5=class{constructor(A,e,n){let i=n||qA.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(A,e)}setValue(A,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=A.length;e!==n;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=A.length;e!==n;++e)A[e].unbind()}},qA=class t{constructor(A,e,n){this.path=e,this.parsedPath=n||t.parseTrackName(e),this.node=t.findNode(A,this.parsedPath.nodeName)||A,this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,n){return A&&A.isAnimationObjectGroup?new t.Composite(A,e,n):new t(A,e,n)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(dl,"")}static parseTrackName(A){let e=wl.exec(A);if(!e)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xl.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return n}static findNode(A,e){if(!e||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let n=A.skeleton.getBoneByName(e);if(n!==void 0)return n}if(A.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.node[this.propertyName]}_getValue_array(A,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)A[e++]=n[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(A||(A=t.findNode(this.rootNode,e.nodeName)||this.rootNode,this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let l=0;l<A.length;l++)if(A[l].name===c){c=l;break}break;default:if(A[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[n]}if(c!==void 0){if(A[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[c]}}let s=A[i];if(s===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",A);return}let o=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(A.geometry.isBufferGeometry){if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[r]!==void 0&&(r=A.morphTargetDictionary[r])}else{console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences on THREE.Geometry. Use THREE.BufferGeometry instead.",this);return}}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(a=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qA.Composite=r5;qA.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qA.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qA.prototype.GetterByBindingType=[qA.prototype._getValue_direct,qA.prototype._getValue_array,qA.prototype._getValue_arrayElement,qA.prototype._getValue_toArray];qA.prototype.SetterByBindingTypeAndVersioning=[[qA.prototype._setValue_direct,qA.prototype._setValue_direct_setNeedsUpdate,qA.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qA.prototype._setValue_array,qA.prototype._setValue_array_setNeedsUpdate,qA.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qA.prototype._setValue_arrayElement,qA.prototype._setValue_arrayElement_setNeedsUpdate,qA.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qA.prototype._setValue_fromArray,qA.prototype._setValue_fromArray_setNeedsUpdate,qA.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s5=class{constructor(){this.uuid=s2(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let A={};this._indicesByUUID=A;for(let n=0,i=arguments.length;n!==i;++n)A[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let A=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length,o,a=A.length,c=this.nCachedObjects_;for(let l=0,h=arguments.length;l!==h;++l){let f=arguments[l],u=f.uuid,p=e[u];if(p===void 0){p=a++,e[u]=p,A.push(f);for(let m=0,B=s;m!==B;++m)r[m].push(new qA(f,n[m],i[m]))}else if(p<c){o=A[p];let m=--c,B=A[m];e[B.uuid]=p,A[p]=B,e[u]=m,A[m]=f;for(let g=0,d=s;g!==d;++g){let w=r[g],y=w[m],M=w[p];w[p]=y,M===void 0&&(M=new qA(f,n[g],i[g])),w[m]=M}}else A[p]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let A=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let s=0,o=arguments.length;s!==o;++s){let a=arguments[s],c=a.uuid,l=e[c];if(l!==void 0&&l>=r){let h=r++,f=A[h];e[f.uuid]=l,A[l]=f,e[c]=h,A[h]=a;for(let u=0,p=i;u!==p;++u){let m=n[u],B=m[h],g=m[l];m[l]=B,m[h]=g}}}this.nCachedObjects_=r}uncache(){let A=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,s=A.length;for(let o=0,a=arguments.length;o!==a;++o){let c=arguments[o],l=c.uuid,h=e[l];if(h!==void 0)if(delete e[l],h<r){let f=--r,u=A[f],p=--s,m=A[p];e[u.uuid]=h,A[h]=u,e[m.uuid]=f,A[f]=m,A.pop();for(let B=0,g=i;B!==g;++B){let d=n[B],w=d[f],y=d[p];d[h]=w,d[f]=y,d.pop()}}else{let f=--s,u=A[f];f>0&&(e[u.uuid]=h),A[h]=u,A.pop();for(let p=0,m=i;p!==m;++p){let B=n[p];B[h]=B[f],B.pop()}}}this.nCachedObjects_=r}subscribe_(A,e){let n=this._bindingsIndicesByPath,i=n[A],r=this._bindings;if(i!==void 0)return r[i];let s=this._paths,o=this._parsedPaths,a=this._objects,c=a.length,l=this.nCachedObjects_,h=new Array(c);i=r.length,n[A]=i,s.push(A),o.push(e),r.push(h);for(let f=l,u=a.length;f!==u;++f){let p=a[f];h[f]=new qA(p,A,e)}return h}unsubscribe_(A){let e=this._bindingsIndicesByPath,n=e[A];if(n!==void 0){let i=this._paths,r=this._parsedPaths,s=this._bindings,o=s.length-1,a=s[o],c=A[o];e[c]=n,s[n]=a,s.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}};s5.prototype.isAnimationObjectGroup=!0;var o5=class{constructor(A,e,n=null,i=e.blendMode){this._mixer=A,this._clip=e,this._localRoot=n,this.blendMode=i;let r=e.tracks,s=r.length,o=new Array(s),a={endingStart:te,endingEnd:te};for(let c=0;c!==s;++c){let l=r[c].createInterpolant(null);o[c]=l,l.settings=a}this._interpolantSettings=a,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$7,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(A){return this._startTime=A,this}setLoop(A,e){return this.loop=A,this.repetitions=e,this}setEffectiveWeight(A){return this.weight=A,this._effectiveWeight=this.enabled?A:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(A){return this._scheduleFading(A,0,1)}fadeOut(A){return this._scheduleFading(A,1,0)}crossFadeFrom(A,e,n){if(A.fadeOut(e),this.fadeIn(e),n){let i=this._clip.duration,r=A._clip.duration,s=r/i,o=i/r;A.warp(1,s,e),this.warp(o,1,e)}return this}crossFadeTo(A,e,n){return A.crossFadeFrom(this,e,n)}stopFading(){let A=this._weightInterpolant;return A!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}setEffectiveTimeScale(A){return this.timeScale=A,this._effectiveTimeScale=this.paused?0:A,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(A){return this.timeScale=this._clip.duration/A,this.stopWarping()}syncWith(A){return this.time=A.time,this.timeScale=A.timeScale,this.stopWarping()}halt(A){return this.warp(this._effectiveTimeScale,0,A)}warp(A,e,n){let i=this._mixer,r=i.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=r,a[1]=r+n,c[0]=A/s,c[1]=e/s,this}stopWarping(){let A=this._timeScaleInterpolant;return A!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(A)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(A,e,n,i){if(!this.enabled){this._updateWeight(A);return}let r=this._startTime;if(r!==null){let a=(A-r)*n;if(a<0||n===0)return;this._startTime=null,e=n*a}e*=this._updateTimeScale(A);let s=this._updateTime(e),o=this._updateWeight(A);if(o>0){let a=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Xn:for(let l=0,h=a.length;l!==h;++l)a[l].evaluate(s),c[l].accumulateAdditive(o);break;case v5:default:for(let l=0,h=a.length;l!==h;++l)a[l].evaluate(s),c[l].accumulate(i,o)}}}_updateWeight(A){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(A)[0];e*=i,A>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(A){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(A)[0];e*=i,A>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(A){let e=this._clip.duration,n=this.loop,i=this.time+A,r=this._loopCount,s=n===Ar;if(A===0)return r===-1?i:s&&(r&1)===1?e-i:i;if(n===q7){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));A:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break A}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A<0?-1:1})}}else{if(r===-1&&(A>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=e||i<0){let o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);let a=this.repetitions-r;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=A>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:A>0?1:-1});else{if(a===1){let c=A<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&(r&1)===1)return e-i}return i}_setEndings(A,e,n){let i=this._interpolantSettings;n?(i.endingStart=ne,i.endingEnd=ne):(A?i.endingStart=this.zeroSlopeAtStart?ne:te:i.endingStart=v3,e?i.endingEnd=this.zeroSlopeAtEnd?ne:te:i.endingEnd=v3)}_scheduleFading(A,e,n){let i=this._mixer,r=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,a=s.sampleValues;return o[0]=r,a[0]=e,o[1]=r+A,a[1]=n,this}},a5=class extends _2{constructor(A){super(),this._root=A,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(A,e){let n=A._localRoot||this._root,i=A._clip.tracks,r=i.length,s=A._propertyBindings,o=A._interpolants,a=n.uuid,c=this._bindingsByRootAndName,l=c[a];l===void 0&&(l={},c[a]=l);for(let h=0;h!==r;++h){let f=i[h],u=f.name,p=l[u];if(p!==void 0)s[h]=p;else{if(p=s[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,a,u));continue}let m=e&&e._propertyBindings[h].binding.parsedPath;p=new i5(qA.create(n,u,m),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,a,u),s[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(A){if(!this._isActiveAction(A)){if(A._cacheIndex===null){let n=(A._localRoot||this._root).uuid,i=A._clip.uuid,r=this._actionsByClip[i];this._bindAction(A,r&&r.knownActions[0]),this._addInactiveAction(A,i,n)}let e=A._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(A)}}_deactivateAction(A){if(this._isActiveAction(A)){let e=A._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(A)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let A=this;this.stats={actions:{get total(){return A._actions.length},get inUse(){return A._nActiveActions}},bindings:{get total(){return A._bindings.length},get inUse(){return A._nActiveBindings}},controlInterpolants:{get total(){return A._controlInterpolants.length},get inUse(){return A._nActiveControlInterpolants}}}}_isActiveAction(A){let e=A._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(A,e,n){let i=this._actions,r=this._actionsByClip,s=r[e];if(s===void 0)s={knownActions:[A],actionByRoot:{}},A._byClipCacheIndex=0,r[e]=s;else{let o=s.knownActions;A._byClipCacheIndex=o.length,o.push(A)}A._cacheIndex=i.length,i.push(A),s.actionByRoot[n]=A}_removeInactiveAction(A){let e=this._actions,n=e[e.length-1],i=A._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),A._cacheIndex=null;let r=A._clip.uuid,s=this._actionsByClip,o=s[r],a=o.knownActions,c=a[a.length-1],l=A._byClipCacheIndex;c._byClipCacheIndex=l,a[l]=c,a.pop(),A._byClipCacheIndex=null;let h=o.actionByRoot,f=(A._localRoot||this._root).uuid;delete h[f],a.length===0&&delete s[r],this._removeInactiveBindingsForAction(A)}_removeInactiveBindingsForAction(A){let e=A._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(A){let e=this._actions,n=A._cacheIndex,i=this._nActiveActions++,r=e[i];A._cacheIndex=i,e[i]=A,r._cacheIndex=n,e[n]=r}_takeBackAction(A){let e=this._actions,n=A._cacheIndex,i=--this._nActiveActions,r=e[i];A._cacheIndex=i,e[i]=A,r._cacheIndex=n,e[n]=r}_addInactiveBinding(A,e,n){let i=this._bindingsByRootAndName,r=this._bindings,s=i[e];s===void 0&&(s={},i[e]=s),s[n]=A,A._cacheIndex=r.length,r.push(A)}_removeInactiveBinding(A){let e=this._bindings,n=A.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,o=s[i],a=e[e.length-1],c=A._cacheIndex;a._cacheIndex=c,e[c]=a,e.pop(),delete o[r],Object.keys(o).length===0&&delete s[i]}_lendBinding(A){let e=this._bindings,n=A._cacheIndex,i=this._nActiveBindings++,r=e[i];A._cacheIndex=i,e[i]=A,r._cacheIndex=n,e[n]=r}_takeBackBinding(A){let e=this._bindings,n=A._cacheIndex,i=--this._nActiveBindings,r=e[i];A._cacheIndex=i,e[i]=A,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let A=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=A[e];return n===void 0&&(n=new R3(new Float32Array(2),new Float32Array(2),1,this._controlInterpolantsResultBuffer),n.__cacheIndex=e,A[e]=n),n}_takeBackControlInterpolant(A){let e=this._controlInterpolants,n=A.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];A.__cacheIndex=i,e[i]=A,r.__cacheIndex=n,e[n]=r}clipAction(A,e,n){let i=e||this._root,r=i.uuid,s=typeof A=="string"?L3.findByName(i,A):A,o=s!==null?s.uuid:A,a=this._actionsByClip[o],c=null;if(n===void 0&&(s!==null?n=s.blendMode:n=v5),a!==void 0){let h=a.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=a.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let l=new o5(this,s,e,n);return this._bindAction(l,c),this._addInactiveAction(l,o,r),l}existingAction(A,e){let n=e||this._root,i=n.uuid,r=typeof A=="string"?L3.findByName(n,A):A,s=r?r.uuid:A,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let A=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)A[n].stop();return this}update(A){A*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=A,r=Math.sign(A),s=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,A,r,s);let o=this._bindings,a=this._nActiveBindings;for(let c=0;c!==a;++c)o[c].apply(s);return this}setTime(A){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(A)}getRoot(){return this._root}uncacheClip(A){let e=this._actions,n=A.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let s=r.knownActions;for(let o=0,a=s.length;o!==a;++o){let c=s[o];this._deactivateAction(c);let l=c._cacheIndex,h=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=l,e[l]=h,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(A){let e=A.uuid,n=this._actionsByClip;for(let s in n){let o=n[s].actionByRoot,a=o[e];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let s in r){let o=r[s];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(A,e){let n=this.existingAction(A,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};a5.prototype._controlInterpolantsResultBuffer=new Float32Array(1);var c5=class t{constructor(A){typeof A=="string"&&(console.warn("THREE.Uniform: Type parameter is no longer needed."),A=arguments[1]),this.value=A}clone(){return new t(this.value.clone===void 0?this.value:this.value.clone())}},l5=class extends x0{constructor(A,e,n=1){super(A,e),this.meshPerAttribute=n||1}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}clone(A){let e=super.clone(A);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(A){let e=super.toJSON(A);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};l5.prototype.isInstancedInterleavedBuffer=!0;var h5=class{constructor(A,e,n,i,r){this.buffer=A,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(A){A===!0&&this.version++}setBuffer(A){return this.buffer=A,this}setType(A,e){return this.type=A,this.elementSize=e,this}setItemSize(A){return this.itemSize=A,this}setCount(A){return this.count=A,this}};h5.prototype.isGLBufferAttribute=!0;var kn=new Z,M0=class{constructor(A=new Z(1/0,1/0),e=new Z(-1/0,-1/0)){this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromPoints(A){this.makeEmpty();for(let e=0,n=A.length;e<n;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(n),this.max.copy(A).add(n),this}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(A){return A===void 0&&(console.warn("THREE.Box2: .getCenter() target is now required"),A=new Z),this.isEmpty()?A.set(0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return A===void 0&&(console.warn("THREE.Box2: .getSize() target is now required"),A=new Z),this.isEmpty()?A.set(0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}containsPoint(A){return!(A.x<this.min.x||A.x>this.max.x||A.y<this.min.y||A.y>this.max.y)}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y}getParameter(A,e){return e===void 0&&(console.warn("THREE.Box2: .getParameter() target is now required"),e=new Z),e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(A){return!(A.max.x<this.min.x||A.min.x>this.max.x||A.max.y<this.min.y||A.min.y>this.max.y)}clampPoint(A,e){return e===void 0&&(console.warn("THREE.Box2: .clampPoint() target is now required"),e=new Z),e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return kn.copy(A).clamp(this.min,this.max).sub(A).length()}intersect(A){return this.min.max(A.min),this.max.min(A.max),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}};M0.prototype.isBox2=!0;var Yn=new x,d3=new x,f5=class{constructor(A=new x,e=new x){this.start=A,this.end=e}set(A,e){return this.start.copy(A),this.end.copy(e),this}copy(A){return this.start.copy(A.start),this.end.copy(A.end),this}getCenter(A){return A===void 0&&(console.warn("THREE.Line3: .getCenter() target is now required"),A=new x),A.addVectors(this.start,this.end).multiplyScalar(.5)}delta(A){return A===void 0&&(console.warn("THREE.Line3: .delta() target is now required"),A=new x),A.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(A,e){return e===void 0&&(console.warn("THREE.Line3: .at() target is now required"),e=new x),this.delta(e).multiplyScalar(A).add(this.start)}closestPointToPointParameter(A,e){Yn.subVectors(A,this.start),d3.subVectors(this.end,this.start);let n=d3.dot(d3),r=d3.dot(Yn)/n;return e&&(r=k1(r,0,1)),r}closestPointToPoint(A,e,n){let i=this.closestPointToPointParameter(A,e);return n===void 0&&(console.warn("THREE.Line3: .closestPointToPoint() target is now required"),n=new x),this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(A){return this.start.applyMatrix4(A),this.end.applyMatrix4(A),this}equals(A){return A.start.equals(this.start)&&A.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},u5=class extends jA{constructor(A){super(),this.material=A,this.render=function(){},this.hasPositions=!1,this.hasNormals=!1,this.hasColors=!1,this.hasUvs=!1,this.positionArray=null,this.normalArray=null,this.colorArray=null,this.uvArray=null,this.count=0}};u5.prototype.isImmediateRenderObject=!0;var V2=new x,p3=new uA,s4=new uA,d5=class extends ft{constructor(A){let e=gi(A),n=new YA,i=[],r=[],s=new cA(0,0,1),o=new cA(0,1,0);for(let c=0;c<e.length;c++){let l=e[c];l.parent&&l.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(s.r,s.g,s.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new i1(i,3)),n.setAttribute("color",new i1(r,3));let a=new v0({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.type="SkeletonHelper",this.isSkeletonHelper=!0,this.root=A,this.bones=e,this.matrix=A.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(A){let e=this.bones,n=this.geometry,i=n.getAttribute("position");s4.copy(this.root.matrixWorld).invert();for(let r=0,s=0;r<e.length;r++){let o=e[r];o.parent&&o.parent.isBone&&(p3.multiplyMatrices(s4,o.matrixWorld),V2.setFromMatrixPosition(p3),i.setXYZ(s,V2.x,V2.y,V2.z),p3.multiplyMatrices(s4,o.parent.matrixWorld),V2.setFromMatrixPosition(p3),i.setXYZ(s+1,V2.x,V2.y,V2.z),s+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(A)}};function gi(t){let A=[];t&&t.isBone&&A.push(t);for(let e=0;e<t.children.length;e++)A.push.apply(A,gi(t.children[e]));return A}var p5=class extends ft{constructor(A=10,e=10,n=4473924,i=8947848){n=new cA(n),i=new cA(i);let r=e/2,s=A/e,o=A/2,a=[],c=[];for(let f=0,u=0,p=-o;f<=e;f++,p+=s){a.push(-o,0,p,o,0,p),a.push(p,0,-o,p,0,o);let m=f===r?n:i;m.toArray(c,u),u+=3,m.toArray(c,u),u+=3,m.toArray(c,u),u+=3,m.toArray(c,u),u+=3}let l=new YA;l.setAttribute("position",new i1(a,3)),l.setAttribute("color",new i1(c,3));let h=new v0({vertexColors:!0,toneMapped:!1});super(l,h),this.type="GridHelper"}};var vl=new Float32Array(1),df=new Int32Array(vl.buffer);var m3=4,nt=8,pf=Math.pow(2,nt),mi=[.125,.215,.35,.446,.526,.582],yl=nt-m3+1+mi.length;var gf={[Qe]:0,[y5]:1,[Kn]:2,[qn]:3,[$n]:4,[Ai]:5,[jn]:6},Ql=new d2({side:y1,depthWrite:!1,depthTest:!1}),mf=new OA(new Y1,Ql);var{_lodPlanes:Bf,_sizeLods:Ef,_sigmas:wf}=Ml();var B0=(1+Math.sqrt(5))/2,Ae=1/B0,xf=[new x(1,1,1),new x(-1,1,1),new x(1,1,-1),new x(-1,1,-1),new x(0,B0,Ae),new x(0,B0,-Ae),new x(Ae,0,B0),new x(-Ae,0,B0),new x(B0,Ae,0),new x(-B0,Ae,0)];function Ml(){let t=[],A=[],e=[],n=nt;for(let i=0;i<yl;i++){let r=Math.pow(2,n);A.push(r);let s=1/r;i>nt-m3?s=mi[i-nt+m3-1]:i==0&&(s=0),e.push(s);let o=1/(r-1),a=-o/2,c=1+o/2,l=[a,a,c,a,c,c,a,a,c,c,a,c],h=6,f=6,u=3,p=2,m=1,B=new Float32Array(u*f*h),g=new Float32Array(p*f*h),d=new Float32Array(m*f*h);for(let y=0;y<h;y++){let M=y%3*2/3-1,E=y>2?0:-1,_=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];B.set(_,u*f*y),g.set(l,p*f*y);let F=[y,y,y,y,y,y];d.set(F,m*f*y)}let w=new YA;w.setAttribute("position",new VA(B,u)),w.setAttribute("uv",new VA(g,p)),w.setAttribute("faceIndex",new VA(d,m)),t.push(w),n>m3&&n--}return{_lodPlanes:t,_sizeLods:A,_sigmas:e}}z1.create=function(t,A){return console.log("THREE.Curve.create() has been deprecated"),t.prototype=Object.create(z1.prototype),t.prototype.constructor=t,t.prototype.getPoint=A,t};xe.prototype.fromPoints=function(t){return console.warn("THREE.Path: .fromPoints() has been renamed to .setFromPoints()."),this.setFromPoints(t)};p5.prototype.setColors=function(){console.error("THREE.GridHelper: setColors() has been deprecated, pass them in the constructor instead.")};d5.prototype.update=function(){console.error("THREE.SkeletonHelper: update() no longer needs to be called.")};g2.prototype.extractUrlBase=function(t){return console.warn("THREE.Loader: .extractUrlBase() has been deprecated. Use THREE.LoaderUtils.extractUrlBase() instead."),J4.extractUrlBase(t)};g2.Handlers={add:function(){console.error("THREE.Loader: Handlers.add() has been removed. Use LoadingManager.addHandler() instead.")},get:function(){console.error("THREE.Loader: Handlers.get() has been removed. Use LoadingManager.getHandler() instead.")}};M0.prototype.center=function(t){return console.warn("THREE.Box2: .center() has been renamed to .getCenter()."),this.getCenter(t)};M0.prototype.empty=function(){return console.warn("THREE.Box2: .empty() has been renamed to .isEmpty()."),this.isEmpty()};M0.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box2: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)};M0.prototype.size=function(t){return console.warn("THREE.Box2: .size() has been renamed to .getSize()."),this.getSize(t)};h1.prototype.center=function(t){return console.warn("THREE.Box3: .center() has been renamed to .getCenter()."),this.getCenter(t)};h1.prototype.empty=function(){return console.warn("THREE.Box3: .empty() has been renamed to .isEmpty()."),this.isEmpty()};h1.prototype.isIntersectionBox=function(t){return console.warn("THREE.Box3: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)};h1.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Box3: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)};h1.prototype.size=function(t){return console.warn("THREE.Box3: .size() has been renamed to .getSize()."),this.getSize(t)};X2.prototype.empty=function(){return console.warn("THREE.Sphere: .empty() has been renamed to .isEmpty()."),this.isEmpty()};le.prototype.setFromMatrix=function(t){return console.warn("THREE.Frustum: .setFromMatrix() has been renamed to .setFromProjectionMatrix()."),this.setFromProjectionMatrix(t)};f5.prototype.center=function(t){return console.warn("THREE.Line3: .center() has been renamed to .getCenter()."),this.getCenter(t)};B1.prototype.flattenToArrayOffset=function(t,A){return console.warn("THREE.Matrix3: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,A)};B1.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix3: .multiplyVector3() has been removed. Use vector.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)};B1.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix3: .multiplyVector3Array() has been removed.")};B1.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix3: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix3( matrix ) instead."),t.applyMatrix3(this)};B1.prototype.applyToVector3Array=function(){console.error("THREE.Matrix3: .applyToVector3Array() has been removed.")};B1.prototype.getInverse=function(t){return console.warn("THREE.Matrix3: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()};uA.prototype.extractPosition=function(t){return console.warn("THREE.Matrix4: .extractPosition() has been renamed to .copyPosition()."),this.copyPosition(t)};uA.prototype.flattenToArrayOffset=function(t,A){return console.warn("THREE.Matrix4: .flattenToArrayOffset() has been deprecated. Use .toArray() instead."),this.toArray(t,A)};uA.prototype.getPosition=function(){return console.warn("THREE.Matrix4: .getPosition() has been removed. Use Vector3.setFromMatrixPosition( matrix ) instead."),new x().setFromMatrixColumn(this,3)};uA.prototype.setRotationFromQuaternion=function(t){return console.warn("THREE.Matrix4: .setRotationFromQuaternion() has been renamed to .makeRotationFromQuaternion()."),this.makeRotationFromQuaternion(t)};uA.prototype.multiplyToArray=function(){console.warn("THREE.Matrix4: .multiplyToArray() has been removed.")};uA.prototype.multiplyVector3=function(t){return console.warn("THREE.Matrix4: .multiplyVector3() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)};uA.prototype.multiplyVector4=function(t){return console.warn("THREE.Matrix4: .multiplyVector4() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)};uA.prototype.multiplyVector3Array=function(){console.error("THREE.Matrix4: .multiplyVector3Array() has been removed.")};uA.prototype.rotateAxis=function(t){console.warn("THREE.Matrix4: .rotateAxis() has been removed. Use Vector3.transformDirection( matrix ) instead."),t.transformDirection(this)};uA.prototype.crossVector=function(t){return console.warn("THREE.Matrix4: .crossVector() has been removed. Use vector.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)};uA.prototype.translate=function(){console.error("THREE.Matrix4: .translate() has been removed.")};uA.prototype.rotateX=function(){console.error("THREE.Matrix4: .rotateX() has been removed.")};uA.prototype.rotateY=function(){console.error("THREE.Matrix4: .rotateY() has been removed.")};uA.prototype.rotateZ=function(){console.error("THREE.Matrix4: .rotateZ() has been removed.")};uA.prototype.rotateByAxis=function(){console.error("THREE.Matrix4: .rotateByAxis() has been removed.")};uA.prototype.applyToBufferAttribute=function(t){return console.warn("THREE.Matrix4: .applyToBufferAttribute() has been removed. Use attribute.applyMatrix4( matrix ) instead."),t.applyMatrix4(this)};uA.prototype.applyToVector3Array=function(){console.error("THREE.Matrix4: .applyToVector3Array() has been removed.")};uA.prototype.makeFrustum=function(t,A,e,n,i,r){return console.warn("THREE.Matrix4: .makeFrustum() has been removed. Use .makePerspective( left, right, top, bottom, near, far ) instead."),this.makePerspective(t,A,n,e,i,r)};uA.prototype.getInverse=function(t){return console.warn("THREE.Matrix4: .getInverse() has been removed. Use matrixInv.copy( matrix ).invert(); instead."),this.copy(t).invert()};j1.prototype.isIntersectionLine=function(t){return console.warn("THREE.Plane: .isIntersectionLine() has been renamed to .intersectsLine()."),this.intersectsLine(t)};E1.prototype.multiplyVector3=function(t){return console.warn("THREE.Quaternion: .multiplyVector3() has been removed. Use is now vector.applyQuaternion( quaternion ) instead."),t.applyQuaternion(this)};E1.prototype.inverse=function(){return console.warn("THREE.Quaternion: .inverse() has been renamed to invert()."),this.invert()};j2.prototype.isIntersectionBox=function(t){return console.warn("THREE.Ray: .isIntersectionBox() has been renamed to .intersectsBox()."),this.intersectsBox(t)};j2.prototype.isIntersectionPlane=function(t){return console.warn("THREE.Ray: .isIntersectionPlane() has been renamed to .intersectsPlane()."),this.intersectsPlane(t)};j2.prototype.isIntersectionSphere=function(t){return console.warn("THREE.Ray: .isIntersectionSphere() has been renamed to .intersectsSphere()."),this.intersectsSphere(t)};P1.prototype.area=function(){return console.warn("THREE.Triangle: .area() has been renamed to .getArea()."),this.getArea()};P1.prototype.barycoordFromPoint=function(t,A){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),this.getBarycoord(t,A)};P1.prototype.midpoint=function(t){return console.warn("THREE.Triangle: .midpoint() has been renamed to .getMidpoint()."),this.getMidpoint(t)};P1.prototypenormal=function(t){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),this.getNormal(t)};P1.prototype.plane=function(t){return console.warn("THREE.Triangle: .plane() has been renamed to .getPlane()."),this.getPlane(t)};P1.barycoordFromPoint=function(t,A,e,n,i){return console.warn("THREE.Triangle: .barycoordFromPoint() has been renamed to .getBarycoord()."),P1.getBarycoord(t,A,e,n,i)};P1.normal=function(t,A,e,n){return console.warn("THREE.Triangle: .normal() has been renamed to .getNormal()."),P1.getNormal(t,A,e,n)};J2.prototype.extractAllPoints=function(t){return console.warn("THREE.Shape: .extractAllPoints() has been removed. Use .extractPoints() instead."),this.extractPoints(t)};J2.prototype.extrude=function(t){return console.warn("THREE.Shape: .extrude() has been removed. Use ExtrudeGeometry() instead."),new pe(this,t)};J2.prototype.makeGeometry=function(t){return console.warn("THREE.Shape: .makeGeometry() has been removed. Use ShapeGeometry() instead."),new C4(this,t)};Z.prototype.fromAttribute=function(t,A,e){return console.warn("THREE.Vector2: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,A,e)};Z.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector2: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)};Z.prototype.lengthManhattan=function(){return console.warn("THREE.Vector2: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};x.prototype.setEulerFromRotationMatrix=function(){console.error("THREE.Vector3: .setEulerFromRotationMatrix() has been removed. Use Euler.setFromRotationMatrix() instead.")};x.prototype.setEulerFromQuaternion=function(){console.error("THREE.Vector3: .setEulerFromQuaternion() has been removed. Use Euler.setFromQuaternion() instead.")};x.prototype.getPositionFromMatrix=function(t){return console.warn("THREE.Vector3: .getPositionFromMatrix() has been renamed to .setFromMatrixPosition()."),this.setFromMatrixPosition(t)};x.prototype.getScaleFromMatrix=function(t){return console.warn("THREE.Vector3: .getScaleFromMatrix() has been renamed to .setFromMatrixScale()."),this.setFromMatrixScale(t)};x.prototype.getColumnFromMatrix=function(t,A){return console.warn("THREE.Vector3: .getColumnFromMatrix() has been renamed to .setFromMatrixColumn()."),this.setFromMatrixColumn(A,t)};x.prototype.applyProjection=function(t){return console.warn("THREE.Vector3: .applyProjection() has been removed. Use .applyMatrix4( m ) instead."),this.applyMatrix4(t)};x.prototype.fromAttribute=function(t,A,e){return console.warn("THREE.Vector3: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,A,e)};x.prototype.distanceToManhattan=function(t){return console.warn("THREE.Vector3: .distanceToManhattan() has been renamed to .manhattanDistanceTo()."),this.manhattanDistanceTo(t)};x.prototype.lengthManhattan=function(){return console.warn("THREE.Vector3: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};WA.prototype.fromAttribute=function(t,A,e){return console.warn("THREE.Vector4: .fromAttribute() has been renamed to .fromBufferAttribute()."),this.fromBufferAttribute(t,A,e)};WA.prototype.lengthManhattan=function(){return console.warn("THREE.Vector4: .lengthManhattan() has been renamed to .manhattanLength()."),this.manhattanLength()};jA.prototype.getChildByName=function(t){return console.warn("THREE.Object3D: .getChildByName() has been renamed to .getObjectByName()."),this.getObjectByName(t)};jA.prototype.renderDepth=function(){console.warn("THREE.Object3D: .renderDepth has been removed. Use .renderOrder, instead.")};jA.prototype.translate=function(t,A){return console.warn("THREE.Object3D: .translate() has been removed. Use .translateOnAxis( axis, distance ) instead."),this.translateOnAxis(A,t)};jA.prototype.getWorldRotation=function(){console.error("THREE.Object3D: .getWorldRotation() has been removed. Use THREE.Object3D.getWorldQuaternion( target ) instead.")};jA.prototype.applyMatrix=function(t){return console.warn("THREE.Object3D: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)};Object.defineProperties(jA.prototype,{eulerOrder:{get:function(){return console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order},set:function(t){console.warn("THREE.Object3D: .eulerOrder is now .rotation.order."),this.rotation.order=t}},useQuaternion:{get:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")},set:function(){console.warn("THREE.Object3D: .useQuaternion has been removed. The library now uses quaternions by default.")}}});OA.prototype.setDrawMode=function(){console.error("THREE.Mesh: .setDrawMode() has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")};Object.defineProperties(OA.prototype,{drawMode:{get:function(){return console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode."),er},set:function(){console.error("THREE.Mesh: .drawMode has been removed. The renderer now always assumes THREE.TrianglesDrawMode. Transform your geometry via BufferGeometryUtils.toTrianglesDrawMode() if necessary.")}}});I3.prototype.initBones=function(){console.error("THREE.SkinnedMesh: initBones() has been removed.")};Q1.prototype.setLens=function(t,A){console.warn("THREE.PerspectiveCamera.setLens is deprecated. Use .setFocalLength and .filmGauge for a photographic setup."),A!==void 0&&(this.filmGauge=A),this.setFocalLength(t)};Object.defineProperties($1.prototype,{onlyShadow:{set:function(){console.warn("THREE.Light: .onlyShadow has been removed.")}},shadowCameraFov:{set:function(t){console.warn("THREE.Light: .shadowCameraFov is now .shadow.camera.fov."),this.shadow.camera.fov=t}},shadowCameraLeft:{set:function(t){console.warn("THREE.Light: .shadowCameraLeft is now .shadow.camera.left."),this.shadow.camera.left=t}},shadowCameraRight:{set:function(t){console.warn("THREE.Light: .shadowCameraRight is now .shadow.camera.right."),this.shadow.camera.right=t}},shadowCameraTop:{set:function(t){console.warn("THREE.Light: .shadowCameraTop is now .shadow.camera.top."),this.shadow.camera.top=t}},shadowCameraBottom:{set:function(t){console.warn("THREE.Light: .shadowCameraBottom is now .shadow.camera.bottom."),this.shadow.camera.bottom=t}},shadowCameraNear:{set:function(t){console.warn("THREE.Light: .shadowCameraNear is now .shadow.camera.near."),this.shadow.camera.near=t}},shadowCameraFar:{set:function(t){console.warn("THREE.Light: .shadowCameraFar is now .shadow.camera.far."),this.shadow.camera.far=t}},shadowCameraVisible:{set:function(){console.warn("THREE.Light: .shadowCameraVisible has been removed. Use new THREE.CameraHelper( light.shadow.camera ) instead.")}},shadowBias:{set:function(t){console.warn("THREE.Light: .shadowBias is now .shadow.bias."),this.shadow.bias=t}},shadowDarkness:{set:function(){console.warn("THREE.Light: .shadowDarkness has been removed.")}},shadowMapWidth:{set:function(t){console.warn("THREE.Light: .shadowMapWidth is now .shadow.mapSize.width."),this.shadow.mapSize.width=t}},shadowMapHeight:{set:function(t){console.warn("THREE.Light: .shadowMapHeight is now .shadow.mapSize.height."),this.shadow.mapSize.height=t}}});Object.defineProperties(VA.prototype,{length:{get:function(){return console.warn("THREE.BufferAttribute: .length has been deprecated. Use .count instead."),this.array.length}},dynamic:{get:function(){return console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.usage===y3},set:function(){console.warn("THREE.BufferAttribute: .dynamic has been deprecated. Use .usage instead."),this.setUsage(y3)}}});VA.prototype.setDynamic=function(t){return console.warn("THREE.BufferAttribute: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(t===!0?y3:rt),this};VA.prototype.copyIndicesArray=function(){console.error("THREE.BufferAttribute: .copyIndicesArray() has been removed.")},VA.prototype.setArray=function(){console.error("THREE.BufferAttribute: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};YA.prototype.addIndex=function(t){console.warn("THREE.BufferGeometry: .addIndex() has been renamed to .setIndex()."),this.setIndex(t)};YA.prototype.addAttribute=function(t,A){return console.warn("THREE.BufferGeometry: .addAttribute() has been renamed to .setAttribute()."),!(A&&A.isBufferAttribute)&&!(A&&A.isInterleavedBufferAttribute)?(console.warn("THREE.BufferGeometry: .addAttribute() now expects ( name, attribute )."),this.setAttribute(t,new VA(arguments[1],arguments[2]))):t==="index"?(console.warn("THREE.BufferGeometry.addAttribute: Use .setIndex() for index attribute."),this.setIndex(A),this):this.setAttribute(t,A)};YA.prototype.addDrawCall=function(t,A,e){e!==void 0&&console.warn("THREE.BufferGeometry: .addDrawCall() no longer supports indexOffset."),console.warn("THREE.BufferGeometry: .addDrawCall() is now .addGroup()."),this.addGroup(t,A)};YA.prototype.clearDrawCalls=function(){console.warn("THREE.BufferGeometry: .clearDrawCalls() is now .clearGroups()."),this.clearGroups()};YA.prototype.computeOffsets=function(){console.warn("THREE.BufferGeometry: .computeOffsets() has been removed.")};YA.prototype.removeAttribute=function(t){return console.warn("THREE.BufferGeometry: .removeAttribute() has been renamed to .deleteAttribute()."),this.deleteAttribute(t)};YA.prototype.applyMatrix=function(t){return console.warn("THREE.BufferGeometry: .applyMatrix() has been renamed to .applyMatrix4()."),this.applyMatrix4(t)};Object.defineProperties(YA.prototype,{drawcalls:{get:function(){return console.error("THREE.BufferGeometry: .drawcalls has been renamed to .groups."),this.groups}},offsets:{get:function(){return console.warn("THREE.BufferGeometry: .offsets has been renamed to .groups."),this.groups}}});x0.prototype.setDynamic=function(t){return console.warn("THREE.InterleavedBuffer: .setDynamic() has been deprecated. Use .setUsage() instead."),this.setUsage(t===!0?y3:rt),this};x0.prototype.setArray=function(){console.error("THREE.InterleavedBuffer: .setArray has been removed. Use BufferGeometry .setAttribute to replace/resize attribute buffers")};pe.prototype.getArrays=function(){console.error("THREE.ExtrudeGeometry: .getArrays() has been removed.")};pe.prototype.addShapeList=function(){console.error("THREE.ExtrudeGeometry: .addShapeList() has been removed.")};pe.prototype.addShape=function(){console.error("THREE.ExtrudeGeometry: .addShape() has been removed.")};w0.prototype.dispose=function(){console.error("THREE.Scene: .dispose() has been removed.")};c5.prototype.onUpdate=function(){return console.warn("THREE.Uniform: .onUpdate() has been removed. Use object.onBeforeRender() instead."),this};Object.defineProperties(M1.prototype,{wrapAround:{get:function(){console.warn("THREE.Material: .wrapAround has been removed.")},set:function(){console.warn("THREE.Material: .wrapAround has been removed.")}},overdraw:{get:function(){console.warn("THREE.Material: .overdraw has been removed.")},set:function(){console.warn("THREE.Material: .overdraw has been removed.")}},wrapRGB:{get:function(){return console.warn("THREE.Material: .wrapRGB has been removed."),new cA}},shading:{get:function(){console.error("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead.")},set:function(t){console.warn("THREE."+this.type+": .shading has been removed. Use the boolean .flatShading instead."),this.flatShading=t===On}},stencilMask:{get:function(){return console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask},set:function(t){console.warn("THREE."+this.type+": .stencilMask has been removed. Use .stencilFuncMask instead."),this.stencilFuncMask=t}}});Object.defineProperties(b2.prototype,{derivatives:{get:function(){return console.warn("THREE.ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives},set:function(t){console.warn("THREE. ShaderMaterial: .derivatives has been moved to .extensions.derivatives."),this.extensions.derivatives=t}}});JA.prototype.clearTarget=function(t,A,e,n){console.warn("THREE.WebGLRenderer: .clearTarget() has been deprecated. Use .setRenderTarget() and .clear() instead."),this.setRenderTarget(t),this.clear(A,e,n)};JA.prototype.animate=function(t){console.warn("THREE.WebGLRenderer: .animate() is now .setAnimationLoop()."),this.setAnimationLoop(t)};JA.prototype.getCurrentRenderTarget=function(){return console.warn("THREE.WebGLRenderer: .getCurrentRenderTarget() is now .getRenderTarget()."),this.getRenderTarget()};JA.prototype.getMaxAnisotropy=function(){return console.warn("THREE.WebGLRenderer: .getMaxAnisotropy() is now .capabilities.getMaxAnisotropy()."),this.capabilities.getMaxAnisotropy()};JA.prototype.getPrecision=function(){return console.warn("THREE.WebGLRenderer: .getPrecision() is now .capabilities.precision."),this.capabilities.precision};JA.prototype.resetGLState=function(){return console.warn("THREE.WebGLRenderer: .resetGLState() is now .state.reset()."),this.state.reset()};JA.prototype.supportsFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsFloatTextures() is now .extensions.get( 'OES_texture_float' )."),this.extensions.get("OES_texture_float")};JA.prototype.supportsHalfFloatTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsHalfFloatTextures() is now .extensions.get( 'OES_texture_half_float' )."),this.extensions.get("OES_texture_half_float")};JA.prototype.supportsStandardDerivatives=function(){return console.warn("THREE.WebGLRenderer: .supportsStandardDerivatives() is now .extensions.get( 'OES_standard_derivatives' )."),this.extensions.get("OES_standard_derivatives")};JA.prototype.supportsCompressedTextureS3TC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTextureS3TC() is now .extensions.get( 'WEBGL_compressed_texture_s3tc' )."),this.extensions.get("WEBGL_compressed_texture_s3tc")};JA.prototype.supportsCompressedTexturePVRTC=function(){return console.warn("THREE.WebGLRenderer: .supportsCompressedTexturePVRTC() is now .extensions.get( 'WEBGL_compressed_texture_pvrtc' )."),this.extensions.get("WEBGL_compressed_texture_pvrtc")};JA.prototype.supportsBlendMinMax=function(){return console.warn("THREE.WebGLRenderer: .supportsBlendMinMax() is now .extensions.get( 'EXT_blend_minmax' )."),this.extensions.get("EXT_blend_minmax")};JA.prototype.supportsVertexTextures=function(){return console.warn("THREE.WebGLRenderer: .supportsVertexTextures() is now .capabilities.vertexTextures."),this.capabilities.vertexTextures};JA.prototype.supportsInstancedArrays=function(){return console.warn("THREE.WebGLRenderer: .supportsInstancedArrays() is now .extensions.get( 'ANGLE_instanced_arrays' )."),this.extensions.get("ANGLE_instanced_arrays")};JA.prototype.enableScissorTest=function(t){console.warn("THREE.WebGLRenderer: .enableScissorTest() is now .setScissorTest()."),this.setScissorTest(t)};JA.prototype.initMaterial=function(){console.warn("THREE.WebGLRenderer: .initMaterial() has been removed.")};JA.prototype.addPrePlugin=function(){console.warn("THREE.WebGLRenderer: .addPrePlugin() has been removed.")};JA.prototype.addPostPlugin=function(){console.warn("THREE.WebGLRenderer: .addPostPlugin() has been removed.")};JA.prototype.updateShadowMap=function(){console.warn("THREE.WebGLRenderer: .updateShadowMap() has been removed.")};JA.prototype.setFaceCulling=function(){console.warn("THREE.WebGLRenderer: .setFaceCulling() has been removed.")};JA.prototype.allocTextureUnit=function(){console.warn("THREE.WebGLRenderer: .allocTextureUnit() has been removed.")};JA.prototype.setTexture=function(){console.warn("THREE.WebGLRenderer: .setTexture() has been removed.")};JA.prototype.setTexture2D=function(){console.warn("THREE.WebGLRenderer: .setTexture2D() has been removed.")};JA.prototype.setTextureCube=function(){console.warn("THREE.WebGLRenderer: .setTextureCube() has been removed.")};JA.prototype.getActiveMipMapLevel=function(){return console.warn("THREE.WebGLRenderer: .getActiveMipMapLevel() is now .getActiveMipmapLevel()."),this.getActiveMipmapLevel()};Object.defineProperties(JA.prototype,{shadowMapEnabled:{get:function(){return this.shadowMap.enabled},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapEnabled is now .shadowMap.enabled."),this.shadowMap.enabled=t}},shadowMapType:{get:function(){return this.shadowMap.type},set:function(t){console.warn("THREE.WebGLRenderer: .shadowMapType is now .shadowMap.type."),this.shadowMap.type=t}},shadowMapCullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMapCullFace has been removed. Set Material.shadowSide instead.")}},context:{get:function(){return console.warn("THREE.WebGLRenderer: .context has been removed. Use .getContext() instead."),this.getContext()}},vr:{get:function(){return console.warn("THREE.WebGLRenderer: .vr has been renamed to .xr"),this.xr}},gammaInput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead."),!1},set:function(){console.warn("THREE.WebGLRenderer: .gammaInput has been removed. Set the encoding for textures via Texture.encoding instead.")}},gammaOutput:{get:function(){return console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),!1},set:function(t){console.warn("THREE.WebGLRenderer: .gammaOutput has been removed. Set WebGLRenderer.outputEncoding instead."),this.outputEncoding=t===!0?y5:Qe}},toneMappingWhitePoint:{get:function(){return console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed."),1},set:function(){console.warn("THREE.WebGLRenderer: .toneMappingWhitePoint has been removed.")}}});Object.defineProperties(hi.prototype,{cullFace:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.cullFace has been removed. Set Material.shadowSide instead.")}},renderReverseSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderReverseSided has been removed. Set Material.shadowSide instead.")}},renderSingleSided:{get:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")},set:function(){console.warn("THREE.WebGLRenderer: .shadowMap.renderSingleSided has been removed. Set Material.shadowSide instead.")}}});Object.defineProperties(T2.prototype,{wrapS:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapS is now .texture.wrapS."),this.texture.wrapS=t}},wrapT:{get:function(){return console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT},set:function(t){console.warn("THREE.WebGLRenderTarget: .wrapT is now .texture.wrapT."),this.texture.wrapT=t}},magFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .magFilter is now .texture.magFilter."),this.texture.magFilter=t}},minFilter:{get:function(){return console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter},set:function(t){console.warn("THREE.WebGLRenderTarget: .minFilter is now .texture.minFilter."),this.texture.minFilter=t}},anisotropy:{get:function(){return console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy},set:function(t){console.warn("THREE.WebGLRenderTarget: .anisotropy is now .texture.anisotropy."),this.texture.anisotropy=t}},offset:{get:function(){return console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset},set:function(t){console.warn("THREE.WebGLRenderTarget: .offset is now .texture.offset."),this.texture.offset=t}},repeat:{get:function(){return console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat},set:function(t){console.warn("THREE.WebGLRenderTarget: .repeat is now .texture.repeat."),this.texture.repeat=t}},format:{get:function(){return console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format},set:function(t){console.warn("THREE.WebGLRenderTarget: .format is now .texture.format."),this.texture.format=t}},type:{get:function(){return console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type},set:function(t){console.warn("THREE.WebGLRenderTarget: .type is now .texture.type."),this.texture.type=t}},generateMipmaps:{get:function(){return console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps},set:function(t){console.warn("THREE.WebGLRenderTarget: .generateMipmaps is now .texture.generateMipmaps."),this.texture.generateMipmaps=t}}});t5.prototype.load=function(t){console.warn("THREE.Audio: .load has been deprecated. Use THREE.AudioLoader instead.");let A=this;return new $4().load(t,function(n){A.setBuffer(n)}),this};n5.prototype.getData=function(){return console.warn("THREE.AudioAnalyser: .getData() is now .getFrequencyData()."),this.getFrequencyData()};ot.prototype.updateCubeMap=function(t,A){return console.warn("THREE.CubeCamera: .updateCubeMap() is now .update()."),this.update(t,A)};ot.prototype.clear=function(t,A,e,n){return console.warn("THREE.CubeCamera: .clear() is now .renderTarget.clear()."),this.renderTarget.clear(t,A,e,n)};Z2.crossOrigin=void 0;Z2.loadTexture=function(t,A,e,n){console.warn("THREE.ImageUtils.loadTexture has been deprecated. Use THREE.TextureLoader() instead.");let i=new k4;i.setCrossOrigin(this.crossOrigin);let r=i.load(t,e,void 0,n);return A&&(r.mapping=A),r};Z2.loadTextureCube=function(t,A,e,n){console.warn("THREE.ImageUtils.loadTextureCube has been deprecated. Use THREE.CubeTextureLoader() instead.");let i=new N4;i.setCrossOrigin(this.crossOrigin);let r=i.load(t,e,void 0,n);return A&&(r.mapping=A),r};Z2.loadCompressedTexture=function(){console.error("THREE.ImageUtils.loadCompressedTexture has been removed. Use THREE.DDSLoader instead.")};Z2.loadCompressedTextureCube=function(){console.error("THREE.ImageUtils.loadCompressedTextureCube has been removed. Use THREE.DDSLoader instead.")};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zn}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zn);var f1={hip:.7273,hx:.1216,knee:.3636,sx:.3636,sy:.6068,L:.6126,idx:"QEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQB4eNTUQQAslJSQcJBMbJAAAKSkpEhJAQEBAJB5AQB4bQEBAIkBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEAeHiRAJSUlJRwcHEA1GyQAAAEBARISHR0kGCQeJEAeGyQiIiIAQCQkJCQpKRMpARgTExMTJCIpHh4eNUBAQEBAJCQkQCIiEyQkJCRAQBMTAAABAQESEiQkJBgpKSRAJCQkJSUlJUATExNAGRkTKQEYJSVAGhoiKR4eHjVAQEBAQEA1QDUaGhMlJSUlQEATEwAAAQEBEhJAQDUYGBgYQB0dHSUlJSULExMTNRkZEyIBGCUlQCIaIgAAAAA1QEBAQEAlJSUlGhoTJSUlJSkpExMAAAEBARISQEALC0BAQEAlJSUlJSUlCxMTE0AZGRMiARglJUAaIkBAQEAaQEBAQEBAGhoaGhoaEyUlJSUpKRMTAAABAQESEiIiHBweHhsbJSUlJSUlJSUTExNAGRkTIgEYJSU1GholJSUlHkBAQEBAQEBAQEBAQDUlJSUlQEBAQAAAAQEBEhIaGhsbHB4bGyUlJSUlJSUBAQEBARkZExoBGCUlEhISEhJAQEBAQEBAQEBAQEBAQEBAJSUlJUBAQEAAAAEBARISGhoaGxwcGBglJSUlJSUlJUBAQEBANUBAARgjI0BAQEAlJSUlQEBAQEBAQEBAQEBAQCUlJSUZGRkZGRkZGRkSEhoaGBgcHBgYACUlJSUAACVAQEBAQEBAQBoaGiJAQEBAJSUlJSRAQEBAQB8XFyhANUAXFx8XFygXHwQEBAQEBAQEBAQEBAQEBAQlJSUlKSklCgQEBAQEBAQaGhoaQEBAQBoaGhoTQEBAQEAfFx8fIiAgFx8oEhcfHxcEBAQEBAQEBAQEBAQEBAQEJSUlJRAQJQQEBAQEBAQEIhoaGjVAQEApKSIaGkBAQEBAFxcfFyAeHigfFxcSFx8XBAQEBAQEBAQEBAQEBAQEBCkiIiIiIiIEBAQEBAQEBBoaGhpAQDVAKSkkJCRAQEBAQBISFxIeHB4SFxIXEhcoFwoEBAQEBAQKBAQEBAQEBAQpIiAiIiIgBAQEBAQEBAQXKCgSQEBAQCkpHSIiQEBAQEAXKBcSHBscIhkZGRkTExMTIyMjIyMjIyMjJSMjIyUjIyIgICIgIBkZGRkSEigXHx8oF0BAQEApKR0pE0BAQEBAFx8fFxsbGiIZFhYWExMTEyEhISEjISEjIyMjIyMjIyMgHiAgHiAWFhkZEhcfHxcoFx81QEBAJCQdKRNAQEBAQBIXFxIaGBoaFhYWFhMTExMhISEhISEhISEhISMhISEjHh4eHh4gFhYWFhIoFx8fKBcfQEA1QCQkGxsbQEBAQEASEhIXGBgYGhYVFRYTExMTFxcXFxIXEhcXKBISFx8oFx4eHh4cHBYVFRYXEhIXHx8oH0BAQBISEhISE0BAQEBAGiIaGhoaIhoVFRUVExMTExIXHx8SFxcSHxcSEhcfFxIeHhwcHhwVFRUVHxcSEh8oKB81QEABAQEBASlAQEBAQBoaGhoaGhoaFRQVFBMTExMXKBcXFx8fFygSKBcXKBISGxscHBwbFRQUFR8XEhIXEhcXQEA1AQEBAQEpQEBAQEAaGhoaGhoaGhQUFRQTExMTHygoFxIXFxcSEhcfHxcSEhsbGxsbGxUUFBQXEhcoEhcfF0BAQAEBAQEBJEBAQEBAGhoaIhoaGhoUExQUExMTExcXEhISEhcSEhIXHxcSKBcbGhsbGhoTExMUKBcfFyAgIiUlHR0dHR0dHR1AQEBAQCEhISEhISEhIyMjIyMjIyMXHxcSEhcfFxISEigSFx8fGhoaGhoaGhoaGhoiGhoeHiAlJRsbHRoiGhokQEBAQEAhISEhISEhISMjIyMjIyMjFx8fFxISFxISKBcSEhIXKCAgICAgIBoaGhoaGhoaHB4eJSUcGx0kJBwiIkBAQEBAISEhISEhISEjIyMjIyMjIxIXFxIXFxISFx8fFxIXKBIeIB4eIB4aGhoaGhoaGhsbHCUlGhgdJCQcKSlAQEBAQCEhISEhISEhIyMjIyMjIyMSKBcSHx8oKBcXKBIXHx8XHB4cHhwcIhoaGhoaIhoaGhslJRgYHRNAHCkiIkBAQEAhISEhISEhISMjIyMjIyMjKCgfFxcfFxcfFxISEigfFxsbHBsbHAAAAAAAKSkpGhgaKSUgHB0TQB0pGkBAQEBAISEhISEhISEjIyMjIyMjIxIXHxcSFxcfHx8XEhISFxIaGhsaGxoAAAAAACkpKRgYGCklHBwdE0AdKRpAQEBAQCEhISEhISEhIyMjIyMjIyMXFxcSEhIXHxcoEhISEhISGBoYGBgaAAAAAAAjIyMjIyMjIxsbHRNAHSkgIEBAQEAhISEhISEhISMjIyMjIyMjCQwNPTs9Oz0JCQkHBwkJCRgYGBgYGAAAAAAAIyMhISMhISMbGx0TQEBAQEBAQEBAExMTExMTExMICAcGBgcICAkMOTs5Ozk7DAwMDAwMDAwXEigXKSkAAAAAACMhISEhISEhHBwdE0AYJCRAQEBAQBMTExMTExMTCAcGAwMGBwgJDDc5Nzk3OQ0NDQ0NDQ0NEigoFykpAAAAAAAiIiIiIiIiIhwbHRNAGCQkQEBAQEATExMTExMTEwgGBQUFBQYICTc0NzQ3NDc/Dg4ODg4OPxcXHx8pKQAAAAAAIiIiIiIiIiIbGx0TQBgkJEBAQEBAExMTExMTExMIACsFBSsACAw0MjQyNDI0Pjw6ODg6PD4fFxcXAgICAgIAACIiIiIiIiIiGxsdExMTEx4eQEBAQBMTExMTExMTCTYxMQYzNgkxMjEyMTIxMj8+PDo6PD4/FxcXEgICAgICGhoaGhoaGhoiIiIiIiIiGBgYQEBAQEATExMTExMTEzExMDEwCAkMMDEwMTAxMDE+PD48PD48PhcfHxcCAgICAhoaGhoaGhoaIiIiIiIiIkApKUBAQEBAExMTExMTExMwLC8wLzAxMC8wLzAvMC8wPz4/Pj4/Pj8XHxcSAgICAgIaGhoaGhoaGiIiIiIiIiI1JCRAQEBAQBMTExMTExMTLzAvLzAvLi8ZGRkZGRkZGS4vLi8vLi8uKCgXEgICAgICEhcSEhISFx8iIiIiIiIiQCQkQEBAQEAiIiIiIiIiIiIiIiIiIiIiGRkZGRkZGRkvLi0uLi0uLxIXHxcCAgICAhcSEhcXEhIXICAiIgEBAQEBHh5AQEBAIiIiIiIiIiIgICIgICIiIBYWFhYWFhYWLi0uLS0uLS4XFx8XAgICAgIfKBcfHxcSEiAeIhoBAQEBASRAQEBAQCAiICAiIiAgICAgICAgIiAWFhYWFhYWFi8uLSwsLS4vHxcXEgAAAAAAHxcXFxcSEigcHhoaAQEBAQEkQEBAQEAgICAgICAgICAeHiAgHiAgFRUVFRUVFRUuLSwqKiwtLhcXEhcAAAAAABIXHx8XFygXGxwaGgEBAQEBHR1AQEBAHh4gHiAeHiAeHh4eHh4eIBUVFRUVFRUVLy4tLCwtLi8SKBcfAAAmAAAXEhcXFx8XEhsaGhoiGhoiIhopQEBAQB4eHh4eHh4eHBweHhweHhwUFBQUFBQUFC4tLi0tLi0uKCgfHwAmJiYAHygSEhcfHxcaGBoaIhoaGhoiKUBAQEAcHh4cHB4eHBwcHB4cHBwcFBQUFBQUFBQvLi8uLi8uLxcSFxcAACYAAB8XEhISFxcSGBgZGRkZGRkZGRlAQEBAHBweHBwcHBwbGxwcHBsbGxMTExMTExMTPjw+PDw+PD4fFygSAAAAAAASEigXEhISEiclJSUlExMTEyQkQEBAQBscGxsbHBwbGxsbGxwbGxsTExMTExMTEzw6PDo6PDo8FxIoKAAAAAAAEhcfHygSEiglJSUlJRNANUBAKUBAQEAbGxsbHBsbGxsbGhobGhoaExMTExMTExM6ODo4ODo4OhIXHxcRERERERIoFxcSEhcfJSMjJSMTQDVAQClAQEBAGxoaGxsbGhoaGhoaGhoaGhMTExMTExMTODQ4NDQ4NDgSFx8XEQ8PDxEXHxcoEhIoHyUlJScnE0BAQEApQEBAQBIXFygSEhISFxISEigXFxITExMTExMTEzQyNDIyNDI0EhIXEhEPDw8REhISFxISEhIlJSUlJRNAQEBAJEBAQEAXHx8XEhISEhISEhIXHx8XExMTExMTExMyMTIxMTIxMhIoEhcRDw8PERIoFx8oFxcSIyUjIyUaIhoaHBxAQEBAFx8XEhISFygSFxISEhcoEhMTExMTExMTMTAxMDAxMDEXKCgSEQ8PDxESFxIXFx8fKBoaIhoAAAAAAAAkQEBAQBIXKBISFx8XFx8XKBISEhITExMTExMTEzAvMC8vMC8wHx8XFxEPDw8RFx8oEhIXFxIaGhoaAAAAAAAAC0BAQEASEhIXEhIXEigXEhcSEhISGRkZGRkZGRk+PD48Pg0MCRcXFx8RERERERMTExNAQEBAGhoaGh0dHR0dHR1AQEBAEhIXHxcoEhISEhcfKBISEhkWFhkZFhYWPDo8Ojw6DAkgICAgICAgICATExMTNUBAQBoaGiIiIiIiIiIiQEBAQBISFx8XEhISEhIXHxcXKBIWFhYWFhYWFjo4Ojg6OAwJHiAeHiAgHh4gExMTEycnJycnJycnIiIiIiIiIkBAQEASEigXEhIoEhISEigXHx8XFhUWFRUVFRY4NDg0ODQ4CRwcHBweHB4cHhMTExMlJSclJSUlJwEBAQEBAQFAQEBAEhISKBIXFxISEhISEhcfFxUVFRUVFRUWNDI0MjQyNAwcGxscGxscHBsTExMTJSUlJSUlJSUBAQEBAQEBQEBAQCgXEhIXHx8XEhIoEhISFygUFBQVFRQUFTIxMjEyMTIxGxoaGhobGxsaExMTEyMjIyMjIyMjAQEBAQEBAUBAQEAXHxcSEhcXKBIXHxcoEhISFBQUFBQVFBQxMDEwMTAxMBoYGhgaGhgYGhMTExMhISMhISEjIQEBAQEBAQFAQEBAEhcoEhISEhISEhcSEhISEhMTFBMTFBMTMC8wLzAvMC8YGBgYGBgYGBgTExMTISEhISEhISEdHR0dHR0dHUBAQA==",pal:{sf:[[255,255,255],[250,250,250],[245,245,245],[255,224,177],[255,223,180],[255,216,172],[250,212,169],[245,208,166],[240,204,163],[235,200,160],[230,202,160],[180,212,225],[230,196,157],[225,192,154],[220,188,151],[123,212,255],[189,189,189],[91,188,244],[164,155,114],[139,130,95],[134,125,92],[129,120,88],[124,115,85],[110,118,77],[133,107,69],[119,110,81],[128,103,66],[123,99,63],[118,95,60],[83,97,116],[113,91,57],[103,89,63],[108,87,54],[85,93,62],[103,83,51],[80,88,59],[89,80,61],[75,83,56],[255,0,0],[70,78,53],[70,72,59],[64,64,64],[80,50,13],[75,51,8],[75,47,12],[70,44,11],[65,41,10],[60,38,9],[55,35,8],[50,32,7],[45,29,6],[40,27,4],[40,26,5],[25,25,25],[35,24,3],[36,23,4],[35,23,4],[31,20,3],[30,20,3],[26,17,3],[25,17,2],[21,14,2],[20,14,2],[15,10,1],[0,0,0]],t:[[255,255,255],[250,250,250],[245,245,245],[255,224,177],[255,223,180],[255,216,172],[250,212,169],[245,208,166],[240,204,163],[200,100,64],[196,101,64],[180,212,225],[196,98,63],[191,96,62],[187,94,60],[123,212,255],[189,189,189],[91,188,244],[139,78,46],[118,65,38],[114,62,37],[110,60,35],[105,58,34],[53,53,57],[113,54,28],[101,55,32],[109,52,26],[105,50,25],[100,48,24],[83,97,116],[96,46,23],[88,44,25],[92,44,22],[42,42,45],[88,42,20],[39,39,42],[76,40,24],[37,37,40],[255,0,0],[35,35,38],[35,35,38],[64,64,64],[68,25,5],[64,26,3],[64,24,5],[60,22,4],[55,20,4],[51,19,4],[47,18,3],[42,16,3],[38,14,2],[34,14,2],[34,13,2],[25,25,25],[30,12,1],[31,12,2],[30,12,2],[26,10,1],[26,10,1],[26,17,3],[25,17,2],[21,14,2],[20,14,2],[15,10,1],[0,0,0]],dm:[[255,255,255],[250,250,250],[245,245,245],[255,224,177],[255,223,180],[255,216,172],[250,212,169],[245,208,166],[240,204,163],[247,140,56],[242,141,56],[180,212,225],[242,137,55],[236,134,54],[231,132,53],[123,212,255],[189,189,189],[91,188,244],[172,108,40],[146,91,33],[141,88,32],[135,84,31],[130,80,30],[203,127,30],[140,75,24],[125,77,28],[134,72,23],[129,69,22],[124,66,21],[83,97,116],[119,64,20],[108,62,22],[113,61,19],[160,100,24],[108,58,18],[151,95,23],[93,56,21],[143,89,21],[255,0,0],[134,84,20],[134,84,20],[64,64,64],[84,35,5],[79,36,3],[79,33,4],[74,31,4],[68,29,4],[63,27,3],[58,24,3],[52,22,2],[47,20,2],[42,19,1],[42,18,2],[25,25,25],[37,17,1],[38,16,1],[37,16,1],[33,14,1],[32,14,1],[26,17,3],[25,17,2],[21,14,2],[20,14,2],[15,10,1],[0,0,0]]},g:{body:{p:[2546,12729,-2546,2546,12729,-2546,2546,12729,-2546,2546,12729,2546,2546,12729,2546,2546,12729,2546,2546,10911,2546,2546,10911,2546,2546,10911,2546,2546,10911,2546,2546,10911,2546,2546,10911,-2546,2546,10911,-2546,2546,10911,-2546,-2546,10911,2546,-2546,10911,2546,-2546,10911,2546,-2546,10911,2546,-2546,10911,2546,-2546,12729,2546,-2546,12729,2546,-2546,12729,2546,-2546,12729,-2546,-2546,12729,-2546,-2546,12729,-2546,-2546,10911,-2546,-2546,10911,-2546,-2546,10911,-2546,-2546,9092,2546,-2546,9092,2546,2546,9092,2546,2546,9092,2546,-2546,10911,-727,-2546,9092,-727,2546,9092,-727,2546,10911,-727,-2424,10911,-1940,-2424,10911,-1940,-2424,10911,-1940,-2424,10911,-1333,-2424,10911,-1333,-2424,10911,-1333,-1212,7274,-1212,-1212,7274,-1212,-1212,7274,-1212,-1212,7274,-1212,-1212,7274,-1212,-1212,7274,-2061,-1212,7274,-2061,-1212,7274,-2061,-1212,7274,-2061,-1212,7274,-2061,-2485,7274,-1333,-2485,7274,-1333,-2485,7274,-1333,-2485,7274,-1333,-2485,10911,-1333,-2485,10911,-1333,-2485,10911,-1333,-2485,10911,-1940,-2485,10911,-1940,-2485,10911,-1940,-2485,7274,-1940,-2485,7274,-1940,-2485,7274,-1940,-2485,7274,-1940,-1212,7213,-2061,-1212,7213,-2061,-1212,7213,-2061,-1212,7213,-2061,-1212,7213,-1212,-1212,7213,-1212,-1212,7213,-1212,-1212,7213,-1212,-2485,7213,-1333,-2485,7213,-1333,-2485,7213,-1333,-2485,7213,-1940,-2485,7213,-1940,-2485,7213,-1940,2485,7213,-1333,2485,7213,-1333,2485,7213,-1333,2485,7213,-1940,2485,7213,-1940,2485,7213,-1940,2485,10911,-1940,2485,10911,-1940,2485,10911,-1940,2485,10911,-1333,2485,10911,-1333,2485,10911,-1333,1212,7213,-2061,1212,7213,-2061,1212,7213,-2061,1212,7213,-2061,1212,7213,-1212,1212,7213,-1212,1212,7213,-1212,1212,7213,-1212,1212,7274,-2061,1212,7274,-2061,1212,7274,-2061,1212,7274,-2061,1212,7274,-1212,1212,7274,-1212,1212,7274,-1212,1212,7274,-1212,2424,7213,-1940,2424,7213,-1940,2424,7213,-1940,2424,7213,-1940,2424,7213,-1333,2424,7213,-1333,2424,7213,-1333,2424,7213,-1333,2424,10911,-1940,2424,10911,-1940,2424,10911,-1940,2424,10911,-1940,2424,10911,-1333,2424,10911,-1333,2424,10911,-1333,2424,10911,-1333,2424,7274,-2424,2424,7274,-2424,2424,7274,-2424,-2424,7274,-2424,-2424,7274,-2424,-2424,7274,-2424,-2424,12123,-2424,-2424,12123,-2424,-2424,12123,-2424,2424,12123,-2424,2424,12123,-2424,2424,12123,-2424,2424,7274,2424,2424,7274,2424,2424,7274,2424,2424,12123,2424,2424,12123,2424,2424,12123,2424,-2424,7274,2424,-2424,7274,2424,-2424,7274,2424,-2424,12123,2424,-2424,12123,2424,-2424,12123,2424,1561,743,3864,1561,743,3864,1561,743,3864,-1561,743,3864,-1561,743,3864,-1561,743,3864,-1561,5137,3864,-1561,5137,3864,-1561,5137,3864,1561,5137,3864,1561,5137,3864,1561,5137,3864,1561,743,3925,1561,743,3925,1561,743,3925,1561,5137,3925,1561,5137,3925,1561,5137,3925,-1561,743,3925,-1561,743,3925,-1561,743,3925,-1561,5137,3925,-1561,5137,3925,-1561,5137,3925,-1559,745,3076,-1559,745,3076,-1559,745,3076,-1559,745,3076,1559,745,3076,1559,745,3076,1559,745,3076,1559,745,3076,1559,745,3864,1559,745,3864,1559,745,3864,1559,745,3864,-1559,745,3864,-1559,745,3864,-1559,745,3864,-1559,745,3864,-1516,788,3864,-1516,788,3864,-1516,788,3864,-1516,788,3864,1516,788,3864,1516,788,3864,1516,788,3864,1516,788,3864,1516,788,3076,1516,788,3076,1516,788,3076,1516,788,3076,-1516,788,3076,-1516,788,3076,-1516,788,3076,-1516,788,3076,1559,5135,3076,1559,5135,3076,1559,5135,3076,1559,5135,3076,1559,5135,3864,1559,5135,3864,1559,5135,3864,1559,5135,3864,1516,5092,3864,1516,5092,3864,1516,5092,3864,1516,5092,3864,1516,5092,3076,1516,5092,3076,1516,5092,3076,1516,5092,3076,-1559,5135,3076,-1559,5135,3076,-1559,5135,3076,-1559,5135,3076,-1559,5135,3864,-1559,5135,3864,-1559,5135,3864,-1559,5135,3864,-1516,5092,3864,-1516,5092,3864,-1516,5092,3864,-1516,5092,3864,-1516,5092,3076,-1516,5092,3076,-1516,5092,3076,-1516,5092,3076,1561,743,3031,1561,743,3031,1561,743,3031,-1561,743,3031,-1561,743,3031,-1561,743,3031,-1561,5137,3031,-1561,5137,3031,-1561,5137,3031,1561,5137,3031,1561,5137,3031,1561,5137,3031,1561,743,3091,1561,743,3091,1561,743,3091,1561,5137,3091,1561,5137,3091,1561,5137,3091,-1561,743,3091,-1561,743,3091,-1561,743,3091,-1561,5137,3091,-1561,5137,3091,-1561,5137,3091,2424,1,-1212,2424,1,-1212,2424,1,-1212,-2424,1,-1212,-2424,1,-1212,-2424,1,-1212,-2424,7274,-1212,-2424,7274,-1212,-2424,7274,-1212,2424,7274,-1212,2424,7274,-1212,2424,7274,-1212,2424,1,1212,2424,1,1212,2424,1,1212,2424,7274,1212,2424,7274,1212,2424,7274,1212,-2424,1,1212,-2424,1,1212,-2424,1,1212,-2424,7274,1212,-2424,7274,1212,-2424,7274,1212,2485,1,1257,2485,1,1257,2485,1,1257,2485,1,1257,2485,1,-1257,2485,1,-1257,2485,1,-1257,2485,1,-1257,2485,4850,-1257,2485,4850,-1257,2485,4850,-1257,2485,4850,-1257,2485,4850,1257,2485,4850,1257,2485,4850,1257,2485,4850,1257,2442,4850,1214,2442,4850,1214,2442,4850,1214,2442,4850,1214,2442,4850,-1214,2442,4850,-1214,2442,4850,-1214,2442,4850,-1214,2442,1,-1214,2442,1,-1214,2442,1,-1214,2442,1,-1214,2442,1,1214,2442,1,1214,2442,1,1214,2442,1,1214,-2485,1,-1257,-2485,1,-1257,-2485,1,-1257,-2485,1,-1257,-2485,4850,-1257,-2485,4850,-1257,-2485,4850,-1257,-2485,4850,-1257,-2442,4850,-1214,-2442,4850,-1214,-2442,4850,-1214,-2442,4850,-1214,-2442,1,-1214,-2442,1,-1214,-2442,1,-1214,-2442,1,-1214,-2485,1,1257,-2485,1,1257,-2485,1,1257,-2485,1,1257,-2485,4850,1257,-2485,4850,1257,-2485,4850,1257,-2485,4850,1257,-2442,4850,1214,-2442,4850,1214,-2442,4850,1214,-2442,4850,1214,-2442,1,1214,-2442,1,1214,-2442,1,1214,-2442,1,1214,1212,4850,-1212,1212,4850,-1212,1212,4850,-1212,1273,7274,-1212,1273,7274,-1212,1273,7274,-1212,1273,7274,-1212,1273,7274,-1212,1273,7274,-1258,1273,7274,-1258,1273,7274,-1258,1273,7274,-1258,1212,4850,-1258,1212,4850,-1258,1212,4850,-1258,1758,7274,-1258,1758,7274,-1258,1758,7274,-1258,1758,7274,-1258,1758,7274,-1212,1758,7274,-1212,1758,7274,-1212,1758,7274,-1212,1758,7274,-1212,1818,4850,-1212,1818,4850,-1212,1818,4850,-1212,1818,4850,-1258,1818,4850,-1258,1818,4850,-1258,1273,7335,-1258,1273,7335,-1258,1273,7335,-1258,1273,7335,-1212,1273,7335,-1212,1273,7335,-1212,1273,7335,-1212,1758,7335,-1212,1758,7335,-1212,1758,7335,-1212,1758,7335,-1212,1758,7335,-1258,1758,7335,-1258,1758,7335,-1258,1758,7274,1258,1758,7274,1258,1758,7274,1258,1758,7274,1258,1758,7335,1273,1758,7335,1273,1758,7335,1273,1273,7335,1273,1273,7335,1273,1273,7335,1273,1273,7274,1258,1273,7274,1258,1273,7274,1258,1273,7274,1258,1273,7335,1212,1273,7335,1212,1273,7335,1212,1273,7335,1212,1758,7335,1212,1758,7335,1212,1758,7335,1212,1758,7335,1212,1758,7274,1212,1758,7274,1212,1758,7274,1212,1758,7274,1212,1758,7274,1212,1273,7274,1212,1273,7274,1212,1273,7274,1212,1273,7274,1212,1273,7274,1212,1818,4850,1212,1818,4850,1212,1818,4850,1212,1818,4850,1258,1818,4850,1258,1818,4850,1258,1212,4850,1258,1212,4850,1258,1212,4850,1258,1212,4850,1212,1212,4850,1212,1212,4850,1212,-2121,667,-2e3,-2121,667,-2e3,-2121,667,-2e3,-2121,667,-1273,-2121,667,-1273,-2121,667,-1273,-2121,1880,-1273,-2121,1880,-1273,-2121,1880,-1273,-2121,1880,-1273,-2121,1880,-2e3,-2121,1880,-2e3,-2121,1880,-2e3,-2121,1880,-2e3,-909,1880,-1273,-909,1880,-1273,-909,1880,-1273,-909,1880,-1273,-909,667,-1273,-909,667,-1273,-909,667,-1273,-909,667,-2e3,-909,667,-2e3,-909,667,-2e3,-909,1880,-2e3,-909,1880,-2e3,-909,1880,-2e3,-909,1880,-2e3,-1712,3324,-2e3,-1712,3324,-2e3,-1712,3324,-2e3,-1712,3324,-1273,-1712,3324,-1273,-1712,3324,-1273,-592,2860,-1273,-592,2860,-1273,-592,2860,-1273,-592,2860,-2e3,-592,2860,-2e3,-592,2860,-2e3,-849,607,-2061,-849,607,-2061,-849,607,-2061,-2182,607,-2061,-2182,607,-2061,-2182,607,-2061,-2182,667,-2061,-2182,667,-2061,-2182,667,-2061,-849,667,-2061,-849,667,-2061,-849,667,-2061,-849,607,-1258,-849,607,-1258,-849,607,-1258,-849,667,-1258,-849,667,-1258,-849,667,-1258,-2182,607,-1258,-2182,607,-1258,-2182,607,-1258,-2182,667,-1258,-2182,667,-1258,-2182,667,-1258,-844,667,-1208,-844,667,-1208,-844,667,-2065,-844,667,-2065,-844,667,-2065,-844,667,-2065,-844,1728,-2065,-844,1728,-2065,-844,1728,-2065,-844,1728,-2065,-844,1728,-1208,-844,1728,-1208,-887,1728,-1251,-887,1728,-1251,-887,1728,-2022,-887,1728,-2022,-887,1728,-2022,-887,1728,-2022,-887,667,-2022,-887,667,-2022,-887,667,-2022,-887,667,-2022,-887,667,-1251,-887,667,-1251,-2186,667,-2065,-2186,667,-2065,-2186,667,-2065,-2186,667,-2065,-2186,1728,-2065,-2186,1728,-2065,-2186,1728,-2065,-2186,1728,-2065,-2143,1728,-2022,-2143,1728,-2022,-2143,1728,-2022,-2143,1728,-2022,-2143,667,-2022,-2143,667,-2022,-2143,667,-2022,-2143,667,-2022,-2186,667,-1208,-2186,667,-1208,-2186,1728,-1208,-2186,1728,-1208,-2143,1728,-1251,-2143,1728,-1251,-2143,667,-1251,-2143,667,-1251,-1030,3940,-1758,-1030,3940,-1758,-1030,3940,-1758,-2e3,3940,-1758,-2e3,3940,-1758,-2e3,3940,-1758,-2e3,4001,-1758,-2e3,4001,-1758,-2e3,4001,-1758,-1030,4001,-1758,-1030,4001,-1758,-1030,4001,-1758,-1030,3940,-1258,-1030,3940,-1258,-1030,3940,-1258,-1030,4001,-1258,-1030,4001,-1258,-1030,4001,-1258,-2e3,3940,-1258,-2e3,3940,-1258,-2e3,3940,-1258,-2e3,4001,-1258,-2e3,4001,-1258,-2e3,4001,-1258,-1026,4001,-1208,-1026,4001,-1208,-1026,4001,-1762,-1026,4001,-1762,-1026,4001,-1762,-1026,4001,-1762,-1026,4759,-1762,-1026,4759,-1762,-1026,4759,-1762,-1026,4759,-1762,-1026,4759,-1208,-1026,4759,-1208,-1054,4759,-1251,-1054,4759,-1251,-1054,4759,-1734,-1054,4759,-1734,-1054,4759,-1734,-1054,4759,-1734,-1054,4001,-1734,-1054,4001,-1734,-1054,4001,-1734,-1054,4001,-1734,-1054,4001,-1251,-1054,4001,-1251,-2004,4001,-1762,-2004,4001,-1762,-2004,4001,-1762,-2004,4001,-1762,-2004,4759,-1762,-2004,4759,-1762,-2004,4759,-1762,-2004,4759,-1762,-1977,4759,-1734,-1977,4759,-1734,-1977,4759,-1734,-1977,4759,-1734,-1977,4001,-1734,-1977,4001,-1734,-1977,4001,-1734,-1977,4001,-1734,-2004,4001,-1208,-2004,4001,-1208,-2004,4759,-1208,-2004,4759,-1208,-1977,4759,-1251,-1977,4759,-1251,-1977,4001,-1251,-1977,4001,-1251,-1061,4001,-1727,-1061,4001,-1727,-1061,4001,-1727,-1970,4001,-1727,-1970,4001,-1727,-1970,4001,-1727,-1970,5213,-1727,-1970,5213,-1727,-1970,5213,-1727,-1061,5213,-1727,-1061,5213,-1727,-1061,5213,-1727,-1061,4001,-1273,-1061,4001,-1273,-1061,4001,-1273,-1061,5213,-1273,-1061,5213,-1273,-1061,5213,-1273,-1970,4001,-1273,-1970,4001,-1273,-1970,4001,-1273,-1970,5213,-1273,-1970,5213,-1273,-1970,5213,-1273,-1606,5213,-1500,-1606,5213,-1500,-1606,5213,-1500,-1606,5213,-1500,-1758,5213,-1349,-1758,5213,-1349,-1758,5213,-1349,-1758,5213,-1349,-1758,5213,-1500,-1758,5213,-1500,-1758,5213,-1500,-1758,5213,-1500,-1606,5819,-1500,-1606,5819,-1500,-1606,5819,-1500,-1606,5819,-1500,-1758,5819,-1349,-1758,5819,-1349,-1758,5819,-1349,-1758,5819,-1349,-1758,5819,-1500,-1758,5819,-1500,-1758,5819,-1500,-1758,5819,-1500,-1758,5213,-1652,-1758,5213,-1652,-1758,5213,-1652,-1758,5213,-1652,-1758,5819,-1652,-1758,5819,-1652,-1758,5819,-1652,-1758,5819,-1652,-1909,5213,-1500,-1909,5213,-1500,-1909,5213,-1500,-1909,5213,-1500,-1909,5819,-1500,-1909,5819,-1500,-1909,5819,-1500,-1909,5819,-1500,606,4092,-1318,606,4092,-1318,606,4092,-1318,-606,4092,-1318,-606,4092,-1318,-606,4092,-1318,-606,4698,-1318,-606,4698,-1318,-606,4698,-1318,606,4698,-1318,606,4698,-1318,606,4698,-1318,606,4092,-1258,606,4092,-1258,606,4092,-1258,606,4698,-1258,606,4698,-1258,606,4698,-1258,-606,4092,-1258,-606,4092,-1258,-606,4092,-1258,-606,4698,-1258,-606,4698,-1258,-606,4698,-1258,2424,1,1212,2424,1,1212,2424,1,1212,-2424,1,1212,-2424,1,1212,-2424,1,1212,-2424,6668,1212,-2424,6668,1212,-2424,6668,1212,2424,6668,1212,2424,6668,1212,2424,6668,1212,2424,1,3031,2424,1,3031,2424,1,3031,2424,6668,3031,2424,6668,3031,2424,6668,3031,-2424,1,3031,-2424,1,3031,-2424,1,3031,-2424,6668,3031,-2424,6668,3031,-2424,6668,3031,-2355,2425,1385,-2355,2425,1385,-3463,2425,1385,-3463,2425,1385,-3463,2425,1385,-3463,2425,1385,-3463,4850,1385,-3463,4850,1385,-3463,4850,1385,-3463,4850,1385,-2355,4850,1385,-2355,4850,1385,-2398,4850,1428,-2398,4850,1428,-3421,4850,1428,-3421,4850,1428,-3421,4850,1428,-3421,4850,1428,-3421,2425,1428,-3421,2425,1428,-3421,2425,1428,-3421,2425,1428,-2398,2425,1428,-2398,2425,1428,-3463,2425,2857,-3463,2425,2857,-3463,2425,2857,-3463,2425,2857,-3463,4850,2857,-3463,4850,2857,-3463,4850,2857,-3463,4850,2857,-3421,4850,2815,-3421,4850,2815,-3421,4850,2815,-3421,4850,2815,-3421,2425,2815,-3421,2425,2815,-3421,2425,2815,-3421,2425,2815,-2355,2425,2857,-2355,2425,2857,-2355,4850,2857,-2355,4850,2857,-2398,4850,2815,-2398,4850,2815,-2398,2425,2815,-2398,2425,2815,3070,3031,2464,3070,3031,2464,3070,3031,2464,3070,3031,2464,3070,3031,1779,3070,3031,1779,3070,3031,1779,3070,3031,1779,3070,4243,1779,3070,4243,1779,3070,4243,1779,3070,4243,1779,3070,4243,2464,3070,4243,2464,3070,4243,2464,3070,4243,2464,3028,4243,2421,3028,4243,2421,3028,4243,2421,3028,4243,2421,3028,4243,1821,3028,4243,1821,3028,4243,1821,3028,4243,1821,3028,3031,1821,3028,3031,1821,3028,3031,1821,3028,3031,1821,3028,3031,2421,3028,3031,2421,3028,3031,2421,3028,3031,2421,2385,3031,1779,2385,3031,1779,2385,4243,1779,2385,4243,1779,2428,4243,1821,2428,4243,1821,2428,3031,1821,2428,3031,1821,2385,3031,2464,2385,3031,2464,2385,4243,2464,2385,4243,2464,2428,4243,2421,2428,4243,2421,2428,3031,2421,2428,3031,2421,1678,5001,3935,1678,5001,3935,1678,5001,3935,1678,5001,3935,1678,5001,3005,1678,5001,3005,1678,758,3005,1678,758,3005,1678,758,3935,1678,758,3935,1678,758,3935,1678,758,3935,2106,758,2576,2106,758,2576,2106,758,4364,2106,758,4364,2106,758,4364,2106,758,4364,2106,5001,4364,2106,5001,4364,2106,5001,4364,2106,5001,4364,2106,5001,2576,2106,5001,2576,-2106,758,2576,-2106,758,2576,-2106,758,4364,-2106,758,4364,-2106,758,4364,-2106,758,4364,-2106,5001,4364,-2106,5001,4364,-2106,5001,4364,-2106,5001,4364,-2106,5001,2576,-2106,5001,2576,-1678,5001,3005,-1678,5001,3005,-1678,5001,3935,-1678,5001,3935,-1678,5001,3935,-1678,5001,3935,-1678,758,3935,-1678,758,3935,-1678,758,3935,-1678,758,3935,-1678,758,3005,-1678,758,3005,2106,607,3031,2106,607,3031,2106,607,3031,-2106,607,3031,-2106,607,3031,-2106,607,3031,-2106,758,3031,-2106,758,3031,-2106,758,3031,2106,758,3031,2106,758,3031,2106,758,3031,2106,607,4364,2106,607,4364,2106,607,4364,2106,758,4364,2106,758,4364,2106,758,4364,-2106,607,4364,-2106,607,4364,-2106,607,4364,-2106,758,4364,-2106,758,4364,-2106,758,4364,2515,-454,-1303,2515,-454,-1303,2515,-454,-1303,-2515,-454,-1303,-2515,-454,-1303,-2515,-454,-1303,-2515,-151,-1303,-2515,-151,-1303,-2515,-151,-1303,2515,-151,-1303,2515,-151,-1303,2515,-151,-1303,2515,-454,1303,2515,-454,1303,2515,-454,1303,2515,-151,1303,2515,-151,1303,2515,-151,1303,-2515,-454,1303,-2515,-454,1303,-2515,-454,1303,-2515,-151,1303,-2515,-151,1303,-2515,-151,1303,606,5456,3031,606,5456,3031,606,5456,3031,-606,5456,3031,-606,5456,3031,-606,5456,3031,-606,6062,3031,-606,6062,3031,-606,6062,3031,606,6062,3031,606,6062,3031,606,6062,3031,606,5456,3091,606,5456,3091,606,5456,3091,606,6062,3091,606,6062,3091,606,6062,3091,-606,5456,3091,-606,5456,3091,-606,5456,3091,-606,6062,3091,-606,6062,3091,-606,6062,3091,909,667,-2e3,909,667,-2e3,909,667,-2e3,909,667,-1273,909,667,-1273,909,667,-1273,909,1880,-1273,909,1880,-1273,909,1880,-1273,909,1880,-1273,909,1880,-2e3,909,1880,-2e3,909,1880,-2e3,909,1880,-2e3,2121,1880,-1273,2121,1880,-1273,2121,1880,-1273,2121,1880,-1273,2121,667,-1273,2121,667,-1273,2121,667,-1273,2121,667,-2e3,2121,667,-2e3,2121,667,-2e3,2121,1880,-2e3,2121,1880,-2e3,2121,1880,-2e3,2121,1880,-2e3,1319,3324,-2e3,1319,3324,-2e3,1319,3324,-2e3,1319,3324,-1273,1319,3324,-1273,1319,3324,-1273,2439,2860,-1273,2439,2860,-1273,2439,2860,-1273,2439,2860,-2e3,2439,2860,-2e3,2439,2860,-2e3,2186,667,-1208,2186,667,-1208,2186,667,-2065,2186,667,-2065,2186,667,-2065,2186,667,-2065,2186,1728,-2065,2186,1728,-2065,2186,1728,-2065,2186,1728,-2065,2186,1728,-1208,2186,1728,-1208,2143,1728,-1251,2143,1728,-1251,2143,1728,-2022,2143,1728,-2022,2143,1728,-2022,2143,1728,-2022,2143,667,-2022,2143,667,-2022,2143,667,-2022,2143,667,-2022,2143,667,-1251,2143,667,-1251,844,667,-2065,844,667,-2065,844,667,-2065,844,667,-2065,844,1728,-2065,844,1728,-2065,844,1728,-2065,844,1728,-2065,887,1728,-2022,887,1728,-2022,887,1728,-2022,887,1728,-2022,887,667,-2022,887,667,-2022,887,667,-2022,887,667,-2022,844,667,-1208,844,667,-1208,844,1728,-1208,844,1728,-1208,887,1728,-1251,887,1728,-1251,887,667,-1251,887,667,-1251,2182,607,-2061,2182,607,-2061,2182,607,-2061,849,607,-2061,849,607,-2061,849,607,-2061,849,667,-2061,849,667,-2061,849,667,-2061,2182,667,-2061,2182,667,-2061,2182,667,-2061,2182,607,-1258,2182,607,-1258,2182,607,-1258,2182,667,-1258,2182,667,-1258,2182,667,-1258,849,607,-1258,849,607,-1258,849,607,-1258,849,667,-1258,849,667,-1258,849,667,-1258,-606,667,-2e3,-606,667,-2e3,-606,667,-2e3,-606,667,-1273,-606,667,-1273,-606,667,-1273,-606,1880,-1273,-606,1880,-1273,-606,1880,-1273,-606,1880,-1273,-606,1880,-2e3,-606,1880,-2e3,-606,1880,-2e3,-606,1880,-2e3,606,1880,-1273,606,1880,-1273,606,1880,-1273,606,1880,-1273,606,667,-1273,606,667,-1273,606,667,-1273,606,667,-2e3,606,667,-2e3,606,667,-2e3,606,1880,-2e3,606,1880,-2e3,606,1880,-2e3,606,1880,-2e3,-196,3324,-2e3,-196,3324,-2e3,-196,3324,-2e3,-196,3324,-1273,-196,3324,-1273,-196,3324,-1273,924,2860,-1273,924,2860,-1273,924,2860,-1273,924,2860,-2e3,924,2860,-2e3,924,2860,-2e3,671,667,-1208,671,667,-1208,671,667,-2065,671,667,-2065,671,667,-2065,671,667,-2065,671,1728,-2065,671,1728,-2065,671,1728,-2065,671,1728,-2065,671,1728,-1208,671,1728,-1208,628,1728,-1251,628,1728,-1251,628,1728,-2022,628,1728,-2022,628,1728,-2022,628,1728,-2022,628,667,-2022,628,667,-2022,628,667,-2022,628,667,-2022,628,667,-1251,628,667,-1251,-671,667,-2065,-671,667,-2065,-671,667,-2065,-671,667,-2065,-671,1728,-2065,-671,1728,-2065,-671,1728,-2065,-671,1728,-2065,-628,1728,-2022,-628,1728,-2022,-628,1728,-2022,-628,1728,-2022,-628,667,-2022,-628,667,-2022,-628,667,-2022,-628,667,-2022,-671,667,-1208,-671,667,-1208,-671,1728,-1208,-671,1728,-1208,-628,1728,-1251,-628,1728,-1251,-628,667,-1251,-628,667,-1251,667,607,-2061,667,607,-2061,667,607,-2061,-667,607,-2061,-667,607,-2061,-667,607,-2061,-667,667,-2061,-667,667,-2061,-667,667,-2061,667,667,-2061,667,667,-2061,667,667,-2061,667,607,-1258,667,607,-1258,667,607,-1258,667,667,-1258,667,667,-1258,667,667,-1258,-667,607,-1258,-667,607,-1258,-667,607,-1258,-667,667,-1258,-667,667,-1258,-667,667,-1258,-1273,7274,-1258,-1273,7274,-1258,-1273,7274,-1258,-1273,7274,-1258,-1273,7274,-1212,-1273,7274,-1212,-1273,7274,-1212,-1273,7274,-1212,-1273,7274,-1212,-1212,4850,-1212,-1212,4850,-1212,-1212,4850,-1212,-1212,4850,-1258,-1212,4850,-1258,-1212,4850,-1258,-1818,4850,-1212,-1818,4850,-1212,-1818,4850,-1212,-1758,7274,-1212,-1758,7274,-1212,-1758,7274,-1212,-1758,7274,-1212,-1758,7274,-1212,-1758,7274,-1258,-1758,7274,-1258,-1758,7274,-1258,-1758,7274,-1258,-1818,4850,-1258,-1818,4850,-1258,-1818,4850,-1258,-1758,7335,-1212,-1758,7335,-1212,-1758,7335,-1212,-1758,7335,-1212,-1273,7335,-1212,-1273,7335,-1212,-1273,7335,-1212,-1273,7335,-1212,-1273,7335,-1258,-1273,7335,-1258,-1273,7335,-1258,-1758,7335,-1258,-1758,7335,-1258,-1758,7335,-1258,-1273,7335,1273,-1273,7335,1273,-1273,7335,1273,-1758,7335,1273,-1758,7335,1273,-1758,7335,1273,-1758,7274,1258,-1758,7274,1258,-1758,7274,1258,-1758,7274,1258,-1273,7274,1258,-1273,7274,1258,-1273,7274,1258,-1273,7274,1258,-1758,7335,1212,-1758,7335,1212,-1758,7335,1212,-1758,7335,1212,-1273,7335,1212,-1273,7335,1212,-1273,7335,1212,-1273,7335,1212,-1758,7274,1212,-1758,7274,1212,-1758,7274,1212,-1758,7274,1212,-1758,7274,1212,-1273,7274,1212,-1273,7274,1212,-1273,7274,1212,-1273,7274,1212,-1273,7274,1212,-1212,4850,1258,-1212,4850,1258,-1212,4850,1258,-1818,4850,1258,-1818,4850,1258,-1818,4850,1258,-1818,4850,1212,-1818,4850,1212,-1818,4850,1212,-1212,4850,1212,-1212,4850,1212,-1212,4850,1212],t:[7031,1e4,1250,5156,7969,5312,1250,3906,5e3,3125,6719,5312,2500,5156,5e3,2656,8281,9531,6719,4844,7656,7969,7031,9531,2500,3906,7969,4844,3750,2656,8438,8438,1250,5156,3750,2656,7031,9531,3750,3125,0,3906,3750,3125,2500,3125,8281,1e4,0,5156,2500,2656,8281,9531,1250,3906,8438,7969,7031,9062,8281,9062,7656,7500,7656,8438,7656,7969,8438,7500,8438,7969,5312,2344,1094,781,1688,2031,7969,4839,1094,625,1531,2031,938,938,7969,3850,8281,1406,0,1406,1500,1094,938,938,5625,1406,9062,1875,8281,1562,1719,1094,1250,781,7656,938,625,938,7656,3955,7656,1875,938,625,7952,4844,7500,1875,938,781,5312,1719,1094,781,7500,938,1250,938,5312,1407,938,781,9062,1719,5469,938,8438,1875,938,781,8438,2031,5469,1156,0,1250,1250,625,625,781,5156,1125,1094,625,1250,781,5156,969,1406,781,5017,1391,7656,938,5295,1391,1406,625,7812,938,5295,2344,9375,8750,7812,1875,9375,8594,5017,2344,7656,1875,8438,1719,9062,1875,5469,938,5625,1391,9062,2031,5469,1156,625,1250,4688,1391,1094,1094,8438,1875,8906,1562,5625,1406,1312,1094,8906,1406,625,1406,4688,1406,5311,1391,1250,625,5781,969,5311,1391,1250,781,5781,1125,5002,1391,5002,1391,1125,2031,5311,2344,9219,8750,5311,2344,1281,2031,9219,8594,5002,2344,5002,2344,1250,5156,3750,5e3,5e3,8750,2500,5e3,2500,5156,5e3,5e3,2500,6250,2500,6406,5e3,6250,1250,6406,3750,6250,5e3,1e4,3750,6250,5e3,7500,3750,8750,3750,7500,5e3,8750,3750,1e4,3750,5e3,5e3,6250,3750,7500,3750,6250,5e3,7500,3750,8750,5625,7812,8281,6719,2812,781,2812,781,6406,7812,9062,6719,2812,1875,6406,8906,9062,6875,5625,8906,8281,6875,2812,1875,8281,6875,6406,6719,2656,781,8281,7031,6406,7812,2656,1875,2969,781,9062,6875,5625,6719,2969,1875,9062,7031,5625,7812,9375,9375,9413,1e4,8438,5647,8281,3594,8438,4844,9100,3750,9062,3594,8281,9219,2500,743,9085,8594,9062,3750,8281,9375,9375,9531,8281,3750,2500,743,8281,8594,9062,6719,2656,754,8292,8750,8281,9844,9375,9688,9074,8750,2344,754,8281,6719,9375,9531,8281,4855,9089,3906,8281,6562,9402,9844,8281,5636,9062,6562,8281,9688,7969,3750,8281,3906,5781,1562,9375,9219,2500,1875,9085,8594,5781,1719,9375,9375,8281,9688,2344,1864,9074,8438,9062,6562,8281,9531,7980,3906,8438,3917,9062,6406,8281,9375,8281,4710,8281,1e4,6562,1562,8281,9531,6562,1719,8281,8594,2500,1875,8281,6562,2656,1864,8292,8438,9375,9844,8438,4699,8292,9844,8281,6406,9375,9688,5625,5625,8281,3281,3125,781,7188,781,6406,5625,9062,3281,7188,1875,6406,6719,9062,3438,5625,6719,8281,3438,3125,1875,8281,3438,6719,4531,2969,781,8281,3594,6719,5625,2969,1875,7344,781,9062,3438,5938,4531,7344,1875,9062,3594,5938,5625,0,8125,6406,7500,4375,3125,4375,3125,1250,8125,7656,7500,4375,5e3,1250,1e4,7656,8125,0,1e4,6406,8125,4375,5e3,6406,8125,2500,8125,3750,3125,6406,8750,2500,1e4,3750,5e3,5e3,3125,7656,8125,1250,8125,5e3,5e3,7656,8750,1250,1e4,9250,7500,6719,1586,3750,6250,1250,2656,2500,8750,6719,938,3e3,1875,1875,2656,2500,1e4,8929,3125,3281,750,1875,3906,3281,750,8281,3125,3750,7500,1250,3906,2500,3906,0,6406,8292,3281,3438,761,1875,3906,8918,3281,3125,761,3750,8750,1875,2656,6562,949,2989,2031,3750,7500,2500,2656,0,5156,9239,7344,6562,1575,5938,2656,3750,8750,1719,1875,6719,938,5938,3906,3750,1e4,3281,2031,8461,1719,8450,1562,3125,2020,2500,8750,7031,1e4,1730,2031,6875,949,2500,7500,7031,8750,6562,2656,6719,1586,7969,7500,2500,6250,6562,3906,7812,1719,3281,2031,2500,7500,1250,6406,7824,1562,3438,2020,6406,1e4,1250,5156,6875,1575,7980,7344,6406,8750,6094,938,7031,938,7031,1090,9062,2812,9062,5625,6094,1562,2188,938,7031,1716,9219,2812,6250,1562,953,1562,9062,2656,6250,938,938,938,7031,781,1078,1562,9219,2656,6250,1562,7500,781,2031,938,6906,1719,6406,1562,7656,781,8438,7500,6875,938,6875,1094,6406,938,1094,938,6875,781,6250,938,9219,2969,9062,2812,9219,3281,9062,2969,9062,5781,8594,8281,9219,3125,8438,8281,9062,3125,7656,938,8438,7656,9219,2812,9062,3281,7500,938,7969,781,2203,1562,8594,5e3,1887,625,7656,781,7969,938,1891,781,9062,2188,7812,781,8125,938,9066,2031,5938,1562,8125,781,2328,1562,8438,5781,9219,2188,7812,938,8594,7656,7656,938,8438,7656,1875,781,9062,7656,8578,5625,2031,1562,8438,5e3,1875,625,9062,7500,8438,5625,9219,2031,6094,1562,8453,5625,2188,1562,8594,5e3,7812,781,8438,4375,7812,938,2188,938,8594,4375,5938,938,7969,938,2344,938,6094,938,8438,5e3,7969,781,9062,5e3,8438,2500,9219,4375,8906,5e3,9219,4219,8750,2812,8906,4688,7031,1094,8750,2500,7106,4531,9062,4688,7188,1094,5627,5625,8438,2188,8438,2500,7020,4834,9062,2969,9062,4375,8906,4219,8438,2812,9062,4688,8750,2500,8906,4375,8906,4688,5928,5540,8750,2188,8906,2969,8906,4375,7188,781,5627,5238,8438,781,7031,781,6719,4531,8594,781,6755,4844,8594,1094,9062,2656,5938,5274,8438,1094,8906,2656,8906,5469,8906,5156,9219,1875,8125,781,9219,5469,9219,5156,8125,938,9219,5625,5e3,938,8906,5625,4688,938,9219,2031,8906,5312,9219,5312,9062,1875,4688,1094,9219,5469,9062,2031,8281,781,9219,5312,8906,5312,8281,938,5e3,1094,8906,5469,9283,6875,3750,781,8438,4062,9062,6875,8750,2500,3906,781,8438,4375,9219,6875,9096,2500,3906,1094,9219,6654,3750,1094,469,1094,9062,6665,312,1094,9062,6864,9085,2344,8750,3125,312,781,9074,7031,8906,2511,8750,2812,469,781,9272,7031,5e3,781,8750,4062,8750,2846,3438,938,5e3,1094,8750,4375,4062,938,8750,2500,4219,926,8761,2344,8438,3125,4531,1094,8906,2835,3449,781,8438,2812,4531,781,5156,781,3658,938,5156,1094,4062,717,4219,728,4375,1094,3647,781,4375,781,0,938,3438,938,6094,781,9062,3906,312,938,3750,938,9062,4062,312,1094,1719,938,0,1094,1406,938,6094,938,3438,1094,1406,938,5938,781,1406,1094,1406,1094,5938,938,9219,3906,3750,1094,1094,938,9219,4062,1719,1094,1094,1094,9362,8125,6406,781,8906,6250,9219,8125,2188,625,6562,781,8906,6406,1562,781,9315,7656,6562,938,1562,638,6406,938,6250,938,1406,649,6094,938,1406,774,9308,7500,9219,6250,6094,781,9226,8281,2344,632,9219,6094,6250,781,9351,8281,6250,781,9219,6250,2188,877,1719,781,6250,938,9219,6406,9219,8594,9062,7656,9375,8587,9070,7500,8906,6250,9219,3750,2344,870,1726,625,8906,6094,9219,3594,6406,781,1862,781,6406,938,9219,8451,9375,8462,9062,3750,1851,625,9062,3594,5469,2031,4062,938,5e3,2344,7656,4531,5781,2031,4375,938,7656,4844,5781,2344,9219,5938,5469,2344,8906,5938,5e3,2656,4062,1094,2031,1250,4844,2344,8906,6094,2031,1562,4844,2656,7812,4531,4375,1094,1719,1250,7812,4844,9219,6094,1719,1562,9258,7695,9258,7969,6562,781,9219,3281,9219,3438,9219,8008,9258,7070,9062,3281,9219,7695,9219,7969,9258,7031,9258,7227,2695,742,9258,7969,6562,938,9219,3438,9219,3594,3008,742,9219,7930,9062,3438,2656,742,2852,742,3008,781,9219,7969,6719,781,9219,7656,9258,7188,6719,781,6719,938,2656,781,2852,781,6719,938,6875,781,9062,3438,9219,7031,9219,7227,6875,938,9062,3594,2812,742,2969,781,6406,5625,8750,1094,4844,1875,5625,781,6719,5625,9062,1094,5625,938,6719,5781,8750,1094,6406,5781,8438,1094,4844,2031,8750,1250,5781,1875,4688,1875,8438,1250,5781,2031,4688,2031,5781,781,9062,1250,5469,1875,5781,938,8750,1250,5469,2031,0,6406,6719,5312,5469,2344,5469,2344,1250,6406,7969,5312,5469,4062,1250,8125,7656,5781,0,8125,6406,5781,5469,4062,6719,5781,2500,6406,5e3,2344,6406,6250,2500,8125,5e3,4062,5938,2344,7969,5781,1250,6406,5938,4062,7656,6250,1250,8125,3750,1406,1536,781,7969,3906,4062,1406,1250,781,8750,4062,7969,4531,4062,2031,1719,938,9129,3125,3750,2031,1719,652,1562,663,4375,2031,1562,926,9118,2969,4062,2031,8281,5781,1261,938,8906,4074,4062,1406,8281,5156,1525,938,4375,1406,8281,3906,8750,4442,9062,8438,4375,1406,8281,4531,8750,3125,2031,938,4375,2031,8281,5156,8761,2969,2188,926,7969,5781,8281,4531,8906,4431,9074,8281,7969,5156,9348,8438,4688,1406,2031,652,4688,2031,7969,5156,2188,663,7969,4531,9337,8281,4375,802,9239,5e3,8906,781,8906,781,8906,1250,9239,5625,4375,625,9062,781,8906,1562,9239,6406,4844,761,9062,1094,4844,761,9062,6406,8906,1094,8906,1094,156,938,156,938,5e3,772,9074,6562,0,938,9228,6562,4688,772,8750,1094,0,625,4219,636,9228,5781,8750,781,156,625,156,625,4219,791,9228,4844,9062,1250,9062,5625,9062,1562,4844,938,4688,926,8594,1094,9074,5781,8594,781,9062,5e3,8750,781,4844,938,8750,1094,312,938,5e3,926,312,625,9074,4844,6406,1e4,5e3,5156,8860,5938,7500,900,6094,1e4,9100,5938,6094,8906,3906,892,6406,8906,5e3,4062,9257,8750,3906,1132,4062,781,7656,3750,9367,8906,4062,1242,6094,8906,7188,3750,8750,5781,7344,789,6094,1e4,7188,4844,9211,5781,7656,4844,625,2188,8750,5156,1094,2188,8750,5617,8281,8906,5e3,8906,1094,3281,7344,1875,4062,1250,5e3,1e4,625,3281,4523,1250,4413,1094,7969,7500,5938,5156,7500,1765,4173,1094,7656,7500,5938,4062,8906,5507,8392,8750,7656,6406,8906,5267,7969,6406,8281,9062,7656,5781,9219,4062,8906,2500,9375,9062,8750,5781,8906,2656,9375,9219,8750,6094,8281,9219,7656,6094,9219,4219,7656,6094,9375,8906,8906,4062,7656,6406,9375,9062,8906,4219,9219,2500,8750,6094,8281,8906,9219,2656,8750,6406,8281,9062,7969,7188,0,3281,625,1406,8438,8281,9219,7188,1250,3281,8438,8438,9219,7344,7188,3906,7969,7344,5938,3906,625,1562,0,3906,9219,7031,0,1406,5938,4531,9219,7188,0,1562,9062,8281,1250,3906,7969,7031,9062,8438,7188,4531,7969,7188,4688,1875,6406,5781,8750,1094,8750,1250,4844,1875,6719,5781,8750,1094,4844,2031,5781,1875,4688,2031,5469,1875,8750,1250,6406,5625,5781,781,9062,1094,5469,2031,5781,938,9062,1250,8438,1250,6719,5625,5625,781,8438,1094,5781,2031,5625,938,9062,5e3,8438,2500,9219,4375,8906,5e3,9219,4219,8750,2812,8906,4688,7031,1094,8750,2500,7106,4531,9062,4688,7188,1094,5627,5625,8438,2188,8438,2500,7020,4834,9062,2969,9062,4375,8906,4219,8438,2812,9062,4688,8750,2500,8906,4375,8906,4688,5928,5540,8750,2188,8906,2969,8906,4375,7188,781,5627,5238,8438,781,7031,781,6719,4531,8594,781,6755,4844,8594,1094,9062,2656,5938,5274,8438,1094,8906,2656,9283,6875,3750,781,8438,4062,9062,6875,8750,2500,3906,781,8438,4375,9219,6875,9096,2500,3906,1094,9219,6654,3750,1094,469,1094,9062,6665,312,1094,9062,6864,9085,2344,8750,3125,312,781,9074,7031,8906,2511,8750,2812,469,781,9272,7031,5e3,781,8750,4062,8750,2846,3438,938,5e3,1094,8750,4375,4062,938,8750,2500,4219,926,8761,2344,8438,3125,4531,1094,8906,2835,3449,781,8438,2812,4531,781,5156,781,3658,938,5156,1094,4062,717,4219,728,4375,1094,3647,781,4375,781,8906,5469,8906,5156,9219,1875,8125,781,9219,5469,9219,5156,8125,938,9219,5625,5e3,938,8906,5625,4688,938,9219,2031,8906,5312,9219,5312,9062,1875,4688,1094,9219,5469,9062,2031,8281,781,9219,5312,8906,5312,8281,938,5e3,1094,8906,5469,9062,5e3,8438,2500,9219,4375,8906,5e3,9219,4219,8750,2812,8906,4688,7031,1094,8750,2500,7106,4531,9062,4688,7188,1094,5627,5625,8438,2188,8438,2500,7020,4834,9062,2969,9062,4375,8906,4219,8438,2812,9062,4688,8750,2500,8906,4375,8906,4688,5928,5540,8750,2188,8906,2969,8906,4375,7188,781,5627,5238,8438,781,7031,781,6719,4531,8594,781,6755,4844,8594,1094,9062,2656,5938,5274,8438,1094,8906,2656,9283,6875,3750,781,8438,4062,9062,6875,8750,2500,3906,781,8438,4375,9219,6875,9096,2500,3906,1094,9219,6654,3750,1094,469,1094,9062,6665,312,1094,9062,6864,9085,2344,8750,3125,312,781,9074,7031,8906,2511,8750,2812,469,781,9272,7031,5e3,781,8750,4062,8750,2846,3438,938,5e3,1094,8750,4375,4062,938,8750,2500,4219,926,8761,2344,8438,3125,4531,1094,8906,2835,3449,781,8438,2812,4531,781,5156,781,3658,938,5156,1094,4062,717,4219,728,4375,1094,3647,781,4375,781,8906,5469,8906,5156,9219,1875,8125,781,9219,5469,9219,5156,8125,938,9219,5625,5e3,938,8906,5625,4688,938,9219,2031,8906,5312,9219,5312,9062,1875,4688,1094,9219,5469,9062,2031,8281,781,9219,5312,8906,5312,8281,938,5e3,1094,8906,5469,953,1562,9062,2656,6250,1562,9219,2812,2188,938,7031,1716,6094,1562,9062,2812,9062,5625,7031,938,7031,1090,6094,938,938,938,7031,781,6250,938,6406,938,6875,938,6875,1094,7656,781,8438,7500,6406,1562,2031,938,6906,1719,7500,781,6250,1562,1078,1562,9219,2656,6250,938,1094,938,6875,781,7656,938,8438,7656,8438,8281,9062,3125,8594,8281,9219,3125,9062,2969,9062,5781,9062,2812,9219,3281,9219,2969,7500,938,9219,2812,9062,3281,7812,781,8125,938,9062,2188,1891,781,7656,781,7969,938,1887,625,8594,5e3,7969,781,2203,1562,8125,781,2328,1562,5938,1562,9066,2031,1875,781,9062,7656,7656,938,8438,7656,7812,938,8594,7656,8438,5781,9219,2188,1875,625,9062,7500,8438,5e3,8578,5625,2031,1562,8453,5625,2188,1562,6094,1562,8438,5625,9219,2031,7969,938,2344,938,5938,938,8594,4375,7812,938,2188,938,8438,4375,8594,5e3,7812,781,8438,5e3,7969,781,6094,938],i:[2,5,9,2,9,13,14,19,22,14,22,25,20,3,1,20,1,24,12,6,16,12,16,27,7,4,21,7,21,17,23,0,11,23,11,26,29,30,8,29,8,18,15,32,33,15,33,28,31,34,35,31,35,10,38,41,46,38,46,51,53,56,59,53,59,63,57,40,37,57,37,60,68,72,76,68,76,79,43,39,58,43,58,55,61,36,48,61,48,65,82,85,88,82,88,91,75,70,42,75,42,54,77,74,52,77,52,62,66,78,64,66,64,47,93,96,71,93,71,69,101,92,67,101,67,49,105,102,50,105,50,44,98,106,45,98,45,73,110,113,97,110,97,94,119,111,95,119,95,103,120,116,100,120,100,104,115,123,107,115,107,99,84,80,112,84,112,109,86,83,108,86,108,117,89,87,118,89,118,121,81,90,122,81,122,114,124,128,131,124,131,133,138,126,135,138,135,141,144,137,140,144,140,147,127,142,145,127,145,130,146,139,134,146,134,132,129,125,136,129,136,143,148,152,155,148,155,157,162,150,159,162,159,165,168,161,164,168,164,171,151,166,169,151,169,154,170,163,158,170,158,156,153,149,160,153,160,167,175,178,182,175,182,185,188,195,199,188,199,202,201,197,176,201,176,174,187,181,193,187,193,190,179,207,211,179,211,183,192,212,216,192,216,196,198,217,204,198,204,177,180,208,213,180,213,194,206,223,225,206,225,210,215,228,234,215,234,219,218,232,221,218,221,205,209,226,230,209,230,214,220,172,184,220,184,224,231,191,203,231,203,235,233,200,173,233,173,222,227,186,189,227,189,229,236,240,243,236,243,245,250,238,247,250,247,253,256,249,252,256,252,259,239,254,257,239,257,242,258,251,246,258,246,244,241,237,248,241,248,255,260,264,267,260,267,269,274,262,271,274,271,277,280,273,276,280,276,283,263,278,281,263,281,266,282,275,270,282,270,268,265,261,272,265,272,279,287,291,295,287,295,299,300,304,308,300,308,312,315,309,289,315,289,285,297,293,305,297,305,302,288,317,321,288,321,292,307,326,330,307,330,311,310,328,318,310,318,290,294,322,325,294,325,306,316,332,336,316,336,320,327,343,347,327,347,331,329,345,333,329,333,319,323,337,341,323,341,324,335,286,298,335,298,339,340,301,313,340,313,344,346,314,284,346,284,334,338,296,303,338,303,342,348,353,357,348,357,360,365,369,374,365,374,377,380,384,386,380,386,390,372,349,362,372,362,376,368,355,350,368,350,373,361,358,363,361,363,375,392,397,401,392,401,404,351,381,378,351,378,356,359,379,389,359,389,364,366,391,387,366,387,370,383,409,411,383,411,385,388,413,418,388,418,371,367,415,423,367,423,354,352,419,406,352,406,382,408,400,396,408,396,410,412,398,395,412,395,417,425,427,431,425,431,435,420,402,399,420,399,407,405,432,428,405,428,393,394,429,426,394,426,416,414,424,434,414,434,422,421,433,430,421,430,403,436,439,442,436,442,446,453,456,459,453,459,463,454,440,438,454,438,458,466,469,471,466,471,474,444,441,455,444,455,450,457,437,449,457,449,461,467,464,447,467,447,443,470,468,445,470,445,451,475,472,452,475,452,462,465,473,460,465,460,448,476,480,483,476,483,485,490,478,487,490,487,493,496,489,492,496,492,499,479,494,497,479,497,482,498,491,486,498,486,484,481,477,488,481,488,495,501,505,509,501,509,511,512,514,518,512,518,522,523,519,503,523,503,500,510,507,515,510,515,513,502,525,529,502,529,506,517,534,538,517,538,521,520,536,526,520,526,504,508,531,533,508,533,516,524,540,542,524,542,528,535,545,547,535,547,539,537,546,541,537,541,527,530,543,544,530,544,532,548,552,555,548,555,557,562,550,559,562,559,565,568,561,564,568,564,571,551,566,569,551,569,554,570,563,558,570,558,556,553,549,560,553,560,567,573,577,581,573,581,583,584,586,590,584,590,594,595,591,575,595,575,572,582,579,587,582,587,585,574,597,601,574,601,578,589,606,610,589,610,593,592,608,598,592,598,576,580,603,605,580,605,588,596,612,614,596,614,600,607,617,619,607,619,611,609,618,613,609,613,599,602,615,616,602,616,604,620,624,627,620,627,629,634,622,631,634,631,637,640,633,636,640,636,643,623,638,641,623,641,626,642,635,630,642,630,628,625,621,632,625,632,639,645,649,653,662,657,667,669,644,652,656,673,664,679,670,655,674,682,665,650,678,654,683,661,666,651,647,659,651,659,663,646,671,675,646,675,658,668,676,680,668,680,672,677,648,660,677,660,681,684,688,691,684,691,693,698,686,695,698,695,701,704,697,700,704,700,707,687,702,705,687,705,690,706,699,694,706,694,692,689,685,696,689,696,703,708,712,715,708,715,717,722,710,719,722,719,725,728,721,724,728,724,731,711,726,729,711,729,714,730,723,718,730,718,716,713,709,720,713,720,727,732,735,739,732,739,742,745,748,752,745,752,755,754,750,736,754,736,733,743,740,746,743,746,744,734,756,760,734,760,738,749,767,771,749,771,753,751,769,757,751,757,737,741,761,765,741,765,747,759,773,775,759,775,763,764,776,778,764,778,768,770,779,772,770,772,758,762,774,777,762,777,766,783,787,791,783,791,795,796,800,804,796,804,808,810,805,786,810,786,780,793,789,801,793,801,799,784,812,814,784,814,788,803,817,819,803,819,807,806,818,813,806,813,785,790,815,816,790,816,802,821,782,794,821,794,823,824,797,809,824,809,826,827,811,781,827,781,820,822,792,798,822,798,825,828,832,834,828,834,836,839,835,840,839,840,843,846,850,833,846,833,830,852,854,858,852,858,862,865,869,873,865,873,875,874,871,855,874,855,853,863,860,868,863,868,864,857,844,848,857,848,861,866,829,837,866,837,870,872,838,842,872,842,856,859,847,831,859,831,867,845,841,851,845,851,849,876,880,883,876,883,885,890,878,887,890,887,893,896,889,892,896,892,899,879,894,897,879,897,882,898,891,886,898,886,884,881,877,888,881,888,895,900,904,907,900,907,909,914,902,911,914,911,917,920,913,916,920,916,923,903,918,921,903,921,906,922,915,910,922,910,908,905,901,912,905,912,919,924,928,931,924,931,933,938,926,935,938,935,941,944,937,940,944,940,947,927,942,945,927,945,930,946,939,934,946,934,932,929,925,936,929,936,943,948,951,954,948,954,958,965,968,971,965,971,975,966,952,950,966,950,970,978,981,983,978,983,986,956,953,967,956,967,962,969,949,961,969,961,973,979,976,959,979,959,955,982,980,957,982,957,963,987,984,964,987,964,974,977,985,972,977,972,960,989,993,997,989,997,999,1e3,1002,1006,1e3,1006,1010,1011,1007,991,1011,991,988,998,995,1003,998,1003,1001,990,1013,1017,990,1017,994,1005,1022,1026,1005,1026,1009,1008,1024,1014,1008,1014,992,996,1019,1021,996,1021,1004,1012,1028,1030,1012,1030,1016,1023,1033,1035,1023,1035,1027,1025,1034,1029,1025,1029,1015,1018,1031,1032,1018,1032,1020,1036,1040,1043,1036,1043,1045,1050,1038,1047,1050,1047,1053,1056,1049,1052,1056,1052,1059,1039,1054,1057,1039,1057,1042,1058,1051,1046,1058,1046,1044,1041,1037,1048,1041,1048,1055,1060,1063,1066,1060,1066,1070,1077,1080,1083,1077,1083,1087,1078,1064,1062,1078,1062,1082,1090,1093,1095,1090,1095,1098,1068,1065,1079,1068,1079,1074,1081,1061,1073,1081,1073,1085,1091,1088,1071,1091,1071,1067,1094,1092,1069,1094,1069,1075,1099,1096,1076,1099,1076,1086,1089,1097,1084,1089,1084,1072,1101,1105,1109,1101,1109,1111,1112,1114,1118,1112,1118,1122,1123,1119,1103,1123,1103,1100,1110,1107,1115,1110,1115,1113,1102,1125,1129,1102,1129,1106,1117,1134,1138,1117,1138,1121,1120,1136,1126,1120,1126,1104,1108,1131,1133,1108,1133,1116,1124,1140,1142,1124,1142,1128,1135,1145,1147,1135,1147,1139,1137,1146,1141,1137,1141,1127,1130,1143,1144,1130,1144,1132,1148,1152,1155,1148,1155,1157,1162,1150,1159,1162,1159,1165,1168,1161,1164,1168,1164,1171,1151,1166,1169,1151,1169,1154,1170,1163,1158,1170,1158,1156,1153,1149,1160,1153,1160,1167,1174,1178,1183,1174,1183,1186,1187,1192,1196,1187,1196,1199,1205,1207,1211,1205,1211,1215,1185,1181,1188,1185,1188,1201,1182,1177,1194,1182,1194,1189,1197,1172,1184,1197,1184,1200,1217,1221,1224,1217,1224,1226,1212,1208,1179,1212,1179,1175,1214,1210,1173,1214,1173,1198,1202,1213,1195,1202,1195,1190,1233,1235,1206,1233,1206,1204,1239,1231,1203,1239,1203,1191,1244,1242,1193,1244,1193,1176,1236,1246,1180,1236,1180,1209,1220,1216,1234,1220,1234,1232,1222,1219,1230,1222,1230,1238,1248,1252,1256,1248,1256,1258,1218,1229,1247,1218,1247,1237,1253,1249,1227,1253,1227,1225,1254,1251,1223,1254,1223,1240,1257,1255,1241,1257,1241,1243,1250,1259,1245,1250,1245,1228]},armR:{p:[-545,-1188,-6122,-545,-1188,-6122,-545,-1188,-6122,-1182,-1188,-6122,-1182,-1188,-6122,-1182,-1188,-6122,-1182,509,-6122,-1182,509,-6122,-1182,509,-6122,-545,509,-6122,-545,509,-6122,-545,509,-6122,-545,-1188,-6061,-545,-1188,-6061,-545,-1188,-6061,-545,509,-6061,-545,509,-6061,-545,509,-6061,-1182,-1188,-6061,-1182,-1188,-6061,-1182,-1188,-6061,-1182,509,-6061,-1182,509,-6061,-1182,509,-6061,1182,-1188,-6122,1182,-1188,-6122,1182,-1188,-6122,-545,-1188,-6122,-545,-1188,-6122,-545,-1188,-6122,-545,1175,-6122,-545,1175,-6122,-545,1175,-6122,1182,1175,-6122,1182,1175,-6122,1182,1175,-6122,1182,-1188,-6061,1182,-1188,-6061,1182,-1188,-6061,1182,1175,-6061,1182,1175,-6061,1182,1175,-6061,-545,-1188,-6061,-545,-1188,-6061,-545,-1188,-6061,-545,1175,-6061,-545,1175,-6061,-545,1175,-6061,-1178,-1185,-5455,-1178,-1185,-5455,-1178,-1185,-5455,-1178,-1185,-5455,-1178,-1185,-5455,-1178,-1185,-4546,-1178,-1185,-4546,-1178,-1185,-4546,-1178,-1185,-4546,-1178,1172,-4546,-1178,1172,-4546,-1178,1172,-4546,-1178,1172,-4546,-1178,1172,-5455,-1178,1172,-5455,-1178,1172,-5455,-1178,1172,-5455,-1135,-1142,-4546,-1135,-1142,-4546,-1135,-1142,-4546,-1135,-1142,-4546,-1135,-1142,-5455,-1135,-1142,-5455,-1135,-1142,-5455,-1135,-1142,-5455,-1135,-1142,-5455,-1135,1129,-5455,-1135,1129,-5455,-1135,1129,-5455,-1135,1129,-5455,-1135,1129,-4546,-1135,1129,-4546,-1135,1129,-4546,-1135,1129,-4546,1179,-1185,-5455,1179,-1185,-5455,1179,-1185,-4546,1179,-1185,-4546,1179,-1185,-4546,1179,-1185,-4546,1136,-1142,-4546,1136,-1142,-4546,1136,-1142,-4546,1136,-1142,-4546,1136,-1142,-5455,1136,-1142,-5455,1136,-1142,-6061,1136,-1142,-6061,1136,-1142,-6061,1136,-1142,-6061,1179,-1185,-6061,1179,-1185,-6061,1179,-1185,-6061,1179,-1185,-6061,-1178,-1185,-6061,-1178,-1185,-6061,-1178,-1185,-6061,-1178,-1185,-6061,-1135,-1142,-6061,-1135,-1142,-6061,-1135,-1142,-6061,-1135,-1142,-6061,1179,1172,-5455,1179,1172,-5455,1179,1172,-5455,1179,1172,-5455,1179,1172,-5455,1179,1172,-4546,1179,1172,-4546,1179,1172,-4546,1179,1172,-4546,1136,1129,-4546,1136,1129,-4546,1136,1129,-4546,1136,1129,-4546,1136,1129,-5455,1136,1129,-5455,1136,1129,-5455,1136,1129,-5455,1136,1129,-5455,1136,1129,-6061,1136,1129,-6061,1136,1129,-6061,1136,1129,-6061,1179,1172,-6061,1179,1172,-6061,1179,1172,-6061,1179,1172,-6061,-1140,559,-5455,-1140,559,-5455,-1140,559,-5455,-1140,559,-6061,-1140,559,-6061,-1140,559,-6061,-1183,516,-6061,-1183,516,-6061,-1183,516,-6061,-1183,516,-5455,-1183,516,-5455,-1183,516,-5455,-522,1176,-5455,-522,1176,-5455,-522,1176,-5455,-522,1176,-6061,-522,1176,-6061,-522,1176,-6061,-565,1134,-6061,-565,1134,-6061,-565,1134,-6061,-565,1134,-5455,-565,1134,-5455,-565,1134,-5455,1213,-1219,-3637,1213,-1219,-3637,1213,-1219,-3637,-1212,-1219,-3637,-1212,-1219,-3637,-1212,-1219,-3637,-1212,1206,-3637,-1212,1206,-3637,-1212,1206,-3637,1213,1206,-3637,1213,1206,-3637,1213,1206,-3637,1213,-1219,1212,1213,-1219,1212,1213,-1219,1212,1213,1206,1212,1213,1206,1212,1213,1206,1212,-1212,-1219,1212,-1212,-1219,1212,-1212,-1219,1212,-1212,1206,1212,-1212,1206,1212,-1212,1206,1212,1152,-1158,-6061,1152,-1158,-6061,1152,-1158,-6061,-1151,-1158,-6061,-1151,-1158,-6061,-1151,-1158,-6061,-1151,1145,-6061,-1151,1145,-6061,-1151,1145,-6061,1152,1145,-6061,1152,1145,-6061,1152,1145,-6061,1152,-1158,-3637,1152,-1158,-3637,1152,-1158,-3637,1152,1145,-3637,1152,1145,-3637,1152,1145,-3637,-1151,-1158,-3637,-1151,-1158,-3637,-1151,-1158,-3637,-1151,1145,-3637,-1151,1145,-3637,-1151,1145,-3637],t:[625,781,9219,1094,8750,5938,1875,781,469,781,9062,1094,1875,1250,469,1250,9062,1250,625,1250,9219,1250,8750,6406,9219,1250,1875,781,8906,5938,9219,1406,1875,1250,8906,6406,1719,781,9062,1250,2031,781,1719,1250,9062,1406,2031,1250,1094,1562,3906,1094,7812,938,6562,938,625,1562,3438,1094,6562,1562,625,2188,8750,7656,1094,2188,9219,7656,7812,1562,3906,1250,7812,3125,7969,938,9219,7812,7812,3750,7969,1562,6406,938,3438,1250,8281,3125,6406,1562,8750,7812,8281,3750,7656,9062,469,1094,7812,2969,8906,4531,4045,1250,7656,8750,4670,1250,8750,7656,7812,2734,7031,8750,9201,1719,8750,8264,7188,1719,7031,9062,7188,2031,5781,799,3438,1250,4659,1406,8594,7667,8398,1797,5938,1719,8398,2031,8750,4542,4034,1406,8750,8125,5938,2031,1719,1875,5938,810,3449,1406,6562,2031,8594,8253,9190,1562,1719,1562,6562,1719,8420,2969,7830,2500,8420,2734,8594,4375,4062,1250,7830,2266,625,1641,7812,1797,4074,1406,8750,4386,625,1875,7812,2031,625,2031,8878,1250,8594,5614,7812,2188,8889,1406,8750,5625,8420,3125,7830,2656,469,1250,8750,5017,9200,5e3,7812,3125,8594,5028,9189,5156,8398,2188,8750,8281,5781,1406,6562,2031,4688,1250,8750,7812,8438,2500,6562,1719,8594,1719,8594,4983,8438,2266,39,1641,2344,1562,8605,1562,8750,4972,39,1875,9219,7969,5938,1395,2344,1875,4699,1094,39,2031,9219,8125,4688,1239,8292,1250,4531,1250,8281,1406,8750,7969,8438,2656,9062,1719,8750,4981,9219,8125,9062,1875,8750,5156,9219,8281,0,1250,9219,1875,8761,5e3,0,1094,9219,1719,8906,4970,9062,1406,5126,1250,9219,7812,9062,1562,4531,811,9219,7969,9219,1562,8750,8125,4688,800,9219,1406,8750,7969,5137,1094,1719,2031,625,2031,6406,6250,7656,6875,1094,2031,0,2031,7656,7500,1094,2656,6562,2656,1719,2656,7188,2656,6406,6875,625,3281,1719,2031,7656,6250,7188,3906,1719,2656,7656,6875,6406,6875,0,3281,2344,2031,6406,7500,6562,3906,2344,2656,2969,2031,7188,2031,4219,2031,3594,2031,2344,2031,6562,2031,3594,2656,2344,2656,5938,2031,2969,2656,6562,2031,4219,2656,7188,2656,3594,2031,4844,2031,6562,2656,3594,2656,4844,2656,2969,2031,6562,2656,4219,2031,2969,2656,5938,2656,4219,2656],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19,24,28,31,24,31,33,38,26,35,38,35,41,44,37,40,44,40,47,27,42,45,27,45,30,46,39,34,46,34,32,29,25,36,29,36,43,48,53,57,48,57,61,68,73,77,68,77,81,55,66,78,55,78,59,71,52,64,71,64,76,82,84,56,82,56,50,89,93,69,89,69,67,86,90,65,86,65,54,96,99,103,96,103,106,114,118,87,114,87,83,119,123,92,119,92,88,117,122,91,117,91,85,131,133,98,131,98,95,62,60,115,62,115,111,80,74,126,80,126,120,58,79,121,58,121,116,75,63,110,75,110,125,50,105,100,50,100,82,93,97,108,93,108,69,136,139,143,136,143,146,83,101,135,83,135,114,148,151,154,148,154,157,123,128,94,123,94,92,130,156,152,130,152,132,134,153,150,134,150,113,112,149,159,112,159,127,124,158,155,124,155,129,104,144,140,104,140,107,109,141,138,109,138,72,70,137,147,70,147,51,49,145,142,49,142,102,160,164,167,160,167,169,174,162,171,174,171,177,180,173,176,180,176,183,163,178,181,163,181,166,182,175,170,182,170,168,165,161,172,165,172,179,184,188,191,184,191,193,198,186,195,198,195,201,204,197,200,204,200,207,187,202,205,187,205,190,206,199,194,206,194,192,189,185,196,189,196,203]},armL:{p:[1212,-1219,-3637,1212,-1219,-3637,1212,-1219,-3637,-1213,-1219,-3637,-1213,-1219,-3637,-1213,-1219,-3637,-1213,1206,-3637,-1213,1206,-3637,-1213,1206,-3637,1212,1206,-3637,1212,1206,-3637,1212,1206,-3637,1212,-1219,1212,1212,-1219,1212,1212,-1219,1212,1212,1206,1212,1212,1206,1212,1212,1206,1212,-1213,-1219,1212,-1213,-1219,1212,-1213,-1219,1212,-1213,1206,1212,-1213,1206,1212,-1213,1206,1212,1151,-1158,-6061,1151,-1158,-6061,1151,-1158,-6061,-1152,-1158,-6061,-1152,-1158,-6061,-1152,-1158,-6061,-1152,1145,-6061,-1152,1145,-6061,-1152,1145,-6061,1151,1145,-6061,1151,1145,-6061,1151,1145,-6061,1151,-1158,-3637,1151,-1158,-3637,1151,-1158,-3637,1151,1145,-3637,1151,1145,-3637,1151,1145,-3637,-1152,-1158,-3637,-1152,-1158,-3637,-1152,-1158,-3637,-1152,1145,-3637,-1152,1145,-3637,-1152,1145,-3637,1273,-1279,-4243,1273,-1279,-4243,1273,-1279,-4243,-1273,-1279,-4243,-1273,-1279,-4243,-1273,-1279,-4243,-1273,1266,-4243,-1273,1266,-4243,-1273,1266,-4243,1273,1266,-4243,1273,1266,-4243,1273,1266,-4243,1273,-1279,-3940,1273,-1279,-3940,1273,-1279,-3940,1273,1266,-3940,1273,1266,-3940,1273,1266,-3940,-1273,-1279,-3940,-1273,-1279,-3940,-1273,-1279,-3940,-1273,1266,-3940,-1273,1266,-3940,-1273,1266,-3940,303,1145,-4394,303,1145,-4394,303,1145,-4394,-303,1145,-4394,-303,1145,-4394,-303,1145,-4394,-303,1297,-4394,-303,1297,-4394,-303,1297,-4394,303,1297,-4394,303,1297,-4394,303,1297,-4394,303,1145,-3788,303,1145,-3788,303,1145,-3788,303,1297,-3788,303,1297,-3788,303,1297,-3788,-303,1145,-3788,-303,1145,-3788,-303,1145,-3788,-303,1297,-3788,-303,1297,-3788,-303,1297,-3788,1178,1172,-4546,1178,1172,-4546,1178,1172,-4546,1178,1172,-4546,1178,-1185,-4546,1178,-1185,-4546,1178,-1185,-4546,1178,-1185,-4546,1178,-1185,-5455,1178,-1185,-5455,1178,-1185,-5455,1178,-1185,-5455,1178,-1185,-5455,1178,1172,-5455,1178,1172,-5455,1178,1172,-5455,1178,1172,-5455,1135,1129,-5455,1135,1129,-5455,1135,1129,-5455,1135,1129,-5455,1135,-1142,-5455,1135,-1142,-5455,1135,-1142,-5455,1135,-1142,-5455,1135,-1142,-5455,1135,-1142,-4546,1135,-1142,-4546,1135,-1142,-4546,1135,-1142,-4546,1135,1129,-4546,1135,1129,-4546,1135,1129,-4546,1135,1129,-4546,-1179,-1185,-4546,-1179,-1185,-4546,-1179,-1185,-4546,-1179,-1185,-4546,-1179,-1185,-5455,-1179,-1185,-5455,-1136,-1142,-5455,-1136,-1142,-5455,-1136,-1142,-4546,-1136,-1142,-4546,-1136,-1142,-4546,-1136,-1142,-4546,1178,-1185,-6061,1178,-1185,-6061,1178,-1185,-6061,1178,-1185,-6061,-1179,-1185,-6061,-1179,-1185,-6061,-1179,-1185,-6061,-1179,-1185,-6061,-1136,-1142,-6061,-1136,-1142,-6061,-1136,-1142,-6061,-1136,-1142,-6061,1135,-1142,-6061,1135,-1142,-6061,1135,-1142,-6061,1135,-1142,-6061,-1179,1172,-4546,-1179,1172,-4546,-1179,1172,-4546,-1179,1172,-4546,-1179,1172,-5455,-1179,1172,-5455,-1179,1172,-5455,-1179,1172,-5455,-1179,1172,-5455,-1136,1129,-5455,-1136,1129,-5455,-1136,1129,-5455,-1136,1129,-5455,-1136,1129,-5455,-1136,1129,-4546,-1136,1129,-4546,-1136,1129,-4546,-1136,1129,-4546,-1179,1172,-6061,-1179,1172,-6061,-1179,1172,-6061,-1179,1172,-6061,-1136,1129,-6061,-1136,1129,-6061,-1136,1129,-6061,-1136,1129,-6061,1183,516,-6061,1183,516,-6061,1183,516,-6061,1140,559,-6061,1140,559,-6061,1140,559,-6061,1140,559,-5455,1140,559,-5455,1140,559,-5455,1183,516,-5455,1183,516,-5455,1183,516,-5455,565,1134,-6061,565,1134,-6061,565,1134,-6061,522,1176,-6061,522,1176,-6061,522,1176,-6061,522,1176,-5455,522,1176,-5455,522,1176,-5455,565,1134,-5455,565,1134,-5455,565,1134,-5455,545,-1188,-6122,545,-1188,-6122,545,-1188,-6122,-1182,-1188,-6122,-1182,-1188,-6122,-1182,-1188,-6122,-1182,1175,-6122,-1182,1175,-6122,-1182,1175,-6122,545,1175,-6122,545,1175,-6122,545,1175,-6122,545,-1188,-6061,545,-1188,-6061,545,-1188,-6061,545,1175,-6061,545,1175,-6061,545,1175,-6061,-1182,-1188,-6061,-1182,-1188,-6061,-1182,-1188,-6061,-1182,1175,-6061,-1182,1175,-6061,-1182,1175,-6061,1182,-1188,-6122,1182,-1188,-6122,1182,-1188,-6122,545,-1188,-6122,545,-1188,-6122,545,-1188,-6122,545,509,-6122,545,509,-6122,545,509,-6122,1182,509,-6122,1182,509,-6122,1182,509,-6122,1182,-1188,-6061,1182,-1188,-6061,1182,-1188,-6061,1182,509,-6061,1182,509,-6061,1182,509,-6061,545,-1188,-6061,545,-1188,-6061,545,-1188,-6061,545,509,-6061,545,509,-6061,545,509,-6061,-1213,-613,0,-1213,-613,0,-1213,-613,0,-1273,-613,0,-1273,-613,0,-1273,-613,0,-1273,600,0,-1273,600,0,-1273,600,0,-1213,600,0,-1213,600,0,-1213,600,0,-1213,-613,606,-1213,-613,606,-1213,-613,606,-1213,600,606,-1213,600,606,-1213,600,606,-1273,-613,606,-1273,-613,606,-1273,-613,606,-1273,600,606,-1273,600,606,-1273,600,606],t:[1094,2031,0,2031,7656,6875,6406,6250,1719,2031,625,2031,6406,6875,1719,2656,7188,2656,1094,2656,6562,2656,7656,7500,0,3281,2344,2031,6406,6875,6562,3906,2344,2656,6406,7500,7656,6250,625,3281,1719,2031,7656,6875,7188,3906,1719,2656,2344,2031,6562,2031,3594,2031,4219,2031,2969,2031,7188,2031,4219,2656,2969,2656,6562,2031,2344,2656,5938,2031,3594,2656,6562,2656,4219,2031,2969,2031,5938,2656,4219,2656,2969,2656,4844,2031,7188,2656,3594,2031,4844,2656,6562,2656,3594,2656,7188,1875,8438,2031,8125,938,8125,938,7812,1875,9062,2031,8125,1562,7812,2500,9062,3906,7188,2500,8438,3906,8125,1562,8438,2188,8281,8438,7969,938,8438,4062,8281,9062,7969,1562,8281,938,9062,2188,7656,8438,8281,1562,9062,4062,7656,9062,9062,938,781,625,9219,781,469,625,9219,938,938,625,469,781,9219,1094,781,625,9062,1094,625,625,9219,938,781,781,469,625,9062,781,625,781,469,781,9062,938,625,625,938,781,312,625,625,781,781,781,312,781,8750,8264,9201,1719,7188,1719,7031,8750,8750,7656,4670,1250,7812,2734,7656,8750,4045,1250,7812,2969,8906,4531,469,1094,7656,9062,3438,1250,5781,799,7188,2031,7031,9062,6562,2031,3449,1406,5938,810,1719,1875,5938,2031,8750,8125,4034,1406,8398,2031,8750,4542,5938,1719,4659,1406,8594,7667,8398,1797,6562,1719,9190,1562,8594,8253,1719,1562,7830,2266,8420,2734,4062,1250,8594,4375,7830,2500,8420,2969,7812,2031,625,1875,7812,1797,8750,4386,4074,1406,625,1641,9200,5e3,8750,5017,7812,3125,469,1250,7830,2656,8750,5625,8889,1406,8420,3125,8594,5614,8878,1250,7812,2188,625,2031,8750,8281,9189,5156,8594,5028,8398,2188,8438,2266,6562,1719,8594,4983,8594,1719,8438,2500,8750,7812,5781,1406,6562,2031,4688,1250,5938,1395,2344,1875,4699,1094,9219,7969,39,1875,2344,1562,8605,1562,8750,4972,39,1641,8438,2656,8750,7969,8281,1406,4531,1250,8292,1250,4688,1239,9219,8125,39,2031,8761,5e3,9219,1875,0,1250,9219,8281,8750,5156,9062,1875,9219,8125,8750,4981,9062,1719,8906,4970,9219,1719,0,1094,4688,800,8750,8125,9219,1562,9219,7969,4531,811,9062,1562,9219,7812,5126,1250,9062,1406,5137,1094,8750,7969,9219,1406,625,1562,3438,1094,6562,938,7812,938,1094,1562,3906,1094,7812,1562,1094,2188,9219,7656,625,2188,8750,7656,6562,1562,3438,1250,8281,3125,6406,938,8750,7812,8281,3750,6406,1562,7969,938,3906,1250,7812,3125,7969,1562,9219,7812,7812,3750,469,781,9062,1094,1875,781,8750,5938,625,781,9219,1094,8750,6406,625,1250,9219,1250,469,1250,9062,1250,1875,1250,9062,1250,2031,781,1719,781,9062,1406,2031,1250,1719,1250,8906,5938,9219,1250,1875,781,8906,6406,9219,1406,1875,1250,6406,5781,8750,1094,4688,1875,5781,781,6406,5625,9062,1094,5625,781,6719,5625,8438,1250,6719,5781,8750,1250,4844,1875,8750,1250,5469,1875,4688,2031,8750,1094,5781,1875,4844,2031,5781,938,9062,1250,5469,2031,5625,938,8438,1094,5781,2031],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19,24,28,31,24,31,33,38,26,35,38,35,41,44,37,40,44,40,47,27,42,45,27,45,30,46,39,34,46,34,32,29,25,36,29,36,43,48,52,55,48,55,57,62,50,59,62,59,65,68,61,64,68,64,71,51,66,69,51,69,54,70,63,58,70,58,56,53,49,60,53,60,67,72,76,79,72,79,81,86,74,83,86,83,89,92,85,88,92,88,95,75,90,93,75,93,78,94,87,82,94,82,80,77,73,84,77,84,91,99,103,108,99,108,112,113,117,122,113,122,126,128,124,100,128,100,96,109,104,119,109,119,114,102,131,135,102,135,105,120,136,138,120,138,125,123,140,132,123,132,101,143,147,150,143,150,156,130,158,162,130,162,134,137,171,175,137,175,141,139,174,160,139,160,133,148,178,180,148,180,151,159,98,111,159,111,165,168,116,129,168,129,172,173,127,97,173,97,161,164,110,115,164,115,167,149,144,105,149,105,135,157,152,136,157,136,120,185,189,192,185,192,194,176,146,134,176,134,162,198,201,204,198,204,207,153,183,171,153,171,137,200,196,181,200,181,179,202,199,177,202,177,163,205,203,166,205,166,169,197,206,170,197,170,182,188,184,142,188,142,155,190,187,154,190,154,118,193,191,121,193,121,106,186,195,107,186,107,145,208,212,215,208,215,217,222,210,219,222,219,225,228,221,224,228,224,231,211,226,229,211,229,214,230,223,218,230,218,216,213,209,220,213,220,227,232,236,239,232,239,241,246,234,243,246,243,249,252,245,248,252,248,255,235,250,253,235,253,238,254,247,242,254,242,240,237,233,244,237,244,251,256,260,263,256,263,265,270,258,267,270,267,273,276,269,272,276,272,279,259,274,277,259,277,262,278,271,266,278,266,264,261,257,268,261,268,275]},thR:{p:[1208,-3636,-1212,1208,-3636,-1212,1208,-3636,-1212,-1216,-3636,-1212,-1216,-3636,-1212,-1216,-3636,-1212,-1216,1,-1212,-1216,1,-1212,-1216,1,-1212,1208,1,-1212,1208,1,-1212,1208,1,-1212,1208,-3636,1212,1208,-3636,1212,1208,-3636,1212,1208,1,1212,1208,1,1212,1208,1,1212,-1216,-3636,1212,-1216,-3636,1212,-1216,-3636,1212,-1216,1,1212,-1216,1,1212,-1216,1,1212,1821,-3030,673,1821,-3030,673,1821,-3030,673,1821,-3030,673,1821,-3030,-612,1821,-3030,-612,1821,-3030,-612,1821,-3030,-612,1821,-605,-612,1821,-605,-612,1821,-605,-612,1821,-605,-612,1821,-605,673,1821,-605,673,1821,-605,673,1821,-605,673,1778,-605,630,1778,-605,630,1778,-605,630,1778,-605,630,1778,-605,-570,1778,-605,-570,1778,-605,-570,1778,-605,-570,1778,-3030,-570,1778,-3030,-570,1778,-3030,-570,1778,-3030,-570,1778,-3030,630,1778,-3030,630,1778,-3030,630,1778,-3030,630,1141,-3030,-612,1141,-3030,-612,1141,-605,-612,1141,-605,-612,1184,-605,-570,1184,-605,-570,1184,-3030,-570,1184,-3030,-570,1141,-3030,673,1141,-3030,673,1141,-605,673,1141,-605,673,1184,-605,630,1184,-605,630,1184,-3030,630,1184,-3030,630],t:[5e3,7969,7812,2500,3125,4062,3125,4062,5625,7969,7188,2500,3125,5e3,5625,8906,7188,3750,5e3,8906,7812,3750,3125,5e3,7812,3125,5625,6094,2500,4062,7812,3125,5625,7031,2500,5e3,3750,4062,7188,3125,5e3,6094,3750,5e3,7188,3125,5e3,7031,5331,938,8438,1113,7188,1094,7969,6406,1094,2656,9238,4375,8438,781,8281,6406,1094,3281,9081,2188,5625,762,8281,7031,9062,4669,8750,2188,7188,1719,7969,7031,3750,2031,625,1562,9219,4680,8761,2344,3438,2031,9070,2344,5469,773,938,1562,3438,1406,8281,792,9227,4531,938,938,3750,1406,625,938,5320,781,8281,1102,1250,2656,9062,4375,1250,3281,5625,938,5469,926,781,1562,9074,4531,781,938,5156,938,7031,1094,9062,4844,7031,1719,781,1562,9219,4833,781,938,5167,781],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19,27,31,35,27,35,39,40,44,48,40,48,52,55,49,30,55,30,25,37,33,45,37,45,43,28,56,58,28,58,32,47,61,63,47,63,51,50,62,57,50,57,29,34,59,60,34,60,46,65,26,38,65,38,67,68,41,53,68,53,70,71,54,24,71,24,64,66,36,42,66,42,69]},thL:{p:[1216,-3636,-1212,1216,-3636,-1212,1216,-3636,-1212,-1208,-3636,-1212,-1208,-3636,-1212,-1208,-3636,-1212,-1208,1,-1212,-1208,1,-1212,-1208,1,-1212,1216,1,-1212,1216,1,-1212,1216,1,-1212,1216,-3636,1212,1216,-3636,1212,1216,-3636,1212,1216,1,1212,1216,1,1212,1216,1,1212,-1208,-3636,1212,-1208,-3636,1212,-1208,-3636,1212,-1208,1,1212,-1208,1,1212,-1208,1,1212],t:[5625,7969,7188,3125,2500,4062,3750,4062,5e3,7969,7812,3125,3750,3125,5e3,7031,7812,3125,5625,7031,7188,3125,2500,3125,7188,2500,5e3,6094,3125,4062,7188,3750,5e3,5156,3125,3125,3125,4062,7812,2500,5625,6094,3125,3125,7812,3750,5625,5156],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19]},shR:{p:[1208,-3636,-1212,1208,-3636,-1212,1208,-3636,-1212,-1216,-3636,-1212,-1216,-3636,-1212,-1216,-3636,-1212,-1216,0,-1212,-1216,0,-1212,-1216,0,-1212,1208,0,-1212,1208,0,-1212,1208,0,-1212,1208,-3636,1212,1208,-3636,1212,1208,-3636,1212,1208,0,1212,1208,0,1212,1208,0,1212,-1216,-3636,1212,-1216,-3636,1212,-1216,-3636,1212,-1216,0,1212,-1216,0,1212,-1216,0,1212],t:[5e3,7031,7812,2500,3125,3125,3125,3125,5625,7031,7188,2500,3125,4062,5625,7969,7188,3750,5e3,7969,7812,3750,3125,4062,7812,3125,5625,5156,2500,3125,7812,3125,5625,6094,2500,4062,3750,3125,7188,3125,5e3,5156,3750,4062,7188,3125,5e3,6094],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19]},shL:{p:[1216,-3636,-1212,1216,-3636,-1212,1216,-3636,-1212,-1208,-3636,-1212,-1208,-3636,-1212,-1208,-3636,-1212,-1208,0,-1212,-1208,0,-1212,-1208,0,-1212,1216,0,-1212,1216,0,-1212,1216,0,-1212,1216,-3636,1212,1216,-3636,1212,1216,-3636,1212,1216,0,1212,1216,0,1212,1216,0,1212,-1208,-3636,1212,-1208,-3636,1212,-1208,-3636,1212,-1208,0,1212,-1208,0,1212,-1208,0,1212],t:[5625,8906,7188,3125,2500,5e3,3750,5e3,5e3,8906,7812,3125,3750,4062,5e3,7969,7812,3125,5625,7969,7188,3125,2500,4062,7188,2500,5e3,7031,3125,5e3,7188,3750,5e3,6094,3125,4062,3125,5e3,7812,2500,5625,7031,3125,4062,7812,3750,5625,6094],i:[0,4,7,0,7,9,14,2,11,14,11,17,20,13,16,20,16,23,3,18,21,3,21,6,22,15,10,22,10,8,5,1,12,5,12,19]}}};var Car=[0,.25,.45,.65],Cac=null;function Cam(A){let c=Cag(),m=(p,k)=>{let s=new OA(c.G[k],c.M[0]);return s.visible=!1,A.arM.push(s),p.add(s),s};A.arM=[],A.arU=new e1,A.up.add(A.arU),m(A.arU,"U"),A.arM[0].geometry=lookSplit(c.G.U)[0],m(A.head,"U").geometry=lookSplit(c.G.U)[1],m(A.arm2,"aR"),m(A.arm,"aL"),m(A.lg[1],"tR"),m(A.lg[0],"tL"),m(A.kn[1],"sR"),m(A.kn[0],"sL")}function Cws(g,t){g.arM&&g.arM.forEach(s=>{s.visible=t>0,t>0&&(s.material=Cag().M[t-1])})}function Cpv(t){let g=new e1;return g.add(new OA(Cag().pv,Cag().M[t-1])),g.rotation.y=-1.2,g}function Cld(m){return m.vp||(m.vp=fetch(m.bin).then(r=>{if(!r.ok)throw Error(m.bin+" "+r.status);return r.arrayBuffer()}).then(b=>new Uint8Array(b)[0]==31?new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():b).then(b=>{let n=new DataView(b).getUint32(0,!0),J=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))),o=4+n,g=new e1,T=J.imgs.map(m=>{let x=new _1,i=new Image;return x.flipY=!1,x.wrapS=x.wrapT=se,x.rd=new Promise(r=>i.onloadend=i.onerror=r),i.onload=()=>{x.image=i,x.needsUpdate=!0,R2.initTexture(x),i.onloadend()},i.src=URL.createObjectURL(new Blob([new Uint8Array(b,o+m.o,m.l)],{type:m.t})),x}),M=J.mats.map(m=>{let c=m.c||[1,1,1,1],l=new L1({color:new cA(c[0],c[1],c[2]),map:T[m.t]||null,transparent:!!m.b,opacity:c[3],depthWrite:!m.b,side:e0,alphaTest:m.x||0,aoMap:T[m.o]||null,emissiveMap:T[m.e]||null});return m.e!=null&&l.emissive.setHex(m.g??16777215),m.n&&[m.t,m.e].forEach(i=>T[i]&&(T[i].magFilter=T[i].minFilter=m1)),l});J.parts.forEach(p=>{let q=new YA,a=p.a.map(v=>o+v),u=a.length>4;q.setAttribute("position",new VA(new Int16Array(b,a[0],p.n*3),3)),q.setAttribute("normal",new VA(new Int8Array(b,a[1],p.n*3),3,!0)),q.setAttribute("uv",new VA(new Float32Array(b,a[2],p.n*2),2)),u&&q.setAttribute("uv2",new VA(new Float32Array(b,a[3],p.n*2),2)),q.setIndex(new VA(p.w?new Uint32Array(b,a[u?4:3],p.i):new Uint16Array(b,a[u?4:3],p.i),1));let s=new OA(q,M[p.m]);s.scale.setScalar(J.sc||.01),s.frustumCulled=!1,s.onAfterRender=()=>{s.frustumCulled=!0,s.onAfterRender=()=>{}},g.add(s)});return m.vg=g,m.vx&&Cxs(m,J,{buffer:b,at:o}),dA===m&&B2.add(g),Promise.all(T.map(x=>x.rd)).then(()=>(m.vx&&(m.vx.rd=1),g))}).catch(e=>{m.vp=null,console.error(e)}))}function Cvl(){dA.vg?B2.add(dA.vg):Cld(dA)}function Csb(){let{o,bx}=dA.sk;for(let i=0;i<bx.length;i+=5){let x=o[0]+bx[i]*.5,z=o[1]+bx[i+1]*.5;a0.push({x0:x,x1:x+bx[i+2]*.5,z0:z,z1:z+bx[i+3]*.5,top:bx[i+4]>4?80:bx[i+4]*.6})}Cvl()}function Ctb(){let t=dA.hf,{nx:A,ny:e}=t;for(let g=0;g<A;g++)for(let d=0;d<e;d++){let y=t.h[g*e+d];if(y>0){let x=(g-A/2)*t1,z=(d-e/2)*t1;a0.push({x0:x,x1:x+t1,z0:z,z1:z+t1,top:y*t1})}}let m=A*t1/2+.5,B=e*t1/2+.5;[[0,-B,2*m+2,1],[0,B,2*m+2,1],[-m,0,1,2*B+2],[m,0,1,2*B+2]].forEach(([g,d,w,y])=>a0.push({x0:g-w/2,x1:g+w/2,z0:d-y/2,z1:d+y/2,top:80})),Cvl()}function Csd(m,c,k,X,Z){let{o,bx}=m.sk,C=["","#8d97a5","#7c8796","#6c7686","#5d6777",,,,,"#2a323e","#070a14"],s=m.S+8;c.fillStyle="#b4bcc6",c.fillRect(X-s*k,Z-s*k,2*s*k,2*s*k);for(let i=0;i<bx.length;i+=5)c.fillStyle=C[bx[i+4]],c.fillRect(X+(o[0]+bx[i]*.5)*k,Z+(o[1]+bx[i+1]*.5)*k,bx[i+2]*.5*k+.4,bx[i+3]*.5*k+.4)}function Ctd(h,c,k,X,Z,r){let{nx:A,ny:e,cl:L}=h,s=t1*k;for(let g=0;g<A;g++)for(let d=0;d<e;d++){let v=.72+.28*Math.min(1,h.h[g*e+d]/12),C=L[g*e+d],u=(g-A/2)*s,w=(d-e/2)*s;c.fillStyle="rgb("+((C>>16&255)*v|0)+","+((C>>8&255)*v|0)+","+((C&255)*v|0)+")",r?c.fillRect(X-w-s,Z+u,s+.5,s+.5):c.fillRect(X+u,Z+w,s+.5,s+.5)}}function Csp(t,A,f){A.font="bold 10px Verdana",A.textAlign="center",[0,1].forEach(i=>{let[x,y,w,h]=f(t.sp[i]);A.globalAlpha=.55,A.fillStyle=i?"#4a8cff":"#e8a33a",A.fillRect(x,y,w,h),A.globalAlpha=1,A.fillStyle="#fff",A.fillText(i?mixT("SF"):mixT("T"),x+w/2,y+h/2+4)})}function Csc(t){return p8(A=>{Csd(t,A,1.12,110,60),Csp(t,A,r=>[110+r[0]*1.12,60+r[2]*1.12,(r[1]-r[0])*1.12,(r[3]-r[2])*1.12])})}function Ctc(t){let k=2.1;return p8(A=>{A.fillStyle="#17130c",A.fillRect(0,0,220,120),Ctd(t.hf,A,k,110,60,1),Csp(t,A,r=>[110-r[3]*k,60+r[0]*k,(r[3]-r[2])*k,(r[1]-r[0])*k])})}function Cun(d){if(d.p)return d;let f=(s,T)=>new T(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer),C=f(d.C,Uint32Array),R=f(d.R,Uint16Array),x=new Uint32Array(d.w*d.h);for(let i=0,o=0;i<R.length;i+=2)x.fill(C[R[i+1]],o,o+=R[i]);return d.p=f(d.P,Int16Array),d.t=f(d.T,Int16Array),d.b=[...f(d.B,Uint16Array)],d.m=d.M&&[...f(d.M,Uint16Array)],d.px=new Uint8Array(x.buffer),d}var Csd2=[10,11,1],Csa=()=>Csd2.find(t=>x1[t])??1,Cfm=w=>[[0,8,9,5,7],[1,10,11],[3,6],[4]].find(f=>f.includes(w))||[],Cnm=w=>({0:"Rifle",1:"Pistol",3:"AWM",4:"Shotgun"})[Cfm(w)[0]]+" ammo";function Cno(o,n){return o[n]||i9.includes(n)&&i9.some(m=>o[m])||n>9&&(o[10]||o[11])}const mixT=window.mixT??(k=>k),mixK=k=>k=="Now"||k=="Next"?mixT(k):k;
/* ---------- own weapon models ----------
 * Made here from plain shapes. f = distance forward from the hand (-z), y = up, the barrel is at y 0.
 */
const gunNoise = (() => {
  const n = 32, px = new Uint8Array(n * n * 4).fill(255);
  for (let i = 0, r = 7; i < n * n; i++) { r = (r * 48271) % 2147483647; px.fill(205 + (r % 6) * 10, i * 4, i * 4 + 3); }
  const map = new K2(px, n, n, R1);
  map.magFilter = map.minFilter = m1; map.wrapS = map.wrapT = se; map.needsUpdate = true;
  return new L1({ map, vertexColors: true, side: e0 });
})();
/** Collects flat faces: slab = convex outline [f, y] with a width, tube = bar along the barrel. */
function gunPart() {
  const p = [], uv = [], col = [], pixel = .02 * 32;
  const face = (points, hex) => {
    const c = new cA(hex), [a, b, d] = points.map((v) => new x(...v)), n = b.clone().sub(a).cross(d.clone().sub(a));
    const [u, v] = Math.abs(n.x) > Math.max(Math.abs(n.y), Math.abs(n.z)) ? [2, 1] : Math.abs(n.y) > Math.abs(n.z) ? [2, 0] : [0, 1];
    for (let i = 2; i < points.length; i++) for (const q of [points[0], points[i - 1], points[i]]) p.push(...q), uv.push(q[u] / pixel, q[v] / pixel), col.push(c.r, c.g, c.b);
  };
  const prism = (A, B, hex) => { // two outlines and the walls between them
    face([...A].reverse(), hex); face(B, hex);
    A.forEach((a, i) => { const j = (i + 1) % A.length; face([a, A[j], B[j], B[i]], hex); });
  };
  const o = {
    slab(hex, width, outline, at = 0) {
      const side = (s) => outline.map(([f, y]) => [at + s * width / 2, y, -f]);
      const area = outline.reduce((s, [f, y], i) => { const [g, h] = outline[(i + 1) % outline.length]; return s + f * h - g * y; }, 0);
      area > 0 ? prism(side(1), side(-1), hex) : prism(side(-1), side(1), hex);
      return o;
    },
    box: (hex, width, f0, f1, y0, y1, at) => o.slab(hex, width, [[f0, y0], [f1, y0], [f1, y1], [f0, y1]], at),
    tube(hex, r, f0, f1, X = 0, Y = 0, n = 8) {
      const ring = (f) => Array.from({ length: n }, (_, i) => { const a = (i + .5) / n * 2 * Math.PI; return [X + Math.cos(a) * r, Y + Math.sin(a) * r, -f]; });
      prism(ring(f0), ring(f1), hex);
      return o;
    },
    done() {
      const g = new YA;
      g.setAttribute("position", new VA(new Float32Array(p), 3));
      g.setAttribute("uv", new VA(new Float32Array(uv), 2));
      g.setAttribute("color", new VA(new Float32Array(col), 3));
      g.computeVertexNormals(); g.computeBoundingBox();
      return g;
    },
  };
  return o;
}
const GUN = { dark: 0x23272d, metal: 0x4a525c, steel: 0x8c959f, black: 0x111316, sand: 0x9c8658, red: 0xb5302a, wood: 0x6b3524, gold: 0xc99a3b, oak: 0xa8602c, green: 0x57633f, light: 0xd3d9de };
/** The usual bent grip: f and y of its front top corner */
const gunGrip = (b, hex, f, y, w = .042, len = .135) => b.slab(hex, w, [[f - .105, y - len], [f - .035, y - len - .005], [f, y], [f - .075, y]]);
const gunGuard = (b, hex, f0, f1, y0, y1) => b.box(hex, .014, f0, f1, y0, y0 + .01).box(hex, .014, f1 - .012, f1, y0, y1).slab(hex, .01, [[f0 + .03, y0 + .018], [f0 + .04, y0 + .018], [f0 + .055, y1], [f0 + .04, y1]]);
const gunScope = (b, f0, f1, y) => b.tube(GUN.black, .024, f0, f1, 0, y, 12).tube(GUN.dark, .036, f1 - .02, f1 + .07, 0, y, 12).tube(GUN.dark, .032, f0 - .06, f0 + .02, 0, y, 12)
  .tube(0x3f7fa8, .029, f1 + .07, f1 + .072, 0, y, 12).tube(0x3f7fa8, .026, f0 - .062, f0 - .06, 0, y, 12).box(GUN.dark, .03, (f0 + f1) / 2 - .02, (f0 + f1) / 2 + .02, y + .02, y + .045);
const gunMakers = {
  0() { // AK-47
    const b = gunPart(), m = gunPart(), { dark, metal, black, oak, steel } = GUN;
    b.tube(metal, .013, .68, .96).slab(dark, .03, [[.95, -.018], [1, -.006], [1, .018], [.95, .018]]).tube(metal, .011, .44, .82, 0, .036);
    b.box(dark, .02, .8, .84, -.015, .045).box(dark, .012, .88, .905, .01, .075).box(dark, .026, .87, .915, -.018, .02);
    b.slab(oak, .062, [[.44, -.05], [.7, -.04], [.7, .01], [.44, .012]]).slab(oak, .046, [[.46, .018], [.67, .018], [.67, .05], [.46, .056]]).box(dark, .066, .69, .71, -.044, .03);
    b.slab(metal, .054, [[0, -.055], [.44, -.055], [.44, .012], [0, .012]]).slab(dark, .046, [[.02, .012], [.42, .012], [.4, .048], [.05, .05]]);
    for (const f of [.1, .17, .24, .31]) b.box(metal, .048, f, f + .014, .014, .05);
    b.box(black, .012, .3, .38, -.012, .004, .024).box(steel, .03, .33, .345, -.006, .006, .035).box(dark, .02, .4, .45, .045, .066);
    gunGrip(b, oak, .245, -.055, .04, .125); gunGuard(b, dark, .22, .33, -.115, -.055);
    b.slab(oak, .042, [[-.24, -.14], [0, -.055], [0, .005], [-.24, -.02]]).slab(dark, .046, [[-.25, -.145], [-.235, -.142], [-.235, -.018], [-.25, -.016]]);
    m.slab(dark, .036, [[.38, -.15], [.47, -.135], [.44, -.05], [.35, -.05]]).slab(dark, .036, [[.44, -.235], [.52, -.2], [.47, -.135], [.38, -.15]]).slab(metal, .04, [[.44, -.25], [.53, -.212], [.52, -.2], [.44, -.235]]).box(metal, .04, .4, .412, -.14, -.05);
    return { body: b.done(), mag: m.done() };
  },
  1() { // Pistol
    const b = gunPart(), m = gunPart(), { dark, metal, black, steel } = GUN;
    b.slab(metal, .034, [[-.045, -.018], [.29, -.018], [.3, -.008], [.3, .02], [-.035, .022]]).tube(black, .009, .3, .303);
    for (let i = 0; i < 4; i++) b.box(black, .036, -.03 + i * .015, -.023 + i * .015, -.01, .014);
    b.box(steel, .036, .12, .18, .002, .014).slab(dark, .03, [[-.03, -.05], [.27, -.04], [.285, -.018], [-.045, -.018]]);
    b.box(black, .006, .27, .28, .02, .03).box(black, .008, -.03, -.02, .022, .031, .01).box(black, .008, -.03, -.02, .022, .031, -.01);
    b.slab(dark, .036, [[-.045, -.165], [.025, -.17], [.06, -.045], [-.03, -.045]]).slab(black, .038, [[-.03, -.145], [.012, -.148], [.036, -.07], [-.014, -.07]]); gunGuard(b, dark, .04, .14, -.1, -.045);
    m.slab(metal, .034, [[-.052, -.18], [.028, -.185], [.025, -.17], [-.045, -.165]]);
    return { body: b.done(), mag: m.done() };
  },
  2() { // Katana: handle, guard, curved blade with a bright edge
    const b = gunPart(), { dark, black, red, gold, steel, light } = GUN;
    b.slab(black, .03, [[-.17, -.02], [.075, -.018], [.075, .018], [-.17, .02]]).box(gold, .034, -.18, -.165, -.022, .022).box(gold, .032, .072, .082, -.02, .02);
    for (let f = -.15; f < .06; f += .035) b.slab(red, .033, [[f, -.02], [f + .01, -.02], [f + .024, .02], [f + .014, .02]]);
    b.slab(dark, .085, [[.082, -.03], [.092, -.03], [.092, .03], [.082, .03]]).slab(gold, .06, [[.08, -.044], [.094, -.044], [.094, .044], [.08, .044]]);
    const N = 12, at = (i) => { const k = i / N; return [.094 + k * .9, k * k * .085]; };
    for (let i = 0; i < N; i++) {
      const [f, y] = at(i), [g, z] = at(i + 1);
      b.slab(steel, .012, [[f, y - .006], [g, z - .006], [g, z + .018], [f, y + .018]]).slab(light, .006, [[f, y - .02], [g, z - .02], [g, z - .006], [f, y - .006]]);
    }
    b.slab(light, .008, [[.994, .065], [1.07, .112], [.994, .103]]);
    return { body: b.done() };
  },
  3() { // AWM
    const b = gunPart(), m = gunPart(), { dark, metal, black, green, steel } = GUN;
    b.tube(metal, .017, .5, 1.24).tube(black, .027, 1.23, 1.35).box(steel, .058, 1.26, 1.275, -.01, .01).box(steel, .058, 1.3, 1.315, -.01, .01);
    b.slab(green, .064, [[.16, -.06], [.72, -.045], [.76, -.02], [.74, .002], [.16, .002]]).slab(green, .05, [[-.23, -.13], [-.12, -.12], [.16, -.06], [.16, .002], [-.23, .012]]);
    b.box(green, .042, -.19, -.02, .012, .036).box(black, .054, -.247, -.225, -.135, .02).box(metal, .046, .1, .56, .0, .034);
    gunGrip(b, green, .175, -.05, .046, .1); gunGuard(b, dark, .16, .25, -.108, -.05);
    b.box(steel, .05, .16, .175, .008, .022, .03).tube(steel, .014, .155, .18, .062, .012); gunScope(b, .14, .4, .1);
    b.box(dark, .02, .2, .23, .03, .085).box(dark, .02, .34, .37, .03, .085);
    for (const s of [-1, 1]) b.slab(metal, .012, [[.66, -.05], [.96, -.075], [.96, -.062], [.66, -.036]], s * .034).box(black, .016, .95, .98, -.082, -.056, s * .034);
    m.slab(dark, .04, [[.27, -.12], [.37, -.115], [.37, -.055], [.26, -.055]]);
    return { body: b.done(), mag: m.done() };
  },
  4() { // Shotgun: the pump is its own part
    const b = gunPart(), s = gunPart(), { dark, metal, black, oak, gold, red } = GUN;
    b.tube(metal, .02, .28, .85, 0, .018).tube(black, .014, .85, .853, 0, .018).tube(dark, .017, .28, .78, 0, -.03).tube(metal, .02, .77, .795, 0, -.03).box(dark, .02, .74, .765, -.035, .02).tube(gold, .006, .825, .84, 0, .042);
    b.slab(metal, .05, [[.02, -.05], [.3, -.05], [.3, .036], [.05, .036], [.02, .015]]).box(black, .052, .13, .22, -.004, .022).box(red, .054, .06, .072, -.02, -.006);
    b.slab(oak, .044, [[-.24, -.105], [-.12, -.098], [.03, -.075], [.04, .01], [-.24, -.004]]).box(black, .048, -.25, -.235, -.11, .0); gunGuard(b, dark, .06, .17, -.095, -.05);
    s.slab(oak, .056, [[.46, -.058], [.66, -.058], [.67, -.03], [.66, -.006], [.46, -.006], [.45, -.03]]); for (const f of [.49, .53, .57, .61]) s.box(dark, .058, f, f + .012, -.05, -.014);
    return { body: b.done(), slide: s.done() };
  },
  5() { // UZI Pro: magazine in the grip
    const b = gunPart(), m = gunPart(), { dark, metal, black, steel, red } = GUN;
    b.tube(steel, .013, .5, .56).tube(black, .022, .54, .604).slab(dark, .058, [[.02, -.04], [.48, -.04], [.5, -.02], [.5, .035], [.02, .035]]).box(metal, .05, .04, .46, .035, .048);
    b.box(black, .06, .2, .3, .0, .02).box(steel, .062, .22, .27, .005, .015).box(red, .06, .1, .115, -.02, -.008).box(black, .03, .1, .4, .048, .056);
    b.box(black, .01, .42, .435, .05, .083).box(black, .008, .06, .075, .05, .08, .012).box(black, .008, .06, .075, .05, .08, -.012);
    b.slab(dark, .044, [[.13, -.15], [.21, -.15], [.225, -.04], [.14, -.04]]); gunGuard(b, dark, .2, .31, -.095, -.04);
    b.slab(metal, .046, [[.33, -.13], [.4, -.13], [.42, -.04], [.32, -.04]]).box(black, .05, .35, .36, -.12, -.05).box(black, .05, .38, .39, -.12, -.05);
    for (const s of [-1, 1]) b.box(metal, .01, -.23, .04, .008, .024, s * .024); b.slab(black, .058, [[-.25, -.07], [-.232, -.07], [-.226, .04], [-.25, .04]]);
    m.slab(metal, .034, [[.125, -.215], [.197, -.215], [.21, -.15], [.13, -.15]]).box(black, .04, .12, .202, -.228, -.215);
    return { body: b.done(), mag: m.done() };
  },
  6() { // Sniper Rifle: semi automatic
    const b = gunPart(), m = gunPart(), { dark, metal, black, sand, steel } = GUN;
    b.tube(metal, .015, .7, 1.2).tube(black, .024, 1.19, 1.3).tube(steel, .026, 1.23, 1.24).tube(steel, .026, 1.26, 1.27);
    b.slab(dark, .058, [[.36, -.045], [.72, -.045], [.76, -.02], [.74, .032], [.36, .036]]); for (const f of [.42, .5, .58, .66]) b.box(black, .062, f, f + .045, -.012, .012);
    b.slab(sand, .056, [[.0, -.05], [.36, -.05], [.36, .036], [.0, .036]]).box(black, .06, .2, .3, .0, .022).box(dark, .03, .02, .7, .036, .046);
    b.slab(sand, .046, [[-.23, -.12], [-.17, -.12], [.0, -.045], [.0, .02], [-.23, .02]]).box(black, .05, -.25, -.228, -.128, .028).box(dark, .044, -.18, -.04, .02, .04);
    gunGrip(b, dark, .15, -.05, .042, .11); gunGuard(b, dark, .14, .23, -.105, -.05); gunScope(b, .14, .34, .082); b.box(dark, .02, .17, .2, .04, .065).box(dark, .02, .29, .32, .04, .065);
    m.slab(dark, .038, [[.26, -.155], [.355, -.15], [.345, -.05], [.245, -.05]]).slab(steel, .042, [[.258, -.164], [.358, -.159], [.355, -.15], [.26, -.155]]);
    return { body: b.done(), mag: m.done() };
  },
  9() { // KelTec RFB: magazine behind the grip
    const b = gunPart(), m = gunPart(), { dark, metal, black, green, steel } = GUN;
    b.tube(metal, .014, .66, .78).tube(black, .022, .76, .83).slab(green, .064, [[-.23, -.09], [.1, -.09], [.4, -.05], [.4, .05], [-.23, .05]]);
    b.slab(dark, .058, [[.38, -.05], [.64, -.045], [.68, -.015], [.68, .035], [.38, .05]]); for (const f of [.45, .53, .6]) b.box(black, .062, f, f + .04, .0, .02);
    b.box(black, .068, -.25, -.228, -.1, .056).box(black, .068, -.02, .08, .005, .03).box(metal, .034, -.05, .62, .05, .064); for (let f = -.03; f < .6; f += .045) b.box(black, .036, f, f + .02, .064, .071);
    b.box(dark, .03, .16, .26, .07, .085).slab(dark, .046, [[.15, .085], [.27, .085], [.26, .14], [.17, .14]]).box(0x3f7fa8, .034, .148, .274, .095, .13);
    gunGrip(b, dark, .305, -.065, .044, .145); gunGuard(b, dark, .28, .4, -.13, -.05); b.box(steel, .03, .3, .33, .012, .024, .04);
    m.slab(dark, .042, [[-.03, -.26], [.07, -.255], [.085, -.088], [-.02, -.088]]).slab(metal, .046, [[-.032, -.272], [.072, -.267], [.07, -.255], [-.03, -.26]]);
    return { body: b.done(), mag: m.done() };
  },
  11() { // Desert Eagle
    const b = gunPart(), m = gunPart(), { metal, black, light, gold, dark } = GUN;
    b.slab(light, .044, [[-.09, -.03], [.4, -.03], [.42, -.012], [.42, .012], [.38, .034], [-.075, .034]]).tube(black, .014, .42, .423).box(metal, .03, .16, .38, .034, .042);
    for (let i = 0; i < 5; i++) b.box(metal, .046, -.07 + i * .016, -.062 + i * .016, -.018, .024);
    b.box(black, .046, .1, .17, .004, .024).slab(metal, .038, [[-.075, -.07], [.24, -.062], [.36, -.045], [.38, -.03], [-.09, -.03]]).box(gold, .04, .16, .24, -.05, -.038);
    b.box(black, .006, .355, .37, .04, .053).box(black, .01, -.06, -.045, .034, .047, .013).box(black, .01, -.06, -.045, .034, .047, -.013).slab(dark, .012, [[-.09, -.01], [-.07, .02], [-.095, .036], [-.112, .024]]);
    b.slab(metal, .044, [[-.075, -.225], [.01, -.23], [.045, -.065], [-.055, -.065]]).slab(dark, .05, [[-.058, -.205], [-.002, -.208], [.026, -.085], [-.036, -.085]]); gunGuard(b, metal, .02, .15, -.13, -.064);
    m.slab(light, .042, [[-.08, -.242], [.012, -.247], [.01, -.23], [-.075, -.225]]);
    return { body: b.done(), mag: m.done() };
  },
  8() {
    const b = gunPart(), m = gunPart(), { dark, metal, steel, black, sand, red } = GUN;
    b.tube(steel, .014, .74, 1).tube(black, .025, .97, 1.07).tube(steel, .027, 1.0, 1.01).tube(steel, .027, 1.03, 1.04);
    b.slab(sand, .07, [[.4, -.05], [.74, -.055], [.8, -.02], [.8, .02], [.76, .045], [.4, .05]]);
    for (const f of [.47, .55, .63]) b.slab(black, .074, [[f, -.012], [f + .045, -.012], [f + .055, .014], [f + .01, .014]]);
    b.box(metal, .06, -.02, .4, -.03, .05).slab(dark, .052, [[.02, -.08], [.39, -.08], [.4, -.03], [0, -.03]]);
    b.box(black, .064, .17, .3, .0, .028).box(steel, .066, .19, .25, .008, .02).box(red, .064, .05, .07, -.012, .008);
    b.box(dark, .03, .01, .7, .05, .06);
    for (let f = .03; f < .7; f += .04) b.box(black, .032, f, f + .018, .06, .067);
    b.box(black, .01, .67, .69, .06, .095).box(black, .008, .03, .05, .06, .092, .013).box(black, .008, .03, .05, .06, .092, -.013);
    b.slab(dark, .042, [[.01, -.21], [.08, -.215], [.115, -.075], [.04, -.075]]);
    b.box(dark, .014, .1, .21, -.125, -.115).box(dark, .014, .2, .212, -.125, -.075).slab(steel, .01, [[.135, -.11], [.145, -.11], [.16, -.078], [.145, -.078]]);
    b.slab(metal, .04, [[-.24, .0], [0, -.02], [0, .04], [-.24, .04]]).slab(sand, .044, [[-.21, .012], [-.05, .012], [-.05, .05], [-.21, .05]]);
    b.slab(metal, .03, [[-.23, -.12], [.02, -.07], [.02, -.035], [-.23, -.085]]).slab(black, .052, [[-.25, -.14], [-.215, -.13], [-.215, .045], [-.25, .052]]);
    m.slab(dark, .04, [[.3, -.17], [.405, -.165], [.39, -.08], [.27, -.08]]).slab(dark, .04, [[.35, -.275], [.45, -.255], [.405, -.165], [.3, -.17]]).slab(red, .046, [[.345, -.295], [.455, -.272], [.45, -.255], [.35, -.275]]);
    return { body: b.done(), mag: m.done() };
  },
  10() {
    const b = gunPart(), { dark, metal, steel, black, wood, gold } = GUN;
    b.slab(steel, .044, [[.2, -.03], [.49, -.022], [.5, -.012], [.5, .022], [.49, .032], [.2, .032]]).slab(metal, .034, [[.2, -.075], [.38, -.072], [.46, -.045], [.47, -.02], [.2, -.02]]);
    b.tube(black, .015, .5, .503).tube(black, .01, .46, .468, 0, -.036).box(gold, .016, .2, .47, .032, .04);
    for (const f of [.26, .32, .38]) b.box(black, .046, f, f + .035, .0, .012);
    b.slab(black, .01, [[.44, .04], [.48, .04], [.475, .066], [.465, .066]]);
    b.tube(metal, .056, .085, .195, 0, -.025, 12);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, X = Math.cos(a), Y = Math.sin(a); b.tube(dark, .011, .11, .197, X * .05, Y * .05 - .025, 6).tube(black, .01, .195, .199, X * .032, Y * .032 - .025, 6); }
    b.box(steel, .038, .03, .21, .03, .044).slab(steel, .044, [[.0, -.09], [.085, -.09], [.085, .044], [.03, .044], [-.03, .0], [-.03, -.05]]).box(steel, .036, .07, .21, -.095, -.08);
    b.box(black, .008, .03, .05, .044, .062, .012).box(black, .008, .03, .05, .044, .062, -.012);
    b.slab(dark, .014, [[-.03, .0], [.01, .03], [-.03, .062], [-.055, .056]]);
    b.slab(wood, .046, [[-.085, -.2], [-.01, -.215], [.035, -.085], [-.03, -.05]]).slab(gold, .048, [[-.09, -.213], [-.013, -.228], [-.01, -.215], [-.085, -.2]]).tube(gold, .008, .0, .002);
    b.box(steel, .012, .0, .15, -.145, -.136).slab(steel, .012, [[.14, -.145], [.152, -.145], [.165, -.095], [.153, -.095]]).slab(dark, .01, [[.07, -.128], [.08, -.128], [.095, -.09], [.08, -.09]]);
    return { body: b.done() };
  },
  7() {
    const b = gunPart(), m = gunPart(), s = gunPart(), { dark, metal, steel, black, red, gold } = GUN;
    b.tube(metal, .072, -.06, .2, 0, 0, 12).tube(dark, .06, -.12, -.06, 0, 0, 12).tube(black, .045, -.15, -.12).tube(gold, .075, .1, .125, 0, 0, 12).tube(dark, .066, .2, .34, 0, 0, 12).tube(steel, .07, .3, .32, 0, 0, 12);
    for (const f of [-.04, -.01, .02, .05]) b.box(black, .15, f, f + .012, -.03, .03);
    b.box(dark, .05, .02, .3, -.095, -.05).slab(dark, .044, [[.065, -.21], [.14, -.215], [.18, -.08], [.1, -.08]]);
    b.box(dark, .014, .17, .245, -.14, -.13).box(dark, .014, .235, .247, -.14, -.09).slab(red, .012, [[.185, -.128], [.195, -.128], [.21, -.09], [.195, -.09]]);
    b.box(metal, .036, .28, .64, -.105, -.08).box(metal, .03, .62, .64, -.105, -.066).slab(dark, .042, [[.53, -.215], [.595, -.215], [.6, -.1], [.52, -.1]]);
    b.box(dark, .024, .0, .02, .06, .1).box(dark, .024, .2, .22, .05, .1).box(black, .03, -.01, .23, .095, .11);
    m.tube(dark, .078, .27, .41, 0, -.185, 12).tube(gold, .08, .3, .31, 0, -.185, 12).tube(gold, .08, .37, .38, 0, -.185, 12).tube(steel, .02, .405, .416, 0, -.185);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, X = Math.cos(a) * .042, Y = Math.sin(a) * .042; s.tube(i % 2 ? steel : metal, .015, .34, .96, X, Y).tube(black, .01, .96, .962, X, Y); }
    s.tube(black, .012, .34, .9).tube(dark, .061, .4, .425, 0, 0, 12).tube(dark, .061, .64, .665, 0, 0, 12).tube(black, .063, .88, .915, 0, 0, 12);
    return { body: b.done(), mag: m.done(), spin: s.done() };
  },
};
const gunCache = {};
function gunModel(w) {
  const c = gunCache[w] ??= { ...gunMakers[w](), mat: gunNoise }, g = vt({ c });
  if (c.spin) g.add(g.spin = new OA(c.spin, c.mat)), g.bb.union(c.spin.boundingBox);
  return g;
}
/** The barrels of the minigun turn while it spins up and shoots. */
function gunSpin(dt) {
  a2[7].w.spin.rotation.z += be * dt * 25;
  for (const u of UA) if (u.w == 7 && u.g.guns && performance.now() - u.sh < 400) u.g.guns[7].spin.rotation.z += dt * 25;
}

/* ---------- own characters: hazmat suit and robot ----------
 * Built from rounded parts. Each part belongs to one bone:
 * 0 hips, 1/2 upper arms, 3/4 lower arms, 5/6 thighs, 7/8 feet, 9 chest, 10 head (left/right).
 * The arms point forward (-z) in the model, as the engine expects them.
 */
const HAZMAT = { hip: .934, knee: .51, hx: .1, sx: .255, sy: .647, sz: .018, a: .282, b: .437 };
const ROBOT = { hip: .4, knee: .2, hx: .22, sx: .45, sy: .5, sz: 0 };
/** Collects parts; role = colour number in the palette of bodyPaint. */
function bodyPart() {
  const P = [], U = [], J = [], I = [];
  const o = {
    /** rings: [position on the axis, radius, radius, centre, centre]; power 2 = round, more = boxy */
    loft(bone, role, axis, rings, power = 2, seg = 14) {
      const at = P.length / 3, first = I.length, put = (t, u, v) => { P.push(...(axis == "y" ? [u, t, v] : axis == "z" ? [u, v, t] : [t, v, u])); U.push((role + .5) / 8, .5); J.push(bone, 0, 0, 0); };
      const bend = (c) => Math.sign(c) * Math.abs(c) ** (2 / power);
      for (const [t, ru, rv, cu = 0, cv = 0] of rings) for (let i = 0; i < seg; i++) { const a = (i + .5) / seg * 2 * Math.PI; put(t, cu + bend(Math.cos(a)) * ru, cv + bend(Math.sin(a)) * rv); }
      for (let r = 1; r < rings.length; r++) for (let i = 0; i < seg; i++) { const j = (i + 1) % seg, a = at + (r - 1) * seg, b = at + r * seg; I.push(a + i, a + j, b + j, a + i, b + j, b + i); }
      [0, rings.length - 1].forEach((r, end) => { const [t, , , cu = 0, cv = 0] = rings[r], c = P.length / 3, a = at + r * seg; put(t, cu, cv); for (let i = 0; i < seg; i++) { const j = (i + 1) % seg; end ? I.push(a + i, a + j, c) : I.push(a + j, a + i, c); } });
      let volume = 0; // faces must look outwards
      const p = (i) => new x(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
      for (let i = first; i < I.length; i += 3) volume += p(I[i]).dot(p(I[i + 1]).cross(p(I[i + 2])));
      if (volume < 0) for (let i = first; i < I.length; i += 3) [I[i], I[i + 1]] = [I[i + 1], I[i]];
      return o;
    },
    ball(bone, role, [X, Y, Z], [rx, ry, rz], seg = 14) {
      return o.loft(bone, role, "y", [-.97, -.8, -.5, 0, .5, .8, .97].map((k) => { const s = Math.sqrt(1 - k * k); return [Y + ry * k, rx * s, rz * s, X, Z]; }), 2, seg);
    },
    /** box with round edges */
    block(bone, role, [X, Y, Z], [w, h, d], r = .06, power = 5) {
      return o.loft(bone, role, "y", [[-h / 2, r], [-h / 2 + r * .3, r * .3], [-h / 2 + r, 0], [h / 2 - r, 0], [h / 2 - r * .3, r * .3], [h / 2, r]].map(([y, s]) => [Y + y, w / 2 - s, d / 2 - s, X, Z]), power, 20);
    },
    done() {
      const g = new YA, n = J.length / 4, w = new Uint8Array(n * 4); for (let i = 0; i < n; i++) w[i * 4] = 255;
      g.setAttribute("position", new VA(new Float32Array(P), 3)); g.setAttribute("uv", new VA(new Float32Array(U), 2));
      g.setAttribute("skinIndex", new VA(new Uint8Array(J), 4)); g.setAttribute("skinWeight", new VA(w, 4, true));
      g.setIndex(new VA(new Uint16Array(I), 1)); g.computeVertexNormals();
      return g;
    },
  };
  return o;
}
/** Up to 8 colours in one small texture */
function bodyPaint(colors) {
  const px = new Uint8Array(32).fill(255);
  colors.forEach((c, i) => px.set([c >> 16 & 255, c >> 8 & 255, c & 255], i * 4));
  const map = new K2(px, 8, 1, R1);
  map.magFilter = map.minFilter = m1; map.needsUpdate = true;
  return new L1({ map, side: e0, skinning: true });
}
const bodyShade = (c, k) => [16, 8, 0].reduce((s, b) => s | (c >> b & 255) * k << b, 0);
/** Roles: 0 suit, 1 folds, 2 rubber, 3 metal, 4 visor, 5 reflective tape */
function Chm(red) { const c = red ? 0xc22a22 : 0xe0bd22; return bodyPaint([c, bodyShade(c, .8), 0x1b1d20, 0x7b858f, 0x24404f, 0xe6ebe4]); }
/** Roles: 0 colour, 1 darker colour, 2 screen, 3 eyes and lamps, 4 light panel, 5 metal */
function Ccm(c) { return bodyPaint([c, bodyShade(c, .72), 0x12181f, 0x5ff0e0, 0xdfe5ea, 0x68727d]); }
function hazmatBody() {
  const b = bodyPart(), { hx, sx, sy, sz, hip, a } = HAZMAT, Y = hip + sy;
  b.loft(0, 0, "y", [[.84, .13, .11], [.9, .19, .145], [1, .2, .15], [1.05, .185, .14], [1.12, .195, .145], [1.3, .22, .155], [1.44, .238, .155], [1.54, .225, .14], [1.6, .17, .125], [1.65, .12, .115], [1.7, .1, .1]], 2.4, 18);
  b.loft(0, 2, "y", [[.985, .208, .158], [1.045, .206, .157]], 2.4, 18).block(0, 3, [0, 1.015, -.158], [.09, .06, .03], .01).block(0, 2, [.17, .96, -.06], [.09, .13, .12], .02).block(0, 2, [-.18, .97, .02], [.08, .11, .13], .02);
  b.loft(9, 5, "y", [[1.2, .213, .157], [1.235, .217, .159]], 2.4, 18).block(9, 1, [0, 1.4, -.15], [.2, .11, .03], .012).block(9, 5, [0, 1.4, -.166], [.12, .025, .012], .004);
  // hood, visor and one filter on each cheek
  b.loft(10, 0, "y", [[1.6, .135, .125], [1.66, .155, .15], [1.76, .168, .17, 0, .004], [1.86, .155, .16, 0, .01], [1.93, .1, .11, 0, .02], [1.965, .03, .04, 0, .02]], 2.2, 18);
  b.loft(10, 2, "z", [[-.115, .145, .108, 0, 1.79], [-.172, .13, .093, 0, 1.79], [-.182, .118, .082, 0, 1.79]], 3, 18).loft(10, 4, "z", [[-.16, .116, .08, 0, 1.79], [-.186, .1, .066, 0, 1.79], [-.196, .06, .036, 0, 1.79]], 3, 18);
  for (const s of [-1, 1]) b.loft(10, 3, "z", [[-.1, .04, .04, s * .085, 1.67], [-.19, .042, .042, s * .085, 1.67]]).loft(10, 2, "z", [[-.19, .034, .034, s * .085, 1.67], [-.205, .034, .034, s * .085, 1.67]]);
  // air bottles on the back
  for (const s of [-1, 1]) b.loft(9, 3, "y", [[1.12, .03, .03, s * .075, .2], [1.15, .062, .062, s * .075, .2], [1.45, .062, .062, s * .075, .2], [1.49, .03, .03, s * .075, .2]]).loft(9, 2, "y", [[1.49, .022, .022, s * .075, .2], [1.53, .022, .022, s * .075, .2]]);
  b.block(9, 2, [0, 1.3, .2], [.28, .05, .1], .015).loft(9, 2, "x", [[-.075, .014, .014, .2, 1.52], [.075, .014, .014, .2, 1.52]]);
  [-1, 1].forEach((s, i) => {
    const X = s * hx, A = s * sx, up = 1 + i, low = 3 + i, thigh = 5 + i, foot = 7 + i;
    b.loft(thigh, 0, "y", [[.5, .085, .09, X], [.6, .1, .105, X], [.8, .112, .12, X], [.93, .1, .12, X]]).ball(foot, 0, [X, .51, 0], [.09, .08, .095]).loft(foot, 0, "y", [[.24, .09, .095, X], [.32, .086, .092, X], [.51, .088, .093, X]]).loft(foot, 5, "y", [[.4, .092, .097, X], [.43, .092, .097, X]]);
    b.loft(foot, 2, "y", [[.06, .082, .1, X], [.16, .08, .09, X, .005], [.29, .1, .105, X], [.31, .096, .1, X]]).loft(foot, 2, "y", [[0, .085, .165, X, -.055], [.05, .088, .165, X, -.055], [.09, .078, .14, X, -.05], [.125, .05, .08, X, -.02]], 2.6);
    b.ball(up, 0, [A - s * .01, Y - .008, sz], [.08, .084, .084]).loft(up, 0, "z", [[sz, .076, .08, A, Y], [sz - .15, .072, .078, A, Y], [sz - a, .066, .068, A, Y]]);
    b.ball(low, 0, [A, Y, sz - a], [.068, .07, .068]).loft(low, 0, "z", [[sz - a, .066, .068, A, Y], [sz - a - .26, .058, .06, A, Y]]).loft(low, 5, "z", [[sz - a - .13, .067, .069, A, Y], [sz - a - .16, .066, .068, A, Y]]);
    b.loft(low, 2, "z", [[sz - a - .235, .07, .072, A, Y], [sz - a - .25, .072, .074, A, Y], [sz - a - .33, .05, .052, A, Y], [sz - a - .37, .042, .055, A, Y], [sz - a - .46, .04, .05, A, Y - .005], [sz - a - .49, .022, .03, A, Y - .01]]).loft(low, 2, "z", [[sz - a - .36, .02, .02, A - s * .04, Y + .02], [sz - a - .43, .016, .018, A - s * .055, Y + .025]]);
  });
  const g = b.done();
  lookSkin(g.attributes, hip);
  return g;
}
function robotBody() {
  const b = bodyPart(), { hx } = ROBOT;
  b.block(0, 5, [0, .42, 0], [.62, .16, .46], .05).block(9, 0, [0, .87, 0], [.84, .82, .62], .12).block(9, 1, [0, .6, 0], [.86, .1, .64], .03);
  b.block(9, 4, [0, .95, -.3], [.52, .36, .06], .03).block(9, 2, [-.08, .98, -.33], [.24, .16, .02], .008); for (const [i, y] of [1.03, .95, .87].entries()) b.ball(9, i == 1 ? 0 : 3, [.16, y, -.33], [.028, .028, .02], 10);
  for (const y of [.8, .9, 1, 1.1]) b.block(9, 2, [0, y, .31], [.42, .045, .02], .008);
  for (const s of [-1, 1]) b.loft(9, 5, "x", [[s * .4, .13, .13, 0, .9], [s * .46, .11, .11, 0, .9]]);
  b.loft(9, 5, "y", [[1.26, .17, .17], [1.38, .15, .15]]);
  // head: a small television with ears and an aerial
  b.block(10, 0, [0, 1.6, 0], [.74, .48, .56], .1).block(10, 2, [0, 1.6, -.265], [.6, .35, .06], .025).block(10, 3, [-.13, 1.64, -.295], [.085, .13, .02], .008).block(10, 3, [.13, 1.64, -.295], [.085, .13, .02], .008).block(10, 3, [0, 1.5, -.295], [.18, .028, .02], .006);
  for (const s of [-1, 1]) b.loft(10, 5, "x", [[s * .35, .1, .1, 0, 1.6], [s * .42, .085, .085, 0, 1.6]]).ball(10, 1, [s * .42, 1.6, 0], [.03, .055, .055], 12);
  b.loft(10, 5, "y", [[1.82, .06, .06], [1.86, .04, .04], [1.87, .014, .014], [1.98, .012, .012]]).ball(10, 3, [0, 2, 0], [.04, .04, .04], 12);
  [-1, 1].forEach((s, i) => b.loft(5 + i, 5, "y", [[.16, .075, .075, s * hx], [.42, .085, .085, s * hx]]).block(7 + i, 1, [s * hx, .1, -.05], [.32, .2, .44], .06).block(7 + i, 2, [s * hx, .02, -.05], [.33, .04, .45], .015));
  return b.done();
}
/** Floating hand of the robot: a coloured cuff and a dark fist */
function robotHand(color) {
  const b = bodyPart().loft(0, 5, "z", [[.1, .05, .05], [.05, .075, .075]]).loft(0, 0, "z", [[.06, .085, .085], [.0, .09, .09], [-.02, .08, .08]]).block(0, 5, [0, 0, -.05], [.12, .13, .12], .04).block(0, 5, [.06, .03, -.05], [.04, .06, .08], .015);
  const m = new OA(b.done(), Ccm(color));
  m.material.skinning = false;
  return m;
}
function Cgt(k) { return Cgc[k] ??= k == "haz" ? { f: HAZMAT, g: [hazmatBody()] } : { f: ROBOT, g: [robotBody()] }; }

/* ---------- own armor: plates over the soldier, one shape in three materials ---------- */
function Cag() {
  if (Cac) return Cac;
  const plate = 0xc4cad0, edge = 0x868e97, strap = 0x3b332c, part = (draw) => { const b = gunPart(); draw(b); const g = b.done(), n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); return g; };
  const chest = (b) => {
    b.slab(plate, .44, [[.12, .24], [.165, .27], [.185, .5], [.165, .68], [.12, .7]]).box(edge, .3, .16, .195, .4, .43).box(edge, .06, .16, .192, .28, .64).slab(edge, .4, [[.12, .13], [.15, .14], [.16, .23], [.12, .23]]);
    b.slab(plate, .44, [[-.165, .27], [-.12, .24], [-.12, .7], [-.165, .68]]).box(edge, .28, -.185, -.16, .34, .6);
    for (const s of [-1, 1]) b.box(plate, .035, -.1, .1, .26, .52, s * .26).box(strap, .09, -.15, .16, .69, .745, s * .15).box(strap, .1, .13, .19, .045, .15, s * .15);
    b.box(strap, .51, -.14, .14, .03, .095).box(edge, .08, .13, .155, .03, .1);
  };
  const helmet = (b) => {
    b.slab(plate, .58, [[-.29, 1.06], [.29, 1.06], [.29, 1.25], [.24, 1.31], [-.24, 1.31], [-.29, 1.25]]).slab(edge, .5, [[.27, 1.06], [.36, 1.045], [.36, 1.065], [.27, 1.11]]).box(edge, .07, -.26, .26, 1.3, 1.33).box(edge, .6, -.3, .3, 1.05, 1.075);
    b.box(plate, .58, -.29, -.25, .86, 1.06); for (const s of [-1, 1]) b.slab(plate, .035, [[-.26, .84], [.02, .84], [.1, 1.06], [-.26, 1.06]], s * .272).box(strap, .02, .02, .06, .82, 1.0, s * .255);
  };
  const arm = (s) => part((b) => b.box(plate, .3, -.14, .13, .02, .16, s * .02).box(edge, .31, .1, .135, .0, .165, s * .02).box(plate, .035, -.12, .12, -.1, .08, s * .14).box(plate, .27, .33, .5, .06, .145).box(plate, .035, .33, .5, -.1, .1, s * .13).box(strap, .27, .39, .43, -.135, .135));
  const thigh = (s) => part((b) => b.box(plate, .21, .115, .155, -.29, -.05).box(edge, .1, .15, .17, -.25, -.1).box(plate, .03, -.09, .1, -.26, -.05, s * .135).box(strap, .262, -.13, .13, -.2, -.16));
  const shin = () => part((b) => b.box(edge, .2, .11, .18, -.06, .055).box(plate, .2, .115, .155, -.27, -.075).box(strap, .262, -.13, .13, -.17, -.13).box(plate, .272, -.14, .165, -.366, -.285).box(edge, .28, .1, .175, -.366, -.325));
  const G = { U: part((b) => { chest(b); helmet(b); }), aR: arm(1), aL: arm(-1), tR: thigh(1), tL: thigh(-1), sR: shin(), sL: shin() };
  const M = [0xa86a3a, 0xf4f6f8, 0x6fc9e6].map((color) => { const m = gunNoise.clone(); m.color = new cA(color); return m; });
  return Cac = { G, M, pv: G.U };
}

/* ---------- own map "Frozen Peaks": a field of blocks, the same from both sides ----------
 * Steep spikes are cover, the two terraced hills can be climbed one block at a time.
 */
function iceMap() {
  const nx = 73, ny = 74, n = nx * ny, h = new Uint8Array(n), top = new Uint8Array(n), runs = [];
  const rnd = (x, y) => { let v = Math.imul(x * 374761393 + y * 668265263 ^ 0x5bd1e995, 1274126177); v ^= v >>> 15; return (Math.imul(v, 2246822519) >>> 0) / 2 ** 32; };
  const wave = (x, y, s) => { const a = Math.floor(x / s), b = Math.floor(y / s), u = x / s - a, v = y / s - b, k = u * u * (3 - 2 * u), l = v * v * (3 - 2 * v); return (rnd(a, b) * (1 - k) + rnd(a + 1, b) * k) * (1 - l) + (rnd(a, b + 1) * (1 - k) + rnd(a + 1, b + 1) * k) * l; };
  // [column, row, radius, height]; the other half of the map is a mirror image
  const spikes = [[20, 10, 4.2, 17], [29, 5, 3.2, 11], [31, 17, 4.6, 22], [8, 21, 4, 15], [17, 25, 3, 12], [6, 33, 3.4, 13], [27, 29, 2.6, 10], [42, 9, 4.4, 19], [52, 5, 3.4, 12], [49, 17, 3, 11], [61, 10, 4.6, 21], [67, 20, 3.4, 14], [58, 27, 3, 12], [38, 24, 2.4, 9], [14, 35, 2.2, 8]];
  const hills = [[50, 28, 9], [18, 17, 0]];
  const height = (x, y) => {
    let v = 2 + Math.round(wave(x, y, 9) * 1.6);
    if (Math.hypot(x - 36, (y - 36.5) * 1.3) < 8) v = 1; // frozen lake
    for (const [X, Y, R] of hills) R && (v = Math.max(v, 2 + Math.min(5, Math.floor((R - Math.max(Math.abs(x - X), Math.abs(y - Y))) / 1.5))));
    let ice = 0;
    for (const [X, Y, R, H] of spikes) { const d = Math.hypot(x - X, y - Y) + (rnd(x, y) - .5) * .9; if (d < R) { const t = 2 + Math.round(H * (1 - d / R) ** 1.35) + 2; t > v && (v = t, ice = 1); } }
    if (x < 13 && y < 12) v = 2, ice = 0; // start area
    if (x < 1 || y < 1 || x > nx - 2 || y > ny - 2) v = 7 + Math.round(rnd(x, y) * 4), ice = 1;
    return [v, ice];
  };
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) {
    const far = y >= ny / 2, [v, ice] = far ? height(nx - 1 - x, ny - 1 - y) : height(x, y), i = x * ny + y, lake = v == 1;
    h[i] = v; top[i] = lake ? 2 : ice ? (rnd(x, y) < .25 ? 0 : 1) : 0;
    runs[i] = ice ? [top[i], 1, 1, 3 + (rnd(y, x) * 5 | 0), 2, 60] : lake ? [2, 9] : [0, 1, 3, 60];
  }
  return { nx, ny, h, top, runs, ice: 1 };
}
/** Materials [top, side] and the pictures of the blocks: snow, snow edge, light ice, deep ice, frozen rock */
const Te = {
  mats: [[0, 1], [2, 2], [3, 3], [4, 4]],
  atlas: (() => {
    const w = 128, h = 32, px = new Uint8Array(w * h * 4).fill(255);
    let r = 11; const next = () => (r = r * 48271 % 2147483647) / 2147483647;
    const snow = [222, 232, 244], ice = [150, 200, 240], deep = [96, 158, 222], rock = [112, 124, 142];
    [snow, snow, ice, deep, rock].forEach((c, tile) => {
      const crack = [next() * 16 | 0, next() * 16 | 0];
      for (let y = 0; y < 16; y++) {
        crack[0] += (next() * 3 | 0) - 1; crack[1] += (next() * 3 | 0) - 1;
        for (let x = 0; x < 16; x++) {
          let base = tile == 1 && y > 3 + (x * 7 % 5 > 2 ? 1 : 0) ? rock : c, k = 1 - next() * (tile < 2 ? .06 : .1);
          if ((tile == 2 || tile == 3) && crack.includes(x)) k *= 1.16;
          if (tile == 4 && next() < .12) base = snow;
          base.forEach((v, j) => { px[(y * w + tile * 16 + x) * 4 + j] = Math.min(255, v * k); });
        }
      }
    });
    return { w, h, n: 8, px };
  })(),
};
var Vi={},lA=t=>document.getElementById(t),q=Math.random,PA=Math.hypot,LA={name:mixT("You"),vol:80,sens:100,aa:!1,ff:!1,nt:4,ns:4,bt:4,bs:4,ba:3,side:0,diff:1,bw:[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0,!0,!0]};function Tl(t){let B=H.bw||LA.bw;return B[t]?t:[0,1,8,9,5,7,4,6,3,10,11,2].find(A=>B[A])}var KA=new w0;KA.background=new cA(10406118);KA.fog=new at(13482383,40,115);var GA=new Q1(75,innerWidth/innerHeight,.05,200);GA.rotation.order="YXZ";KA.add(GA);var R2=new JA({antialias:!window.mixTouch,powerPreference:"high-performance"});window.mixTouch&&R2.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),R2.setSize(innerWidth,innerHeight);document.body.appendChild(R2.domElement);KA.add(new ve(16773846,9074256,.95));var Oi=new ye(16777215,.55);Oi.position.set(30,50,20);KA.add(Oi);addEventListener("resize",()=>{GA.aspect=innerWidth/innerHeight,GA.updateProjectionMatrix(),R2.setSize(innerWidth,innerHeight)});var a0=[],B2,dA,Pl=14071934,yi=11043658,R5=9067051,G5=4157096;function Pe(t){let A=document.createElement("canvas");A.width=A.height=128;let e=A.getContext("2d");t(e);let n=new y0(A);return n.wrapS=n.wrapT=se,n.anisotropy=4,n}function C0(t,A,e,n,i=4){for(let r=0;r<e;r++)t.fillStyle=`rgba(${A},${q()*n})`,t.fillRect(q()*128,q()*128,1+q()*i,1+q()*i)}var _l={sand:Pe(t=>{t.fillStyle="#d3b57e",t.fillRect(0,0,128,128),C0(t,"110,80,40",300,.3),t.strokeStyle="#9a7a46",t.lineWidth=2;for(let A=0;A<128;A+=32){t.beginPath(),t.moveTo(0,A),t.lineTo(128,A),t.stroke();for(let e=A/32%2*32;e<128;e+=64)t.beginPath(),t.moveTo(e,A),t.lineTo(e,A+32),t.stroke()}}),crate:Pe(t=>{t.fillStyle="#9a6a35",t.fillRect(0,0,128,128),C0(t,"60,35,10",200,.35),t.strokeStyle="#5a3a18",t.lineWidth=3;for(let A=0;A<128;A+=32)t.beginPath(),t.moveTo(0,A),t.lineTo(128,A),t.stroke();t.lineWidth=8,t.strokeRect(4,4,120,120),t.lineWidth=5,t.beginPath(),t.moveTo(8,8),t.lineTo(120,120),t.moveTo(120,8),t.lineTo(8,120),t.stroke()}),house:Pe(t=>{t.fillStyle="#e8d6ab",t.fillRect(0,0,128,128),C0(t,"120,90,50",160,.15),t.fillStyle="#7a5a3a",t.fillRect(0,112,128,16),[[18,34],[84,34]].forEach(([A,e])=>{t.fillStyle="#6a4a2a",t.fillRect(A-4,e-4,36,46),t.fillStyle="#4a7ea8",t.fillRect(A,e,28,38),t.fillStyle="#6a4a2a",t.fillRect(A+12,e,4,38),t.fillRect(A,e+17,28,4)})}),door:Pe(t=>{t.fillStyle="#3f6ea8",t.fillRect(0,0,128,128),C0(t,"20,30,60",120,.3),t.strokeStyle="#26466e",t.lineWidth=4,t.strokeRect(6,6,116,116),t.strokeRect(20,20,88,88)}),roof:Pe(t=>{t.fillStyle="#a5482f",t.fillRect(0,0,128,128),C0(t,"60,20,10",200,.3),t.strokeStyle="#6a2a18",t.lineWidth=3;for(let A=0;A<128;A+=16)t.beginPath(),t.moveTo(0,A),t.lineTo(128,A),t.stroke()}),grass:Pe(t=>{t.fillStyle="#5a9440",t.fillRect(0,0,128,128),C0(t,"30,80,20",400,.5,3),C0(t,"120,170,70",300,.4,2),t.strokeStyle="#3f7a2c";for(let A=0;A<120;A++){let e=q()*128,n=q()*128;t.beginPath(),t.moveTo(e,n),t.lineTo(e+q()*4-2,n-4-q()*4),t.stroke()}})},Qi={},s8=0;function Wi(t,A,e){let n=_l[t].clone();return n.needsUpdate=!0,n.repeat.set(A,e),n}function T0(t,A,e,n){let i=t=="crate"?1:A/n,r=t=="crate"?1:e/n,s=t+i.toFixed(2)+r.toFixed(2);return Qi[s]||(Qi[s]=new L1({map:Wi(t,i,r),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}))}function q3(t,A,e,n,i,r){let s=r!=R5&&r!=G5&&e>=8&&n>=8&&e<=24&&n<=24&&i>=3&&i<=5,o=r==R5?"crate":r==G5?"door":s?"house":"sand",a=o=="house"?6:4,c=e-.03,l=n-.03,h=i-.01-s8++%7*.004,f=new OA(new Y1(c,h,l),[T0(o,l,h,a),T0(o,l,h,a),T0(o,c,l,a),T0(o,c,l,a),T0(o,c,h,a),T0(o,c,h,a)]);if(f.position.set(t,h/2+.005,A),B2.add(f),s){let u=new OA(new U3(.5,1,4).rotateY(Math.PI/4),T0("roof",6,6,6));u.scale.set((e+1)/.707,2.2,(n+1)/.707),u.material=u.material.clone(),u.material.color.setHex([16777215,13162728,15255704,12114104][s8%4]),u.position.set(t,i+1.1,A),B2.add(u)}Ul(t,A,e,n,i,o,s),a0.push({x0:t-e/2,x1:t+e/2,z0:A-n/2,z1:A+n/2,top:i})}var Z5=[],X5=[],bl=[[15126428,9071164,12096858],[14271136,8018490,11044186],[15718824,10123850,12622432]];function o1(t,A,e,n,i,r,s){Z5.push([t,A,e,n,i,r,s])}function E2(t,A,e,n,i){X5.push([t,A,e,n,i])}function Sl(){let t=new E1,A=new uA,e=new cA,n=(i,r,s,o)=>{if(!s.length)return;let a=new ue(i,r,s.length);s.forEach((c,l)=>{A.compose(new x(c[0],c[1],c[2]),t,o(c)),a.setMatrixAt(l,A),a.setColorAt(l,e.setHex(c[c.length-1]))}),a.frustumCulled=!1,B2.add(a)};n(new Y1(1,1,1),new L1,Z5,i=>new x(i[3],i[4],i[5])),n(new S2(1,8,6),new L1({flatShading:!0}),X5,i=>new x(i[3],i[3],i[3]))}function Il(t,A){let e=[4160050,5016634,3500843,5937728];for(let n=0;n<4;n++){let i=.45+q()*.4;E2(t+(q()-.5)*1.1,i*.8,A+(q()-.5)*1.1,i,e[n])}if(q()<.5)for(let n=0;n<3;n++)E2(t+(q()-.5)*1.2,.5+q()*.5,A+(q()-.5)*1.2,.07,13646394)}function Fl(t,A){o1(t,.1,A,1.2,.2,1.2,5913116),o1(t,.7,A,.8,1.4,.8,6965802),o1(t,2.1,A,.65,1.4,.65,8018486),o1(t,3.4,A,.5,1.3,.5,6965802),[[0,4.6,0,1.2],[1,4.2,.4,.85],[-.9,4.3,-.3,.85],[.3,4.4,-1,.8],[-.4,4.1,.9,.8]].forEach(([n,i,r,s],o)=>E2(t+n,i,A+r,s,[3836474,4890692,3111476][o%3])),a0.push({x0:t-.45,x1:t+.45,z0:A-.45,z1:A+.45,top:5.5})}function Ul(t,A,e,n,i,r,s){let o=[-1,1],[a,c,l]=bl[s8%3];if(r=="crate"){for(let f of o)for(let u of o)o1(t+f*e/2,.14,A+u*n/2,.28,.28,.28,4861716),o1(t+f*e/2,i-.14,A+u*n/2,.28,.28,.28,4861716),E2(t+f*(e/2-.1),i+.04,A+u*(n/2-.1),.1,14200896);o1(t,i+.03,A,e*.7,.06,n*.7,11039802),o1(t,i*.5,A,e+.05,.12,n+.05,5913112);return}if(r=="door"){o1(t,i/2,A,e+.25,i+.25,n+.25,2377326),E2(t+e/2+.2,i*.4,A,.12,14725184);return}let h=Math.max(e,n);o1(t,.17,A,e+.3,.34,n+.3,c);for(let f of o)for(let u of o)o1(t+f*e/2,(i+.2)/2,A+u*n/2,.7,i+.2,.7,a),E2(t+f*e/2,i+.22,A+u*n/2,.38,l);if(!s&&i>=4&&o1(t,i+.12,A,e+.3,.24,n+.3,l),h>10)for(let f=-h/2+6;f<h/2-2;f+=6)e>=n?(o1(t+f,i/2,A+n/2,.7,i,.5,a),o1(t+f,i/2,A-n/2,.7,i,.5,a)):(o1(t+e/2,i/2,A+f,.5,i,.7,a),o1(t-e/2,i/2,A+f,.5,i,.7,a));if(s){let f=[5913116,3824250,8010298,3828298][s8%4];o1(t,1.2,A+n/2+.05,1.5,2.4,.14,f),o1(t,1.3,A+n/2+.03,1.9,2.6,.1,a),o1(t,.1,A+n/2+.4,2.4,.2,.7,10132122),E2(t+.5,1.2,A+n/2+.17,.09,14725184),o1(t,i+.1,A,e+1.1,.2,n+1.1,8010274),o1(t+e*.25,i+1.6,A-n*.2,.9,1.8,.9,10115642),o1(t+e*.25,i+2.55,A-n*.2,1.15,.15,1.15,6974058),E2(t,i+2.3,A,.28,14725184)}}function Dl(t){let A=(e,n,i)=>{for(let r=0;r<e;r++)for(let s=0;s<20;s++){let o=(q()*2-1)*(t-2),a=(q()*2-1)*(t-2);if(h0(o,a,n)){i(o,a);break}}};A(Math.round(t*.9),2,Il),A(Math.round(t*.14),3.5,Fl),A(Math.round(t*.5),1.2,(e,n)=>{let i=.25+q()*.4;E2(e,i*.5,n,i,[9077880,7827551,10525320][q()*3|0])}),A(t*3,.8,(e,n)=>{for(let i=0;i<3;i++){let r=.25+q()*.25;o1(e+(q()-.5)*.4,r/2,n+(q()-.5)*.4,.07,r,.07,[4160044,5808186,3107364][i])}}),A(Math.round(t*.7),.8,(e,n)=>{o1(e,.15,n,.04,.3,.04,3107364),E2(e,.34,n,.09,[15913530,16777215,14700666,11563232][q()*4|0])})}function Rl(t,A,e){let n=document.createElement("canvas");n.width=n.height=64;let i=n.getContext("2d");i.fillStyle="#b5894a",i.fillRect(0,0,64,64),i.fillStyle="#e8d29a",i.font="bold 52px Verdana",i.textAlign="center",i.fillText(mixT("AB")["AB".indexOf(t)],32,52);let r=new OA(new he(9,9),new L1({map:new y0(n)}));r.rotation.x=-Math.PI/2,r.position.set(A,.02,e),B2.add(r)}var w1=null;function Gl(t,A,e){let n=2*e/A,i=Array.from({length:n},()=>Array(n).fill(1)),r=[];t.forEach(([o,a,c,l,h])=>{for(let f=a;f<=l;f++)for(let u=o;u<=c;u++)i[f][u]=h?1:0});let s={};for(let o=0;o<=n;o++){let a={};if(o<n)for(let c=0;c<n;)if(i[o][c]){let l=c;for(;c<n&&i[o][c];)c++;let h=l+"-"+(c-1);a[h]=s[h]||{a:l,b:c-1,r0:o}}else c++;for(let c in s)if(!a[c]){let l=s[c],h=(l.b-l.a+1)*A,f=(o-l.r0)*A;r.push([(l.a+l.b+1)/2*A-e,(l.r0+o)/2*A-e,h,f,h*f<=500?4.5:6])}s=a}return r}function m8(t){let A=dA.sp&&dA.sp[t],e=dA.S;return A||(t?[-(e-5),e-5,-e*.9,-e*.5]:[-(e-5),e-5,e*.5,e*.9])}function Ji(t){if(dA.vx)return Cxd(dA.vx.sp[t]);let A,e=m8(t);for(let n=0;n<20;n++)if(A={x:e[0]+q()*(e[1]-e[0]),z:e[2]+q()*(e[3]-e[2])},h0(A.x,A.z,1))return A;return A}var Zi=(t,A,y)=>{if(dA.vx)return Cxz(t,A,y);let{S:e,cs:n,n:i}=w1,r=s=>Math.max(0,Math.min(i-1,Math.floor((s+e)/n)));return r(A)*i+r(t)},e8=[[1,0],[-1,0],[0,1],[0,-1]];function Mi(){let t=dA.S,A=dA.hf?1.8:dA.sk?1:dA.rc?.5:2.5,e=Math.round(2*t/A),n=new Uint8Array(e*e),i=l=>l*A-t+A/2;w1=null;for(let l=0;l<e;l++)for(let h=0;h<e;h++)n[l*e+h]=(dA.hf?Xi(i(h),i(l),.5):h0(i(h),i(l),dA.sk||dA.rc?.45:.6))?0:1;if(w1={S:t,cs:A,n:e,g:n},!dA.hf){if(dA.rc){let s;do s=Ji(0);while(n[Zi(s.x,s.z)]);let k=Zi(s.x,s.z),Q=[k],v=new Uint8Array(e*e);v[k]=1;for(let c of Q)for(let d of[1,-1,e,-e])!n[c+d]&&!v[c+d]&&(v[c+d]=1,Q.push(c+d));for(let c=0;c<e*e;c++)v[c]||(n[c]=1)}return}let r=new Uint8Array(e*e);for(let l=0;l<e;l++)for(let h=0;h<e;h++)e8.forEach(([f,u],p)=>{let m=h+f,B=l+u;m>=0&&B>=0&&m<e&&B<e&&!n[B*e+m]&&$5(i(h),i(l),i(m),i(B))&&(r[l*e+h]|=1<<p)});let s=new Uint8Array(e*e),o=[];[0,1].forEach(l=>{let h=m8(l);for(let f=0;f<e;f++)for(let u=0;u<e;u++)!n[f*e+u]&&i(u)>=h[0]&&i(u)<=h[1]&&i(f)>=h[2]&&i(f)<=h[3]&&!s[f*e+u]&&(s[f*e+u]=1,o.push(f*e+u))});let a=Uint8Array.from(s),c=o.slice();for(let l=0;l<o.length;l++){let h=o[l];e8.forEach(([f,u],p)=>{if(!(r[h]&1<<p))return;let m=h+u*e+f;s[m]||(s[m]=1,o.push(m))})}for(let l=0;l<c.length;l++){let h=c[l],f=h%e,u=h/e|0;e8.forEach(([p,m],B)=>{let g=f-p,d=u-m;if(g<0||d<0||g>=e||d>=e)return;let w=d*e+g;!a[w]&&r[w]&1<<B&&(a[w]=1,c.push(w))})}for(let l=0;l<e*e;l++)(!s[l]||!a[l])&&(n[l]=1);Object.assign(w1,{e:r,hf:dA.hf})}function o8(t,A){if(dA.vx)return Cxl(t,A.x,A.z,A.y);if(dA.hf)return $5(t.x,t.z,A.x,A.z);let e=PA(A.x-t.x,A.z-t.z),n=Math.ceil(e/.3);for(let i=1;i<=n;i++)if(Ft(t.x+(A.x-t.x)*i/n,t.z+(A.z-t.z)*i/n,0,.5))return!1;return!0}function It(t,A,e,n,Q,y0,y1){if(dA.vx)return Cxi(t,A,e,n,Q,y0,y1);let{S:i,cs:r,n:s,g:o}=w1,a=d=>Math.max(0,Math.min(s-1,Math.floor((d+i)/r))),c=a(n)*s+a(e),l=a(A)*s+a(t),h=!1;if(o[c])return null;if(o[l]||w1.e&&!w1.e[l]){let d=-1,w=1e9;for(let y=-2;y<=2;y++)for(let M=-2;M<=2;M++){let E=a(t)+M,_=a(A)+y;if(E<0||_<0||E>=s||_>=s||o[_*s+E])continue;let F=E*r-i+r/2,U=_*r-i+r/2,L=PA(F-t,U-A);L<w&&o8({x:t,z:A},{x:F,z:U})&&(w=L,d=_*s+E)}d>=0&&(l=d,h=!0)}let f=new Int32Array(s*s).fill(-2),D=new Int32Array(s*s).fill(1e9),K=[[l]],N=Cnb(),T=Q&&Cht()[Q.team],sd=q()*1e6|0;f[l]=-1,D[l]=0;for(let d=0;d<K.length&&d<D[c];d++)for(let w of K[d]||[]){if(D[w]<d)continue;let y=w%s,M=w/s|0;for(let[E,[_,F]]of e8.entries()){if(w1.e&&!(w1.e[w]&1<<E))continue;let U=y+_,L=M+F;if(U<0||L<0||U>=s||L>=s)continue;let k=L*s+U;if(o[k])continue;let v=d+2+N[k]+(T&&T.w[k]!=Q.id&&F1-T.t[k]<40?12:0)+(Q?Math.imul((U>>2)+(L>>2)*64+sd,2654435761)>>>29:0);v<D[k]&&(D[k]=v,f[k]=w,(K[v]||(K[v]=[])).push(k))}}if(f[c]==-2)return null;let p=[];for(let d=c;d!=-1;d=f[d])p.push({x:d%s*r-i+r/2,z:(d/s|0)*r-i+r/2});p.reverse(),!h&&p.length>1&&p.shift();let m=[],B={x:t,z:A},g=0;for(;g<p.length;){let d=Math.min(p.length-1,g+Math.round(12/r));for(;d>g&&!o8(B,p[d]);)d--;m.push(p[d]),B=p[d],g=d+1}return m}var r1=(t,A,e,n,i)=>[t*4-80,A*4-80,e,n,i],t1=.9;var B8=[{S:40,sky:10406118,fog:13482383,floor:13216364,walls:[[-34,0,12,2,5],[-14,0,20,2,5],[16,0,24,2,5],[36,0,8,2,5],[-14,20,8,10,4],[14,20,8,10,4],[-30,18,6,6,3.5],[30,16,6,10,3.5],[-20,10,2,8,3.5],[-26,-18,12,8,4.5],[26,-20,10,10,4.5],[0,-22,10,3,3],[-8,8,2,6,3],[8,-8,2,6,3]],crates:[[34,-8,3,3,1.2],[34,-11,3,3,2.4],[30,-12,2,2,1.2],[-34,-8,3,3,2.4],[-31,-6,2,2,1.2],[-36,-12,3,3,1.2],[0,-4,3,1,1.2],[-4,24,3,3,1.2],[5,28,2,2,1.2]],doors:[[-2,0,1,2.4,6],[2,0,1,2.4,6]],labels:[["A",33,-9],["B",-33,-9]]},{S:55,sky:11129070,fog:14205070,floor:13809540,walls:[[-47.5,36,15,3,6],[-20,36,28,3,6],[19,36,30,3,6],[48.5,36,13,3,6],[-50.5,-38,9,3,6],[-20,-38,32,3,6],[20,-38,28,3,6],[49.5,-38,11,3,6],[-41,22,2,24,5],[-33,24,2,20,5],[-7,12,2,40,5],[5,20,2,24,5],[5,-4,2,8,5],[-24,10,20,14,4.5],[-48,4,14,2,5],[-22,-8,10,10,4],[-20,-20,12,2,4],[20,22,24,22,4.5],[20,-4,20,8,4.5],[33,24,2,20,5],[47,20,2,24,5],[-25,-48,10,6,3],[25,-48,10,6,3]],crates:[[-44,-24,4,4,2.4],[-38,-20,3,3,1.2],[-46,-30,3,3,1.2],[-34,-28,4,4,2.4],[-40,-30,2,2,1.2],[42,-24,4,4,2.4],[36,-18,3,3,1.2],[47,-30,3,3,1.2],[38,-30,4,4,2.4],[50,-16,3,3,1.2],[-14,-24,3,3,1.2],[14,-20,3,3,1.2],[0,-28,6,2,2.4],[-20,46,3,3,1.2],[20,46,3,3,1.2],[12,43,2,2,1.2],[-2,-2,3,3,1.2]],doors:[[-4,-14,1.5,7,6],[6,-14,1.5,7,6]],labels:[["A",42,-22],["B",-40,-22]]},{S:80,sky:11129070,fog:14205070,floor:13809540,sp:{0:[-20,24,58,74],1:[-8,12,-66,-46]},walls:Gl([[14,34,26,38],[16,30,24,33],[19,16,21,33],[14,14,25,17],[19,10,21,13],[17,3,23,9],[24,5,26,6],[16,5,16,6],[27,3,38,13],[4,3,15,13],[10,14,13,18],[11,18,13,25],[6,25,12,27],[6,27,8,36],[8,35,13,37],[11,28,11,34],[2,17,8,22],[9,17,9,18],[14,20,17,23],[18,21,18,22],[22,19,26,20],[25,12,26,20],[23,24,28,28],[22,26,22,27],[29,26,32,27],[33,26,36,36],[31,14,34,26],[27,35,32,37],[30,27,30,34],[37,28,39,29],[17,15,17,16,1],[22,15,22,16,1],[31,8,32,9,1],[35,10,36,11,1],[7,6,8,7,1],[11,10,12,10,1],[19,36,21,36,1]],4,80),crates:[r1(29,6,4,4,2.4),r1(33,8,3,3,1.2),r1(36,5,3,3,1.2),r1(30,11,3,3,1.2),r1(34,12,2,2,1.2),r1(6,5,4,4,2.4),r1(9,8,3,3,1.2),r1(12,5,3,3,1.2),r1(5,11,3,3,1.2),r1(20,15.5,3,3,1.2),r1(20,24,3,3,1.2),r1(20,29,3,3,1.2),r1(17,36,3,3,1.2),r1(23,35.5,3,3,1.2),r1(18,6,3,3,1.2),r1(22,7,2,2,1.2),r1(15.5,21.5,2,2,1.2),r1(26,26,3,3,1.2),r1(4,19.5,3,3,1.2),r1(34,30,3,3,1.2),r1(32.5,20,3,3,2.4),r1(38,28.5,2,2,1.2),r1(7,31,2,2,1.2),r1(12,21,2,2,1.2)],doors:[r1(19.3,16.5,1.5,6,6),r1(20.7,16.5,1.5,6,6)],labels:[["A",48,-48],["B",-44,-48]]},{S:33,sky:11916266,fog:14412018,floor:15397623,sp:{0:[-31,-22,-32,-23],1:[22,31,23,32]},walls:[],crates:[],doors:[],labels:[],hf:iceMap()},{S:70,sky:0x03050b,fog:0x0b1120,floor:0xb4bcc6,sp:{"0":[-59,-52,-7,7],"1":[52,59,-6,6]},walls:[],crates:[],doors:[],labels:[],bin:"maps/station.bin",cl:3.4,sk:{"o":[-68,-42],"bx":[0,0,272,5,10,0,5,117,4,10,117,5,38,1,9,155,5,117,4,10,117,6,1,16,9,154,6,1,16,9,0,9,59,12,10,59,9,46,1,9,105,9,12,12,10,155,9,12,12,10,167,9,46,1,9,213,9,59,12,10,59,10,1,12,9,104,10,1,12,9,167,10,1,12,9,212,10,1,12,9,144,12,6,2,2,134,14,4,4,3,174,14,8,3,2,198,14,8,3,2,66,16,6,5,1,81,16,2,2,9,94,16,6,5,1,0,21,31,34,10,31,21,28,1,9,105,21,12,1,9,122,21,6,3,2,155,21,12,1,9,213,21,28,1,9,241,21,31,38,10,31,22,1,34,9,240,22,1,38,9,207,24,3,3,9,148,30,3,3,2,42,32,18,1,9,104,32,14,1,9,154,32,14,1,9,212,32,18,1,9,42,33,1,23,9,43,33,16,22,10,59,33,1,12,9,104,33,1,12,9,105,33,12,28,10,117,33,1,4,9,154,33,1,4,9,155,33,12,28,10,167,33,1,12,9,212,33,1,12,9,213,33,16,26,10,229,33,1,27,9,66,34,6,5,1,81,34,2,2,9,94,34,6,5,1,32,36,3,3,2,118,36,13,1,9,141,36,13,1,9,175,36,3,3,9,198,36,8,3,2,117,37,13,24,10,130,37,1,25,9,141,37,1,25,9,142,37,13,24,10,237,40,3,3,2,60,44,18,1,9,88,44,16,1,9,168,44,16,1,9,194,44,18,1,9,59,45,18,33,10,77,45,1,34,9,88,45,1,34,9,89,45,16,33,10,167,45,16,33,10,183,45,1,34,9,194,45,1,34,9,195,45,18,33,10,0,55,11,113,10,11,55,20,1,9,43,55,10,1,9,53,55,6,23,10,11,56,1,57,9,52,56,1,23,9,14,58,4,4,2,213,59,6,19,10,219,59,10,1,9,241,59,20,1,9,261,59,11,109,10,219,60,1,19,9,260,60,1,49,9,105,61,8,17,10,113,61,17,1,9,142,61,17,1,9,159,61,8,17,10,34,62,10,12,4,113,62,1,17,9,158,62,1,17,9,226,62,3,3,2,248,63,4,4,2,120,68,6,2,2,146,68,6,2,2,230,68,2,8,2,53,78,24,1,9,89,78,24,1,9,159,78,24,1,9,195,78,24,1,9,202,79,3,3,2,118,80,2,2,2,132,80,8,8,9,234,80,2,8,2,66,86,3,3,2,152,86,2,2,2,52,89,26,1,9,88,89,26,1,9,158,89,26,1,9,194,89,26,1,9,52,90,1,23,9,53,90,24,33,10,77,90,1,34,9,88,90,1,34,9,89,90,24,33,10,113,90,1,17,9,158,90,1,17,9,159,90,24,33,10,183,90,1,34,9,194,90,1,34,9,195,90,24,33,10,219,90,1,19,9,230,92,2,8,2,36,94,4,4,4,40,94,3,3,2,120,98,6,2,2,146,98,6,2,2,42,102,4,4,2,226,103,3,3,2,14,104,4,4,4,18,106,3,3,2,114,106,17,1,9,141,106,17,1,9,113,107,17,20,10,130,107,1,21,9,141,107,1,21,9,142,107,17,20,10,220,108,10,1,9,240,108,20,1,9,219,109,10,28,10,229,109,1,29,9,240,109,1,40,9,241,109,20,59,10,12,112,20,1,9,42,112,10,1,9,11,113,20,55,10,31,113,1,36,9,42,113,1,25,9,43,113,10,24,10,53,123,6,14,10,59,123,18,1,9,89,123,20,1,9,109,123,4,14,10,159,123,4,14,10,163,123,20,1,9,195,123,18,1,9,213,123,6,14,10,32,124,3,3,2,59,124,1,14,9,108,124,1,14,9,163,124,1,14,9,212,124,1,14,9,170,126,7,3,1,200,126,7,3,1,113,127,6,10,10,119,127,11,1,9,142,127,11,1,9,153,127,6,10,10,119,128,1,10,9,152,128,1,10,9,237,128,3,3,2,66,130,4,4,4,70,130,4,4,2,96,130,8,4,4,120,130,3,3,4,209,132,3,4,4,124,134,8,3,2,140,134,8,3,2,43,137,16,1,9,109,137,10,1,9,153,137,10,1,9,213,137,16,1,9,32,148,28,1,9,108,148,12,1,9,152,148,12,1,9,212,148,28,1,9,31,149,28,19,10,59,149,1,12,9,108,149,1,12,9,109,149,10,19,10,119,149,1,10,9,152,149,1,10,9,153,149,10,19,10,163,149,1,10,9,212,149,1,10,9,213,149,28,19,10,76,150,4,4,4,80,150,4,4,2,124,150,8,3,2,209,150,3,4,4,100,151,4,4,4,170,151,7,3,1,200,151,7,3,1,66,152,4,4,4,96,152,4,4,2,142,155,8,3,2,120,158,32,1,9,164,158,48,1,9,119,159,34,9,10,163,159,50,9,10,60,160,48,1,9,59,161,50,7,10,-20,-72,312,72,10,-20,168,312,72,10,-20,0,20,168,10,272,0,20,168,10]}},{S:52,sky:0x9ec8e6,fog:0xd6e6f2,floor:0x8a8f96,sp:{"0":[-16.2,14.4,31.95,44.550000000000004],"1":[-7.2,7.2,-38.25,-35.550000000000004]},walls:[],crates:[],doors:[],labels:[],bin:"maps/taiwan.bin",hf:{nx:52,ny:113,h:Float32Array.from([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,2.9375,2.9375,2.9375,2.9375,2.9375,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,9,10.5,11,11,7,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,12.5,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,3.1875,3,2.9375,3,4,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,11,11.5,11.5,7,12.5,14,14,14,14,14,14,14,14,14,14,12.5,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,2.9375,3,5,3,4,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,9.5,11,9.5,6,6,6,10.5,11,11.5,11.5,11.5,12.5,8,8,8,8,8,8,8,8,8,8,12.5,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,4,3,2.9375,3,3.1875,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,11,14,11,6,6,6,10.5,11,11.5,11.5,7,12.5,8,8,8,8,8,8,8,8,8,8,12.5,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,2.9375,2.9375,2.9375,2.9375,2.9375,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,17,16.5,17,18,19,20,22,20,19,18,17,16.5,17,8,6,6,6,6,6,6,6,9.5,11,9.5,6,6,6,9,10.5,11,11,7,12.5,11,8,8,8,8,8,8,8,8,11,12.5,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.875,2.875,2.875,2.875,2.875,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,7,8,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,8,8,8,8,8,8,8,8,8,8,8,8,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,7,15,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,8,8,8,8,8,8,8,8,8,8,8,8,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,8,8,8,8,8,8,8,8,8,8,7,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4,4,4,4,4,4,4,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,5,4.5,4.5,7.5,8,8.5,8,7.5,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,7.5,8,4,8,7.5,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,7,15,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,7,3.375,4,4,7.5,8,4,8,7.5,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,7,8,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,7.5,8,4,8,7.5,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,6,15,15.5,16,17,18,19,14,19,18,17,16,15.5,15,8,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,7.5,8,4,8,7.5,3,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,1,0,0,6,6,6,6,6,6,18,17.5,18,19,20,21,22,24,22,21,20,19,18,17.5,18,8.5,6,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,7.5,8,8.5,8,7.5,4,3,3,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2.8125,2,0,0,6,6,6,6,6,6,16,16.5,10,7,7,7,8,8,8,8,19,7,7,7,7,6.5,6,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,4,4,5,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,3,3,3,3,3,0,0,6,6,6,6,6,6,16,16.5,10,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,6,6,6,6,19.5,9.5,6,6,6,6,6,6,6,6,6,6,3.375,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,4,4,4,4,0,0,6,6,6,6,6,6,16,16.5,17,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,6,6,6,6,6,6,16,16.5,10,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5.5,5.5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,6,6,6,6,6,6,16,16.5,10,7,7,7,7,7,7,7,19,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,5.5,5.5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,6,6,6,6,6,6,16,20.0625,10,10,7,7,7,7,7,7,21,7,7,20.0625,7,6.5,6,6,6,6,6,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,6,6,6,6,6,6,6,6,22.5,6,6,6,6,6,6,6,6,6,6,6,6,5.5,5.5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,6,6,6,6,6,6,16,17,10,10,7,9,9,7,7,7,20,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7.5625,6,6,6,3.375,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,0,0,6,6,6,6,6,6,16,17,10,10,7,9,9,7,7,7,20,9.5,7,7,7,6.5,6,6,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7.0625,6,6,6,3.375,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,0,0,6,6,6,6,6,6,16,17,18,10,7,9,9,7.5625,7,7,7,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,8,6,6,6,3.375,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,0,0,6,6,6,6,6,6,16,17,18,10,7,9.0625,9,7,7,7,7,7,7,7,8,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,17,18,10,7,9,9,7.5625,7,7,7,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,17,10,10,7,9,9,7,7,7,20,9.5,7,7,7,6.5,6,6,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,10.1875,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,17,10,10,7,9,9,7,7,7,20,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,20.0625,10,10,7,7,7,7,7,7,21,7,7,20.0625,7,6.5,6,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,6,6,6,6,22.5,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,16.5,10,7,7,7,7,7,7,7,19,7,7,7,7,6.5,6,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,16.5,10,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,4.5,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,16.5,17,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,4.5,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,16.5,10,9,7,7,7,7,7,7,7.5,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,7,7,7,6,6,6,6,6,6,6,6,6,6,6,6,6,19.5,9.5,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,16,16.5,10,7,7,7,8,8,8,8,19,7,7,7,7,6.5,6,6,6,6,6,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,7,7.0625,7,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,18,17.5,18,19,20,21,22,24,22,21,20,19,18,17.5,18,8.5,6,6,6,6,6,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,11,11,11,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6.8125,6.8125,15,15.5,16,17,18,19,14,19,18,17,16,15.5,15,8,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,8,6,6,6,6,6,6,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6.8125,6,15,7,7,7,7,7,7,7,7,7,7,7,8,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6.5625,6,6,6,6,6,7,3.375,4.5,4.5,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,12.5,13,12.5,6,15,7,7,7,7,7,7,7,7,7,7,7,15,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,7.5625,6,6,6,6,6,6,3.375,4.5,4.5,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,12.5,6,6,6,14.5,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6,3.375,4.5,4.5,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,13,6,6,6,14.5,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7.0625,7.0625,7,7,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,12.5,6,6,6,14.5,15,7,7,7,7,7,7,7,7,7,7,15.5,7,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,11,6,6,6,6,6,6,10.5625,7,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,12.5,13,12.5,6,15,7,7,7,7,7,7,7,7,7,7,7,15,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7.0625,10.5625,11,6,6,6,6,6,6,10.5625,7,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,15,7,7,7,7,7,7,7,7,7,7,7,8,6.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7.0625,10.5625,11,6,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,17,16.5,17,18,19,20,22,20,19,18,17,16.5,17,8,6,6,6,6,6,6,6,9.5,11,9.5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,10.5625,11,6,6,6,6,6,6,6,6,6,6.125,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,11,14,11,6,6,6,6,6,6,9,10.375,10.75,11,11,11,11,11,11,11,6,6,6,6,6,6,6,6,7.1875,6,7.1875,6,11,10.5625,6.5,6,6.125,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,9.5,11,9.5,6,6,6,6,6,6,9,10.625,11,11,11,11,11,11,11,11,6,6,6,6,6,10.5625,6,6,6,6,6,6,6,6,6.0625,7,6.125,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,9,10.625,11,11,11,11,11,11,11,11,6,6,6,6,6,6,11,6,6,6,6.0625,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,9,10.375,10.75,11,11,11,11,11,11,11,6,8.0625,6,8.0625,6,6,6,6,6,8,12,11.5625,11,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,13.1875,3.375,4,4,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.9375,3.875,0,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,8.0625,6,8.0625,6,6,11,7.1875,6,6,6,6,6,6,6,6,6,10.5,10,6,6,6,6,6,6,6,6,6,6.5,2.0625,4,4,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,3.875,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]),top:new Uint8Array(5876),ice:-1,cl:[3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,11316391,8289908,8289908,8289908,11316391,11316391,11316391,11316391,11316391,11316391,11316391,11316391,8289908,8289908,8289908,11316391,8289908,11316391,8289908,8289908,8289908,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,9858122,9858122,5336626,5336626,5336626,5336626,9858122,8355711,9858122,5848361,9528385,5848361,9528385,9858122,5848361,9858122,5848361,5848361,5848361,5848361,9528385,5848361,9528385,5848361,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9528385,3817544,3817544,8289908,8289908,8289908,11316391,11316391,8289908,11316391,11316391,11316391,11316391,11316391,11316391,8289908,11316391,8289908,11316391,8289908,11316391,8289908,8289908,8289908,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,3151900,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,8355711,8355711,5336626,5336626,5336626,9858122,9858122,9665351,9858122,5848361,9528385,9528385,9858122,9528385,9858122,9528385,9528385,9858122,9528385,9528385,9858122,5848361,9528385,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9528385,9528385,9528385,3817544,3817544,11316391,11316391,8289908,8289908,8289908,8289908,11316391,11316391,11316391,8289908,8289908,11316391,8289908,11316391,8289908,11316391,8289908,8289908,8289908,8289908,8289908,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5264217,5264217,5264217,5264217,15393498,15393498,15393498,15393498,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,10724259,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,2949120,5264217,8947592,7894648,8355711,9665351,5336626,2507558,5336626,9858122,9858122,9858122,5848361,9858122,9858122,9858122,9858122,9528385,5848361,9528385,5848361,9858122,9528385,5848361,11766865,8159104,9858122,8159104,11766865,9528385,5848361,5848361,9528385,5848361,5848361,9528385,9528385,9858122,3817544,3817544,8289908,11316391,8289908,8289908,11316391,11316391,11316391,11316391,8289908,8289908,8289908,8289908,8289908,8289908,11316391,8289908,8289908,8289908,8289908,8289908,8289908,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5264217,5264217,5264217,5264217,5264217,15393498,15393498,10724259,10724259,10724259,10724259,15037851,3583447,9314336,14416123,3583447,3583447,2895503,13519684,3583447,15037851,10724259,5264217,5264217,5264217,5264217,5264217,5725019,5725019,3751233,3751233,5725019,5725019,5725019,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,9858122,5848361,9665351,5336626,5336626,2507558,9858122,9858122,9858122,9528385,9528385,9858122,9858122,5848361,5848361,9528385,5848361,5848361,5848361,9528385,9858122,8159104,5725019,8159104,9858122,9858122,9858122,5848361,5848361,5848361,9858122,9528385,5848361,9528385,3817544,3817544,8289908,11316391,11316391,8289908,8289908,11316391,11316391,8289908,8289908,8289908,8289909,8289908,8289908,8289908,8289908,8289908,8289908,8289909,8289908,8289908,8289908,5264217,5264217,5264217,5264217,5264217,5264217,5725019,11361586,11361586,11361586,5264217,5725019,5725019,15393498,15393498,10724259,10724259,10724259,10724259,2462879,15037851,1411216,16053490,16383998,16351261,4552659,2462879,15451348,1411216,10724259,5264217,5264217,5264217,5264217,5264217,5725019,5725019,3751233,3751233,5725019,5725019,5725019,4868682,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,9858122,5336626,5336626,5336626,5336626,5336626,8355711,9858122,9858122,9858122,9858122,9858122,9858122,5848361,9528385,5848361,5848361,5848361,9858122,9858122,11766865,8159104,9858122,8159104,11766865,9528385,9528385,5848361,5848361,5848361,5848361,9528385,5848361,9528385,3817544,3817544,8289908,8289908,11316391,11316391,11316391,8289908,8289908,8289908,8289909,8289908,8289909,8289909,8289909,14603932,8289908,8289909,8289908,8289908,8289909,8289909,8289909,5264217,5264217,5264217,5264217,5725019,5264217,5264217,11361586,4868682,11361586,5264217,5725019,5725019,15393498,15393498,10724259,10724259,10724259,10724259,2462879,8439583,3847130,16351261,2329031,16383998,15754752,13235192,6203672,2462879,10724259,5264217,5725019,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,4868682,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,8355711,5336626,5336626,5336626,5336626,5336626,5336626,9858122,9858122,9528385,9858122,9858122,9528385,5848361,5848361,5848361,9858122,5848361,5848361,9528385,9528385,9528385,9858122,9528385,9858122,9528385,9528385,9528385,5848361,5848361,5848361,9858122,9528385,5848361,3817544,3817544,11316391,11316391,11316391,11316391,11316391,11316391,11361586,11766865,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,11766865,8569900,5725019,5264217,5264217,5264217,5264217,5264217,5264217,11361586,11361586,11361586,5725019,5725019,5264217,15393498,15393498,15393498,15393498,10724259,10724259,3422107,9314336,3422107,8439583,3422107,3422107,6203672,3422107,13519684,3422107,10724259,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,8947592,7894648,5336626,2507558,5336626,5336626,5336626,5848361,9858122,9528385,5848361,9858122,9858122,9858122,9858122,5848361,5848361,5848361,9858122,9858122,5848361,5848361,9858122,9858122,9528385,9858122,9528385,9858122,5848361,9858122,5848361,9858122,5848361,9858122,9858122,9528385,3817544,3817544,8289908,11316391,11316391,11316391,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7524570,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,3151900,5725019,5725019,5725019,5725019,10724259,5131854,10724259,5131854,10724259,10724259,10724259,10724259,5131854,10724259,5131854,10724259,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,8947592,7894648,9665351,5336626,5336626,5336626,5336626,5336626,9858122,8355711,5848361,9528385,9528385,9528385,5848361,9858122,5848361,9858122,5848361,5848361,9858122,9858122,9858122,9858122,9528385,5848361,9528385,5848361,5848361,9858122,5848361,9858122,5848361,9858122,9858122,9858122,3817544,3817544,8289908,11316391,11316391,11316391,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5725019,5264217,5264217,5725019,5725019,5725019,5725019,5725019,7894648,16181965,10724259,10724259,10724259,10724259,10724259,10724259,14474460,10724259,16181965,7894648,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,5336626,5336626,5336626,2507558,5336626,5336626,9858122,9858122,5848361,5848361,9528385,9528385,9528385,9528385,5848361,9858122,9858122,5848361,9858122,5848361,9858122,5848361,9528385,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,3817544,3817544,11316391,11316391,11316391,11316391,11316391,11316391,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7977512,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5725019,3751233,3751233,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,7894648,14331192,5131854,13235192,10724259,10724259,10724259,10724259,3847130,5131854,14331192,7894648,5264217,5725019,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,9858122,5336626,5336626,5336626,5336626,9858122,9858122,9858122,5848361,9858122,9528385,9858122,9858122,9528385,9858122,9528385,5848361,9858122,5848361,5848361,5848361,5848361,9528385,9528385,9528385,9858122,5848361,7033650,9858122,9528385,5848361,7033650,5848361,5848361,3817544,3817544,11316391,11316391,11316391,11316391,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,10047531,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5264217,5264217,5725019,3751233,3751233,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,10724259,10724259,10724259,10724259,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,7894648,7894648,7894648,11766865,11766865,11444086,11444086,11444086,8947592,8947592,5848361,9528385,9528385,9858122,9528385,9528385,9858122,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9528385,9528385,9528385,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,3817544,3817544,11316391,11316391,11316391,11316391,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5725019,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,9858122,9858122,5848361,11766865,11766865,11444086,11444086,11444086,9528385,9858122,9858122,9528385,9858122,9528385,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9528385,5848361,5848361,9858122,5848361,9528385,9528385,9858122,9528385,5848361,9858122,5848361,9528385,5848361,3817544,3817544,11316391,11316391,11316391,11316391,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5725019,5725019,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,3751233,3751233,8355711,5264217,5264217,5264217,5264217,5264217,8603961,8947592,8603961,9858122,9858122,11766865,11766865,11444086,11444086,11444086,8947592,8947592,9528385,9858122,9528385,9528385,7033650,5848361,9858122,5848361,9528385,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9528385,9858122,5848361,5848361,9858122,9858122,5848361,3817544,3817544,11316391,11316391,11316391,8289908,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,3751233,5725019,5264217,5725019,5725019,5725019,5725019,5264217,5264217,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,3751233,7894648,8144182,3751233,3751233,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,5336626,11444086,11444086,11444086,11444086,11444086,9858122,9858122,9528385,9858122,9528385,9528385,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,9528385,9528385,9858122,9858122,9528385,9528385,9858122,9858122,3817544,3817544,11316391,11316391,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,3751233,5725019,5264217,5725019,5725019,5725019,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,5725019,5725019,5725019,5725019,5725019,5725019,5725019,4868682,7894648,8144182,3751233,3751233,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,9858122,11444086,11444086,11444086,11444086,11766865,9858122,9858122,9858122,9858122,9528385,9858122,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9528385,9528385,5848361,9528385,5848361,9858122,5848361,3817544,3817544,11316391,11316391,11316391,8289908,8289908,11361586,11766865,8947592,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,8947592,11766865,6346707,5725019,5264217,5725019,5725019,5725019,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5264217,5264217,5264217,5264217,5264217,7894648,8144182,8144182,8144182,7894648,3751233,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,5336626,11444086,11444086,11444086,11444086,11444086,5848361,9858122,9858122,9858122,5848361,9858122,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,9858122,9858122,9858122,5848361,9858122,5848361,9858122,3817544,3817544,8289908,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,10047531,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5264217,5264217,5264217,5725019,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,5264217,5264217,5264217,5264217,5264217,5264217,8144182,7894648,8144182,7894648,8144182,3751233,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,9858122,5336626,5336626,2565931,5848361,5848361,9858122,5336626,9858122,9858122,9858122,9665351,9528385,9528385,9528385,9858122,9858122,9858122,9858122,9528385,9858122,9858122,9528385,9858122,9858122,9858122,9858122,2565931,9665351,9858122,9858122,9665351,9858122,3817544,3817544,8289908,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5264217,5264217,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,10263708,9858122,5336626,5336626,5336626,9858122,5336626,5848361,5848361,9858122,9858122,5336626,9858122,5336626,5848361,5336626,5848361,9858122,5336626,5336626,5336626,9858122,9858122,9858122,9858122,5336626,5336626,9858122,9858122,5336626,9858122,2565931,5336626,5131854,9858122,9858122,3817544,3817544,8289908,8289908,8289908,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7524570,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,5264217,5725019,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,9858122,9858122,9858122,5336626,5336626,5336626,9858122,9858122,9665351,5848361,5848361,5336626,5336626,5336626,9858122,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,9665351,5336626,5336626,3817544,3817544,11316391,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5264217,5264217,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5725019,5264217,5264217,5264217,5264217,5264217,7894648,8144182,8144182,8144182,7894648,5264217,5725019,5725019,5725019,5264217,5264217,5264217,5264217,8947592,10263708,8947592,8947592,8355711,10263708,9858122,8355711,5848361,5848361,9858122,9528385,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,9858122,9858122,9528385,9858122,5848361,8355711,5848361,5848361,5848361,9858122,9528385,9858122,9528385,9528385,3817544,3817544,8289908,11316391,11316391,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,8947592,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5264217,5264217,5725019,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,5264217,5264217,5264217,5725019,5264217,5264217,8144182,7894648,8947592,7894648,8144182,5264217,5725019,3619390,5725019,5264217,5264217,5264217,5264217,8947592,8947592,8947592,8947592,8947592,10263708,9528385,9528385,9858122,9858122,5848361,9858122,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,9665351,8355711,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,3817544,3817544,11316391,11316391,11316391,11316391,8289908,11361586,11361586,16103708,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,16103708,8569900,11361586,5264217,5725019,5264217,5725019,5725019,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,10777251,8144182,8144182,5264217,5725019,3619390,5725019,5264217,5264217,5264217,5264217,8947592,8947592,8947592,8947592,10263708,8355711,9858122,9858122,9528385,9858122,5336626,5848361,5848361,5848361,5848361,9858122,8355711,9858122,9528385,9528385,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,9858122,9665351,5848361,9858122,9528385,9858122,8355711,3817544,3817544,11316391,11316391,11316391,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5264217,5264217,5264217,5264217,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,5264217,5264217,5264217,5725019,5725019,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5725019,5725019,5725019,5264217,2302760,5264217,5264217,10263708,5393424,9858122,9858122,9858122,5336626,9665351,9858122,5848361,5848361,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,5336626,3817544,3817544,8289908,11316391,11316391,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,6346707,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,14034432,5264217,5725019,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5725019,5264217,14034432,5725019,5264217,5264217,14034432,5725019,5725019,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,5264217,526863,5264217,2949120,8947592,5393424,5336626,5336626,5336626,9858122,9858122,5131854,8355711,9858122,5336626,5336626,9858122,5336626,8355711,5336626,5848361,5848361,5336626,5336626,5336626,5336626,5336626,9858122,5336626,9858122,5336626,5336626,5336626,2507558,5336626,5848361,9858122,8355711,5848361,9858122,3817544,3817544,11316391,8289908,11316391,11316391,11316391,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9665351,7524570,9665351,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,8947592,7894648,7236973,5264217,8947592,5393424,5336626,5336626,9528385,5336626,9858122,9858122,9528385,8355711,8355711,9528385,9528385,9528385,9858122,9528385,9528385,9858122,9858122,9528385,9528385,9528385,9528385,9665351,9528385,9858122,9858122,9528385,9858122,9858122,9528385,9665351,9528385,9528385,8355711,9665351,3817544,3817544,8289908,8289908,11316391,11316391,11316391,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9665351,16181965,9665351,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,10892339,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,9858122,5336626,9528385,9528385,9858122,9858122,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,3817544,3817544,8289908,8289908,11316391,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9665351,7524570,9665351,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,3751233,5264217,5264217,5264217,5264217,5264217,10263708,9858122,5336626,9528385,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,9858122,5848361,5848361,9858122,5848361,5848361,9858122,5848361,9858122,3817544,3817544,8289908,8289908,8289908,11316391,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,6346707,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5264217,5725019,5725019,5264217,5264217,14034432,5264217,5725019,5725019,14034432,5725019,5725019,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5725019,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5264217,14034432,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,3751233,5264217,5264217,5264217,5264217,5264217,8947592,6372384,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,3817544,3817544,11316391,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,10047531,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5264217,5264217,5264217,5264217,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,5264217,5264217,5264217,5264217,5264217,5264217,8144182,8144182,7236973,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,5393424,9665351,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,3817544,3817544,11316391,11316391,11316391,8289908,8289908,11361586,11361586,16103708,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,16103708,8569900,11361586,5264217,5264217,5264217,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5725019,5725019,5725019,5725019,5264217,8144182,8144182,10777251,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,5393424,9858122,9528385,9858122,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,3817544,3817544,11316391,11316391,8289908,8289908,8289909,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7236973,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14397736,5264217,5264217,5264217,5264217,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,11874601,5731604,16764457,4545214,5264217,5725019,5725019,5725019,5725019,5264217,8144182,7894648,7236973,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,10263708,5393424,9858122,8355711,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,3817544,3817544,11316391,11316391,11316391,8289908,8289909,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5725019,5725019,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5725019,5725019,5725019,5725019,5264217,7894648,8144182,8144182,8144182,7894648,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,10263708,6704424,5336626,9528385,9858122,9858122,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,3817544,3817544,8289908,11316391,11316391,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7977512,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5725019,5264217,5264217,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,11874601,6324502,16764457,4545214,5264217,5725019,5725019,5725019,5725019,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,6704424,9858122,9528385,9858122,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,5848361,3817544,3817544,8289908,11316391,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5725019,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5264217,5725019,5725019,5725019,5725019,5264217,8144182,8144182,8947592,8144182,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,9858122,9858122,9858122,9858122,9858122,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,3817544,3817544,11316391,8289908,8289908,8289908,8289908,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,10047531,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,13806384,5725019,5725019,5264217,5264217,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,5264217,5725019,5725019,5725019,5725019,5264217,8144182,7894648,8144182,7894648,8144182,11316391,11316391,11316391,11316391,11316391,11316391,11316391,11316391,8947592,5393424,8355711,9665351,9858122,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,3817544,3817544,8289908,8289908,8289908,8289908,8289909,11361586,11766865,8947592,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,8947592,11766865,6346707,5725019,5725019,5725019,5264217,5264217,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,9379872,4873252,16103708,3422107,5725019,5725019,5725019,5725019,5725019,5264217,7894648,8144182,8144182,8144182,7894648,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,5393424,9858122,9528385,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,3817544,3817544,11316391,11316391,8289908,8289908,8289909,8947592,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,3751233,5725019,5725019,5725019,5264217,5264217,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,11874601,6324502,16761368,4150195,5264217,5725019,5725019,5725019,5725019,5264217,5264217,4868682,7894648,8144182,5725019,5264217,8947592,8355711,7236973,5264217,5264217,5264217,8355711,8947592,5393424,9858122,9858122,9858122,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,5848361,9858122,5848361,3817544,3817544,11316391,11316391,11316391,8289908,8289908,8947592,11361586,11361586,11361586,11361586,11361586,11361586,11361586,9923140,11361586,11361586,11361586,11361586,11361586,11361586,11361586,3751233,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,3751233,7894648,8144182,5264217,5264217,5264217,2039588,5264217,5264217,5264217,5264217,8603961,8947592,8603961,6704424,6704424,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,3817544,3817544,11316391,11316391,8289908,7894648,7894648,7894648,11361586,11361586,11361586,11361586,11361586,11361586,11361586,10047531,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,3751233,7894648,8144182,5264217,5264217,5264217,2039588,5264217,5264217,5264217,5264217,5264217,8947592,5393424,6704424,6704424,9858122,9858122,5848361,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9858122,5848361,5848361,9858122,3817544,3817544,11316391,8289908,7894648,7894648,7894648,7894648,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5725019,5264217,9211011,9665351,9211011,9211011,6303792,5264217,5264217,5264217,5264217,5725019,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,9858122,6704424,6704424,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,9858122,5848361,9858122,5848361,5848361,5848361,9858122,5848361,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,3817544,3817544,11316391,8289908,7894648,7894648,7894648,7894648,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7977512,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,6303792,8289908,6372384,6394400,9665351,5264217,5264217,5264217,5264217,5725019,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,9528385,9858122,9858122,9858122,5848361,5848361,9858122,5848361,9858122,5848361,5848361,5848361,9858122,5848361,9858122,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9858122,3817544,3817544,8289908,8289908,7894648,7894648,7894648,7894648,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,4545214,3422107,4545214,3422107,4545214,3422107,4545214,3422107,4545214,2565931,5264217,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,9858122,9858122,9858122,9858122,9858122,9858122,5848361,5848361,9858122,9858122,9858122,9858122,9858122,5848361,9858122,5848361,9858122,9858122,5848361,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9858122,5848361,9858122,3817544,3817544,8289908,8289908,8289908,7894648,7894648,7894648,11361586,11361586,11361586,11361586,11361586,11361586,11361586,7524570,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5725019,5725019,5264217,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,3619390,5725019,5264217,8289908,16764457,16103708,16764457,16103708,16764457,16103708,16764457,16103708,16764457,2565931,5264217,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,8947592,5393424,5336626,9528385,9858122,9858122,9858122,5848361,5848361,5848361,9858122,9858122,9858122,9858122,9858122,5848361,5848361,9858122,5848361,5848361,5848361,9858122,9858122,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,5848361,9858122,3817544,3817544,8289908,8289908,8289908,8289908,8289908,11316391,11361586,11361586,11361586,11361586,11361586,11361586,11361586,14603932,11361586,11361586,11361586,11361586,11361586,11361586,11361586,5725019,5725019,5264217,5264217,5264217,5725019,5725019,5725019,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,3619390,5725019,5264217,8289908,6324502,4873252,6324502,4873252,5731604,4873252,6324502,4873252,6324502,5264217,5264217,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,11766865,6372384,9858122,9528385,9858122,9858122,5848361,5848361,9858122,9858122,9858122,9858122,9858122,5848361,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,5848361,5848361,5848361,9858122,5848361,5848361,9858122,9858122,9858122,9858122,5848361,5848361,3817544,3817544,8289908,11316391,8289908,8289908,11316391,8289908,11361586,11766865,8947592,8947592,8947592,8947592,8947592,14603932,8947592,8947592,8947592,8947592,8947592,11766865,8569900,5725019,5264217,5725019,5725019,5264217,5725019,5725019,11361586,11361586,11361586,5264217,5264217,5264217,5725019,5725019,5725019,3151900,5264217,5725019,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5725019,5264217,11874601,9379872,11874601,9379872,11874601,9379872,11874601,9379872,11874601,5725019,2507558,5725019,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,11766865,6372384,8355711,9858122,9858122,9858122,5848361,9858122,5848361,5848361,9858122,9858122,5848361,9858122,9858122,9858122,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,5848361,9858122,5848361,9858122,9858122,3817544,3817544,8289908,8289908,8289908,8289909,8289908,8289908,8289908,8289908,8289908,8289908,8289908,8289908,8289908,14603932,8289909,8289908,8289908,8289908,8289908,8289909,8289909,5264217,5725019,5725019,5725019,5264217,5725019,5725019,11361586,4868682,11361586,5264217,5264217,5264217,5725019,5264217,5264217,3422107,16777215,16777215,5002026,5002026,5002026,5002026,5002026,5002026,5002026,5264217,5264217,5725019,5264217,5725019,4545214,3422107,4545214,3422107,4545214,3422107,4545214,3422107,4545214,10724259,6394400,5264217,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,5725019,11766865,5393424,5336626,9665351,9858122,5848361,5848361,5848361,5848361,9858122,9858122,5848361,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,9858122,9858122,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9858122,9858122,9858122,9858122,9858122,9858122,5848361,3817544,3817544,8289908,8289908,8289908,8289908,8289908,8289908,11316391,11316391,11316391,11316391,11316391,11316391,11316391,11316391,8289908,8289908,8289909,8289908,8289909,8289908,8289909,5264217,5725019,5725019,5264217,5264217,5725019,5725019,11361586,11361586,11361586,5264217,5264217,5264217,5725019,5725019,5264217,9408399,16777215,16777215,5002026,5002026,5002026,5002026,5002026,5002026,5002026,5264217,5264217,5264217,5725019,5725019,16764457,16103708,16764457,16103708,16764457,16103708,16764457,16103708,16764457,2949120,10724259,3751233,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5725019,5725019,5725019,8355711,11766865,5393424,5336626,9858122,9858122,9858122,9858122,5848361,9858122,9858122,5848361,5848361,9858122,9858122,5848361,5848361,9858122,5848361,5848361,5848361,5848361,9858122,5848361,9858122,5848361,5848361,5848361,9858122,9858122,9858122,9858122,9858122,9858122,9858122,5848361,9858122,3817544,3817544,8289908,11316391,8289908,8289908,8289908,8289909,8289908,8289908,11316391,11316391,8289908,11316391,11316391,11316391,11316391,8289908,8289908,8289908,8289908,8289908,8289909,5264217,5725019,5725019,5264217,5725019,5725019,5264217,5264217,5264217,5725019,5725019,5725019,5725019,5725019,5725019,5264217,6645093,16777215,16777215,5002026,5002026,5002026,5002026,5002026,5002026,5002026,5264217,5264217,5264217,5264217,9665351,6324502,4873252,6324502,4873252,5731604,4873252,6324502,4873252,6324502,5725019,8355711,4868682,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,11766865,5393424,9858122,9528385,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,5848361,5848361,5848361,5848361,9858122,9858122,9858122,9858122,9858122,9858122,5848361,9858122,9858122,3817544,3817544,8289908,11316391,11316391,11316391,8289908,8289908,8289908,11316391,8289908,8289908,11316391,11316391,11316391,11316391,8289908,11316391,8289908,8289908,8289908,8289909,8289909,5725019,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5725019,5725019,5264217,5264217,5264217,3422107,16777215,16777215,5002026,5002026,5002026,5002026,5002026,5002026,5002026,5264217,3751233,5264217,3751233,5264217,11874601,9379872,11874601,9379872,11874601,9379872,11874601,9379872,11874601,8355711,5725019,4868682,7894648,8144182,3751233,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,11766865,9858122,9858122,8355711,9858122,9858122,9858122,9858122,5848361,9858122,5848361,5848361,5848361,5848361,5848361,9858122,5848361,5848361,9858122,9858122,9858122,9858122,9858122,5848361,9858122,5848361,5848361,5848361,9858122,9858122,9858122,9858122,9858122,5848361,5848361,9858122,3817544,3817544,11316391,11316391,11316391,8289908,11316391,8289908,11316391,8289908,8289908,11316391,11316391,11316391,11316391,8289908,11316391,8289908,8289908,8289908,8289909,8289908,8289909,5725019,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5725019,5264217,3151900,5264217,5264217,5264217,5725019,5264217,5264217,5264217,5264217,5264217,5264217,3751233,5264217,3751233,5264217,4545214,3422107,4545214,3422107,4545214,3422107,4545214,3422107,4545214,5725019,8355711,3751233,7894648,8144182,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,5264217,8947592,6372384,5336626,9665351,9858122,5848361,9858122,5848361,5848361,5848361,5848361,9858122,5848361,5848361,5848361,5848361,5848361,5848361,5848361,9858122,9858122,9858122,9858122,5848361,5848361,5848361,5848361,9858122,5848361,9858122,9858122,9858122,9858122,5848361,9858122,5848361,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544,3817544]}}],I2=2,j5={n:0,o:0,c:[]},K5=!1;function Ci(){I2=dA.vx?.75:2;let t=dA.S+6,A=Math.ceil(2*t/I2)+1,e=Array.from({length:A*A},()=>[]),n=i=>Math.max(0,Math.min(A-1,Math.floor((i+t)/I2)));for(let i of a0)for(let r=n(i.z0);r<=n(i.z1);r++)for(let s=n(i.x0);s<=n(i.x1);s++)e[r*A+s].push(i);j5={n:A,o:t,c:e},K5=!0}function q5(t,A,e,n,i){if(!K5)return a0.some(i);let{n:r,o:s,c:o}=j5,a=h=>Math.max(0,Math.min(r-1,Math.floor((h+s)/I2))),c=a(A),l=a(n);for(let h=a(e);h<=l;h++)for(let f=a(t);f<=c;f++)for(let u of o[h*r+f])if(i(u))return!0;return!1}var a8=.95,Hl=(t,A)=>{let e=dA.hf,n=Math.floor(t/t1+e.nx/2),i=Math.floor(A/t1+e.ny/2);return n<0||i<0||n>=e.nx||i>=e.ny?80:e.h[n*e.ny+i]*t1},U2=(t,A)=>dA.hf?Hl(t,A):0;function Xi(t,A,e){let n=dA.hf,i=Math.floor((t-e)/t1+n.nx/2),r=Math.floor((t+e)/t1+n.nx/2),s=Math.floor((A-e)/t1+n.ny/2),o=Math.floor((A+e)/t1+n.ny/2);if(i<0||s<0||r>=n.nx||o>=n.ny)return!1;let a=99,c=-1;for(let l=s;l<=o;l++)for(let h=i;h<=r;h++){let f=n.h[h*n.ny+l];f<a&&(a=f),f>c&&(c=f)}return c-a<=1}function T5(t,A,e,n=1e9){let i=dA.hf,r=Math.floor((t-e)/t1+i.nx/2),s=Math.floor((t+e)/t1+i.nx/2),o=Math.floor((A-e)/t1+i.ny/2),a=Math.floor((A+e)/t1+i.ny/2);if(r<0||o<0||s>=i.nx||a>=i.ny)return 80;let c=0;for(let l=o;l<=a;l++)for(let h=r;h<=s;h++){let f=i.h[h*i.ny+l]*t1;f<=n&&f>c&&(c=f)}return c}function Nl(t,A,e,n){let i=Math.max(1,Math.ceil(PA(e-t,n-A)/.25)),r=T5(t,A,.3);for(let s=1;s<=i;s++){let o=t+(e-t)*s/i,a=A+(n-A)*s/i;if(T5(o,a,.4)>r+a8+.1)return!1;let c=T5(o,a,.3,r+a8+.15);if(r-c>2.8)return!1;r=c}return!0}function $5(t,A,e,n){return Nl(t,A,e,n)}function kl(){let t=dA.hf,{nx:A,ny:e}=t,n=Te.atlas,i=[],r=[],s=[],o=[],a=g=>(g-A/2)*t1,c=g=>(g-e/2)*t1,l=g=>{let d=g%n.n*16/n.w,w=Math.floor(g/n.n)*16/n.h;return[d,w,d+16/n.w,w+16/n.h]},h=(g,d,w)=>{let y=i.length/3,[M,E,_,F]=l(w);g.forEach(U=>(i.push(U[0],U[1],U[2]),r.push(d[0],d[1],d[2]))),s.push(M,F,_,F,_,E,M,E),o.push(y,y+1,y+2,y,y+2,y+3)},f=(g,d)=>g<0||d<0||g>=A||d>=e?0:t.h[g*e+d];for(let g=0;g<A;g++)for(let d=0;d<e;d++){let w=g*e+d,y=t.h[w],M=a(g),E=M+t1,_=c(d),F=_+t1,U=y*t1;y>0&&(a0.push({x0:M,x1:E,z0:_,z1:F,top:U}),h([[M,U,F],[E,U,F],[E,U,_],[M,U,_]],[0,1,0],Te.mats[t.top[w]][0]));let L=t.runs[w],k=R=>{let P=y-1-R;for(let S=0;S<L.length;S+=2){if(P<L[S+1])return Te.mats[L[S]][1];P-=L[S+1]}return Te.mats[L[L.length-2]][1]};for(let R=f(g+1,d);R<y;R++){let P=R*t1,S=P+t1;h([[E,P,F],[E,P,_],[E,S,_],[E,S,F]],[1,0,0],k(R))}for(let R=f(g-1,d);R<y;R++){let P=R*t1,S=P+t1;h([[M,P,_],[M,P,F],[M,S,F],[M,S,_]],[-1,0,0],k(R))}for(let R=f(g,d+1);R<y;R++){let P=R*t1,S=P+t1;h([[M,P,F],[E,P,F],[E,S,F],[M,S,F]],[0,0,1],k(R))}for(let R=f(g,d-1);R<y;R++){let P=R*t1,S=P+t1;h([[E,P,_],[M,P,_],[M,S,_],[E,S,_]],[0,0,-1],k(R))}}let u=new YA;u.setAttribute("position",new VA(new Float32Array(i),3)),u.setAttribute("normal",new VA(new Float32Array(r),3)),u.setAttribute("uv",new VA(new Float32Array(s),2)),u.setIndex(o);let p=new K2(n.px,n.w,n.h,R1);p.magFilter=p.minFilter=m1,p.needsUpdate=!0,B2.add(new OA(u,new L1({map:p})));let m=A*t1/2+.5,B=e*t1/2+.5;[[0,-B,2*m+2,1],[0,B,2*m+2,1],[-m,0,1,2*B+2],[m,0,1,2*B+2]].forEach(([g,d,w,y])=>a0.push({x0:g-w/2,x1:g+w/2,z0:d-y/2,z1:d+y/2,top:80}))}B8.push({sky:0x8a7a3c,fog:0x9c8a45,floor:0xb8a24e,walls:[],crates:[],doors:[],labels:[],bin:"maps/level0.bin",...{"S":34.2,"b":[-29.021,29.023,-34.062,34.071],"cl":4.5,"sp":{"0":[5.2,17,24.9,30.6],"1":[-22.4,-9.4,-33,-24.4]},"rc":[11.347,13.492,-5.098,-3.124,14.644,16.788,4.895,6.869,11.347,13.492,13.308,15.282,3.715,5.859,4.895,6.869,0.418,2.563,13.308,15.282,-6.05,-3.906,4.895,6.869,-10.057,-7.913,-1.256,0.718,25.214,27.358,-32.383,-30.409,-3.931,-1.786,-30.766,-28.792,-15.217,-13.072,-24.043,-22.069,-11.404,-9.259,-30.766,-28.792,-19.425,-17.281,-30.766,-28.792,-22.331,-20.186,-20.578,-18.604,-18.143,-15.999,-1.634,0.339,-18.143,-15.999,4.895,6.869,-18.143,-15.999,11.425,13.398,-26.69,-24.546,15.887,17.86,0.418,2.563,-5.098,-3.124,26.272,26.445,19.831,25.904,20.202,27.388,9.335,9.508,26.115,29.173,1.859,2.032,18.889,26.075,4.866,5.039,24.708,24.881,4.952,13.537,-4.466,-4.293,18.477,24.55,-7.367,-1.294,18.323,18.496,-10.333,-4.26,15.087,15.26,-13.299,-7.225,11.85,12.023,-7.432,-7.259,15.24,21.313,-10.397,-10.224,12.003,18.077,16.208,22.282,-9.906,-9.733,-0.519,5.555,-9.906,-9.733,7.845,13.918,-9.906,-9.733,-13.068,-6.994,28.392,28.565,-8.882,-2.809,-9.906,-9.733,-10.069,-9.896,22.24,28.314,-8.905,-8.732,-26.186,-19.022,0.413,8.034,18.323,18.496,9.876,29.255,18.323,18.496,27.616,29.125,6.906,7.079,15.802,15.975,-1.03,10.631,4.431,4.604,28.187,29.566,4.431,4.604,31.484,34.26,17.481,26.302,13.445,13.618,-23.259,-23.085,-29.904,-23.83,-26.381,-26.208,-26.309,-20.235,-26.224,-26.051,-33.14,-27.067,-29.126,-23.052,-27.087,-26.914,-29.126,-23.052,27.403,27.576,-26.381,-26.208,28.18,34.254,-23.259,-23.085,24.586,30.659,-26.224,-26.051,21.349,27.422,6.218,12.292,31.026,31.199,-16.01,-14.771,17.158,17.331,6.218,12.292,24.471,24.644,12.176,12.349,22.491,28.565,-23.006,-16.933,-13.5,-13.327,-18.572,-16.414,-16.848,-16.675,-17.246,-11.172,-9.906,-9.733,22.947,23.12,15.69,20.635,23.079,29.152,22.685,22.858,17.504,17.677,16.304,21.249,19.037,19.21,-25.147,-22.606,19.037,19.21,-34.239,-27.795,24.503,27.617,-5.587,-5.413,25.925,26.098,-7.602,-3.495,11.197,11.37,-25.447,-22.906,11.197,11.37,-34.121,-28.094,4.076,15.292,-28.6,-28.427,5.778,16.994,-24.962,-24.789,1.204,1.377,-18.884,-16.343,1.204,1.377,-27.558,-21.531,-5.916,5.299,-22.037,-21.864,-4.214,7.001,-18.398,-18.225,-26.224,-26.051,3.186,9.259,-29.126,-23.052,9.239,9.413,-23.259,-23.085,6.422,12.496,-23.259,-23.085,-11.741,-5.667,-29.126,-23.052,-8.924,-8.751,-26.224,-26.051,-14.977,-8.904,-26.381,-26.208,-8.146,-2.072,-14.79,-14.617,9.599,28.314,-14.79,-14.617,-2.21,6.952,-10.518,-4.444,23.537,23.71,-0.739,-0.566,30.928,34.296,20.368,29.189,-1.066,-0.893,21.951,22.124,-6.634,1.951,-4.558,1.515,28.392,28.565,-4.402,1.672,21.56,21.733,-3.977,-3.804,25.564,31.637,-1.5,-1.327,21.713,27.787,-1.436,4.638,24.797,24.97,1.466,1.639,24.95,31.024,1.53,7.603,28.034,28.207,-7.285,-7.112,7.463,13.536,-16.082,-15.909,-11.741,-5.667,-8.905,-8.732,-16.216,-1.192,-21.707,-21.534,30.074,34.162,-23.006,-16.933,20.506,20.679,-20.085,-19.912,-2.21,28.314,-17.246,-11.172,24.1,24.273,-19.817,-13.743,31.368,31.541,16.308,27.523,-22.658,-22.485,18.01,29.225,-19.02,-18.847,23.428,23.601,-19.505,-16.964,23.428,23.601,-28.179,-22.152,23.011,29.084,28.034,28.207,25.912,26.085,28.187,29.566,25.912,26.085,31.484,34.26,22.947,23.12,24.95,31.024,16.923,22.996,28.392,28.565,17.504,17.677,25.564,31.637,3.467,14.683,-13.774,-13.601,-10.972,0.243,-13.774,-13.601,17.907,29.122,-13.774,-13.601]}});function Clb(){let{rc:r,b,S}=dA,o=S+8;for(let i=0;i<r.length;i+=4)a0.push({x0:r[i],x1:r[i+1],z0:r[i+2],z1:r[i+3],top:80});[[-o,b[0],-o,o],[b[1],o,-o,o],[b[0],b[1],-o,b[2]],[b[0],b[1],b[3],o]].forEach(([x0,x1,z0,z1])=>a0.push({x0,x1,z0,z1,top:80})),Cvl()}function Cld0(m,c,k,X,Z,w,r){let f=(a,b,d,e,n)=>{let W=Math.max(n,(b-a)*k),D=Math.max(n,(e-d)*k),x=(a+b)/2*k,z=(d+e)/2*k;r?c.fillRect(X-z-D/2,Z+x-W/2,D,W):c.fillRect(X+x-W/2,Z+z-D/2,W,D)};c.fillStyle="#cdb765",f(...m.b,0),c.fillStyle="#4d4120";for(let i=0;i<m.rc.length;i+=4)f(m.rc[i],m.rc[i+1],m.rc[i+2],m.rc[i+3],w)}function Clc(t){let k=1.95;return p8(A=>{A.fillStyle="#17130c",A.fillRect(0,0,220,120),Cld0(t,A,k,110,60,1,1),Csp(t,A,r=>[110-r[3]*k,60+r[0]*k,(r[3]-r[2])*k,(r[1]-r[0])*k])})}B8.push({sky:0x9fb4c8,fog:0xb4c3d1,floor:0x262626,walls:[],crates:[],doors:[],labels:[],bin:"maps/arena.bin",pic:"maps/arena.png",far:140,...{"S":26,"sp":[[-10.5,9.9,19.8,22.2],[-11.1,-0.3,-23.1,-20.7]],"vx":{"u":0.15,"r":3,"nx":168,"nz":328,"W":25.2,"D":49.199999999999996,"NX":56,"NZ":109}}},{sky:0xa9c3d8,fog:0xa9c3d8,floor:0x6f7780,walls:[],crates:[],doors:[],labels:[],bin:"maps/industry.bin",pic:"maps/industry.png",far:260,...{"S":37,"sp":[[15.3,28.1,-26,-22.8],[-28.1,-15.3,22.8,26]],"vx":{"u":0.2,"r":3,"nx":303,"nz":360,"W":60.6,"D":72,"NX":101,"NZ":120}}});var Cxr=.39;function Cxs(o,J,b){let V=o.vx,u=V.u,X=-V.W/2,Z=-V.D/2,d=J.vx,B=new Uint16Array(b.buffer,b.at+d.bx,d.nb*6),n=d.n,N=V.NX*V.NZ,cs=u*V.r,cnt=new Uint8Array(b.buffer,b.at+d.cnt,N),lk=new Uint8Array(b.buffer,b.at+d.lk,n),ys=new Uint8Array(b.buffer,b.at+d.ys,n);V.a=[];for(let i=0;i<B.length;i+=6)V.a.push({x0:X+B[i]*u,z0:Z+B[i+1]*u,x1:X+(B[i]+B[i+2])*u,z1:Z+(B[i+1]+B[i+3])*u,b:B[i+4]/20,top:B[i+5]/20});let H=V.W/2,E=V.D/2,o9=o.S+8;[[-o9,-H,-o9,o9],[H,o9,-o9,o9],[-H,H,-o9,-E],[-H,H,E,o9]].forEach(([x0,x1,z0,z1])=>V.a.push({x0,x1,z0,z1,b:0,top:80}));let st=new Int32Array(N+1),P=[],L=new Int32Array(n*4).fill(-1);for(let c=0;c<N;c++)st[c+1]=st[c]+cnt[c];for(let c=0;c<N;c++)for(let i=st[c];i<st[c+1];i++){P.push({i,c,x:X+(c%V.NX+.5)*cs,y:ys[i]/20,z:Z+((c/V.NX|0)+.5)*cs});[1,-1,V.NX,-V.NX].forEach((s,p)=>{let k=lk[i]>>2*p&3;k&&(L[i*4+p]=st[c+s]+k-1)})}V.g={S:o.S,cs,n:V.NX,vx:V,X,Z,st,P,L,N:n,nb:Uint8Array.from(P,p=>[0,1,2,3].some(k=>L[p.i*4+k]<0)?3:0),fl:P.filter(p=>[0,1,2,3].every(k=>{let j=L[p.i*4+k];return j>=0&&Math.abs(P[j].y-p.y)<.3}))};V.sp=[0,1].map(t=>{let r=o.sp[t];return V.g.fl.filter(p=>p.x>r[0]&&p.x<r[1]&&p.z>r[2]&&p.z<r[3]&&Math.abs(p.y-(o.gy||0))<.6)})}function Cxb(){a0.push(...dA.vx.a),KA.fog.near=dA.far*.35,KA.fog.far=dA.far,Ci(),w1={...dA.vx.g,g:new Uint8Array(dA.vx.g.N+1)},w1.g[w1.N]=1,Cvl()}function Cxz(x,z,y=dA.gy||0,R=1){let{vx:V,cs,X,Z,st,P,N,g}=w1,a=Math.floor((x-X)/cs),b=Math.floor((z-Z)/cs),o=N,d=1e9;for(let r=0;r<=R&&o==N;r++)for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){if(Math.max(Math.abs(i),Math.abs(j))!=r)continue;let u=a+i,w=b+j;if(u<0||w<0||u>=V.NX||w>=V.NZ)continue;let c=w*V.NX+u;for(let k=st[c];k<st[c+1];k++){let p=P[k],e=Math.abs(p.y-y)*2+PA(p.x-x,p.z-z);!g[k]&&e<d&&(d=e,o=k)}}return o}function Cxp(p){return{x:p.x,y:p.y,z:p.z}}function Cxd(L){return Cxp(L[q()*L.length|0])}function Cxl(t,x,z,Y){let y=t.y||0,n=Math.ceil(PA(x-t.x,z-t.z)/.2)||1;for(let i=1;i<=n;i++){let X=t.x+(x-t.x)*i/n,Z=t.z+(z-t.z)*i/n,g=c8(X,Z,y+.05);if(y-g>2.8||Ft(X,Z,g+.4,.39,g+1.75))return!1;y=g}return Y==null||Math.abs(y-Y)<.8}function Cxi(x,z,X,Z,Q,y,Y){let{P,L,N,g,nb}=w1,c=Cxz(X,Z,Y,2),l=Cxz(x,z,y,2);if(c==N||l==N)return null;let f=new Int32Array(N).fill(-2),D=new Int32Array(N).fill(1e9),K=[[l]],T=Q&&Cht()[Q.team],sd=q()*1e6|0;f[l]=-1,D[l]=0;for(let d=0;d<K.length&&d<D[c];d++)for(let w of K[d]||[]){if(D[w]<d)continue;for(let e=0;e<4;e++){let k=L[w*4+e];if(k<0||g[k])continue;let p=P[k],v=d+2+nb[k]+(p.y-P[w].y>.55?14:0)+(T&&T.w[k]!=Q.id&&F1-T.t[k]<40?12:0)+(Q?Math.imul((p.x+99>>1)+(p.z+99>>1)*64+(p.y>1.5?4096:0)+sd,2654435761)>>>29:0);v<D[k]&&(D[k]=v,f[k]=w,(K[v]||(K[v]=[])).push(k))}}if(f[c]==-2)return null;let p=[],m=[],B={x,y,z},i=0;for(let d=c;d!=-1;d=f[d])p.push(Cxp(P[d]));p.reverse(),p.length>1&&Cxl(B,p[1].x,p[1].z,p[1].y)&&p.shift();for(;i<p.length;){let d=Math.min(p.length-1,i+Math.round(12/w1.cs));for(;d>i&&!Cxl(B,p[d].x,p[d].z,p[d].y);)d--;m.push(p[d]),B=p[d],i=d+1}return m}function Cxn(){let{P,L,N,cs}=w1,b=Math.max(8,dA.S/5),B=c=>(P[c].x+99)/b|0|((P[c].z+99)/b|0)<<8,zl=new Int32Array(N+1).fill(-1),R=[];for(let s=0;s<N;s++){if(zl[s]>=0)continue;let r=[s];zl[s]=R.length;for(let c of r)for(let p=0;p<4;p++){let j=L[c*4+p];j<0||zl[j]>=0||B(j)!=B(s)||Math.abs(P[j].y-P[s].y)>2||(zl[j]=R.length,r.push(j))}R.push(r)}w1.zl=zl;return w1.zs=R.map(r=>{let x=0,z=0;r.forEach(c=>{x+=P[c].x/r.length,z+=P[c].z/r.length});let o=P[r.reduce((m,c)=>PA(P[c].x-x,P[c].z-z)<PA(P[m].x-x,P[m].z-z)?c:m)],e={...Cxp(o),s:r.length,c:r};return e.v=Cvi(e),e})}function Cxc(t){if(t.vy<=0)return;let b=1e9;q5(t.x-.35,t.x+.35,t.z-.35,t.z+.35,i=>(i.b>t.y+1&&i.b<t.y+1.8&&t.x>i.x0-.35&&t.x<i.x1+.35&&t.z>i.z0-.35&&t.z<i.z1+.35&&(b=Math.min(b,i.b)),!1));b<1e8&&(t.y=b-1.8,t.vy=-.01)}function Cxk(t,x,z,i,n,h){if(Ft(x,z,i,n,h))return!0;if(!dA.vx)return!1;let g=c8(x,z,t.y+(t===C?0:.8));return g>t.y+.02&&Ft(x,z,g+.4,n-.01,g+1.75)}function Cxm(m){return m.im||(m.im=new Image,m.im.onload=()=>{let k=Math.min(212/m.vx.D,112/m.vx.W),u=p8(A=>{A.fillStyle="#17130c",A.fillRect(0,0,220,120),A.save(),A.translate(110,60),A.rotate(Math.PI/2),A.drawImage(m.im,-m.vx.W/2*k,-m.vx.D/2*k,m.vx.W*k,m.vx.D*k),A.restore(),Csp(m,A,r=>[110-r[3]*k,60+r[0]*k,(r[3]-r[2])*k,(r[1]-r[0])*k])});document.querySelectorAll('#maps img[src="'+m.pic+'"]').forEach(e=>e.src=u),dA===m&&(ki=null)},m.im.src=m.pic),m.pic}function Cxw(t){let b=lA(netRole==1?"b-start":"b-go");if(b.disabled)return;b.disabled=!0,waitFor("map"),b.textContent=mixT("LOADING\u2026"),Cld(B8[t]).then(()=>{let g=B8[t].vx.g;waitFor(""),b.disabled=!1,b.textContent=g?mixT("START GAME"):mixT("LOADING FAILED – TRY AGAIN"),g?(b.offsetParent||netWait||netRole==1&&H.over)&&Uh():netRole==1&&H.over&&(d9=B8.indexOf(dA),Uh())})}[[2,[[48,-48,4.5],[-44,-48,4.5]]],[4,[[27,-28,3],[26,28,3]]],[6,[[10.5,-19.5,3.5],[-24,0,3]]],[8,[[-15,4.5,3],[7.2,27.9,3.5]]]].forEach(([m,s])=>B8[m].bs=s);var Cb={s:0,p:0,fx:[],sh:0},Cbo={bin:"maps/bomb.bin"},Cbrr=16,Cbtm=22;function Cbz(p,e=0){return dA.bs.findIndex(([x,z,h])=>Math.abs(p.x-x)<h-e&&Math.abs(p.z-z)<h-e&&Math.abs(p.y-(dA.gy||0))<1)}function Cbl(o){return o===C?C.alive&&!C.spec&&C.team==0:!o.dead&&o.team==0}function Cbds(x,y,z){return PA(GA.position.x-x,GA.position.z-z)+Math.abs(GA.position.y-y)*.5}function Cbu(){let g=new e1,m=new e1,c=document.createElement("canvas"),k,l;c.width=128,c.height=32;Cld(Cbo).then(()=>Cbo.vg&&m.add(Cbo.vg.clone()));k=new OA(new he(.18,.044),new d2({map:new y0(c)})),k.rotation.x=-Math.PI/2,k.position.set(.033,.139,-.137);l=new OA(new S2(.014,10,8),new d2({color:16719904})),l.position.set(-.036,.135,-.011);m.add(k,l),g.add(m),g.m=m,g.led=l,g.lcd=t=>{if(t===g.tx)return;g.tx=t;let a=c.getContext("2d");a.fillStyle="#b8a22a",a.fillRect(0,0,128,32),a.fillStyle="#1c1a08",a.font="bold 27px Consolas,monospace",a.textAlign="center",a.fillText(t,64,26),k.material.map.needsUpdate=!0},g.lcd("--:--");return g}function Cbi(){let g=new e1,b=Cbu(),h=(x,y,z,a,e,left)=>{let r=new e1;r.position.set(x,y,z),r.rotation.set(a,e,0),r.typing=!0,r.left=left,A6.push(r),b.add(r),handKey="";return r};b.rotation.x=.95,b.scale.setScalar(.78),g.add(b),g.b=b,g.L=h(-.24,.07,.1,.15,-.5,!0),g.R=h(0,.2,.2,-.45,.35),g.visible=!1,r0.add(g);return g}function Cbs(){Cb.fx.forEach(f=>KA.remove(f.m)),[Cb.g,Cb.d].forEach(g=>g&&g.parent&&g.parent.remove(g)),Cb={...Cb,s:0,p:0,g:null,d:null,o:null,fx:[],sh:0,cd:0,bt:0,tp:0,k:q()<.5?0:1};UA.forEach(u=>u.bs=null);if(!H.cl)return;Cb.v??=Cbi(),Cb.g=Cbu(),Cb.d=new e1,KA.add(Cb.g,Cb.d);dA.bs.forEach(([x,z,h],i)=>{let c=document.createElement("canvas"),a=c.getContext("2d");c.width=c.height=256;a.fillStyle="rgba(226,75,58,.22)",a.fillRect(0,0,256,256),a.strokeStyle="#ffb43a",a.lineWidth=12,a.setLineDash([32,16]),a.strokeRect(8,8,240,240),a.fillStyle="#fff",a.font="bold 150px Verdana",a.textAlign="center",a.fillText(mixT("AB")[i],128,182);let m=new OA(new he(2*h,2*h),new d2({map:new y0(c),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.rotation.x=-Math.PI/2,m.position.set(x,.05+(dA.gy||0),z),Cb.d.add(m)});let L=[C,...UA].filter(Cbl);if(!L.length||netRole==2){Cb.g.visible=!1;return}Cbt0(L[q()*L.length|0])}function Cbt0(o){Cb.s=1,Cb.o=o,Cb.p=0,o===C?(I0(mixT("You have the bomb")),_A(520,.1,"square",.1),setTimeout(()=>_A(780,.14,"square",.1),90)):C.team==0&&!C.spec&&I0(mixT("{0} has the bomb",U0(o)))}function Cbw(o){let y=c8(o.x,o.z,o.y+.3),x=o.x-Math.sin(o.yaw)*.75,z=o.z-Math.cos(o.yaw)*.75;return!Ft(x,z,y+.2,.2)&&Math.abs(c8(x,z,y+.2)-y)<.2?{x,y,z}:{x:o.x,y,z:o.z}}function Cbp(o){Object.assign(Cb,{p:1e-6,tp:0},Cbw(o)),Cb.ry=o.yaw}function Cbk(){if(H.inv&&H.on)return invUse();if(!H.on||H.over||H.re>0||H.rb>0||Cb.s!=1||Cb.o!==C||!C.alive)return;netRole==2&&netPush("b");if(Cb.p>0){Cb.p=0;return}Cbz(C)>=0&&C.y<=c8(C.x,C.z,C.y)+.05&&(U1=0,Fe=!1,S1=0,Cbp(C))}function Cbt(t){Cbf(t);if(!H.cl||!Cb.g)return;let g=Cb.g,o=Cb.o,on=!H.over&&!(H.re>0||H.rb>0),D=Cbds(Cb.x||0,Cb.y||0,Cb.z||0);if(Cb.s==2&&on){g.lcd("0:"+String(Math.max(0,Math.ceil(H.t))).padStart(2,"0")),Cb.bt-=t,g.led.visible=Cb.bt>Cb.bi-.12;if(Cb.bt<=0){Cb.bt=Cb.bi=Math.max(.13,H.t/Cbtm*.95);let v=Math.max(.12,1-D/50);_A(H.t<3?2300:1900,.08,"square",.16*v*v)}}if(!on||netRole==2)return void(on&&netCarry(t,g,o));if(Cb.s==1){if(!Cbl(o)){Cb.s=3,Cb.p=0,Cb.o=null,Cb.x=o.x,Cb.z=o.z,Cb.y=c8(o.x,o.z,(o.y||0)+.3),KA.add(g),g.visible=!0,g.position.set(Cb.x,Cb.y,Cb.z),g.rotation.set(0,q()*6,0),g.led.visible=!0,C.team==0&&!C.spec&&I0(mixT("The bomb was dropped"));return}o!==C&&o.tg&&!(Cb.p>0)&&Cbo1(o,t);if(!(Cb.p>0)&&o!==C&&!o.net&&F1>Cb.cd&&Cbz(o,.5)>=0&&(!o.tg||PA(o.tg.x-o.x,o.tg.z-o.z)>12)&&Cbp(o),Cb.p>0){Cb.p+=t,Cb.tp-=t;if(Cb.tp<=0&&Cb.p<3.5){Cb.tp=.42,Cb.key=q()*12|0;let v=o===C?1:Math.max(0,1-D/30);_A(1150+Cb.key*45,.07,"square",.1*v),u1(.12*v,.04,3500)}if(Cb.p>=4){o===C&&window.mixProgress?.plant(),Cb.s=2,Cb.o=null,Cb.p=0,Cb.k=Math.max(0,Cbz(o)),Cb.bt=0,Cb.bi=1,H.t=Cbtm,KA.add(g),g.visible=!0,g.position.set(Cb.x,Cb.y,Cb.z),g.rotation.set(0,Cb.ry,0),I0(mixT("The bomb is planted at {0}",mixT("AB")[Cb.k])),[620,820,1040].forEach((f,i)=>setTimeout(()=>_A(f,.16,"square",.12),i*110)),u1(.5*Math.max(.2,1-D/40),.12,500);UA.forEach(u=>{u.dead||u.tg||(u.gl=null,u.rpT=0)});return}}let P=Cb.p>0;g.visible=o!==C,o!==C&&(P?(KA.add(g),g.position.set(Cb.x,Cb.y,Cb.z),g.rotation.set(0,Cb.ry,0)):Cbo2(g,o))}else if(Cb.s==3){let f=null,d=1e9;UA.forEach(u=>{let k=Cbl(u)?PA(u.x-Cb.x,u.z-Cb.z):1e9;k<d&&(d=k,f=u)}),f&&f.tg&&Cbo1(f,t);for(let p of[C,...UA])if(Cbl(p)&&PA(p.x-Cb.x,p.z-Cb.z)<(p===C?1.2:1.6)&&Math.abs(p.y-Cb.y)<1.5){Cb.k=dA.bs.reduce((m,s,i)=>PA(p.x-s[0],p.z-s[1])<PA(p.x-dA.bs[m][0],p.z-dA.bs[m][1])?i:m,0),Cbt0(p);break}}}function Cbe(){if(Cb.s==2){if(H.t<=0){Cbx();Cbn(0,mixT("THE BOMB EXPLODED"))}return}let a=i=>(UA.some(e=>e.team==i)||!C.spec&&C.team==i)&&Dt(i)==0;a(0)?Cbn(1,mixT("TERRORISTS ELIMINATED")):a(1)?Cbn(0,mixT("SPECIAL FORCES ELIMINATED")):H.t<=0&&Cbn(1,mixT("TIME IS UP"))}function Cbn(w,y){H.rw=w,H.why=y,H.re=w||Cb.s!=4?2:3.5,Cb.p=0}function Cbx(){let p={x:Cb.x,y:Cb.y+.4,z:Cb.z},D=Cbds(p.x,p.y,p.z),v=Math.max(.3,1-D/90),add=(m,f)=>{m.position.set(p.x,p.y,p.z),KA.add(m),Cb.fx.push({m,t:0,...f})},B=(c,o)=>new d2({color:c,transparent:!0,opacity:o,depthWrite:!1,side:e0});Cb.s=4,Cb.g.visible=!1,Cb.sh=1.6*Math.max(.15,1-D/70),[C,...UA].forEach(u=>{let k=u===C?"fl":"vf",d=u===C?D:PA(u.x-p.x,u.z-p.z);u[k]=Math.max(u[k]||0,Math.min(.6,.7*(1-d/45)))});[[16777215,1,5,.22,0],[16769162,.7,6.5,.4,.02]].forEach(([c,o,r,l,d])=>add(new OA(new S2(1,20,14),B(c,o)),{r,l,d,o}));add(new OA(new de(1,1,.05,48),B(16772812,.55)),{r:Cbrr*1.4,l:.8,d:0,o:.55,ring:1});add(new OA(new de(4.2,4.2,.02,32),B(986895,.8)),{r:0,l:1e9,o:.8}),Cb.fx[Cb.fx.length-1].m.position.y=Cb.y+.04;add(new e1,{r:0,l:2.6,o:0,em:1});V1(p,{x:0,y:1,z:0},70,16752688,17,.22,.9),V1(p,{x:0,y:1.1,z:0},45,2763306,14,.2,1.6),[[16773272,22,9,1.3,.55],[16756752,34,13,1.7,.8],[15101968,34,15,1.9,1.05],[3684408,30,10,2.2,2.6],[7303023,20,7,2.4,3.2]].forEach(([c,n,s,z,l])=>V1(p,{x:0,y:.35,z:0},n,c,s,z,l,1));u1(1*v,1.1,900),u1(.9*v,2.6,240),u1(.5*v,.12,5e3),_A(58,1.7,"sine",.85*v,17),_A(120,.5,"sawtooth",.35*v,30),setTimeout(()=>u1(.35*v,1.8,320),420),setTimeout(()=>u1(.18*v,2.2,200),950);[C,...UA].forEach(c=>{let l=c===C;if(l?!C.alive:c.dead)return;let x=c.x-p.x,y=c.y+1.1-p.y,z=c.z-p.z,d=Math.hypot(x,y,z)||.01;if(d>=Cbrr)return;let h=260*(1-d/Cbrr)*(Ut(p,{x:x/d,y:y/d,z:z/d},d,!0)>=d-.05?1:.5);l?c6(h):a9(c,h)})}function Cbf(t){Cb.sh=Math.max(0,Cb.sh-t*.9);for(let i=Cb.fx.length-1;i>=0;i--){let f=Cb.fx[i];f.t+=t;if(f.t>f.l){KA.remove(f.m),Cb.fx.splice(i,1);continue}if(f.em){(f.e=(f.e||0)-t)<=0&&(f.e=.07,V1({x:f.m.position.x+(q()-.5)*5,y:f.m.position.y+q()*3,z:f.m.position.z+(q()-.5)*5},{x:0,y:1,z:0},2,f.t<.7?16744448:5592405,4,f.t<.7?.5:1.1,1.5,1));continue}if(!f.r)continue;let k=Math.max(0,(f.t-(f.d||0))/(f.l-(f.d||0))),s=Math.max(.01,f.r*(1-Math.pow(1-k,3)));f.m.scale.set(s,f.ring?1:s*.85,s),f.m.material.opacity=f.o*(1-k),f.ring||(f.m.position.y+=t*(f.r>10?1.6:.5))}}function Cbc(){let v=Cb.v,P=Cb.p>0&&Cb.o===C&&C.alive&&H.cl;if(Cb.sh>0){let s=Cb.sh*Cb.sh*.16;GA.position.x+=(q()-.5)*s,GA.position.y+=(q()-.5)*s,GA.position.z+=(q()-.5)*s,GA.rotation.z+=(q()-.5)*s*.25}if(!v||!(v.visible=P))return;a2.forEach(u=>u.visible=!1);let d=Math.max(0,Cb.p-3.4)/.6,u=Math.max(0,1-Cb.p/.3),y=-d*d*.5-u*.4,k=Cb.key||0,h=Math.sin(Math.min(1,Math.max(0,Cb.tp)/.42)*Math.PI);r0.position.set(0,0,0),r0.rotation.set(0,0,0);v.b.position.set(0,-.19+y,-.62),v.R.position.set(-.052+(k%3)*.039,.185+h*.04,.14+(k/3|0)*.039),v.b.led.visible=Cb.tp>.3,v.b.lcd("*".repeat(Math.min(7,1+(Cb.p/.5|0)))),lA("cross").style.visibility="hidden"}function Cbh(){let e=lA("bomb"),h=H.inv&&H.on?invHint():"";if(H.cl&&H.on&&!H.over&&C.alive&&!(H.re>0||H.rb>0))Cb.o===C?h=Cb.p>0?mixT("Planting the bomb\u2026")+' <small>'+mixT(Ctp?"Tap to cancel":"E to cancel")+'</small><i><i style="width:'+Math.min(100,Cb.p*25).toFixed(0)+'%"></i></i>':Cbz(C)>=0?(Ctp?mixT("PLANT THE BOMB"):mixT("Press <kbd>E</kbd> to plant the bomb")):"<small>"+mixT("You have the bomb · take it to A or B")+"</small>":Cb.s==3&&C.team==0&&(h="<small>"+mixT("The bomb was dropped · pick it up")+"</small>");h!==Cb.h&&(Cb.h=h,e.innerHTML=h)}function Cbm(t,A,e){if(!H.cl)return;let f=(x,z)=>[(x+A)*e,(z+A)*e];t.textAlign="center",t.font="bold 11px Verdana";dA.bs.forEach(([x,z,h],i)=>{let[a,b]=f(x,z),w=Math.max(6,h*e);t.fillStyle="#e24b3acc",t.fillRect(a-w,b-w,2*w,2*w),t.strokeStyle="#ffb43a",t.strokeRect(a-w,b-w,2*w,2*w),t.fillStyle="#fff",t.fillText(mixT("AB")[i],a,b+4)});let k=Cb.s==1?Cb.o:Cb;if(Cb.s==2||(Cb.s==1&&k!==C||Cb.s==3)&&(C.spec||C.team==0)){let[a,b]=f(k.x,k.z);Cb.s==1||performance.now()%600<400?(t.fillStyle="#ff2a1a",t.strokeStyle="#fff",t.fillRect(a-3,b-3,6,6),t.strokeRect(a-3,b-3,6,6)):0}}function Cbj(x,y,z,a,b){for(let i=0;i<12;i++){let w=q()*6.283,r=a+q()*(b-a),X=x+Math.cos(w)*r,Z=z+Math.sin(w)*r;if(Math.abs(X)>dA.S-2||Math.abs(Z)>dA.S-2)continue;let p=Se({x:X,y,z:Z});if(PA(p.x-x,p.z-z)<b+3)return p}return Se({x,y,z})}function Cbg(t){let g=(p,k="bomb")=>({k,pr:6,x:p.x,y:p.y||0,z:p.z});if(Cb.s==1&&Cb.o===t){let[x,z,h]=dA.bs[Cb.k];(!t.bs||t.bs.k!=Cb.k)&&(t.bs={k:Cb.k,...Se({x:x+(q()-.5)*(h-1.5),y:dA.gy||0,z:z+(q()-.5)*(h-1.5)})});return g(t.bs)}if(Cb.s==3&&t.team==0){let d=PA(t.x-Cb.x,t.z-Cb.z);return UA.filter(u=>u!==t&&!u.dead&&u.team==0&&PA(u.x-Cb.x,u.z-Cb.z)<d).length<2?g(Cb):null}if(Cb.s==2&&H.t<6.5&&PA(t.x-Cb.x,t.z-Cb.z)<Cbrr+4){let b=t.gl&&t.gl.k=="run"?t.gl:null,m=1e9;if(!b)for(let i=0;i<14;i++){let p=De(),d=PA(p.x-t.x,p.z-t.z);PA(p.x-Cb.x,p.z-Cb.z)>Cbrr+3&&d<m&&(m=d,b=p)}return b&&g(b,"run")}return null}function Cba(t){let a=p=>{t.route=null;return{k:"def",pr:1,x:p.x,y:p.y||0,z:p.z}},r=t.id%4,c=Cb.s==2?Cb:Cb.o===C&&C;if(Cb.s==2)return H.t<6.5?null:t.team==1?a(Cbj(Cb.x,Cb.y,Cb.z,0,5)):a(Cbj(Cb.x,Cb.y,Cb.z,4,12));if(t.team==0)return r==3?null:c?a(Cbj(c.x,c.y,c.z,3,9)):a(Cbj(dA.bs[Cb.k][0],dA.gy||0,dA.bs[Cb.k][1],2,12));let s=dA.bs[Cbts(t)%2];return a(Cbj(s[0],dA.gy||0,s[1],2,11))}function Cby(t,r){return Cb.s==2||PA(r.x-t.x,r.z-t.z)<(t.team?14:18)||t.team==1&&dA.bs.some((s,i)=>(i==Cbts(t)%2||Cbts(t)%4>1)&&PA(r.x-s[0],r.z-s[1])<16)}function Cbts(t){return UA.filter(u=>u.team==1).indexOf(t)}function Cbo2(g,o){let G=o.g,k=G.up.children.includes(G.bodyMesh)?0:G.f.hip,y=G.o?.46:(G.f.sy||.5)*.62,z=Cbbk(G.bodyMesh.geometry,y+k),A=G.arM&&G.arM[0];A&&A.visible&&(z=Math.max(z,Cbbk(A.geometry,y))),g.nohit=!0,g.parent!==G.turn&&G.turn.add(g),g.position.set(0,y,z-.01),g.rotation.set(Math.PI/2,0,0)}function Cbbk(e,y){if(e.bk!=null)return e.bk;let p=e.attributes.position,I=e.index,z=0,n=I?I.count:p.count,v=i=>{i=I?I.getX(i):i;return[p.getX(i),p.getY(i),p.getZ(i)]};for(let i=0;i<n;i+=3){let[a,b,c]=[v(i),v(i+1),v(i+2)],d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(d)for(let X of[-.1,0,.1])for(let Y of[y-.13,y,y+.13]){let s=((b[1]-c[1])*(X-c[0])+(c[0]-b[0])*(Y-c[1]))/d,t=((c[1]-a[1])*(X-c[0])+(a[0]-c[0])*(Y-c[1]))/d;s>=0&&t>=0&&s+t<=1&&(z=Math.max(z,s*a[2]+t*b[2]+(1-s-t)*c[2]))}}return e.bk=z}function Cic(k){return Cic[k]??=k=="B"?(b=>(b.rotation.set(0,Math.PI/2,1.1,"ZYX"),v6(b,1.9)))(Cbo.vg.clone()):v6(b0(k))}function Cgu(){let h="",r=(k,n,m,on,c)=>h+='<div class="'+(on?"on":"")+'"><kbd>'+mixK(k)+"</kbd><img src="+JSON.stringify(m)+' alt=""><span>'+n+"</span>"+(c>1?"<em>×"+c+"</em>":"")+"</div>",f=(t,g)=>f9.find(e=>e.t==t&&(g==null||(t=="w"?e.w:e.g)==g));if(H.on&&!H.over&&C.alive&&!C.spec){(H.gg?[["Now",Cgl[C.lv]],["Next",Cgl[C.lv+1]]]:[[1,v8()],[2,Csa()],[3,2]]).forEach(([k,w])=>{if(w==null||!H.gg&&!x1[w])return;let e=f("w",w);r(k,Cgn(w)+(H.gg&&k=="Now"&&C.lv<Cgl.length-1?" "+C.lk+"/"+Cgk:""),e?e.img:Cic(w),gA==w&&!U1)});[5,6,7].forEach(g=>l2[g]>0&&r(g,mixT(["Frag","Flash","Smoke"][g-5]),f("g",g).img,U1==g,l2[g]));D2>0&&r("H",mixT("Medkit"),f("k").img,!1,D2);H.cl&&Cb.s==1&&Cb.o===C&&Cbo.vg&&r("E",mixT("Bomb"),Cic("B"),Cb.p>0||Cbz(C)>=0)}h!==Cgu.h&&(Cgu.h=h,lA("guns").innerHTML=h)}function Cbo1(o,t){if((Cb.rp=(Cb.rp||0)-t)<=0&&(!o.wp.length||!o.gl||o.gl.k!="bomb")){let e=Cbg(o);Cb.rp=.7;if(!e)return;o.wp=It(o.x,o.z,e.x,e.z,0,o.y,e.y)||[],o.gl=e}o.cvT=0,o.hid=!1,o.det=o.wp.length?.5:0}function Cbv(t,A){if(!(H.cl&&Cb.p>0&&Cb.o===t))return!1;t.scan-=A,t.tg=null;if(!t.net&&Cb.p<2.5&&(t.hurtT>2.3||t.scan<=0&&(t.scan=.25,[C,...UA].some(w=>w.team==1&&!(w===C?!C.alive:w.dead)&&PA(w.x-t.x,w.z-t.z)<12&&z5(t,t.y+1.2,w,w.y+1.4))))){Cb.p=0,Cb.cd=F1+1.5,t.scan=0;return!1}t.hurtT-=A,t.stuck=t.wdT=t.idT=0,t.ch+=(1-t.ch)*Math.min(1,A*8),t.yaw+=Cwr(Cb.ry-t.yaw)*Math.min(1,A*10);let g=t.g,u=t.ch,m=.3*u*g.f.hip/f1.hip,k=Math.sin(Cb.p*15)*.05;g.lg.forEach((l,i)=>(l.rotation.x=(i?.5:1.25)*u,l.position.y=g.f.hip-m)),g.kn[0].rotation.x=-1.6*u,g.kn[1].rotation.x=-1.9*u,g.up.position.y=g.f.hip-m,g.up.rotation.set(-.6*u,0,0),lookPose(g,t.look=0),g.guns.forEach(w=>w.visible=!1),g.hm.visible=!1,Ii(g.arm2,.12,.02+k,-.5),Ii(g.arm,-.12,.02-k,-.5),g.position.set(t.x,t.y,t.z),g.rotation.y=t.yaw;return!0}function Cbq(){let c=p9==2;c&&(Cld(Cbo),B8[d9].bs||(d9=2)),document.querySelectorAll("#maps .card").forEach(e=>{let v=e.dataset.v;e.classList.toggle("off",c&&!B8[v].bs),e.classList.toggle("sel",v==d9)}),c&&B8[d9].bin&&Cld(B8[d9])}var Cgl=[5,0,8,9,7,4,6,3,10,11,1,2],Cgk=3;function Cgn(w){return(f9.find(e=>e.t=="w"&&e.w==w)||{n:w==1?mixT("Pistol"):mixT("Katana")}).n}function Cgr(t){return(H.gg?(t.lv|0)*1e3:0)+(t.kills||0)}function Cgw(t){let w=Cgl[t.lv|0];if(t===C){H.shopT=0,x1=x1.map((v,i)=>i==w),zA[w].mag&&(zA[w].ammo=zA[w].mag),S1=0,U1=0,_0=.3,c2(w),r9=w;return}Object.assign(t,{own:l0.map((e,i)=>i==w),am:l0.map(e=>e.m),rs:l0.map(e=>e.m),gr:{5:0,6:0,7:0},kits:0,ar:0,pref:w,w,nw:w,swT:.4,rlT:0}),Cws(t.g,0)}function Cgd(){if(!H.gg||!H.on||H.over)return;for(let t of netRole==2?[]:[C,...UA]){if(t.gn){let n=t.gn,L=Cgl.length-1;t.gn=0;if(t.lv>=L){H.gw=t,Ri();return}if((t.lk+=n)<Cgk)continue;t.lk-=Cgk,t.lv++,(t===C?C.alive:!t.dead)&&Cgw(t);t===C&&(I0(mixT("Level {0}: {1}",t.lv+1,Cgn(Cgl[t.lv]))),[660,880,1100].forEach((f,i)=>setTimeout(()=>_A(f,.09,"triangle",.16),i*70)));t.lv==L&&(I0(mixT(t===C?"{0} need one katana kill to win":"{0} needs one katana kill to win",Cntg(t)),1),_A(300,.5,"sawtooth",.12,600))}t!==C&&(t.rs[t.w]=l0[t.w].m)}let z=zA[gA];z.mag&&(z.res=z.mag)}var Ctp=!!window.mixTouch,Chc={},Cps="",Cpq=Math.min(window.devicePixelRatio||1,2),Cpt=0,Cpn=0,Cpl=0,Cpo=0;function Chs(k,h){Chc[k]!==h&&(Chc[k]=h,lA(k).innerHTML=h)}function Clk(x,y){if(!Z1)return;let A=.0022*LA.sens/100*(GA.fov/75);C.yaw-=x*A,C.pitch=Math.max(-1.5,Math.min(1.5,C.pitch-y*A))}function Cstp(){let r=R0(),s=(r?"dead ":"")+(r&&(!wA.t||wA.mode==2)?"fly ":"")+(H.gg?"gg ":H.os?"os ":H.inv?"inv ":"")+(U1?"throw":"");s!==Cps&&(Cps=s,document.body.dataset.play=s,dispatchEvent(new Event("mixstate")))}function Cpx(d){if(!Ctp||Cpn<0||d>=.05)return;if(Cpt+=d,++Cpn<90)return;let a=Cpt/Cpn;Cpt=Cpn=0;if(Cpl){let l=Cpl;Cpl=0;if(a>l*.93){Cpq=Cpo,R2.setPixelRatio(Cpq),Cpn=-1;return}}a>.0195&&Cpq>.8&&(Cpl=a,Cpo=Cpq,Cpq=Math.max(.8,Cpq*.8),R2.setPixelRatio(Cpq))}function Cmg(){let G=new Map,T=new Map,v=new x;B2.children.slice().forEach(m=>{if(!m.isMesh||m.isInstancedMesh||m.children.length)return;let e=m.geometry,M=[].concat(m.material),p=e.attributes.position,n=e.attributes.normal,u=e.attributes.uv,I=e.index;if(!n||!u||M.some(t=>!(t instanceof L1)||t.transparent||t.vertexColors||!t.map||t.map.rotation))return;m.updateMatrix();(M.length>1?e.groups:[{start:0,count:I?I.count:p.count,materialIndex:0}]).forEach(r=>{let t=M[r.materialIndex],i=t.map.image;T.has(i)||T.set(i,T.size);let k=[T.get(i),t.color.getHex(),t.side,t.flatShading,t.alphaTest,t.polygonOffset].join(),g=G.get(k);g||G.set(k,g={t,p:[],n:[],u:[]});for(let j=r.start;j<r.start+r.count;j++){let q=I?I.getX(j):j,a=t.map;v.fromBufferAttribute(p,q).applyMatrix4(m.matrix),g.p.push(v.x,v.y,v.z),v.fromBufferAttribute(n,q).divide(m.scale).applyQuaternion(m.quaternion).normalize(),g.n.push(v.x,v.y,v.z),g.u.push(u.getX(q)*a.repeat.x+a.offset.x,u.getY(q)*a.repeat.y+a.offset.y)}}),B2.remove(m)});G.forEach(g=>{let e=new YA,t=g.t.clone();t.map=g.t.map.clone(),t.map.repeat.set(1,1),t.map.offset.set(0,0),t.map.needsUpdate=!0;e.setAttribute("position",new VA(new Float32Array(g.p),3)),e.setAttribute("normal",new VA(new Float32Array(g.n),3)),e.setAttribute("uv",new VA(new Float32Array(g.u),2)),B2.add(new OA(e,t))})}Ctp&&(LA.aa=!0);window.mixInput={get keys(){return I1},look:Clk};B8.push({sky:0x17130c,fog:0x17130c,floor:0x2a221a,walls:[],crates:[],doors:[],labels:[],bin:"maps/museum.bin",pic:"maps/museum.png",far:160,cl:17.5,bs:[[.7,20,3.2],[12.5,7.8,2.6]],...{"S":27,"gy":8,"sp":[[-19.28,-9.52,-17.92,-12.8],[10,19.44,-22.72,-15.84]],"vx":{"u":0.15,"r":3,"nx":279,"nz":342,"W":41.85,"D":51.3,"NX":93,"NZ":114}}});function ji(t){B2&&KA.remove(B2),B2=new e1,Z5.length=X5.length=0,KA.add(B2),a0.length=0,K5=!1,dA=B8[t];let A=dA.S;if(KA.background.setHex(dA.sky),KA.fog.color.setHex(dA.fog),KA.fog.near=A,KA.fog.far=A*2.6,dA.hf){a8=dA.bin?1.3:.95,dA.bin?Ctb():kl(),Ci(),Mi();return}if(dA.vx){a8=1.3,Cxb();return}if(dA.sk){Csb(),Ci(),Mi();return}if(dA.rc){Clb(),Ci(),Mi();return}if(dA.war){warMap(),Ci(),Mi();return}let e=new OA(new he(2*A+10,2*A+10),new L1({map:Wi("grass",(2*A+10)/5,(2*A+10)/5)}));e.rotation.x=-Math.PI/2,B2.add(e),[[0,-A-.5,2*A+2,1],[0,A+.5,2*A+2,1],[-A-.5,0,1,2*A+2],[A+.5,0,1,2*A+2]].forEach(([n,i,r,s])=>q3(n,i,r,s,7,yi)),dA.walls.forEach(([n,i,r,s,o])=>q3(n,i,r,s,o,n%2?Pl:yi)),dA.crates.forEach(([n,i,r,s,o])=>q3(n,i,r,s,o,R5)),dA.doors.forEach(([n,i,r,s,o])=>q3(n,i,r,s,o,G5)),dA.labels.forEach(([n,i,r])=>Rl(n,i,r)),Dl(A),Cmg(),Sl(),Ci(),Mi()}ji(0);function h0(t,A,e=.6,y){if(dA.vx)return e>=1||!w1.g[Cxz(t,A,y,0)];return dA.hf?Xi(t,A,e)&&(!w1||w1.hf!==dA.hf||!w1.g[Zi(t,A)]):!q5(t-e,t+e,A-e,A+e,n=>n.top>.5&&t>n.x0-e&&t<n.x1+e&&A>n.z0-e&&A<n.z1+e)}function De(){if(dA.vx)return Cxd(w1.fl);for(let t=0;t<40;t++){let A=(q()*2-1)*(dA.S-3),e=(q()*2-1)*(dA.S-3);if(h0(A,e,1)&&(!dA.rc||!w1.g[Zi(A,e)]))return{x:A,z:e}}return{x:0,z:dA.S-8}}var Ft=(t,A,e,n,h=e+1.35)=>q5(t-n,t+n,A-n,A+n,i=>e<(n>.35&&i.hi||i.top)-.1&&!(i.b>=h)&&t>i.x0-n&&t<i.x1+n&&A>i.z0-n&&A<i.z1+n);function Ki(t,A,e,n){let i=dA.hf&&t!==C?t.y+a8:t.y+(dA.vx?t!==C?1.3:t.vy?0:.4:dA.bin&&dA.hf&&!t.vy?.4:0),h=t.y+1.75;Cxk(t,t.x+A,t.z,i,n,h)||(t.x+=A),Cxk(t,t.x,t.z+e,i,n,h)||(t.z+=e)}function c8(t,A,e){let n=0,r=dA.vx?Cxr:.3;return q5(t-r,t+r,A-r,A+r,i=>(t>i.x0-r&&t<i.x1+r&&A>i.z0-r&&A<i.z1+r&&i.top<=e+(dA.vx||dA.bin&&dA.hf?.5:.15)&&(n=Math.max(n,i.top)),!1)),n}function qi(t,A,e,n,i,r,s,o){let a=0,c=1e9,l=[t.x,t.y,t.z],h=[A.x,A.y,A.z],f=[e,i,s],u=[n,r,o];for(let p=0;p<3;p++)if(Math.abs(h[p])<1e-9){if(l[p]<f[p]||l[p]>u[p])return-1}else{let m=(f[p]-l[p])/h[p],B=(u[p]-l[p])/h[p];if(m>B&&([m,B]=[B,m]),a=Math.max(a,m),c=Math.min(c,B),a>c)return-1}return a}var _t=[];function Ut(t,A,e,n){let i=e;{let{n:r,o:s,c:o}=j5,a=t.x+s,c=t.z+s,l=A.x>0?1:-1,h=A.z>0?1:-1,f=Math.abs(A.x)<1e-9?1e9:I2/Math.abs(A.x),u=Math.abs(A.z)<1e-9?1e9:I2/Math.abs(A.z),p=Math.floor(a/I2),m=Math.floor(c/I2),B=Math.abs(A.x)<1e-9?1e9:((A.x>0?p+1:p)*I2-a)/A.x,g=Math.abs(A.z)<1e-9?1e9:((A.z>0?m+1:m)*I2-c)/A.z,d=0;for(let w=0;w<4*r&&d<i;w++){if(p>=0&&m>=0&&p<r&&m<r)for(let y of o[m*r+p]){if(y.soft)continue;let M=qi(t,A,y.x0,y.x1,y.b||0,y.top,y.z0,y.z1);M>=0&&M<i&&(i=M)}else if(p<0&&l<0||p>=r&&l>0||m<0&&h<0||m>=r&&h>0)break;B<g?(d=B,B+=f,p+=l):(d=g,g+=u,m+=h)}}if(A.y<0){let r=-t.y/A.y;r>0&&r<i&&(i=r)}else if(dA.cl&&A.y>0){let r=(dA.cl-t.y)/A.y;r>0&&r<i&&(i=r)}if(!n)for(let r of _t){let s=r.x-t.x,o=r.y-t.y,a=r.z-t.z,c=s*A.x+o*A.y+a*A.z,l=s*s+o*o+a*a-c*c;if(c>0&&l<r.r*r.r){let h=Math.max(0,c-Math.sqrt(r.r*r.r-l));h<i&&(i=h)}}return i}var SA,l8;function Caw(){let a=document.hidden||!document.hasFocus();a&&Z1&&document.exitPointerLock(),SA&&(a?SA.suspend():SA.resume())}document.addEventListener("visibilitychange",Caw);addEventListener("focus",Caw);addEventListener("blur",()=>setTimeout(Caw,200));addEventListener("pointerdown",()=>SA&&SA.resume(),!0);function D0(){if(SA&&SA.state=="suspended"&&SA.resume(),!SA){SA=new(window.AudioContext||window.webkitAudioContext),l8=SA.createBuffer(1,SA.sampleRate*.3,SA.sampleRate);let t=l8.getChannelData(0);for(let A=0;A<t.length;A++)t[A]=q()*2-1}}function u1(t,A,e,n){if(t*=(window.mixMuted?0:LA.vol/100),!SA||t<.02)return;let i=SA.createBufferSource();i.buffer=l8;let r=SA.createBiquadFilter();r.type=n||"lowpass",r.frequency.value=e;let s=SA.createGain();s.gain.setValueAtTime(t,SA.currentTime),s.gain.exponentialRampToValueAtTime(.001,SA.currentTime+A),i.connect(r),r.connect(s),s.connect(SA.destination),i.start()}function _A(t,A,e,n,i){if(n*=(window.mixMuted?0:LA.vol/100),!SA||n<.01)return;let r=SA.createOscillator(),s=SA.createGain(),o=SA.currentTime;r.type=e||"sine",r.frequency.setValueAtTime(t,o),i&&r.frequency.exponentialRampToValueAtTime(i,o+A),s.gain.setValueAtTime(n,o),s.gain.exponentialRampToValueAtTime(.001,o+A),r.connect(s),s.connect(SA.destination),r.start(o),r.stop(o+A+.02)}function h8(t,A){t==8?(u1(.4*A,.11,2800),u1(.2*A,.28,560),_A(135,.09,"square",.1*A,55)):t==9?(u1(.55*A,.18,1900),u1(.25*A,.4,420),_A(105,.16,"square",.16*A,42)):t==10?(u1(.7*A,.2,2e3),u1(.35*A,.5,400),_A(110,.2,"square",.2*A,40)):t==11?(u1(.65*A,.14,2700),u1(.28*A,.35,520),_A(150,.13,"square",.15*A,55)):t==6?(u1(.7*A,.35,1300),u1(.25*A,.7,350),_A(90,.3,"sine",.4*A,35)):t==7?(u1(.26*A,.06,2600),u1(.12*A,.12,600),_A(140,.04,"square",.06*A,60)):t==0?(u1(.4*A,.12,2400),u1(.2*A,.3,500),_A(120,.1,"square",.1*A,50)):t==1?(u1(.5*A,.09,4200,"bandpass"),u1(.15*A,.2,900),_A(260,.06,"square",.08*A,90)):t==2?u1(.18*A,.18,2200,"bandpass"):t==5?(u1(.3*A,.08,3200),u1(.15*A,.18,700),_A(170,.05,"square",.07*A,70)):t==4?(u1(.8*A,.28,1500),u1(.4*A,.55,380),_A(95,.3,"square",.3*A,38),setTimeout(()=>{_A(180,.05,"square",.1*A,120),u1(.12*A,.06,1800,"bandpass")},380)):(u1(.9*A,.5,1e3),u1(.3*A,1,300),_A(75,.45,"sine",.5*A,30))}function Yl(t){[[0,300],[.4,180],[.8,420]].forEach(([A,e])=>setTimeout(()=>{_A(e,.05,"square",.12),u1(.1,.04,2500)},A*t*1e3))}function A9(t){_A(220,.4,"sawtooth",.14*t,60),u1(.25*t,.3,500)}function zl(t){let A={win:[[523,0],[659,150],[784,300],[1047,450],[784,700],[1047,850]],lose:[[392,0],[349,300],[311,600],[220,900]],draw:[[440,0],[440,300]]}[t],e=t=="lose";A.forEach(([n,i])=>setTimeout(()=>_A(n,e?.5:.35,e?"sawtooth":"triangle",.2,e?n*.9:0),i))}var H1=null,L5=!1,Ti=0;
/* ---------- menu music ----------
 * public/music/menu.m4a, streamed after the first click. It goes on where it stopped.
 */
const MUSIC_LEVEL = .4, MUSIC_START = 1.4, MUSIC_END = 178.5; // seconds: the file is silent before and after
let musicFile = null;
function musicOpen() {
  if (musicFile) return musicFile;
  const audio = musicFile = new Audio("music/menu.m4a");
  audio.loop = true;
  audio.currentTime = MUSIC_START;
  audio.volumeNode = SA.createGain();
  SA.createMediaElementSource(audio).connect(audio.volumeNode);
  SA.addEventListener("statechange", musicPlay); // the sound sleeps while the player is in another tab
  return audio;
}
function musicPlay() {
  if (H1 && SA.state === "running") musicFile.play().catch(() => {});
  else musicFile.pause();
}
/** Ten times a second while the music plays: follows the volume setting and starts the song again. */
function Jl() {
  if (!H1) return;
  musicFile.volumeNode.gain.value = (window.mixMuted?0:LA.vol/100);
  if (musicFile.currentTime > MUSIC_END) musicFile.currentTime = MUSIC_START;
}
/** As early as the browser allows: right away, or with the first click, tap or key anywhere on the page. */
function musicStart() {
  if (document.hidden) return;
  D0(); E8();
}
function E8(){if(!SA||H1||Z1||L5||lA("s-shop").style.display=="flex")return;let t=SA.createGain(),A=SA.createGain();A.gain.value=MUSIC_LEVEL,t.gain.setValueAtTime(0,SA.currentTime),t.gain.linearRampToValueAtTime(1,SA.currentTime+1.5),A.connect(t),t.connect(SA.destination),musicOpen().volumeNode.disconnect(),musicFile.volumeNode.connect(A),H1={g:t,iv:setInterval(Jl,100)},Jl(),musicPlay()}function Lt(){if(!H1)return;let t=H1;H1=null,clearInterval(t.iv),t.g.gain.cancelScheduledValues(SA.currentTime),t.g.gain.setValueAtTime(t.g.gain.value,SA.currentTime),t.g.gain.linearRampToValueAtTime(0,SA.currentTime+.5),setTimeout(()=>{t.g.disconnect(),H1||musicFile.pause()},700)}var t8=[];function vt(t){if(!t.c){let e=new Float32Array(t.p.length),n=new Float32Array(t.t.length);t.p.forEach((o,a)=>e[a]=o*1e-4),t.t.forEach((o,a)=>n[a]=o*1e-4);let i=o=>{let a=new YA;return a.setAttribute("position",new VA(e,3)),a.setAttribute("uv",new VA(n,2)),a.setIndex(o),a.computeVertexNormals(),a.computeBoundingBox(),a},r=t.px||Uint8Array.from(atob(t.tex),o=>o.charCodeAt(0)),s=new K2(r,t.w||32,t.h||32,R1);s.magFilter=s.minFilter=m1,s.needsUpdate=!0,t.c={body:i(t.b),mag:t.m?i(t.m):null,slide:t.s?i(t.s):null,mat:new L1({map:s,side:e0,alphaTest:t.at||0})}}let A=new e1;return A.add(new OA(t.c.body,t.c.mat)),A.bb=t.c.body.boundingBox.clone(),t.c.mag&&(A.mag=new OA(t.c.mag,t.c.mat),A.add(A.mag),A.bb.union(t.c.mag.boundingBox)),t.c.slide&&(A.slide=new OA(t.c.slide,t.c.mat),A.add(A.slide),A.bb.union(t.c.slide.boundingBox)),A}var Ie=.05,Zl=new Y1(Ie,Ie,Ie),Xl=new L1;function Pi(t){let A=[];for(let[r,s]of t.m){let[o,a,c]=r.split(",").map(Number);[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].some(([l,h,f])=>!t.m.has(o+l+","+(a+h)+","+(c+f)))&&A.push([o,a,c,s])}let e=new ue(Zl,Xl,A.length),n=new uA,i=new cA;return A.forEach((r,s)=>{n.makeTranslation((r[0]+.5)*Ie,r[1]*Ie,r[2]*Ie),e.setMatrixAt(s,n),e.setColorAt(s,i.setHex(r[3]).multiplyScalar(.9+q()*.16))}),e.frustumCulled=!1,e}function b0(t){if(gunMakers[t])return gunModel(t);let A=Si(),e=Si();if(t==0)A.f(-1,-1,-6,0,1,2,2829099),A.f(-1,2,-6,0,2,-1,3947580),A.f(-1,2,-3,0,3,-2,1710618),A.f(-1,-1,-14,0,1,-7,9132587),A.f(-1,-2,-13,0,-2,-8,6962972),A.f(-1,2,-13,0,2,-8,9080725),A.f(-1,0,-19,0,1,-15,1710618),A.f(-1,2,-16,0,3,-15,2829099),A.f(-1,2,-19,0,4,-19,1710618),A.f(-1,-1,-20,0,2,-20,1710618),A.f(-1,-2,3,0,0,3,9132587),A.f(-1,-3,4,0,0,4,9132587),A.f(-1,-4,5,0,-1,5,1710618),A.f(-1,-3,-1,0,-2,0,6962972),A.f(-1,-5,0,0,-4,1,6962972),A.f(-1,-6,0,0,-6,1,6962972),A.f(-1,-3,-5,0,-3,-2,2829099),A.f(-1,-2,-5,0,-2,-5,2829099),A.f(1,0,-4,1,0,-3,9080725),A.f(1,-1,-2,1,-1,-2,14200896),A.f(-1,0,-9,-1,0,-9,14200896),e.f(-1,-2,-8,0,-3,-5,3813414),e.f(-1,-4,-9,0,-5,-6,4864556),e.f(-1,-6,-10,0,-6,-7,3813414);else if(t==1)A.f(-1,0,-6,0,1,0,4868690),A.f(-1,2,-5,0,2,-1,6974066),A.f(-1,2,-6,0,2,-6,15658734),A.f(-1,2,0,0,2,0,15658734),A.f(-1,0,-2,0,1,-2,2763312),A.f(-1,0,0,0,1,0,2763312),A.f(-1,-1,-5,0,-1,-1,3355450),A.f(-1,-2,-5,0,-2,-3,3355450),A.f(-1,2,1,0,2,1,1710618),e.f(-1,-2,-2,0,-3,0,6965802),e.f(-1,-4,-1,0,-4,1,6965802),e.f(-1,-5,-1,0,-5,1,7829367);else if(t==2)A.f(0,0,-6,0,2,-2,13620184),A.f(0,1,-8,0,2,-7,13620184),A.f(0,2,-9,0,2,-9,13620184),A.f(0,0,-6,0,0,-2,15659508),A.f(0,2,-9,0,2,-2,9080725),A.f(0,1,-6,0,1,-3,11580858),A.f(-2,-1,-1,1,1,-1,3815994),A.f(-1,-1,0,0,0,3,5913116),A.f(-1,-1,1,0,0,1,3810320),A.f(-1,-1,3,0,0,3,3810320),A.f(-1,-1,4,0,0,4,14200896);else{A.f(-1,-1,-10,0,1,3,4868666),A.f(-1,-3,0,0,0,4,3815980),A.f(-1,1,3,0,1,4,2829099),A.f(-1,-3,5,0,0,5,2829099),A.f(-1,-4,0,0,-2,1,3815980),A.f(-1,-2,-18,0,1,-11,3815980),A.f(-1,0,-27,0,1,-19,2236962),A.f(-1,-1,-27,0,2,-25,3355443),A.f(-2,-4,-16,-2,-2,-15,3355443),A.f(1,-4,-16,1,-2,-15,3355443),A.f(-1,-3,-16,0,-3,-15,3355443),A.f(-1,2,-9,0,2,-8,3355443),A.f(-1,2,-5,0,2,-4,3355443);for(let f=-12;f<=-4;f++)A.f(-1,3,f,0,3,f,1381658),A.f(-2,4,f,1,4,f,1381658),A.f(-1,5,f,0,5,f,1381658);for(let f=-15;f<=-13;f++)A.f(-1,2,f,0,2,f,1381658),A.f(-2,3,f,1,3,f,1381658),A.f(-3,4,f,2,4,f,1381658),A.f(-2,5,f,1,5,f,1381658),A.f(-1,6,f,0,6,f,1381658);A.f(-2,3,-15,1,5,-15,4881072),A.f(-1,4,-3,0,4,-3,1381658),A.f(-1,4,-2,0,4,-2,4881072),A.f(1,0,-6,2,0,-6,7829367),A.f(3,-1,-7,3,1,-5,5592405),e.f(-1,-4,-9,0,-2,-6,2236962)}let n=new e1;n.add(Pi(A)),e.m.size&&(n.mag=Pi(e),n.add(n.mag));let i=x;return n.bb=[new h1(new i(-.12,-.32,-1.05),new i(.12,.2,.3)),new h1(new i(-.1,-.28,-.35),new i(.1,.12,.1)),new h1(new i(-.12,-.1,-.5),new i(.12,.12,.25)),new h1(new i(-.18,-.25,-1.4),new i(.18,.32,.3))][t],n}var e9=[-1.45,-.8,0,-1.95,-1.3,-1.05,-1.75,-1.42,-1.57,-1.33,-1,-.92],jl=new Y1(.03,.03,1.4),Kl=new d2({color:16773296});function t9(t,A){let e=t.distanceTo(A);if(e<2)return;let n=new OA(jl,Kl);n.position.copy(t),n.lookAt(A),KA.add(n),t8.push({l:n,a:t.clone(),b:A.clone(),t:0,d:e})}var n8=[],ql=new Y1(1,1,1),_i={};function V1(t,A,e,n,i,r,s,o){let a=n+(o?"s":""),c=_i[a]||(_i[a]=new d2({color:n,transparent:!!o,opacity:o?.35:1,depthWrite:!1}));for(let l=0;l<e;l++){let h=new OA(ql,c),f=r*(.6+q()*.8);h.position.copy(t),h.scale.setScalar(f),KA.add(h),n8.push({m:h,v:new x(A.x*i+(q()-.5)*i*.6,A.y*i+(q()-.5)*i*.6+(o?.6:0),A.z*i+(q()-.5)*i*.6),t:s*(.6+q()*.6),l:s,s:f,g:o?0:9})}}function I0(t,h){let A=document.createElement("div");h?A.innerHTML=t:A.textContent=t,lA("feed").prepend(A),setTimeout(()=>A.remove(),3500)}var bi=1.6,C={team:0,x:0,y:0,z:34,vy:0,yaw:0,pitch:0,hp:100,alive:!0,kills:0,deaths:0,rt:0},zA=[{n:mixT("AK-47"),mag:30,res:90,rl:2.2},{n:mixT("PISTOL"),mag:12,res:48,rl:1.4},{n:mixT("KATANA")},{n:mixT("AWM"),mag:5,res:20,rl:2.2},{n:mixT("SHOTGUN"),mag:8,res:32,rl:2.6},{n:mixT("UZI PRO"),mag:30,res:90,rl:1.9},{n:mixT("SNIPER RIFLE"),mag:10,res:30,rl:2.4},{n:mixT("MINIGUN"),mag:100,res:200,rl:3.6},{n:mixT("MS-30"),mag:30,res:90,rl:2.1},{n:mixT("KELTEC RFB"),mag:20,res:60,rl:2.4},{n:mixT("THUNDER"),mag:6,res:24,rl:2.3},{n:mixT("DESERT EAGLE"),mag:7,res:28,rl:1.7}];function $i(){zA.forEach(t=>{t.ammo=t.mag,t.res=0})}$i();var P0=0,_e=0,b5=0,U1=0,x1=[!1,!0,!0,!1,!1,!1,!1,!1,!1,!1,!1,!1],wA={mode:0,pm:0,t:null,fx:0,fy:0,fz:0},gA=0,_0=0,S1=0,be=0,m2=0,Fe=!1,w8=!1,Mt=0,S0=0,Ct=0,Tt=0,H5=0,Z1=!1,I1={};function x8(t){return new L1({color:t})}function O1(t,A,e,n,i,r,s,o){let a=new OA(new Y1(A,e,n),x8(i));return a.position.set(r,s,o),t.add(a),a}var r0=new e1;GA.add(r0);/* ---------- own hands ----------
 * The hands in the own view are the arms of the chosen character, the same models the others see.
 * A6 = all hands of the view; the hand is at the origin and the arm goes back (+z).
 */
let handKey = "";
const handArms = {};
/** Hazmat: the triangles of one arm out of the skinned model. */
function handArm(left) {
  const G = Cgt("haz");
  G.inv || KA.remove(Cbd(1, 1));
  return handArms[left] ??= (() => {
    const bones = left ? [1, 3] : [2, 4], { attributes: at } = G.g[0], J = at.skinIndex.array, W = at.skinWeight.array;
    const main = (v) => J[v * 4 + [0, 1, 2, 3].reduce((a, k) => (W[v * 4 + k] > W[v * 4 + a] ? k : a), 0)];
    const index = [], geo = new YA;
    for (const { index: { array } } of G.g) for (let i = 0; i < array.length; i += 3) {
      const t = [array[i], array[i + 1], array[i + 2]];
      t.every((v) => bones.includes(main(v))) && index.push(...t);
    }
    for (const n of ["position", "normal", "uv"]) geo.setAttribute(n, at[n]);
    geo.setIndex(index);
    return geo;
  })();
}
function handSkin(left) {
  const g = new e1;
  if (Cchr == 2) return g.add(robotHand(Ccl[Ck][0])), g.scale.setScalar(.62), g;
  if (Cchr == 1) {
    const { inv, f } = (handArm(left), Cgt("haz")), m = new OA(handArm(left), (Cmc["h" + C.team] ??= Chm(!C.team)).clone());
    m.material.skinning = false;
    m.applyMatrix4(inv[left ? 3 : 4]); m.position.z += f.b;
    g.add(m); g.scale.setScalar(.85);
  } else {
    const part = (geo, mat) => { const m = new OA(geo, mat); m.position.z = f1.L; g.add(m); }, { geo, mats } = i6(), armor = Cag();
    part(left ? geo.armL : geo.armR, mats[H.mode == 1 ? 2 : C.team ? 0 : 1]);
    C.ar > 0 && part(left ? armor.G.aL : armor.G.aR, armor.M[C.ar - 1]);
    g.scale.set(.5, .5, 1);
  }
  return g;
}
/** Changes the hands together with character, color, team and armor. */
function handUpdate() {
  const key = [Cchr, Ck, C.team, C.ar | 0, H.mode].join();
  if (key === handKey) return;
  handKey = key;
  for (const hand of A6) {
    hand.skin && hand.remove(hand.skin);
    hand.add(hand.skin = handSkin(hand.left));
    hand.typing || hand.skin.rotation.set(Cchr == 1 ? .65 : .3, hand.left ? -.45 : .2, 0, "YXZ");
  }
}
var a2=[0,1,2,3,4,5,6,7,8,9,10,11].map(t=>{let A=new e1,e=b0(t);return A.add(e),A.w=e,A.position.set(.26,-.26,-.45),r0.add(A),A});a2[2].position.set(.34,-.34,-.6);a2[2].rotation.set(.75,.12,0);var $l=new e1,Rf=a2[0].w.mag,A6=[];a2.forEach((t,A)=>{let e=(i,left)=>{let r=new e1;return r.position.set(...i),r.left=left,A6.push(r),t.add(r),r},n=[[[0,-.11,-.21],[0,-.08,-.6]],[[0,-.1,-.03],[-.045,-.09,-.1]],[[0,0,.05],null],[[0,-.08,-.12],[0,-.04,-.5]],[[0,-.07,-.08],[0,-.06,-.56]],[[0,-.09,-.18],[0,-.1,-.37]],[[0,-.08,-.1],[0,-.06,-.5]],[[0,-.13,-.14],[0,-.14,-.56]],[[0,-.13,-.07],[0,-.07,-.56]],[[0,-.17,-.25],[0,-.07,-.55]],[[0,-.12,.02],[-.045,-.11,-.05]],[[0,-.14,0],[-.045,-.13,-.07]]][A];t.rh=e(n[0]),n[1]&&(t.lh=e(n[1],!0),t.lh.rest=t.lh.position.clone(),t.lh.hm=O1(t.lh,.05,.12,.07,2236962,0,-.09,0),t.lh.hm.visible=!1)});var Pt=O1(r0,.12,.12,.12,16766042,.26,-.22,-1.2);Pt.visible=!1;var n9=new wt(16760928,0,7);n9.position.set(.26,-.2,-1.2);r0.add(n9);var i9=[0,3,4,5,6,7,8,9],v8=()=>i9.find(t=>x1[t]);function Ah(){if(H.gg||H.os)return;!C.alive||R0()||U1||!i9.includes(gA)||!x1[gA]||(e6(gA,!0),c2(1))}function eh(){if(!C.alive||R0())return;let t=r9;t<0?U1!=-t&&r8(-t):c2(t)}function th(){let t=v8();t!==void 0&&c2(t)}function e6(t,A=!1){let e=m6(C.x,C.z,C.y);if(A){let i=C.x-Math.sin(C.yaw)*2.2,r=C.z-Math.cos(C.yaw)*2.2;Math.abs(i)<dA.S-1&&Math.abs(r)<dA.S-1&&h0(i,r,.3,C.y)&&o8(C,{x:i,z:r})&&(e={x:i,z:r})}let n=[0,0,0,0,0,0,0,0,0,0,0,0];g6("w",t,e.x,e.z,zA[t].ammo||0,C.y),A&&netRole!=2&&(X1[X1.length-1].nt=2),n[t]=zA[t].res||0,n[t]>0&&netAmmo({o:C,y:C.y,x:e.x,z:e.z,am:n,life:30}),x1[t]=!1,zA[t].ammo=0,zA[t].res=0,S1=0}var r9=1,N5=()=>U1?-U1:gA;function c2(t){t==1&&(t=Csa());x1[t]&&(N5()!==t&&(r9=N5()),gA=t,U1=0,be=0,a2.forEach(A=>{A.lh&&(A.lh.position.copy(A.lh.rest),A.lh.hm.visible=!1),A.w.mag&&(A.w.mag.visible=!0)}),_A(520,.04,"triangle",.1),S1=0,a2.forEach((A,e)=>A.visible=e==t))}c2(1);function Chb(g){let F=R2.info.render.frame;if(g.hf===F)return g.hb;g.hf=F;let L=[],v=new x,w=new x,walk=(o,torso)=>{if(!o.visible||o===g.hold||o===g.hm||o.nohit)return;torso=torso&&o!==g.arm&&o!==g.arm2;if(o.isMesh&&o.geometry.index){let e=o.geometry,a=e.attributes.position,I=e.index.array,p=new Float32Array(a.count*3),J=o.isSkinnedMesh&&e.attributes.skinIndex.array,W=J&&e.attributes.skinWeight.array,S=o.skeleton;J&&S.update();for(let k=0;k<a.count;k++){v.set(a.getX(k),a.getY(k),a.getZ(k));if(J){let X=0,Y=0,Z=0,T=0,M=S.boneMatrices;for(let j=k*4;j<k*4+4;j++){let q=W[j],m=J[j]*16;q&&(T+=q,X+=q*(M[m]*v.x+M[m+4]*v.y+M[m+8]*v.z+M[m+12]),Y+=q*(M[m+1]*v.x+M[m+5]*v.y+M[m+9]*v.z+M[m+13]),Z+=q*(M[m+2]*v.x+M[m+6]*v.y+M[m+10]*v.z+M[m+14]))}w.set(X/T,Y/T,Z/T)}else w.copy(v).applyMatrix4(o.matrixWorld);p[k*3]=w.x,p[k*3+1]=w.y,p[k*3+2]=w.z}let c=[];for(let k=0;k<I.length;k+=144){let B=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let j=k;j<k+144&&j<I.length;j++)for(let a=0;a<3;a++){let q=p[I[j]*3+a];q<B[a]&&(B[a]=q),q>B[a+3]&&(B[a+3]=q)}c.push(...B)}L.push({p,i:I,c:new Float32Array(c),b:J?k=>!J[k*4]||J[k*4]>8:()=>torso})}o.children.forEach(c=>walk(c,torso))};walk(g,!0);return g.hb=L}function Chx(o,x,y,z,c,k,m){let a=(c[k]-o.x)*x,b=(c[k+3]-o.x)*x,n=Math.min(a,b),f=Math.max(a,b);a=(c[k+1]-o.y)*y,b=(c[k+4]-o.y)*y,n=Math.max(n,Math.min(a,b)),f=Math.min(f,Math.max(a,b)),a=(c[k+2]-o.z)*z,b=(c[k+5]-o.z)*z,n=Math.max(n,Math.min(a,b)),f=Math.min(f,Math.max(a,b));return f>=Math.max(n-1e-4,0)-1e-4&&n<m}function Chr(o,d,s,m){let g=s.g,r=null,X=1/(d.x||1e-9),Y=1/(d.y||1e-9),Z=1/(d.z||1e-9);let near=qi(o,d,s.x-1.2*(s.size||1),s.x+1.2*(s.size||1),s.y-.3,s.y+2.4*(s.size||1),s.z-1.2*(s.size||1),s.z+1.2*(s.size||1));if(near<0||near>=m)return r;for(let{p,i:I,b,c}of Chb(g))for(let k=0;k<I.length;k+=3){if(k%144==0&&!Chx(o,X,Y,Z,c,k/24,m)){k+=141;continue}let A=I[k]*3,B=I[k+1]*3,D=I[k+2]*3,x0=p[A],y0=p[A+1],z0=p[A+2],ax=p[B]-x0,ay=p[B+1]-y0,az=p[B+2]-z0,bx=p[D]-x0,by=p[D+1]-y0,bz=p[D+2]-z0,hx=d.y*bz-d.z*by,hy=d.z*bx-d.x*bz,hz=d.x*by-d.y*bx,e=ax*hx+ay*hy+az*hz;if(e>-1e-12&&e<1e-12)continue;let sx=o.x-x0,sy=o.y-y0,sz=o.z-z0,u=(sx*hx+sy*hy+sz*hz)/e;if(u<0||u>1)continue;let qx=sy*az-sz*ay,qy=sz*ax-sx*az,qz=sx*ay-sy*ax,v=(d.x*qx+d.y*qy+d.z*qz)/e;if(v<0||u+v>1)continue;let t=(bx*qx+by*qy+bz*qz)/e;t>=0&&t<m&&(m=t,r={t,torso:b(I[k])})}return r&&(r.head=r.torso&&(g.o?g.up:g.head).worldToLocal(new x(o.x+d.x*m,o.y+d.y*m,o.z+d.z*m)).y>(g.o?.98:g.f.hip>.9?.7:.75)),r}function k5(t,A){let e=viewAim();e.x+=(q()-.5)*A*2,e.y+=(q()-.5)*A*2,e.z+=(q()-.5)*A*2,e.normalize();let n={x:GA.position.x,y:GA.position.y,z:GA.position.z};if(LA.aa){let s=.996,o=null;for(let a of UA){if(a.dead||!c0(C,a))continue;let b=a.g.up.localToWorld(new x(0,1.3-a.g.f.hip,0)),c=b.x-n.x,l=b.y-n.y,h=b.z-n.z,f=Math.hypot(c,l,h),u=(e.x*c+e.y*l+e.z*h)/f;u>s&&Ut(n,{x:c/f,y:l/f,z:h/f},f)>=f-.01&&(s=u,o=[c/f,l/f,h/f])}o&&e.set(e.x*.2+o[0]*.8,e.y*.2+o[1]*.8,e.z*.2+o[2]*.8).normalize()}let i=Ut(n,e,t,!0),r=null,hd;for(let s of UA){if(s.dead||!c0(C,s)&&!netFF())continue;if(gA!=2){let h=Chr(n,e,s,i);h&&(i=h.t,r=s,hd=h.head);continue}let o=qi(n,e,s.x-(s.g.hw||.35),s.x+(s.g.hw||.35),s.y,s.y+2-s.ch*.6,s.z-(s.g.hw||.35),s.z+(s.g.hw||.35));o>=0&&o<i&&(i=o,r=s)}return{o:n,d:e,t:i,hit:r,hd,hy:n.y+e.y*i}}function Y5(t,A,e){if(!t.hit)return;let n=t.hit,i=t.hd??t.hy>1.38-(n.ch||0)*.6;a9(n,A*(i?2:1),C,i),H5=.12,e||_A(i?1800:1100,.06,"sine",.15),gA==2&&_A(120,.1,"sawtooth",.2,50),lA("cross").classList.add("hit"),n.seen=9}function t6(){if(!C.alive||Cb.p>0&&Cb.o===C||H.re>0||H.rb>0)return;let t=zA[gA],A=m2>.5;if(gA==2){if(_0>0)return;_0=.55,Mt=1,swingSide=1-swingSide,viewMe.sh=performance.now(),netShot(C,2,C),h8(2,1),Y5(k5(2.6,.02),60);return}if(S1>0||_0>0)return;if(t.ammo<=0){_0=.3,_A(1200,.03,"square",.08),s9();return}if(t.ammo--,h6(C),Tt=.04,gA==4)return nh(A);let e=gA==0,n=k5(300,gA==3?A?0:.06:gA==6?A?.002:.05:gA==7?A?.03:.05:gA==8?A?.005:.024:gA==9?A?.002:.03:gA==10?A?.002:.014:gA==11?A?.004:.018:gA==5?A?.008:.035:e?A?.006:.025:A?.003:.012);_0=[.1,.28,0,1.3,0,.065,.42,.055,.09,.2,.5,.32][gA],S0=[.05,.09,0,.15,0,.035,.1,.03,.045,.08,.14,.12][gA],h8(gA,1);let i=viewMuzzle(gA),r=new x(n.o.x+n.d.x*n.t,n.o.y+n.d.y*n.t,n.o.z+n.d.z*n.t);t9(i,r),netShot(C,gA,r),V1(i,n.d,10,16756784,9,.04,.18),V1(i,n.d,3,10066329,1.5,.12,.6,1),V1(r,{x:-n.d.x*.4,y:.6,z:-n.d.z*.4},6,n.hit?13378082:14205072,3,.05,.35),C.pitch+=[.004,.02,0,.06,0,.004,.035,.003,.004,.014,.04,.03][gA]*(A?.5:1),Y5(n,[32,28,0,95,0,21,70,22,30,46,58,45][gA])}var n0={pellets:8,dmg:15,range:60,falloff:45,spread:.075,aimSpread:.045,cd:.95};function nh(t){_0=n0.cd,Ct=1,S0=.14,h8(4,1);let A=viewMuzzle(4),e=!1;for(let n=0;n<n0.pellets;n++){let i=k5(n0.range,t?n0.aimSpread:n0.spread),r=new x(i.o.x+i.d.x*i.t,i.o.y+i.d.y*i.t,i.o.z+i.d.z*i.t);n==0&&(netShot(C,4,r),V1(A,i.d,12,16756784,9,.05,.2),V1(A,i.d,4,10066329,1.5,.14,.7,1)),t9(A,r),V1(r,{x:-i.d.x*.4,y:.6,z:-i.d.z*.4},2,i.hit?13378082:14205072,3,.05,.35),i.hit&&(e=!0,Y5(i,n0.dmg*Math.max(.15,1-i.t/n0.falloff),!0))}e&&_A(1100,.06,"sine",.15),C.pitch+=.05*(t?.5:1)}function s9(){let t=zA[gA];gA!=2&&!S1&&t.ammo<t.mag&&t.res>0&&(S1=t.rl,Yl(t.rl))}var y8=[{hp:60,spd:2.7,react:.83,rate:.77,dmg:5.2,acc:.47},{hp:100,spd:3.7,react:.46,rate:.48,dmg:8.3,acc:.67},{hp:120,spd:4.7,react:.22,rate:.28,dmg:11.6,acc:.89}],F0=1,UA=[],n6=1,H={mode:0,on:!1,over:!1,t:180,ts:[0,0],mt:0,shopT:0,round:1,rb:0,re:0,rw:-1},i0=[],c0=(t,A)=>H.mode==1||t.team!=A.team,s0=t=>t===C?H.mode?150:100:(t.net?100:H.inv&&t.mhp?t.mhp:y8[F0].hp)+(H.mode?50:0),U0=t=>t===C?LA.name:t.name,ih=[mixT("Viper"),mixT("Ghost"),mixT("Rogue"),mixT("Nova"),mixT("Blaze"),mixT("Falcon"),mixT("Raven"),mixT("Hunter"),mixT("Shadow"),mixT("Titan"),mixT("Echo"),mixT("Maverick"),mixT("Cobra"),mixT("Storm"),mixT("Jinx"),mixT("Ranger"),mixT("Phantom"),mixT("Bolt"),mixT("Crash"),mixT("Dagger"),mixT("Fang"),mixT("Gunner"),mixT("Havoc"),mixT("Ivory"),mixT("Kilo"),mixT("Lynx"),mixT("Mako"),mixT("Nitro"),mixT("Onyx"),mixT("Pike"),mixT("Quake"),mixT("Rex"),mixT("Scout"),mixT("Talon"),mixT("Ultra"),mixT("Vortex"),mixT("Wraith"),mixT("Xeno"),mixT("Yeti"),mixT("Zeus")];function rh(){let t=UA.map(e=>e.name),A=ih.filter(e=>!t.includes(e));return A.length?A[Math.floor(q()*A.length)]:mixT("Bot")+n6}function Cfr(t){return t===C?!C.spec:!H.mode&&t.team==(C.spec?1:C.team)}function Cntg(t){return`<span class="${Cfr(t)?"ally":"foe"}">${U0(t)}</span>`}function sh(t){let A=document.createElement("canvas");A.width=256,A.height=64;let e=A.getContext("2d");e.font="bold 34px Verdana",e.textAlign="center",e.lineWidth=6,e.strokeStyle="#000",e.strokeText(t.name,128,44),e.fillStyle="#fff",e.fillText(t.name,128,44);let n=new lt(new fe({map:new y0(A),depthWrite:!1}));n.scale.set(1.6,.4,1),n.position.y=2.4,n.onBeforeRender=()=>n.material.color.setHex(Cfr(t)?0x6db3ff:0xff5a4d),t.g.add(n),t.tag=n}var S5=.1,Gf=new Y1(S5/2,S5/2,S5/2),Lf=new L1;function Si(){let t=new Map,A=(e,n,i)=>e+","+n+","+i;return{m:t,f(e,n,i,r,s,o,a){for(let c=e;c<=r;c++)for(let l=n;l<=s;l++)for(let h=i;h<=o;h++)t.set(A(c,l,h),a)},s(e,n,i,r){t.set(A(e,n,i),r)}}}var I5=null;function i6(){if(I5)return I5;let t=Uint8Array.from(atob(f1.idx),n=>n.charCodeAt(0)),A={};for(let n in f1.g){let i=f1.g[n],r=new YA,s=new Float32Array(i.p.length),o=new Float32Array(i.t.length);i.p.forEach((a,c)=>s[c]=a*1e-4),i.t.forEach((a,c)=>o[c]=a*1e-4),r.setAttribute("position",new VA(s,3)),r.setAttribute("uv",new VA(o,2)),r.setIndex(i.i),r.computeVertexNormals(),A[n]=r}[A.body,A.head]=lookSplit(A.body);let e=["sf","t","dm"].map(n=>{let i=f1.pal[n],r=new Uint8Array(64*64*4);for(let o=0;o<4096;o++){let a=i[t[o]];r[o*4]=a[0],r[o*4+1]=a[1],r[o*4+2]=a[2],r[o*4+3]=255}let s=new K2(r,64,64,R1);return s.magFilter=s.minFilter=m1,s.wrapS=s.wrapT=se,s.needsUpdate=!0,new L1({map:s,side:e0})});return I5={geo:A,mats:e}}function r6(t,A,e){let n=i6().mats[e?2:A?0:1];t.parts.forEach(i=>i.material=n)}var s6=[{h:[.06,.56,-.05],r:[0,-.11,-.21],l:[0,-.08,-.6],m:[0,-.18,-.42]},{h:[.12,.5,-.3],r:[0,-.097,-.025],l:[-.03,-.07,-.08],m:[0,-.17,0]},{h:[.25,.4,-.35],r:[0,0,.05],l:null,m:null},{h:[.06,.55,-.1],r:[0,-.08,-.12],l:[0,-.04,-.5],m:[0,-.1,-.3]},{h:[.06,.55,-.08],r:[0,-.07,-.08],l:[0,-.06,-.56],m:[0,-.1,-.22]},{h:[.06,.56,-.05],r:[0,-.09,-.18],l:[0,-.1,-.37],m:[0,-.2,-.18]},{h:[.06,.55,-.1],r:[0,-.08,-.1],l:[0,-.06,-.5],m:[0,-.12,-.27]},{h:[.06,.52,-.08],r:[0,-.13,-.14],l:[0,-.14,-.56],m:[0,-.15,-.33]},{h:[.06,.56,-.12],r:[0,-.13,-.07],l:[0,-.07,-.56],m:[0,-.2,-.33]},{h:[.06,.56,-.02],r:[0,-.17,-.25],l:[0,-.07,-.55],m:[0,-.22,-.03]},{h:[.12,.5,-.32],r:[0,-.12,.02],l:[-.03,-.09,-.04],m:[0,-.05,-.12]},{h:[.12,.5,-.32],r:[0,-.14,0],l:[-.03,-.11,-.05],m:[0,-.2,0]}],oh=new x(0,0,-1),ah=new x;function Ii(t,A,e,n){let i=A-t.position.x,r=e-t.position.y,s=n-t.position.z,o=Math.hypot(i,r,s)||1;t.quaternion.setFromUnitVectors(oh,ah.set(i/o,r/o,s/o)),t.ik||t.fl?Cik(t,o):t.scale.set(1,1,Math.max(.55,Math.min(1.5,o/f1.L)))}function f8(t,A,e){let n=s6[A],i=n.h;let O=t.o||t.ik;O&&(i=i.map((v,j)=>v+O[j]),e&&(e=e.map((v,j)=>v+O[j])));t.hold.position.set(i[0],i[1],i[2]),Ii(t.arm2,i[0]+n.r[0],i[1]+n.r[1],i[2]+n.r[2]);let r=e||(n.l?[i[0]+n.l[0],i[1]+n.l[1],i[2]+n.l[2]]:[-.34,.35,-.2]);t.ik&&(r=holdReach(t.arm,r));Ii(t.arm,r[0],r[1],r[2])}var $3=[0,.2,.4,.6,.85,1];function ch(t,A){let e=s6[t],n=e.h,i=e.l?[n[0]+e.l[0],n[1]+e.l[1],n[2]+e.l[2]]:[-.34,.35,-.2],r=e.m?[n[0]+e.m[0],n[1]+e.m[1],n[2]+e.m[2]]:i,s=[r[0]-.06,r[1]-.3,r[2]+.1],o=[-.15,.2,-.28],a=[i,r,s,o,r,i],c=0;for(;c<4&&A>$3[c+1];)c++;let l=(A-$3[c])/($3[c+1]-$3[c]),h=l*l*(3-2*l),f=a[c],u=a[c+1];return[f[0]+(u[0]-f[0])*h,f[1]+(u[1]-f[1])*h,f[2]+(u[2]-f[2])*h]}class Csk{constructor(b,i){this.bones=b,this.boneInverses=i,this.boneMatrices=new Float32Array(256),this.boneTexture=null,this.boneTextureSize=8,this.frame=-1,this.m=new uA}update(){this.bones.forEach((b,i)=>this.m.multiplyMatrices(b.matrixWorld,this.boneInverses[i]).toArray(this.boneMatrices,i*16)),this.boneTexture&&(this.boneTexture.needsUpdate=!0)}}var Cgc={},Cmc={},Cchr=0,Ck=0,Ccl=[...document.querySelectorAll("#s-side .colors")[0].querySelectorAll("button")].map(b=>[parseInt(b.dataset.c,16),b.title]);/* ---------- characters look up and down ----------
 * The groups below lie at the origin of the upper body, so everything in them keeps its place:
 * g.chest (hazmat only) bends at the belly, g.aim turns arms and gun around the shoulders,
 * g.head turns the head.
 */
const LOOK_BELLY = .16, LOOK_NECK = .727;
function lookRig(g, up) {
  const group = (parent) => { const o = new e1; parent.add(o); return o; };
  g.chest = group(up); g.turn = group(g.chest); g.head = group(g.chest); g.aim = group(g.chest);
}
/** Turns a group around the height y and the depth z of its parent. */
function lookTurn(o, angle, y, z) {
  const c = Math.cos(angle), s = Math.sin(angle);
  o.rotation.x = angle;
  o.position.set(0, y - y * c + z * s, z - y * s - z * c);
}
/** pitch > 0 looks up, lean = how far the upper body already leans */
function lookPose(g, pitch, lean = 0) {
  const p = Math.max(-1.2, Math.min(1.2, pitch)), hazmat = !!g.ik, chest = hazmat ? p * (p < 0 ? .6 : .4) : 0, rest = p - chest - lean;
  lookTurn(g.chest, chest, LOOK_BELLY, 0);
  lookTurn(g.aim, rest, g.f.sy, g.f.sz || 0);
  if (g.o) lookTurn(g.head, p * .55, .95, 0);
  else lookTurn(g.head, rest, hazmat ? .74 : LOOK_NECK, 0);
}
/** Every frame of a living body: bots look at their target, the others where the player looks. */
function lookBody(u, dt) {
  if (!u.net) {
    const e = u.tg && !u.tg.dead ? u.tg : null;
    u.pit = e ? Math.atan2((e.y || 0) - .3 * (e.ch || 0) - u.y + .3 * u.ch, Math.max(1, PA(e.x - u.x, e.z - u.z))) : 0;
  }
  u.look = (u.look || 0) + ((u.pit || 0) - (u.look || 0)) * Math.min(1, dt * 14);
  lookPose(u.g, u.look, u.g.up.rotation.x);
}
/** Soldier and armor: the triangles of the head become an own geometry. */
function lookSplit(geo) {
  if (geo.split) return geo.split;
  const y = geo.attributes.position, I = geo.index.array, head = [], body = [];
  for (let i = 0; i < I.length; i += 3) {
    const t = [I[i], I[i + 1], I[i + 2]];
    (Math.max(...t.map((k) => y.getY(k))) > .8 ? head : body).push(...t);
  }
  return geo.split = [body, head].map((index) => {
    const part = new YA;
    for (const n in geo.attributes) part.setAttribute(n, geo.attributes[n]);
    part.setIndex(index);
    return part;
  });
}
/** Hazmat: spreads the hips over bone 9 = chest and bone 10 = head. */
function lookSkin(at, hip) {
  const J = at.skinIndex.array, W = at.skinWeight.array, step = (y, a, b) => { const k = Math.max(0, Math.min(1, (y - a) / (b - a))); return k * k * (3 - 2 * k); };
  for (let i = 0; i < at.position.count; i++) {
    const y = at.position.getY(i) - hip, own = [0, 1, 2, 3].find((k) => W[i * 4 + k] && !J[i * 4 + k]);
    if (own === undefined) continue;
    const a = i * 4 + own, free = i * 4 + [0, 1, 2, 3].find((k) => !W[i * 4 + k]);
    const neck = y > .5, part = neck ? step(y, .68, .8) : step(y, .02, .3), w = W[a];
    J[a] = neck ? 9 : 0; W[a] = Math.round(w * (1 - part));
    if (part) { J[free] = neck ? 10 : 9; W[free] = w - W[a]; }
  }
}
/* hazmat with a weapon: g.turn = chest turned like a real shooter, g.ik = where the gun is held */
const HOLD_TURN = -.45;
function holdRig(g) {
  const y = new x(0, 1, 0);
  g.ik = [.1, 0, -.15];
  g.turn.rotation.y = HOLD_TURN;
  for (const arm of [g.arm, g.arm2]) { arm.position.applyAxisAngle(y, HOLD_TURN); arm.out = arm === g.arm ? -.5 : .5; }
}
/** Moves the left hand back along the gun until the arm is long enough. */
function holdReach(arm, [X, Y, Z]) {
  const p = arm.position, max = (arm.ik ? arm.ik[0] + arm.ik[1] : 9) * .97, a = max * max - (X - p.x) ** 2 - (Y - p.y) ** 2;
  return [X, Y, a > 0 ? Math.max(Z, p.z - Math.sqrt(a)) : Z];
}
function Cbd(team,k,col){let z=k==1,G=Cgt(z?"haz":"amo"),f=G.f,M=z?Cmc["h"+team]??=Chm(!team):Cmc[col]??=Ccm(Ccl[col][0]),A=new e1,g=(p,x,y,z)=>{let s=new e1;return s.position.set(x,y,z),p.add(s),s};A.rotation.order="YXZ",A.parts=[],A.f=f,A.hw=z?.35:.46,A.kn=[],A.lg=[-1,1].map(r=>{let s=g(A,r*f.hx,f.hip,0);return A.kn.push(g(s,0,f.knee-f.hip,0)),s});let u=A.up=g(A,0,f.hip,0);lookRig(A,u);A.arm=g(A.aim,-f.sx,f.sy,f.sz||0),A.arm2=g(A.aim,f.sx,f.sy,f.sz||0);let L=[A.arm,A.arm2],E=L.map(a=>g(a,0,0,z?-f.a:0));A.updateMatrixWorld(!0);let bones=[u,...L,...E,...A.lg,...A.kn,A.turn,A.head],S=new Csk(bones,G.inv??=bones.map(b=>new uA().copy(b.matrixWorld).invert()));[A.bodyMesh]=G.g.map(q=>{let s=new I3(q,M);return s.bind(S,new uA),s.frustumCulled=!1,A.add(s),s});L.forEach((a,i)=>{z?(a.ik=[f.a,f.b],a.el=E[i]):(a.fl=E[i],E[i].add(robotHand(Ccl[col][0])))});z?holdRig(A):A.o=[.42,.02,-.3];A.hm=g(E[0],0,0,z?-f.b:0),O1(A.hm,.06,.14,.08,2236962,0,0,0),O1(A.hm,.062,.03,.082,14200896,0,.08,0),A.hm.visible=!1,A.hold=g(A.aim,0,0,0),A.guns=[0,1,2,3,4,5,6,7,8,9,10,11].map(r=>{let s=b0(r);return A.hold.add(s),s}),f8(A,0),KA.add(A);return A}function Cik(t,o){if(t.fl){t.fl.position.z=-o;return}let[a,b]=t.ik,O=Math.max(.2,Math.min(o,(a+b)*.999)),p=Math.acos((a*a+O*O-b*b)/(2*a*O)),r=Math.acos((b*b+O*O-a*a)/(2*b*O));t.rotateZ(t.out),t.rotateX(-p),t.el.rotation.x=p+r,t.scale.set(1,1,1)}function Crb(n,k){let r=q();k??=[r<.4?0:r<.75?1:2,q()*Ccl.length|0];let g=k[0]?Cbd(n,k[0],k[1]):o6(n);g.ck=k;return g}function o6(t){let A=new e1,e=i6();A.rotation.order="YXZ",A.parts=[],A.f=f1,A.kn=[];let n=r=>{let s=new OA(e.geo[r],e.mats[1]);return A.parts.push(s),s};A.lg=[-1,1].map(r=>{let s=new e1;s.position.set(r*f1.hx,f1.hip,0),A.add(s),s.add(n(r<0?"thL":"thR"));let o=new e1;return o.position.set(0,f1.knee-f1.hip,0),s.add(o),o.add(n(r<0?"shL":"shR")),A.kn.push(o),s});let i=new e1;return i.position.y=f1.hip,A.add(i),A.up=i,lookRig(A,i),A.bodyMesh=n("body"),i.add(A.bodyMesh),A.head.add(n("head")),A.arm=new e1,A.arm.position.set(-f1.sx,f1.sy,0),A.aim.add(A.arm),A.arm.add(n("armL")),A.arm2=new e1,A.arm2.position.set(f1.sx,f1.sy,0),A.aim.add(A.arm2),A.arm2.add(n("armR")),A.hm=new e1,A.hm.position.set(0,0,-f1.L),O1(A.hm,.06,.14,.08,2236962,0,0,0),O1(A.hm,.062,.03,.082,14200896,0,.08,0),A.hm.visible=!1,A.arm.add(A.hm),A.hold=new e1,A.guns=[0,1,2,3,4,5,6,7,8,9,10,11].map(r=>{let s=b0(r);return A.hold.add(s),s}),A.aim.add(A.hold),f8(A,0),r6(A,t,!1),Cam(A),KA.add(A),A}function lh(t){r6(t.g,t.team,H.mode==1)}function Ht(t){let A;for(let e=0;e<30&&(A=H.mode?De():Ji(t.team),!(h0(A.x,A.z,1)&&(!H.mode||PA(A.x-C.x,A.z-C.z)>20)));e++);Object.assign(t,{x:A.x,y:dA.vx?A.y:U2(A.x,A.z),z:A.z,hp:t.net?100:y8[F0].hp,dead:!1,swap:!1,yaw:q()*6,hasT:!1,wp:[],role:null,gl:null,rpT:0,sd:q()<.5?-1:1,sdT:0,cvT:0,cvCd:0,hurtT:0,hurtBy:null,leg:0,route:null,rv:0,slot:0,holdT:0,stk:0,fl:0,hold:null,blkT:0,det:0,noRet:0,noAdv:0,noStr:0,wdT:0,wdI:0,wdB:0,wdX:0,wdZ:0,stkC:0,stkT2:-99,hid:!1,visT:-9,apT:0,ws:0,wsT:0,stkT:-99,jx:(q()-.5)*6,jz:(q()-.5)*6,lane:q()*2-1,side:1,stuck:0,seen:0,cd:0,scan:0,tg:null,rlT:0,swT:0,ph:0,ch:0,cw:0,crT:0,gt:2+q()*3,nl:0,vf:0,blind:0}),H.os?osReady(t):H.gg?Cgw(t):Mh(t),F2=F2.filter(e=>e.o!==t),t.g.visible=!0,t.g.rotation.x=t.g.rotation.z=0,t.g.scale.y=1,t.g.up.rotation.set(0,0,0),t.g.arm.rotation.set(0,0,0),t.g.hold.rotation.set(0,0,0),t.g.kn.forEach(e=>e.rotation.x=0),t.rd=0,t.tag&&(t.tag.visible=!0),lh(t),netRole==1&&t.net&&t.id&&UA.includes(t)&&(t.nb=[],t.spT=performance.now(),netPush("c",t.id,t.x,t.y,t.z))}function o9(t,A){[t,A].forEach((e,n)=>{let i=UA.filter(r=>r.team==n&&!r.net);for(let r=i.length;r<e;r++){let s={g:Crb(n),id:n6++,team:n,kills:0,deaths:0,name:rh()};sh(s),UA.push(s),Ht(s),netRole==1&&netPush("n",netCard(s))}for(let r=i.length-1;r>=e;r--)netRemove(i[r])})}function a6(t,A,e){netRole==1&&netPush("k",t?t.id:-1,A.id,e?1:0);if(!t){I0(mixT("The bomb killed {0}",Cntg(A)),1);return}let n=H.mode==0&&t.team==A.team;t.kills=(t.kills||0)+(n?-1:1),t.gn=(t.gn|0)+1,H.os&&osBullet(t),H.mode==1&&(t.hp=Math.min(s0(t),t.hp+30)),t===C&&(n||H.over||(mateKill(A,!!e),window.mixProgress?.kill(A.net>0,F0,!!e)),C.money=Math.max(0,Math.min(16e3,C.money+(n?-300:H.inv?A.pay|0:300)))),I0(mixT(e?"{0} killed {1} (HS)":"{0} killed {1}",Cntg(t),Cntg(A)),1)}function a9(t,A,e,n){if(netRole==2)return netHit(t,A,e,n);t.dead||H.over||osSafe(t)||(H.os&&(A=1e4),t.hp-=A*(1-Car[t.ar|0]),e&&e!==t&&c0(t,e)&&(t.hurtT=2.5,t.hurtBy=e,H.mode==0&&l6(t.team,e)),t.hp<=0&&(t.dead=!0,t.dt=0,t.dv=q()<.5?-1:1,t.tag&&(t.tag.visible=!1),t.rt=3+q()*3,t.deaths=(t.deaths||0)+1,t.net||B6(t),A9(1-Math.min(PA(t.x-C.x,t.z-C.z),60)/60),a6(e,t,n)))}function c6(t,A,N){if(netRole==2&&!N)return;!C.alive||H.over||A&&A!==C&&osSafe(C)||(H.os&&A&&A!==C&&(t=1e4),C.hp-=t*(1-Car[C.ar|0]),lA("flash").style.opacity=.5,_A(110,.15,"sawtooth",.2,60),u1(.2,.12,400),C.hp<=0&&(C.hp=0,C.alive=!1,C.deaths++,N||mateDeath(A),B6(C),C.rt=3,C.dd=0,lA("msg").textContent=mixT("YOU DIED"),lA("flash").style.opacity=.85,A9(1.5),_A(80,.8,"sine",.3,35),A!==C&&a6(A,C)))}function c9(){if(C.swap=!1,C.spec){C.alive=!1,C.hp=0,C.dd=C.dd||2,H.shopT=0,lA("msg").textContent="";return}H.shopT=25,C.dd=0,C.alive=!0,C.hp=100,C.vy=0,Object.assign(C,H.mode?De():Ji(C.team)),dA.vx||(C.y=U2(C.x,C.z)),zA.forEach(t=>{t.mag&&(t.ammo=t.mag)}),S1=0,U1=0,H.os?osReady(C):H.gg?Cgw(C):x1[gA]||c2(1),lA("msg").textContent=""}var l0=[{r:1,d:1,m:20},{r:1.4,d:.8,m:9},{r:1.2,d:2.5,m:99},{r:3.5,d:4.5,m:4},{r:2.2,d:3.2,m:8},{r:.7,d:.7,m:25},{r:1.6,d:3.2,m:10},{r:.4,d:.6,m:100},{r:.9,d:1,m:30},{r:1.5,d:1.8,m:20},{r:2.4,d:2.2,m:6},{r:1.9,d:1.7,m:7}],hh=[1,.3,0,1.3,.85,.6,1.25,.95,1.07,.83,.5,.42];function fh(t,A,e){t.sh=performance.now(),h6(t);let n=t.st&&H.inv?t.st:y8[F0],i=l0[t.w],r=t.w==2,s=t.w==4?30:t.w==5||t.w==7?55:80;if(r&&e>3)return;if(!r&&t.am[t.w]<=0){t.rs[t.w]>0&&!t.rlT&&(t.rlT=2);return}let o=r||q()<Math.min(1,(1-Math.min(e,s)/s)*n.acc*(H.os?OS_AIM:1)*(t.w==3||t.w==6?1.6:t.w==4?1.3:1)),a=n.dmg*i.d;if(r)u1(.1,.08,3e3),netShot(t,2,t);else{t.am[t.w]--,t.am[t.w]<=0&&t.rs[t.w]>0&&(t.rlT=2);let c=t.g.hold.localToWorld(new x(0,0,-hh[t.w])),l=new x(A.x+(o?0:(q()-.5)*3),A.y+1.2-(A.ch||0)*.5+(o?0:(q()-.5)*1.5),A.z+(o?0:(q()-.5)*3)),h=l.clone().sub(c).normalize();t9(c,l),netShot(t,t.w,l),V1(c,h,6,16756784,8,.04,.15),V1(c,h,2,10066329,1.2,.1,.5,1),h8(t.w,.55*(1-Math.min(PA(t.x-C.x,t.z-C.z),60)/60))}o&&(A===C?c6(a,t):a9(A,a,t,!1))}var uh=[18,10,0,40,7,12,34,14,18,22,11,10],Ue=[[],[]],o0=[],F1=0;function l9(){Ue[0].length=Ue[1].length=o0.length=0,bt.length=0,F1=0,[C,...UA].forEach(t=>(t.nF=-99,t.rdT=0)),w1&&w1.zs&&w1.zs.forEach(z=>z.v=Cvi(z)),w1&&(w1.ht=null,w1.ed&&w1.ed.forEach(E=>{for(let k in E)E[k]/=2}))}function l6(t,A){let e=Ue[t],n=A===C?0:A.id,i=e.find(r=>r.k===n);i?(i.x=A.x,i.y=A.y,i.z=A.z,i.t=F1,i.c=A):e.push({k:n,c:A,y:A.y,x:A.x,z:A.z,t:F1})}function h6(t){t.nF=F1,o0.push({y:t.y,x:t.x,z:t.z,t:F1,o:t}),o0.length>16&&o0.shift()}function z5(t,A,e,n){let i=e.x-t.x,r=n-A,s=e.z-t.z,o=Math.sqrt(i*i+r*r+s*s)||1;return Ut({x:t.x,y:A,z:t.z},{x:i/o,y:r/o,z:s/o},o)>=o-.01}function V5(t){let A=m8(t);return{x:(A[0]+A[1])/2,z:(A[2]+A[3])/2}}function u8(t){let A=V5(t.team),e=V5(t.team?0:1),n=e.x-A.x,i=e.z-A.z,r=PA(n,i)||1;return{own:A,foe:e,ax:n,az:i,L:r,px:-i/r,pz:n/r}}function Se(t){if(dA.vx){let k=Cxz(t.x,t.z,t.y,9);return k==w1.N?De():Cxp(w1.P[k])}let{S:A,cs:e,n,g:i}=w1,r=a=>Math.max(0,Math.min(n-1,Math.floor((a+A)/e))),s=r(t.x),o=r(t.z);if(!i[o*n+s])return t;for(let a=1;a<=6;a++)for(let c=-a;c<=a;c++)for(let l=-a;l<=a;l++){if(Math.max(Math.abs(l),Math.abs(c))!=a)continue;let h=s+l,f=o+c;if(!(h<0||f<0||h>=n||f>=n||i[f*n+h]))return{x:h*e-A+e/2,z:f*e-A+e/2}}return De()}function f6(t,A,e){let n=u8(t),i=dA.S-3,r=s=>Math.max(-i,Math.min(i,s));return Se({x:r(n.own.x+n.ax*A+n.px*e),z:r(n.own.z+n.az*A+n.pz*e)})}function Fi(t){return t.hold||(t.hold=f6(t,.18,t.lane*8))}function dh(t){let A=UA.filter(i=>i.team==t&&!i.dead),e=A.length>=4?{rush:.35,flank:.3,anchor:.15,support:.2}:{rush:.4,flank:.35,anchor:0,support:.25},n={rush:0,flank:0,anchor:0,support:0};A.forEach(i=>i.role&&n[i.role]++),A.filter(i=>!i.role).sort(()=>q()-.5).forEach(i=>{let r="rush",s=1e9;for(let l in e){if(!e[l])continue;let h=(n[l]+.5)/e[l];h<s&&(s=h,r=l)}i.role=r,n[r]++,i.side=n[r]%2?1:-1;let o=A.filter(l=>l!==i&&l.role).map(l=>l.slot),a=0,c=-1;for(let l=0;l<11;l++){let h=-1+l*.2,f=o.length?Math.min(...o.map(u=>Math.abs(u-h))):1;f>c+1e-6&&(c=f,a=h)}i.slot=a,i.route=null})}function ph(t){F1+=t,Cpu(t);if(netRole==2)return;for(let A of Ue)for(let e=A.length-1;e>=0;e--){let n=A[e];(F1-n.t>14||n.c.dead||n.c===C&&!C.alive)&&A.splice(e,1)}for(;o0.length&&F1-o0[0].t>6;)o0.shift();for(;bt.length&&bt[0].t<F1;)w1.g[bt.shift().i]=0;H.mode==0&&(Cvs(),[0,1]).forEach(A=>UA.some(e=>e.team==A&&!e.dead&&!e.role)&&dh(A))}function Czn(){if(dA.vx)return w1.zs||Cxn();let{S,cs,n,g,e}=w1;if(w1.zs)return w1.zs;let b=Math.ceil(Math.max(8,S/5)/cs),fl=ok=>{let L=new Int32Array(n*n).fill(-1),R=[];for(let s=0;s<n*n;s++){if(g[s]||L[s]>=0)continue;let r=[s];L[s]=R.length;for(let k=0;k<r.length;k++)e8.forEach(([dx,dz],p)=>{let c=r[k],x=c%n+dx,z=(c/n|0)+dz,j=z*n+x;x<0||z<0||x>=n||z>=n||g[j]||L[j]>=0||e&&!(e[c]&1<<p)||!ok(c,j)||(L[j]=R.length,r.push(j))});R.push(r)}return[L,R]};if(!e){let R=fl(()=>!0)[1],M=R.reduce((a,r)=>r.length>a.length?r:a,[]);R.forEach(r=>r!==M&&r.forEach(c=>g[c]=1))}let B=c=>(c%n/b|0)+(c/n/b|0)*n,[L,R]=fl((c,j)=>B(c)==B(j));w1.zl=L;return w1.zs=R.map(r=>{let mx=0,mz=0,o=null,d=1e9;r.forEach(c=>{mx+=c%n/r.length,mz+=(c/n|0)/r.length});r.forEach(c=>{let k=PA(c%n-mx,(c/n|0)-mz);k<d&&(d=k,o=c)});let z={x:o%n*cs-S+cs/2,z:(o/n|0)*cs-S+cs/2,s:r.length,c:r};return z.v=Cvi(z),z})}function Cvs(){let Z=Czn();[C,...UA].forEach(t=>{if(t===C?!C.alive:t.dead)return;let i=w1.zl[Zi(t.x,t.z,t.y)];i>=0&&(Z[i].v[t.team]=F1);let g=t.gl;g&&g.k=="def"&&t.route&&t.leg<t.route.length-1&&t.route[t.leg].i===i&&(t.leg++,t.gl=null)})}function Crd(t){if(F1<t.rdT)return null;let r=null,d=1e9;for(let e of[C,...UA]){if(e===t||(e===C?!C.alive:e.dead)||!c0(t,e)||!(F1-e.nF<5)||!Cnr(t,e))continue;let k=PA(e.x-t.x,e.z-t.z)-(t.gl&&t.gl.foe===e?15:0);k<d&&(d=k,r=e)}return r}function Cad(){if(w1.ad)return w1.ad;let Z=Czn(),{n,g,e,zl:L}=w1,A=Z.map(()=>new Set);dA.vx?w1.P.forEach(p=>{for(let k=0;k<4;k++){let j=w1.L[p.i*4+k],a=L[p.i],b=j<0?a:L[j];b!==a&&A[a].add(b)}}):L.forEach((a,c)=>a<0||e8.forEach(([dx,dz],p)=>{let x=c%n+dx,z=(c/n|0)+dz,b=x<0||z<0||x>=n||z>=n||e&&!(e[c]&1<<p)?-1:L[z*n+x];b>=0&&b!==a&&A[a].add(b)}));w1.ed=[{},{}];let far=h=>{let f=h.slice();h.map((v,i)=>i).sort((a,b)=>h[b]-h[a]).forEach(i=>A[i].forEach(j=>h[j]>h[i]&&h[j]<99&&(f[i]=Math.max(f[i],f[j]))));return f};w1.hp=[0,1].map(t=>{let b=m8(t),k=[],h=Z.map((z,i)=>z.c.some(c=>{let p=dA.vx&&w1.P[c],x=p?p.x:(c%n+.5)*w1.cs-w1.S,y=p?p.z:((c/n|0)+.5)*w1.cs-w1.S;return x>b[0]&&x<b[1]&&y>b[2]&&y<b[3]})?(k.push(i),0):99);for(let i of k)A[i].forEach(j=>h[j]>98&&(h[j]=h[i]+1,k.push(j)));let S=k.filter(i=>!h[i]),f=far(h);S.forEach(i=>h[i]=-99);for(let d=0;d<20;d++)S.forEach(i=>h[i]<-98&&A[i].forEach(j=>h[j]==1-d&&(d||f[j]>3)&&(h[i]=-d)));return h});w1.fr=w1.hp.map(far);return w1.ad=A.map(s=>[...s])}function gh(t){let A=Cad(),Z=Czn(),T=t.team,E=w1.ed[T],h=w1.hp[T],R=[],c=w1.zl[Zi(t.x,t.z,t.y)],p=t.rv?t.pz:-1,start=F1<25,age=j=>Math.min(60,F1-Z[j].v[T]);if(c<0)c=Z.reduce((m,z,i)=>PA(z.x-t.x,z.z-t.z)<PA(Z[m].x-t.x,Z[m].z-t.z)?i:m,0);for(let k=0;k<4;k++){let o=A[c].filter(j=>j!==p);o.length||(o=A[c]);!k&&!start&&!o.some(j=>age(j)>12)&&(o=Z.map((z,j)=>j).filter(j=>Z[j].s>2&&j!==c));if(!o.length)break;let w=o.map(j=>(4+age(j))*(Z[j].y>1.5?2.5:1)*(!start?1:(h[j]<=h[c]?.02:w1.fr[T][j]>h[j]+2?1:.05))*(t.role=="anchor"&&h[j]>Math.max(...h.filter(v=>v<99))/2?.1:1)/(1+2*(E[c+","+j]||0)+2*(E[j]||0))**2),r=q()*w.reduce((a,b)=>a+b,0),i=0;for(;i<o.length-1&&(r-=w[i])>0;)i++;let j=o[i],m=Z[j].c[q()*Z[j].c.length|0];for(let k of[j,c+","+j])E[k]=(E[k]||0)+1;p=c;c=j;R.push(dA.vx?{i:j,...Cxp(w1.P[m])}:{i:j,x:m%w1.n*w1.cs-w1.S+w1.cs/2,z:(m/w1.n|0)*w1.cs-w1.S+w1.cs/2})}t.pz=p;return R.length?R:[De()]}function Ui(t){let b=H.cl&&Cba(t);if(b)return b;let A=(n,i)=>({k:"def",pr:1,x:n.x,z:n.z,y:n.y,fol:i});if(H.mode==1||!t.role)return A(De());let e=t.role;if(e=="support"&&H.mode){let n=null,i=1e9;for(let r of UA)if(r!==t&&!r.dead&&r.team==t.team&&(r.role=="rush"||r.role=="flank")){let s=PA(r.x-t.x,r.z-t.z);s<i&&(i=s,n=r)}if(n)return A(Se({y:n.y,x:n.x+t.jx*1.5,z:n.z+t.jz*1.5}),n);e="rush"}return(!t.route||t.leg>=t.route.length)&&(t.route&&t.rv++,t.route=gh(t),t.leg=0),A(t.route[t.leg])}function mh(t){let b=H.cl&&Cbg(t);if(b)return b;let A=t.role=="anchor"&&H.mode==0;if(t.hurtT>0&&t.hurtBy&&!t.hurtBy.dead&&!A&&c0(t,t.hurtBy))return{k:"alert",pr:5,...Se({y:t.hurtBy.y,x:t.hurtBy.x,z:t.hurtBy.z})};let e=null;if(t.nl<=0&&(e=_h(t),e&&PA(e.x-t.x,e.z-t.z)<12))return{k:"loot",pr:4.5,x:e.x,z:e.z,y:e.y};if(H.mode==0){let R=Crd(t),r=R,s=R?PA(R.x-t.x,R.z-t.z):1e9;if(!R)for(let o of Ue[t.team]){if(F1<t.rdT||!Cnr(t,o.c))continue;let a=PA(o.x-t.x,o.z-t.z);a<s&&(s=a,r=o)}if(r&&(!H.cl||Cby(t,r)))if(A&&!R){let o=Fi(t),a=PA(r.x-o.x,r.z-o.z);if(a<30){let c=Math.min(10,a)/(a||1);return{k:"guard",pr:3,...Se({x:o.x+(r.x-o.x)*c,z:o.z+(r.z-o.z)*c})}}}else{let o=u8(t),v=s>14?9*t.slot:0,a=r.x+t.jx+o.px*v,c=r.z+t.jz+o.pz*v;if(t.role=="flank"&&s>16){let l=u8(t),h=r.x+l.px*t.side*12,f=r.z+l.pz*t.side*12;PA(t.x-h,t.z-f)>7&&(a=h,c=f)}return{k:R?"radar":"intel",pr:R?4.2:4,foe:R||r.c,...Se({x:a,z:c,y:r.y})}}}let n=null,i=45;for(let r of o0){if(H.mode==0||r.o===t||!c0(t,r.o))continue;let s=PA(r.x-t.x,r.z-t.z);if(s<i&&s>10){if(A){let o=Fi(t);if(PA(r.x-o.x,r.z-o.z)>30)continue}i=s,n=r}}return n?{k:"noise",pr:3,...Se({x:n.x,z:n.z,y:n.y})}:e?{k:"loot",pr:2,x:e.x,z:e.z,y:e.y}:null}function Bh(t,A){if(H.inv)return invGoal(t,A);let e=t.fl>0?null:mh(t),n=t.gl;if(A)e=n&&n.k!="def"&&t.stk<2?n:null,e||(n&&n.k=="def"&&t.leg++,e=Ui(t));else{if(e&&n&&n.k==e.k&&PA(n.x-e.x,n.z-e.z)<7)return;if(e){if(n&&n.pr>e.pr&&t.wp.length)return}else{if(t.holdT>0||n&&n.k=="radar"&&t.wp.length&&(n.foe===C?C.alive:!n.foe.dead))return;let r=n&&n.fol;if(n&&n.k=="def"&&t.wp.length&&!(r&&(r.dead||PA(r.x-n.x,r.z-n.z)>8)))return;e=Ui(t)}}let Q=H.mode==0&&!e.fol?t:null,i=It(t.x,t.z,e.x,e.z,Q,t.y,e.y);Q&&i&&Cst(t,i);i&&(e.k=="loot"||e.k=="bomb")&&i.push({x:e.x,z:e.z});if(!i){e.k=="loot"&&(t.nl=5),t.fl=2;let r=De();e={k:"def",pr:1,x:r.x,z:r.z,y:r.y},i=It(t.x,t.z,r.x,r.z,0,t.y,r.y),i||(i=[],t.holdT=.7)}t.gl=e,t.wp=i,t.stuck=0}function Eh(t){let A=t.gl;if(t.gl=null,A.k=="intel"||A.k=="radar"){let e=Ue[t.team];for(let n=e.length-1;n>=0;n--)(e[n].c===A.foe||PA(e[n].x-A.x,e[n].z-A.z)<9)&&e.splice(n,1)}else A.k=="alert"?t.hurtT=0:A.k=="def"?(t.leg++,0):A.k=="loot"&&(t.nl=8);/intel|radar|guard/.test(A.k)&&(t.rdT=F1+6)}var bt=[];function wh(t,A,y){if(dA.vx){let k=Cxz(t,A,y,0);k<w1.N&&(w1.g[k]=1,bt.push({i:k,t:F1+8}));return}let{S:e,cs:n,n:i,g:r}=w1,s=Math.floor((t+e)/n),o=Math.floor((A+e)/n);s<0||o<0||s>=i||o>=i||r[o*i+s]||(r[o*i+s]=1,bt.push({i:o*i+s,t:F1+8}))}function Di(t){if(dA.vx){let k=Cxz(t.x,t.z,t.y,4);k<w1.N&&Object.assign(t,Cxp(w1.P[k])),t.wp=[],t.gl=t.route=null,t.wdT=0;return}let{S:A,cs:e,n,g:i}=w1,r=Math.floor((t.x+A)/e),s=Math.floor((t.z+A)/e),o=null,a=1e9;for(let c=-3;c<=3;c++)for(let l=-3;l<=3;l++){let h=r+l,f=s+c;if(h<0||f<0||h>=n||f>=n||i[f*n+h]||w1.e&&!w1.e[f*n+h])continue;let u=h*e-A+e/2,p=f*e-A+e/2,m=PA(u-t.x,p-t.z);m>.3&&m<a&&(a=m,o={x:u,z:p})}o&&(t.x=o.x,t.z=o.z,t.y=U2(t.x,t.z)),t.wp=[],t.gl=t.route=null,t.wdT=0}function Cvi(z){let L=u8({team:0}).L;return[0,1].map(i=>{let c=V5(i);return PA(z.x-c.x,z.z-c.z)<.3*L?0:-60-30*q()})}function Cnb(){let{n,g}=w1;return w1.nb||(w1.nb=Uint8Array.from(g,(v,c)=>{let x=c%n,z=c/n|0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(x+a<0||z+b<0||x+a>=n||z+b>=n||g[(z+b)*n+x+a])return 3;return 0}))}function Cht(){let N=w1.N||w1.n*w1.n;return w1.ht||(w1.ht=[0,1].map(()=>({t:new Float32Array(N).fill(-99),w:new Int16Array(N).fill(-1)})))}function Cst(t,P){let H=Cht()[t.team],n=w1.n,x=t.x,z=t.z;P.forEach(p=>{let k=Math.ceil(PA(p.x-x,p.z-z)/w1.cs)||1;for(let i=0;i<=k;i++){let c=Zi(x+(p.x-x)*i/k,z+(p.z-z)*i/k,p.y);if(dA.vx){for(let j of[c,...w1.L.subarray(c*4,c*4+4)])j>=0&&j<w1.N&&(H.t[j]=F1,H.w[j]=t.id);continue}for(let a=-2;a<3;a++)for(let b=-2;b<3;b++){let j=c+a*n+b;j>=0&&j<n*n&&(H.t[j]=F1,H.w[j]=t.id)}}x=p.x,z=p.z})}function Cnr(t,e){if(t.gl&&t.gl.foe===e)return!0;let M=UA.filter(m=>!m.dead&&m.team==t.team),d=PA(e.x-t.x,e.z-t.z);return M.filter(m=>m!==t&&PA(e.x-m.x,e.z-m.z)<d).length<Math.max(2,Math.ceil(M.length/2))}function Cok(t,a){let x=-Math.sin(a),z=-Math.cos(a);return dA.vx?Cxl(t,t.x+x*.9,t.z+z*.9):dA.hf?$5(t.x,t.z,t.x+x*.9,t.z+z*.9):!Ft(t.x+x*.35,t.z+z*.35,0,.42)&&!Ft(t.x+x*.8,t.z+z*.8,0,.42)}function Cav(t,a){if(Cok(t,a))return a;F1-t.avT<1||(t.av=q()<.5?1:-1);t.avT=F1;let s=t.av;for(let o of[.35,.7,1.05,1.4])for(let k of[s,-s])if(Cok(t,a+o*k))return t.av=k,a+o*k;return a}function Cwr(a){return Math.atan2(Math.sin(a),Math.cos(a))}function Cpu(t){let L=UA.filter(u=>!u.dead),R=.95;C.alive&&L.push(C);L.forEach((a,i)=>{for(let k=i+1;k<L.length;k++){let b=L[k],x=a.x-b.x,z=a.z-b.z,d=PA(x,z),S=H.mode==0&&b!==C&&a.team==b.team?2.6:R;if(d>=S||Math.abs(a.y-b.y)>1.8)continue;if(d<.01){let v=q()*6.283;x=Math.cos(v)*.01,z=Math.sin(v)*.01,d=.01}let p=(d<R?Math.min(.12,(R-d)*(b===C?1:.5)):t*(1-d/S))/d,m=(x-z*.3)*p,n=(z+x*.3)*p;a.net||Ki(a,m,n,.4),b===C?a.net&&Ki(C,-m*.5,-n*.5,.4):b.net||Ki(b,-m,-n,.4)}})}function Cid(t,A){t.idT=(t.idT||0)+A;if(t.idT<1)return;if(PA(t.x-t.idX,t.z-t.idZ)<.9&&!(t.cvT>0))for(let k=0;k<10;k++){let a=q()*6.283,d=4+q()*5,x=t.x+Math.cos(a)*d,z=t.z+Math.sin(a)*d;if(Math.abs(x)>dA.S-2||Math.abs(z)>dA.S-2||w1.g[Zi(x,z,t.y)])continue;let p=It(t.x,t.z,x,z,0,t.y,t.y);if(p&&p.length&&p.length<6){t.wp=p,t.gl=null,t.cvT=1.6;break}}t.idT=0,t.idX=t.x,t.idZ=t.z}function F5(t,a){let x=-Math.sin(a),z=-Math.cos(a),l=0;if(H.mode==0)for(let m of UA){if(m===t||m.dead||m.team!=t.team||Math.abs(m.y-t.y)>2.5)continue;let r=t.x-m.x,s=t.z-m.z,o=PA(r,s);if(o<2&&r*x+s*z<.3)l+=(r*z-s*x>=0?-1:1)*(1-o/2)}return Cav(t,a+.6*Math.max(-1,Math.min(1,l)))}function xh(t,A){if(H.mode!=0)return!1;let e=-Math.sin(A),n=-Math.cos(A);for(let i of UA){if(i===t||i.dead||i.team!=t.team)continue;let r=i.x-t.x,s=i.z-t.z;if(PA(r,s)<3.5&&r*e+s*n>0)return!0}return!1}function yt(t){let A=t.wp,e=dA.hf||dA.vx?.7:1;for(let d;A.length&&(d=PA(A[0].x-t.x,A[0].z-t.z))<e&&(d<.35||!A[1]||o8(t,A[1]));)A.shift();return A.length?Math.atan2(-(A[0].x-t.x),-(A[0].z-t.z)):null}function vh(t,A){let e=A.y+1.4,n=H.mode==0?UA.filter(r=>r!==t&&!r.dead&&r.team==t.team):[],i=[];for(let r=0;r<14;r++){let s=q()*6.283,o=4+q()*8,a=t.x+Math.cos(s)*o,c=t.z+Math.sin(s)*o;if(Math.abs(a)>dA.S-2||Math.abs(c)>dA.S-2||!h0(a,c,.7,t.y)||w1.g[Zi(a,c,t.y)])continue;let l={x:a,z:c,y:dA.vx?w1.P[Zi(a,c,t.y)].y:U2(a,c)};if(z5(A,e,l,l.y+1.2))continue;let h=0;if(n.length){h=1e9;for(let f of n)h=Math.min(h,PA(f.x-a,f.z-c))}i.push({p:l,s:o-.25*PA(a-A.x,c-A.z)+.3*h})}i.sort((r,s)=>r.s-s.s);for(let r of i.slice(0,3)){let s=It(t.x,t.z,r.p.x,r.p.z,0,t.y,r.p.y);if(s&&s.length&&s.length<=8)return s}return null}
/* ---------- katana swings ----------
 * Two cuts take turns: from the right and back from the left.
 * A pose is [time, x, y, z, turn x, turn y, turn z]; the cut itself is the step between the 2nd and 3rd line.
 */
const SWING = .44;
const SWING_VIEW = [ // own view
  [[0, .34, -.34, -.6, .75, .12, 0], [.2, .44, -.16, -.56, 1.15, -.6, -.5], [.5, .02, -.36, -.62, -.2, 1.1, -1.15], [.64, -.02, -.4, -.6, -.3, 1.25, -1.2], [1, .34, -.34, -.6, .75, .12, 0]],
  [[0, .34, -.34, -.6, .75, .12, 0], [.2, .04, -.2, -.6, .55, 1.15, 1.1], [.5, .42, -.3, -.62, .1, -.75, 1.35], [.64, .46, -.33, -.6, .05, -.9, 1.3], [1, .34, -.34, -.6, .75, .12, 0]],
];
const SWING_BODY = [ // everybody else: moves the hand from its usual place
  [[0, 0, 0, 0, .5, 0, 0], [.2, .14, .34, .12, 1.35, -.6, -.4], [.5, -.4, -.12, -.1, -.35, 1, -1], [.64, -.42, -.16, -.06, -.45, 1.1, -1], [1, 0, 0, 0, .5, 0, 0]],
  [[0, 0, 0, 0, .5, 0, 0], [.2, -.42, .12, -.02, .7, 1.2, 1], [.5, .12, .02, -.12, .1, -.7, 1.2], [.64, .16, 0, -.08, 0, -.85, 1.2], [1, 0, 0, 0, .5, 0, 0]],
];
let swingSide = 0;
function swingPose(o, frames, t) {
  const i = Math.max(1, frames.findIndex((f) => f[0] >= t)), a = frames[i - 1], b = frames[i], k = (t - a[0]) / (b[0] - a[0]), e = k * k * (3 - 2 * k);
  const v = a.map((n, j) => n + (b[j] - n) * e);
  o.position.set(v[1], v[2], v[3]); o.rotation.set(v[4], v[5], v[6]);
  return v;
}
/** The bright arc behind the blade in the own view */
const swingTrail = (() => {
  const N = 14, g = new YA, P = new Float32Array(N * 6), color = new Float32Array(N * 6), index = [], ghost = new e1, v = new x;
  for (let i = 1; i < N; i++) { const a = i * 2 - 2; index.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) color[i * 6 + j] = i / N * .12, color[i * 6 + 3 + j] = (i / N) ** 2 * .75;
  g.setAttribute("position", new VA(P, 3)); g.setAttribute("color", new VA(color, 3)); g.setIndex(index);
  const mesh = new OA(g, new d2({ vertexColors: true, transparent: true, blending: 2, depthWrite: false, side: e0, fog: false }));
  mesh.frustumCulled = mesh.visible = false;
  r0.add(mesh);
  return (t, side) => {
    const end = Math.min(t, .56), start = Math.max(.2, t - .24);
    if (!(mesh.visible = gA == 2 && !U1 && start < end)) return;
    for (let i = 0; i < N; i++) {
      swingPose(ghost, SWING_VIEW[side], start + (end - start) * i / (N - 1)); ghost.updateMatrix();
      [-.45, -1.05].forEach((z, j) => { v.set(0, j * .1, z).applyMatrix4(ghost.matrix); P.set([v.x, v.y, v.z], i * 6 + j * 3); });
    }
    g.attributes.position.needsUpdate = true;
  };
})();
function swingView() {
  const t = Mt > 0 ? 1 - Mt : 0;
  swingPose(a2[2], SWING_VIEW[swingSide], t);
  swingTrail(t, swingSide);
  if (gA == 2 && t) r0.rotation.y += Math.sin(t * Math.PI) * (swingSide ? -.07 : .07);
}
/** t = player or bot; t.sh = time of the last attack */
function swingBody(t) {
  if (t.sh !== t.shSeen) t.shSeen = t.sh, t.side = t.side ? 0 : 1;
  const k = (performance.now() - (t.sh || -1e9)) / 1e3 / SWING, g = t.g;
  if (t.w != 2 || k >= 1 || t.swT > 0) return;
  const { x: X, y: Y, z: Z } = g.hold.position, v = swingPose(g.hold, SWING_BODY[t.side], k), r = s6[2].r;
  g.hold.position.set(X + v[1], Y + v[2], Z + v[3]);
  Ii(g.arm2, g.hold.position.x + r[0], g.hold.position.y + r[1], g.hold.position.z + r[2]);
  g.up.rotation.y += Math.sin(k * Math.PI * 2) * (t.side ? .35 : -.35);
}

/* ---------- view from behind (F5) ----------
 * The game still aims from the eye (GA). Only the picture is taken from viewCam, over the right shoulder,
 * and shots go to the point under the crosshair.
 */
let viewBehind = false, viewKey = "", viewDist = 0;
const viewCam = new Q1(75, 1, .05, 200), viewMe = { net: 1, id: -1, ph: 0, ch: 0, cw: 0, ws: 0, rlT: 0, swT: 0, x: 0, y: 0, z: 0 };
const viewOn = () => viewBehind && H.on && !H.over && C.alive && !C.spec && !((gA == 3 || gA == 6) && m2 > .6);
/** as far as the wall allows, from p along d */
const viewReach = (p, d, far) => Math.max(0, Math.min(far, Ut(p, d, far + .3, true) - .25));
function viewPlace() {
  const p = GA.position.clone(), side = new x(1, .32, 0).normalize().applyQuaternion(GA.quaternion), back = new x(0, 0, 1).applyQuaternion(GA.quaternion);
  p.addScaledVector(side, viewReach(p, side, .68 - m2 * .1));
  p.addScaledVector(back, viewDist = viewReach(p, back, 2.9 - m2 * 1.1));
  viewCam.position.copy(p); viewCam.quaternion.copy(GA.quaternion);
}
/** Direction from the eye to what is under the crosshair */
function viewAim() {
  const d = new x(0, 0, -1).applyQuaternion(GA.quaternion);
  if (!viewOn()) return d;
  viewPlace();
  const o = viewCam.position.clone().addScaledVector(d, viewDist + .3);
  let t = Ut(o, d, 150, true);
  for (const u of UA) { const hit = !u.dead && Chr(o, d, u, t); if (hit) t = hit.t; }
  return o.addScaledVector(d, Math.max(t, .5)).sub(GA.position).normalize();
}
const viewMuzzle = (w) => viewOn() && viewMe.g ? viewMe.g.hold.localToWorld(new x(0, 0, -hh[w])) : GA.localToWorld(new x(.26, -.24, e9[w]));
/** Every frame: moves the own body and returns the camera for the picture. */
function viewCamera(dt) {
  const on = viewOn(), t = viewMe;
  if (t.g) t.g.visible = on;
  if (!on) return GA;
  const key = [C.team, Cchr, Ck].join();
  if (key != viewKey) {
    t.g && KA.remove(t.g);
    viewKey = key; t.g = Crb(C.team, [Cchr, Ck]); t.team = C.team; t.x = C.x; t.z = C.z; t.armor = -1;
    t.g.parent || KA.add(t.g);
  }
  if (t.armor !== (C.ar || 0)) Cws(t.g, t.armor = C.ar || 0);
  const run = dt > 0 ? Math.min(7, PA(C.x - t.x, C.z - t.z) / dt) : 0;
  t.ws += (run - t.ws) * Math.min(1, dt * 12);
  Object.assign(t, { x: C.x, y: C.y, z: C.z, yaw: C.yaw, pit: C.pitch, cw: C.ch || 0, w: gA, rlT: S1 > 0 && zA[gA].rl ? 2 * S1 / zA[gA].rl : 0 });
  Cya(t, dt, t.ws > .3 ? t.ws : 0);
  if (U1) t.g.guns.forEach((n) => { n.visible = false; });
  viewPlace();
  t.g.visible = viewDist > .8;
  r0.visible = false;
  viewCam.fov = GA.fov; viewCam.aspect = GA.aspect; viewCam.updateProjectionMatrix();
  return viewCam;
}

/* ---------- One Shot (H.os): one bullet, every hit kills, a kill gives the next bullet ---------- */
const OS_GUN = 11, OS_GOAL = 15, OS_TIME = 300, OS_SAFE = 1500;
/** Bots miss more often here: each of their hits is deadly. */
const OS_AIM = .6;
let osEmpty = 0, osKatana = false; // seconds without a bullet; the katana came out by itself

/** Nobody can be hurt just after coming back, until the first own attack. */
const osSafe = (t) => H.os && performance.now() - (t.osT || 0) < OS_SAFE && !(t.sh > t.osT);

/** A new life: one bullet and the katana */
function osReady(t) {
  t.osT = performance.now();
  if (t === C) {
    H.shopT = osEmpty = S1 = U1 = 0; osKatana = false;
    x1 = x1.map((_, i) => i == 2 || i == OS_GUN);
    Object.assign(zA[OS_GUN], { ammo: 1, res: 0 });
    c2(OS_GUN); r9 = 2;
    return;
  }
  Object.assign(t, {
    own: l0.map((_, i) => i == 2 || i == OS_GUN), am: l0.map((_, i) => +(i == OS_GUN)), rs: l0.map(() => 0),
    gr: { 5: 0, 6: 0, 7: 0 }, kits: 0, ar: 0, pref: OS_GUN, w: OS_GUN, nw: OS_GUN, swT: .4, rlT: 0,
  });
  Cws(t.g, 0);
}

/** The reward for a kill. Online every player counts the own bullets. */
function osBullet(t) {
  if (t !== C) { t.am && (t.am[OS_GUN] = Math.min(l0[OS_GUN].m, t.am[OS_GUN] + 1)); return; }
  if (!C.alive) return;
  const gun = zA[OS_GUN];
  gun.ammo = Math.min(gun.mag, gun.ammo + 1);
  osKatana && gA == 2 && c2(OS_GUN);
  I0(mixT("+1 bullet"));
  [880, 1320].forEach((f, i) => setTimeout(() => _A(f, .08, "triangle", .15), i * 70));
}

/** Every frame: takes the katana when the gun is empty, and ends the match. */
function osTick(dt) {
  if (!H.os || !H.on || H.over) return;
  if (gA == OS_GUN) {
    osKatana = false;
    osEmpty = C.alive && zA[OS_GUN].ammo <= 0 ? osEmpty + dt : 0;
    if (osEmpty > .5) { c2(2); osKatana = true; osEmpty = 0; }
  }
  if (netRole == 2) return;
  const winner = [C, ...UA].find((t) => t.kills >= OS_GOAL);
  if (winner) { H.gw = winner; Ri(); }
}

/* ---------- what Miss Seconds sees of the match (src/companion/brain.ts) ---------- */
const mateKill = (victim, head) => window.mixMate?.("kill", { name: victim.name, head, katana: gA == 2 });
const mateDeath = (killer) => window.mixMate?.("death", { name: killer && killer !== C ? killer.name : "", weapon: killer && killer !== C ? killer.w : -1 });
window.mixGame = () => {
  let best = null;
  H.mode && UA.forEach((u) => { if (!best || Cgr(u) > Cgr(best)) best = u; });
  return {
    on: H.on && !H.over, mode: H.inv ? 5 : H.os ? 4 : H.gg ? 3 : H.cl ? 2 : H.mode, map: B8.indexOf(dA), spectator: !!C.spec,
    alive: C.alive, hp: C.hp, kills: C.kills | 0, deaths: C.deaths | 0, level: C.lv | 0, time: H.inv ? 999 : H.t, resting: H.rb > 0 || H.re > 0 || H.inv && H.brk > 0,
    friends: H.mode ? 0 : Dt(C.team) - (C.alive ? 1 : 0), enemies: H.mode ? 0 : Dt(1 - C.team),
    first: !!best && Cgr(C) > Cgr(best), leader: best ? best.name : "", leaderKills: best ? best.kills | 0 : 0,
    bomb: Cb.s == 2 ? "planted" : Cb.s == 1 && Cb.o === C ? "mine" : "", terrorist: C.team == 0,
  };
};

/* ---------- own map "Invasion": a forest with a line of defense, a battlefield and a ruined city ----------
 * The city lies at -z, the forest at +z. Everything is built from boxes and cylinders, one mesh per material.
 */
const WAR_LINE = 58; // z of the sandbags
const WAR_CANS = [[-48, 62.5], [-30, 61], [-12, 63.5], [0, 65.5], [12, 63.5], [36, 61], [48, 62.5]]; // ammo containers
const WAR_MAP = B8.push({
  S: 100, war: 1, sky: 0x9a8f80, fog: 0x9a8f80, floor: 0x5f5238, walls: [], crates: [], doors: [], labels: [],
  sp: { 0: [-60, 60, -76, -50], 1: [-20, 20, 62, 67] },
}) - 1;

/** A picture twice as fine as Pe() makes it */
const warPicture = (draw) => {
  const a = document.createElement("canvas"), c = a.getContext("2d");
  a.width = a.height = 256; c.scale(2, 2); draw(c);
  const t = new y0(a);
  return Object.assign(t, { wrapS: se, wrapT: se, anisotropy: 8 });
};
/** Light textures; the colors of the objects tint them. */
const warTextures = () => {
  const noise = (c, n, a, s) => { C0(c, "0,0,0", n, a, s); C0(c, "255,255,255", n / 2, a * .7, s); };
  const fill = (c, color) => { c.fillStyle = color; c.fillRect(0, 0, 128, 128); };
  const rows = (c, h, w, draw) => { for (let y = 0; y * h < 128; y++) for (let x = -1; x * w < 128; x++) draw(x * w + (y % 2) * w / 2, y * h); };
  return {
    mud: warPicture((c) => { fill(c, "#ddd"); noise(c, 2600, .13, 1.6); noise(c, 90, .05, 9); }),
    cobble: warPicture((c) => { fill(c, "#8d8d8d"); rows(c, 16, 21.33, (x, y) => { c.fillStyle = `hsl(30,4%,${74 + q() * 18}%)`; c.fillRect(x + 1, y + 1, 19, 14); }); noise(c, 900, .14, 1.2); }),
    brick: warPicture((c) => { fill(c, "#b9b2a8"); rows(c, 12.8, 32, (x, y) => { c.fillStyle = `hsl(10,8%,${72 + q() * 22}%)`; c.fillRect(x + 1, y + 1, 30, 11); }); noise(c, 900, .14, 1.2); }),
    // one floor of a house: plaster that falls off, a broken window
    wall: warPicture((c) => {
      fill(c, "#e9e5dc"); noise(c, 1100, .08, 2);
      c.fillStyle = "#a8988a"; for (let i = 0; i < 5; i++) c.fillRect(q() * 110, 100 + q() * 14, 8 + q() * 20, 6 + q() * 12);
      c.fillStyle = "#f6f2e8"; c.fillRect(34, 22, 60, 74); c.fillRect(29, 94, 70, 7);
      c.fillStyle = "#14161a"; c.fillRect(40, 28, 48, 64);
      c.fillStyle = "#4f6068"; c.beginPath(); c.moveTo(40, 92); c.lineTo(40, 50); c.lineTo(58, 74); c.lineTo(62, 92); c.fill();
      c.fillStyle = "#8a7a64"; c.fillRect(62, 28, 4, 64); c.fillRect(40, 52, 48, 4);
      c.fillStyle = "#3b332c55"; c.fillRect(34, 4, 60, 18);
    }),
    stone: warPicture((c) => { fill(c, "#d8d6d0"); noise(c, 2200, .1, 1.3); c.strokeStyle = "#0003"; c.strokeRect(0, 0, 128, 64); c.strokeRect(0, 64, 128, 64); }),
    wood: warPicture((c) => { fill(c, "#cfc6b8"); for (let i = 0; i < 8; i++) { c.fillStyle = `rgba(0,0,0,${.05 + q() * .14})`; c.fillRect(0, i * 16, 128, 15); c.fillStyle = "#0006"; c.fillRect(0, i * 16 + 14, 128, 2); } noise(c, 500, .1, 1.5); }),
    metal: warPicture((c) => { fill(c, "#cfd2d4"); noise(c, 700, .08, 1.5); c.strokeStyle = "#0005"; c.lineWidth = 2; c.strokeRect(1, 1, 126, 126); c.fillStyle = "#0006"; [10, 118].forEach((x) => [10, 64, 118].forEach((y) => c.fillRect(x - 2, y - 2, 4, 4))); }),
    bags: warPicture((c) => { fill(c, "#6b6252"); rows(c, 32, 64, (x, y) => { const g = c.createLinearGradient(0, y, 0, y + 32); g.addColorStop(0, "#fff6e2"); g.addColorStop(1, "#a8987c"); c.fillStyle = g; c.beginPath(); c.ellipse(x + 32, y + 16, 31, 15, 0, 0, 7); c.fill(); c.strokeStyle = "#0003"; c.beginPath(); c.moveTo(x + 6, y + 10); c.lineTo(x + 6, y + 22); c.stroke(); }); noise(c, 260, .12, 3); }),
    bark: warPicture((c) => { fill(c, "#cbbfb0"); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(0,0,0,${.1 + q() * .25})`; c.fillRect(q() * 128, 0, 2 + q() * 4, 128); } }),
    leaf: warPicture((c) => { fill(c, "#cfd6c4"); noise(c, 1500, .26, 4); }),
    cloth: warPicture((c) => { fill(c, "#dcdcd6"); c.fillStyle = "#0000000c"; for (let i = 0; i < 128; i += 2) { c.fillRect(i, 0, 1, 128); c.fillRect(0, i, 128, 1); } noise(c, 500, .06, 2); }),
  };
};
/** Meters that one picture covers */
const WAR_TILE = { mud: 5, cobble: 5, brick: 2.6, wall: 3.2, stone: 4, wood: 2, metal: 3, bags: 1.5, bark: 2, leaf: 2.5, cloth: 2, glow: 1 };

/** Collects shapes and makes one mesh of every material. */
function warKit() {
  const parts = {}, o = new e1, v = new x, c = new cA;
  o.rotation.order = "YXZ";
  const part = (mat) => parts[mat] ??= { p: [], n: [], u: [], c: [], i: [] };
  const add = (mat, geo, uv, color, [X, Y, Z], [rx, ry, rz] = [0, 0, 0], scale) => {
    const t = part(mat), at = geo.attributes, base = t.p.length / 3, T = WAR_TILE[mat];
    o.position.set(X, Y, Z); o.rotation.set(rx, ry, rz); o.scale.set(...(scale ?? [1, 1, 1])); o.updateMatrix(); c.setHex(color);
    for (let i = 0; i < at.position.count; i++) {
      v.fromBufferAttribute(at.position, i).applyMatrix4(o.matrix); t.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(at.normal, i).applyQuaternion(o.quaternion); t.n.push(v.x, v.y, v.z);
      const [a, b] = uv(i); t.u.push(at.uv.getX(i) * a / T, at.uv.getY(i) * b / T); t.c.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < geo.index.count; i++) t.i.push(base + geo.index.getX(i));
  };
  return {
    parts,
    /** a box that stands on y */
    box(mat, X, y, Z, w, h, d, color, turn = [0, 0, 0]) {
      const size = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
      add(mat, new Y1(w, h, d), (i) => size[i >> 2], color, [X, y + h / 2, Z], turn);
    },
    /** a cylinder, a cone or a cut cone that stands on y */
    tube(mat, X, y, Z, r0, r1, h, color, seg = 7, turn = [0, 0, 0]) {
      add(mat, new de(r1, r0, h, seg, 1), () => [Math.max(r0, r1) * 6, h], color, [X, y + h / 2, Z], turn);
    },
    ball(mat, X, Y, Z, rx, ry, rz, color, turn) { add(mat, new S2(1, 7, 5), () => [2, 1], color, [X, Y, Z], turn, [rx, ry, rz]); },
    /** free triangles: [x, y, z, color] per point */
    mesh(mat, points, faces) {
      const t = part(mat), base = t.p.length / 3, T = WAR_TILE[mat];
      points.forEach(([X, Y, Z, color]) => { c.setHex(color); t.p.push(X, Y, Z); t.n.push(0, 1, 0); t.u.push(X / T, Z / T); t.c.push(c.r, c.g, c.b); });
      faces.forEach((i) => t.i.push(base + i));
    },
    /** flat triangles at any angle: [x, y, z] per point */
    flat(mat, points, faces, color) {
      const t = part(mat), T = WAR_TILE[mat], a = new x, b = new x;
      c.setHex(color);
      for (let i = 0; i < faces.length; i += 3) {
        const [p, q1, r] = [0, 1, 2].map((j) => points[faces[i + j]]);
        a.set(q1[0] - p[0], q1[1] - p[1], q1[2] - p[2]); b.set(r[0] - p[0], r[1] - p[1], r[2] - p[2]); a.cross(b).normalize();
        const n = [a.x, a.y, a.z], up = n.reduce((best, v, j) => (Math.abs(v) > Math.abs(n[best]) ? j : best), 0), base = t.p.length / 3;
        for (const point of [p, q1, r]) { const [u, w] = point.filter((_, j) => j != up); t.p.push(...point); t.n.push(...n); t.u.push((up ? u : w) / T, (up ? w : u) / T); t.c.push(c.r, c.g, c.b); }
        t.i.push(base, base + 1, base + 2);
      }
    },
    done(group, textures) {
      for (const [mat, t] of Object.entries(parts)) {
        const g = new YA, attr = (name, list, n) => g.setAttribute(name, new VA(new Float32Array(list), n));
        attr("position", t.p, 3); attr("normal", t.n, 3); attr("uv", t.u, 2); attr("color", t.c, 3);
        g.setIndex(t.p.length / 3 > 65535 ? new VA(new Uint32Array(t.i), 1) : t.i);
        group.add(new OA(g, mat == "glow" ? new d2({ vertexColors: true, fog: false }) : new L1({ map: textures[mat], vertexColors: true, side: ["mud", "cloth"].includes(mat) ? 2 : 0 })));
      }
    },
  };
}

function warMap() {
  KA.fog.near = 45; KA.fog.far = 185;
  if (dA.g) { B2.add(dA.g); a0.push(...dA.boxes); return; }
  const k = warKit(), g = dA.g = new e1, S = dA.S;
  let seed = 7;
  const rnd = (a = 1, b = 0) => b + (a - b) * ((seed = seed * 48271 % 2147483647) / 2147483647), pick = (list) => list[rnd(list.length) | 0];
  const shade = (hex, n = .12) => { const f = 1 + rnd(n, -n); return [16, 8, 0].reduce((s, b) => s | Math.min(255, (hex >> b & 255) * f) << b, 0); };
  /** hi: nobody jumps onto it, whatever its height; soft: bullets and looks go through */
  const solid = (X, Z, w, d, top, b = 0, soft = 0) => a0.push({ x0: X - w / 2, x1: X + w / 2, z0: Z - d / 2, z1: Z + d / 2, top, b, soft, hi: b ? 0 : Math.max(top, 4) });
  /** a turned box out of small squares */
  const turned = (X, Z, w, d, turn, top, soft) => {
    const s = Math.min(w, d, 1.3), nx = Math.ceil(w / s), nz = Math.ceil(d / s), c = Math.cos(turn), n = Math.sin(turn);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = nx > 1 ? (i / (nx - 1) - .5) * (w - s) : 0, b = nz > 1 ? (j / (nz - 1) - .5) * (d - s) : 0; solid(X + a * c + b * n, Z - a * n + b * c, s, s, top, 0, soft); }
  };
  const free = (X, Z, r) => !a0.some((b) => X > b.x0 - r && X < b.x1 + r && Z > b.z0 - r && Z < b.z1 + r);
  const road = (z) => 5 * Math.sin(z / 24) * Math.max(0, 1 - Math.abs(z - 4) / 52); // the dirt road winds through the field

  /* ----- props ----- */
  const rubble = (X, Z, r, color, n = 7) => {
    k.tube("brick", X, -.05, Z, r, r * .25, r * .42, shade(color), 7, [0, rnd(6), 0]);
    for (let i = 0; i < n; i++) { const a = rnd(6.3), d = rnd(r * .95, r * .3), s = rnd(.75, .2); k.box(pick(["brick", "stone"]), X + Math.cos(a) * d, rnd(r * .2), Z + Math.sin(a) * d, s * 1.6, s, s, shade(color), [rnd(1), rnd(6), rnd(1)]); }
    if (rnd() < .6) k.box("wood", X, r * .1, Z, .18, .18, r * 1.9, 0x5a4632, [-.35, rnd(6), .1]);
    solid(X, Z, r * 1.7, r * 1.7, r * .4);
  };
  const pine = (X, Z, h, color, far) => {
    k.tube("bark", X, 0, Z, h * .035 + .08, .05, h * .9, 0x6b5440, 5);
    const layers = far ? 2 : 4, lean = rnd(6);
    for (let i = 0; i < layers; i++) { const t = i / layers; k.tube("leaf", X, h * (.2 + t * .68), Z, h * (.25 - t * .17), 0, h * (far ? .55 : .36), shade(color, .1), 7, [0, lean + i, 0]); }
  };
  const deadTree = (X, Z, h) => {
    const color = shade(0x4a3f36);
    k.tube("bark", X, 0, Z, .28, .12, h, color, 6, [rnd(.1, -.1), 0, rnd(.1, -.1)]);
    for (let i = 0; i < 5; i++) { const a = rnd(6.3), l = rnd(h * .4, h * .18), y = h * rnd(.92, .45); k.tube("bark", X + Math.cos(a) * l * .4, y, Z + Math.sin(a) * l * .4, .09, .02, l, color, 4, [Math.PI / 2 - .7, Math.PI / 2 - a, 0]); }
    solid(X, Z, .6, .6, h);
  };
  const crater = (X, Z, r) => {
    const n = 12, ring = [[1.15, 0, 0x665a40], [.86, .32, 0x574a35], [.55, .05, 0x3b3126], [.01, .05, 0x2a241d]], points = [], faces = [];
    ring.forEach(([f, y, color]) => { for (let i = 0; i < n; i++) { const a = i / n * 6.2832, w = r * f * (1 + rnd(.1, -.1)); points.push([X + Math.cos(a) * w, y ? y * (1 + rnd(.5, -.3)) : -.02, Z + Math.sin(a) * w, shade(color)]); } });
    for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; faces.push(a, a + n, b, b, a + n, b + n); }
    k.mesh("mud", points, faces);
  };
  const hedgehog = (X, Z) => {
    const turn = rnd(6);
    [[.62, 0, .62], [-.62, 2.1, .62], [.62, 4.2, -.62]].forEach(([rx, ry, rz]) => k.box("metal", X, -.55, Z, .2, 2.9, .2, 0x6a4f40, [rx, ry + turn, rz]));
    solid(X, Z, 1.8, 1.8, 1.25);
  };
  const wire = (x0, x1, Z) => {
    for (let X = x0; X <= x1 + .1; X += 3) k.box("wood", X, 0, Z + rnd(.3, -.3), .11, 1.1, .11, 0x54432f, [rnd(.2, -.2), 0, rnd(.2, -.2)]);
    for (const [y, off] of [[.35, .2], [.7, 0], [1, -.2]]) for (let X = x0; X < x1; X += 1.5) k.box("metal", X + .75, y + rnd(.1, -.1), Z + off, 1.56, .035, .035, 0x4b4845, [0, rnd(.16, -.16), rnd(.2, -.2)]);
    solid((x0 + x1) / 2, Z, x1 - x0 + .4, 1.2, 1.1, 0, 1);
  };
  const bags = (X, Z, w, d, h, color = 0xa89870) => {
    k.box("bags", X, 0, Z, w, h - .1, d, color);
    const long = w >= d, n = Math.round(Math.max(w, d) / .78);
    for (let i = 0; i < n; i++) { const t = (i + .5) / n - .5; k.ball("bags", X + (long ? t * w : 0), h - .08, Z + (long ? 0 : t * d), long ? .44 : d * 0 + w / 2, .17, long ? d / 2 : .44, shade(color), [0, rnd(.16, -.16), 0]); }
    solid(X, Z, w, d, h);
  };
  /** An ammo container; the light bar on it shows how many uses are left. */
  const can = (X, Z) => {
    k.box("metal", X, 0, Z, 1.6, .68, .8, 0x55692f); k.box("metal", X, .68, Z, 1.68, .12, .88, 0x3d4c22);
    for (const a of [-.62, .62]) k.box("metal", X + a, -.01, Z, .12, .7, .86, 0xe0b53a);
    for (const a of [-.9, .9]) k.box("metal", X + a * .93, .34, Z, .08, .08, .4, 0x2a2d24); // handles
    for (let i = 0; i < 5; i++) { const at = X - .5 + i * .25; k.tube("metal", at, .8, Z, .075, .075, .22, 0xd9a441, 8); k.tube("metal", at, 1.02, Z, .075, .015, .13, 0xb5673a, 8); } // big rounds on the lid
    k.box("metal", X, .28, Z, 1.06, .2, .84, 0x1b1d1a); // behind the bar
    solid(X, Z, 1.7, .9, .8);
    const bar = new OA(new Y1(1, .12, .9), new d2({ color: 0x5dff6a, fog: false })); bar.position.set(X, .38, Z); g.add(bar); (dA.cans ??= []).push(bar);
  };
  const post = (X, Z) => { k.tube("bark", X, 0, Z, .14, .1, 7, 0x5c4a38, 5, [rnd(.06, -.06), 0, rnd(.16, -.16)]); k.box("wood", X, 6.2, Z, 2.2, .14, .14, 0x5c4a38, [0, 0, rnd(.1, -.1)]); solid(X, Z, .4, .4, 7); };
  /** A wrecked tank, an own and simple design */
  const tank = (X, Z, turn, color, tilt) => {
    const c = Math.cos(turn), s = Math.sin(turn), at = (a, b) => [X + a * c + b * s, Z - a * s + b * c];
    const put = (mat, a, y, b, w, h, d, col, rx = 0, rz = 0) => { const [x1, z1] = at(a, b); k.box(mat, x1, y, z1, w, h, d, col, [rx, turn, rz]); };
    [-1.35, 1.35].forEach((a) => { put("metal", a, .1, 0, .6, .95, 5.6, 0x33312e); for (let b = -2.1; b <= 2.2; b += 1.05) { const [x1, z1] = at(a * 1.12, b); k.tube("metal", x1, .1, z1, .42, .42, .45, 0x4a4742, 9, [0, turn, Math.PI / 2]); } });
    put("metal", 0, .65, .1, 2.3, .85, 5, color); put("metal", 0, .75, -2.4, 2.2, .7, .9, color, .6);
    put("metal", .1, 1.5, .3, 1.9, .75, 2.1, shade(color), 0, tilt); put("metal", .35, 2.2, .7, .7, .18, .7, 0x2c2a27, 0, .5);
    const [x2, z2] = at(.15, -2.1); k.tube("metal", x2, .1, z2, .13, .1, 3.4, color, 7, [-Math.PI / 2 - tilt, turn, 0]);
    turned(X, Z, 3.3, 5.7, turn, 2.1);
    const [x3, z3] = at(.15, -4); turned(x3, z3, .5, 3.2, turn, 2, 1); // barrel
  };
  const gun = (X, Z) => { // field gun behind the line
    k.box("metal", X, .5, Z, 1.9, 1.2, .1, 0x5b6242, [-.2, 0, 0]); k.tube("metal", X, -.45, Z - 1.3, .15, .1, 3.6, 0x50563a, 8, [-1.3, 0, 0]);
    [-.95, .95].forEach((a) => k.tube("wood", X + a, .1, Z + .2, .6, .6, .16, 0x54432f, 11, [0, 0, Math.PI / 2]));
    [-.4, .4].forEach((a) => k.box("metal", X + a * 1.6, .1, Z + 1.7, .14, .14, 3, 0x50563a, [.12, a * .5, 0]));
    solid(X, Z + .2, 2.2, 1.8, 1.3); solid(X, Z + 1.9, 1.6, 2.6, .5); solid(X, Z - 1.4, .6, 2, 1.6, 0, 1); bags(X, Z - 2.4, 5, .9, .8);
  };

  /* ----- the city ----- */
  const ruin = (X, Z, w, d, floors, color) => {
    const H = 3.2;
    k.box("brick", X, 0, Z, w - 1, H * .8, d - 1, 0x4c433c); // what is left inside
    [[X, Z + d / 2, w, 0], [X, Z - d / 2, w, 0], [X - w / 2, Z, d, 1], [X + w / 2, Z, d, 1]].forEach(([cx, cz, len, side]) => {
      const n = Math.round(len / H), cell = len / n;
      let f = floors - (rnd(2) | 0);
      for (let i = 0; i < n; i++) {
        f = Math.max(1, Math.min(floors, f + pick([-1, 0, 0, 1])));
        const t = (i + .5) * cell - len / 2, px = side ? cx : cx + t, pz = side ? cz + t : cz, tint = shade(color, .05);
        k.box("wall", px, 0, pz, side ? .5 : cell, f * H, side ? cell : .5, tint);
        const e = rnd(H * .8, .3), e2 = cell * rnd(.9, .3); // broken edge
        k.box("brick", px, f * H, pz, side ? .48 : e2, e, side ? e2 : .48, shade(0x9a6a50));
        if (rnd() < .18) k.box("wood", px, f * H - .6, pz, .2, .2, 4, 0x3e3024, [rnd(.5, -.5), side ? Math.PI / 2 : 0, 0]);
      }
    });
    for (let y = 1; y < floors; y++) k.box("stone", X, y * H - .1, Z, w - .2, .25, d - .2, 0x8b8378); // floors look out
    for (const a of [-1, 1]) for (const b of [-1, 1]) k.box("stone", X + a * w / 2, 0, Z + b * d / 2, .75, rnd(floors * H, H * 1.4), .75, shade(0xb5aa98));
    for (let i = 0; i < 4; i++) { const a = rnd(6.3); rubble(X + Math.cos(a) * (w / 2 + 1), Z + Math.sin(a) * (d / 2 + 1), rnd(1.9, .9), 0x93705a, 5); }
    solid(X, Z, w + .5, d + .5, floors * H);
  };
  const HOUSES = [0xb9a888, 0xa08a78, 0x9c9a8c, 0xb08f6e, 0x8f9088, 0xa97f68];
  // five blocks along three streets
  [[-82, -60, 20, 13, 4], [-57, -60, 16, 13, 3], [-35, -61, 14, 12, 5], [-15, -60, 12, 12, 3], [16, -61, 13, 12, 4], [38, -60, 16, 13, 3], [60, -61, 15, 12, 5], [83, -60, 18, 13, 3],
    [-78, -84, 20, 14, 5], [-50, -84, 18, 14, 4], [-25, -85, 15, 13, 5], [26, -85, 16, 13, 5], [50, -84, 18, 14, 4], [79, -84, 21, 14, 5]].forEach(([X, Z, w, d, f], i) => ruin(X, Z, w, d, f, HOUSES[i % 6]));
  for (let X = -118; X <= 118; X += 13) Math.abs(X) > 20 && k.box("wall", X, 0, -109 - rnd(8), 12.5, 3.2 * (4 + rnd(4) | 0), 9, shade(0x77706a)); // skyline
  // church
  k.box("stone", -3.4, 0, -46, 6, 19, 6, 0xa79f90); k.box("stone", -3.4, 19, -46, 6.8, .7, 6.8, 0x8d8576);
  [[0, 3.04], [0, -3.04], [3.04, 0], [-3.04, 0]].forEach(([a, b]) => { k.box("glow", -3.4 + a, 12.5, -46 + b, a ? .05 : 1.7, 4, b ? .05 : 1.7, 0x15130f); k.box("stone", -3.4 + a, 12.1, -46 + b, a ? .4 : 2.3, .4, b ? .4 : 2.3, 0xc3baa8); });
  k.tube("metal", -3.9, 19.4, -46.3, 3.4, .9, 5, 0x46544e, 4, [.06, Math.PI / 4, .12]); solid(-3.4, -46, 6.2, 6.2, 19);
  for (const [X, Z, w, d, h] of [[-9, -43.2, 5, .7, 5], [-15.2, -43.2, 4.4, .7, 3], [-17.5, -46.5, .7, 7, 4], [-9.5, -49, 6, .7, 6]]) { k.box("stone", X, 0, Z, w, h, d, shade(0xa79f90)); k.box("stone", X + (w > d ? w * .2 : 0), h, Z + (w > d ? 0 : d * .2), w > d ? w * .4 : d, h * .3, w > d ? d : d * .4, 0x9a9283); solid(X, Z, w, d, h); }
  rubble(-12, -45, 2.4, 0xa79f90, 10);
  // the gate of the machines at the end of the main street
  const steel = 0x3a3f46;
  for (const a of [-1, 1]) { k.box("metal", a * 11, 0, -98, 8, 25, 8, steel); k.box("metal", a * 11, 25, -98, 5, 6, 5, 0x2b2f35); k.box("metal", a * 7.2, 0, -95, 2, 17, 3, 0x2b2f35, [0, 0, a * .08]); for (let y = 3; y < 24; y += 4) k.box("glow", a * 11, y, -93.9, 5, .35, .1, 0xff3b24); }
  k.box("metal", 0, 16, -98, 14, 8.9, 7.8, steel); k.box("metal", 0, 24.8, -98, 10, 3, 6, 0x2b2f35);
  k.tube("metal", 0, 18.8, -93.7, 3.1, 2.8, .8, 0x22252a, 20, [Math.PI / 2, 0, 0]); k.ball("glow", 0, 19.2, -93.2, 1.9, 1.9, .5, 0xff2a14);
  k.box("glow", 0, 0, -101, 14, 16, .2, 0x7a1710); k.box("metal", 0, -.25, -97.2, 14, .3, 7, 0x22252a);
  for (const a of [-1, 1]) solid(a * 11, -97.3, 9.6, 9.4, 25);
  // drop pods of the machines
  [[-66, -42, .2], [30, -40, -.25], [70, -36, .15], [-30, -30, -.2]].forEach(([X, Z, r]) => {
    k.tube("metal", X, -.4, Z, 1.9, 1.5, 4.2, 0x454b54, 8, [r, 0, r]); k.tube("metal", X + r * -3.8, 3.5, Z + r * 3.8, 1.5, .3, 1.4, 0x2b2f35, 8, [r, 0, r]); k.box("glow", X, 1.6, Z + 1.7, 1.1, .2, .3, 0xff3b24, [r, 0, r]);
    for (let i = 0; i < 6; i++) k.ball("mud", X + Math.cos(i * 1.05) * 2.4, .1, Z + Math.sin(i * 1.05) * 2.4, 1.1, .55, .9, shade(0x54472f)); solid(X, Z, 5.6, 5.6, 4.4);
  });
  // barricades and rubble in the streets
  [[-5, -72, 0], [8, -66, 1], [-44, -72, 0], [44, -72, 0], [-25, -72, 1], [64, -73, 1]].forEach(([X, Z, t]) => { k.box("wood", X, 0, Z, t ? 1 : 5, 1.2, t ? 5 : 1, shade(0x6b5a44)); k.box("wood", X, .9, Z, t ? 1.6 : 2, .2, t ? 2 : 1.6, 0x54432f, [.4, .5, .3]); solid(X, Z, t ? 1.7 : 5.2, t ? 5.2 : 1.7, 1.2); });
  for (let i = 0; i < 16; i++) { const X = rnd(94, -94), Z = rnd(-50, -95); free(X, Z, 1.6) && rubble(X, Z, rnd(1.4, .7), 0x8d7a68, 5); }

  /* ----- the battlefield ----- */
  tank(20, 6, .5, 0x565c3c, .1); tank(-27, 22, 2.6, 0x4a4338, -.14); tank(48, -18, -1.1, 0x565c3c, .22);
  // a fallen giant of the machines
  const giant = 0x7a2f28;
  k.box("metal", -50, -.6, 2, 5, 4.6, 4.4, giant, [.25, .5, .5]); k.box("metal", -43.6, -.8, 5.4, 3, 2.6, 2.8, 0x8d3a30, [.1, .9, -.4]);
  k.box("glow", -42.6, .6, 6.5, 1.9, .5, .3, 0x120d0c, [.1, .9, -.4]); k.tube("metal", -44, 1.5, 5.2, .07, .05, 1.6, 0x33312e, 5, [.5, 0, .6]); k.ball("metal", -44.8, 2.9, 5.9, .22, .22, .22, 0xb8b2a4);
  k.box("metal", -55.6, -.3, -2, 1.5, 1.5, 5.4, 0x5b5f66, [.2, .7, 0]); k.box("metal", -51, 2.2, -2.2, 1.3, 1.3, 4.6, 0x5b5f66, [-.9, .2, .3]); k.box("metal", -52, 0, 6.4, 1.6, 1.3, 1.6, 0x33312e, [.3, 1, .2]);
  turned(-50, 2, 5.2, 5, .5, 3.6); turned(-43.6, 5.4, 3.2, 3.2, .9, 1.7); turned(-55.6, -2, 1.6, 5.4, .7, 1.2); turned(-51, -2.2, 1.4, 4.4, .2, 2.4); turned(-52, 6.4, 1.8, 1.8, 1, 1.3);
  // two farm houses
  const farm = (X, Z, color) => {
    [[-4, 0, .6, 8, 3.4], [4, .8, .6, 6.4, 2.2], [-2.3, -4, 3.4, .6, 3], [2.6, -4, 2.8, .6, 1.3], [-2.6, 4, 2.8, .6, 1.5], [3, 4, 2, .6, 3]].forEach(([a, b, w, d, h]) => { k.box("brick", X + a, 0, Z + b, w, h, d, shade(color)); k.box("brick", X + a + (w > d ? w * .2 : 0), h, Z + b - (w > d ? 0 : d * .2), w * (w > d ? .5 : 1), .7, d * (w > d ? 1 : .5), shade(color)); solid(X + a, Z + b, w, d, h); });
    k.box("brick", X - 3.2, 0, Z - 3, 1.2, 6.2, 1.2, shade(color)); k.box("wood", X, 1.4, Z + .5, .2, .2, 8.4, 0x3e3024, [.35, .4, 0]); k.box("wood", X + 1.5, .9, Z - .6, .2, .2, 7, 0x3e3024, [-.3, -.5, 0]); rubble(X + 1, Z + 1, 1.5, color);
    turned(X + .6, Z + 1.9, .5, 5.2, .4, 1.6); turned(X + 2.1, Z - 1.6, .5, 4.4, -.5, 1.6);
  };
  farm(-9, -14, 0xa97f68); farm(58, 16, 0xa08a78);
  [[-70, 24, 7, 1], [34, 26, 6, 1], [4, 27, 5, 1], [-46, 34, 6, 1], [-16, 4, 6, 1], [38, 2, 5, 1], [74, 0, 6, 1], [-72, -14, 7, 1], [-30, -6, 5, 1]].forEach(([X, Z, w, d]) => bags(X, Z, w, d, 1.05, 0x8d8062)); // old positions, cover for both sides
  for (let X = -76; X <= 76; X += 9.5) { Math.abs(X) > 5 && hedgehog(X + rnd(1.5, -1.5), 41 + rnd(2, -2)); rnd() < .6 && Math.abs(X) > 5 && hedgehog(X + 4 + rnd(2, -2), 14 + rnd(6, -6)); }
  for (let X = -84; X < 84; X += 21) wire(X + (X < 0 && X > -21 ? -2 : 2), X + 15, 46.5 + rnd(1, -1));
  for (let i = 0, n = 0; n < 34 && i < 400; i++) { const r = rnd(4.2, 1.6), X = rnd(90, -90), Z = rnd(44, -48); if (free(X, Z, r + .6) && Math.abs(X - road(Z)) > 4) { crater(X, Z, r); n++; } }
  for (let i = 0, n = 0; n < 20 && i < 200; i++) { const X = rnd(92, -92), Z = rnd(44, -38); if (free(X, Z, 3) && Math.abs(X - road(Z)) > 5) { deadTree(X, Z, rnd(6.5, 3)); n++; } }
  for (let Z = -34; Z < 52; Z += 14) post(road(Z) + 7, Z);

  /* ----- the line of defense ----- */
  for (const side of [-1, 1]) for (const [at, long] of [[5, 3], [10.2, 7], [19, 7.2], [25.5, 4.4], [40.5, 4.4], [48, 7.2], [57, 7.2], [66, 7.2]]) {
    const X = side * at, Z = at == 5 ? WAR_LINE - 1.5 : WAR_LINE, w = long / 2 + .1;
    bags(X, Z, long, 1.1, 1.15);
    if (long < 7) continue;
    k.flat("mud", [[-w, 1, -.5], [w, 1, -.5], [w + .4, -.02, -2.9], [-w - .4, -.02, -2.9], [-w, -.02, -.5], [w, -.02, -.5]].map(([a, y, b]) => [X + a, y, Z + b]), [0, 1, 2, 0, 2, 3, 0, 3, 4, 1, 5, 2], shade(0x66593f)); // earth in front
    solid(X, Z - 1.3, long, 1.6, .5);
  }
  for (const X of [-33, 33]) { // bunkers
    const Z = WAR_LINE + 1.4, grey = 0x8f8c80;
    k.box("stone", X, 0, Z - 2.4, 9, 1.1, .8, grey); k.box("stone", X, 1.95, Z - 2.4, 9, .75, .8, grey); k.box("stone", X, 2.7, Z + .3, 10, .5, 7, 0x7f7c70); k.box("stone", X, 3.2, Z + .3, 6, .25, 5, 0x66593f);
    solid(X, Z - 2.4, 9, .8, 1.1); solid(X, Z - 2.4, 9, .8, 2.7, 1.95); solid(X, Z + .3, 10, 7, 3.2, 2.7);
    for (const a of [-4.4, 4.4]) { k.box("stone", X + a, 0, Z + .4, .7, 2.7, 6, grey); solid(X + a, Z + .4, .7, 6, 2.7); }
    k.box("stone", X, 1.1, Z - 2.4, .6, .85, .8, grey); solid(X, Z - 2.4, .6, .8, 1.95, 1.1);
    k.box("mud", X, -.02, Z + .4, 8, .05, 6, 0x54493a);
  }
  k.box("wood", 0, 0, WAR_LINE + 3, 132, .06, 2.4, 0x7a6850); // boards
  for (let X = -66; X <= 66; X += 6) if (Math.abs(X) > 4) { k.box("wood", X, 0, WAR_LINE + 9.6, .24, 1.7, .24, 0x54432f); solid(X, WAR_LINE + 9.6, .3, .3, 1.7); rnd() < .55 && Math.abs(X) > 9 && (k.box("wood", X + 1.4, .1, WAR_LINE + 9.6, 2.8, 1.2, .14, 0x6b5a44), solid(X + 1.4, WAR_LINE + 9.6, 2.8, .3, 1.3)); }
  WAR_CANS.forEach(([X, Z]) => can(X, Z));
  gun(-57, 66); gun(57, 66); tank(-20, 73, 3.0, 0x565c3c, 0);
  // camp at the entrance of the forest
  for (const [X, Z] of [[16, 77], [-38, 75], [37, 76]]) { // tents
    k.flat("cloth", [[-2.2, 0, -3], [0, 2.6, -3], [2.2, 0, -3], [-2.2, 0, 3], [0, 2.6, 3], [2.2, 0, 3]].map(([a, y, b]) => [X + a, y, Z + b]), [0, 3, 1, 1, 3, 4, 1, 4, 2, 2, 4, 5, 3, 5, 4], 0x6e7150); k.box("wood", X, 0, Z - 3, .12, 2.7, .12, 0x54432f); solid(X, Z, 4, 6, 2.4);
  }
  // watch tower
  for (const a of [-1.3, 1.3]) for (const b of [-1.3, 1.3]) { k.box("wood", 8.5 + a, 0, 73 + b, .22, 8.4, .22, 0x6b5a44); solid(8.5 + a, 73 + b, .3, .3, 6); }
  k.box("wood", 8.5, 5.6, 73, 3.4, .2, 3.4, 0x7a6850); for (const a of [-1.6, 1.6]) { k.box("wood", 8.5 + a, 5.8, 73, .1, 1, 3.3, 0x7a6850); k.box("wood", 8.5, 5.8, 73 + a, 3.1, .98, .1, 0x7a6850); }
  k.tube("wood", 8.5, 8.3, 73, 2.9, .1, 1.5, 0x54493a, 4, [0, Math.PI / 4, 0]); k.box("wood", 8.5, 2.6, 71.7, .14, 4, .14, 0x54432f, [0, 0, .75]);
  // flag of humanity: a white sun on blue
  k.tube("metal", -8, 0, 71, .09, .05, 9, 0xb8b2a4, 6); k.box("cloth", -6.5, 6.9, 71, 2.9, 1.8, .06, 0x3f6fb5, [0, .1, 0]); k.ball("glow", -6.5, 7.8, 71, .5, .5, .12, 0xe9e2cf);
  solid(-8, 71, .4, .4, 9);
  // the forest; the road leads in
  for (let i = 0, n = 0; n < 150 && i < 2500; i++) { const X = rnd(97, -97), Z = rnd(98, 71); if (Math.abs(X) < 5.5 || Z < 78 && Math.abs(X) < 46 || !free(X, Z, 2.1)) continue; const h = rnd(13, 7); pine(X, Z, h, pick([0x3f5530, 0x4a5f34, 0x36492c])); solid(X, Z, .8, .8, h); n++; }
  for (let i = 0; i < 60; i++) { const X = rnd(96, -96), Z = rnd(97, 72); free(X, Z, .8) && k.ball("leaf", X, .3, Z, rnd(1.1, .5), rnd(.7, .35), rnd(1.1, .5), shade(0x52663a)); }
  for (let i = 0; i < 74; i++) pine(rnd(125, -125), rnd(128, 103), rnd(16, 10), 0x35472b, 1);
  for (const a of [-1, 1]) for (let i = 0; i < 26; i++) { const Z = rnd(110, -45); pine(a * rnd(126, 104), Z, rnd(13, 7), Z > 40 ? 0x3a4d2e : 0x4a4a34, 1); }
  for (const a of [-1, 1]) for (let Z = -38; Z < 100; Z += 17) k.ball("mud", a * (118 + rnd(6)), -2, Z, 20, rnd(9, 5), 15, shade(0x5d5a3d));

  /* ----- ground: the colors follow the places ----- */
  const mix = (a, b, t) => [16, 8, 0].reduce((s, i) => s | (a >> i & 255) * (1 - t) + (b >> i & 255) * t << i, 0), smooth = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
  const wave = (X, Z) => Math.sin(X * .11 + Math.sin(Z * .07) * 2) * Math.sin(Z * .13 + Math.cos(X * .05) * 2);
  const color = (X, Z) => {
    let c = mix(0x6b5d44, 0x6c7047, smooth(-.1, .6, wave(X, Z))); // mud and grass
    c = mix(c, 0x4b5232, smooth(66, 82, Z));
    c = mix(c, 0x5b4d39, .9 * smooth(5.2, 2.6, Math.abs(X - road(Z)))); // road
    c = mix(c, 0x5d4f3b, .8 * smooth(7, 2, Math.abs(Z - WAR_LINE - 3)));
    return shade(c, .05);
  };
  const ground = (mat, z0, z1, step, paint) => {
    const E = 130, nx = Math.round(2 * E / step), nz = Math.round((z1 - z0) / step), points = [], faces = [];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const X = -E + 2 * E * i / nx, Z = z0 + (z1 - z0) * j / nz; points.push([X, 0, Z, paint(X, Z)]); }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; faces.push(a, b, a + 1, a + 1, b, b + 1); }
    k.mesh(mat, points, faces);
  };
  ground("mud", -50, 130, 2.5, color);
  ground("cobble", -130, -50, 5, (X, Z) => shade(mix(0x8a8378, 0x5f574c, smooth(.1, .8, wave(X, Z))), .08));

  // nobody leaves the battlefield
  const B = S - 1.5;
  [[0, -B - 4, 2 * S + 12, 8], [0, B + 4, 2 * S + 12, 8], [-B - 4, 0, 8, 2 * S + 12], [B + 4, 0, 8, 2 * S + 12]].forEach(([X, Z, w, d]) => solid(X, Z, w, d, 80));
  k.done(g, warTextures());

  /* ----- sky, smoke and fire ----- */
  const canvas = (w, h, draw) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")); return new y0(c); };
  const sky = new OA(new S2(170, 20, 12), new d2({ side: y1, fog: false, depthWrite: false, map: canvas(256, 256, (c) => {
    const l = c.createLinearGradient(0, 0, 0, 256); [[0, "#4d5460"], [.3, "#7b7a78"], [.43, "#a8957c"], [.5, "#9a8f80"], [1, "#9a8f80"]].forEach((s) => l.addColorStop(...s)); c.fillStyle = l; c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 70; i++) { const X = q() * 256, Y = 12 + q() * 100, r = 8 + q() * 24; for (const at of [X, X - 256, X + 256]) { const m = c.createRadialGradient(at, Y * 2.2, 0, at, Y * 2.2, r); m.addColorStop(0, q() < .5 ? "rgba(50,50,56,.2)" : "rgba(215,190,160,.14)"); m.addColorStop(1, "rgba(0,0,0,0)"); c.save(); c.scale(1, 1 / 2.2); c.fillStyle = m; c.fillRect(at - r, Y * 2.2 - r, 2 * r, 2 * r); c.restore(); } }
  }) }));
  sky.renderOrder = -1; sky.frustumCulled = false; sky.onBeforeRender = (_, __, eye) => sky.matrixWorld.setPosition(eye.matrixWorld.elements[12], 0, eye.matrixWorld.elements[14]); g.add(sky);
  const puff = (a, b) => canvas(64, 64, (c) => { const m = c.createRadialGradient(32, 32, 2, 32, 32, 31); m.addColorStop(0, a); m.addColorStop(1, b); c.fillStyle = m; c.fillRect(0, 0, 64, 64); });
  const smoke = puff("rgba(40,37,35,.75)", "rgba(40,37,35,0)"), fire = puff("rgba(255,190,80,1)", "rgba(230,70,10,0)");
  const add = (map, X, y, Z, s, kind) => { const m = new lt(new fe({ map, transparent: true, depthWrite: false, blending: kind ? 2 : 1 })); m.position.set(X, y, Z); g.add(m); (dA.fx ??= []).push({ m, X, y, Z, s, kind, t: q() }); };
  [[20, 2, 6, 1], [48, 2, -18, 1], [-50, 3, 2, 1], [-82, 10, -62, 2.2], [-20, 12, -84, 2.4], [40, 8, -62, 2], [78, 12, -84, 2.4], [2, 18, -104, 3]].forEach(([X, y, Z, s], i) => {
    const n = window.mixTouch ? 3 : 5; for (let j = 0; j < n; j++) { add(smoke, X, y, Z, s, 0); dA.fx[dA.fx.length - 1].t = j / n; }
    i < 7 && [-.5, .6].forEach((a) => add(fire, X + a * s, y - .2, Z + .6 * s, s * 1.5, 1));
  });
  dA.boxes = a0.slice(); B2.add(g);
}

/** Smoke rises, fire flickers, and far guns rumble. */
let warBoom = 5;
function warTick(dt) {
  if (!dA.war) return;
  for (const f of dA.fx) {
    f.t = (f.t + dt * (f.kind ? 1 : .07)) % 1;
    if (f.kind) { const s = f.s * (1 + .25 * Math.sin(f.t * 6.283 * 3 + f.X) + q() * .12); f.m.scale.set(s, s * 1.5, 1); continue; }
    f.m.position.set(f.X + f.t * 7 * f.s, f.y + f.t * 15 * f.s, f.Z + f.t * 2);
    f.m.scale.setScalar(f.s * (2 + f.t * 8)); f.m.material.opacity = Math.min(1, f.t * 6) * (1 - f.t);
  }
  if ((warBoom -= dt) < 0) { warBoom = 4 + q() * 9; u1(.1 + q() * .12, 1.6, 90); }
}

/* ---------- Invasion (H.inv): robots attack the line of defense in waves that grow ----------
 * H.round is the wave, H.brk the seconds until the next one. Who falls comes back when the wave is over;
 * the match ends when nobody is left at the line.
 * Online the host runs the robots and the waves; the others get H.round, H.brk, H.left and H.cans ("w" messages).
 */
const INV_COLORS = [0, 0, 1, 4, 6, 6, 7, 9]; // red, blue, orange, black, white, brown
const INV_BREAK = 25, INV_MONEY = 1500, INV_ALLIES = 3, INV_TOUCH = !!window.mixTouch;
/** weight: share of the wave, by wave number; pay: money for the kill; guns: weapon numbers */
const INV_KINDS = {
  soldier: { from: 1, weight: (w) => Math.max(3, 9 - w), hp: 65, spd: 3.3, acc: .5, rate: .62, dmg: 5, guns: [1, 5, 5], pay: 150 },
  runner: { from: 2, weight: (w) => 2 + w * .12, hp: 45, spd: 5.6, acc: 1, rate: .5, dmg: 9, guns: [2], pay: 130, size: .85 },
  rifle: { from: 3, weight: (w) => Math.min(6, w * .8), hp: 85, spd: 3.4, acc: .58, rate: .5, dmg: 6.5, guns: [0, 8, 9], pay: 200 },
  sniper: { from: 4, weight: () => 1, hp: 60, spd: 3, acc: .5, rate: .8, dmg: 7, guns: [6], pay: 250 },
  heavy: { from: 5, weight: (w) => Math.min(2.5, w * .2), hp: 330, spd: 2.3, acc: .5, rate: .5, dmg: 6, guns: [7, 4], pay: 450, size: 1.3, armor: 2 },
  titan: { hp: 1150, spd: 2, acc: .55, rate: .42, dmg: 8, guns: [7], pay: 1000, size: 1.75, armor: 3 },
};
const INV_LEVEL = [{ hp: .8, acc: .75, dmg: .65, react: .9 }, { hp: 1, acc: 1, dmg: 1, react: .6 }, { hp: 1.2, acc: 1.2, dmg: 1.3, react: .35 }];
const INV_NAMES = Object.keys(INV_KINDS); // a kind is sent as its number + 1
const INV_USES = 5, INV_REFILL = 5000; // ammo containers
/** More players online: more robots, and more of them at once */
const invCrowd = () => 1 + .35 * UA.filter((u) => u.net > 0).length;
const invCount = (w) => Math.round((4 + 2 * w + .1 * w * w) * invCrowd());
const invAlive = () => Math.min(INV_TOUCH ? 11 : netRole ? 20 : 15, Math.round((4 + H.round * .8) * invCrowd()));
const invAlly = (t) => H.inv && t.team == 1;
const invLeft = () => H.left.length + Dt(0);
/** The last robots are shown on the minimap, so nobody has to search for them. */
const invShow = () => H.inv && !(H.brk > 0) && invLeft() <= 3;
const invNext = () => Math.max(0, Math.ceil(H.brk));

/** Everybody but the player is made new, and removed again before another mode starts. */
function invBody(team, look, name) {
  const t = { g: Crb(team, look), id: n6++, team, kills: 0, deaths: 0, name, inv: true };
  sh(t); UA.push(t); Ht(t); netPush("n", netCard(t));
  return t;
}
const invRemove = () => UA.filter((u) => u.inv).forEach((u) => netRemove(u));

function invStart() {
  invRemove(); o9(0, 0);
  H.brk = INV_BREAK; H.left = []; H.spawnT = H.fallT = H.sayT = 0; H.round = 1; H.cans = WAR_CANS.map(() => INV_USES);
  for (let i = 0, n = [INV_ALLIES, netConf[4], 0][netRole]; i < n; i++) { let name; do name = rh(); while (/titan|титан/i.test(name)); invReady(invBody(1, [1, 0], name), i); }
}

/** A hazmat at the line; they get a little stronger with the waves. */
function invReady(t, i = t.post) {
  const gun = [0, 8, 9][i % 3];
  Object.assign(t, {
    post: i, home: ((i * .618 + .25) % 1 * 2 - 1) * 26, role: "anchor", pref: gun, w: gun, nw: gun, yaw: 0, ar: 1, gr: { 5: 0, 6: 0, 7: 0 }, kits: 1,
    own: l0.map((_, k) => k == gun || k == 2), am: l0.map((l) => l.m), rs: l0.map((l) => l.m * 3),
    st: { hp: 180 + 16 * H.round, spd: 3.4, react: .35, rate: .5, dmg: 8 + .5 * H.round, acc: .75 },
  });
  t.hp = t.mhp = t.st.hp; Cws(t.g, 1);
}

/** What a robot can do: its kind, the chosen difficulty and the wave */
function invRobot(t, kind) {
  const k = INV_KINDS[kind], level = INV_LEVEL[F0], w = H.round - 1, gun = k.guns[q() * k.guns.length | 0];
  Ht(t);
  for (let i = 0; i < 30 && w1.g[Zi(t.x, t.z)]; i++) Object.assign(t, Ji(0)); // not into a closed yard
  Object.assign(t, {
    role: "rush", pref: gun, w: gun, nw: gun, ar: 0, kits: 0, gr: { 5: kind == "soldier" && w > 3 && q() < .2 ? 1 : 0, 6: 0, 7: 0 },
    own: l0.map((_, i) => i == gun), am: l0.map((l) => l.m), rs: l0.map((l) => l.m * 20), px: (q() * 2 - 1) * 38, pz: WAR_LINE - 4 - q() * 5,
    st: { hp: k.hp * level.hp * (1 + .04 * w + .003 * w * w), spd: k.spd * (.92 + q() * .16), react: level.react, rate: k.rate, dmg: k.dmg * level.dmg * (1 + .07 * w + .008 * w * w), acc: Math.min(1.1, k.acc * level.acc) },
  });
  t.hp = t.mhp = t.st.hp;
  invShape(t, kind); Cws(t.g, k.armor | 0);
}
function invShape(t, kind) {
  Object.assign(t, { kind, size: INV_KINDS[kind].size || 1, pay: INV_KINDS[kind].pay });
  t.g.scale.setScalar(t.size);
}
/** The next robot comes out of the city; fallen ones are used again. */
function invSpawn() {
  const kind = H.left.pop();
  const body = UA.find((u) => u.team == 0 && u.dead && u.dt > 3) ?? invBody(0, [2, INV_COLORS[q() * INV_COLORS.length | 0]], "MK-" + String(10 + (q() * 90 | 0)));
  invRobot(body, kind);
}

/** A robot that fits the wave */
function invPick() {
  const w = H.round, kinds = Object.entries(INV_KINDS).filter(([, k]) => k.from <= w);
  let r = q() * kinds.reduce((s, [, k]) => s + k.weight(w), 0);
  return (kinds.find(([, k]) => (r -= k.weight(w)) < 0) ?? kinds[0])[0];
}
function invWave() {
  const w = H.round, n = invCount(w);
  H.spawnT = .5; H.left = Array.from({ length: n }, invPick);
  if (w % 5 == 0) for (let i = 0; i < w / 5; i++) H.left.splice(n * .4 | 0, 0, "titan");
  invAlarm();
}
/** The wave begins, for every player */
function invAlarm() {
  const w = H.round;
  H.brk = H.shopT = 0;
  invSay(mixT("WAVE {0}", w) + (w % 5 ? "" : " \xB7 " + mixT("A TITAN IS COMING")));
  [0, .9].forEach((s) => setTimeout(() => _A(260, .9, "sawtooth", .1, 560), s * 1000)); // siren
  window.mixMate?.("wave", { number: w, titan: w % 5 == 0 });
}

/** The weapons of this player get rounds for two magazines. */
function invSupply() {
  C.hp = Math.max(C.hp, C.alive ? s0(C) : 0);
  zA.forEach((g, i) => { if (g.mag && x1[i]) { g.ammo = g.mag; g.res = Math.max(g.res, g.mag * 2); } });
}
/** Everybody comes back healthy. */
function invRevive() {
  if (!C.alive) { c9(); C.yaw = C.pitch = 0; }
  UA.forEach((u) => {
    if (!invAlly(u)) return;
    if (u.dead) Ht(u);
    u.net ? (u.hp = s0(u)) : invReady(u);
  });
}

/** The wave is over, for every player */
function invCheer() {
  const pay = 300 + 50 * H.round;
  C.money = Math.min(16e3, C.money + pay);
  invSupply();
  invSay(mixT("WAVE {0} STOPPED", H.round) + " \xB7 +$" + pay);
  I0(mixT("Wave {0} stopped: +${1}", H.round, pay));
  [523, 659, 784].forEach((f, i) => setTimeout(() => _A(f, .3, "triangle", .18), i * 130));
  window.mixProgress?.wave(H.round); window.mixMate?.("round", { result: "win" });
}
function invClear() {
  invRevive(); invCheer();
  H.round++; H.brk = INV_BREAK;
  UA.forEach((u) => invAlly(u) && !u.net && invReady(u));
}

function invSay(text) { lA("msg").textContent = text; H.sayT = 3.5; }

/** Every frame: the clock, for every player */
function invClock(dt) {
  H.t = H.brk > 0 ? H.brk : 999;
  if (H.sayT > 0 && (H.sayT -= dt) <= 0 && C.alive) lA("msg").textContent = "";
  invBars();
  if (H.brk > 0) {
    const before = invNext();
    H.brk = Math.max(netRole == 2 ? .01 : 0, H.brk - dt); // the host says when the wave begins
    if (invNext() < before && before <= 6) _A(before > 1 ? 660 : 990, .08, "square", .1);
  }
  H.shopT = Math.max(0, H.brk);
}
/** Every frame: robots and waves, in place of the clock of the other modes; not for guests */
function invTick(dt) {
  const rest = H.brk > 0;
  invClock(dt);
  for (const u of UA) if (invAlly(u) && !u.net) u.rs[u.w] = l0[u.w].m;
  if (rest) return void (H.brk > 0 || invWave());
  if (H.left.length && (H.spawnT -= dt) <= 0 && Dt(0) < invAlive()) { invSpawn(); H.spawnT = Math.max(.35, 1.5 - H.round * .08) * (.6 + q() * .8) / invCrowd(); }
  if (Dt(1) == 0) { if ((H.fallT += dt) > 1.6) invEnd(); return; }
  H.fallT = 0;
  if (!invLeft()) invClear();
}

function invEnd() {
  const held = H.round - 1, record = window.mixProgress?.best() ?? 0, good = held > 0 && held >= record;
  if (netRole == 1) { netQueue.push(...netChanges(true)); netPush("o", -2, -2); netFlush(); }
  H.over = true; netOver = 15; netVote = { maps: [], by: new Map() }; netVoteShow();
  Dh(good ? "win" : "lose", mixT("Waves stopped: {0}", held) + " \xB7 " + (good ? mixT("Your best result!") : mixT("Best: {0}", record)), mixT("THE LINE HAS FALLEN"));
  document.exitPointerLock();
}

/** Where a fighter goes when nobody is in sight */
function invGoal(t, stuck) {
  if (!stuck && invAlly(t) && t.gl && t.wp.length) return;
  let to = { x: t.px, z: t.pz };
  if (invAlly(t)) { // the defenders walk up and down behind the sandbags, with short stops
    if (!stuck && q() < .3) { t.holdT = .8 + q() * 1.5; t.gl = null; t.wp = []; return; }
    to = { x: Math.max(-44, Math.min(44, t.home + (q() * 2 - 1) * 16)), z: WAR_LINE + 1.8 + q() * 6.5 };
  } else {
    let d = t.z > WAR_LINE - 22 ? 1e9 : 30;
    for (const u of [C, ...UA]) { if (u.team != 1 || (u === C ? !C.alive : u.dead)) continue; const l = PA(u.x - t.x, u.z - t.z); if (l < d) { d = l; to = { x: u.x, z: u.z }; } }
    if (!stuck && t.gl && t.wp.length && PA(t.gl.x - to.x, t.gl.z - to.z) < 5) return;
  }
  let wp = It(t.x, t.z, to.x, to.z, t, 0, 0);
  if (!wp && invAlly(t)) wp = [];
  if (!wp) { to = De(); wp = It(t.x, t.z, to.x, to.z, 0, 0, 0) || []; wp.length || (t.holdT = .6); }
  t.gl = wp.length ? { k: "def", pr: 1, x: to.x, z: to.z, y: 0 } : null; t.wp = wp; t.stuck = 0;
}
/** A step of a bot; the defenders never leave the line, also not in a fight. */
function invStep(t, x0, z0, r) {
  if (invAlly(t)) {
    const z = t.z + z0;
    if (z0 < 0 ? z < WAR_LINE + 1 : z > WAR_LINE + 10.5) z0 = 0;
    if (Math.abs(t.x + x0) > 48 && t.x * x0 > 0) x0 = 0;
  }
  Ki(t, x0, z0, r);
}

/* ----- ammo containers: E fills all weapons, an empty one costs money ----- */
const invFull = () => zA.every((g, i) => !g.mag || !x1[i] || g.ammo >= g.mag && g.res >= g.mag * 3);
const invNear = (u) => WAR_CANS.findIndex(([X, Z]) => PA(u.x - X, u.z - Z) < 2.6);
/** Player u uses container i. Returns 1 for a refill of the container, 0 for ammo. */
function invTake(i) {
  const paid = H.cans[i] > 0 ? 0 : 1;
  H.cans[i] = paid ? INV_USES : H.cans[i] - 1;
  return paid;
}
function invUse() {
  const i = H.over || !C.alive ? -1 : invNear(C);
  if (i < 0 || (H.cans[i] > 0 ? invFull() : C.money < INV_REFILL)) return;
  netRole == 2 ? window.mixNet.send(0, JSON.stringify([["e", i]])) : invGet(invTake(i));
}
/** This player has used a container. */
function invGet(paid) {
  if (paid) C.money = Math.max(0, C.money - INV_REFILL);
  else zA.forEach((g, i) => { if (g.mag && x1[i]) { g.ammo = g.mag; g.res = Math.max(g.res, g.mag * 3); } });
  I0(mixT(paid ? "The ammo container is full again" : "All your weapons are full of ammo"));
  [440, 620, 880].forEach((f, k) => setTimeout(() => _A(f, .07, "square", .1), k * 80));
}
function invHint() {
  const i = C.alive && !H.over ? invNear(C) : -1;
  if (i < 0) return "";
  const n = H.cans[i], note = (text) => "<small>" + text + "</small>";
  if (!n && C.money < INV_REFILL) return note(mixT("Empty container \xB7 a refill costs ${0}", INV_REFILL));
  if (n && invFull()) return note(mixT("Ammo container: {0} of {1}", n, INV_USES) + " \xB7 " + mixT("your ammo is full"));
  return (n ? mixT(Ctp ? "FILL ALL AMMO" : "Press <kbd>E</kbd> to fill all ammo") : mixT(Ctp ? "REFILL FOR ${0}" : "Press <kbd>E</kbd> to refill the container for ${0}", INV_REFILL))
    + " " + note(mixT("Ammo container: {0} of {1}", n, INV_USES));
}
/** Green bar: uses that are left, red: empty */
const invBars = () => dA.cans?.forEach((bar, i) => {
  const n = H.cans[i];
  if (bar.n === n) return;
  bar.n = n; bar.scale.x = n ? n / INV_USES : 1; bar.position.x = WAR_CANS[i][0] - (n ? (1 - n / INV_USES) / 2 : 0);
  bar.material.color.setHex(n ? 0x5dff6a : 0xff3b24);
});

/* ----- online ----- */
const invState = () => [H.round, H.brk > 0 ? 1 : 0, netRound(H.brk), H.left.length, H.cans];
/** A guest hears from the host how the match goes. */
function invHear([round, rest, brk, left, cans]) {
  if (rest && !(H.brk > 0) && round > H.round) invCheer();
  const starts = !rest && (H.brk > 0 || round != H.round);
  H.round = round; H.left = Array(left); H.cans = cans;
  if (starts) invAlarm();
  else if (rest && Math.abs(H.brk - brk) > .6) H.brk = brk;
}
/** The host left and this player runs the robots now. */
function invAdopt() {
  let n = 0;
  UA.forEach((u) => {
    if (u.net) return;
    const { x, y, z, yaw, hp, dead } = u;
    u.inv = true;
    u.team ? (Ht(u), invReady(u, n++)) : invRobot(u, u.kind ?? "soldier");
    Object.assign(u, { x, y, z, yaw, hp: dead ? 0 : Math.min(hp, u.mhp), dead });
    if (dead) { u.dt = 9; u.g.visible = false; }
  });
  H.left = Array.from({ length: H.left.length }, invPick); H.spawnT = 1; H.fallT = 0;
}

/** Some robots leave rounds for the weapon of the player. */
function invDrop(t) {
  if (t.team || q() > (t.kind == "heavy" || t.kind == "titan" ? 1 : .3)) return;
  const gun = netRole ? [0, 1, 3, 4][q() * 4 | 0] : v8() ?? Csa(); // online every player has other weapons
  zA[gun]?.mag && netAmmo({ o: t, x: t.x, y: 0, z: t.z, am: l0.map((_, i) => i == gun ? zA[gun].mag : 0), life: 40 });
}

/* ----- what the screen shows ----- */
function invScore() {
  const rest = H.brk > 0, box = (side, c, small, big) => `<div class="tb ${side}" style="--c:${c}">${side == "l" ? `<small>${small}</small><b>${big}</b>` : `<b>${big}</b><small>${small}</small>`}</div>`;
  return box("l", "#e24b3a", mixT("Robots"), rest ? invCount(H.round) : invLeft())
    + `<div id="tm" class="${rest && H.brk <= 5 ? "low" : ""}">${rest ? "0:" + String(invNext()).padStart(2, "0") : mixT("WAVE {0}", H.round)}<small>${rest ? mixT("WAVE {0} IS COMING", H.round) : mixT("HOLD THE LINE")}</small></div>`
    + box("r", "#f0b52e", mixT("Defenders"), Dt(1)) + `<div id="kd">${mixT("Kills {0}", C.kills)} &nbsp; ${mixT("Deaths {0}", C.deaths)}</div>`;
}
const invHumans = () => [C, ...UA.filter((u) => u.team == 1)].sort((a, b) => (b.kills | 0) - (a.kills | 0));
const invTable = () => `<div class="ec" style="--c:#f0b52e"><div class="eh"><b>${mixT("DEFENDERS")}</b><small>${mixT("Kills")}</small></div>${invHumans().map((u, i) => `<div class="er${u === C ? " me" : ""}"><span>${i + 1}</span>${Cntg(u)}<span>${u.kills | 0}</span></div>`).join("")}</div>`;
const invTab = () => `<div class="th"><span>${mixT("Invasion")}</span><span>${mixT("WAVE {0}", H.round)}</span></div><div class="tt" style="--c:#f0b52e"><b>${mixT("DEFENDERS")}</b><b></b></div><table><tr><th>#<th>${["Player", "Alive", "Kills", "Deaths", "Score"].map((k) => mixT(k)).join("<th>")}</tr>${Li(invHumans())}</table>`;

/* ----- starting and leaving ----- */
let invBefore = null; // what the player had chosen for the other modes
function invSet() {
  invBefore ??= [d9, p9, g8, Cchr, LA.side];
  d9 = WAR_MAP; p9 = 5; g8 = 1; Cchr = 1;
}
const invGo = () => { invSet(); Uh(); };
function invLeave() {
  if (!invBefore) return;
  [d9, p9, g8, Cchr, LA.side] = invBefore; invBefore = null;
}
function yh(t,A){if(t.dead){t.dt+=A;let g=Math.min(1,t.dt*2.2),d=1-(1-g)*(1-g),w=t.g;w.rotation.x=d*1.5,w.rotation.z=t.dv*.5*d,w.rotation.y=t.yaw+t.dv*.9*d,w.position.y=t.y+Math.sin(Math.min(1,g*1.6)*Math.PI)*.35,w.up.rotation.x=.5*Math.sin(g*Math.PI),lookPose(w,t.look=(t.look||0)*(1-g)),w.lg[0].rotation.x=-.9*d,w.lg[1].rotation.x=.6*d,w.kn[0].rotation.x=-.5*d,w.kn[1].rotation.x=-1.2*d,w.lg.forEach(y=>y.position.y=w.f.hip),w.up.position.y=w.f.hip,w.arm.scale.set(1,1,1),w.arm2.scale.set(1,1,1),w.arm.rotation.set(.4*d,0,-1.9*d),w.arm2.rotation.set(.3*d,0,1.6*d),w.hold.rotation.x=1.4*d,t.rt-=A,t.rt<=0&&!H.over&&(H.mode==1||t.swap)&&netRole!=2&&Ht(t);return}t.net&&netMove(t,A);if(Cbv(t,A))return;if(t.net)return Cya(t,A,t.ws);let e=t.st&&H.inv?t.st:y8[F0];t.kits>0&&t.hp<s0(t)*.5&&(t.kits--,t.hp=Math.min(s0(t),t.hp+50));let n=t.tg;if(n&&(n.dead||n===C&&!C.alive)&&(n=t.tg=null),t.blind>0&&(t.blind-=A,n=t.tg=null,t.scan=.3),t.scan-=A,t.nl-=A,t.fl-=A,t.hurtT-=A,t.cvCd-=A,t.wsT-=A,t.det-=A,t.noRet-=A,t.noAdv-=A,t.noStr-=A,t.cvT>0&&(t.cvT-=A),t.scan<=0){t.scan=.25;let g=t.tg;n=t.tg=null;let d=1e9;for(let w of[C,...UA]){if(w===t||w.dead||w===C&&!C.alive||!c0(t,w)||osSafe(w))continue;let y=PA(w.x-t.x,w.z-t.z);if(y>=65)continue;let M=y-(w===g?4:0)-(w.hp<40?8:0);if(H.mode==0)for(let _ of UA)_!==t&&!_.dead&&_.team==t.team&&_.tg===w&&(M-=6);if(M>=d)continue;let E=t.y+1.6-.5*t.ch;(z5(t,E,w,w.y+1.4-.5*(w.ch||0))||z5(t,E,w,w.y+1.7-.8*(w.ch||0)))&&(d=M,n=t.tg=w)}n?(t.visT=F1,t.hid=!1,H.mode==0&&l6(t.team,n)):g&&!g.dead&&!(g===C&&!C.alive)&&F1-t.visT<1.2&&!invAlly(t)&&PA(g.x-t.x,g.z-t.z)<65?(n=t.tg=g,t.hid=!0):t.hid=!1}let i=0,r=t.yaw,Y=t.yaw;if(n){let g=n.x-t.x,d=n.z-t.z,w=PA(g,d);if(t.seen+=A,t.crT-=A,t.crT<=0&&(t.crT=1+q()*2,t.cw=w>10&&q()<.5?1:0),t.yaw=Math.atan2(-g,-d),r=t.yaw,t.blkT>.5&&(t.blkT=0,t.det=1.6,t.noRet=1.5,t.wp=It(t.x,t.z,n.x,n.z,0,t.y,n.y)||[],t.gl=null,t.wp.length||(t.det=0,t.noAdv=3,t.noStr=1.2)),t.hid){t.apT-=A,t.apT<=0&&(t.apT=.6,t.wp=It(t.x,t.z,n.x,n.z,0,t.y,n.y)||[],t.gl=null);let y=yt(t);y!==null&&(r=t.yaw=F5(t,y),i=e.spd)}else if(t.seen>e.react){t.cd-=A,t.gt-=A,t.gt<=0&&(t.gt=3+q()*4,Sh(t,n,w));let y=d6(t,w>38?t.own[3]?3:6:w<4?2:w<14&&t.own[4]?4:w<22&&t.own[7]?7:w<22&&t.own[5]?5:t.pref);y!=t.w&&!t.swT&&(t.wsT<=0||t.am[t.w]+t.rs[t.w]<=0)&&(t.swT=.5,t.nw=y,t.wsT=4),t.cd<=0&&!t.rlT&&!t.swT&&!(H.re>0)&&(t.cd=Math.max(t.cd,-A)+e.rate*l0[t.w].r*(.8+q()*.4),fh(t,n,w));let M=uh[t.w],E=t.role=="anchor"&&H.mode==0;if(t.sdT-=A,t.sdT<=0&&(t.sdT=1+q()*1.4,t.sd=q()<.7?-t.sd:t.sd),t.cvT<=0&&t.cvCd<=0&&t.hp<s0(t)*.4&&t.w!=2){t.cvCd=7;let _=vh(t,n);_&&(t.wp=_,t.gl=null,t.cvT=4.5)}if(t.cvT>0){let _=yt(t);_!==null?(r=_,i=e.spd):t.cvT=0}else if(t.det>0&&t.wp.length){let _=yt(t);_!==null&&(r=_,i=e.spd*(Cb.o===t?.9:.8))}else t.w==2?i=w>2&&t.noAdv<=0?e.spd:0:w<M*.5&&t.noRet<=0?(i=e.spd*.6,r=t.yaw+Math.PI):w>M*1.4&&!E&&t.w!=3&&t.w!=6&&t.noAdv<=0?(i=e.spd*.7,r=F5(t,r)):t.w!=3&&t.w!=6&&t.noStr<=0&&(xh(t,t.yaw+t.sd*1.4)&&(t.sd=-t.sd),i=e.spd*.7,r=t.yaw+t.sd*1.4)}}else if(t.seen=0,t.cw=0,t.cvT>0){let g=yt(t);g!==null?(r=t.yaw=g,i=e.spd):t.cvT=0}else{t.rpT-=A;let g=!1;t.stuck>.8&&(t.stuck=0,F1-t.stkT>10&&(t.stk=0),t.stkT=F1,t.stk++,wh(t.x-Math.sin(t.md)*1.2,t.z-Math.cos(t.md)*1.2,t.y),t.stk>=2&&Di(t),g=!0,t.rpT=0),(g||!t.gl&&!(t.holdT>0)||t.rpT<=0)&&(Bh(t,g),t.rpT=.8+q()*.5);let d=yt(t);if(d!==null)r=t.yaw=F5(t,d),i=e.spd;else if(t.holdT>0){t.holdT-=A;let w=V5(t.team?0:1);t.yaw=Math.atan2(-(w.x-t.x),-(w.z-t.z))+Math.sin(F1*.8+t.id)*1}else t.gl&&Eh(t)}Cid(t,A),i||(n?(r=t.yaw+t.sd*1.5,i=e.spd*.65):(r=t.yaw=Cav(t,t.yaw),i=e.spd*.7));let Td=Cwr(t.yaw-Y),Ts=Math.max(-1,Math.min(1,Td*Math.min(1,A*9)/(A*(n&&!t.hid?8:5))))*A*(n&&!t.hid?8:5),Tm=r===t.yaw;t.yaw=Y+Ts;if(i)Tm?(r=t.yaw,i*=Math.max(.05,Math.cos(Td-Ts))):r=Cav(t,r);if(i*=1-.5*t.ch,t.md=r,t.ws=i,i){let g=t.x,d=t.z,w=-Math.sin(r),y=-Math.cos(r),M=!1;n&&(dA.vx?!Cxl(t,t.x+w*1.2,t.z+y*1.2):dA.hf&&!$5(t.x,t.z,t.x+w*1.2,t.z+y*1.2))?M=!0:((H.inv?invStep:Ki)(t,w*i*A,y*i*A,.4),M=PA(t.x-g,t.z-d)<i*A*.3),M&&(i=0),M&&(t.wdB+=A),n?M?(t.sd=-t.sd,t.sdT=.5,t.blkT+=A):t.blkT=Math.max(0,t.blkT-A):t.stuck=M?t.stuck+A:0}else t.blkT>0&&(t.blkT=Math.max(0,t.blkT-A));if(t.ws>0&&(t.wdT==0&&(t.wdX=t.x,t.wdZ=t.z,t.wdI=0,t.wdB=0),t.wdT+=A,t.wdI+=t.ws*A,t.wdT>=1.5)){let g=PA(t.x-t.wdX,t.z-t.wdZ);t.wdI>1.2&&t.wdB>.3*t.wdT&&g<.25*t.wdI&&(t.stkC=F1-t.stkT2<8?t.stkC+1:1,t.stkT2=F1,n?(t.noStr=t.noRet=t.noAdv=2,t.det=0,t.stkC>=2&&Di(t)):t.stuck=1),t.wdT=0}if(dA.hf||dA.vx){let g=c8(t.x,t.z,t.y+(dA.vx?.8:a8));t.y+=Math.max(-18*A,Math.min(14*A,g-t.y))}if(t.rlT>0&&(t.rlT-=A,t.rlT<=0)){t.rlT=0;let g=t.w;if(g!=2){let d=Math.min(l0[g].m-t.am[g],t.rs[g]);t.am[g]+=d,t.rs[g]-=d}}t.swT>0&&(t.swT-=A,t.swT<=0&&(t.swT=0,t.w=t.nw));Cya(t,A,i)}function Cya(t,A,i){t.ph+=i?A*i*2.4:0;let s=Math.min(1,i/3),o=Math.sin(t.ph)*.9*s,a=t.g,c=a.up,l=t.rlT>0,h=t.swT>0,f=performance.now()/1e3;t.ch+=(t.cw-t.ch)*Math.min(1,A*8);let u=t.ch,p=l?1-t.rlT/2:0,m=.25*u*a.f.hip/f1.hip;a.lg[0].rotation.x=o+.9*u,a.lg[1].rotation.x=-o+.9*u,a.kn[0].rotation.x=-(Math.max(0,Math.cos(t.ph))*.8*s+1.7*u),a.kn[1].rotation.x=-(Math.max(0,-Math.cos(t.ph))*.8*s+1.7*u),a.lg.forEach(g=>g.position.y=a.f.hip-m),c.position.y=a.f.hip-m,c.rotation.set(-.12*s-.25*u,o*.12+(l?.2:0),Math.sin(t.ph)*.04*s),l?(f8(a,t.w,ch(t.w,p)),a.hm.visible=p>.2&&p<.4||p>.6&&p<.85):(f8(a,t.w),a.hm.visible=!1);let B=a.guns[t.w].mag;B&&(B.visible=!(l&&p>.2&&p<.85)),l&&p>.4&&!t.rd&&(t.rd=1,V1(a.arm.localToWorld(new x(0,0,-f1.L)),{x:0,y:0,z:0},1,2763306,.3,.14,1.1)),l||(t.rd=0),a.hold.rotation.set(l?-.3:h?-.6:t.w==2?.5:0,l?.3:0,l?.35:0),a.guns.forEach((g,d)=>g.visible=d==t.w),a.position.set(t.x,t.y+Math.abs(Math.sin(t.ph))*.07*s,t.z),a.rotation.y=t.yaw,swingBody(t),lookBody(t,A)}var F2=[],X1=[],u6=[mixT("AK-47"),mixT("PISTOL"),mixT("KATANA"),mixT("AWM"),mixT("SHOTGUN"),mixT("UZI PRO"),mixT("SNIPER RIFLE"),mixT("MINIGUN"),mixT("MS-30"),mixT("KELTEC RFB"),mixT("THUNDER"),mixT("DESERT EAGLE")],Qh={5:mixT("Frag grenade"),6:mixT("Flashbang"),7:mixT("Smoke grenade")};function d6(t,A){let e=n=>t.own[n]&&(n==2||t.am[n]+t.rs[n]>0);if(e(A))return A;for(let n of[0,8,9,7,5,4,10,11,1,6,3,2])if(e(n))return n;return 2}function Mh(t){let B=H.bw||LA.bw,W={0:.2,8:.15,9:.13,5:.15,4:.12,3:.09,6:.09,7:.07},s=[1,1,10,11].filter(n=>B[n]),S=s[q()*s.length|0],M=i9.filter(n=>B[n]),r=q()*M.reduce((a,n)=>a+W[n],0),P=M.find(n=>(r-=W[n])<0)??M[M.length-1],A=[0,1,2,3,4,5,6,7,8,9,10,11].map(n=>n==2?!!B[2]:n===P||n===S);A.some(Boolean)||(A[Tl(0)]=!0),Object.assign(t,{own:A,am:l0.map(e=>e.m),rs:l0.map((e,n)=>n==2?0:e.m*2),gr:{5:q()<.25?1:0,6:q()<.2?1:0,7:q()<.15?1:0},kits:q()<.3?1:0,ar:[0,0,0,0,0,0,0,1,1,1,1,1,1,2,2,2,2,3,3,3][q()*20|0],pref:q()<.25?S??0:0}),t.w=t.nw=d6(t,t.pref),Cws(t.g,t.ar)}function d8(t){KA.remove(t.g),t.g.traverse(A=>{A.geometry&&A.geometry.dispose(),A.material&&A.material.dispose()})}function p6(){X1.forEach(d8),X1.length=0,F2=[]}function g6(t,A,e,n,i,Y,I,O=0){if(netRole&&I==null){if(netRole==2)return netPush("+",0,t,A,netRound(e),netRound(n),i||0,netRound(Y||0));I=netItem++,netPush("+",I,t,A,netRound(e),netRound(n),i||0,netRound(Y||0),O)}Y=dA.vx?c8(e,n,Y):U2(e,n);let r=new e1,s=new e1,o;t=="w"?(o=b0(A),o.scale.setScalar(1.25),o.position.z=[.5,.2,.55,.65,.38,.22,.65,.44,.51,.36,.26,.2][A]):t=="k"?(o=o2("kit"),o.scale.setScalar(1.3)):(o=o2({5:"frag",6:"flash",7:"smoke"}[A]),o.scale.setScalar(2.2)),s.add(o),s.position.y=.4,r.add(s);let a=new OA(new de(.5,.5,.02,16),new d2({color:t=="w"?16757818:t=="k"?3129162:14540253,transparent:!0,opacity:.35,depthWrite:!1}));a.position.y=.03,r.add(a),r.position.set(e,Y,n),KA.add(r),X1.push({id:I,y:Y,g:r,m:s,t,w:A,x:e,z:n,mag:i||0,life:60,ph:q()*6}),X1.length>60&&(d8(X1[0]),X1.shift())}function m6(t,A,y){for(let e=0;e<10;e++){let n=q()*6.283,i=.8+q()*1.3,r=t+Math.cos(n)*i,s=A+Math.sin(n)*i;if(Math.abs(r)<dA.S-1&&Math.abs(s)<dA.S-1&&h0(r,s,.3,y)&&o8({x:t,z:A,y},{x:r,z:s}))return{x:r,z:s}}return{x:t,z:A}}function B6(t){if(H.gg||H.os)return;if(H.inv)return invDrop(t);let A=t===C,e=[],n=[0,0,0,0,0,0,0,0,0,0,0,0];if(A){[0,3,4,5,6,7,8,9,10,11].forEach(i=>x1[i]&&e.push(["w",i,zA[i].ammo||0])),[5,6,7].forEach(i=>{for(let r=0;r<l2[i];r++)e.push(["g",i])});for(let i=0;i<D2;i++)e.push(["k",0]);n[0]=zA[0].res||0,n[3]=zA[3].res||0,n[4]=zA[4].res||0,n[5]=zA[5].res||0,n[6]=zA[6].res||0,n[7]=zA[7].res||0,[8,9,10,11].forEach(i=>n[i]=zA[i].res||0),n[1]=(zA[1].ammo||0)+(zA[1].res||0),zA.forEach(i=>{i.mag&&(i.ammo=0,i.res=0)}),x1=[!1,!0,!0,!1,!1,!1,!1,!1,!1,!1,!1,!1],l2={5:0,6:0,7:0},D2=0,C.ar=0}else{[0,3,4,5,6,7,8,9,10,11].forEach(i=>t.own[i]&&e.push(["w",i,t.am[i]])),[5,6,7].forEach(i=>{for(let r=0;r<t.gr[i];r++)e.push(["g",i])});for(let i=0;i<t.kits;i++)e.push(["k",0]);n[0]=t.rs[0],n[3]=t.rs[3],n[4]=t.rs[4],n[5]=t.rs[5],n[6]=t.rs[6],n[7]=t.rs[7],[8,9,10,11].forEach(i=>n[i]=t.rs[i]),n[1]=t.am[1]+t.rs[1],t.own=[!1,!1,!1,!1,!1,!1,!1,!1],t.gr={5:0,6:0,7:0},t.kits=0}e.forEach(([i,r,s])=>{let o=m6(t.x,t.z,t.y);g6(i,r,o.x,o.z,s,t.y)}),n.some(i=>i>0)&&netAmmo({o:t,y:t.y,x:t.x,z:t.z,am:n,life:30})}function Ch(t,A,e){let n=t===C,i=n?zA[A].mag:l0[A].m,r=n?zA[A].ammo:t.am[A],s=n?zA[A].res:t.rs[A],o=0;if(r<=0&&!(n&&S1)){let c=Math.min(i,e);r=c,e-=c,o+=c}let a=Math.max(0,Math.min(e,i*3-s));return s+=a,o+=a,n?(zA[A].ammo=r,zA[A].res=s):(t.am[A]=r,t.rs[A]=s),o}function Csw(n){let o=[1,10,11].find(k=>k!=n&&x1[k]);if(o){let r=(zA[o].res||0)+(o==1?zA[o].ammo:0);zA[o].res=0,o==1?(x1[1]=!1,zA[1].ammo=0):e6(o),zA[n].res+=r}}function Th(t,A){let e=t===C,n=A.w;return A.t=="w"?Cno(e?x1:t.own,n)?!1:(e?(x1[n]=!0,zA[n].ammo=Math.min(A.mag,zA[n].mag),zA[n].res=0,n>9&&Csw(n),(gA==1||gA==2)&&c2(n),I0(mixT("Picked up {0}",u6[n])),_A(700,.08,"triangle",.15)):(t.own[n]=!0,t.am[n]=Math.min(A.mag,l0[n].m),t.rs[n]=0,n>9&&t.own[1]&&(t.own[1]=!1,t.rs[n]=t.rs[1]+t.am[1],t.w==1&&(t.w=t.nw=n))),!0):A.t=="k"?(e?D2>=3:t.kits>=3)?!1:(e?(D2++,I0(mixT("Picked up medkit")),_A(660,.1,"sine",.15)):t.kits++,!0):(e?l2[n]>=Gt[n]:t.gr[n]>=Gt[n])?!1:(e?(l2[n]++,I0("Picked up "+Qh[n]),_A(500,.08,"triangle",.15)):t.gr[n]++,!0)}function Ph(t,A){return A.t=="w"?!Cno(t.own,A.w):A.t=="k"?t.kits<3:t.gr[A.w]<Gt[A.w]}function _h(t){let A=null,e=30;for(let n of X1){if(!Ph(t,n))continue;let i=PA(n.x-t.x,n.z-t.z);i<e&&(e=i,A=n)}for(let n of F2){if(n.o===t)continue;let i=PA(n.x-t.x,n.z-t.z);i<e&&[0,1,3,4,5,6,7,8,9,10,11].some(r=>t.own[r]&&Cfm(r).some(a=>n.am[a]>0)&&t.rs[r]<l0[r].m*2)&&(e=i,A=n)}return A}function bh(t){if(!H.on)return;let A=performance.now()/1e3,e=[];C.alive&&e.push(C),UA.forEach(n=>{n.dead||n.net||e.push(n)});for(let n=X1.length-1;n>=0;n--){let i=X1[n];if(i.life-=t,i.life<=0){d8(i),X1.splice(n,1);continue}i.nt=Math.max(0,(i.nt||0)-t),i.m.rotation.y+=t*1.6,i.m.position.y=.4+Math.sin(A*2+i.ph)*.08,i.g.visible=i.life>5||Math.floor(i.life*6)%2==0;for(let r of e)if(!(Math.abs(r.y-(dA.vx?i.y:U2(i.x,i.z)))>1.2||PA(r.x-i.x,r.z-i.z)>1.1||r===C&&i.nt>0)&&Th(r,i)){netTaken(i),d8(i),X1.splice(n,1);break}}for(let n=F2.length-1;n>=0;n--){let i=F2[n];i.life-=t;for(let r of e){if(Math.abs(r.y-(dA.vx?i.y:U2(i.x,i.z)))>1.2||PA(r.x-i.x,r.z-i.z)>2.4)continue;let s=r===C?x1:r.own;for(let o of[0,1,3,4,5,6,7,8,9,10,11])if(s[o])for(let a of Cfm(o)){if(i.am[a]<=0)continue;let c=Ch(r,o,i.am[a]);c>0&&(i.am[a]-=c,r===C&&(I0("+"+c+" "+Cnm(o)),_A(600,.06,"square",.08)))}}(i.life<=0||!i.am.some(r=>r>0))&&F2.splice(n,1)}}function Sh(t,A,e){let n=t.gr[5]>0&&e>8&&e<30?5:t.gr[6]>0&&e>6&&e<26?6:t.gr[7]>0&&t.hp<50&&e>5?7:0;if(!n)return;t.gr[n]--;let i=A.x-t.x,r=A.z-t.z,s=PA(i,r)||1,o=i/s,a=r/s,c=Math.max(2,s*(n==7?.4:1)),l=Math.max(.5,Math.min(1.6,c/14)),h=c/l,f=(11*l*l-1.28)/l,u=new OA(new S2(.12,8,6),x8({5:3824170,6:15263976,7:8947848}[n]));u.position.set(t.x+o*.5,t.y+1.4,t.z+a*.5),KA.add(u),St.push({m:u,k:n,o:t,v:new x(o*h,f,a*h),t:l+(n==5?.5:.3)}),netGrenade(St[St.length-1])}function Ih(){let t;for(let e=0;e<40;e++){let n=De();if(i0.every(i=>PA(i.x-n.x,i.z-n.z)>14)){t=n;break}}if(!t)return;netKit(t)}function netKit(t){let A=new e1;O1(A,.5,.5,.5,16053492,0,.25,0),O1(A,.36,.04,.1,3129162,0,.52,0),O1(A,.1,.04,.36,3129162,0,.52,0),A.position.set(t.x,t.y??U2(t.x,t.z),t.z),KA.add(A),i0.push({y:t.y,g:A,x:t.x,z:t.z,life:20})}function Fh(t){if(netRole==2)return netClock(t);if(!(!H.on||H.over)){if(H.inv)return invTick(t);if(H.mode==0&&H.rb>0){H.rb-=t,H.rb<=0&&(H.round>=7?Ri():kh());return}if(H.re>0){H.re-=t,H.re<=0&&(H.re=0,Hh());return}H.t-=t,H.mt-=t,H.t<=10&&H.t>0&&Cb.s!=2&&Math.ceil(H.t)!=Ti&&(Ti=Math.ceil(H.t),_A(880,.08,"square",.1)),H.shopT>0&&(H.shopT-=t);for(let A=i0.length-1;A>=0;A--){let e=i0[A];if(e.life-=t,e.life<=0){Ih(),KA.remove(e.g),i0.splice(A,1);continue}e.g.visible=e.life>3||Math.floor(e.life*6)%2==0,e.g.rotation.y+=t*2;for(let n of[C,...UA])if(!(n.dead||n===C&&!C.alive||n.hp>=s0(n)||dA.vx&&Math.abs(n.y-e.y)>1.2||PA(n.x-e.x,n.z-e.z)>1.1)){n.hp=Math.min(s0(n),n.hp+40),n===C&&(I0(mixT("+40 HP")),_A(660,.12,"sine",.18),setTimeout(()=>_A(990,.2,"sine",.18),90)),KA.remove(e.g),i0.splice(A,1);break}}H.mode==1?H.t<=0&&Ri():H.cl?Cbe():([0,1].some(A=>(UA.some(e=>e.team==A)||!C.spec&&C.team==A)&&Dt(A)==0)||H.t<=0)&&Lh()}}function Ri(){netRole==1&&(netQueue.push(...netChanges(!0)),H.nw=netBest(),netPush("o",H.gw?H.gw.id:-2,H.nw?H.nw.id:-2),netVoteStart()),netOver=15,H.over=!0;let t,me=!1;if(H.mode==0)t=(H.ts[0]==H.ts[1]?mixT("DRAW"):H.ts[0]>H.ts[1]?mixT("TERRORISTS WIN!"):mixT("SPECIAL FORCES WIN!"))+` ${mixT("T")} ${H.ts[0]} : ${H.ts[1]} ${mixT("SF")}`;else{let A=C.spec?null:C;UA.forEach(e=>{(!A||Cgr(e)>Cgr(A))&&(A=e)}),A=H.gw||netRole&&H.nw||A,me=A===C,t=A?(A===C?mixT("YOU WIN!"):mixT("{0} WINS!",U0(A)))+" "+(H.gg?H.gw?mixT("(katana kill)"):mixT("(level {0})",A.lv+1):mixT("({0} kills)",A.kills)):mixT("NO WINNER")}Dh(C.spec?"draw":H.mode==0?H.ts[0]==H.ts[1]?"draw":H.ts[C.team]>H.ts[1-C.team]?"win":"lose":me?"win":"lose",t,C.spec?mixT("MATCH OVER"):0),document.exitPointerLock()}function Uh(){D0(),Lt(),_A(660,.15,"square",.12),setTimeout(()=>_A(880,.3,"square",.12),200),C.spec=g8==2,C.spec?C.team=0:C.team=LA.side=g8??LA.side,wA.t=null,wA.mode=wA.pm=0;let t=d9??0;if(B8[t].vx&&!B8[t].vx.rd)return Cxw(t);B8[t]!==dA&&ji(t),F0=LA.diff,H.bw=LA.bw.slice(),H.bs=JSON.stringify([LA.nt,LA.ns,LA.diff,LA.bw]),netRole&&(LA.name=netName(window.mixNet.name),netClear(),netRole==1&&(netConf=[LA.bt,LA.bs,LA.diff,LA.ff,LA.ba])),H.mode=+(p9==1||p9==3||p9==4),H.inv=p9==5,H.cl=p9==2&&!!B8[t].bs,H.gg=p9==3,H.os=p9==4,H.gw=null,C.lv=C.lk=C.gn=0,window.mixProgress?.start(H.inv?5:H.os?4:H.gg?3:H.cl?2:H.mode),H.on=!0,H.over=!1,H.t=H.os?OS_TIME:H.gg?1200:H.mode?120:180,H.ts=[0,0],H.round=1,H.rb=0,H.re=0,H.mt=H.os?1e9:6,C.kills=C.deaths=0,i0.forEach(A=>KA.remove(A.g)),i0.length=0,p6(),l9(),H.inv?invStart():(invRemove(),netRole==2?o9(0,0):netRole==1?o9(LA.bt,LA.bs):o9(LA.nt,LA.ns)),UA.forEach(A=>{if(A.inv)return;A.kills=0,A.deaths=0,A.lv=A.lk=A.gn=0,Ht(A)}),Xh(),c9(),Cbs(),C.spec||H.gg||H.os?(H.shopT=0,Rt=!1,R2.domElement.requestPointerLock()):(H.shopT=25,H.inv&&(netRole!=2&&invRevive(),invSupply()),Rt=!0,Re("shop")),netStarted()}function Dh(t,A,e){C.spec||window.mixProgress?.end(t=="win",UA.some(u=>H.mode||u.team!=C.team)),C.spec||window.mixMate?.("end",{result:t,kills:C.kills|0,deaths:C.deaths|0});L5=!0,Lt(),zl(t),setTimeout(()=>{L5=!1,E8()},4500),lA("menu").className="m-"+t,lA("ttl2").textContent=e||{win:mixT("VICTORY"),lose:mixT("DEFEAT"),draw:mixT("DRAW")}[t],lA("res2").textContent=A,lA("endb").innerHTML=Yh(),Q6("end")}var Rh=[mixT("Dust"),mixT("Desert"),mixT("Dust II"),mixT("Frozen Peaks"),mixT("Space Station"),mixT("Taiwan"),mixT("Level 0"),mixT("TDM Arena"),mixT("Industry"),mixT("Hallwyl Museum"),mixT("Invasion")],i8=!1,Gi="";function h9(t){i8=t&&Z1,lA("tab").style.display=i8?"block":"none",i8&&E6()}addEventListener("keydown",t=>{t.code=="Tab"&&(t.preventDefault(),R0()&&!C.spec&&!Ctp?t.repeat||x6():h9(!0))});addEventListener("keyup",t=>{t.code=="Tab"&&h9(!1)});function Li(t){return t.map((A,e)=>`<tr class="${A===C?"me":""}${(A===C?!C.alive:A.dead)?" dd":""}"><td>${e+1}</td><td class="nm">${Cntg(A)}</td><td>${(A===C?C.alive:!A.dead)?"&#9679;":"&#10006;"}</td><td>${A.kills||0}</td><td>${A.deaths||0}</td><td>${H.gg?A.lv+1:(A.kills||0)*2}</td></tr>`).join("")}function E6(){if(H.inv){let r=invTab();r!==Gi&&(Gi=r,lA("tab").innerHTML=r);return}let t=C.spec?UA.slice():[C,...UA],A=s=>s.slice().sort((o,a)=>Cgr(a)-Cgr(o)||(o.deaths||0)-(a.deaths||0)),e="<tr><th>#<th>"+["Player","Alive","Kills","Deaths"].map(k=>mixT(k)).join("<th>")+"<th>"+(H.gg?mixT("Level"):mixT("Score"))+"</tr>",n=Math.max(0,Math.ceil(H.t)),i=Math.floor(n/60)+":"+String(n%60).padStart(2,"0"),r=`<div class="th"><span>${Rh[B8.indexOf(dA)]}</span><span>${H.os?mixT("One Shot"):H.gg?mixT("Gun Game"):H.mode?mixT("Deadly Fight"):H.cl?mixT("Classic"):mixT("Team Fight")}</span><span>${i}</span></div>`;H.mode==0?[[0,mixT("TERRORISTS"),"#e8a33a"],[1,mixT("SPECIAL FORCES"),"#4a8cff"]].forEach(([s,o,a])=>{r+=`<div class="tt" style="--c:${a}"><b>${o}</b><b>${H.ts[s]}</b></div><table>${e}${Li(A(t.filter(c=>c.team==s)))}</table>`}):r+=`<div class="tt" style="--c:#ffb43a"><b>${mixT(H.gg?"LEADERBOARD \xB7 LEVEL":"LEADERBOARD")}</b><b>${H.gg?C.spec?"":C.lv+1:C.kills}</b></div><table>${e}${Li(A(t))}</table>`,r!==Gi&&(Gi=r,lA("tab").innerHTML=r)}var Hi="";function Gh(){if(H.inv){let a=invScore();a!==Hi&&(Hi=a,lA("score").innerHTML=a),i8&&E6();return}let t=Math.max(0,Math.ceil(H.t)),A=Math.floor(t/60)+":"+String(t%60).padStart(2,"0"),e,n,i,r,s,o;if(H.mode==0)e=H.ts[0],n=H.ts[1],i=mixT("Terrorists"),r=mixT("Special Forces"),s="#e8a33a",o="#4a8cff";else{let c=null;UA.forEach(l=>{(!c||Cgr(l)>Cgr(c))&&(c=l)}),e=H.gg?C.spec?"-":C.lv+1:C.kills,n=c?H.gg?c.lv+1:c.kills:0,i=C.spec?mixT("Spectator"):LA.name,r=c?mixT("Top: {0}",U0(c)):"-",s="#ffb43a",o="#d08a1e"}let a=`<div class="tb l" style="--c:${s}"><small>${i}</small><b>${e}</b></div><div id="tm" class="${(t<=10||Cb.s==2)&&H.on?"low":""}">${A}<small>${H.os?mixT("ONE SHOT \xB7 FIRST TO {0}",OS_GOAL):H.gg?mixT("GUN GAME \xB7 {0} LEVELS",Cgl.length):H.mode?mixT("DEADLY FIGHT"):(Cb.s==2?mixT("BOMB PLANTED AT {0}",mixT("AB")[Cb.k]):mixT("ROUND {0}/7",H.round))+" \xB7 "+mixT("{0} v {1} alive",Dt(0),Dt(1))}</small></div><div class="tb r" style="--c:${o}"><b>${n}</b><small>${r}</small></div><div id="kd">${mixT("Kills {0}",C.kills)} &nbsp; ${mixT("Deaths {0}",C.deaths)}</div>`;a!==Hi&&(Hi=a,lA("score").innerHTML=a),i8&&E6()}function Dt(t){return UA.filter(A=>(!A.dead||A.swap)&&A.team==t).length+(t==C.team&&(C.alive||C.swap)?1:0)}function Lh(){let t=Dt(0),A=Dt(1);H.rw=t>A?0:A>t?1:-1,H.re=2}function Hh(){let t=H.rw;C.spec||window.mixMate?.("round",{result:t<0?"draw":t==C.team?"win":"lose"}),t>=0&&H.ts[t]++,H.rb=4,lA("msg").textContent=(H.cl?H.why+" \xB7 ":"")+(t<0?mixT("ROUND DRAW"):C.spec?mixT(t?"SPECIAL FORCES WIN THE ROUND":"TERRORISTS WIN THE ROUND"):t==C.team?mixT("ROUND WON"):mixT("ROUND LOST"))+" \xB7 "+mixT("T")+" "+H.ts[0]+" : "+H.ts[1]+" "+mixT("SF"),C.money=Math.min(16e3,C.money+(t==C.team?2500:1500)),_A(t==C.team?880:t<0?600:300,.4,"triangle",.2)}function Nh(){netRole==2&&netPush("v");C.alive&&(C.alive=!1,C.hp=0,C.dd=0,lA("msg").textContent=mixT("SWITCHING SIDES"),A9(1.5),_A(80,.8,"sine",.3,35)),C.team=LA.side=1-C.team,C.swap=!0,C.rt=2.2,netRole==1&&(netPush("x",C.id),netPush("n",netCard(C)),netBalance()),I0(mixT(C.team?"You joined Special Forces":"You joined Terrorists"))}function kh(){netPush("r",H.round+1),netBalance(!0),H.round++,H.t=180,H.rb=0,H.re=0,p6(),l9(),UA.forEach(Ht),c9(),Cbs()}function Yh(){if(H.inv)return invTable();let t=C.spec?UA.slice():[C,...UA],A=e=>e.slice().sort((n,i)=>Cgr(i)-Cgr(n)).map((n,i)=>`<div class="er${n===C?" me":""}"><span>${i+1}</span>${Cntg(n)}<span>${H.gg?n.lv+1:n.kills||0}</span></div>`).join("");return H.mode==0?[[0,mixT("TERRORISTS"),"#e8a33a"],[1,mixT("SPECIAL FORCES"),"#4a8cff"]].map(([e,n,i])=>`<div class="ec" style="--c:${i}"><div class="eh"><b>${n}</b><b>${H.ts[e]}</b></div>${A(t.filter(r=>r.team==e))}</div>`).join(""):`<div class="ec" style="--c:#ffb43a"><div class="eh"><b>${mixT(H.gg?"LEADERBOARD \xB7 LEVEL":"LEADERBOARD")}</b><b>${H.gg?C.spec?"":C.lv+1:C.kills}</b></div>${A(t)}</div>`}function w6(){let t=UA.filter(A=>!A.dead&&(H.mode||C.spec||A.team==C.team));return t.length?t:UA.filter(A=>!A.dead)}function R0(){return H.on&&!H.over&&!C.alive&&!C.swap&&(C.spec||(C.dd||0)>1.3&&UA.some(t=>!t.dead))}function x6(){let t=w6();t.length&&(wA.t=t[(t.indexOf(wA.t)+1)%t.length])}function Ni(t,A){let e=n=>{n.g.bodyMesh.visible=n.g.head.visible=!0,n.g.arU&&(n.g.arU.visible=!0),n.tag&&(n.tag.visible=!n.dead)};wA.hid&&wA.hid!==t&&(e(wA.hid),wA.hid=null),t&&A?(t.g.bodyMesh.visible=t.g.head.visible=!1,t.g.arU&&(t.g.arU.visible=!1),t.tag&&(t.tag.visible=!1),wA.hid=t):t&&wA.hid===t&&(e(t),wA.hid=null)}function zh(t){if(!R0()){Ni(null,!1),wA.t=null,wA.mode=0,wA.pm=0;return}let A=w6(),e=wA.t;(!e||e.dead||!A.includes(e))&&(e=wA.t=A[0]),m2=0,GA.fov=75,GA.updateProjectionMatrix();let n=e?wA.mode:2;Ni(e,n==0),n!=wA.pm&&(n==2&&(wA.fx=GA.position.x,wA.fy=Math.max(GA.position.y,2.5),wA.fz=GA.position.z,e&&(C.yaw=e.yaw),C.pitch=-.25),wA.pm=n);let i=e?Math.sin(e.yaw):0,r=e?Math.cos(e.yaw):1,s=(e&&e.y||0)+1.72-.3*(e&&e.ch||0);if(n==0){let o=e.tg&&!e.tg.dead?e.tg:null;GA.position.set(e.x-i*.1,s,e.z-r*.1),GA.rotation.set(o?Math.atan2((o.y||0)+1.3-s,PA(o.x-e.x,o.z-e.z)):e.pit||0,e.yaw,0)}else if(n==1){let o={x:e.x,y:(e.y||0)+1.6,z:e.z},a=Math.hypot(i,.45,r),c={x:i/a,y:.45/a,z:r/a},l=Math.max(.6,Math.min(3.6,Ut(o,c,4,!0)-.3));GA.position.set(o.x+c.x*l,o.y+c.y*l,o.z+c.z*l),GA.lookAt(e.x,(e.y||0)+1.4,e.z)}else{let o=Math.cos(C.pitch),a=(I1.ShiftLeft?32:15)*t,c=(I1.KeyW?1:0)-(I1.KeyS?1:0)+(I1.jy||0),l=(I1.KeyD?1:0)-(I1.KeyA?1:0)+(I1.jx||0),h=(I1.KeyE?1:0)-(I1.KeyQ?1:0);wA.fx+=(-Math.sin(C.yaw)*o*c+Math.cos(C.yaw)*l)*a,wA.fz+=(-Math.cos(C.yaw)*o*c-Math.sin(C.yaw)*l)*a,wA.fy+=(Math.sin(C.pitch)*c+h)*a,wA.fx=Math.max(-dA.S+1,Math.min(dA.S-1,wA.fx)),wA.fz=Math.max(-dA.S+1,Math.min(dA.S-1,wA.fz)),wA.fy=Math.max((dA.vx?0:U2(wA.fx,wA.fz))+.5,Math.min(dA.cl?dA.cl-.3:45,wA.fy)),GA.position.set(wA.fx,wA.fy,wA.fz),GA.rotation.set(C.pitch,C.yaw,0)}}var A8=(t,A,e)=>{let n=Math.hypot(t,A,e);return[Math.atan2(-e,-A),Math.asin(t/n)]},Hf=[[0,[0,0]],[.2,A8(.73,-.32,-.1)],[.4,A8(.45,-.75,-.25)],[.6,A8(.15,-.3,-.25)],[.85,A8(.73,-.32,-.1)],[1,[0,0]]];var Vh=[[0,-.18,-.42],[0,-.17,0],null,[0,-.1,-.3],[0,-.1,-.22],[0,-.2,-.18],[0,-.12,-.27],[0,-.15,-.33],[0,-.2,-.33],[0,-.22,-.03],[0,-.05,-.12],[0,-.2,0]],U5=!1;function Oh(t){handUpdate();let A=a2[gA],e=A.lh,n=A.w.mag;if(n&&(n.visible=!(t>.2&&t<.85)),!e)return;let i=x,r=new i(...Vh[gA]),s=r.clone().add(new i(-.08,-.22,.12)),o=new i(-.35,-.5,.3),a=e.rest,c=[[0,a],[.2,r],[.4,s],[.6,o],[.85,r],[1,a]];if(t<=0){e.position.copy(a),e.hm.visible=!1,U5=!1;return}let l=0;for(;l<4&&t>c[l+1][0];)l++;let h=(t-c[l][0])/(c[l+1][0]-c[l][0]),f=h*h*(3-2*h);e.position.lerpVectors(c[l][1],c[l+1][1],f),e.hm.visible=t>.2&&t<.4||t>.6&&t<.85,t>.4&&!U5&&(U5=!0,V1(e.localToWorld(new i(0,-.1,0)),{x:0,y:0,z:0},1,2763306,.3,.1,1))}function Wh(t){return t=Math.min(1,t),t<.7?t/.7*(t/.7):1-.12*Math.sin((t-.7)/.3*Math.PI)}var l2={5:0,6:0,7:0},D2=0,Rt=!1,St=[],O5=null,Cq=[];function Crun(){(window.requestIdleCallback||(f=>setTimeout(f,50)))(()=>{if(Z1){setTimeout(Crun,2e3);return}let f=Cq.shift();f&&(f(),Crun())})}function Cadd(f){Cq.push(f)==1&&Crun()}function v6(t,A,e){O5||(O5=new JA({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),O5.setSize(440,240));let n=new w0;n.add(new ve(16777215,6706500,1.1));let i=new ye(16777215,.8);i.position.set(3,4,2),n.add(i,t);let r=e||t.bb||new h1().setFromObject(t),s=r.getCenter(new x),o=r.getSize(new x),a=Math.max(o.x,o.y,o.z),c=new Q1(30,220/120,.1,50);return c.position.set(s.x+a*(A||1.6),s.y+a*.1,s.z),c.lookAt(s),O5.render(n,c),O5.domElement.toDataURL()}var t0=(t,A,e,n,i)=>{let r=new OA(t,x8(A));return r.position.set(e,n,i),r};function o2(t){let A=new e1,e=de;if(t=="frag")A.add(t0(new S2(.12,12,8),4151852,0,0,0),t0(new e(.04,.04,.07,8),10066329,0,.14,0),t0(new Y1(.03,.16,.04),10066329,.09,.1,0),t0(new S2(.03,6,4),14200896,.04,.2,0));else if(t=="flash"||t=="smoke")A.add(t0(new e(.07,.07,.24,12),t=="flash"?14540253:8358520,0,0,0),t0(new e(.04,.04,.05,8),10066329,0,.15,0)),t=="flash"&&A.add(t0(new e(.075,.075,.05,12),13382451,0,0,0));else if(t=="kit")O1(A,.5,.35,.2,16053492,0,0,0),O1(A,.3,.06,.205,3129162,0,0,0),O1(A,.06,.3,.205,3129162,0,0,0),A.rotation.y=Math.PI/2;else{O1(A,.4,.2,.25,5595194,0,0,0);for(let n=0;n<5;n++)A.add(t0(new e(.025,.025,.14,8),14200896,-.14+n*.07,.17,0));A.rotation.y=.9}return A}var f9=[{t:"w",w:0,n:mixT("AK-47"),p:2700,d:mixT("Rifle \xB7 30 rounds \xB7 full auto"),mk:()=>b0(0)},{t:"w",w:8,n:mixT("MS-30"),p:3100,d:mixT("Rifle \xB7 30 rounds \xB7 full auto \xB7 uses rifle ammo"),mk:()=>b0(8)},{t:"w",w:9,n:mixT("KelTec RFB"),p:2900,d:mixT("Semi-auto \xB7 20 rounds \xB7 hits hard \xB7 uses rifle ammo"),mk:()=>b0(9)},{t:"w",w:5,n:mixT("UZI Pro"),p:1500,d:mixT("SMG \xB7 30 rounds \xB7 very fast \xB7 uses rifle ammo"),mk:()=>b0(5)},{t:"w",w:4,n:mixT("Shotgun"),p:2200,d:mixT("Pump action \xB7 8 shells \xB7 deadly up close"),mk:()=>b0(4)},{t:"w",w:3,n:mixT("AWM"),p:4750,d:mixT("Bolt action \xB7 5 rounds \xB7 one-shot headshot"),mk:()=>b0(3)},{t:"w",w:6,n:mixT("Sniper Rifle"),p:3700,d:mixT("Semi-auto \xB7 10 rounds \xB7 uses AWM ammo"),mk:()=>b0(6)},{t:"w",w:7,n:mixT("Minigun"),p:4200,d:mixT("Spins up \xB7 100 rounds \xB7 uses rifle ammo"),mk:()=>b0(7)},{t:"w",w:10,n:mixT("Thunder"),p:1200,d:mixT("Revolver \xB7 6 rounds \xB7 most powerful pistol \xB7 uses pistol ammo"),mk:()=>b0(10)},{t:"w",w:11,n:mixT("Desert Eagle"),p:900,d:mixT("Pistol \xB7 7 rounds \xB7 heavy \xB7 uses pistol ammo"),mk:()=>b0(11)},{t:"r",r:1,n:mixT("Leather armor"),p:650,d:mixT("Blocks 25% damage"),mk:()=>Cpv(1)},{t:"r",r:2,n:mixT("Iron armor"),p:1300,d:mixT("Blocks 45% damage"),mk:()=>Cpv(2)},{t:"r",r:3,n:mixT("Titanium armor"),p:2500,d:mixT("Blocks 65% damage"),mk:()=>Cpv(3)},{t:"a",w:1,n:mixT("Pistol ammo"),p:100,amt:12,d:mixT("+12 rounds \xB7 all pistols"),mk:()=>o2("ammo")},{t:"a",w:0,n:mixT("Rifle ammo"),p:250,amt:30,d:mixT("+30 rounds \xB7 AK-47, MS-30, KelTec, UZI Pro & Minigun"),mk:()=>o2("ammo")},{t:"a",w:4,n:mixT("Shotgun shells"),p:150,amt:8,d:mixT("+8 shells"),mk:()=>o2("ammo")},{t:"a",w:3,n:mixT("AWM ammo"),p:300,amt:5,d:mixT("+5 rounds \xB7 AWM & Sniper Rifle"),mk:()=>o2("ammo")},{t:"k",n:mixT("Medkit"),p:400,d:mixT(window.mixTouch?"Heals 50 HP":"Heals 50 HP \xB7 press H"),mk:()=>o2("kit")},{t:"g",g:5,n:mixT("Frag grenade"),p:300,d:mixT(window.mixTouch?"Explodes":"Explodes \xB7 key 5"),mk:()=>o2("frag")},{t:"g",g:6,n:mixT("Flashbang"),p:200,d:mixT(window.mixTouch?"Blinds":"Blinds \xB7 key 6"),mk:()=>o2("flash")},{t:"g",g:7,n:mixT("Smoke grenade"),p:300,d:mixT(window.mixTouch?"Blocks sight":"Blocks sight \xB7 key 7"),mk:()=>o2("smoke")}];f9.forEach(t=>{let i;Object.defineProperty(t,"img",{get:()=>i??=v6(t.mk(),t.t=="r"?2.2:void 0)}),Cadd(()=>t.img)});var Gt={5:1,6:2,7:1},W5={};[[5,"frag"],[6,"flash"],[7,"smoke"]].forEach(([t,A])=>{let e=o2(A);e.scale.setScalar(1.8),e.position.set(.28,-.28,-.5),e.visible=!1,r0.add(e),W5[t]=e});function r8(t){if(!(Cb.p>0&&Cb.o===C)&&l2[t]>0&&C.alive){let A=N5();U1=U1==t?0:t,r9=A,_A(520,.04,"triangle",.1)}}function Jh(){let t=U1;U1=0,Fe=!1,$h(t),S0=.08}var Cct=0,Ccs=[[mixT("Rifles"),e=>e.t=="w"&&[0,8,9].includes(e.w)],[mixT("SMG & heavy"),e=>e.t=="w"&&[4,5,7].includes(e.w)],[mixT("Snipers"),e=>e.t=="w"&&[3,6].includes(e.w)],[mixT("Pistols"),e=>e.t=="w"&&e.w>9],[mixT("Ammo"),e=>e.t=="a"],[mixT("Armor"),e=>e.t=="r"],[mixT("Equipment"),e=>e.t=="k"||e.t=="g"]];function Cow(e){return e.t=="w"?x1[e.w]:e.t=="r"&&C.ar==e.r}function Cbr(e){let z=e.t=="a"&&zA[J5(e)];return H.shopT<=0?mixT("Shop closed"):Cow(e)?mixT("Owned"):e.t=="r"&&C.ar>e.r?mixT("You have better armor"):z&&!x1[J5(e)]?mixT("No weapon for it"):z&&z.res>=z.mag*3||e.t=="k"&&D2>=3||e.t=="g"&&l2[e.g]>=Gt[e.g]?mixT("Full"):C.money<e.p?mixT("Need ${0} more",e.p-C.money|0):""}function Chv(e){let z=zA[J5(e)];return e.t=="a"?x1[J5(e)]?mixT("You have {0}",z.ammo+z.res):"":e.t=="k"?mixT("You have {0} of {1}",D2,3):e.t=="g"?mixT("You have {0} of {1}",l2[e.g],Gt[e.g]):""}function Xh(){Cct=0,lA("shopmsg").textContent="";$i(),x1=[!1,!0,!0,!1,!1,!1,!1,!1,!1,!1,!1,!1],l2={5:0,6:0,7:0},D2=0,C.ar=0,C.money=H.inv?INV_MONEY:5e3,c2(1)}var J5=t=>Cfm(t.w).find(w=>x1[w])??t.w;function y6(){lA("shopnav").innerHTML=Ccs.map(([n,f],i)=>{let o=f9.filter(e=>f(e)&&Cow(e)).map(e=>e.n).join(", ");return `<button class="${i==Cct?"on":""}">${n}${o?`<small>${o}</small>`:""}</button>`}).join(""),[...lA("shopnav").children].forEach((b,i)=>b.onclick=()=>{Cct=i,lA("shopmsg").textContent="",y6()});let t=lA("shopgrid");t.innerHTML=f9.map((e,n)=>{if(!Ccs[Cct][1](e))return"";let r=Cbr(e),h=Chv(e);return `<button class="item${Cow(e)?" own":r?" no":""}" data-i="${n}"><img src="${e.img}" alt=""><b>${e.n}</b><small>${e.d}</small>${h?`<small class="hv">${h}</small>`:""}<span class="pr"><b>$${e.p}</b>${r||mixT("Buy")}</span></button>`}).join(""),t.querySelectorAll(".item").forEach(A=>A.onclick=()=>jh(+A.dataset.i)),lA("money").textContent="$"+(C.money|0),lA("shopt").textContent=mixT("Closes after {0} s of play",Math.ceil(H.shopT))}function jh(t){let A=f9[t],e="";if(e=Cbr(A),!e)if(A.t=="w")if(x1[A.w])e=mixT("Already owned");else{let n=A.w>9?void 0:v8();n!==void 0&&e6(n),x1[A.w]=!0,zA[A.w].ammo=zA[A.w].mag,zA[A.w].res=0,A.w>9&&Csw(A.w),c2(A.w)}else if(A.t=="r")C.ar>=A.r?e=C.ar==A.r?mixT("Already wearing it"):mixT("You have better armor"):C.ar=A.r;else if(A.t=="a"){let n=zA[J5(A)];x1[J5(A)]?n.res>=n.mag*3?e=mixT("Ammo full"):n.res+=A.amt:e=mixT("Buy the weapon first")}else A.t=="k"?D2>=3?e=mixT("Max 3 medkits"):D2++:l2[A.g]>=Gt[A.g]?e=mixT("Max {0}",Gt[A.g]):l2[A.g]++;e?_A(200,.12,"square",.1):(C.money-=A.p,_A(880,.1,"triangle",.18),setTimeout(()=>_A(1320,.15,"triangle",.18),80)),lA("shopmsg").textContent=e?A.n+": "+e:mixT(A.t=="w"?"Bought {0} \u2013 get spare rounds under Ammo":"Bought {0}",A.n),y6()}lA("shopdone").onclick=()=>{Rt=!1,D0(),R2.domElement.requestPointerLock()};addEventListener("keydown",t=>{t.code=="KeyB"&&!Z1&&lA("s-shop").style.display=="flex"&&lA("shopdone").click()});function Kh(t){let A=[v8(),Csa(),2].filter(n=>n!==void 0&&x1[n]),e=A.indexOf(gA);A.length&&c2(A[(Math.max(e,0)+t+A.length)%A.length])}function qh(){D2>0&&C.alive&&C.hp<s0(C)&&(D2--,netRole==2?netPush("k"):C.hp=Math.min(s0(C),C.hp+50),_A(660,.12,"sine",.18),setTimeout(()=>_A(990,.2,"sine",.18),90))}function $h(t){if(!C.alive||l2[t]<=0)return;l2[t]--;let A=new x(0,0,-1).applyQuaternion(GA.quaternion),e=new OA(new S2(.12,8,6),x8({5:3824170,6:15263976,7:8947848}[t]));e.position.copy(GA.position).addScaledVector(A,.6),KA.add(e),St.push({m:e,k:t,o:C,v:A.clone().multiplyScalar(16).add(new x(0,3,0)),t:t==5?2.2:t==6?1.6:1.4}),netGrenade(St[St.length-1]),_A(300,.08,"triangle",.1)}function Af(t){C.fl=C.spec||R0()?0:Math.max(0,(C.fl||0)-t*.5);UA.forEach(u=>u.vf=Math.max(0,(u.vf||0)-t*.5));for(let A=St.length-1;A>=0;A--){let e=St[A],n=e.m.position;e.t-=t,e.v.y-=22*t;let i=n.x+e.v.x*t,r=n.z+e.v.z*t;Ft(i,n.z,n.y,.15,n.y+.1)?e.v.x*=-.5:n.x=i,Ft(n.x,r,n.y,.15,n.y+.1)?e.v.z*=-.5:n.z=r,n.y+=e.v.y*t,dA.vx&&e.v.y>0&&Ft(n.x,n.z,n.y,.1,n.y+.1)&&(n.y-=e.v.y*t,e.v.y*=-.3),dA.cl&&n.y>dA.cl-.12&&(n.y=dA.cl-.12,e.v.y*=-.3);let s=c8(n.x,n.z,n.y);n.y<s+.12&&(n.y=s+.12,e.v.y*=-.4,e.v.x*=.7,e.v.z*=.7,Math.abs(e.v.y)<1&&(e.v.y=0)),e.t<=0&&(ef(e),KA.remove(e.m),St.splice(A,1))}for(let A=_t.length-1;A>=0;A--){smokeUpdate(_t[A],t)||_t.splice(A,1)}}
/* ---------- smoke grenade ----------
 * A soft core that hides what is behind it, and puffs that keep streaming out of the grenade,
 * roll outwards, rise and dissolve. The graphics card moves the puffs: one draw call each for core and puffs.
 */
const SMOKE_TIME = 12, SMOKE_SIZE = 3.2, SMOKE_LIFT = 1.6;
const smokeFog = `
uniform vec3 fogColor; uniform float fogNear, fogFar, time;
vec4 smokeColor(vec3 color, float alpha, float depth) {
  if (alpha < .01) discard;
  return vec4(mix(color, fogColor, smoothstep(fogNear, fogFar, depth)), alpha);
}`;
/** Fades by the length of the way through the ball, so the edge is soft. */
const smokeCore = {
  vertexShader: `varying vec3 at, center;
void main() {
  center = (modelViewMatrix * vec4(0., 0., 0., 1.)).xyz;
  at = (modelViewMatrix * vec4(position, 1.)).xyz;
  gl_Position = projectionMatrix * vec4(at, 1.);
}`,
  fragmentShader: `varying vec3 at, center;
uniform float radius;${smokeFog}
void main() {
  vec3 ray = normalize(at);
  float middle = dot(ray, center), half2 = radius * radius - dot(center, center) + middle * middle;
  float reach = sqrt(max(half2, 0.)), way = middle + reach - max(0., middle - reach);
  float shown = smoothstep(0., .7, time) * (1. - smoothstep(9., 12., time));
  gl_FragColor = smokeColor(vec3(.69, .7, .71), (1. - exp(-way * way * (middle > reach ? .09 : .25))) * shown, length(at));
}`,
};
const smokePuffs = {
  vertexShader: `attribute vec4 seed; attribute vec3 way;
uniform float time;
varying vec2 spot; varying float alpha, light, depth;
void main() {
  float jet = step(.8, seed.w), life = mix(2.6 + seed.x * 1.8, 1.3 + seed.x * .6, jet);
  float age = time - seed.y * mix(.35, 1.5, jet), born = floor(age / life) * life, a = fract(age / life);
  float spread = 1. - pow(1. - a, mix(5., 2., jet));
  vec3 p = vec3(0., -1.45, 0.) + way * spread;
  p.y += a * .35;
  p.xz += vec2(sin(time * .5 + seed.x * 40.), cos(time * .4 + seed.y * 40.)) * .15 * a;
  float size = mix(.35, 1.35 + seed.z * .4, spread) * mix(1., .6, jet);
  vec4 view = modelViewMatrix * vec4(p, 1.);
  depth = -view.z;
  float left = 12. - time;
  alpha = step(0., age) * step(born, 9.) * smoothstep(0., .06, a) * (1. - smoothstep(.6, 1., a))
    * smoothstep(0., 2.5, left) * smoothstep(.3, 1.5, depth) * .85;
  light = clamp(.5 + p.y * .13 + position.y * .3, 0., 1.);
  float turn = seed.x * 6.28 + (seed.y - .5) * time * .6, c = cos(turn), s = sin(turn);
  spot = mat2(c, s, -s, c) * position.xy * .7 + .5;
  view.xy += position.xy * size;
  gl_Position = alpha > 0. ? projectionMatrix * view : vec4(2., 2., 2., 1.);
}`,
  fragmentShader: `uniform sampler2D map;
varying vec2 spot; varying float alpha, light, depth;${smokeFog}
void main() {
  vec4 puff = texture2D(map, spot);
  gl_FragColor = smokeColor(mix(vec3(.47, .49, .52), vec3(.93, .94, .95), light) * (.8 + .2 * puff.r), puff.a * alpha, depth);
}`,
};
/** One puff: many small blots inside a circle. */
const smokeMap = () => smokeMap.map ??= (() => {
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.width = c.height = 128;
  for (let i = 0; i < 90; i++) {
    const w = q() * 6.283, d = Math.sqrt(q()) * 34, r = 10 + q() * 16, x = 64 + Math.cos(w) * d, y = 64 + Math.sin(w) * d;
    const blot = g.createRadialGradient(x, y, 0, x, y, r), v = 150 + q() * 105 | 0;
    blot.addColorStop(0, `rgba(${v},${v},${v},.3)`); blot.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = blot; g.fillRect(0, 0, 128, 128);
  }
  return new y0(c);
})();
/** The corners of all puffs with their random numbers and the way they go. */
const smokeShape = () => smokeShape.shape ??= (() => {
  const position = [], seed = [], way = [], index = [], count = window.mixTouch ? 64 : 110;
  for (let i = 0; i < count; i++) {
    const s = [q(), q(), q(), (i + .5) / count], jet = s[3] >= .8, w = i * 2.4, up = 1 - 1.5 * ((i * .7549) % 1), flat = Math.sqrt(1 - up * up), r = 1.9 + q() * .8;
    const to = jet ? [(q() - .5) * 1.6, 2 + q() * 1.6, (q() - .5) * 1.6] : [Math.cos(w) * flat * r, up * r + 1.45, Math.sin(w) * flat * r];
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y]) => { position.push(x, y, 0); seed.push(...s); way.push(...to); });
    index.push(...[0, 1, 2, 0, 2, 3].map((n) => i * 4 + n));
  }
  const shape = new YA();
  Object.entries({ position, seed, way }).forEach(([name, list]) => shape.setAttribute(name, new i1(list, list.length / count / 4)));
  shape.setIndex(index);
  return shape;
})();
function smokeStart(grenade) {
  const { x, y, z } = grenade.position, g = new e1(), time = { value: 0 };
  const add = (geometry, shader, own) => {
    const m = new OA(geometry, new b2({ ...shader, fog: true, transparent: true, depthWrite: false, uniforms: { time, fogColor: { value: new cA(0) }, fogNear: { value: 1 }, fogFar: { value: 1e3 }, ...own } }));
    m.frustumCulled = false; g.add(m);
    return m;
  };
  const core = add(smokeStart.ball ??= new S2(SMOKE_SIZE, 24, 16), smokeCore, { radius: { value: SMOKE_SIZE } });
  const puffs = add(smokeShape(), smokePuffs, { map: { value: smokeMap() } });
  core.renderOrder = 1; puffs.renderOrder = 2;
  g.position.set(x, y + SMOKE_LIFT, z); g.add(grenade); grenade.position.set(0, -SMOKE_LIFT, 0);
  KA.add(g);
  _t.push({ m: g, core, puffs, time, x, y: y + SMOKE_LIFT, z, r: SMOKE_SIZE, t: SMOKE_TIME });
}
/** Returns false when the smoke is gone. */
function smokeUpdate(s, dt) {
  s.t -= dt; s.time.value = SMOKE_TIME - s.t;
  s.r = SMOKE_SIZE * Math.max(0, Math.min(1, s.t / 1.5));
  s.core.material.side = GA.position.distanceTo(s.m.position) < SMOKE_SIZE + .1 ? 1 : 0;
  if (s.t > 0) return true;
  KA.remove(s.m); s.core.material.dispose(); s.puffs.material.dispose();
  return false;
}
function ef(t){let A=t.m.position,e=t.k;if(e==7){smokeStart(t.m),u1(.3,.5,800);return}let n={x:A.x,y:A.y+.3,z:A.z},i=(c,l,h)=>{let f=c-n.x,u=l-n.y,p=h-n.z,m=Math.hypot(f,u,p)||.01;return[m,Ut(n,{x:f/m,y:u/m,z:p/m},m,!0)>=m-.05]},r=GA.position,[s,o]=i(r.x,r.y,r.z);if(e==6){if(s<30&&o){let c=new x(0,0,-1).applyQuaternion(GA.quaternion),l=(c.x*(n.x-r.x)+c.y*(n.y-r.y)+c.z*(n.z-r.z))/s;C.fl=Math.max(C.fl||0,4*(1-s/30)*(l>0?1:.3))}UA.forEach(c=>{if(c.dead)return;let[l,h]=i(c.x,(c.y||0)+1.5,c.z);l<30&&h&&(c.blind=Math.max(c.blind||0,1+4*(1-l/30)),c.vf=Math.max(c.vf||0,4*(1-l/30)*(Math.sin(c.yaw)*(c.x-n.x)+Math.cos(c.yaw)*(c.z-n.z)>0?1:.3)))}),V1(A,{x:0,y:1,z:0},20,16777215,6,.1,.3),u1(.6,.3,6e3,"highpass"),_A(2500,.4,"sine",.1);return}let a=t.o||C;netRole!=2&&[C,...UA].forEach(c=>{let l=c===C;if((l?!C.alive:c.dead)||!(c0(a,c)||c===a||netFF()))return;let[h,f]=l?[s,o]:i(c.x,1.2,c.z);h<7&&f&&(l?c6(100*(1-h/7),a):a9(c,130*(1-h/7),a,!1))}),V1(A,{x:0,y:1,z:0},40,16752688,10,.15,.5),V1(A,{x:0,y:.5,z:0},6,7829367,2,.4,.9,1),u1(1,.7,600),_A(55,.5,"sine",.6,25)}var Qt=null,ki=null;function tf(){let t=lA("mini").getContext("2d"),A=dA.S+4,e=150/(2*A);if(ki!==dA){ki=dA,Qt=document.createElement("canvas"),Qt.width=Qt.height=300;let i=Qt.getContext("2d");i.scale(2,2);i.fillStyle="#2a3a22",i.fillRect(0,0,150,150),i.fillStyle="#b9a070",dA.hf&&(i.fillStyle="#2a3340",i.fillRect(0,0,150,150)),dA.vx?(i.fillStyle="#17130c",i.fillRect(0,0,150,150),dA.im&&dA.im.width)&&i.drawImage(dA.im,(A-dA.vx.W/2)*e,(A-dA.vx.D/2)*e,dA.vx.W*e,dA.vx.D*e):dA.sk?Csd(dA,i,e,A*e,A*e):dA.rc?(i.fillStyle="#17130c",i.fillRect(0,0,150,150),Cld0(dA,i,e,A*e,A*e,1.2)):dA.hf&&dA.hf.cl?Ctd(dA.hf,i,e,A*e,A*e):a0.forEach(r=>{if(dA.hf){if(r.top>60)return;let s=110+Math.min(130,r.top*4)|0;i.fillStyle=`rgb(${s-20},${s-5},${s+15})`}i.fillRect((r.x0+A)*e,(r.z0+A)*e,(r.x1-r.x0)*e,(r.z1-r.z0)*e)})}t.setTransform(2,0,0,2,0,0),t.drawImage(Qt,0,0,150,150),H.mode==0&&!H.inv&&[0,1].forEach(i=>{let r=m8(i),s=i?"#4a8cff":"#e8a33a",o=(r[0]+A)*e,a=(r[2]+A)*e,c=(r[1]-r[0])*e,l=(r[3]-r[2])*e;t.globalAlpha=i==C.team?.5:.25,t.fillStyle=s,t.fillRect(o,a,c,l),t.globalAlpha=1,t.strokeStyle=s,t.lineWidth=1,t.strokeRect(o,a,c,l),t.fillStyle="#fff",t.font="bold 8px Verdana",t.textAlign="center",t.fillText(i?mixT("SF"):mixT("T"),o+c/2,a+l/2+3)});Cbm(t,A,e);let n=performance.now();UA.forEach(i=>{let r=c0(C,i)&&!C.spec,s=invShow()?0:n-(i.sh||-1e9);i.dead||r&&s>5e3||(t.globalAlpha=r?Math.min(1,(5e3-s)/1200):1,t.fillStyle=H.mode?"#ffa030":i.team?"#4a8cff":"#e8a33a",t.beginPath(),t.arc((i.x+A)*e,(i.z+A)*e,3,0,7),t.fill())}),t.globalAlpha=1,C.spec||(t.save(),t.translate((C.x+A)*e,(C.z+A)*e),t.rotate(-C.yaw),t.fillStyle="#fff",t.beginPath(),t.moveTo(0,-6),t.lineTo(4,4),t.lineTo(-4,4),t.fill(),t.restore())}function nf(){Chs("inv",H.gg||H.os?"":`<b>$${C.money|0}</b>`),Chs("hint",H.on&&!H.over&&C.alive&&H.shopT>0?Ctp?mixT("SHOP ({0} s)",Math.ceil(H.shopT)):mixT("Press B to open the shop ({0} s)",Math.ceil(H.shopT)):""),lA("fb").style.opacity=Math.min(1,(C.spec||R0()?wA.mode==0&&wA.t?wA.t.vf:0:C.fl)||0);let t=R0();Chs("spec",t?Ctp?(wA.t?U0(wA.t)+" \xB7 ":"")+mixT(["First person","Third person","Free camera"][wA.t?wA.mode:2]):[mixT("SPECTATING {0}",wA.t?U0(wA.t):""),mixT(C.spec?"CLICK next player \xB7 TAB scoreboard":"TAB next player"),mixT("SPACE view: {0}",mixT(["First person","Third person","Free camera"][wA.t?wA.mode:2])),!wA.t||wA.mode==2?mixT("WASD + Q/E fly"):""].filter(Boolean).join(" \xB7 "):""),lA("msg").style.visibility=t&&!(H.mode==0&&(H.rb>0||H.re>0))?"hidden":"visible",t&&(lA("cross").style.visibility="hidden"),["hp","wp","inv"].forEach(A=>lA(A).style.display=C.spec?"none":""),tf()}function p8(t){let A=document.createElement("canvas");A.width=220,A.height=120;let e=A.getContext("2d");return t(e),A.toDataURL()}function rf(t){return t.vx?Cxm(t):t.sk?Csc(t):t.rc?Clc(t):t.hf&&t.hf.cl?Ctc(t):p8(A=>{A.fillStyle="#17130c",A.fillRect(0,0,220,120);let e=112,n=54,i=4,r=e/(2*t.S),s=a=>n+(a+t.S)*r,o=a=>i+(a+t.S)*r;if(A.fillStyle=t.hf?"#dbe6ef":"#3d6b2f",A.fillRect(n,i,e,e),t.hf){let T=t.hf,a=e/T.nx*1.02;for(let c=0;c<T.nx;c++)for(let l=0;l<T.ny;l++){let h=c*T.ny+l,f=190-Math.min(110,T.h[h]*3.4);A.fillStyle=T.top[h]==T.ice?`rgb(${f-70},${f-25},255)`:`rgb(${f},${f+8},${f+22})`,A.fillRect(n+c/T.nx*e,i+l/T.ny*e,Math.ceil(a),Math.ceil(a))}}t.walls.forEach(([a,c,l,h,f])=>{let u=l>=8&&h>=8&&l<=24&&h<=24&&f>=3&&f<=5;A.fillStyle=u?"#c8a26c":"#d6b87e",A.fillRect(s(a-l/2),o(c-h/2),l*r,h*r),u&&(A.fillStyle="#a5482f",A.fillRect(s(a-l/2)+1,o(c-h/2)+1,l*r-2,h*r-2))}),A.fillStyle="#8a5a2b",t.crates.forEach(([a,c,l,h])=>A.fillRect(s(a-l/2),o(c-h/2),Math.max(1.5,l*r),Math.max(1.5,h*r))),A.fillStyle="#3f6ea8",t.doors.forEach(([a,c,l,h])=>A.fillRect(s(a-l/2),o(c-h/2),Math.max(1.5,l*r),Math.max(1.5,h*r))),A.font="bold 11px Verdana",A.textAlign="center",A.fillStyle="#fff",t.labels.forEach(([a,c,l])=>A.fillText(mixT("AB")["AB".indexOf(a)],s(c),o(l)+4)),A.strokeStyle="#5a4a2a",A.strokeRect(n,i,e,e)})}function D5(t,A,e,n){t.fillStyle=n,t.fillRect(A,e,10,16),t.fillStyle="#e0b48a",t.fillRect(A+1,e-8,8,8),t.fillStyle="#222",t.fillRect(A+10,e+4,8,3)}var sf=[p8(t=>{t.fillStyle="#17130c",t.fillRect(0,0,220,120),t.fillStyle="#e8a33a33",t.fillRect(0,0,108,120),t.fillStyle="#4a8cff33",t.fillRect(112,0,108,120),[[20,30],[50,60],[30,90],[75,40],[80,85]].forEach(([A,e])=>D5(t,A,e,"#e8a33a")),[[190,30],[160,60],[180,90],[135,40],[130,85]].forEach(([A,e])=>D5(t,A,e,"#4a8cff")),t.fillStyle="#fff",t.textAlign="center",t.font="bold 24px Impact,Arial",t.fillText(mixT("VS"),110,66),t.font="bold 10px Verdana",t.fillText(mixT("7 ROUNDS"),110,110)}),p8(t=>{t.fillStyle="#1c0f0a",t.fillRect(0,0,220,120);let A=[[20,25],[90,15],[170,25],[190,70],[150,100],[80,95],[25,80],[60,55]];t.strokeStyle="#e24b3a88",t.lineWidth=1,A.forEach(([e,n])=>{t.beginPath(),t.moveTo(e+5,n+8),t.lineTo(110,60),t.stroke()}),A.forEach(([e,n])=>D5(t,e,n,"#d08a1e")),t.strokeStyle="#e24b3a",t.lineWidth=2,t.beginPath(),t.arc(110,60,12,0,7),t.moveTo(110,42),t.lineTo(110,78),t.moveTo(92,60),t.lineTo(128,60),t.stroke(),t.fillStyle="#fff",t.textAlign="center",t.font="bold 10px Verdana",t.fillText(mixT("FREE-FOR-ALL \xB7 KILLS HEAL"),110,114)})];function Yi(t,k,c){let e=k?Cbd(t,k,c):o6(t);return e.guns.forEach((n,i)=>n.visible=i==0),f8(e,0),e.rotation.y=-1,v6(e,2.2,new h1(new x(-.7,0,-.7),new x(.7,2,.7)))}function u9(t,A){document.querySelectorAll("#"+t+" .card").forEach((e,n)=>e.insertAdjacentHTML("afterbegin",`<img src="${A[n]}">`))}u9("maps",B8.map(rf));function Cpr(e){e.old&&(e.old=!1,e.querySelector("img").src=Yi(+e.dataset.v,+e.dataset.ch,Ck))}function Cpf(){document.querySelectorAll("#s-side .card[data-ch]").forEach(Cpr)}function Cpc(k){document.querySelectorAll("#s-side .card[data-ch]").forEach(e=>{(k==null||e.dataset.ch==k)&&(e.old=!0,Cadd(()=>Cpr(e)))}),document.querySelectorAll("#s-side .cn").forEach(e=>e.textContent=mixT("Color: ")+Ccl[Ck][1])}function Csl(o){document.querySelectorAll("#s-side .card").forEach(e=>{let v=+e.dataset.v,k=v==g8&&(v==2||e.dataset.ch==Cchr);e.classList.toggle("sel",k),e.setAttribute("aria-pressed",k)}),document.querySelectorAll("#s-side .colors").forEach(e=>{e.hidden=e.dataset.v!=o,e.querySelectorAll("button").forEach((b,i)=>b.classList.toggle("sel",i==Ck))})}document.querySelectorAll("#s-side .card").forEach(e=>e.onclick=()=>{g8=+e.dataset.v,g8<2&&(Cchr=+e.dataset.ch),Csl(g8<2&&Cchr==2?g8:-1)}),document.querySelectorAll("#s-side .colors button").forEach(b=>b.onclick=()=>{Ck=[...b.parentNode.children].indexOf(b),Csl(-1),Cpc(2),Cpf()}),Cpc();addEventListener("keydown",t=>{(Z1||!netRole)&&(I1[t.code]=!0),Z1&&(t.code=="F5"&&!t.ctrlKey&&(t.preventDefault(),t.repeat||(viewBehind=!viewBehind)),t.code=="Digit1"&&th(),t.code=="Digit2"&&c2(1),t.code=="Digit3"&&c2(2),t.code=="KeyR"&&s9(),t.code=="KeyE"&&!t.repeat&&Cbk(),t.code=="Space"&&!t.repeat&&R0()&&(wA.mode=(wA.mode+1)%3),t.code=="Digit5"&&r8(5),t.code=="Digit6"&&r8(6),t.code=="Digit7"&&r8(7),t.code=="KeyH"&&qh(),t.code=="KeyQ"&&eh(),t.code=="KeyG"&&Ah(),t.code=="KeyB"&&H.shopT>0&&H.on&&!H.over&&C.alive&&(Rt=!0,document.exitPointerLock()))});addEventListener("keyup",t=>I1[t.code]=!1);addEventListener("mousedown",t=>{Z1&&(D0(),t.button==0&&(Fe=!0,R0()?x6():U1?Jh():gA!=0&&gA!=7&&t6()),t.button==2&&(w8=!0))});addEventListener("mouseup",t=>{t.button==0&&(Fe=!1),t.button==2&&(w8=!1)});addEventListener("contextmenu",t=>t.preventDefault());addEventListener("wheel",t=>{Z1&&Kh(t.deltaY>0?1:-1)});addEventListener("mousemove",t=>Clk(t.movementX,t.movementY));var d9=null,p9=null,g8=null,g9="main";addEventListener("pointerdown",()=>{D0(),E8()});document.addEventListener("click",t=>{let A=t.target.closest&&t.target.closest("#menu button,.card");A&&(D0(),_A(A.classList.contains("card")?700:520,.07,"triangle",.15))});document.addEventListener("mouseover",t=>{t.target.closest&&t.target.closest("#menu button,.card")&&_A(900,.025,"sine",.04)});function Q6(t){document.querySelectorAll(".scr").forEach(A=>A.style.display=A.id=="s-"+t?"flex":"none")}function Re(t){lA("menu").className=t=="pause"?"m-pause":"m-land",Q6(t),t=="pause"&&(lA("p-note").textContent=netRole&&H.on?mixT("The match goes on while this menu is open")+(window.mixNet.code&&" \xB7 "+mixT("Host code")+": "+window.mixNet.code):netWait?mixT("Loading the map…"):H.bs&&H.bs!=JSON.stringify([LA.nt,LA.ns,LA.diff,LA.bw])?mixT("Bot settings changed \xB7 start a NEW MATCH to apply them"):"\xA0"),t=="pause"&&(lA("p-side").style.display=H.mode||H.inv||C.spec?"none":"",lA("p-side").textContent=mixT(C.team?"JOIN TERRORISTS":"JOIN SPECIAL FORCES")),t=="shop"?y6():E8()}function Cpk(){setTimeout(Cbq);d9??=0,p9??=0,g8??=0,lA("mode").value=p9,document.querySelectorAll("#maps .card").forEach(c=>c.classList.toggle("sel",c.dataset.v==d9)),Csl(-1)}function Ge(t){t=="start"&&Cpk(),g9=lA("s-pause").style.display=="flex"?"pause":"main",Re(t)}function M6(){netRole&&(window.mixNet.quit(),netStop());waitFor(""),invLeave(),H.on=!1,H.over=!1,Re("main")}lA("m-inv").onclick=invGo;function of(){o9(LA.nt,LA.ns),LA.diff!=F0&&(F0=LA.diff,l9(),UA.forEach(Ht))}lA("m-start").onclick=()=>Ge("start");lA("m-set").onclick=()=>Ge("set");lA("m-multi").onclick=()=>Ge("multi");document.querySelectorAll(".back").forEach(t=>t.onclick=()=>netRole==1&&lA("s-start").style.display=="flex"?Re("kind"):netBack(g9));lA("b-go").onclick=()=>netRole==1?netAskBots(false):Uh();lA("mode").onchange=t=>{p9=+t.target.value,Cbq()};lA("b-prev").onclick=()=>netRole==2?netBack("multi"):Re("start");lA("b-next").onclick=()=>{Cpf();lA("b-go").textContent=mixT(netRole==1?"NEXT":"START GAME");lA("pick").textContent=Rh[d9]+" \xB7 "+(p9==4?mixT("One Shot \xB7 one bullet, a kill gives you the next one"):p9==3?mixT("Gun Game \xB7 every 3 kills give you the next weapon"):p9==2?mixT("Classic \xB7 plant the bomb at A or B"):p9?mixT("Deadly fight \xB7 everyone is your enemy, your side only changes your look"):mixT("Team fight")),Re("side")};lA("p-res").onclick=()=>{D0(),Lt(),R2.domElement.requestPointerLock()};lA("p-set").onclick=()=>Ge("set");lA("p-new").onclick=()=>netRole==1?(g9="pause",Re("kind")):H.inv?invGo():Ge("start");lA("p-main").onclick=M6;lA("p-side").onclick=()=>{Nh(),D0(),Lt(),R2.domElement.requestPointerLock()};lA("e-again").onclick=()=>{if(H.inv)return invGo();g9="main",Ge("start")};lA("e-main").onclick=M6;document.querySelectorAll(".cards").forEach(t=>t.querySelectorAll(".card").forEach(A=>A.onclick=()=>{t.querySelectorAll(".card").forEach(e=>e.classList.remove("sel")),A.classList.add("sel"),t.id=="maps"?(d9=+A.dataset.v,B8[d9].bin&&Cld(B8[d9])):p9=+A.dataset.v}));document.querySelectorAll("[data-k]").forEach(t=>{let A=t.dataset.k;t.oninput=t.onchange=()=>{let e=t.type=="checkbox"?t.checked:t.type=="text"?t.value.replace(/[<>&"'`]/g,"").trim()||mixT("You"):+t.value;LA[A]=e;let n=lA("v-"+A);n&&(n.textContent=e)}});document.querySelectorAll("[data-w]").forEach(t=>t.onchange=()=>{LA.bw[+t.dataset.w]=t.checked,LA.bw.some(Boolean)||(LA.bw[0]=!0,document.querySelector('[data-w="0"]').checked=!0)});document.addEventListener("pointerlockchange",()=>{Z1=document.pointerLockElement===R2.domElement,lA("menu").style.display=Z1?"none":"flex",document.body.classList.toggle("paused",!Z1),Z1&&Lt(),Z1||(netRole&&(I1={}),Fe=w8=!1,h9(!1),H.on&&!H.over?Re(Rt?"shop":"pause"):E8())});document.addEventListener("pointerlockerror",()=>{H.on&&!H.over&&Re("pause")});/* ---------- multiplayer ----------
 * One browser is the host: it runs bots, damage, rounds and the bomb exactly like a match against bots.
 * The others (clients) move and shoot themselves and show what the host tells them.
 * A body in UA with .net is moved by the network: the player id on the host, player id or -1 (bot) on a client.
 * window.mixNet (src/net/session.ts) carries the messages. All messages are lists: [type, ...values].
 */
var netRole = 0, // 0 offline, 1 host, 2 client
  netQueue = [], netNext = 0, netWait = false, netItem = 1, netConf = [4, 4, 1, false, 3], netOver = 0, netSeen = {}, netDamage = new Map(),
  netVote = { maps: [], by: new Map() };
const NET_STEP = 66, NET_DELAY = 120;
const NET_WHY = ["THE BOMB EXPLODED", "TERRORISTS ELIMINATED", "SPECIAL FORCES ELIMINATED", "TIME IS UP"];
const netRound = (n) => Math.round(n * 100) / 100;
const netPush = (...m) => { netRole && netQueue.push(m); };
const netBody = (id) => (id === C.id ? C : UA.find((u) => u.id === id));
const netSafe = (text) => text.replace(/[<>&"'`]/g, "");
const netName = (n) => netSafe(String(n)).slice(0, 14) || "Player";
const netFlush = () => { netQueue.length && window.mixNet.send(0, JSON.stringify(netQueue)); netQueue = []; };
const netLook = (k) => (Array.isArray(k) ? [k[0] % 3 | 0, k[1] % Ccl.length | 0] : [0, 0]);
const netFF = () => (netRole == 2 ? netConf[3] : LA.ff);

/* bodies */
const netCard = (u) => (u === C ? [C.id, LA.name, C.team, [Cchr, Ck], window.mixNet.me] : [u.id, u.name, u.team, u.g.ck, Math.max(0, u.net || 0)]);
const netStats = (u) => [u.id, u.kills | 0, u.deaths | 0, u.lv | 0, u.lk | 0];
function netAdd([id, name, team, look, pid], isNew) {
  if (id === C.id || netBody(id)) return null;
  const u = { g: Crb(team ? 1 : 0, netLook(look)), id, team: team ? 1 : 0, kills: 0, deaths: 0, lv: 0, lk: 0, gn: 0, name: netName(name), net: pid || -1, nb: [] };
  sh(u); UA.push(u); Ht(u);
  if (isNew && pid) I0(mixT("{0} joined the match", u.name));
  return u;
}
function netRemove(u, said) {
  const i = UA.indexOf(u);
  if (i < 0) return;
  KA.remove(u.g); UA.splice(i, 1); u.dead = true;
  if (said) I0(mixT("{0} left the match", u.name));
  netRole == 1 && netPush("x", u.id, said ? 1 : 0);
}
const netClear = () => UA.filter((u) => u.net).forEach((u) => netRemove(u));
/** Bots of a team: every human after the first one takes the place of a bot. */
const netBots = (team) => {
  const humans = UA.filter((u) => u.net && u.team == team).length + (!C.spec && C.team == team ? 1 : 0);
  return Math.max(0, netConf[team] - Math.max(0, humans - 1));
};
function netBalance(grow) {
  if (netRole != 1 || H.inv) return;
  const n = [0, 1].map((team) => Math.min(netBots(team), grow || H.mode ? 99 : UA.filter((u) => !u.net && u.team == team).length));
  o9(n[0], n[1]);
}

/* movement: 8 numbers for a body */
function netWrite(out, i, u) {
  const me = u === C, s = !me && u.net && u.nb.length ? u.nb[u.nb.length - 1] : u;
  out[i] = u.id;
  out[i + 1] = Math.round(s.x * 100); out[i + 2] = Math.round((s.y || 0) * 100); out[i + 3] = Math.round(s.z * 100);
  out[i + 4] = Math.round(Cwr(s.yaw) * 5000); out[i + 5] = Math.round((me ? C.pitch : s.pit || 0) * 5000);
  out[i + 6] = (me ? gA : u.w | 0) | ((me ? S1 : u.rlT) > 0 ? 16 : 0) | ((me ? !C.alive : u.dead) ? 32 : 0) | (u.ar | 0) << 6 | Math.round(Math.min(1, u.ch || 0) * 15) << 8 | (H.inv ? INV_NAMES.indexOf(u.kind) + 1 : 0) << 12;
  out[i + 7] = Math.min(32767, Math.ceil(Math.max(0, u.hp)));
}
function netRead(d, i) {
  const f = d[i + 6];
  return { x: d[i + 1] / 100, y: d[i + 2] / 100, z: d[i + 3] / 100, yaw: d[i + 4] / 5000, pit: d[i + 5] / 5000, w: Math.min(11, f & 15), rl: f & 16, dead: f & 32, ar: f >> 6 & 3, ch: (f >> 8 & 15) / 15, kind: f >> 12 & 7, hp: d[i + 7] };
}
function netSample(u, s) {
  const now = performance.now(), last = u.nb[u.nb.length - 1];
  // the messages come in small groups: spread them evenly
  s.t = last && now - last.t < 250 ? Math.max(last.t + 1, last.t + NET_STEP + (now - last.t - NET_STEP) * .1) : now;
  u.nb.push(s); u.nb.length > 12 && u.nb.shift();
  const kind = H.inv && netRole == 2 && INV_NAMES[s.kind - 1];
  kind && (u.kind != kind || u.g.scale.y != u.size) && invShape(u, kind);
  u.w = u.nw = s.w; u.ar = s.ar; u.pit = s.pit; u.cw = s.ch;
  s.rl ? u.rlT || (u.rlT = 2) : (u.rlT = 0);
}
function netMove(u, dt) {
  const b = u.nb, now = performance.now() - NET_DELAY, x = u.x, z = u.z;
  while (b.length > 2 && b[1].t <= now) b.shift();
  if (!b.length) return;
  const p = b[0], s = b[1] || p;
  let k = s === p ? 0 : Math.max(0, Math.min(1, (now - p.t) / (s.t - p.t)));
  const jump = Math.abs(p.x - s.x) + Math.abs(p.z - s.z) > 4;
  if (jump) k = k < 1 ? 0 : 1;
  u.x = p.x + (s.x - p.x) * k; u.y = p.y + (s.y - p.y) * k; u.z = p.z + (s.z - p.z) * k; u.yaw = p.yaw + Cwr(s.yaw - p.yaw) * k;
  const v = dt > 0 ? Math.min(7, PA(u.x - x, u.z - z) / dt) : 0;
  u.ws += (v - u.ws) * Math.min(1, dt * 12); u.ws < .2 && (u.ws = 0);
  u.rlT > 0 && (u.rlT = Math.max(.01, u.rlT - dt));
}

/* what everybody has to know about the match; only changes are sent */
const netMatch = () => [H.round, +H.rb.toFixed(0), H.rb > 0 ? 1 : 0, H.re > 0 ? 1 : 0, H.ts[0], H.ts[1], H.rw, H.cl ? NET_WHY.findIndex((k) => mixT(k) == H.why) : -1];
const netBomb = () => [Cb.s, Cb.s == 1 && Cb.o ? Cb.o.id : -1, Cb.p > 0 ? 1 : 0, ...[Cb.x, Cb.y, Cb.z, Cb.ry].map((n) => netRound(n || 0)), Cb.k | 0];
const netKits = () => i0.map((i) => [i.x, i.y ?? U2(i.x, i.z), i.z].map(netRound));
function netChanges(all) {
  const out = [], check = (type, value, key = JSON.stringify(value)) => { (all || netSeen[type] !== key) && (out.push([type, value]), all || (netSeen[type] = key)); };
  check("h", [netRound(H.t), netMatch()], JSON.stringify(netMatch()) + (H.t / 2 | 0));
  check("p", (C.spec ? UA : [C, ...UA]).map(netStats));
  H.inv && check("w", invState(), JSON.stringify([H.round, H.brk > 0, H.left.length, H.cans]) + (H.brk / 2 | 0));
  H.cl && check("b", netBomb(), JSON.stringify([Cb.s, Cb.s == 1 && Cb.o ? Cb.o.id : -1, Cb.p > 0]));
  check("m", netKits());
  return out;
}

/** The leader; with equal points everybody has to see the same winner. */
const netBest = () => (C.spec ? UA : [C, ...UA]).reduce((a, u) => (!a || Cgr(u) > Cgr(a) ? u : a), null);

/* ---------- vote for the next map: the host counts, everybody has one vote ---------- */
function netVoteStart() {
  const maps = B8.map((_, i) => i).filter((i) => B8[i] !== dA && !B8[i].war && (!H.cl || B8[i].bs));
  netVote = { maps: Array.from({ length: 3 }, () => maps.splice(q() * maps.length | 0, 1)[0]), by: new Map() };
  netVoteSend();
}
function netVoteSend() {
  netPush("v", netVote.maps, [...netVote.by]); netFlush();
  netVoteShow();
}
function netVoteSet(pid, i) {
  if (!H.over || netOver <= 0 || !(i in netVote.maps)) return;
  netVote.by.set(pid, i); netVoteSend();
}
const netVoteCount = () => netVote.maps.map((_, i) => [...netVote.by.values()].filter((v) => v === i).length);
/** The most votes win; with equal votes (or none) one of the best is picked at random. */
function netVoteResult() {
  const n = netVoteCount(), best = netVote.maps.filter((_, i) => n[i] == Math.max(...n));
  return best[q() * best.length | 0] ?? d9;
}
function netVoteShow() {
  const n = netVoteCount(), mine = netVote.by.get(window.mixNet.me), box = lA("e-vote");
  box.replaceChildren(...netVote.maps.map((map, i) => {
    const b = document.createElement("button"), img = new Image, name = document.createElement("b"), votes = document.createElement("span");
    img.src = document.querySelector(`#maps .card[data-v="${map}"] img`)?.src || ""; img.alt = "";
    name.textContent = Rh[map]; votes.textContent = mixT("Votes: {0}", n[i]);
    b.className = "card" + (i === mine ? " sel" : ""); b.setAttribute("aria-pressed", i === mine);
    b.append(img, name, votes);
    b.onclick = () => (netRole == 1 ? netVoteSet(window.mixNet.me, i) : window.mixNet.send(0, JSON.stringify([["w", i]])));
    return b;
  }));
}

/* ---------- every frame ---------- */
function netTick(dt) {
  if (!netRole || !H.on) return;
  if (H.over) {
    if (netOver > 0) {
      netOver -= dt;
      lA("e-next").textContent = netOver > 0 ? mixT(H.inv ? "The next defense starts in {0} s" : "Vote for the next map: {0} s", Math.ceil(netOver)) : mixT("Loading the map…");
      if (netOver <= 0 && netRole == 1 && H.inv) return invGo();
      if (netOver <= 0 && netRole == 1) { g8 = C.spec ? 2 : C.team; d9 = netVoteResult(); Uh(); return; }
    }
  } else if (lA("s-shop").style.display == "flex" && lA("menu").style.display != "none") {
    H.shopT > 0 ? Chs("shopt", mixT("Closes after {0} s of play", Math.ceil(H.shopT))) : (Rt = false, Re("pause"));
  }
  const now = performance.now();
  if (now < netNext) return;
  netNext = Math.max(netNext + NET_STEP, now - NET_STEP);
  if (netRole == 1) {
    netQueue.push(...netChanges());
    netFlush();
    const list = C.spec ? UA : [C, ...UA], out = new Int16Array(list.length * 8);
    list.forEach((u, i) => netWrite(out, i * 8, u));
    window.mixNet.move(out);
  } else if (!netWait) {
    netFlush();
    if (!C.spec) { const out = new Int16Array(8); netWrite(out, 0, C); window.mixNet.move(out); }
  }
}

/* ---------- actions of the local player and of bots ---------- */
/** a bullet: tracer and sound for the others */
const netShot = (u, w, p) => (u.sh = performance.now(), netPush("s", u.id, w, ...[p.x, p.y, p.z].map(netRound)));
const netGrenade = (g) => netPush("g", g.o.id, g.k, ...[g.m.position.x, g.m.position.y, g.m.position.z, g.v.x, g.v.y, g.v.z, g.t].map(netRound));
const netAmmo = (f) => { F2.push(f); netPush("f", f.o.id, ...[f.x, f.y, f.z].map(netRound), f.am); };
const netTaken = (item) => netPush("-", item.id);
/** A client does not hurt anybody, it reports the hit. */
const netHit = (u, damage, by, head) => { by === C && netPush("d", u.id, Math.round(damage), head ? 1 : 0); };
function netShowShot(u, w, x0, y0, z0) {
  u.sh = performance.now();
  if (w == 2 || !l0[w]) return;
  const from = u.g.hold.localToWorld(new x(0, 0, -hh[w])), to = new x(x0, y0, z0), d = to.clone().sub(from).normalize();
  t9(from, to); V1(from, d, 6, 16756784, 8, .04, .15); V1(from, d, 2, 10066329, 1.2, .1, .5, 1);
  h8(w, .55 * (1 - Math.min(PA(u.x - C.x, u.z - C.z), 60) / 60));
}
function netShowGrenade(u, k, x0, y0, z0, vx, vy, vz, t) {
  if (k != 5 && k != 6 && k != 7) return;
  const m = new OA(new S2(.12, 8, 6), x8({ 5: 3824170, 6: 15263976, 7: 8947848 }[k]));
  m.position.set(x0, y0, z0); KA.add(m);
  St.push({ m, k, o: u, v: new x(vx, vy, vz), t: Math.min(4, t) });
}
function netShowKill(killer, victim, head) {
  if (!killer) I0(mixT("The bomb killed {0}", Cntg(victim)), 1);
  else {
    I0(mixT(head ? "{0} killed {1} (HS)" : "{0} killed {1}", Cntg(killer), Cntg(victim)), 1);
    if (killer === C) {
      H.os && osBullet(C);
      const mate = H.mode == 0 && victim.team == C.team;
      C.money = Math.max(0, Math.min(16e3, C.money + (mate ? -300 : H.inv ? victim.pay | 0 : 300)));
      mate || H.over || mateKill(victim, !!head);
      mate || H.over || window.mixProgress?.kill(victim.net > 0, F0, !!head);
    }
  }
  victim === C && C.alive && mateDeath(killer);
  victim === C ? netDie() : netFall(victim);
}
const netDie = () => { C.alive && (C.ar = 0, c6(1e9, C, 1)); };
function netFall(u) {
  if (u.dead) return;
  u.dead = true; u.dt = 0; u.dv = q() < .5 ? -1 : 1; u.nb = [];
  u.tag && (u.tag.visible = false);
  A9(1 - Math.min(PA(u.x - C.x, u.z - C.z), 60) / 60);
}

/* ---------- host: messages of the players ---------- */
const NET_FROM_PLAYER = {
  /** The player has loaded the map and wants to play. */
  ready(pid, name, spec, team, look) {
    if (!H.on) return;
    if (H.inv) { spec = false; team = 1; look = [1, 0]; } // everybody defends the line
    const old = UA.find((u) => u.net === pid);
    old && netRemove(old);
    netQueue.push(...netChanges()); netFlush();
    const id = spec ? -1 : n6++;
    window.mixNet.send(pid, JSON.stringify([["i", {
      id, map: B8.indexOf(dA), mode: H.inv ? 5 : H.os ? 4 : H.gg ? 3 : H.cl ? 2 : H.mode, conf: netConf, bw: H.bw, over: H.over ? 1 : 0,
      bodies: (C.spec ? UA : [C, ...UA]).map(netCard),
      items: X1.map((i) => [i.id, i.t, i.w, i.x, i.z, i.mag, i.y]),
    }], ...netChanges(true)]));
    if (spec) return;
    // in a running round a new player waits for the next one
    const wait = !H.mode && !H.inv && (H.t < 150 || H.re > 0 || H.rb > 0 || Cb.s == 2);
    const u = netAdd([id, name, team, look, pid], true);
    netPush("n", netCard(u), 1);
    wait ? (u.dead = true, u.hp = 0, u.dt = 9, u.g.visible = false) : netPush("c", u.id, u.x, u.y, u.z);
    netBalance();
  },
  d(pid, id, damage, head) {
    const by = UA.find((u) => u.net === pid), u = netBody(id), now = performance.now();
    if (!by || !u || by.dead || H.over || H.rb > 0 || !(damage > 0) || !(c0(by, u) || netFF())) return;
    // no weapon does more than this in one second
    const spent = netDamage.get(pid) || { t: now, sum: 0 };
    now - spent.t > 1000 && (spent.t = now, spent.sum = 0);
    if ((spent.sum += damage) > 900) return;
    netDamage.set(pid, spent);
    u === C ? c6(damage, by) : a9(u, damage, by, !!head);
  },
  s(pid, _, w, ...p) {
    const u = UA.find((v) => v.net === pid);
    if (!u || u.dead) return;
    h6(u); netShowShot(u, w, ...p); netPush("s", u.id, w, ...p);
  },
  g(pid, _, ...g) {
    const u = UA.find((v) => v.net === pid);
    u && !u.dead && (netShowGrenade(u, ...g), netPush("g", u.id, ...g));
  },
  /** medkit */
  k(pid) {
    const u = UA.find((v) => v.net === pid);
    u && !u.dead && (u.hp = Math.min(s0(u), u.hp + 50));
  },
  "+"(pid, _, t, w, x0, z0, mag, y) {
    const u = UA.find((v) => v.net === pid);
    u && "wkg".includes(t) && w >= 0 && w < 12 && g6(t, w, x0, z0, mag, y, null, u.id);
  },
  "-"(pid, id) {
    netTakeItem(id); netPush("-", id);
  },
  f(pid, _, x0, y0, z0, am) {
    const u = UA.find((v) => v.net === pid);
    u && Array.isArray(am) && netAmmo({ o: u, x: x0, y: y0, z: z0, am: am.map(Number), life: 30 });
  },
  /** starts or stops planting the bomb */
  b(pid) {
    const u = UA.find((v) => v.net === pid);
    delete netSeen.b;
    if (!u || u.dead || Cb.s != 1 || Cb.o !== u || H.re > 0 || H.rb > 0) return;
    Cb.p > 0 ? (Cb.p = 0) : Cbz(u) >= 0 && Cbp(u);
  },
  /** uses an ammo container */
  e(pid, i) {
    const u = UA.find((v) => v.net === pid);
    if (!H.inv || H.over || !u || u.dead || !WAR_CANS[i] || PA(u.x - WAR_CANS[i][0], u.z - WAR_CANS[i][1]) > 5) return;
    window.mixNet.send(pid, JSON.stringify([["e", invTake(i)]]));
  },
  /** votes for a map */
  w(pid, i) { netVoteSet(pid, i); },
  /** changes the side */
  v(pid) {
    const old = UA.find((u) => u.net === pid);
    if (!old || H.mode || H.inv) return;
    const { id, name, kills, deaths, g } = old;
    netRemove(old);
    const u = netAdd([id, name, 1 - old.team, g.ck, pid]);
    Object.assign(u, { kills, deaths, dead: true, hp: 0, dt: 9, swap: true, rt: 2.2 }); u.g.visible = false;
    netPush("n", netCard(u)); netBalance();
  },
};
function netTakeItem(id) {
  const i = X1.findIndex((n) => n.id === id);
  i >= 0 && (d8(X1[i]), X1.splice(i, 1));
}

/* ---------- client: messages of the host ---------- */
const NET_FROM_HOST = {
  /** The whole match, the answer to "ready". */
  i({ id, map, mode, conf, bw, bodies, items, over }) {
    if (map !== B8.indexOf(dA) || mode !== p9) return NET_FROM_HOST.start(map, mode);
    netClear();
    netWait = false; waitFor(""); C.id = id; C.alive = false; C.hp = 0; C.dd = 2;
    netConf = conf; H.bw = bw; H.over = !!over;
    bodies.forEach((b) => netAdd(b));
    items.forEach(([n, t, w, x0, z0, mag, y]) => g6(t, w, x0, z0, mag, y, n));
    C.spec || (lA("msg").textContent = mixT("You join in the next round"));
  },
  /** The host starts a new match. */
  start(map, mode) {
    if (!B8[map] || !window.mixNet.allows(mode)) return;
    netWait = true; netQueue = []; H.on = false;
    Z1 && document.exitPointerLock();
    invLeave();
    if (mode == 5) invSet();
    else { d9 = map; p9 = mode; g8 = C.spec ? 2 : C.team; Cbq(); }
    Re("pause"); Uh();
  },
  n(body, isNew) { netAdd(body, isNew); },
  x(id, said) { const u = netBody(id); u && u !== C && netRemove(u, said); },
  /** A player is back in the match. */
  c(id, x0, y0, z0) {
    if (id !== C.id) return;
    c9(); Object.assign(C, { x: x0, y: y0, z: z0, vy: 0 });
  },
  r(round) {
    H.round = round; H.t = 180; H.rb = H.re = 0;
    p6(); l9(); Cbs(); C.spec && c9();
  },
  h([t, [round, rb, resting, ending, t0, t1, rw, why]]) {
    Math.abs(H.t - t) > .6 && (H.t = t);
    if (resting && !(H.rb > 0)) { H.rw = rw; H.why = why < 0 ? "" : mixT(NET_WHY[why]); Hh(); }
    if (!H.inv) H.round = round; // Invasion: see invHear
    H.rb = resting ? Math.max(rb, .1) : 0; H.re = ending ? 1 : 0; H.ts = [t0, t1];
  },
  w(state) { H.inv && invHear(state); },
  e(paid) { H.inv && invGet(paid); },
  p(list) {
    for (const [id, kills, deaths, lv, lk] of list) {
      const u = netBody(id);
      if (!u) continue;
      const up = H.gg && lv > (u.lv | 0);
      Object.assign(u, { kills, deaths, lv, lk });
      if (!up) continue;
      if (u === C) {
        C.alive && Cgw(C);
        I0(mixT("Level {0}: {1}", lv + 1, Cgn(Cgl[lv])));
        [660, 880, 1100].forEach((f, i) => setTimeout(() => _A(f, .09, "triangle", .16), i * 70));
      }
      if (lv == Cgl.length - 1) { I0(mixT(u === C ? "{0} need one katana kill to win" : "{0} needs one katana kill to win", Cntg(u)), 1); _A(300, .5, "sawtooth", .12, 600); }
    }
  },
  b([s, owner, planting, x0, y0, z0, ry, k]) {
    if (!Cb.g) return;
    const was = Cb.s, o = s == 1 ? netBody(owner) : null, had = Cb.o;
    Object.assign(Cb, { s, x: x0, y: y0, z: z0, ry, k, o, p: planting ? Cb.p || 1e-6 : 0 });
    if (s == 1 && o && o !== had) Cbt0(o), Cb.p = planting ? 1e-6 : 0;
    if (s == 2 || s == 3) { KA.add(Cb.g); Cb.g.visible = true; Cb.g.position.set(x0, y0, z0); Cb.g.rotation.set(0, ry, 0); Cb.g.led.visible = true; }
    if (s == was) return;
    s == 2 && had === C && window.mixProgress?.plant();
    s == 3 && C.team == 0 && !C.spec && I0(mixT("The bomb was dropped"));
    if (s == 2) { Cb.bt = 0; Cb.bi = 1; H.t = Cbtm; I0(mixT("The bomb is planted at {0}", mixT("AB")[k])); [620, 820, 1040].forEach((f, i) => setTimeout(() => _A(f, .16, "square", .12), i * 110)); }
    s == 4 && Cbx();
  },
  m(list) {
    i0.forEach((i) => KA.remove(i.g)); i0.length = 0;
    list.forEach(([x0, y, z0]) => netKit({ x: x0, y, z: z0 }));
  },
  k(killer, victim, head) { const u = netBody(victim); u && netShowKill(netBody(killer), u, head); },
  s(id, w, ...p) { const u = netBody(id); u && u !== C && netShowShot(u, w, ...p); },
  g(id, ...g) { const u = netBody(id); u && u !== C && netShowGrenade(u, ...g); },
  "+"(n, t, w, x0, z0, mag, y, owner) {
    g6(t, w, x0, z0, mag, y, n);
    owner === C.id && C.alive && (X1[X1.length - 1].nt = 2);
  },
  "-"(id) { netTakeItem(id); },
  f(id, x0, y0, z0, am) { const u = netBody(id); id !== C.id && F2.push({ o: u, x: x0, y: y0, z: z0, am, life: 30 }); },
  v(maps, votes) {
    if (!maps.every((m) => B8[m])) return;
    netVote = { maps, by: new Map(votes) }; netVoteShow();
  },
  o(winner, best) { H.gw = netBody(winner) || null; H.nw = netBody(best); H.inv ? invEnd() : Ri(); },
};

/** The client only counts the time between two messages. */
function netClock(dt) {
  if (!H.on || H.over) return;
  if (H.inv) return invClock(dt);
  H.rb > 0 || H.re > 0 || (H.t = Math.max(0, H.t - dt));
  H.t <= 10 && H.t > 0 && Cb.s != 2 && Math.ceil(H.t) != Ti && (Ti = Math.ceil(H.t), _A(880, .08, "square", .1));
  H.shopT > 0 && (H.shopT -= dt);
  i0.forEach((i) => (i.g.rotation.y += dt * 2));
}
/** The bomb on the back of a player or in the hands, on a client. */
function netCarry(dt, g, o) {
  if (Cb.s != 1 || !o) return;
  if (Cb.p > 0) {
    Cb.p = Math.min(3.99, Cb.p + dt); Cb.tp -= dt;
    if (Cb.tp <= 0 && Cb.p < 3.5) { Cb.tp = .42; Cb.key = q() * 12 | 0; _A(1150 + Cb.key * 45, .07, "square", .1 * (o === C ? 1 : Math.max(0, 1 - Cbds(o.x, o.y, o.z) / 30))); }
  }
  g.visible = o !== C;
  if (o !== C) Cb.p > 0 ? (KA.add(g), g.position.set(Cb.x, Cb.y, Cb.z), g.rotation.set(0, Cb.ry, 0)) : Cbo2(g, o);
}

/* ---------- start, end, leaving ---------- */
/** What the waiting screen shows (src/components/Waiting.tsx) */
function waitFor(what) { document.body.dataset.wait = what; }
/** End of Uh: the match is ready on this side. */
function netStarted() {
  const net = window.mixNet;
  waitFor(netRole == 2 ? "host" : "");
  if (netRole == 1) {
    netQueue = []; netSeen = {}; C.id = n6++;
    net.started(d9, p9);
    net.send(0, JSON.stringify([["start", d9, p9]]));
  } else if (netRole == 2) {
    netWait = true; net.playing();
    net.send(0, JSON.stringify([["ready", LA.name, C.spec, C.team, [Cchr, Ck]]]));
  }
}
/** The host left and this player runs the match now. */
function netTakeOver(players) {
  netRole = 1; netQueue = []; netSeen = {};
  UA.slice().forEach((u) => {
    if (u.net < 0) return void (u.net = 0);
    players.includes(u.net) || netRemove(u, true);
  });
  n6 = Math.max(C.id, 0, ...UA.map((u) => u.id)) + 1;
  netItem = Math.max(0, ...X1.map((i) => i.id)) + 1;
  F0 = netConf[2]; LA.ff = netConf[3];
  if (netWait) return Uh();
  I0(mixT("You are the host now"));
  if (H.over) {
    netVote.by.forEach((_, pid) => players.includes(pid) || netVote.by.delete(pid));
    netOver = Math.max(netOver, 3);
    return H.inv ? undefined : netVoteSend();
  }
  if (H.inv) return invAdopt();
  if (H.mode) { netBalance(true); UA.forEach((u) => (u.net ? u.dead && (u.rt = 3) : Ht(u))); C.alive || (C.rt = 3); }
  else H.round--, kh();
}
function netStop() {
  if (!netRole) return;
  netRole = 0; netWait = false; netQueue = []; netClear(); C.id = 0;
  document.body.dataset.net = "";
}
const netRoleIs = (role) => { netRole = role; document.body.dataset.net = role == 1 ? "host" : "client"; };
/** Back button of the start pages: online it leaves the room. */
/** What the host chooses before the match, see OnlineScreens.tsx */
function netAskBots(inv) {
  lA("s-bots").dataset.inv = inv ? 1 : "";
  inv ? invSet() : invLeave();
  Re("bots");
}
lA("k-classic").onclick = () => { invLeave(); Cpk(); Re("start"); };
lA("k-inv").onclick = () => netAskBots(true);
lA("b-start").onclick = () => Uh();
lA("b-back").onclick = () => Re(lA("s-bots").dataset.inv ? "kind" : "side");
const netBack = (page) => { netRole && !H.on ? (window.mixNet.leave(), netStop(), Re("multi")) : Re(page); };

if (window.mixNet) window.mixNet.game = {
  /** Our room exists: choose the kind of match, then map and side, then the number of bots. */
  host() { netStop(); invLeave(); netRoleIs(1); g9 = "multi"; Re("kind"); },
  join(map, mode) { netStop(); invLeave(); if (!B8[map]) return; netRoleIs(2); if (mode == 5) return invGo(); d9 = map; p9 = mode; g8 ??= 0; Csl(-1); Cbq(); lA("b-next").onclick(); },
  message(from, text) {
    let list;
    // names end up in the HTML of the score table: no markup from other players
    try { list = JSON.parse(text, (_, v) => (typeof v == "string" ? netSafe(v) : v)); } catch { return; }
    const table = netRole == 1 ? NET_FROM_PLAYER : netRole == 2 ? NET_FROM_HOST : null;
    if (!table || !Array.isArray(list)) return;
    for (const [type, ...values] of list) {
      if (!Object.hasOwn(table, type) || netRole == 2 && netWait && type != "i" && type != "start") continue;
      try { netRole == 1 ? table[type](from, ...values) : table[type](...values); } catch (e) { console.error(e); }
    }
  },
  move(from, d) {
    if (netRole == 1) {
      const u = UA.find((v) => v.net === from);
      if (!u || u.dead || d.length < 8) return;
      const s = netRead(d, 0), S = dA.S;
      if (s.dead || Math.abs(s.x) > S || Math.abs(s.z) > S) return;
      // just respawned: ignore the old place until the player knows about it
      if (u.spT && performance.now() - u.spT < 2000 && PA(s.x - u.x, s.z - u.z) > 4) return;
      u.spT = 0; netSample(u, s);
    } else if (netRole == 2 && !netWait) for (let i = 0; i + 8 <= d.length; i += 8) {
      const u = netBody(d[i]), s = netRead(d, i);
      if (!u) continue;
      if (u === C) {
        if (!C.alive) continue;
        if (s.dead) { netDie(); continue; }
        s.hp < C.hp - .5 ? (lA("flash").style.opacity = .5, _A(110, .15, "sawtooth", .2, 60), u1(.2, .12, 400)) : s.hp > C.hp + 9 && _A(660, .12, "sine", .18);
        C.hp = s.hp;
      } else if (s.dead) netFall(u);
      else {
        u.dead && (Ht(u), u.nb = [], Object.assign(u, { x: s.x, y: s.y, z: s.z, yaw: s.yaw }));
        u.hp = s.hp; netSample(u, s);
      }
    }
  },
  left(pid) { const u = UA.find((v) => v.net === pid); netDamage.delete(pid); netRole == 1 && H.over && !H.inv && netVote.by.delete(pid) && netVoteSend(); netRole == 1 && u && (netRemove(u, true), netBalance()); },
  newHost(pid, players) {
    if (pid === window.mixNet.me) return netTakeOver(players);
    netWait && H.on && netStarted();
  },
  menu: M6,
  closed() { netStop(); Z1 && document.exitPointerLock(); M6(); Re("multi"); },
};

/** A hidden tab gets no frames, but an online match must go on (for the host: for everybody). */
if (window.Worker) try {
  const code = "let t;onmessage=e=>{clearInterval(t);if(e.data)t=setInterval(()=>postMessage(0),40)}";
  const clock = new Worker(URL.createObjectURL(new Blob([code], { type: "text/javascript" })));
  clock.onmessage = () => document.hidden && netRole && H.on && C6(performance.now(), true);
  document.addEventListener("visibilitychange", () => clock.postMessage(document.hidden));
} catch { /* no worker: the match waits while the tab is hidden */ }
var zi=performance.now();o9(2,6);function C6(t,W){if(!W)requestAnimationFrame(C6);if(!Z1&&!(netRole&&H.on)&&t-zi<200)return;let A=Math.min(.05,(t-zi)/1e3);if(zi=t,Z1||netRole&&H.on){if(C.alive){let u=zA[gA];m2+=((w8?1:0)-m2)*Math.min(1,A*12);let p=(I1.KeyW?1:0)-(I1.KeyS?1:0)+(I1.jy||0),m=(I1.KeyD?1:0)-(I1.KeyA?1:0)+(I1.jx||0),B=Math.max(1,PA(p,m)),g=gA==2?7:gA==0?5.4:gA==3?5:gA==4?5.6:gA==5?5.9:gA==6?5.2:gA==7?4.4:gA==8?5.4:gA==9?5.6:6;C.ch=(C.ch||0)+((I1.ShiftLeft||I1.ShiftRight||Cb.p>0&&Cb.o===C?1:0)-(C.ch||0))*Math.min(1,A*12),g*=(1-m2*.45)*(1-C.ch*.5)*(Cb.p>0&&Cb.o===C?0:1);let d=Math.sin(C.yaw),w=Math.cos(C.yaw);Ki(C,(-d*p+w*m)/B*g*A,(-w*p-d*m)/B*g*A,.4),P0+=(((p||m)&&C.y<=c8(C.x,C.z,C.y)+.02?1:0)-P0)*Math.min(1,A*10),_e+=A*g*2.2*P0,b5+=A*g*P0,b5>2.2&&(b5=0,u1(.08*(1-C.ch*.6),.07,300+q()*200));let y=c8(C.x,C.z,C.y);if(C.vy-=25*A,C.y+=C.vy*A,dA.vx&&Cxc(C),C.y<=y&&(C.vy<-6&&u1(.2,.1,250),C.y=y,C.vy=0,I1.Space&&!(Cb.p>0&&Cb.o===C)&&(C.vy=8.5,_A(250,.1,"sine",.08,450))),be=gA==7&&Fe&&!S1?Math.min(1,be+A*1.6):gA==0&&Fe&&!S1?1:Math.max(0,be-A*1.5),_0-=A,S1>0&&(S1-=A,S1<=0)){S1=0;let M=Math.min(u.mag-u.ammo,u.res);u.ammo+=M,u.res-=M}(gA==5||gA==8||(gA==0||gA==7)&&be>=1)&&Fe&&!U1&&t6(),gA!=2&&u.ammo<=0&&u.res>0&&!S1&&s9()}else C.dd=(C.dd||0)+A,C.rt-=A,C.rt<=0&&netRole!=2&&(H.mode||C.swap)&&c9();H.mode==0&&H.rb>0||(ph(A),UA.forEach(u=>yh(u,A))),Cbt(A),Cgd(),osTick(A),warTick(A),Fh(A),Af(A/3),Af(A/3),Af(A/3),bh(A)}let e=gA==0?55:gA==1||gA>9?58:gA==8?55:gA==9?45:gA==3?12:gA==4?62:gA==5?60:gA==6?18:gA==7?64:70;GA.fov+=((m2>.01?e:75)-GA.fov)*Math.min(1,A*12),GA.updateProjectionMatrix(),GA.position.set(C.x,C.y+(C.alive?bi-.5*(C.ch||0)+Math.abs(Math.sin(_e*.5))*.04*P0:bi-1.3*Wh((C.dd||0)*1.8)),C.z),GA.rotation.set(C.pitch+(C.alive?0:.45*Math.min(1,(C.dd||0)*2)),C.yaw+(C.alive?0:.3*Math.min(1,(C.dd||0)*2)),C.alive?Math.sin(_e*.5)*.012*P0:1.1*Math.min(1,(C.dd||0)*2)),zh(A),gunSpin(A),S0=Math.max(0,S0-A*.4),Mt=Math.max(0,Mt-A/SWING),Ct=Math.max(0,Ct-A/n0.cd);let n=Math.min(1,Math.max(0,(1-Ct-.25)/.6));a2[4].w.slide.position.z=Ct>0?Math.sin(n*Math.PI)*.12:0,Tt=Math.max(0,Tt-A);let i=S1>0&&zA[gA].rl?1-S1/zA[gA].rl:0,r=Math.sin(i*Math.PI),s=(1-m2*.7)*P0,o=i<.2?i/.2:i>.8?(1-i)/.2:1,a=i>.75&&i<.92?.12*Math.sin((i-.75)/.17*Math.PI):0,c=Math.sin(_e*.5);r0.position.set(-m2*.24+Math.cos(_e*.5)*.012*s-o*.1,m2*.05-Math.abs(c)*.03*s-o*.12,S0*2+a),r0.rotation.set(-o*.7+S0*2.5+Math.abs(c)*.02*s,o*.35+Math.cos(_e*.5)*.03*s,o*.5+c*.03*s),Oh(i),Pt.visible=Tt>0,Pt.scale.setScalar(1+q()*1.5),Pt.rotation.z=q()*6,Pt.position.set(.26,-.24,e9[gA]),n9.intensity=Tt>0?3:0;let l=(gA==3||gA==6)&&m2>.6;lA("scope").style.display=l?"block":"none",r0.visible=!l&&C.alive,a2.forEach((u,p)=>u.visible=p==gA&&!U1);for(let u in W5)W5[u].visible=U1==+u;lA("cross").style.visibility=l?"hidden":"visible",$l.rotation.z+=be*A*30,swingView(),H5-=A,H5<=0&&lA("cross").classList.remove("hit");for(let u=t8.length-1;u>=0;u--){let p=t8[u];p.t+=A*260,p.t>=p.d?(KA.remove(p.l),t8.splice(u,1)):p.l.position.lerpVectors(p.a,p.b,p.t/p.d)}for(let u=n8.length-1;u>=0;u--){let p=n8[u];if(p.t-=A,p.t<=0){KA.remove(p.m),n8.splice(u,1);continue}p.m.position.addScaledVector(p.v,A),p.v.y-=p.g*A;let m=p.t/p.l;p.m.scale.setScalar(p.s*(p.g?m:2-m))}let h=+lA("flash").style.opacity||0;lA("flash").style.opacity=Math.max(0,h-A*1.5);let f=zA[gA];Chs("hp","\u2764 "+Math.ceil(C.hp)+(C.ar?"   \uD83D\uDEE1\uFE0F "+Math.round(Car[C.ar]*100)+"%":"")),lA("hp").style.color=C.hp<30?"#e24b3a":"",Chs("wp",U1?`<small>${mixT(Ctp?"FIRE TO THROW":"CLICK TO THROW")}</small>${l2[U1]}`:`<small>${S1>0?mixT("RELOADING"):gA==7&&be>0&&be<1?mixT("SPINNING UP"):u6[gA]}</small>${gA==2?"\u221E":(H.os?f.ammo:f.ammo+" / "+(H.gg?"\u221E":f.res))}`),Gh(),nf(),Cbc(),Cbh(),Cgu(),Cstp(),Z1&&Cpx(A),netTick(A);if(!W)R2.render(KA,viewCamera(Z1||netRole?A:0))}["pointerup","keydown"].forEach(e=>addEventListener(e,musicStart));document.addEventListener("visibilitychange",()=>SA||musicStart());musicStart();requestAnimationFrame(C6);Vi.hot&&Vi.hot.accept(()=>location.reload());})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2021 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

