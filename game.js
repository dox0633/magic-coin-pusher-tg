(()=>{var ni=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var K0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function J0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function j0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=Ia("canvas");return n.style.display="block",n}function Tu(...n){let e="THREE."+n.shift();zr?zr("log",e,...n):console.log(e,...n)}function $f(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=$f(n);let e="THREE."+n.shift();if(zr)zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ct(...n){n=$f(n);let e="THREE."+n.shift();if(zr)zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function nr(...n){let e=n.join(" ");e in Fd||(Fd[e]=!0,wt(...n))}function Zf(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function wu(n,e){return(n%e+e)%e}function Q0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function em(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function tm(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function nm(n,e=1){return e-Math.abs(wu(n,e*2)-e)}function im(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function sm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function am(n,e){return n+Math.random()*(e-n)}function om(n){return n*(.5-Math.random())}function lm(n){n!==void 0&&(Ud=n);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(n){return n*wa}function hm(n){return n*kr}function um(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Eu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fm(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),p=a((e-i)/2),f=r((e-i)/2),g=a((i-e)/2),M=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*p,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*p,o*c);break;case"ZXZ":n.set(l*p,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*M,l*g,o*c);break;case"YXY":n.set(l*g,o*u,l*M,o*c);break;case"ZYZ":n.set(l*M,l*g,o*u,o*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(n,e){if(e.constructor===Float32Array)return n;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jf(n,e){if(e.constructor===Float32Array)return n;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function pm(){let n={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===cn&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===cn&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[sr]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:Bd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function vh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}function wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Dh(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){Qs.fromArray(n,a);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),u=i.dot(Qs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Pm(n,e,t,i,s,a,r,o){let l;if(e.side===si?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Gi,o),l===null)return null;sl.copy(o),sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,el),n.getVertexPosition(l,tl),n.getVertexPosition(c,nl);let u=Pm(n,e,t,i,el,tl,nl,Kd);if(u){let p=new Q;As.getBarycoord(Kd,el,tl,nl,p),s&&(u.uv=As.getInterpolatedAttribute(s,o,l,c,p,new Xe)),a&&(u.uv1=As.getInterpolatedAttribute(a,o,l,c,p,new Xe)),r&&(u.normal=As.getInterpolatedAttribute(r,o,l,c,p,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Q,materialIndex:0};As.getNormal(el,tl,nl,f.normal),u.face=f,u.barycoord=p}return u}function Cu(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,p){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,g=(o-r)/u-(l-r)/(u+p)+(l-o)/p;f*=u,g*=u,s(r,o,f,g)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}function nf(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Dm(n,e){let t=1-n;return t*t*e}function Nm(n,e){return 2*(1-n)*n*e}function Fm(n,e){return n*n*e}function Aa(n,e,t,i){return Dm(n,e)+Nm(n,t)+Fm(n,i)}function Um(n,e){let t=1-n;return t*t*t*e}function Om(n,e){let t=1-n;return 3*t*t*n*e}function Bm(n,e){return 3*(1-n)*n*n*e}function zm(n,e){return n*n*n*e}function Ca(n,e,t,i,s){return Um(n,e)+Om(n,t)+Bm(n,i)+zm(n,s)}function km(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=ep(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=Xm(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,p=l;for(let f=t;f<s;f+=t){let g=n[f],M=n[f+1];g<o&&(o=g),M<l&&(l=M),g>u&&(u=g),M>p&&(p=M)}c=Math.max(u-o,p-l),c=c!==0?32767/c:0}return Xa(a,r,t,o,l,c,0),r}function ep(n,e,t,i,s){let a;if(s===ng(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=sf(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=sf(r/i|0,n[r],n[r+1],a);return a&&Vr(a,a.next)&&(qa(a),a=a.next),a}function ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vr(t,t.next)||vn(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xa(n,e,t,i,s,a,r){if(!n)return;!r&&a&&Km(n,i,s,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?Gm(n,i,s,a):Hm(n)){e.push(l.i,n.i,c.i),qa(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=Wm(ar(n),e),Xa(n,e,t,i,s,a,2)):r===2&&Vm(n,e,t,i,s,a):Xa(ar(n),e,t,i,s,a,1);break}}}function Hm(n){let e=n.prev,t=n,i=n.next;if(vn(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,a,r),p=Math.min(o,l,c),f=Math.max(s,a,r),g=Math.max(o,l,c),M=i.next;for(;M!==e;){if(M.x>=u&&M.x<=f&&M.y>=p&&M.y<=g&&Ta(s,o,a,l,r,c,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Gm(n,e,t,i){let s=n.prev,a=n,r=n.next;if(vn(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,p=a.y,f=r.y,g=Math.min(o,l,c),M=Math.min(u,p,f),h=Math.max(o,l,c),x=Math.max(u,p,f),S=$h(g,M,e,t,i),R=$h(h,x,e,t,i),w=n.prevZ,A=n.nextZ;for(;w&&w.z>=S&&A&&A.z<=R;){if(w.x>=g&&w.x<=h&&w.y>=M&&w.y<=x&&w!==s&&w!==r&&Ta(o,u,l,p,c,f,w.x,w.y)&&vn(w.prev,w,w.next)>=0||(w=w.prevZ,A.x>=g&&A.x<=h&&A.y>=M&&A.y<=x&&A!==s&&A!==r&&Ta(o,u,l,p,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;w&&w.z>=S;){if(w.x>=g&&w.x<=h&&w.y>=M&&w.y<=x&&w!==s&&w!==r&&Ta(o,u,l,p,c,f,w.x,w.y)&&vn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;A&&A.z<=R;){if(A.x>=g&&A.x<=h&&A.y>=M&&A.y<=x&&A!==s&&A!==r&&Ta(o,u,l,p,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Wm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Vr(i,s)&&np(i,t,t.next,s)&&Ya(i,s)&&Ya(s,i)&&(e.push(i.i,t.i,s.i),qa(t),qa(t.next),t=n=s),t=t.next}while(t!==n);return ar(t)}function Vm(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Qm(r,o)){let l=ip(r,o);r=ar(r,r.next),l=ar(l,l.next),Xa(r,e,t,i,s,a,0),Xa(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Xm(n,e,t,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=ep(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(jm(c))}s.sort(Ym);for(let a=0;a<s.length;a++)t=qm(s[a],t);return t}function Ym(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function qm(n,e){let t=$m(n,e);if(!t)return e;let i=ip(t,n);return ar(i,i.next),ar(t,t.next)}function $m(n,e){let t=e,i=n.x,s=n.y,a=-1/0,r;if(Vr(n,t))return t;do{if(Vr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>a&&(a=p,r=t.x<t.next.x?t:t.next,p===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&tp(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);Ya(t,n)&&(p<u||p===u&&(t.x>r.x||t.x===r.x&&Zm(r,t)))&&(r=t,u=p)}t=t.next}while(t!==o);return r}function Zm(n,e){return vn(n.prev,n,e.prev)<0&&vn(e.next,n,n.next)<0}function Km(n,e,t,i){let s=n;do s.z===0&&(s.z=$h(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jm(s)}function Jm(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function $h(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function jm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tp(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function Ta(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&tp(n,e,t,i,s,a,r,o)}function Qm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!eg(n,e)&&(Ya(n,e)&&Ya(e,n)&&tg(n,e)&&(vn(n.prev,n,e.prev)||vn(n,e.prev,e))||Vr(n,e)&&vn(n.prev,n,n.next)>0&&vn(e.prev,e,e.next)>0)}function vn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vr(n,e){return n.x===e.x&&n.y===e.y}function np(n,e,t,i){let s=cl(vn(n,e,t)),a=cl(vn(n,e,i)),r=cl(vn(t,i,n)),o=cl(vn(t,i,e));return!!(s!==a&&r!==o||s===0&&ll(n,t,e)||a===0&&ll(n,i,e)||r===0&&ll(t,n,i)||o===0&&ll(t,e,i))}function ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function eg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&np(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ya(n,e){return vn(n.prev,n,n.next)<0?vn(n,e,n.next)>=0&&vn(n,n.prev,e)>=0:vn(n,e,n.prev)<0||vn(n,n.next,e)<0}function tg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ip(n,e){let t=Zh(n.i,n.x,n.y),i=Zh(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function sf(n,e,t,i){let s=Zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ng(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}function rf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function af(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function sg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function rg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(of(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(of(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=pr(n[t]);for(let s in i)e[s]=i[s]}return e}function of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ag(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}function Dr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function rp(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function cg(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function hg(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=rp(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=cg(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function lf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Lu(n,e,t,i){let s=_g(i);switch(t){case yu:return n*e;case tc:return n*e/s.components*s.byteLength;case nc:return n*e/s.components*s.byteLength;case Us:return n*e*2/s.components*s.byteLength;case ic:return n*e*2/s.components*s.byteLength;case _u:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case sc:return n*e*4/s.components*s.byteLength;case no:case io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case cc:case hc:case dc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case ao:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _g(n){switch(n){case pi:case pu:return{byteLength:1,components:1};case ea:case mu:case Vi:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case Wi:case jl:case mi:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var pf,tu,mf,eo,gf,Kr,Gi,si,wi,cr,Jr,Di,nu,iu,xf,hr,yf,_f,Mf,Sf,vf,bf,Tf,wf,su,ru,Ef,Af,Cf,Rf,Pf,If,Lf,Df,Nf,ml,gl,xl,Or,yl,_l,Ml,Sl,au,Ff,Uf,Wn,ou,lu,cu,Fs,hu,uu,du,fu,ur,jr,Qr,Kl,Si,Nn,ir,Bn,Of,to,Et,Jl,Ei,pi,pu,mu,ea,jl,Wi,mi,Vi,Ql,ec,dr,gu,xu,yu,_u,Zn,cs,fs,tc,nc,Us,ic,sc,no,io,so,ro,rc,ac,oc,lc,cc,hc,uc,dc,fc,ao,pc,mc,gc,xc,yc,_c,Mc,Sc,vc,bc,Tc,wc,Ec,Ac,Cc,Rc,Pc,Ic,Lc,Dc,oo,Nc,Ra,vl,fl,Wh,Vh,Xh,Yh,Bf,Fc,zf,gi,zt,sr,Pa,cn,pl,kf,Hf,Gf,Wf,Mu,Vf,Xf,Su,vu,Yf,bu,Ii,Br,Fd,zr,Kf,Zi,Xn,Ud,wa,kr,Ai,Du,Xe,Li,Nu,Q,Mh,Od,Fu,Pt,Sh,Bd,zd,Jt,vr,bl,mm,Hr,gm,bh,Hn,Uu,dn,Tl,$n,La,wl,Zl,jt,br,Oi,xm,ym,vs,Vo,_i,kd,Hd,ki,Da,_m,Gd,Tr,is,Xo,ya,Mm,Sm,Wd,Vd,Xd,Yd,vm,wr,Th,En,mn,bm,Gr,Qf,bs,Yo,mt,Yn,Hi,Bi,ss,Eh,rs,Er,Ar,qd,Ah,Ch,Rh,Ph,Ih,Lh,As,Ki,as,zi,qo,Cr,Rr,Pr,Ts,ws,js,_a,$o,Zo,Qs,Rn,Ko,Tm,qn,Na,Fa,hn,wm,Ma,Nh,Cs,Em,Pi,Fh,Ir,Mi,Sa,On,Gn,Uh,Am,Cm,fi,Rm,Rs,os,Oh,Jo,jo,El,un,$d,er,Qo,Zd,el,tl,nl,Bh,il,Kd,sl,je,rr,Ua,Lr,Jd,al,jd,Im,va,ba,Ps,tr,Lm,ol,Is,Qd,Al,Oa,rn,hs,Ba,za,en,ii,Cl,vi,Wr,Rl,ef,tf,zh,kh,Hh,Pl,ka,Il,Ha,Ll,Ga,Dl,Wa,qh,Nl,Va,us,Kh,$i,or,ig,$a,Wt,Za,Xr,sp,og,lg,bi,Fl,gn,lr,Ul,Ol,Ls,Bl,zl,kl,Hl,Ti,Ds,Gl,Wl,Vl,Ka,Ns,Xl,Yl,ap,ql,Yr,Ja,Gh,hf,uf,ja,ul,dl,qi,Qa,Es,df,ff,Dn,Jh,qr,ds,jh,$r,Nr,Fr,Zr,$l,Pu,ug,Iu,dg,fg,pg,mg,gg,xg,yg,Qh,_n,vS,Ou,eu,Bu=ni(()=>{pf=0,tu=1,mf=2,eo=1,gf=2,Kr=3,Gi=0,si=1,wi=2,cr=0,Jr=1,Di=2,nu=3,iu=4,xf=5,hr=100,yf=101,_f=102,Mf=103,Sf=104,vf=200,bf=201,Tf=202,wf=203,su=204,ru=205,Ef=206,Af=207,Cf=208,Rf=209,Pf=210,If=211,Lf=212,Df=213,Nf=214,ml=0,gl=1,xl=2,Or=3,yl=4,_l=5,Ml=6,Sl=7,au=0,Ff=1,Uf=2,Wn=0,ou=1,lu=2,cu=3,Fs=4,hu=5,uu=6,du=7,fu=300,ur=301,jr=302,Qr=303,Kl=304,Si=1e3,Nn=1001,ir=1002,Bn=1003,Of=1004,to=1005,Et=1006,Jl=1007,Ei=1008,pi=1009,pu=1010,mu=1011,ea=1012,jl=1013,Wi=1014,mi=1015,Vi=1016,Ql=1017,ec=1018,dr=1020,gu=35902,xu=35899,yu=1021,_u=1022,Zn=1023,cs=1026,fs=1027,tc=1028,nc=1029,Us=1030,ic=1031,sc=1033,no=33776,io=33777,so=33778,ro=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,ao=37490,pc=37491,mc=37808,gc=37809,xc=37810,yc=37811,_c=37812,Mc=37813,Sc=37814,vc=37815,bc=37816,Tc=37817,wc=37818,Ec=37819,Ac=37820,Cc=37821,Rc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,oo=36285,Nc=36286,Ra=2300,vl=2301,fl=2302,Wh=2303,Vh=2400,Xh=2401,Yh=2402,Bf=3200,Fc=0,zf=1,gi="",zt="srgb",sr="srgb-linear",Pa="linear",cn="srgb",pl=7680,kf=519,Hf=512,Gf=513,Wf=514,Mu=515,Vf=516,Xf=517,Su=518,vu=519,Yf=35044,bu="300 es",Ii=2e3,Br=2001;Fd={},zr=null;Kf={[ml]:ml,[xl]:Ml,[yl]:yl,[Or]:_l,[gl]:gl,[Ml]:xl,[Sl]:Sl,[_l]:Or},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,wa=Math.PI/180,kr=180/Math.PI;Ai={DEG2RAD:wa,RAD2DEG:kr,generateUUID:fr,clamp:Yt,euclideanModulo:wu,mapLinear:Q0,inverseLerp:em,lerp:Ea,damp:tm,pingpong:nm,smoothstep:im,smootherstep:sm,randInt:rm,randFloat:am,randFloatSpread:om,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:um,ceilPowerOfTwo:dm,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:fm,normalize:jf,denormalize:Jf},Du=class Du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;Xe=Du,Li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],p=i[s+3],f=a[r+0],g=a[r+1],M=a[r+2],h=a[r+3];if(p!==h||l!==f||c!==g||u!==M){let x=l*f+c*g+u*M+p*h;x<0&&(f=-f,g=-g,M=-M,h=-h,x=-x);let S=1-o;if(x<.9995){let R=Math.acos(x),w=Math.sin(R);S=Math.sin(S*R)/w,o=Math.sin(o*R)/w,l=l*S+f*o,c=c*S+g*o,u=u*S+M*o,p=p*S+h*o}else{l=l*S+f*o,c=c*S+g*o,u=u*S+M*o,p=p*S+h*o;let R=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=R,c*=R,u*=R,p*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],p=a[r],f=a[r+1],g=a[r+2],M=a[r+3];return e[t]=o*M+u*p+l*g-c*f,e[t+1]=l*M+u*f+c*p-o*g,e[t+2]=c*M+u*g+o*f-l*p,e[t+3]=u*M-o*p-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),p=o(a/2),f=l(i/2),g=l(s/2),M=l(a/2);switch(r){case"XYZ":this._x=f*u*p+c*g*M,this._y=c*g*p-f*u*M,this._z=c*u*M+f*g*p,this._w=c*u*p-f*g*M;break;case"YXZ":this._x=f*u*p+c*g*M,this._y=c*g*p-f*u*M,this._z=c*u*M-f*g*p,this._w=c*u*p+f*g*M;break;case"ZXY":this._x=f*u*p-c*g*M,this._y=c*g*p+f*u*M,this._z=c*u*M+f*g*p,this._w=c*u*p-f*g*M;break;case"ZYX":this._x=f*u*p-c*g*M,this._y=c*g*p+f*u*M,this._z=c*u*M-f*g*p,this._w=c*u*p+f*g*M;break;case"YZX":this._x=f*u*p+c*g*M,this._y=c*g*p+f*u*M,this._z=c*u*M-f*g*p,this._w=c*u*p-f*g*M;break;case"XZY":this._x=f*u*p-c*g*M,this._y=c*g*p-f*u*M,this._z=c*u*M+f*g*p,this._w=c*u*p+f*g*M;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],f=i+o+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(a-c)*g,this._z=(r-s)*g}else if(i>o&&i>p){let g=2*Math.sqrt(1+i-o-p);this._w=(u-l)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(a+c)/g}else if(o>p){let g=2*Math.sqrt(1+o-i-p);this._w=(a-c)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+p-i-o);this._w=(r-s)/g,this._x=(a+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),p=2*(a*i-r*t);return this.x=t+l*c+r*p-o*u,this.y=i+l*u+o*c-a*p,this.z=s+l*p+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;Q=Nu,Mh=new Q,Od=new Li,Fu=class Fu{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],f=i[2],g=i[5],M=i[8],h=s[0],x=s[3],S=s[6],R=s[1],w=s[4],A=s[7],D=s[2],L=s[5],v=s[8];return a[0]=r*h+o*R+l*D,a[3]=r*x+o*w+l*L,a[6]=r*S+o*A+l*v,a[1]=c*h+u*R+p*D,a[4]=c*x+u*w+p*L,a[7]=c*S+u*A+p*v,a[2]=f*h+g*R+M*D,a[5]=f*x+g*w+M*L,a[8]=f*S+g*A+M*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*r-o*c,f=o*l-u*a,g=c*a-r*l,M=t*p+i*f+s*g;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/M;return e[0]=p*h,e[1]=(s*c-u*i)*h,e[2]=(o*i-s*r)*h,e[3]=f*h,e[4]=(u*t-s*l)*h,e[5]=(s*a-o*t)*h,e[6]=g*h,e[7]=(i*l-c*t)*h,e[8]=(r*t-i*a)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;Pt=Fu,Sh=new Pt,Bd=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=pm();bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vr===void 0&&(vr=Ia("canvas")),vr.width=e.width,vr.height=e.height;let s=vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ls(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(vh(s[r].image)):a.push(vh(s[r]))}else a=vh(s);i.url=a}return t||(e.images[this.uuid]=i),i}};gm=0,bh=new Q,Hn=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,s=Nn,a=Et,r=Ei,o=Zn,l=pi,c=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=fr(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=fu;Hn.DEFAULT_ANISOTROPY=1;Uu=class Uu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],u=l[4],p=l[8],f=l[1],g=l[5],M=l[9],h=l[2],x=l[6],S=l[10];if(Math.abs(u-f)<.01&&Math.abs(p-h)<.01&&Math.abs(M-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+h)<.1&&Math.abs(M+x)<.1&&Math.abs(c+g+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,A=(g+1)/2,D=(S+1)/2,L=(u+f)/4,v=(p+h)/4,E=(M+x)/4;return w>A&&w>D?w<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(w),s=L/i,a=v/i):A>D?A<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),i=L/s,a=E/s):D<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(D),i=v/a,s=E/a),this.set(i,s,a,t),this}let R=Math.sqrt((x-M)*(x-M)+(p-h)*(p-h)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(x-M)/R,this.y=(p-h)/R,this.z=(f-u)/R,this.w=Math.acos((c+g+S-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this.w=Yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this.w=Yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;dn=Uu,Tl=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Hn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},La=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wl=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zl=class Zl{constructor(e,t,i,s,a,r,o,l,c,u,p,f,g,M,h,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,p,f,g,M,h,x)}set(e,t,i,s,a,r,o,l,c,u,p,f,g,M,h,x){let S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=s,S[1]=a,S[5]=r,S[9]=o,S[13]=l,S[2]=c,S[6]=u,S[10]=p,S[14]=f,S[3]=g,S[7]=M,S[11]=h,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/br.setFromMatrixColumn(e,0).length(),a=1/br.setFromMatrixColumn(e,1).length(),r=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),p=Math.sin(a);if(e.order==="XYZ"){let f=r*u,g=r*p,M=o*u,h=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=g+M*c,t[5]=f-h*c,t[9]=-o*l,t[2]=h-f*c,t[6]=M+g*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,g=l*p,M=c*u,h=c*p;t[0]=f+h*o,t[4]=M*o-g,t[8]=r*c,t[1]=r*p,t[5]=r*u,t[9]=-o,t[2]=g*o-M,t[6]=h+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,g=l*p,M=c*u,h=c*p;t[0]=f-h*o,t[4]=-r*p,t[8]=M+g*o,t[1]=g+M*o,t[5]=r*u,t[9]=h-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,g=r*p,M=o*u,h=o*p;t[0]=l*u,t[4]=M*c-g,t[8]=f*c+h,t[1]=l*p,t[5]=h*c+f,t[9]=g*c-M,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,g=r*c,M=o*l,h=o*c;t[0]=l*u,t[4]=h-f*p,t[8]=M*p+g,t[1]=p,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*p+M,t[10]=f-h*p}else if(e.order==="XZY"){let f=r*l,g=r*c,M=o*l,h=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=f*p+h,t[5]=r*u,t[9]=g*p-M,t[2]=M*p-g,t[6]=o*u,t[10]=h*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,ym)}lookAt(e,t,i){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vs.crossVectors(i,_i),vs.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vs.crossVectors(i,_i)),vs.normalize(),Vo.crossVectors(_i,vs),s[0]=vs.x,s[4]=Vo.x,s[8]=_i.x,s[1]=vs.y,s[5]=Vo.y,s[9]=_i.y,s[2]=vs.z,s[6]=Vo.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],f=i[9],g=i[13],M=i[2],h=i[6],x=i[10],S=i[14],R=i[3],w=i[7],A=i[11],D=i[15],L=s[0],v=s[4],E=s[8],z=s[12],U=s[1],B=s[5],O=s[9],H=s[13],F=s[2],j=s[6],ee=s[10],$=s[14],de=s[3],oe=s[7],fe=s[11],_e=s[15];return a[0]=r*L+o*U+l*F+c*de,a[4]=r*v+o*B+l*j+c*oe,a[8]=r*E+o*O+l*ee+c*fe,a[12]=r*z+o*H+l*$+c*_e,a[1]=u*L+p*U+f*F+g*de,a[5]=u*v+p*B+f*j+g*oe,a[9]=u*E+p*O+f*ee+g*fe,a[13]=u*z+p*H+f*$+g*_e,a[2]=M*L+h*U+x*F+S*de,a[6]=M*v+h*B+x*j+S*oe,a[10]=M*E+h*O+x*ee+S*fe,a[14]=M*z+h*H+x*$+S*_e,a[3]=R*L+w*U+A*F+D*de,a[7]=R*v+w*B+A*j+D*oe,a[11]=R*E+w*O+A*ee+D*fe,a[15]=R*z+w*H+A*$+D*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],f=e[10],g=e[14],M=e[3],h=e[7],x=e[11],S=e[15],R=l*g-c*f,w=o*g-c*p,A=o*f-l*p,D=r*g-c*u,L=r*f-l*u,v=r*p-o*u;return t*(h*R-x*w+S*A)-i*(M*R-x*D+S*L)+s*(M*w-h*D+S*v)-a*(M*A-h*L+x*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],f=e[10],g=e[11],M=e[12],h=e[13],x=e[14],S=e[15],R=t*o-i*r,w=t*l-s*r,A=t*c-a*r,D=i*l-s*o,L=i*c-a*o,v=s*c-a*l,E=u*h-p*M,z=u*x-f*M,U=u*S-g*M,B=p*x-f*h,O=p*S-g*h,H=f*S-g*x,F=R*H-w*O+A*B+D*U-L*z+v*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/F;return e[0]=(o*H-l*O+c*B)*j,e[1]=(s*O-i*H-a*B)*j,e[2]=(h*v-x*L+S*D)*j,e[3]=(f*L-p*v-g*D)*j,e[4]=(l*U-r*H-c*z)*j,e[5]=(t*H-s*U+a*z)*j,e[6]=(x*A-M*v-S*w)*j,e[7]=(u*v-f*A+g*w)*j,e[8]=(r*O-o*U+c*E)*j,e[9]=(i*U-t*O-a*E)*j,e[10]=(M*L-h*A+S*R)*j,e[11]=(p*A-u*L-g*R)*j,e[12]=(o*z-r*B-l*E)*j,e[13]=(t*B-i*z+s*E)*j,e[14]=(h*w-M*D-x*R)*j,e[15]=(u*D-p*w+f*R)*j,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,p=o+o,f=a*c,g=a*u,M=a*p,h=r*u,x=r*p,S=o*p,R=l*c,w=l*u,A=l*p,D=i.x,L=i.y,v=i.z;return s[0]=(1-(h+S))*D,s[1]=(g+A)*D,s[2]=(M-w)*D,s[3]=0,s[4]=(g-A)*L,s[5]=(1-(f+S))*L,s[6]=(x+R)*L,s[7]=0,s[8]=(M+w)*v,s[9]=(x-R)*v,s[10]=(1-(f+h))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Oi.copy(this);let c=1/r,u=1/o,p=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=p,Oi.elements[9]*=p,Oi.elements[10]*=p,t.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Ii,l=!1){let c=this.elements,u=2*a/(t-e),p=2*a/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),M,h;if(l)M=a/(r-a),h=r*a/(r-a);else if(o===Ii)M=-(r+a)/(r-a),h=-2*r*a/(r-a);else if(o===Br)M=-r/(r-a),h=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=M,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Ii,l=!1){let c=this.elements,u=2/(t-e),p=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),M,h;if(l)M=1/(r-a),h=r/(r-a);else if(o===Ii)M=-2/(r-a),h=-(r+a)/(r-a);else if(o===Br)M=-1/(r-a),h=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=M,c[14]=h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zl.prototype.isMatrix4=!0;jt=Zl,br=new Q,Oi=new jt,xm=new Q(0,0,0),ym=new Q(1,1,1),vs=new Q,Vo=new Q,_i=new Q,kd=new jt,Hd=new Li,ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,g),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Gd=new Q,Tr=new Li,is=new jt,Xo=new Q,ya=new Q,Mm=new Q,Sm=new Li,Wd=new Q(1,0,0),Vd=new Q(0,1,0),Xd=new Q(0,0,1),Yd={type:"added"},vm={type:"removed"},wr={type:"childadded",child:null},Th={type:"childremoved",child:null},En=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new ki,i=new Li,s=new Q(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new Pt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xo.copy(e):Xo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(ya,Xo,this.up):is.lookAt(Xo,ya,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(is),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),wr.child=e,this.dispatchEvent(wr),wr.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vm),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),wr.child=e,this.dispatchEvent(wr),wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];a(e.shapes,p)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),p=r(e.shapes),f=r(e.skeletons),g=r(e.animations),M=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),M.length>0&&(i.nodes=M)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new Q(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let h of e.hand.values()){let x=t.getJointPose(h,i),S=this._getHandJoint(c,h);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=u.position.distanceTo(p.position),g=.02,M=.005;c.inputState.pinching&&f>g+M?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-M&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Yo={h:0,s:0,l:0};mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Jt.workingColorSpace){if(e=wu(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=wh(r,a,e+1/3),this.g=wh(r,a,e),this.b=wh(r,a,e-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(a){a!==void 0&&parseFloat(a)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Jt.workingToColorSpace(Yn.copy(this),e),Math.round(Yt(Yn.r*255,0,255))*65536+Math.round(Yt(Yn.g*255,0,255))*256+Math.round(Yt(Yn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,a=Yn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=u<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=zt){Jt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Yo);let i=Ea(bs.h,Yo.h,t),s=Ea(bs.s,Yo.s,t),a=Ea(bs.l,Yo.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new mt;mt.NAMES=Qf;Hi=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new Q,ss=new Q,Eh=new Q,rs=new Q,Er=new Q,Ar=new Q,qd=new Q,Ah=new Q,Ch=new Q,Rh=new Q,Ph=new dn,Ih=new dn,Lh=new dn,As=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Bi.subVectors(e,t),s.cross(Bi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Bi.subVectors(s,t),ss.subVectors(i,t),Eh.subVectors(e,t);let r=Bi.dot(Bi),o=Bi.dot(ss),l=Bi.dot(Eh),c=ss.dot(ss),u=ss.dot(Eh),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let f=1/p,g=(c*l-o*u)*f,M=(r*u-o*l)*f;return a.set(1-g-M,M,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,rs.x),l.addScaledVector(r,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,i),Lh.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ph,a.x),r.addScaledVector(Ih,a.y),r.addScaledVector(Lh,a.z),r}static isFrontFacing(e,t,i,s){return Bi.subVectors(i,t),ss.subVectors(e,t),Bi.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Bi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Er.subVectors(s,i),Ar.subVectors(a,i),Ah.subVectors(e,i);let l=Er.dot(Ah),c=Ar.dot(Ah);if(l<=0&&c<=0)return t.copy(i);Ch.subVectors(e,s);let u=Er.dot(Ch),p=Ar.dot(Ch);if(u>=0&&p<=u)return t.copy(s);let f=l*p-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(Er,r);Rh.subVectors(e,a);let g=Er.dot(Rh),M=Ar.dot(Rh);if(M>=0&&g<=M)return t.copy(a);let h=g*c-l*M;if(h<=0&&c>=0&&M<=0)return o=c/(c-M),t.copy(i).addScaledVector(Ar,o);let x=u*M-g*p;if(x<=0&&p-u>=0&&g-M>=0)return qd.subVectors(a,s),o=(p-u)/(p-u+(g-M)),t.copy(s).addScaledVector(qd,o);let S=1/(x+h+f);return r=h*S,o=f*S,t.copy(i).addScaledVector(Er,r).addScaledVector(Ar,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zi):zi.fromBufferAttribute(a,r),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),$o.subVectors(this.max,_a),Cr.subVectors(e.a,_a),Rr.subVectors(e.b,_a),Pr.subVectors(e.c,_a),Ts.subVectors(Rr,Cr),ws.subVectors(Pr,Rr),js.subVectors(Cr,Pr);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-js.z,js.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,js.z,0,-js.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-js.y,js.x,0];return!Dh(t,Cr,Rr,Pr,$o)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,Cr,Rr,Pr,$o))?!1:(Zo.crossVectors(Ts,ws),t=[Zo.x,Zo.y,Zo.z],Dh(t,Cr,Rr,Pr,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],zi=new Q,qo=new Ki,Cr=new Q,Rr=new Q,Pr=new Q,Ts=new Q,ws=new Q,js=new Q,_a=new Q,$o=new Q,Zo=new Q,Qs=new Q;Rn=new Q,Ko=new Xe,Tm=0,qn=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yf,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.array)}},Na=class extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Fa=class extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},hn=class extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},wm=new Ki,Ma=new Q,Nh=new Q,Cs=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):wm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Nh)),this.expandByPoint(Ma.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Em=0,Pi=new jt,Fh=new En,Ir=new Q,Mi=new Ki,Sa=new Ki,On=new Q,Gn=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(J0(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Pt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Mi.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(Mi.min,Sa.min),Mi.expandByPoint(On),On.addVectors(Mi.max,Sa.max),Mi.expandByPoint(On)):(Mi.expandByPoint(Sa.min),Mi.expandByPoint(Sa.max))}Mi.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)On.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(On));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)On.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),On.add(Ir)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new Q,l[z]=new Q;let u=new Q,p=new Q,f=new Q,g=new Xe,M=new Xe,h=new Xe,x=new Q,S=new Q;function R(z,U,B){c[z]=c[U]=c[B]=1,u.fromBufferAttribute(i,z),p.fromBufferAttribute(i,U),f.fromBufferAttribute(i,B),g.fromBufferAttribute(a,z),M.fromBufferAttribute(a,U),h.fromBufferAttribute(a,B),p.sub(u),f.sub(u),M.sub(g),h.sub(g);let O=1/(M.x*h.y-h.x*M.y);isFinite(O)&&(x.copy(p).multiplyScalar(h.y).addScaledVector(f,-M.y).multiplyScalar(O),S.copy(f).multiplyScalar(M.x).addScaledVector(p,-h.x).multiplyScalar(O),o[z].add(x),o[U].add(x),o[B].add(x),l[z].add(S),l[U].add(S),l[B].add(S))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,U=w.length;z<U;++z){let B=w[z],O=B.start,H=B.count;for(let F=O,j=O+H;F<j;F+=3)R(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let A=new Q,D=new Q,L=new Q,v=new Q;function E(z){L.fromBufferAttribute(s,z),v.copy(L);let U=o[z];A.copy(U),A.sub(L.multiplyScalar(L.dot(U))).normalize(),D.crossVectors(v,U);let O=D.dot(l[z])<0?-1:1;r.setXYZW(z,A.x,A.y,A.z,O)}for(let z=0,U=i.count;z<U;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new Q,a=new Q,r=new Q,o=new Q,l=new Q,c=new Q,u=new Q,p=new Q;if(e)for(let f=0,g=e.count;f<g;f+=3){let M=e.getX(f+0),h=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,h),r.fromBufferAttribute(t,x),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),o.fromBufferAttribute(i,M),l.fromBufferAttribute(i,h),c.fromBufferAttribute(i,x),o.add(u),l.add(u),c.add(u),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(h,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,a),p.subVectors(s,a),u.cross(p),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,f=new c.constructor(l.length*u),g=0,M=0;for(let h=0,x=l.length;h<x;h++){o.isInterleavedBufferAttribute?g=l[h]*o.data.stride+o.offset:g=l[h]*u;for(let S=0;S<u;S++)f[M++]=c[g++]}return new qn(f,u,p)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,p=c.length;u<p;u++){let f=c[u],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,f=c.length;p<f;p++){let g=c[p];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],p=a[c];for(let f=0,g=p.length;f<g;f++)u.push(p[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new Q,Am=new Q,Cm=new Pt,fi=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uh.subVectors(i,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cm.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rm=0,Rs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Jr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=new Q,Oh=new Q,Jo=new Q,jo=new Q,El=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oh.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Oh);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Jo),o=jo.dot(this.direction),l=-jo.dot(Jo),c=jo.lengthSq(),u=Math.abs(1-r*r),p,f,g,M;if(u>0)if(p=r*l-o,f=r*o-l,M=a*u,p>=0)if(f>=-M)if(f<=M){let h=1/u;p*=h,f*=h,g=p*(p+r*f+2*o)+f*(r*p+f+2*l)+c}else f=a,p=Math.max(0,-(r*f+o)),g=-p*p+f*(f+2*l)+c;else f=-a,p=Math.max(0,-(r*f+o)),g=-p*p+f*(f+2*l)+c;else f<=-M?(p=Math.max(0,-(-r*a+o)),f=p>0?-a:Math.min(Math.max(-a,-l),a),g=-p*p+f*(f+2*l)+c):f<=M?(p=0,f=Math.min(Math.max(-a,-l),a),g=f*(f+2*l)+c):(p=Math.max(0,-(r*a+o)),f=p>0?a:Math.min(Math.max(-a,-l),a),g=-p*p+f*(f+2*l)+c);else f=r>0?-a:a,p=Math.max(0,-(r*f+o)),g=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Oh).addScaledVector(Jo,f),g}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-r.x,f=e.y-r.y,g=e.z-r.z,M=t.x-r.x,h=t.y-r.y,x=t.z-r.z,S=i.x-r.x,R=i.y-r.y,w=i.z-r.z,A=Math.abs(l),D=Math.abs(c),L=Math.abs(u),v,E,z,U,B,O,H,F,j,ee,$,de;if(A>=D&&A>=L?(z=l,O=p,j=M,de=S,l>=0?(v=c,E=u,U=f,B=g,H=h,F=x,ee=R,$=w):(v=u,E=c,U=g,B=f,H=x,F=h,ee=w,$=R)):D>=L?(z=c,O=f,j=h,de=R,c>=0?(v=u,E=l,U=g,B=p,H=x,F=M,ee=w,$=S):(v=l,E=u,U=p,B=g,H=M,F=x,ee=S,$=w)):(z=u,O=g,j=x,de=w,u>=0?(v=l,E=c,U=p,B=f,H=M,F=h,ee=S,$=R):(v=c,E=l,U=f,B=p,H=h,F=M,ee=R,$=S)),z===0)return null;let oe=v/z,fe=E/z,_e=1/z,Ie=U-oe*O,st=B-fe*O,he=H-oe*j,Ae=F-fe*j,Le=ee-oe*de,ze=$-fe*de,Te=Le*Ae-ze*he,qe=Ie*ze-st*Le,Dt=he*st-Ae*Ie;if(s){if(Te<0||qe<0||Dt<0)return null}else if((Te<0||qe<0||Dt<0)&&(Te>0||qe>0||Dt>0))return null;let Ze=Te+qe+Dt;if(Ze===0)return null;let Mt=_e*(Te*O+qe*j+Dt*de);return(Ze>0?Mt<0:Mt>0)?null:this.at(Mt/Ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new jt,er=new El,Qo=new Cs,Zd=new Q,el=new Q,tl=new Q,nl=new Q,Bh=new Q,il=new Q,Kd=new Q,sl=new Q,je=class extends En{constructor(e=new Gn,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){il.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],p=a[l];u!==0&&(Bh.fromBufferAttribute(p,e),r?il.addScaledVector(Bh,u):il.addScaledVector(Bh.sub(t),u))}t.add(il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(a),er.copy(e.ray).recast(e.near),!(Qo.containsPoint(er.origin)===!1&&(er.intersectSphere(Qo,Zd)===null||er.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&($d.copy(a).invert(),er.copy(e.ray).applyMatrix4($d),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,p=a.attributes.normal,f=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(r))for(let M=0,h=f.length;M<h;M++){let x=f[M],S=r[x.materialIndex],R=Math.max(x.start,g.start),w=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let A=R,D=w;A<D;A+=3){let L=o.getX(A),v=o.getX(A+1),E=o.getX(A+2);s=rl(this,S,e,i,c,u,p,L,v,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,g.start),h=Math.min(o.count,g.start+g.count);for(let x=M,S=h;x<S;x+=3){let R=o.getX(x),w=o.getX(x+1),A=o.getX(x+2);s=rl(this,r,e,i,c,u,p,R,w,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let M=0,h=f.length;M<h;M++){let x=f[M],S=r[x.materialIndex],R=Math.max(x.start,g.start),w=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let A=R,D=w;A<D;A+=3){let L=A,v=A+1,E=A+2;s=rl(this,S,e,i,c,u,p,L,v,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let M=Math.max(0,g.start),h=Math.min(l.count,g.start+g.count);for(let x=M,S=h;x<S;x+=3){let R=x,w=x+1,A=x+2;s=rl(this,r,e,i,c,u,p,R,w,A),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};rr=class extends Hn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=Bn,u=Bn,p,f){super(null,r,o,l,c,u,s,a,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ua=class extends qn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lr=new jt,Jd=new jt,al=[],jd=new Ki,Im=new jt,va=new je,ba=new Cs,Ps=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),jd.copy(e.boundingBox).applyMatrix4(Lr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lr),ba.copy(e.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Lr),Jd.multiplyMatrices(i,Lr),va.matrixWorld=Jd,va.raycast(e,al);for(let r=0,o=al.length;r<o;r++){let l=al[r];l.instanceId=a,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rr(new Float32Array(s*this.count),s,this.count,tc,mi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tr=new Cs,Lm=new Xe(.5,.5),ol=new Q,Is=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,a=new fi,r=new fi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],p=a[5],f=a[6],g=a[7],M=a[8],h=a[9],x=a[10],S=a[11],R=a[12],w=a[13],A=a[14],D=a[15];if(s[0].setComponents(c-r,g-u,S-M,D-R).normalize(),s[1].setComponents(c+r,g+u,S+M,D+R).normalize(),s[2].setComponents(c+o,g+p,S+h,D+w).normalize(),s[3].setComponents(c-o,g-p,S-h,D-w).normalize(),i)s[4].setComponents(l,f,x,A).normalize(),s[5].setComponents(c-l,g-f,S-x,D-A).normalize();else if(s[4].setComponents(c-l,g-f,S-x,D-A).normalize(),t===Ii)s[5].setComponents(c+l,g+f,S+x,D+A).normalize();else if(t===Br)s[5].setComponents(l,f,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Lm.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new jt,Al=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Qd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Qd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Oa=class extends Hn{constructor(e=[],t=ur,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Hn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hs=class extends Hn{constructor(e,t,i=Wi,s,a,r,o=Bn,l=Bn,c,u=cs,p=1){if(u!==cs&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ba=class extends hs{constructor(e,t=Wi,i=ur,s,a,r=Bn,o=Bn,l,c=cs){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},za=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class n extends Gn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],p=[],f=0,g=0;M("z","y","x",-1,-1,i,t,e,r,a,0),M("z","y","x",1,-1,i,t,-e,r,a,1),M("x","z","y",1,1,e,i,t,s,r,2),M("x","z","y",1,-1,e,i,-t,s,r,3),M("x","y","z",1,-1,e,t,i,s,a,4),M("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(u,3)),this.setAttribute("uv",new hn(p,2));function M(h,x,S,R,w,A,D,L,v,E,z){let U=A/v,B=D/E,O=A/2,H=D/2,F=L/2,j=v+1,ee=E+1,$=0,de=0,oe=new Q;for(let fe=0;fe<ee;fe++){let _e=fe*B-H;for(let Ie=0;Ie<j;Ie++){let st=Ie*U-O;oe[h]=st*R,oe[x]=_e*w,oe[S]=F,c.push(oe.x,oe.y,oe.z),oe[h]=0,oe[x]=0,oe[S]=L>0?1:-1,u.push(oe.x,oe.y,oe.z),p.push(Ie/v),p.push(1-fe/E),$+=1}}for(let fe=0;fe<E;fe++)for(let _e=0;_e<v;_e++){let Ie=f+_e+j*fe,st=f+_e+j*(fe+1),he=f+(_e+1)+j*(fe+1),Ae=f+(_e+1)+j*fe;l.push(Ie,st,Ae),l.push(st,he,Ae),de+=6}o.addGroup(g,de,z),g+=de,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ii=class n extends Gn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],p=[],f=[],g=[],M=0,h=[],x=i/2,S=0;R(),r===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(f,3)),this.setAttribute("uv",new hn(g,2));function R(){let A=new Q,D=new Q,L=0,v=(t-e)/i;for(let E=0;E<=a;E++){let z=[],U=E/a,B=U*(t-e)+e;for(let O=0;O<=s;O++){let H=O/s,F=H*l+o,j=Math.sin(F),ee=Math.cos(F);D.x=B*j,D.y=-U*i+x,D.z=B*ee,p.push(D.x,D.y,D.z),A.set(j,v,ee).normalize(),f.push(A.x,A.y,A.z),g.push(H,1-U),z.push(M++)}h.push(z)}for(let E=0;E<s;E++)for(let z=0;z<a;z++){let U=h[z][E],B=h[z+1][E],O=h[z+1][E+1],H=h[z][E+1];(e>0||z!==0)&&(u.push(U,B,H),L+=3),(t>0||z!==a-1)&&(u.push(B,O,H),L+=3)}c.addGroup(S,L,0),S+=L}function w(A){let D=M,L=new Xe,v=new Q,E=0,z=A===!0?e:t,U=A===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,x*U,0),f.push(0,U,0),g.push(.5,.5),M++;let B=M;for(let O=0;O<=s;O++){let F=O/s*l+o,j=Math.cos(F),ee=Math.sin(F);v.x=z*ee,v.y=x*U,v.z=z*j,p.push(v.x,v.y,v.z),f.push(0,U,0),L.x=j*.5+.5,L.y=ee*.5*U+.5,g.push(L.x,L.y),M++}for(let O=0;O<s;O++){let H=D+O,F=B+O;A===!0?u.push(F,F+1,H):u.push(F+1,F,H),E+=3}c.addGroup(S,E,A===!0?1:2),S+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class n extends Gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),c(i),u(),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(a.slice(),3)),this.setAttribute("uv",new hn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let w=new Q,A=new Q,D=new Q;for(let L=0;L<t.length;L+=3)g(t[L+0],w),g(t[L+1],A),g(t[L+2],D),l(w,A,D,R)}function l(R,w,A,D){let L=D+1,v=[];for(let E=0;E<=L;E++){v[E]=[];let z=R.clone().lerp(A,E/L),U=w.clone().lerp(A,E/L),B=L-E;for(let O=0;O<=B;O++)O===0&&E===L?v[E][O]=z:v[E][O]=z.clone().lerp(U,O/B)}for(let E=0;E<L;E++)for(let z=0;z<2*(L-E)-1;z++){let U=Math.floor(z/2);z%2===0?(f(v[E][U+1]),f(v[E+1][U]),f(v[E][U])):(f(v[E][U+1]),f(v[E+1][U+1]),f(v[E+1][U]))}}function c(R){let w=new Q;for(let A=0;A<a.length;A+=3)w.x=a[A+0],w.y=a[A+1],w.z=a[A+2],w.normalize().multiplyScalar(R),a[A+0]=w.x,a[A+1]=w.y,a[A+2]=w.z}function u(){let R=new Q;for(let w=0;w<a.length;w+=3){R.x=a[w+0],R.y=a[w+1],R.z=a[w+2];let A=x(R)/2/Math.PI+.5,D=S(R)/Math.PI+.5;r.push(A,1-D)}M(),p()}function p(){for(let R=0;R<r.length;R+=6){let w=r[R+0],A=r[R+2],D=r[R+4],L=Math.max(w,A,D),v=Math.min(w,A,D);L>.9&&v<.1&&(w<.2&&(r[R+0]+=1),A<.2&&(r[R+2]+=1),D<.2&&(r[R+4]+=1))}}function f(R){a.push(R.x,R.y,R.z)}function g(R,w){let A=R*3;w.x=e[A+0],w.y=e[A+1],w.z=e[A+2]}function M(){let R=new Q,w=new Q,A=new Q,D=new Q,L=new Xe,v=new Xe,E=new Xe;for(let z=0,U=0;z<a.length;z+=9,U+=6){R.set(a[z+0],a[z+1],a[z+2]),w.set(a[z+3],a[z+4],a[z+5]),A.set(a[z+6],a[z+7],a[z+8]),L.set(r[U+0],r[U+1]),v.set(r[U+2],r[U+3]),E.set(r[U+4],r[U+5]),D.copy(R).add(w).add(A).divideScalar(3);let B=x(D);h(L,U+0,R,B),h(v,U+2,w,B),h(E,U+4,A,B)}}function h(R,w,A,D){D<0&&R.x===1&&(r[w]=R.x-1),A.x===0&&A.z===0&&(r[w]=D/2/Math.PI+.5)}function x(R){return Math.atan2(R.z,-R.x)}function S(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],f=i[s+1]-u,g=(r-u)/f;return(s+g)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Xe:new Q);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Q,s=[],a=[],r=[],o=new Q,l=new jt;for(let g=0;g<=e;g++){let M=g/e;s[g]=this.getTangentAt(M,new Q)}a[0]=new Q,r[0]=new Q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let g=1;g<=e;g++){if(a[g]=a[g-1].clone(),r[g]=r[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let M=Math.acos(Yt(s[g-1].dot(s[g]),-1,1));a[g].applyMatrix4(l.makeRotationAxis(o,M))}r[g].crossVectors(s[g],a[g])}if(t===!0){let g=Math.acos(Yt(a[0].dot(a[e]),-1,1));g/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(g=-g);for(let M=1;M<=e;M++)a[M].applyMatrix4(l.makeRotationAxis(s[M],g*M)),r[M].crossVectors(s[M],a[M])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends vi{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Xe){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*u-g*p+this.aX,c=f*p+g*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends Wr{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};ef=new Q,tf=new Q,zh=new Cu,kh=new Cu,Hh=new Cu,Pl=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Q){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let p=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(ef.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,M=Math.pow(c.distanceToSquared(p),g),h=Math.pow(p.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(u),g);h<1e-4&&(h=1),M<1e-4&&(M=h),x<1e-4&&(x=h),zh.initNonuniformCatmullRom(c.x,p.x,f.x,u.x,M,h,x),kh.initNonuniformCatmullRom(c.y,p.y,f.y,u.y,M,h,x),Hh.initNonuniformCatmullRom(c.z,p.z,f.z,u.z,M,h,x)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,p.x,f.x,u.x,this.tension),kh.initCatmullRom(c.y,p.y,f.y,u.y,this.tension),Hh.initCatmullRom(c.z,p.z,f.z,u.z,this.tension));return i.set(zh.calc(l),kh.calc(l),Hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ka=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ca(e,s.x,a.x,r.x,o.x),Ca(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends vi{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ca(e,s.x,a.x,r.x,o.x),Ca(e,s.y,a.y,r.y,o.y),Ca(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends vi{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends vi{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Aa(e,s.x,a.x,r.x),Aa(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends vi{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Aa(e,s.x,a.x,r.x),Aa(e,s.y,a.y,r.y),Aa(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],p=s[r>s.length-3?s.length-1:r+2];return i.set(nf(o,l.x,c.x,u.x,p.x),nf(o,l.y,c.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Pl,CubicBezierCurve:ka,CubicBezierCurve3:Il,EllipseCurve:Wr,LineCurve:Ha,LineCurve3:Ll,QuadraticBezierCurve:Ga,QuadraticBezierCurve3:Dl,SplineCurve:Wa}),Nl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Va=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ha(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new Ga(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){let o=new ka(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s),new Xe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Wa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){let c=new Wr(e,t,i,s,a,r,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},us=class extends Va{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Va().fromJSON(s))}return this}};Kh=class{static triangulate(e,t,i=2){return km(e,t,i)}},$i=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];rf(e),af(i,e);let r=e.length;t.forEach(rf);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,af(i,t[l]);let o=Kh.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};or=class n extends Gn{constructor(e=new us([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new hn(s,3)),this.setAttribute("uv",new hn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:g-.1,h=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,S=t.extrudePath,R=t.UVGenerator!==void 0?t.UVGenerator:ig,w,A=!1,D,L,v,E;if(S){w=S.getSpacedPoints(u),A=!0,f=!1;let Me=S.isCatmullRomCurve3?S.closed:!1;D=S.computeFrenetFrames(u,Me),L=new Q,v=new Q,E=new Q}f||(x=0,g=0,M=0,h=0);let z=o.extractPoints(c),U=z.shape,B=z.holes;if(!$i.isClockWise(U)){U=U.reverse();for(let Me=0,De=B.length;Me<De;Me++){let Ee=B[Me];$i.isClockWise(Ee)&&(B[Me]=Ee.reverse())}}function H(Me){let Ee=10000000000000001e-36,Ge=Me[0];for(let ke=1;ke<=Me.length;ke++){let St=ke%Me.length,tt=Me[St],gt=tt.x-Ge.x,vt=tt.y-Ge.y,Lt=gt*gt+vt*vt,V=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(Ge.x),Math.abs(Ge.y)),qt=Ee*V*V;if(Lt<=qt){Me.splice(St,1),ke--;continue}Ge=tt}}H(U),B.forEach(H);let F=B.length,j=U;for(let Me=0;Me<F;Me++){let De=B[Me];U=U.concat(De)}function ee(Me,De,Ee){return De||Ct("ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(De,Ee)}let $=U.length;function de(Me,De,Ee){let Ge,ke,St,tt=Me.x-De.x,gt=Me.y-De.y,vt=Ee.x-Me.x,Lt=Ee.y-Me.y,V=tt*tt+gt*gt,qt=tt*Lt-gt*vt;if(Math.abs(qt)>Number.EPSILON){let yt=Math.sqrt(V),Nt=Math.sqrt(vt*vt+Lt*Lt),m=De.x-gt/yt,_=De.y+tt/yt,b=Ee.x-Lt/Nt,N=Ee.y+vt/Nt,y=((b-m)*Lt-(N-_)*vt)/(tt*Lt-gt*vt);Ge=m+tt*y-Me.x,ke=_+gt*y-Me.y;let d=Ge*Ge+ke*ke;if(d<=2)return new Xe(Ge,ke);St=Math.sqrt(d/2)}else{let yt=!1;tt>Number.EPSILON?vt>Number.EPSILON&&(yt=!0):tt<-Number.EPSILON?vt<-Number.EPSILON&&(yt=!0):Math.sign(gt)===Math.sign(Lt)&&(yt=!0),yt?(Ge=-gt,ke=tt,St=Math.sqrt(V)):(Ge=tt,ke=gt,St=Math.sqrt(V/2))}return new Xe(Ge/St,ke/St)}let oe=[];for(let Me=0,De=j.length,Ee=De-1,Ge=Me+1;Me<De;Me++,Ee++,Ge++)Ee===De&&(Ee=0),Ge===De&&(Ge=0),oe[Me]=de(j[Me],j[Ee],j[Ge]);let fe=[],_e,Ie=oe.concat();for(let Me=0,De=F;Me<De;Me++){let Ee=B[Me];_e=[];for(let Ge=0,ke=Ee.length,St=ke-1,tt=Ge+1;Ge<ke;Ge++,St++,tt++)St===ke&&(St=0),tt===ke&&(tt=0),_e[Ge]=de(Ee[Ge],Ee[St],Ee[tt]);fe.push(_e),Ie=Ie.concat(_e)}let st;if(x===0)st=$i.triangulateShape(j,B);else{let Me=[],De=[];for(let Ee=0;Ee<x;Ee++){let Ge=Ee/x,ke=g*Math.cos(Ge*Math.PI/2),St=M*Math.sin(Ge*Math.PI/2)+h;for(let tt=0,gt=j.length;tt<gt;tt++){let vt=ee(j[tt],oe[tt],St);qe(vt.x,vt.y,-ke),Ge===0&&Me.push(vt)}for(let tt=0,gt=F;tt<gt;tt++){let vt=B[tt];_e=fe[tt];let Lt=[];for(let V=0,qt=vt.length;V<qt;V++){let yt=ee(vt[V],_e[V],St);qe(yt.x,yt.y,-ke),Ge===0&&Lt.push(yt)}Ge===0&&De.push(Lt)}}st=$i.triangulateShape(Me,De)}let he=st.length,Ae=M+h;for(let Me=0;Me<$;Me++){let De=f?ee(U[Me],Ie[Me],Ae):U[Me];A?(v.copy(D.normals[0]).multiplyScalar(De.x),L.copy(D.binormals[0]).multiplyScalar(De.y),E.copy(w[0]).add(v).add(L),qe(E.x,E.y,E.z)):qe(De.x,De.y,0)}for(let Me=1;Me<=u;Me++)for(let De=0;De<$;De++){let Ee=f?ee(U[De],Ie[De],Ae):U[De];A?(v.copy(D.normals[Me]).multiplyScalar(Ee.x),L.copy(D.binormals[Me]).multiplyScalar(Ee.y),E.copy(w[Me]).add(v).add(L),qe(E.x,E.y,E.z)):qe(Ee.x,Ee.y,p/u*Me)}for(let Me=x-1;Me>=0;Me--){let De=Me/x,Ee=g*Math.cos(De*Math.PI/2),Ge=M*Math.sin(De*Math.PI/2)+h;for(let ke=0,St=j.length;ke<St;ke++){let tt=ee(j[ke],oe[ke],Ge);qe(tt.x,tt.y,p+Ee)}for(let ke=0,St=B.length;ke<St;ke++){let tt=B[ke];_e=fe[ke];for(let gt=0,vt=tt.length;gt<vt;gt++){let Lt=ee(tt[gt],_e[gt],Ge);A?qe(Lt.x,Lt.y+w[u-1].y,w[u-1].x+Ee):qe(Lt.x,Lt.y,p+Ee)}}}Le(),ze();function Le(){let Me=s.length/3;if(f){let De=0,Ee=$*De;for(let Ge=0;Ge<he;Ge++){let ke=st[Ge];Dt(ke[2]+Ee,ke[1]+Ee,ke[0]+Ee)}De=u+x*2,Ee=$*De;for(let Ge=0;Ge<he;Ge++){let ke=st[Ge];Dt(ke[0]+Ee,ke[1]+Ee,ke[2]+Ee)}}else{for(let De=0;De<he;De++){let Ee=st[De];Dt(Ee[2],Ee[1],Ee[0])}for(let De=0;De<he;De++){let Ee=st[De];Dt(Ee[0]+$*u,Ee[1]+$*u,Ee[2]+$*u)}}i.addGroup(Me,s.length/3-Me,0)}function ze(){let Me=s.length/3,De=0;Te(j,De),De+=j.length;for(let Ee=0,Ge=B.length;Ee<Ge;Ee++){let ke=B[Ee];Te(ke,De),De+=ke.length}i.addGroup(Me,s.length/3-Me,1)}function Te(Me,De){let Ee=Me.length;for(;--Ee>=0;){let Ge=Ee,ke=Ee-1;ke<0&&(ke=Me.length-1);for(let St=0,tt=u+x*2;St<tt;St++){let gt=$*St,vt=$*(St+1),Lt=De+Ge+gt,V=De+ke+gt,qt=De+ke+vt,yt=De+Ge+vt;Ze(Lt,V,qt,yt)}}}function qe(Me,De,Ee){l.push(Me),l.push(De),l.push(Ee)}function Dt(Me,De,Ee){Mt(Me),Mt(De),Mt(Ee);let Ge=s.length/3,ke=R.generateTopUV(i,s,Ge-3,Ge-2,Ge-1);ft(ke[0]),ft(ke[1]),ft(ke[2])}function Ze(Me,De,Ee,Ge){Mt(Me),Mt(De),Mt(Ge),Mt(De),Mt(Ee),Mt(Ge);let ke=s.length/3,St=R.generateSideWallUV(i,s,ke-6,ke-3,ke-2,ke-1);ft(St[0]),ft(St[1]),ft(St[3]),ft(St[1]),ft(St[2]),ft(St[3])}function Mt(Me){s.push(l[Me*3+0]),s.push(l[Me*3+1]),s.push(l[Me*3+2])}function ft(Me){a.push(Me.x),a.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return sg(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qh[s.type]().fromJSON(s)),new n(i,e.options)}},ig={generateTopUV:function(n,e,t,i,s){let a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Xe(a,r),new Xe(o,l),new Xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],p=e[i*3+2],f=e[s*3],g=e[s*3+1],M=e[s*3+2],h=e[a*3],x=e[a*3+1],S=e[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new Xe(r,1-l),new Xe(c,1-p),new Xe(f,1-M),new Xe(h,1-S)]:[new Xe(o,1-l),new Xe(u,1-p),new Xe(g,1-M),new Xe(x,1-S)]}};$a=class n extends Cl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,p=e/o,f=t/l,g=[],M=[],h=[],x=[];for(let S=0;S<u;S++){let R=S*f-r;for(let w=0;w<c;w++){let A=w*p-a;M.push(A,-R,0),h.push(0,0,1),x.push(w/o),x.push(1-S/l)}}for(let S=0;S<l;S++)for(let R=0;R<o;R++){let w=R+c*S,A=R+c*(S+1),D=R+1+c*(S+1),L=R+1+c*S;g.push(w,A,L),g.push(A,D,L)}this.setIndex(g),this.setAttribute("position",new hn(M,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Za=class n extends Gn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],p=e,f=(t-e)/s,g=new Q,M=new Xe;for(let h=0;h<=s;h++){for(let x=0;x<=i;x++){let S=a+x/i*r;g.x=p*Math.cos(S),g.y=p*Math.sin(S),l.push(g.x,g.y,g.z),c.push(0,0,1),M.x=(g.x/t+1)/2,M.y=(g.y/t+1)/2,u.push(M.x,M.y)}p+=f}for(let h=0;h<s;h++){let x=h*(i+1);for(let S=0;S<i;S++){let R=S+x,w=R,A=R+i+1,D=R+i+2,L=R+1;o.push(w,A,L),o.push(A,D,L)}}this.setIndex(o),this.setAttribute("position",new hn(l,3)),this.setAttribute("normal",new hn(c,3)),this.setAttribute("uv",new hn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xr=class n extends Gn{constructor(e=new us([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(r,2));function c(u){let p=s.length/3,f=u.extractPoints(t),g=f.shape,M=f.holes;$i.isClockWise(g)===!1&&(g=g.reverse());for(let x=0,S=M.length;x<S;x++){let R=M[x];$i.isClockWise(R)===!0&&(M[x]=R.reverse())}let h=$i.triangulateShape(g,M);for(let x=0,S=M.length;x<S;x++){let R=M[x];g=g.concat(R)}for(let x=0,S=g.length;x<S;x++){let R=g[x];s.push(R.x,R.y,0),a.push(0,0,1),r.push(R.x,R.y)}for(let x=0,S=h.length;x<S;x++){let R=h[x],w=R[0]+p,A=R[1]+p,D=R[2]+p;i.push(w,A,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return rg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};sp={clone:pr,merge:Kn},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pr(e.uniforms),this.uniformsGroups=ag(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends Rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lr=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return nr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){nr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ul=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:a=e,o=2*t-i;break;case Yh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:r=e,l=2*i-t;break;case Yh:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,M=(i-t)/(s-t),h=M*M,x=h*M,S=-f*x+2*f*h-f*M,R=(1+f)*x+(-1.5-2*f)*h+(-.5+f)*M+1,w=(-1-g)*x+(1.5+g)*h+.5*M,A=g*x-g*h;for(let D=0;D!==o;++D)a[D]=S*r[u+D]+R*r[c+D]+w*r[l+D]+A*r[p+D];return a}},zl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),p=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*p+r[l+f]*u;return a}},kl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends Ls{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let M=(i-t)/(s-t),h=1-M;for(let x=0;x!==o;++x)a[x]=r[c+x]*h+r[l+x]*M;return a}let f=o*2,g=e-1;for(let M=0;M!==o;++M){let h=r[c+M],x=r[l+M],S=g*f+M*2,R=p[S],w=p[S+1],A=e*f+M*2,D=u[A],L=u[A+1],v=hg(i,t,R,D,s);a[M]=rp(v,h,w,L,x)}return a}};Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ct("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&j0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*i,f=p-i,g=p+i;for(let M=0;M!==i;++M){let h=t[p+M];if(h!==t[f+M]||h!==t[g+M]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let p=o*i,f=r*i;for(let g=0;g!==i;++g)t[f+g]=t[p+g]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=vl;Ds=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ra;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;Gl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Gl.prototype.ValueTypeName="color";Wl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="number";Vl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Li.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ka=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;Ns=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ra;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Xl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="vector";Yl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=c.length;p<f;p+=2){let g=c[p],M=c[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Yl,ql=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";Yr=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ja=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new jt,hf=new Q,uf=new Q,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new Q,dl=new Li,qi=new Q,Qa=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,dl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ul,dl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new Q,df=new Xe,ff=new Xe,Dn=class extends Qa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,df,ff),t.subVectors(ff,df)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jh=class extends ja{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},qr=class extends Yr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends Qa{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jh=class extends ja{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Nr=-90,Fr=1,Zr=class extends En{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let a=new Dn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let r=new Dn(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Dn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let l=new Dn(Nr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new Dn(Nr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let h=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=h,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,g),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},$l=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Pu="\\[\\]\\.:\\/",ug=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",dg="[^"+Pu.replace("\\.","")+"]",fg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),pg=/(WCOD+)?/.source.replace("WCOD",dg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),xg=new RegExp("^"+fg+pg+mg+gg+"$"),yg=["material","materials","bones","map"],Qh=class{constructor(e,t,i){let s=i||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_n=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(e){let t=xg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);yg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Qh;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];vS=new Float32Array(1),Ou=class Ou{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Ou.prototype.isMatrix2=!0;eu=Ou;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Cp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Sg(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((g,M)=>g.start-M.start);let f=0;for(let g=1;g<p.length;g++){let M=p[f],h=p[g];h.start<=M.start+M.count+1?M.count=Math.max(M.count,h.start+h.count-M.start):(++f,p[f]=h)}p.length=f+1;for(let g=0,M=p.length;g<M;g++){let h=p[g];n.bufferSubData(c,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function n_(n,e,t,i,s,a){let r=new mt(0),o=s===!0?0:1,l,c,u=null,p=0,f=null;function g(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let A=R.backgroundBlurriness>0;w=e.get(w,A)}return w}function M(R){let w=!1,A=g(R);A===null?x(r,o):A&&A.isColor&&(x(A,1),w=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(R,w){let A=g(w);A&&A.isCubeTexture?(c===void 0&&(c=new je(new en(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:pr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,L,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(t_.makeRotationFromEuler(w.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,(u!==A||p!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,p=A.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new je(new Wt(2,2),new bi({name:"BackgroundMaterial",uniforms:pr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||p!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,p=A.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function x(R,w){R.getRGB(Uc,Ru(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,w,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(R,w=1){r.set(R),o=w,x(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,x(r,o)},render:M,addToRenderList:h,dispose:S}}function i_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(B,O,H,F,j){let ee=!1,$=p(B,F,H,O);a!==$&&(a=$,c(a.object)),ee=g(B,F,H,j),ee&&M(B,F,H,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,A(B,O,H,F),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function p(B,O,H,F){let j=F.wireframe===!0,ee=i[O.id];ee===void 0&&(ee={},i[O.id]=ee);let $=B.isInstancedMesh===!0?B.id:0,de=ee[$];de===void 0&&(de={},ee[$]=de);let oe=de[H.id];oe===void 0&&(oe={},de[H.id]=oe);let fe=oe[j];return fe===void 0&&(fe=f(l()),oe[j]=fe),fe}function f(B){let O=[],H=[],F=[];for(let j=0;j<t;j++)O[j]=0,H[j]=0,F[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:F,object:B,attributes:{},index:null}}function g(B,O,H,F){let j=a.attributes,ee=O.attributes,$=0,de=H.getAttributes();for(let oe in de)if(de[oe].location>=0){let _e=j[oe],Ie=ee[oe];if(Ie===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(Ie=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(Ie=B.instanceColor)),_e===void 0||_e.attribute!==Ie||Ie&&_e.data!==Ie.data)return!0;$++}return a.attributesNum!==$||a.index!==F}function M(B,O,H,F){let j={},ee=O.attributes,$=0,de=H.getAttributes();for(let oe in de)if(de[oe].location>=0){let _e=ee[oe];_e===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(_e=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(_e=B.instanceColor));let Ie={};Ie.attribute=_e,_e&&_e.data&&(Ie.data=_e.data),j[oe]=Ie,$++}a.attributes=j,a.attributesNum=$,a.index=F}function h(){let B=a.newAttributes;for(let O=0,H=B.length;O<H;O++)B[O]=0}function x(B){S(B,0)}function S(B,O){let H=a.newAttributes,F=a.enabledAttributes,j=a.attributeDivisors;H[B]=1,F[B]===0&&(n.enableVertexAttribArray(B),F[B]=1),j[B]!==O&&(n.vertexAttribDivisor(B,O),j[B]=O)}function R(){let B=a.newAttributes,O=a.enabledAttributes;for(let H=0,F=O.length;H<F;H++)O[H]!==B[H]&&(n.disableVertexAttribArray(H),O[H]=0)}function w(B,O,H,F,j,ee,$){$===!0?n.vertexAttribIPointer(B,O,H,j,ee):n.vertexAttribPointer(B,O,H,F,j,ee)}function A(B,O,H,F){h();let j=F.attributes,ee=H.getAttributes(),$=O.defaultAttributeValues;for(let de in ee){let oe=ee[de];if(oe.location>=0){let fe=j[de];if(fe===void 0&&(de==="instanceMatrix"&&B.instanceMatrix&&(fe=B.instanceMatrix),de==="instanceColor"&&B.instanceColor&&(fe=B.instanceColor)),fe!==void 0){let _e=fe.normalized,Ie=fe.itemSize,st=e.get(fe);if(st===void 0)continue;let he=st.buffer,Ae=st.type,Le=st.bytesPerElement,ze=Ae===n.INT||Ae===n.UNSIGNED_INT||fe.gpuType===jl;if(fe.isInterleavedBufferAttribute){let Te=fe.data,qe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Dt=fe.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ze=0;Ze<oe.locationSize;Ze++)S(oe.location+Ze,Te.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ze=0;Ze<oe.locationSize;Ze++)x(oe.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Ze=0;Ze<oe.locationSize;Ze++)w(oe.location+Ze,Ie/oe.locationSize,Ae,_e,qe*Le,(Dt+Ie/oe.locationSize*Ze)*Le,ze)}else{if(fe.isInstancedBufferAttribute){for(let Te=0;Te<oe.locationSize;Te++)S(oe.location+Te,fe.meshPerAttribute);B.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Te=0;Te<oe.locationSize;Te++)x(oe.location+Te);n.bindBuffer(n.ARRAY_BUFFER,he);for(let Te=0;Te<oe.locationSize;Te++)w(oe.location+Te,Ie/oe.locationSize,Ae,_e,Ie*Le,Ie/oe.locationSize*Te*Le,ze)}}else if($!==void 0){let _e=$[de];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(oe.location,_e);break;case 3:n.vertexAttrib3fv(oe.location,_e);break;case 4:n.vertexAttrib4fv(oe.location,_e);break;default:n.vertexAttrib1fv(oe.location,_e)}}}}R()}function D(){z();for(let B in i){let O=i[B];for(let H in O){let F=O[H];for(let j in F){let ee=F[j];for(let $ in ee)u(ee[$].object),delete ee[$];delete F[j]}}delete i[B]}}function L(B){if(i[B.id]===void 0)return;let O=i[B.id];for(let H in O){let F=O[H];for(let j in F){let ee=F[j];for(let $ in ee)u(ee[$].object),delete ee[$];delete F[j]}}delete i[B.id]}function v(B){for(let O in i){let H=i[O];for(let F in H){let j=H[F];if(j[B.id]===void 0)continue;let ee=j[B.id];for(let $ in ee)u(ee[$].object),delete ee[$];delete j[B.id]}}}function E(B){for(let O in i){let H=i[O],F=B.isInstancedMesh===!0?B.id:0,j=H[F];if(j!==void 0){for(let ee in j){let $=j[ee];for(let de in $)u($[de].object),delete $[de];delete j[ee]}delete H[F],Object.keys(H).length===0&&delete i[O]}}}function z(){U(),r=!0,a!==s&&(a=s,c(a.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:U,dispose:D,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:h,enableAttribute:x,disableUnusedAttributes:R}}function s_(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function r_(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Zn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pi&&v!==mi&&!E&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:M,maxTextureSize:h,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:R,maxVaryings:w,maxFragmentUniforms:A,maxSamples:D,samples:L}}function a_(n){let e=this,t=null,i=0,s=!1,a=!1,r=new fi,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||i!==0||s;return s=f,i=p.length,g},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,g){let M=p.clippingPlanes,h=p.clipIntersection,x=p.clipShadows,S=n.get(p);if(!s||M===null||M.length===0||a&&!x)a?u(null):c();else{let R=a?0:i,w=R*4,A=S.clippingState||null;l.value=A,A=u(M,f,w,g);for(let D=0;D!==w;++D)A[D]=t[D];S.clippingState=A,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,f,g,M){let h=p!==null?p.length:0,x=null;if(h!==0){if(x=l.value,M!==!0||x===null){let S=g+h*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(x===null||x.length<S)&&(x=new Float32Array(S));for(let w=0,A=g;w!==h;++w,A+=4)r.copy(p[w]).applyMatrix4(R,o),r.normal.toArray(x,A),x[A+3]=r.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=h,e.numIntersection=0,x}}function lp(n,e,t){return new ho(n,{minFilter:Ei,generateMipmaps:e,type:Vi,colorSpace:sr,depthBuffer:t})}function uo(n,e,t){return new bi({name:n,uniforms:e,vertexShader:Vt.cube_vert,fragmentShader:t,side:si,blending:cr,depthTest:!1,depthWrite:!1})}function d_(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function f_(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function p_(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l_}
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
	`)}function cp(){return uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hp(){return uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?r(f):a(f)}function a(f){if(f&&f.isTexture){let g=f.mapping;if(g===Qr||g===Kl)if(e.has(f)){let M=e.get(f).texture;return o(M,f.mapping)}else{let M=f.image;if(M&&M.height>0){let h=new ho(M.height);return h.fromEquirectangularTexture(n,f),e.set(f,h),f.addEventListener("dispose",c),o(h.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,M=g===Qr||g===Kl,h=g===ur||g===jr;if(M||h){let x=t.get(f),S=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==S)return i===null&&(i=new na(n)),x=M?i.fromEquirectangular(f,x):i.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let R=f.image;return M&&R&&R.height>0||h&&R&&l(R)?(i===null&&(i=new na(n)),x=M?i.fromEquirectangular(f):i.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,g){return g===Qr?f.mapping=ur:g===Kl&&(f.mapping=jr),f}function l(f){let g=0,M=6;for(let h=0;h<M;h++)f[h]!==void 0&&g++;return g===M}function c(f){let g=f.target;g.removeEventListener("dispose",c);let M=e.get(g);M!==void 0&&(e.delete(g),M.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let M=t.get(g);M!==void 0&&(t.delete(g),M.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function g_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&nr("WebGLRenderer: "+i+" extension not supported."),s}}}function x_(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(M=>delete s[M]);function o(M){l(M.target)}function l(M){M.index!==null&&e.remove(M.index);for(let x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",o),delete s[M.id],r.unregister(M);let h=a.get(M);h&&(e.remove(h),a.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function c(M,h){return s[h.id]!==void 0||(h.addEventListener("dispose",o),s[h.id]=new WeakRef(h),r.register(h,h.id,h),t.memory.geometries++),h}function u(M){let h=M.attributes;for(let x in h)e.update(h[x],n.ARRAY_BUFFER)}function p(M){let h=M.index,x=M.attributes.position,S=0;if(x===void 0)return;let R=h!==null?h.array.length:x.array.length/3-1,w=x.count>=65535?Fa:Na,A=new w(Math.ceil(R/3)*6,1),D=A.array;if(h!==null){let v=h.array;S=h.version;for(let E=0,z=0;E<R;E+=3){let U=v[E+0],B=v[E+1],O=v[E+2];D[z++]=U,D[z++]=B,D[z++]=B,D[z++]=O,D[z++]=O,D[z++]=U}}else{S=x.version;for(let v=0,E=0;v<R;v+=3){let z=v+0,U=v+1,B=v+2;D[E++]=z,D[E++]=U,D[E++]=U,D[E++]=B,D[E++]=B,D[E++]=z}}A.version=S;let L=a.get(M);L&&e.remove(L),a.set(M,A)}function f(M){let h=a.get(M);if(h){let x=M.index;x!==null&&h.version<x.version&&p(M)}else p(M);return a.get(M)}function g(){for(let M in s){let h=s[M].deref();h!==void 0&&l(h)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function y_(n,e,t){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,f){n.drawElements(i,f,a,p*r),t.update(f,i,1)}function c(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,p*r,g),t.update(f,i,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,p,0,g);let h=0;for(let x=0;x<g;x++)h+=f[x];t.update(h,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function __(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ct("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,e,t){let i=new WeakMap,s=new dn;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==p){let z=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],w=0;g===!0&&(w=1),M===!0&&(w=2),h===!0&&(w=3);let A=o.attributes.position.count*w,D=1;A>e.maxTextureSize&&(D=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let L=new Float32Array(A*D*4*p),v=new La(L,A,D,p);v.type=mi,v.needsUpdate=!0;let E=w*4;for(let U=0;U<p;U++){let B=x[U],O=S[U],H=R[U],F=A*D*4*U;for(let j=0;j<B.count;j++){let ee=j*E;g===!0&&(s.fromBufferAttribute(B,j),L[F+ee+0]=s.x,L[F+ee+1]=s.y,L[F+ee+2]=s.z,L[F+ee+3]=0),M===!0&&(s.fromBufferAttribute(O,j),L[F+ee+4]=s.x,L[F+ee+5]=s.y,L[F+ee+6]=s.z,L[F+ee+7]=0),h===!0&&(s.fromBufferAttribute(H,j),L[F+ee+8]=s.x,L[F+ee+9]=s.y,L[F+ee+10]=s.z,L[F+ee+11]=H.itemSize===4?s.w:1)}}f={count:p,texture:v,size:new Xe(A,D)},i.set(o,f),o.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let h=0;h<c.length;h++)g+=c[h];let M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function S_(n,e,t,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,p=c.geometry,f=e.get(c,p);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;a.get(g)!==u&&(g.update(),a.set(g,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function b_(n,e,t,i,s,a){let r=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new hn([0,2,0,0,2,0],2));let p=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new je(u,p),g=new ds(-1,1,1,-1,0,1),M=null,h=null,x=!1,S,R=null,w=[],A=!1;this.setSize=function(D,L){r.setSize(D,L),o!==null&&o.setSize(D,L),l!==null&&l.setSize(D,L);for(let v=0;v<w.length;v++){let E=w[v];E.setSize&&E.setSize(D,L)}},this.setEffects=function(D){w=D,A=w.length>0&&w[0].isRenderPass===!0;let L=r.width,v=r.height;w.length>0&&o===null&&(o=new $n(L,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(L,v,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&w.some(z=>z.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new hs(L,v),a===!0&&(c.format=fs,c.type=dr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let z=0;z<w.length;z++){let U=w[z];U.setSize&&U.setSize(L,v),E&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(D,L){if(x||D.toneMapping===Wn&&w.length===0)return!1;if(R=L,L!==null){let v=L.width,E=L.height;(r.width!==v||r.height!==E)&&this.setSize(v,E)}return A===!1&&D.setRenderTarget(r),S=D.toneMapping,D.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(D,L){D.toneMapping=S,x=!0;let v=r,E=o;for(let z=0;z<w.length;z++){let U=w[z];U.enabled!==!1&&(U.render(D,E,v,L),U.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(M!==D.outputColorSpace||h!==D.toneMapping){M=D.outputColorSpace,h=D.toneMapping,p.defines={},Jt.getTransfer(M)===cn&&(p.defines.SRGB_TRANSFER="");let z=v_[h];z&&(p.defines[z]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,D.setRenderTarget(R),D.render(f,g),R=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}function ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=up[s];if(a===void 0&&(a=new Float32Array(s),up[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function T_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),Un(t,i)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),Un(t,i)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),Un(t,i)}}function I_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function F_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function kc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=kc(Dp):a=Lp,t.setTexture2D(e||a,s)}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Up,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kc(Np):a=Op,t.setTextureCube(e||a,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function W_(n){switch(n){case 5126:return T_;case 35664:return w_;case 35665:return E_;case 35666:return A_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return F_;case 36294:return U_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function V_(n,e){n.uniform1fv(this.addr,e)}function X_(n,e){let t=ia(e,this.size,2);n.uniform2fv(this.addr,t)}function Y_(n,e){let t=ia(e,this.size,3);n.uniform3fv(this.addr,t)}function q_(n,e){let t=ia(e,this.size,4);n.uniform4fv(this.addr,t)}function $_(n,e){let t=ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z_(n,e){let t=ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function K_(n,e){let t=ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function J_(n,e){n.uniform1iv(this.addr,e)}function j_(n,e){n.uniform2iv(this.addr,e)}function Q_(n,e){n.uniform3iv(this.addr,e)}function eM(n,e){n.uniform4iv(this.addr,e)}function tM(n,e){n.uniform1uiv(this.addr,e)}function nM(n,e){n.uniform2uiv(this.addr,e)}function iM(n,e){n.uniform3uiv(this.addr,e)}function sM(n,e){n.uniform4uiv(this.addr,e)}function rM(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=kc(Dp):r=Lp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function aM(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Up,a[r])}function oM(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kc(Np):r=Op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function lM(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Fp,a[r])}function cM(n){switch(n){case 5126:return V_;case 35664:return X_;case 35665:return Y_;case 35666:return q_;case 35674:return $_;case 35675:return Z_;case 35676:return K_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return sM;case 35678:case 36198:case 36298:case 36306:case 35682:return rM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return lM}}function gp(n,e){n.seq.push(e),n.map[e.id]=e}function hM(n,e,t){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let a=zu.exec(i),r=zu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){gp(t,c===void 0?new Hu(o,n,e):new Gu(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new Wu(o),gp(t,p)),t=p}}}function xp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function fM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}function pM(n){Jt._getMatrix(yp,Jt.workingColorSpace,n);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+fM(n.getShaderSource(e),o)}else return a}function mM(n,e){let t=pM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function xM(n,e){let t=gM[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function yM(){Jt.getLuminanceCoefficients(Oc);let n=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _M(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function MM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function SM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function co(n){return n!==""}function Mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Vu(n){return n.replace(vM,bM)}function bM(n,e){let t=Vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}function vp(n){return n.replace(TM,wM)}function wM(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function bp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function AM(n){return EM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function RM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":CM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function IM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":PM[n.combine]||"ENVMAP_BLENDING_NONE"}function LM(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=AM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=RM(t),p=IM(t),f=_M(t),g=MM(a),M=s.createProgram(),h,x,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),h.length>0&&(h+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(co).join(`
`),x.length>0&&(x+=`
`)):(h=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),x=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Vt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?xM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,mM("linearToOutputTexel",t.outputColorSpace),yM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),r=Vu(r),r=Mp(r,t),r=Sp(r,t),o=Vu(o),o=Mp(o,t),o=Sp(o,t),r=vp(r),o=vp(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,h=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,x=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let R=S+h+r,w=S+x+o,A=xp(s,s.VERTEX_SHADER,R),D=xp(s,s.FRAGMENT_SHADER,w);s.attachShader(M,A),s.attachShader(M,D),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function L(U){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(M)||"",O=s.getShaderInfoLog(A)||"",H=s.getShaderInfoLog(D)||"",F=B.trim(),j=O.trim(),ee=H.trim(),$=!0,de=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,A,D);else{let oe=_p(s,A,"vertex"),fe=_p(s,D,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+oe+`
`+fe)}else F!==""?wt("WebGLProgram: Program Info Log:",F):(j===""||ee==="")&&(de=!1);de&&(U.diagnostics={runnable:$,programLog:F,vertexShader:{log:j,prefix:h},fragmentShader:{log:ee,prefix:x}})}s.deleteShader(A),s.deleteShader(D),v=new ta(s,M),E=SM(s,M)}let v;this.getUniforms=function(){return v===void 0&&L(this),v};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(M,uM)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dM++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=D,this}function NM(n){return n===Us||n===ao||n===oo}function FM(n,e,t,i,s,a){let r=new Da,o=new Xu,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,E,z,U,B,O){let H=U.fog,F=B.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,ee=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=e.get(v.envMap||j,ee),de=f[v.type],oe=i.precision;v.precision!==null&&(oe=i.getMaxPrecision(v.precision),oe!==v.precision&&wt("WebGLProgram.getParameters:",v.precision,"not supported, using",oe,"instead."));let fe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,_e=fe!==void 0?fe.length:0,Ie=0;F.morphAttributes.position!==void 0&&(Ie=1),F.morphAttributes.normal!==void 0&&(Ie=2),F.morphAttributes.color!==void 0&&(Ie=3);let st,he,Ae,Le;if(de){let xe=ji[de];st=xe.vertexShader,he=xe.fragmentShader}else{st=v.vertexShader,he=v.fragmentShader;let xe=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,xe,ge),Ae=xe.id,Le=ge.id}let ze=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),qe=B.isInstancedMesh===!0,Dt=B.isBatchedMesh===!0,Ze=!!v.map,Mt=!!v.matcap,ft=!!$,Me=ft&&$.isPMREMTexture===!0,De=!!v.aoMap,Ee=!!v.lightMap,Ge=!!v.bumpMap&&v.wireframe===!1,ke=!!v.normalMap,St=!!v.displacementMap,tt=!!v.emissiveMap,gt=!!v.metalnessMap,vt=!!v.roughnessMap,Lt=v.anisotropy>0,V=v.clearcoat>0,qt=v.diffuseRoughness>0,yt=v.dispersion>0,Nt=v.retroreflectivity>0,m=v.iridescence>0,_=v.sheen>0,b=v.transmission>0,N=Lt&&!!v.anisotropyMap,y=V&&!!v.clearcoatMap,d=V&&!!v.clearcoatNormalMap,P=V&&!!v.clearcoatRoughnessMap,W=qt&&!!v.diffuseRoughnessMap,G=m&&!!v.iridescenceMap,X=m&&!!v.iridescenceThicknessMap,ne=_&&!!v.sheenColorMap,Y=_&&!!v.sheenRoughnessMap,J=!!v.specularMap,te=!!v.specularColorMap,I=!!v.specularIntensityMap,q=b&&!!v.transmissionMap,Z=b&&!!v.thicknessMap,ce=!!v.gradientMap,ae=!!v.alphaMap,ue=v.alphaTest>0,ve=!!v.alphaHash,We=!!v.extensions,le=Wn;v.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(le=n.toneMapping);let Se=Me?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Re={shaderID:de,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:he,defines:v.defines,customVertexShaderID:Ae,customFragmentShaderID:Le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:oe,batching:Dt,batchingColor:Dt&&B._colorsTexture!==null,instancing:qe,instancingColor:qe&&B.instanceColor!==null,instancingMorph:qe&&B.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:Mt,envMap:ft,envMapMode:ft&&$.mapping,envMapPMREM:Me,envMapMaxLod:Me?Se.length-1:null,envMapSize:Me?Se[0].width:null,aoMap:De,lightMap:Ee,bumpMap:Ge,normalMap:ke,displacementMap:St,emissiveMap:tt,normalMapObjectSpace:ke&&v.normalMapType===zf,normalMapTangentSpace:ke&&v.normalMapType===Fc,packedNormalMap:ke&&v.normalMapType===Fc&&NM(v.normalMap.format),metalnessMap:gt,roughnessMap:vt,anisotropy:Lt,anisotropyMap:N,clearcoat:V,clearcoatMap:y,clearcoatNormalMap:d,clearcoatRoughnessMap:P,diffuseRoughness:qt,diffuseRoughnessMap:W,dispersion:yt,retroreflection:Nt,iridescence:m,iridescenceMap:G,iridescenceThicknessMap:X,sheen:_,sheenColorMap:ne,sheenRoughnessMap:Y,specularMap:J,specularColorMap:te,specularIntensityMap:I,transmission:b,transmissionMap:q,thicknessMap:Z,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Jr&&v.alphaToCoverage===!1,alphaMap:ae,alphaTest:ue,alphaHash:ve,combine:v.combine,mapUv:Ze&&g(v.map.channel),aoMapUv:De&&g(v.aoMap.channel),lightMapUv:Ee&&g(v.lightMap.channel),bumpMapUv:Ge&&g(v.bumpMap.channel),normalMapUv:ke&&g(v.normalMap.channel),displacementMapUv:St&&g(v.displacementMap.channel),emissiveMapUv:tt&&g(v.emissiveMap.channel),metalnessMapUv:gt&&g(v.metalnessMap.channel),roughnessMapUv:vt&&g(v.roughnessMap.channel),anisotropyMapUv:N&&g(v.anisotropyMap.channel),clearcoatMapUv:y&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:d&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:G&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:X&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&g(v.sheenRoughnessMap.channel),specularMapUv:J&&g(v.specularMap.channel),specularColorMapUv:te&&g(v.specularColorMap.channel),specularIntensityMapUv:I&&g(v.specularIntensityMap.channel),transmissionMapUv:q&&g(v.transmissionMap.channel),thicknessMapUv:Z&&g(v.thicknessMap.channel),alphaMapUv:ae&&g(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ke||Lt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(Ze||ae),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&ke===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Te,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(xe=>xe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&Jt.getTransfer(v.map.colorSpace)===cn,decodeVideoTextureEmissive:tt&&v.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(v.emissiveMap.colorSpace)===cn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wi,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:We&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&v.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function h(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)E.push(z),E.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(x(E,v),S(E,v),E.push(n.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function x(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function S(v,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function R(v){let E=f[v.type],z;if(E){let U=ji[E];z=sp.clone(U.uniforms)}else z=v.uniforms;return z}function w(v,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new LM(n,E,v,s),c.push(z),u.set(E,z)),z}function A(v){if(--v.usedTimes===0){let E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function D(v){o.remove(v)}function L(){o.dispose()}return{getParameters:M,getProgramCacheKey:h,getUniforms:R,acquireProgram:w,releaseProgram:A,releaseShaderCache:D,programs:c,dispose:L}}function UM(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function OM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,M,h,x,S){let R=n[e];return R===void 0?(R={id:f.id,object:f,geometry:g,material:M,materialVariant:r(f),groupOrder:h,renderOrder:f.renderOrder,z:x,group:S},n[e]=R):(R.id=f.id,R.object=f,R.geometry=g,R.material=M,R.materialVariant=r(f),R.groupOrder=h,R.renderOrder=f.renderOrder,R.z=x,R.group=S),e++,R}function l(f,g,M,h,x,S,R){R.reversedDepth===!0&&(x=-x);let w=o(f,g,M,h,x,S);M.transmission>0?i.push(w):M.transparent===!0?s.push(w):t.push(w)}function c(f,g,M,h,x,S){let R=o(f,g,M,h,x,S);M.transmission>0?i.unshift(R):M.transparent===!0?s.unshift(R):t.unshift(R)}function u(f,g){t.length>1&&t.sort(f||OM),i.length>1&&i.sort(g||Tp),s.length>1&&s.sort(g||Tp)}function p(){for(let f=e,g=n.length;f<g;f++){let M=n[f];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:u}}function BM(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new wp,n.set(i,[r])):s>=a.length?(r=new wp,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function zM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new mt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function kM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function GM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function WM(n){let e=new zM,t=kM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let s=new Q,a=new jt,r=new jt;function o(c){let u=0,p=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let g=0,M=0,h=0,x=0,S=0,R=0,w=0,A=0,D=0,L=0,v=0,E=0,z=0,U=0;c.sort(GM);for(let O=0,H=c.length;O<H;O++){let F=c[O],j=F.color,ee=F.intensity,$=F.distance,de=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Us?de=F.shadow.map.texture:de=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=j.r*ee,p+=j.g*ee,f+=j.b*ee;else if(F.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(F.sh.coefficients[oe],ee);U++}else if(F.isSunLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,_e=t.get(F);_e.shadowIntensity=fe.intensity,_e.shadowBias=fe.bias,_e.shadowNormalBias=fe.normalBias,_e.shadowRadius=fe.radius,_e.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),i.sunShadow[M]=_e,i.sunShadowMap[M]=de;let Ie=fe.getViewportCount();for(let st=0;st<Ie;st++)i.sunShadowMatrix[h+st]=fe.getMatrix(st),i.sunShadowCascade[h+st]=fe._cascadeData[st];h+=Ie,M++}i.sun[g]=oe,g++}else if(F.isDirectionalLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let fe=F.shadow,_e=t.get(F);_e.shadowIntensity=fe.intensity,_e.shadowBias=fe.bias,_e.shadowNormalBias=fe.normalBias,_e.shadowRadius=fe.radius,_e.shadowMapSize=fe.mapSize,i.directionalShadow[x]=_e,i.directionalShadowMap[x]=de,i.directionalShadowMatrix[x]=F.shadow.matrix,D++}i.directional[x]=oe,x++}else if(F.isSpotLight){let oe=e.get(F);oe.position.setFromMatrixPosition(F.matrixWorld),oe.color.copy(j).multiplyScalar(ee),oe.distance=$,oe.coneCos=Math.cos(F.angle),oe.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),oe.decay=F.decay,i.spot[R]=oe;let fe=F.shadow;if(F.map&&(i.spotLightMap[E]=F.map,E++,fe.updateMatrices(F),F.castShadow&&z++),i.spotLightMatrix[R]=fe.matrix,F.castShadow){let _e=t.get(F);_e.shadowIntensity=fe.intensity,_e.shadowBias=fe.bias,_e.shadowNormalBias=fe.normalBias,_e.shadowRadius=fe.radius,_e.shadowMapSize=fe.mapSize,i.spotShadow[R]=_e,i.spotShadowMap[R]=de,v++}R++}else if(F.isRectAreaLight){let oe=e.get(F);oe.color.copy(j).multiplyScalar(ee),oe.halfWidth.set(F.width*.5,0,0),oe.halfHeight.set(0,F.height*.5,0),i.rectArea[w]=oe,w++}else if(F.isPointLight){let oe=e.get(F);if(oe.color.copy(F.color).multiplyScalar(F.intensity),oe.distance=F.distance,oe.decay=F.decay,F.castShadow){let fe=F.shadow,_e=t.get(F);_e.shadowIntensity=fe.intensity,_e.shadowBias=fe.bias,_e.shadowNormalBias=fe.normalBias,_e.shadowRadius=fe.radius,_e.shadowMapSize=fe.mapSize,_e.shadowCameraNear=fe.camera.near,_e.shadowCameraFar=fe.camera.far,i.pointShadow[S]=_e,i.pointShadowMap[S]=de,i.pointShadowMatrix[S]=F.shadow.matrix,L++}i.point[S]=oe,S++}else if(F.isHemisphereLight){let oe=e.get(F);oe.skyColor.copy(F.color).multiplyScalar(ee),oe.groundColor.copy(F.groundColor).multiplyScalar(ee),i.hemi[A]=oe,A++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=f;let B=i.hash;(B.sunLength!==g||B.directionalLength!==x||B.pointLength!==S||B.spotLength!==R||B.rectAreaLength!==w||B.hemiLength!==A||B.numSunShadows!==M||B.numDirectionalShadows!==D||B.numPointShadows!==L||B.numSpotShadows!==v||B.numSpotMaps!==E||B.numLightProbes!==U)&&(i.sun.length=g,i.directional.length=x,i.spot.length=R,i.rectArea.length=w,i.point.length=S,i.hemi.length=A,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=h,i.sunShadowCascade.length=h,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=U,B.sunLength=g,B.directionalLength=x,B.pointLength=S,B.spotLength=R,B.rectAreaLength=w,B.hemiLength=A,B.numSunShadows=M,B.numDirectionalShadows=D,B.numPointShadows=L,B.numSpotShadows=v,B.numSpotMaps=E,B.numLightProbes=U,i.version=HM++)}function l(c,u){let p=0,f=0,g=0,M=0,h=0,x=0,S=u.matrixWorldInverse;for(let R=0,w=c.length;R<w;R++){let A=c[R];if(A.isSunLight){let D=i.sun[p];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(S),p++}else if(A.isDirectionalLight){let D=i.directional[f];D.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),f++}else if(A.isSpotLight){let D=i.spot[M];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(S),D.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(S),M++}else if(A.isRectAreaLight){let D=i.rectArea[h];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(S),r.identity(),a.copy(A.matrixWorld),a.premultiply(S),r.extractRotation(a),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),D.halfWidth.applyMatrix4(r),D.halfHeight.applyMatrix4(r),h++}else if(A.isPointLight){let D=i.point[g];D.position.setFromMatrixPosition(A.matrixWorld),D.position.applyMatrix4(S),g++}else if(A.isHemisphereLight){let D=i.hemi[x];D.direction.setFromMatrixPosition(A.matrixWorld),D.direction.transformDirection(S),x++}}}return{setup:o,setupView:l,state:i}}function Ep(n){let e=new WM(n),t=[],i=[],s=[];function a(p){u.camera=p,t.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function VM(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Ep(n),e.set(s,[o])):a>=r.length?(o=new Ep(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function ZM(n,e,t){let i=new Is,s=new Xe,a=new Xe,r=new dn,o=new Ul,l=new Ol,c={},u=t.maxTextureSize,p={[Gi]:si,[si]:Gi,[wi]:wi},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:XM,fragmentShader:YM}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let M=new Gn;M.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new je(M,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let S=this.type;this.render=function(L,v,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===gf&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);let z=n.getRenderTarget(),U=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),O=n.state;O.setBlending(cr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=S!==this.type;H&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(j=>j.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,j=L.length;F<j;F++){let ee=L[F],$=ee.shadow;if($===void 0){wt("WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let de=$.getFrameExtents();s.multiply(de),a.copy($.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/de.x),s.x=a.x*de.x,$.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/de.y),s.y=a.y*de.y,$.mapSize.y=a.y));let oe=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=oe,$.map===null||H===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Kr){if(ee.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new $n(s.x,s.y,{format:Us,type:Vi,minFilter:Et,magFilter:Et,generateMipmaps:!1}),$.map.texture.name=ee.name+".shadowMap",$.map.depthTexture=new hs(s.x,s.y,mi),$.map.depthTexture.name=ee.name+".shadowMapDepth",$.map.depthTexture.format=cs,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Bn,$.map.depthTexture.magFilter=Bn}else ee.isPointLight?($.map=new ho(s.x),$.map.depthTexture=new Ba(s.x,Wi)):($.map=new $n(s.x,s.y),$.map.depthTexture=new hs(s.x,s.y,Wi)),$.map.depthTexture.name=ee.name+".shadowMap",$.map.depthTexture.format=cs,this.type===eo?($.map.depthTexture.compareFunction=oe?Su:Mu,$.map.depthTexture.minFilter=Et,$.map.depthTexture.magFilter=Et):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Bn,$.map.depthTexture.magFilter=Bn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let fe=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ee.isPointLight!==!0&&$.updateMatrices(ee,E);let _e=($.camera.layers.mask&4294967294)!==0?$.camera.layers:E.layers;for(let Ie=0;Ie<fe;Ie++){let st=$.getCamera(Ie);if(ee.isPointLight){let he=$.camera,Ae=$.matrix,Le=ee.distance||he.far;Le!==he.far&&(he.far=Le,he.updateProjectionMatrix()),lo.setFromMatrixPosition(ee.matrixWorld),he.position.copy(lo),ku.copy(he.position),ku.add(qM[Ie]),he.up.copy($M[Ie]),he.lookAt(ku),he.updateMatrixWorld(),Ae.makeTranslation(-lo.x,-lo.y,-lo.z),Ap.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Ap,he.coordinateSystem,he.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget($.map),n.clear());let he=$.getViewport(Ie);r.set(a.x*he.x,a.y*he.y,a.x*he.z,a.y*he.w),O.viewport(r)}i=$.getFrustum(Ie),A(v,E,st,ee,_e,this.type)}$.isPointLightShadow!==!0&&this.type===Kr&&R($,E),$.needsUpdate=!1}S=this.type,x.needsUpdate=!1,n.setRenderTarget(z,U,B)};function R(L,v){let E=e.update(h);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,g.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),L.mapPass===null?L.mapPass=new $n(s.x,s.y,{format:Us,type:Vi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(v,null,E,f,h,null),g.uniforms.shadow_pass.value=L.mapPass.texture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(v,null,E,g,h,null)}function w(L,v,E,z){let U=null,B=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)U=B;else if(U=E.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=U.uuid,H=v.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let j=F[H];j===void 0&&(j=U.clone(),F[H]=j,v.addEventListener("dispose",D)),U=j}if(U.visible=v.visible,U.wireframe=v.wireframe,z===Kr?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:p[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let O=n.properties.get(U);O.light=E}return U}function A(L,v,E,z,U,B){if(L.visible===!1)return;if(L.layers.test(U)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&B===Kr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let F=e.update(L),j=L.material;if(Array.isArray(j)){let ee=F.groups;for(let $=0,de=ee.length;$<de;$++){let oe=ee[$],fe=j[oe.materialIndex];if(fe&&fe.visible){let _e=w(L,fe,z,B);L.onBeforeShadow(n,L,v,E,F,_e,oe),n.renderBufferDirect(E,null,F,_e,L,oe),L.onAfterShadow(n,L,v,E,F,_e,oe)}}}else if(j.visible){let ee=w(L,j,z,B);L.onBeforeShadow(n,L,v,E,F,ee,null),n.renderBufferDirect(E,null,F,ee,L,null),L.onAfterShadow(n,L,v,E,F,ee,null)}}let H=L.children;for(let F=0,j=H.length;F<j;F++)A(H[F],v,E,z,U,B)}function D(L){L.target.removeEventListener("dispose",D);for(let E in c){let z=c[E],U=L.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function KM(n,e){function t(){let I=!1,q=new dn,Z=null,ce=new dn(0,0,0,0);return{setMask:function(ae){Z!==ae&&!I&&(n.colorMask(ae,ae,ae,ae),Z=ae)},setLocked:function(ae){I=ae},setClear:function(ae,ue,ve,We,le){le===!0&&(ae*=We,ue*=We,ve*=We),q.set(ae,ue,ve,We),ce.equals(q)===!1&&(n.clearColor(ae,ue,ve,We),ce.copy(q))},reset:function(){I=!1,Z=null,ce.set(-1,0,0,0)}}}function i(){let I=!1,q=!1,Z=null,ce=null,ae=null;return{setReversed:function(ue){if(q!==ue){let ve=e.get("EXT_clip_control");ue?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),q=ue;let We=ae;ae=null,this.setClear(We)}},getReversed:function(){return q},setTest:function(ue){ue?Te(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(ue){Z!==ue&&!I&&(n.depthMask(ue),Z=ue)},setFunc:function(ue){if(q&&(ue=Kf[ue]),ce!==ue){switch(ue){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=ue}},setLocked:function(ue){I=ue},setClear:function(ue){ae!==ue&&(ae=ue,q&&(ue=1-ue),n.clearDepth(ue))},reset:function(){I=!1,Z=null,ce=null,ae=null,q=!1}}}function s(){let I=!1,q=null,Z=null,ce=null,ae=null,ue=null,ve=null,We=null,le=null;return{setTest:function(Se){I||(Se?Te(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(Se){q!==Se&&!I&&(n.stencilMask(Se),q=Se)},setFunc:function(Se,Re,xe){(Z!==Se||ce!==Re||ae!==xe)&&(n.stencilFunc(Se,Re,xe),Z=Se,ce=Re,ae=xe)},setOp:function(Se,Re,xe){(ue!==Se||ve!==Re||We!==xe)&&(n.stencilOp(Se,Re,xe),ue=Se,ve=Re,We=xe)},setLocked:function(Se){I=Se},setClear:function(Se){le!==Se&&(n.clearStencil(Se),le=Se)},reset:function(){I=!1,q=null,Z=null,ce=null,ae=null,ue=null,ve=null,We=null,le=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,u={},p={},f={},g=new WeakMap,M=[],h=null,x=!1,S=null,R=null,w=null,A=null,D=null,L=null,v=null,E=new mt(0,0,0),z=0,U=!1,B=null,O=null,H=null,F=null,j=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,de=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(oe)[1]),$=de>=1):oe.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),$=de>=2);let fe=null,_e={},Ie=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),he=new dn().fromArray(Ie),Ae=new dn().fromArray(st);function Le(I,q,Z,ce){let ae=new Uint8Array(4),ue=n.createTexture();n.bindTexture(I,ue),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<Z;ve++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(q+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ue}let ze={};ze[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),r.setFunc(Or),Ge(!1),ke(tu),Te(n.CULL_FACE),De(cr);function Te(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Dt(I,q){return f[I]!==q?(n.bindFramebuffer(I,q),f[I]=q,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=q),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=q),!0):!1}function Ze(I,q){let Z=M,ce=!1;if(I){Z=g.get(q),Z===void 0&&(Z=[],g.set(q,Z));let ae=I.textures;if(Z.length!==ae.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,ve=ae.length;ue<ve;ue++)Z[ue]=n.COLOR_ATTACHMENT0+ue;Z.length=ae.length,ce=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,ce=!0);ce&&n.drawBuffers(Z)}function Mt(I){return h!==I?(n.useProgram(I),h=I,!0):!1}let ft={[hr]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ft[Mf]=n.MIN,ft[Sf]=n.MAX;let Me={[vf]:n.ZERO,[bf]:n.ONE,[Tf]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[Ef]:n.DST_ALPHA,[wf]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Lf]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function De(I,q,Z,ce,ae,ue,ve,We,le,Se){if(I===cr){x===!0&&(qe(n.BLEND),x=!1);return}if(x===!1&&(Te(n.BLEND),x=!0),I!==xf){if(I!==S||Se!==U){if((R!==hr||D!==hr)&&(n.blendEquation(n.FUNC_ADD),R=hr,D=hr),Se)switch(I){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.ONE,n.ONE);break;case nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ct("WebGLState: Invalid blending: ",I);break}else switch(I){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nu:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",I);break}w=null,A=null,L=null,v=null,E.set(0,0,0),z=0,S=I,U=Se}return}ae=ae||q,ue=ue||Z,ve=ve||ce,(q!==R||ae!==D)&&(n.blendEquationSeparate(ft[q],ft[ae]),R=q,D=ae),(Z!==w||ce!==A||ue!==L||ve!==v)&&(n.blendFuncSeparate(Me[Z],Me[ce],Me[ue],Me[ve]),w=Z,A=ce,L=ue,v=ve),(We.equals(E)===!1||le!==z)&&(n.blendColor(We.r,We.g,We.b,le),E.copy(We),z=le),S=I,U=!1}function Ee(I,q){I.side===wi?qe(n.CULL_FACE):Te(n.CULL_FACE);let Z=I.side===si;q&&(Z=!Z),Ge(Z),I.blending===Jr&&I.transparent===!1?De(cr):De(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let ce=I.stencilWrite;o.setTest(ce),ce&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(I){B!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),B=I)}function ke(I){I!==pf?(Te(n.CULL_FACE),I!==O&&(I===tu?n.cullFace(n.BACK):I===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),O=I}function St(I){I!==H&&($&&n.lineWidth(I),H=I)}function tt(I,q,Z){I?(Te(n.POLYGON_OFFSET_FILL),(F!==q||j!==Z)&&(F=q,j=Z,r.getReversed()&&(q=-q,Z=-Z),n.polygonOffset(q,Z))):qe(n.POLYGON_OFFSET_FILL)}function gt(I){I?Te(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function vt(I){I===void 0&&(I=n.TEXTURE0+ee-1),fe!==I&&(n.activeTexture(I),fe=I)}function Lt(I,q,Z){Z===void 0&&(fe===null?Z=n.TEXTURE0+ee-1:Z=fe);let ce=_e[Z];ce===void 0&&(ce={type:void 0,texture:void 0},_e[Z]=ce),(ce.type!==I||ce.texture!==q)&&(fe!==Z&&(n.activeTexture(Z),fe=Z),n.bindTexture(I,q||ze[I]),ce.type=I,ce.texture=q)}function V(){let I=_e[fe];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(I){Ct("WebGLState:",I)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(I){Ct("WebGLState:",I)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(I){Ct("WebGLState:",I)}}function m(){try{n.texSubImage3D(...arguments)}catch(I){Ct("WebGLState:",I)}}function _(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Ct("WebGLState:",I)}}function b(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Ct("WebGLState:",I)}}function N(){try{n.texStorage2D(...arguments)}catch(I){Ct("WebGLState:",I)}}function y(){try{n.texStorage3D(...arguments)}catch(I){Ct("WebGLState:",I)}}function d(){try{n.texImage2D(...arguments)}catch(I){Ct("WebGLState:",I)}}function P(){try{n.texImage3D(...arguments)}catch(I){Ct("WebGLState:",I)}}function W(I){return p[I]!==void 0?p[I]:n.getParameter(I)}function G(I,q){p[I]!==q&&(n.pixelStorei(I,q),p[I]=q)}function X(I){he.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),he.copy(I))}function ne(I){Ae.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Ae.copy(I))}function Y(I,q){let Z=c.get(q);Z===void 0&&(Z=new WeakMap,c.set(q,Z));let ce=Z.get(I);ce===void 0&&(ce=n.getUniformBlockIndex(q,I.name),n.uniformBlockBinding(q,ce,ce),Z.set(I,ce))}function J(I,q,Z){let ae=c.get(q).get(I);l[ae]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,Z),l[ae]=Z)}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},fe=null,_e={},f={},l={},g=new WeakMap,M=[],h=null,x=!1,S=null,R=null,w=null,A=null,D=null,L=null,v=null,E=new mt(0,0,0),z=0,U=!1,B=null,O=null,H=null,F=null,j=null,he.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Te,disable:qe,bindFramebuffer:Dt,drawBuffers:Ze,useProgram:Mt,setBlending:De,setMaterial:Ee,setFlipSided:Ge,setCullFace:ke,setLineWidth:St,setPolygonOffset:tt,setScissorTest:gt,activeTexture:vt,bindTexture:Lt,unbindTexture:V,compressedTexImage2D:qt,compressedTexImage3D:yt,texImage2D:d,texImage3D:P,pixelStorei:G,getParameter:W,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:N,texStorage3D:y,texSubImage2D:Nt,texSubImage3D:m,compressedTexSubImage2D:_,compressedTexSubImage3D:b,scissor:X,viewport:ne,reset:te}}function JM(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,p=new Set,f,g=new WeakMap,M=new Set,h=new FinalizationRegistry(y=>M.delete(y)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(y){}function S(y,d){return x?new OffscreenCanvas(y,d):Ia("canvas")}function R(y,d,P){let W=1,G=N(y);if((G.width>P||G.height>P)&&(W=P/Math.max(G.width,G.height)),W<1)if(typeof HTMLImageElement!="undefined"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&y instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&y instanceof ImageBitmap||typeof VideoFrame!="undefined"&&y instanceof VideoFrame){let X=Math.floor(W*G.width),ne=Math.floor(W*G.height);f===void 0&&(f=S(X,ne));let Y=d?S(X,ne):f;return Y.width=X,Y.height=ne,Y.getContext("2d").drawImage(y,0,0,X,ne),wt("WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+X+"x"+ne+")."),Y}else return"data"in y&&wt("WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),y;return y}function w(y){return y.generateMipmaps}function A(y){n.generateMipmap(y)}function D(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(y,d,P,W,G,X=!1){if(y!==null){if(n[y]!==void 0)return n[y];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let ne;W&&(ne=e.get("EXT_texture_norm16"),ne||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=d;if(d===n.RED&&(P===n.FLOAT&&(Y=n.R32F),P===n.HALF_FLOAT&&(Y=n.R16F),P===n.UNSIGNED_BYTE&&(Y=n.R8),P===n.UNSIGNED_SHORT&&ne&&(Y=ne.R16_EXT),P===n.SHORT&&ne&&(Y=ne.R16_SNORM_EXT)),d===n.RED_INTEGER&&(P===n.UNSIGNED_BYTE&&(Y=n.R8UI),P===n.UNSIGNED_SHORT&&(Y=n.R16UI),P===n.UNSIGNED_INT&&(Y=n.R32UI),P===n.BYTE&&(Y=n.R8I),P===n.SHORT&&(Y=n.R16I),P===n.INT&&(Y=n.R32I)),d===n.RG&&(P===n.FLOAT&&(Y=n.RG32F),P===n.HALF_FLOAT&&(Y=n.RG16F),P===n.UNSIGNED_BYTE&&(Y=n.RG8),P===n.UNSIGNED_SHORT&&ne&&(Y=ne.RG16_EXT),P===n.SHORT&&ne&&(Y=ne.RG16_SNORM_EXT)),d===n.RG_INTEGER&&(P===n.UNSIGNED_BYTE&&(Y=n.RG8UI),P===n.UNSIGNED_SHORT&&(Y=n.RG16UI),P===n.UNSIGNED_INT&&(Y=n.RG32UI),P===n.BYTE&&(Y=n.RG8I),P===n.SHORT&&(Y=n.RG16I),P===n.INT&&(Y=n.RG32I)),d===n.RGB_INTEGER&&(P===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),P===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),P===n.UNSIGNED_INT&&(Y=n.RGB32UI),P===n.BYTE&&(Y=n.RGB8I),P===n.SHORT&&(Y=n.RGB16I),P===n.INT&&(Y=n.RGB32I)),d===n.RGBA_INTEGER&&(P===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),P===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),P===n.UNSIGNED_INT&&(Y=n.RGBA32UI),P===n.BYTE&&(Y=n.RGBA8I),P===n.SHORT&&(Y=n.RGBA16I),P===n.INT&&(Y=n.RGBA32I)),d===n.RGB&&(P===n.UNSIGNED_SHORT&&ne&&(Y=ne.RGB16_EXT),P===n.SHORT&&ne&&(Y=ne.RGB16_SNORM_EXT),P===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),P===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),d===n.RGBA){let J=X?Pa:Jt.getTransfer(G);P===n.FLOAT&&(Y=n.RGBA32F),P===n.HALF_FLOAT&&(Y=n.RGBA16F),P===n.UNSIGNED_BYTE&&(Y=J===cn?n.SRGB8_ALPHA8:n.RGBA8),P===n.UNSIGNED_SHORT&&ne&&(Y=ne.RGBA16_EXT),P===n.SHORT&&ne&&(Y=ne.RGBA16_SNORM_EXT),P===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),P===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(y,d){let P;return y?d===null||d===Wi||d===dr?P=n.DEPTH24_STENCIL8:d===mi?P=n.DEPTH32F_STENCIL8:d===ea&&(P=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):d===null||d===Wi||d===dr?P=n.DEPTH_COMPONENT24:d===mi?P=n.DEPTH_COMPONENT32F:d===ea&&(P=n.DEPTH_COMPONENT16),P}function E(y,d){return w(y)===!0||y.isFramebufferTexture&&y.minFilter!==Bn&&y.minFilter!==Et?Math.log2(Math.max(d.width,d.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?d.mipmaps.length:1}function z(y){let d=new WeakRef(y);i.get(y).__ref=d,M.add(d),h.register(y,d,d)}function U(y){let d=i.get(y).__ref;d!==void 0&&(M.delete(d),h.unregister(d))}function B(y){H(y.target)}function O(y){F(y.target)}function H(y){y.removeEventListener("dispose",B),U(y),ee(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&p.delete(y)}function F(y){y.removeEventListener("dispose",O),U(y),de(y)}function j(){for(let y of M){let d=y.deref();d!==void 0&&(d.isRenderTarget===!0?F(d):H(d))}M.clear(),p.clear()}function ee(y){let d=i.get(y);if(d.__webglInit===void 0)return;let P=y.source,W=g.get(P);if(W){let G=W[d.__cacheKey];G.usedTimes--,G.usedTimes===0&&$(y),Object.keys(W).length===0&&g.delete(P)}i.remove(y)}function $(y){let d=i.get(y);n.deleteTexture(d.__webglTexture);let P=y.source,W=g.get(P);delete W[d.__cacheKey],r.memory.textures--}function de(y){let d=i.get(y);d.__depthDisposeCallback&&d.__depthDisposeCallback();let P=y.depthTexture;if(P&&P.renderTarget===y&&H(P),y.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(d.__webglFramebuffer[G]))for(let X=0;X<d.__webglFramebuffer[G].length;X++)n.deleteFramebuffer(d.__webglFramebuffer[G][X]);else n.deleteFramebuffer(d.__webglFramebuffer[G]);d.__webglDepthbuffer&&n.deleteRenderbuffer(d.__webglDepthbuffer[G])}else{if(Array.isArray(d.__webglFramebuffer))for(let G=0;G<d.__webglFramebuffer.length;G++)n.deleteFramebuffer(d.__webglFramebuffer[G]);else n.deleteFramebuffer(d.__webglFramebuffer);if(d.__webglDepthbuffer&&n.deleteRenderbuffer(d.__webglDepthbuffer),d.__webglMultisampledFramebuffer&&n.deleteFramebuffer(d.__webglMultisampledFramebuffer),d.__webglColorRenderbuffer)for(let G=0;G<d.__webglColorRenderbuffer.length;G++)d.__webglColorRenderbuffer[G]&&n.deleteRenderbuffer(d.__webglColorRenderbuffer[G]);d.__webglDepthRenderbuffer&&n.deleteRenderbuffer(d.__webglDepthRenderbuffer)}let W=y.textures;for(let G=0,X=W.length;G<X;G++){let ne=i.get(W[G]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),r.memory.textures--),i.remove(W[G])}i.remove(y)}let oe=0;function fe(){oe=0}function _e(){return oe}function Ie(y){oe=y}function st(){let y=oe;return y>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,y}function he(y){let d=[];return d.push(y.wrapS),d.push(y.wrapT),d.push(y.wrapR||0),d.push(y.magFilter),d.push(y.minFilter),d.push(y.anisotropy),d.push(y.internalFormat),d.push(y.format),d.push(y.type),d.push(y.generateMipmaps),d.push(y.mipmapsAutoUpdate),d.push(y.premultiplyAlpha),d.push(y.flipY),d.push(y.unpackAlignment),d.push(y.colorSpace),d.join()}function Ae(y,d){let P=i.get(y);if(y.isVideoTexture&&_(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&P.__version!==y.version){let W=y.image;if(W===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(P,y,d);return}}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,P.__webglTexture,n.TEXTURE0+d)}function Le(y,d){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Ee(P,y,d);return}else y.isExternalTexture&&(P.__webglTexture=y.sourceTexture?y.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,P.__webglTexture,n.TEXTURE0+d)}function ze(y,d){let P=i.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){Ee(P,y,d);return}t.bindTexture(n.TEXTURE_3D,P.__webglTexture,n.TEXTURE0+d)}function Te(y,d){let P=i.get(y);if(y.version>0&&P.__version!==y.version){Ge(P,y,d);return}t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+d)}let qe={[Si]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[ir]:n.MIRRORED_REPEAT},Dt={[Bn]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[to]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},Ze={[Hf]:n.NEVER,[vu]:n.ALWAYS,[Gf]:n.LESS,[Mu]:n.LEQUAL,[Wf]:n.EQUAL,[Su]:n.GEQUAL,[Vf]:n.GREATER,[Xf]:n.NOTEQUAL};function Mt(y,d){if(d.type===mi&&e.has("OES_texture_float_linear")===!1&&(d.magFilter===Et||d.magFilter===Jl||d.magFilter===to||d.magFilter===Ei||d.minFilter===Et||d.minFilter===Jl||d.minFilter===to||d.minFilter===Ei)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,qe[d.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,qe[d.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,qe[d.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,Dt[d.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,Dt[d.minFilter]),d.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,Ze[d.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(d.magFilter===Bn||d.minFilter!==to&&d.minFilter!==Ei||d.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(d.anisotropy>1||i.get(d).__currentAnisotropy){let P=e.get("EXT_texture_filter_anisotropic");n.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(d.anisotropy,s.getMaxAnisotropy())),i.get(d).__currentAnisotropy=d.anisotropy}}}function ft(y,d){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,d.addEventListener("dispose",B),z(d));let W=d.source,G=g.get(W);G===void 0&&(G={},g.set(W,G));let X=he(d);if(X!==y.__cacheKey){G[X]===void 0&&(G[X]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,P=!0),G[X].usedTimes++;let ne=G[y.__cacheKey];ne!==void 0&&(G[y.__cacheKey].usedTimes--,ne.usedTimes===0&&$(d)),y.__cacheKey=X,y.__webglTexture=G[X].texture}return P}function Me(y,d,P){return Math.floor(Math.floor(y/P)/d)}function De(y,d,P,W){let X=y.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,d.width,d.height,P,W,d.data);else{X.sort((I,q)=>I.start-q.start);let ne=0;for(let I=1;I<X.length;I++){let q=X[ne],Z=X[I],ce=q.start+q.count,ae=Me(Z.start,d.width,4),ue=Me(q.start,d.width,4);Z.start<=ce+1&&ae===ue&&Me(Z.start+Z.count-1,d.width,4)===ae?q.count=Math.max(q.count,Z.start+Z.count-q.start):(++ne,X[ne]=Z)}X.length=ne+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,d.width);for(let I=0,q=X.length;I<q;I++){let Z=X[I],ce=Math.floor(Z.start/4),ae=Math.ceil(Z.count/4),ue=ce%d.width,ve=Math.floor(ce/d.width),We=ae,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(n.TEXTURE_2D,0,ue,ve,We,le,P,W,d.data)}y.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,te)}}function Ee(y,d,P){let W=n.TEXTURE_2D;(d.isDataArrayTexture||d.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),d.isData3DTexture&&(W=n.TEXTURE_3D);let G=ft(y,d),X=d.source;t.bindTexture(W,y.__webglTexture,n.TEXTURE0+P);let ne=i.get(X);if(X.version!==ne.__version||G===!0){if(t.activeTexture(n.TEXTURE0+P),(typeof ImageBitmap!="undefined"&&d.image instanceof ImageBitmap)===!1){let le=Jt.getPrimaries(Jt.workingColorSpace),Se=d.colorSpace===gi?null:Jt.getPrimaries(d.colorSpace),Re=d.colorSpace===gi||le===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,d.unpackAlignment);let J=R(d.image,!1,s.maxTextureSize);J=b(d,J);let te=a.convert(d.format,d.colorSpace),I=a.convert(d.type),q=L(d.internalFormat,te,I,d.normalized,d.colorSpace,d.isVideoTexture);Mt(W,d);let Z,ce=d.mipmaps,ae=d.isVideoTexture!==!0,ue=ne.__version===void 0||G===!0,ve=X.dataReady,We=E(d,J);if(d.isDepthTexture)q=v(d.format===fs,d.type),ue&&(ae?t.texStorage2D(n.TEXTURE_2D,1,q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,q,J.width,J.height,0,te,I,null));else if(d.isDataTexture)if(ce.length>0){ae&&ue&&t.texStorage2D(n.TEXTURE_2D,We,q,ce[0].width,ce[0].height);for(let le=0,Se=ce.length;le<Se;le++)Z=ce[le],ae?ve&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Z.width,Z.height,te,I,Z.data):t.texImage2D(n.TEXTURE_2D,le,q,Z.width,Z.height,0,te,I,Z.data);d.generateMipmaps=!1}else ae?(ue&&t.texStorage2D(n.TEXTURE_2D,We,q,J.width,J.height),ve&&De(d,J,te,I)):t.texImage2D(n.TEXTURE_2D,0,q,J.width,J.height,0,te,I,J.data);else if(d.isCompressedTexture)if(d.isCompressedArrayTexture){ae&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,q,ce[0].width,ce[0].height,J.depth);for(let le=0,Se=ce.length;le<Se;le++)if(Z=ce[le],d.format!==Zn)if(te!==null)if(ae){if(ve)if(d.layerUpdates.size>0){let Re=Lu(Z.width,Z.height,d.format,d.type);for(let xe of d.layerUpdates){let ge=Z.data.subarray(xe*Re/Z.data.BYTES_PER_ELEMENT,(xe+1)*Re/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,xe,Z.width,Z.height,1,te,ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,J.depth,te,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,q,Z.width,Z.height,J.depth,0,Z.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Z.width,Z.height,J.depth,te,I,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,q,Z.width,Z.height,J.depth,0,te,I,Z.data);d.layerUpdates.size>0&&d.clearLayerUpdates()}else{ae&&ue&&t.texStorage2D(n.TEXTURE_2D,We,q,ce[0].width,ce[0].height);for(let le=0,Se=ce.length;le<Se;le++)Z=ce[le],d.format!==Zn?te!==null?ae?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Z.width,Z.height,te,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,le,q,Z.width,Z.height,0,Z.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ve&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Z.width,Z.height,te,I,Z.data):t.texImage2D(n.TEXTURE_2D,le,q,Z.width,Z.height,0,te,I,Z.data)}else if(d.isDataArrayTexture)if(ae){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,q,J.width,J.height,J.depth),ve)if(d.layerUpdates.size>0){let le=Lu(J.width,J.height,d.format,d.type);for(let Se of d.layerUpdates){let Re=J.data.subarray(Se*le/J.data.BYTES_PER_ELEMENT,(Se+1)*le/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,J.width,J.height,1,te,I,Re)}d.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,te,I,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,q,J.width,J.height,J.depth,0,te,I,J.data);else if(d.isData3DTexture)ae?(ue&&t.texStorage3D(n.TEXTURE_3D,We,q,J.width,J.height,J.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,te,I,J.data)):t.texImage3D(n.TEXTURE_3D,0,q,J.width,J.height,J.depth,0,te,I,J.data);else if(d.isFramebufferTexture){if(ue)if(ae)t.texStorage2D(n.TEXTURE_2D,We,q,J.width,J.height);else{let le=J.width,Se=J.height;for(let Re=0;Re<We;Re++)t.texImage2D(n.TEXTURE_2D,Re,q,le,Se,0,te,I,null),le>>=1,Se>>=1}}else if(d.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),J.parentNode!==le){le.appendChild(J),p.add(d),le.onpaint=Se=>{let Re=Se.changedElements;for(let xe of p)Re.includes(xe.image)&&(xe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let Re=n.RGBA,xe=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,xe,ge,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ae&&ue){let le=N(ce[0]);t.texStorage2D(n.TEXTURE_2D,We,q,le.width,le.height)}for(let le=0,Se=ce.length;le<Se;le++)Z=ce[le],ae?ve&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,te,I,Z):t.texImage2D(n.TEXTURE_2D,le,q,te,I,Z);d.generateMipmaps=!1}else if(ae){if(ue){let le=N(J);t.texStorage2D(n.TEXTURE_2D,We,q,le.width,le.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te,I,J)}else t.texImage2D(n.TEXTURE_2D,0,q,te,I,J);w(d)&&d.mipmapsAutoUpdate===!0&&A(W),ne.__version=X.version,d.onUpdate&&d.onUpdate(d)}y.__version=d.version}function Ge(y,d,P){if(d.image.length!==6)return;let W=ft(y,d),G=d.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+P);let X=i.get(G);if(G.version!==X.__version||W===!0){t.activeTexture(n.TEXTURE0+P);let ne=Jt.getPrimaries(Jt.workingColorSpace),Y=d.colorSpace===gi?null:Jt.getPrimaries(d.colorSpace),J=d.colorSpace===gi||ne===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,d.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,d.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,d.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let te=d.isCompressedTexture||d.image[0].isCompressedTexture,I=d.image[0]&&d.image[0].isDataTexture,q=[];for(let xe=0;xe<6;xe++)!te&&!I?q[xe]=R(d.image[xe],!0,s.maxCubemapSize):q[xe]=I?d.image[xe].image:d.image[xe],q[xe]=b(d,q[xe]);let Z=q[0],ce=a.convert(d.format,d.colorSpace),ae=a.convert(d.type),ue=L(d.internalFormat,ce,ae,d.normalized,d.colorSpace),ve=d.isVideoTexture!==!0,We=X.__version===void 0||W===!0,le=G.dataReady,Se=E(d,Z);Mt(n.TEXTURE_CUBE_MAP,d);let Re;if(d.isDepthTexture){if(ue=v(d.format===fs,d.type),We)if(ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,Z.width,Z.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,Z.width,Z.height,0,ce,ae,null)}else if(te){ve&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ue,Z.width,Z.height);for(let xe=0;xe<6;xe++){Re=q[xe].mipmaps;for(let ge=0;ge<Re.length;ge++){let ie=Re[ge];d.format!==Zn?ce!==null?ve?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge,0,0,ie.width,ie.height,ce,ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge,ue,ie.width,ie.height,0,ie.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge,0,0,ie.width,ie.height,ce,ae,ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge,ue,ie.width,ie.height,0,ce,ae,ie.data)}}}else{if(Re=d.mipmaps,ve&&We){Re.length>0&&Se++;let xe=N(q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,ue,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(I){ve?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,q[xe].width,q[xe].height,ce,ae,q[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,q[xe].width,q[xe].height,0,ce,ae,q[xe].data);for(let ge=0;ge<Re.length;ge++){let ye=Re[ge].image[xe].image;ve?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge+1,0,0,ye.width,ye.height,ce,ae,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge+1,ue,ye.width,ye.height,0,ce,ae,ye.data)}}else{ve?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ce,ae,q[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,ce,ae,q[xe]);for(let ge=0;ge<Re.length;ge++){let ie=Re[ge];ve?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge+1,0,0,ce,ae,ie.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ge+1,ue,ce,ae,ie.image[xe])}}}w(d)&&d.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),X.__version=G.version,d.onUpdate&&d.onUpdate(d)}y.__version=d.version}function ke(y,d,P,W,G,X){let ne=a.convert(P.format,P.colorSpace),Y=a.convert(P.type),J=L(P.internalFormat,ne,Y,P.normalized,P.colorSpace),te=i.get(d),I=i.get(P);if(I.__renderTarget=d,!te.__hasExternalTextures){let q=Math.max(1,d.width>>X),Z=Math.max(1,d.height>>X);G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?t.texImage3D(G,X,J,q,Z,d.depth,0,ne,Y,null):t.texImage2D(G,X,J,q,Z,0,ne,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),m(d)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,G,I.__webglTexture,0,Nt(d)):(G===n.TEXTURE_2D||G>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,G,I.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function St(y,d,P){if(n.bindRenderbuffer(n.RENDERBUFFER,y),d.depthBuffer){let W=d.depthTexture,G=W&&W.isDepthTexture?W.type:null,X=v(d.stencilBuffer,G),ne=d.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;m(d)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(d),X,d.width,d.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(d),X,d.width,d.height):n.renderbufferStorage(n.RENDERBUFFER,X,d.width,d.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,y)}else{let W=d.textures;for(let G=0;G<W.length;G++){let X=W[G],ne=a.convert(X.format,X.colorSpace),Y=a.convert(X.type),J=L(X.internalFormat,ne,Y,X.normalized,X.colorSpace);m(d)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(d),J,d.width,d.height):P?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(d),J,d.width,d.height):n.renderbufferStorage(n.RENDERBUFFER,J,d.width,d.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(y,d,P){let W=d.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(d.depthTexture&&d.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let G=i.get(d.depthTexture);G.__renderTarget=d;let X=W?d.depthTexture.image[0]:d.depthTexture.image;(!G.__webglTexture||X.width!==d.width||X.height!==d.height)&&(X.width=d.width,X.height=d.height,d.depthTexture.needsUpdate=!0),W?Te(d.depthTexture,0):Ae(d.depthTexture,0);let ne=G.__webglTexture,Y=Nt(d),J=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+P:n.TEXTURE_2D,te=d.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(d.depthTexture.format===cs)m(d)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,te,J,ne,0);else if(d.depthTexture.format===fs)m(d)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,ne,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,te,J,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(y){let d=i.get(y),P=y.isWebGLCubeRenderTarget===!0;if(d.__boundDepthTexture!==y.depthTexture){let W=y.depthTexture;if(d.__depthDisposeCallback&&d.__depthDisposeCallback(),W){let G=()=>{delete d.__boundDepthTexture,delete d.__depthDisposeCallback,W.removeEventListener("dispose",G)};W.addEventListener("dispose",G),d.__depthDisposeCallback=G}d.__boundDepthTexture=W}if(y.depthTexture&&!d.__autoAllocateDepthBuffer)if(P)for(let W=0;W<6;W++)tt(d.__webglFramebuffer[W],y,W);else y.texture.mipmaps.length>0?tt(d.__webglFramebuffer[0],y,0):tt(d.__webglFramebuffer,y,0);else if(P){d.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,d.__webglFramebuffer[W]),d.__webglDepthbuffer[W]===void 0)d.__webglDepthbuffer[W]=n.createRenderbuffer(),St(d.__webglDepthbuffer[W],y,!1);else{let G=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=d.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,X)}}else if(y.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,d.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,d.__webglFramebuffer),d.__webglDepthbuffer===void 0)d.__webglDepthbuffer=n.createRenderbuffer(),St(d.__webglDepthbuffer,y,!1);else{let G=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=d.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,G,n.RENDERBUFFER,X)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(y,d,P){let W=i.get(y);d!==void 0&&ke(W.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),P!==void 0&&gt(y)}function Lt(y){let d=y.texture,P=i.get(y),W=i.get(d);y.addEventListener("dispose",O),z(y);let G=y.textures,X=y.isWebGLCubeRenderTarget===!0,ne=G.length>1;if(ne||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=d.version,r.memory.textures++),X){P.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(d.mipmaps.length>0){P.__webglFramebuffer[Y]=[];for(let J=0;J<d.mipmaps.length;J++)P.__webglFramebuffer[Y][J]=n.createFramebuffer()}else P.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(d.mipmaps.length>0){P.__webglFramebuffer=[];for(let Y=0;Y<d.mipmaps.length;Y++)P.__webglFramebuffer[Y]=n.createFramebuffer()}else P.__webglFramebuffer=n.createFramebuffer();if(ne)for(let Y=0,J=G.length;Y<J;Y++){let te=i.get(G[Y]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),r.memory.textures++)}if(y.samples>0&&m(y)===!1){P.__webglMultisampledFramebuffer=n.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Y=0;Y<G.length;Y++){let J=G[Y];P.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,P.__webglColorRenderbuffer[Y]);let te=a.convert(J.format,J.colorSpace),I=a.convert(J.type),q=L(J.internalFormat,te,I,J.normalized,J.colorSpace,y.isXRRenderTarget===!0),Z=Nt(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,q,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,P.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=n.createRenderbuffer(),St(P.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Mt(n.TEXTURE_CUBE_MAP,d);for(let Y=0;Y<6;Y++)if(d.mipmaps.length>0)for(let J=0;J<d.mipmaps.length;J++)ke(P.__webglFramebuffer[Y][J],y,d,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else ke(P.__webglFramebuffer[Y],y,d,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(d)?A(n.TEXTURE_CUBE_MAP):d.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let Y=0,J=G.length;Y<J;Y++){let te=G[Y],I=i.get(te),q=n.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(q=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,I.__webglTexture),Mt(q,te),ke(P.__webglFramebuffer,y,te,n.COLOR_ATTACHMENT0+Y,q,0),w(te)&&A(q)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(Y=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,W.__webglTexture),Mt(Y,d),d.mipmaps.length>0)for(let J=0;J<d.mipmaps.length;J++)ke(P.__webglFramebuffer[J],y,d,n.COLOR_ATTACHMENT0,Y,J);else ke(P.__webglFramebuffer,y,d,n.COLOR_ATTACHMENT0,Y,0);w(d)?A(Y):d.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,d.mipmaps.length-1),t.unbindTexture()}y.depthBuffer&&gt(y)}function V(y){let d=y.textures;for(let P=0,W=d.length;P<W;P++){let G=d[P];if(w(G)&&G.mipmapsAutoUpdate===!0){let X=D(y),ne=i.get(G).__webglTexture;t.bindTexture(X,ne),A(X),t.unbindTexture()}}}let qt=[];function yt(y){if(y.samples>0){if(m(y)===!1){let d=y.textures,P=y.width,W=y.height,G=n.COLOR_BUFFER_BIT,X=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(y),Y=d.length>1;if(Y)for(let te=0;te<d.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let te=0;te<d.length;te++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(G|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(G|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let I=i.get(d[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,P,W,0,0,P,W,G,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+te),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&qt.push(X),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let te=0;te<d.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let I=i.get(d[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let d=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[d])}}}function Nt(y){return Math.min(s.maxSamples,y.samples)}function m(y){let d=i.get(y);return y.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&d.__useRenderToTexture!==!1}function _(y){let d=r.render.frame;u.get(y)!==d&&(u.set(y,d),y.update())}function b(y,d){let P=y.colorSpace,W=y.format,G=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==sr&&P!==gi&&(Jt.getTransfer(P)===cn?(W!==Zn||G!==pi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",P)),d}function N(y){return typeof HTMLImageElement!="undefined"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame!="undefined"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=fe,this.getTextureUnits=_e,this.setTextureUnits=Ie,this.setTexture2D=Ae,this.setTexture2DArray=Le,this.setTexture3D=ze,this.setTextureCube=Te,this.rebindTextures=vt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=m,this.dispose=j}function jM(n,e){function t(i,s=gi){let a,r=Jt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return n.BYTE;if(i===mu)return n.SHORT;if(i===ea)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===_u)return n.RGB;if(i===Zn)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===tc)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(r===cn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===no)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===no)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===ac||i===oc||i===lc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===ao||i===pc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cc||i===hc)return r===cn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===uc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===dc)return a.COMPRESSED_R11_EAC;if(i===fc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return a.COMPRESSED_RG11_EAC;if(i===pc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===xc||i===yc||i===_c||i===Mc||i===Sc||i===vc||i===bc||i===Tc||i===wc||i===Ec||i===Ac||i===Cc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Pc||i===Ic)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Rc)return r===cn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Dc||i===oo||i===Nc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Lc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function nS(n,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function i(x,S){S.color.getRGB(x.fogColor.value,Ru(n)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function s(x,S,R,w,A){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?a(x,S):S.isMeshLambertMaterial?(a(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(a(x,S),p(x,S)):S.isMeshPhongMaterial?(a(x,S),u(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(a(x,S),f(x,S),S.isMeshPhysicalMaterial&&g(x,S,A)):S.isMeshMatcapMaterial?(a(x,S),M(x,S)):S.isMeshDepthMaterial?a(x,S):S.isMeshDistanceMaterial?(a(x,S),h(x,S)):S.isMeshNormalMaterial?a(x,S):S.isLineBasicMaterial?(r(x,S),S.isLineDashedMaterial&&o(x,S)):S.isPointsMaterial?l(x,S,R,w):S.isSpriteMaterial?c(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function a(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===si&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===si&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);let R=e.get(S),w=R.envMap,A=R.envMapRotation;w&&(x.envMap.value=w,x.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Bp),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function r(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function o(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function l(x,S,R,w){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*R,x.scale.value=w*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function c(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function u(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function p(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function f(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function g(x,S,R){x.ior.value=S.ior,S.diffuseRoughness>0&&(x.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===si&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.retroreflectivity>0&&(x.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=R.texture,x.transmissionSamplerSize.value.set(R.width,R.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,S){S.matcap&&(x.matcap.value=S.matcap)}function h(x,S){let R=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(R.matrixWorld),x.nearDistance.value=R.shadow.camera.near,x.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iS(n,e,t,i){let s={},a={};function r(R,w){let A=w.program;i.uniformBlockBinding(R,A,s[R.id])}function o(R,w){let A=s[R.id];A===void 0&&(M(R),A=l(R),s[R.id]=A,R.addEventListener("dispose",x));let D=w.program;i.updateUBOMapping(R,D);let L=e.render.frame;a[R.id]!==L&&(c(R),a[R.id]=L)}function l(R){let w=n.createBuffer(),A=R.__size,D=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,A,D),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(R){let w=s[R.id],A=R.uniforms,D=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let L=0,v=A.length;L<v;L++){let E=A[L];if(Array.isArray(E))for(let z=0,U=E.length;z<U;z++)u(E[z],L,z,D);else u(E,L,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(R,w,A,D){if(f(R,w,A,D)===!0){let L=R.__offset,v=R.value;if(Array.isArray(v)){let E=0;for(let z=0;z<v.length;z++){let U=v[z],B=h(U,!0);p(U,R.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}function p(R,w,A){typeof R=="number"||typeof R=="boolean"?w[A]=R:R.isMatrix3?(w[A]=R.elements[0],w[A+1]=R.elements[1],w[A+2]=R.elements[2],w[A+3]=0,w[A+4]=R.elements[3],w[A+5]=R.elements[4],w[A+6]=R.elements[5],w[A+7]=0,w[A+8]=R.elements[6],w[A+9]=R.elements[7],w[A+10]=R.elements[8],w[A+11]=0):ArrayBuffer.isView(R)?w.set(R.subarray(0,w.length-A),A):R.toArray(w,A)}function f(R,w,A,D){let L=R.value,v=w+"_"+A;if(Array.isArray(L)){D[v]===void 0&&(D[v]=[]);let E=D[v],z=!1;for(let U=0;U<L.length;U++)g(L[U],E,U)===!0&&(z=!0);return z}return g(L,D,v)}function g(R,w,A){if(w[A]===void 0)return typeof R=="number"||typeof R=="boolean"?w[A]=R:ArrayBuffer.isView(R)?w[A]=R.slice():w[A]=R.clone(),!0;{let D=w[A];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return w[A]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(D.equals(R)===!1)return D.copy(R),!0}}return!1}function M(R){let w=R.uniforms,A=0,D=16;for(let v=0,E=w.length;v<E;v++){let z=Array.isArray(w[v])?w[v]:[w[v]];for(let U=0,B=z.length;U<B;U++){let O=z[U],H=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(w[v])||Array.isArray(O.value),j=A;for(let $=0,de=H.length;$<de;$++){let oe=H[$],fe=h(oe,F),_e=A%D,Ie=_e%fe.boundary,st=_e+Ie;A+=Ie,st!==0&&D-st<fe.storage&&(A+=D-st),$===0&&(j=A),A+=fe.storage}let ee=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ee((A-j)/Float32Array.BYTES_PER_ELEMENT),O.__offset=j}}let L=A%D;return L>0&&(A+=D-L),R.__size=A,R.__cache={},this}function h(R,w){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=16,A.storage=48):R.isMatrix4?(A.boundary=16,A.storage=64):R.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(A.boundary=16,A.storage=R.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",R),w===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function x(R){let w=R.target;w.removeEventListener("dispose",x),n.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function S(){for(let R in s)n.deleteBuffer(s[R]);s={},a={}}return{bind:r,update:o,dispose:S}}function rS(){return Ji===null&&(Ji=new rr(sS,16,16,Us,Vi),Ji.name="DFG_LUT",Ji.minFilter=Et,Ji.magFilter=Et,Ji.wrapS=Nn,Ji.wrapT=Nn,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var vg,bg,Tg,wg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Og,Bg,zg,kg,Hg,Gg,Wg,Vg,Xg,Yg,qg,$g,Zg,Kg,Jg,jg,Qg,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Mx,Sx,vx,bx,Tx,wx,Ex,Ax,Cx,Rx,Px,Ix,Lx,Dx,Nx,Fx,Ux,Ox,Bx,zx,kx,Hx,Gx,Wx,Vx,Xx,Yx,qx,$x,Zx,Kx,Jx,jx,Qx,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,My,Sy,vy,by,Ty,wy,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Uy,Oy,By,zy,ky,Hy,Gy,Wy,Vy,Xy,Yy,qy,$y,Zy,Ky,Jy,jy,Qy,e_,Vt,et,ji,Uc,t_,Rp,ho,op,o_,l_,Pp,Ip,c_,h_,u_,na,v_,Lp,Dp,Np,Fp,Up,Op,up,dp,fp,pp,mp,Hu,Gu,Wu,zu,ta,uM,dM,yp,gM,Oc,vM,TM,EM,CM,PM,DM,Xu,Yu,HM,XM,YM,qM,$M,Ap,lo,ku,QM,eS,qu,$u,tS,Bp,sS,Ji,Bc,Qi=ni(()=>{Bu();Bu();vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bg=`#ifdef USE_ALPHAHASH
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
#endif`,Tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cg=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pg=`#ifdef USE_BATCHING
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
#endif`,Ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ng=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xg=`#define PI 3.141592653589793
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
} // validated`,Yg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ENVMAP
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,_x=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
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
#endif`,Bx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vx=`#ifdef USE_NORMALMAP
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
#endif`,Xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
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
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ey=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Cy=`#if DEPTH_PACKING == 3200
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
}`,Ry=`#define DISTANCE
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
}`,Py=`#define DISTANCE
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Fy=`#include <common>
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Oy=`#define LAMBERT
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
}`,By=`#define LAMBERT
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
}`,zy=`#define MATCAP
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
}`,ky=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,Gy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Vy=`#define PHONG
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
}`,Xy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,$y=`#define TOON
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
}`,Zy=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,Qy=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:vg,alphahash_pars_fragment:bg,alphamap_fragment:Tg,alphamap_pars_fragment:wg,alphatest_fragment:Eg,alphatest_pars_fragment:Ag,aomap_fragment:Cg,aomap_pars_fragment:Rg,batching_pars_vertex:Pg,batching_vertex:Ig,begin_vertex:Lg,beginnormal_vertex:Dg,bsdfs:Ng,iridescence_fragment:Fg,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Bg,clipping_planes_pars_vertex:zg,clipping_planes_vertex:kg,color_fragment:Hg,color_pars_fragment:Gg,color_pars_vertex:Wg,color_vertex:Vg,common:Xg,defaultnormal_vertex:Yg,displacementmap_pars_vertex:qg,displacementmap_vertex:$g,emissivemap_fragment:Zg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:jg,envmap_fragment:Qg,envmap_common_pars_fragment:ex,envmap_pars_fragment:tx,envmap_pars_vertex:nx,envmap_physical_pars_fragment:fx,envmap_vertex:ix,fog_vertex:sx,fog_pars_vertex:rx,fog_fragment:ax,fog_pars_fragment:ox,gradientmap_pars_fragment:lx,lightmap_pars_fragment:cx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:ux,lights_pars_begin:dx,lights_toon_fragment:px,lights_toon_pars_fragment:mx,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:yx,lights_physical_pars_fragment:_x,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:vx,lightprobes_pars_fragment:bx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Ex,logdepthbuf_vertex:Ax,map_fragment:Cx,map_pars_fragment:Rx,map_particle_fragment:Px,map_particle_pars_fragment:Ix,metalnessmap_fragment:Lx,metalnessmap_pars_fragment:Dx,morphinstance_vertex:Nx,morphcolor_vertex:Fx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Ox,morphtarget_vertex:Bx,normal_fragment_begin:zx,normal_fragment_maps:kx,normal_pars_fragment:Hx,normal_pars_vertex:Gx,normal_vertex:Wx,normalmap_pars_fragment:Vx,clearcoat_normal_fragment_begin:Xx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:$x,opaque_fragment:Zx,packing:Kx,premultiplied_alpha_fragment:Jx,project_vertex:jx,dithering_fragment:Qx,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:sy,shadowmap_vertex:ry,shadowmask_pars_fragment:ay,skinbase_vertex:oy,skinning_pars_vertex:ly,skinning_vertex:cy,skinnormal_vertex:hy,specularmap_fragment:uy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:xy,uv_pars_vertex:yy,uv_vertex:_y,worldpos_vertex:My,background_vert:Sy,background_frag:vy,backgroundCube_vert:by,backgroundCube_frag:Ty,cube_vert:wy,cube_frag:Ey,depth_vert:Ay,depth_frag:Cy,distance_vert:Ry,distance_frag:Py,equirect_vert:Iy,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Ny,meshbasic_vert:Fy,meshbasic_frag:Uy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:zy,meshmatcap_frag:ky,meshnormal_vert:Hy,meshnormal_frag:Gy,meshphong_vert:Wy,meshphong_frag:Vy,meshphysical_vert:Xy,meshphysical_frag:Yy,meshtoon_vert:qy,meshtoon_frag:$y,points_vert:Zy,points_frag:Ky,shadow_vert:Jy,shadow_frag:jy,sprite_vert:Qy,sprite_frag:e_},et={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},ji={basic:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Kn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Kn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new mt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Kn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Kn([et.points,et.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Kn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Kn([et.common,et.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Kn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Kn([et.sprite,et.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Kn([et.common,et.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Kn([et.lights,et.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ji.physical={uniforms:Kn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};Uc={r:0,b:0,g:0},t_=new jt,Rp=new Pt;Rp.set(-1,0,0,0,1,0,0,0,1);ho=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),a=new bi({name:"CubemapFromEquirect",uniforms:pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:cr});a.uniforms.tEquirect.value=t;let r=new je(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Et),new Zr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},op=256,o_=3,l_=20,Pp=256,Ip=16,c_=3,h_=new Q,u_=new mt,na=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new je(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=h_}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,M=l.autoClearStencil,h=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,h===null&&(e.background=l.getClearColor(u_));let x=new Zr(i,s,u);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=M,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(op,Eu(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===jr?this._setSize(e.image.length===0?op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lp(e,!1,!1),i=Math.log2(e)-o_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ur||e.mapping===jr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=f_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ip);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-c_)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p_());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};v_={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};Lp=new Hn,Dp=new hs(1,1),Np=new Ba(1),Fp=new La,Up=new wl,Op=new Oa,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);Hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=W_(t.type)}},Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);hM(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};uM=37297,dM=0;yp=new Pt;gM={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[Fs]:"ACESFilmic",[uu]:"AgX",[du]:"Neutral",[hu]:"Custom"};Oc=new Q;vM=/^[ \t]*#include +<([\w\d./]+)>/gm;TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;EM={[eo]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};CM={[jr]:"ENVMAP_MODE_REFRACTION"};PM={[au]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};DM=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};HM=0;XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,qM=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],$M=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Ap=new jt,lo=new Q,ku=new Q;QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new za(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:QM,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Zi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,p=null,f=null,g=null,M=null,h=typeof XRWebGLBinding!="undefined",x=new qu,S={},R=t.getContextAttributes(),w=null,A=null,D=[],L=[],v=new Xe,E=null,z=null,U=new Dn;U.viewport=new dn;let B=new Dn;B.viewport=new dn;let O=[U,B],H=new $l,F=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Ae=D[he];return Ae===void 0&&(Ae=new Gr,D[he]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(he){let Ae=D[he];return Ae===void 0&&(Ae=new Gr,D[he]=Ae),Ae.getGripSpace()},this.getHand=function(he){let Ae=D[he];return Ae===void 0&&(Ae=new Gr,D[he]=Ae),Ae.getHandSpace()};function ee(he){let Ae=L.indexOf(he.inputSource);if(Ae===-1)return;let Le=D[Ae];Le!==void 0&&(Le.update(he.inputSource,he.frame,c||r),Le.dispatchEvent({type:he.type,data:he.inputSource}))}function $(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",de);for(let he=0;he<D.length;he++){let Ae=L[he];Ae!==null&&(L[he]=null,D[he].disconnect(Ae))}F=null,j=null,x.reset();for(let he in S)delete S[he];if(e.setRenderTarget(w),g=null,f=null,p=null,s=null,A=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),z!==null){let he=z.camera;he.fov=z.fov,he.zoom=z.zoom,he.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){a=he,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){o=he,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(he){c=he},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&h&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",$),s.addEventListener("inputsourceschange",de),R.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,ze=null,Te=null;R.depth&&(Te=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=R.stencil?fs:cs,ze=R.stencil?dr:Wi);let qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:a};p=this.getBinding(),f=p.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new $n(f.textureWidth,f.textureHeight,{format:Zn,type:pi,depthTexture:new hs(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Le={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new $n(g.framebufferWidth,g.framebufferHeight,{format:Zn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function de(he){for(let Ae=0;Ae<he.removed.length;Ae++){let Le=he.removed[Ae],ze=L.indexOf(Le);ze>=0&&(L[ze]=null,D[ze].disconnect(Le))}for(let Ae=0;Ae<he.added.length;Ae++){let Le=he.added[Ae],ze=L.indexOf(Le);if(ze===-1){for(let qe=0;qe<D.length;qe++)if(qe>=L.length){L.push(Le),ze=qe;break}else if(L[qe]===null){L[qe]=Le,ze=qe;break}if(ze===-1)break}let Te=D[ze];Te&&Te.connect(Le)}}function oe(he,Ae){Ae===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Ae.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let Ae=he.near,Le=he.far;x.texture!==null&&(x.depthNear>0&&(Ae=x.depthNear),x.depthFar>0&&(Le=x.depthFar)),H.near=B.near=U.near=Ae,H.far=B.far=U.far=Le,(F!==H.near||j!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),F=H.near,j=H.far),H.layers.mask=he.layers.mask|6,U.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let ze=he.parent,Te=H.cameras;oe(H,ze);for(let qe=0;qe<Te.length;qe++)oe(Te[qe],ze);H.projectionMatrix.copy(U.projectionMatrix),H.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&he.isPerspectiveCamera&&(z={camera:he,fov:he.fov,zoom:he.zoom}),fe(he,H,ze)};function fe(he,Ae,Le){Le===null?he.matrix.copy(Ae.matrixWorld):(he.matrix.copy(Le.matrixWorld),he.matrix.invert(),he.matrix.multiply(Ae.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Ae.projectionMatrix),he.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=kr*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(he){l=he,f!==null&&(f.fixedFoveation=he),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=he)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(he){return S[he]};let _e=null;function Ie(he,Ae){if(u=Ae.getViewerPose(c||r),M=Ae,u!==null){let Le=u.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let ze=!1;Le.length!==H.cameras.length&&(H.cameras.length=0,ze=!0);for(let Ze=0;Ze<Le.length;Ze++){let Mt=Le[Ze],ft=null;if(g!==null)ft=g.getViewport(Mt);else{let De=p.getViewSubImage(f,Mt);ft=De.viewport,Ze===0&&(e.setRenderTargetTextures(A,De.colorTexture,De.depthStencilTexture),e.setRenderTarget(A))}let Me=O[Ze];Me===void 0&&(Me=new Dn,Me.layers.enable(Ze),Me.viewport=new dn,O[Ze]=Me),Me.matrix.fromArray(Mt.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Mt.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ft.x,ft.y,ft.width,ft.height),Ze===0&&(H.matrix.copy(Me.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ze===!0&&H.cameras.push(Me)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){p=i.getBinding();let Ze=p.getDepthInformation(Le[0]);Ze&&Ze.isValid&&Ze.texture&&x.init(Ze,s.renderState)}if(Te&&Te.includes("camera-access")&&h){e.state.unbindTexture(),p=i.getBinding();for(let Ze=0;Ze<Le.length;Ze++){let Mt=Le[Ze].camera;if(Mt){let ft=S[Mt];ft||(ft=new za,S[Mt]=ft);let Me=p.getCameraImage(Mt);ft.sourceTexture=Me}}}}for(let Le=0;Le<D.length;Le++){let ze=L[Le],Te=D[Le];ze!==null&&Te!==void 0&&Te.update(ze,Ae,c||r)}_e&&_e(he,Ae),Ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ae}),M=null}let st=new Cp;st.setAnimationLoop(Ie),this.setAnimationLoop=function(he){_e=he},this.dispose=function(){}}},tS=new jt,Bp=new Pt;Bp.set(-1,0,0,0,1,0,0,0,1);sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;Bc=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=pi}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=r;let h=g,x=new Set([sc,ic,nc]),S=new Set([pi,Wi,ea,dr,Ql,ec]),R=new Uint32Array(4),w=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},D=null,L=null,v=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,B=!1,O=null,H=null,F=null,j=null;this._outputColorSpace=zt;let ee=0,$=0,de=null,oe=-1,fe=null,_e=new dn,Ie=new dn,st=null,he=new mt(0),Ae=0,Le=t.width,ze=t.height,Te=1,qe=null,Dt=null,Ze=new dn(0,0,Le,ze),Mt=new dn(0,0,Le,ze),ft=!1,Me=new Is,De=new Al,Ee=!1,Ge=!1,ke=new jt,St=new Q,tt=new dn,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Lt(){return de===null?Te:1}let V=i;function qt(C,k){return t.getContext(C,k)}let yt,Nt,m,_,b,N,y,d,P,W,G,X,ne,Y,J,te,I,q,Z,ce,ae,ue,ve;try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),V===null){let k="webgl2";if(V=qt(k,C),V===null)throw qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(C){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ct("WebGLRenderer: "+C.message),C}function We(){yt=new g_(V),yt.init(),ae=new jM(V,yt),Nt=new r_(V,yt,e,ae),m=new KM(V,yt),Nt.reversedDepthBuffer&&f&&m.buffers.depth.setReversed(!0),H=V.createFramebuffer(),F=V.createFramebuffer(),j=V.createFramebuffer(),_=new __(V),b=new UM,N=new JM(V,yt,m,b,Nt,ae,_),y=new m_(U),d=new Sg(V),ue=new i_(V,d),P=new x_(V,d,_,ue),W=new S_(V,P,d,ue,_),q=new M_(V,Nt,N),J=new a_(b),G=new FM(U,y,yt,Nt,ue,J),X=new nS(U,b),ne=new BM,Y=new VM(yt),I=new n_(U,y,m,W,M,l),te=new ZM(U,W,Nt),ve=new iS(V,_,Nt,m),Z=new s_(V,yt,_),ce=new y_(V,yt,_),_.programs=G.programs,U.capabilities=Nt,U.extensions=yt,U.properties=b,U.renderLists=ne,U.shadowMap=te,U.state=m,U.info=_}h!==pi&&(z=new b_(h,t.width,t.height,o,s,a));let le=new $u(U,V);this.xr=le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=yt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=yt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(C){C!==void 0&&(Te=C,this.setSize(Le,ze,!1))},this.getSize=function(C){return C.set(Le,ze)},this.setSize=function(C,k,re=!0){if(le.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=C,ze=k,t.width=Math.floor(C*Te),t.height=Math.floor(k*Te),re===!0&&(t.style.width=C+"px",t.style.height=k+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Le*Te,ze*Te).floor()},this.setDrawingBufferSize=function(C,k,re){Le=C,ze=k,Te=re,t.width=Math.floor(C*re),t.height=Math.floor(k*re),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(h===pi){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(_e)},this.getViewport=function(C){return C.copy(Ze)},this.setViewport=function(C,k,re,K){C.isVector4?Ze.set(C.x,C.y,C.z,C.w):Ze.set(C,k,re,K),m.viewport(_e.copy(Ze).multiplyScalar(Lt()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,k,re,K){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,k,re,K),m.scissor(Ie.copy(Mt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){m.setScissorTest(ft=C)},this.setOpaqueSort=function(C){qe=C},this.setTransparentSort=function(C){Dt=C},this.getClearColor=function(C){return C.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,re=!0){let K=0;if(C){let se=!1;if(de!==null){let Ne=de.texture.format;se=x.has(Ne)}if(se){let Ne=de.texture.type,Ye=S.has(Ne),Pe=I.getClearColor(),Be=I.getClearAlpha(),nt=Pe.r,ot=Pe.g,Bt=Pe.b;Ye?(R[0]=nt,R[1]=ot,R[2]=Bt,R[3]=Be,V.clearBufferuiv(V.COLOR,0,R)):(w[0]=nt,w[1]=ot,w[2]=Bt,w[3]=Be,V.clearBufferiv(V.COLOR,0,w))}else K|=V.COLOR_BUFFER_BIT}k&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),O=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),I.dispose(),ne.dispose(),Y.dispose(),N.dispose(),b.dispose(),y.dispose(),W.dispose(),P.dispose(),ue.dispose(),ve.dispose(),G.dispose(),le.dispose(),le.removeEventListener("sessionstart",T),le.removeEventListener("sessionend",Fe),Qe.stop()};function Se(C){C.preventDefault(),Tu("WebGLRenderer: Context Lost."),B=!0}function Re(){Tu("WebGLRenderer: Context Restored."),B=!1;let C=_.autoReset,k=te.enabled,re=te.autoUpdate,K=te.needsUpdate,se=te.type;We(),_.autoReset=C,te.enabled=k,te.autoUpdate=re,te.needsUpdate=K,te.type=se}function xe(C){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let k=C.target;k.removeEventListener("dispose",ge),ie(k)}function ie(C){ye(C),b.remove(C)}function ye(C){let k=b.get(C).programs;k!==void 0&&(k.forEach(function(re){G.releaseProgram(re)}),C.isShaderMaterial&&G.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,re,K,se,Ne){k===null&&(k=gt);let Ye=se.isMesh&&se.matrixWorld.determinantAffine()<0,Pe=wn(C,k,re,K,se);m.setMaterial(K,Ye);let Be=re.index,nt=1;if(K.wireframe===!0){if(Be=P.getWireframeAttribute(re),Be===void 0)return;nt=2}let ot=re.drawRange,Bt=re.attributes.position,lt=ot.start*nt,Xt=(ot.start+ot.count)*nt;Ne!==null&&(lt=Math.max(lt,Ne.start*nt),Xt=Math.min(Xt,(Ne.start+Ne.count)*nt)),Be!==null?(lt=Math.max(lt,0),Xt=Math.min(Xt,Be.count)):Bt!=null&&(lt=Math.max(lt,0),Xt=Math.min(Xt,Bt.count));let Tn=Xt-lt;if(Tn<0||Tn===1/0)return;ue.setup(se,K,Pe,re,Be);let on,ln=Z;if(Be!==null&&(on=d.get(Be),ln=ce,ln.setIndex(on)),se.isMesh)K.wireframe===!0?(m.setLineWidth(K.wireframeLinewidth*Lt()),ln.setMode(V.LINES)):ln.setMode(V.TRIANGLES);else if(se.isLine){let An=K.linewidth;An===void 0&&(An=1),m.setLineWidth(An*Lt()),se.isLineSegments?ln.setMode(V.LINES):se.isLineLoop?ln.setMode(V.LINE_LOOP):ln.setMode(V.LINE_STRIP)}else se.isPoints?ln.setMode(V.POINTS):se.isSprite&&ln.setMode(V.TRIANGLES);if(se.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ln.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let An=se._multiDrawStarts,ct=se._multiDrawCounts,Cn=se._multiDrawCount,Qt=Be?d.get(Be).bytesPerElement:1,Xi=b.get(K).currentProgram.getUniforms();for(let Ln=0;Ln<Cn;Ln++)Xi.setValue(V,"_gl_DrawID",Ln),ln.render(An[Ln]/Qt,ct[Ln])}else if(se.isInstancedMesh)ln.renderInstances(lt,Tn,se.count);else if(re.isInstancedBufferGeometry){let An=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ct=Math.min(re.instanceCount,An);ln.renderInstances(lt,Tn,ct)}else ln.render(lt,Tn)};function pe(C,k,re,K){O!==null&&C.isNodeMaterial&&O.setObject(K,C),Ee===!0&&J.setState(C,re,!1),C.transparent===!0&&C.side===wi&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,ut(C,k,K),C.side=Gi,C.needsUpdate=!0,ut(C,k,K),C.side=wi):ut(C,k,K)}this.compile=function(C,k,re=null){re===null&&(re=C),O!==null&&O.renderStart(C,k,re),L=Y.get(re),L.init(k),E.push(L),re.traverseVisible(function(se){se.isLight&&se.layers.test(k.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),C!==re&&C.traverseVisible(function(se){se.isLight&&se.layers.test(k.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),L.setupLights(),O!==null&&O.updateLights(L.state.lightsArray),Ge=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Ge),Ee===!0&&J.setGlobalState(this.clippingPlanes,k),O!==null&&te.render(L.state.shadowsArray,re,k);let K=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Ne=se.material;if(Ne)if(Array.isArray(Ne))for(let Ye=0;Ye<Ne.length;Ye++){let Pe=Ne[Ye];pe(Pe,re,k,se),K.add(Pe)}else pe(Ne,re,k,se),K.add(Ne)}),L=E.pop(),O!==null&&O.renderEnd(),K},this.compileAsync=function(C,k,re=null){let K=this.compile(C,k,re);return new Promise(se=>{function Ne(){if(K.forEach(function(Ye){let Be=b.get(Ye).currentProgram;(Be===void 0||Be.isReady())&&K.delete(Ye)}),K.size===0){se(C);return}setTimeout(Ne,10)}yt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let we=null;function He(C){we&&we(C)}function T(){Qe.stop()}function Fe(){Qe.start()}let Qe=new Cp;Qe.setAnimationLoop(He),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(C){we=C,le.setAnimationLoop(C),C===null?Qe.stop():Qe.start()},le.addEventListener("sessionstart",T),le.addEventListener("sessionend",Fe),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;O!==null&&O.renderStart(C,k);let re=le.enabled===!0&&le.isPresenting===!0,K=z!==null&&(de===null||re)&&z.begin(U,de);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,k,de),L=Y.get(C,E.length),L.init(k),L.state.textureUnits=N.getTextureUnits(),E.push(L),ke.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?De.setFromArrayCamera(k):Me.setFromProjectionMatrix(ke,Ii,k.reversedDepth),Ge=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,Ge),D=ne.get(C,v.length),D.init(),v.push(D),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ye=U.xr.getDepthSensingMesh();Ye!==null&&be(Ye,k,-1/0,U.sortObjects)}be(C,k,0,U.sortObjects),D.finish(),O!==null&&O.updateLights(L.state.lightsArray),U.sortObjects===!0&&D.sort(qe,Dt),vt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,vt&&I.addToRenderList(D,C),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&J.beginShadows();let se=L.state.shadowsArray;if(te.render(se,C,k),Ee===!0&&J.endShadows(),(K&&z.hasRenderPass())===!1){let Ye=D.opaque,Pe=D.transmissive;if(L.setupLights(),k.isArrayCamera){let Be=k.cameras;if(Pe.length>0)for(let nt=0,ot=Be.length;nt<ot;nt++){let Bt=Be[nt];pt(Ye,Pe,C,Bt)}vt&&I.render(C);for(let nt=0,ot=Be.length;nt<ot;nt++){let Bt=Be[nt];at(D,C,Bt,Bt.viewport)}}else Pe.length>0&&pt(Ye,Pe,C,k),vt&&I.render(C),at(D,C,k)}de!==null&&$===0&&(N.updateMultisampleRenderTarget(de),N.updateRenderTargetMipmap(de)),K&&z.end(U),C.isScene===!0&&C.onAfterRender(U,C,k),ue.resetDefaultState(),oe=-1,fe=null,E.pop(),E.length>0?(L=E[E.length-1],N.setTextureUnits(L.state.textureUnits),Ee===!0&&J.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,v.pop(),v.length>0?D=v[v.length-1]:D=null,O!==null&&O.renderEnd()};function be(C,k,re,K){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){let Ye=k.isArrayCamera?De:Me;if(!C.frustumCulled||C.intersectsFrustum(Ye)){K&&tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ke);let Pe=W.update(C),Be=C.material;Be.visible&&D.push(C,Pe,Be,re,tt.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Ye=k.isArrayCamera?De:Me;if(!C.frustumCulled||C.intersectsFrustum(Ye)){let Pe=W.update(C),Be=C.material;if(K&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tt.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),tt.copy(Pe.boundingSphere.center)),tt.applyMatrix4(C.matrixWorld).applyMatrix4(ke)),Array.isArray(Be)){let nt=Pe.groups;for(let ot=0,Bt=nt.length;ot<Bt;ot++){let lt=nt[ot],Xt=Be[lt.materialIndex];Xt&&Xt.visible&&D.push(C,Pe,Xt,re,tt.z,lt,k)}}else Be.visible&&D.push(C,Pe,Be,re,tt.z,null,k)}}}let Ne=C.children;for(let Ye=0,Pe=Ne.length;Ye<Pe;Ye++)be(Ne[Ye],k,re,K)}function at(C,k,re,K){let{opaque:se,transmissive:Ne,transparent:Ye}=C;L.setupLightsView(re),Ee===!0&&J.setGlobalState(U.clippingPlanes,re),K&&m.viewport(_e.copy(K)),se.length>0&&kt(se,k,re),Ne.length>0&&kt(Ne,k,re),Ye.length>0&&kt(Ye,k,re),m.buffers.depth.setTest(!0),m.buffers.depth.setMask(!0),m.buffers.color.setMask(!0),m.setPolygonOffset(!1)}function pt(C,k,re,K){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[K.id]===void 0){let lt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[K.id]=new $n(1,1,{generateMipmaps:!0,type:lt?Vi:pi,minFilter:Ei,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let Ne=L.state.transmissionRenderTarget[K.id],Ye=K.viewport||_e;Ne.setSize(Ye.z*U.transmissionResolutionScale,Ye.w*U.transmissionResolutionScale);let Pe=U.getRenderTarget(),Be=U.getActiveCubeFace(),nt=U.getActiveMipmapLevel();U.setRenderTarget(Ne),U.getClearColor(he),Ae=U.getClearAlpha(),Ae<1&&U.setClearColor(16777215,.5),U.clear(),vt&&I.render(re);let ot=U.toneMapping;U.toneMapping=Wn;let Bt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),L.setupLightsView(K),Ee===!0&&J.setGlobalState(U.clippingPlanes,K),kt(C,re,K),N.updateMultisampleRenderTarget(Ne),N.updateRenderTargetMipmap(Ne),yt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Xt=0,Tn=k.length;Xt<Tn;Xt++){let on=k[Xt],{object:ln,geometry:An,material:ct,group:Cn}=on;if(ct.side===wi&&ln.layers.test(K.layers)){let Qt=ct.side;ct.side=si,ct.needsUpdate=!0,Kt(ln,re,K,An,ct,Cn),ct.side=Qt,ct.needsUpdate=!0,lt=!0}}lt===!0&&(N.updateMultisampleRenderTarget(Ne),N.updateRenderTargetMipmap(Ne))}U.setRenderTarget(Pe,Be,nt),U.setClearColor(he,Ae),Bt!==void 0&&(K.viewport=Bt),U.toneMapping=ot}function kt(C,k,re){let K=k.isScene===!0?k.overrideMaterial:null;for(let se=0,Ne=C.length;se<Ne;se++){let Ye=C[se],{object:Pe,geometry:Be,group:nt}=Ye,ot=Ye.material;ot.allowOverride===!0&&K!==null&&(ot=K),Pe.layers.test(re.layers)&&Kt(Pe,k,re,Be,ot,nt)}}function Kt(C,k,re,K,se,Ne){O!==null&&se.isNodeMaterial&&O.setObject(C,se),C.onBeforeRender(U,k,re,K,se,Ne),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(U,k,re,K,C,Ne),se.transparent===!0&&se.side===wi&&se.forceSinglePass===!1?(se.side=si,se.needsUpdate=!0,U.renderBufferDirect(re,k,K,se,C,Ne),se.side=Gi,se.needsUpdate=!0,U.renderBufferDirect(re,k,K,se,C,Ne),se.side=wi):U.renderBufferDirect(re,k,K,se,C,Ne),C.onAfterRender(U,k,re,K,se,Ne)}function Ke(C){let k=0;for(let re of C)re.texture!==null&&k++;return k}function ut(C,k,re){k.isScene!==!0&&(k=gt);let K=b.get(C),se=L.state.lights,Ne=L.state.shadowsArray,Ye=se.state.version,Pe=G.getParameters(C,se.state,Ne,k,re,L.state.lightProbeGridArray),Be=G.getProgramCacheKey(Pe),nt=K.programs;K.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let ot=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;K.envMap=y.get(C.envMap||K.environment,ot),K.envMapRotation=K.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",ge),nt=new Map,K.programs=nt,K.programVariants=new Map);let Bt=nt.get(Be);if(Bt!==void 0){if(K.currentProgram===Bt&&K.lightsStateVersion===Ye)return pn(C,Pe),Bt}else Pe.uniforms=G.getUniforms(C),O!==null&&C.isNodeMaterial&&O.build(C,re,Pe),C.onBeforeCompile(Pe,U),Bt=G.acquireProgram(Pe,Be),nt.set(Be,Bt),K.uniforms=Pe.uniforms;let lt=K.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(lt.clippingPlanes=J.uniform),pn(C,Pe),K.needsLights=ei(C),K.lightsStateVersion=Ye,K.needsLights&&(lt.ambientLightColor.value=se.state.ambient,lt.lightProbe.value=se.state.probe,lt.sunLights.value=se.state.sun,lt.sunLightShadows.value=se.state.sunShadow,lt.directionalLights.value=se.state.directional,lt.directionalLightShadows.value=se.state.directionalShadow,lt.spotLights.value=se.state.spot,lt.spotLightShadows.value=se.state.spotShadow,lt.rectAreaLights.value=se.state.rectArea,lt.ltc_1.value=se.state.rectAreaLTC1,lt.ltc_2.value=se.state.rectAreaLTC2,lt.pointLights.value=se.state.point,lt.pointLightShadows.value=se.state.pointShadow,lt.hemisphereLights.value=se.state.hemi,lt.sunShadowMatrix.value=se.state.sunShadowMatrix,lt.sunShadowCascade.value=se.state.sunShadowCascade,lt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,lt.spotLightMatrix.value=se.state.spotLightMatrix,lt.spotLightMap.value=se.state.spotLightMap,lt.pointShadowMatrix.value=se.state.pointShadowMatrix),K.numLightProbeGrids=Ke(L.state.lightProbeGridArray),K.currentProgram=Bt,K.uniformsList=null,Bt}function Ht(C,k,re,K,se){let Ne=b.get(C),Ye=Ne.currentProgram.id+","+K+","+se,Pe=Ne.programVariants.get(Ye);return Pe===void 0?(Pe=ut(C,k,re),Ne.programVariants.set(Ye,Pe)):(Ne.currentProgram=Pe,Ne.uniformsList=null,Ne.outputColorSpace=K,Ne.toneMapping=se),Pe}function Ot(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=ta.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function pn(C,k){let re=b.get(C);re.outputColorSpace=k.outputColorSpace,re.batching=k.batching,re.batchingColor=k.batchingColor,re.instancing=k.instancing,re.instancingColor=k.instancingColor,re.instancingMorph=k.instancingMorph,re.skinning=k.skinning,re.morphTargets=k.morphTargets,re.morphNormals=k.morphNormals,re.morphColors=k.morphColors,re.morphTargetsCount=k.morphTargetsCount,re.numClippingPlanes=k.numClippingPlanes,re.numIntersection=k.numClipIntersection,re.vertexAlphas=k.vertexAlphas,re.vertexTangents=k.vertexTangents,re.toneMapping=k.toneMapping}function wn(C,k,re,K,se){k.isScene!==!0&&(k=gt),N.resetTextureUnits();let Ne=k.fog,Ye=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Pe=de===null?U.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Jt.workingColorSpace,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,nt=y.get(K.envMap||Ye,Be),ot=K.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Bt=!!re.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),lt=!!re.morphAttributes.position,Xt=!!re.morphAttributes.normal,Tn=!!re.morphAttributes.color,on=Wn;K.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(on=U.toneMapping);let ln=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,An=ln!==void 0?ln.length:0,ct=b.get(K),Cn=L.state.lights;if(Ee===!0&&(Ge===!0||C!==fe)){let nn=C===fe&&K.id===oe;J.setState(K,C,nn)}let Qt=!1,Xi=!1;K.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==Cn.state.version||se.isBatchedMesh&&ct.batching===!1||!se.isBatchedMesh&&ct.batching===!0||se.isBatchedMesh&&ct.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ct.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ct.instancing===!1||!se.isInstancedMesh&&ct.instancing===!0||se.isSkinnedMesh&&ct.skinning===!1||!se.isSkinnedMesh&&ct.skinning===!0||se.isInstancedMesh&&ct.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ct.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ct.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ct.instancingMorph===!1&&se.morphTexture!==null||ct.envMap!==nt||K.fog===!0&&ct.fog!==Ne||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==J.numPlanes||ct.numIntersection!==J.numIntersection)||ct.vertexAlphas!==ot||ct.vertexTangents!==Bt||ct.morphTargets!==lt||ct.morphNormals!==Xt||ct.morphColors!==Tn||ct.morphTargetsCount!==An||ct.numLightProbeGrids!==Ke(L.state.lightProbeGridArray)?Qt=!0:(ct.outputColorSpace!==Pe||ct.toneMapping!==on)&&(Xi=!0):(Qt=!0,ct.__version=K.version);let Ln=ct.currentProgram;(Qt===!0||Xi===!0)&&(Ln=Xi===!0?Ht(K,k,se,Pe,on):ut(K,k,se),O&&K.isNodeMaterial&&O.onUpdateProgram(K,Ln,ct));let Ni=!1,li=!1,ci=!1,Gt=Ln.getUniforms(),Mn=ct.uniforms;if(m.useProgram(Ln.program)&&(Ni=!0,li=!0,ci=!0),K.id!==oe&&(oe=K.id,li=!0),Ni||fe!==C){m.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(V,"projectionMatrix",C.projectionMatrix),Gt.setValue(V,"viewMatrix",C.matrixWorldInverse);let xn=Gt.map.cameraPosition;xn!==void 0&&xn.setValue(V,St.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&Gt.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Gt.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),fe!==C&&(fe=C,li=!0,ci=!0)}if(ct.needsLights&&(Cn.state.sunShadowMap.length>0&&Gt.setValue(V,"sunShadowMap",Cn.state.sunShadowMap,N),Cn.state.directionalShadowMap.length>0&&Gt.setValue(V,"directionalShadowMap",Cn.state.directionalShadowMap,N),Cn.state.spotShadowMap.length>0&&Gt.setValue(V,"spotShadowMap",Cn.state.spotShadowMap,N),Cn.state.pointShadowMap.length>0&&Gt.setValue(V,"pointShadowMap",Cn.state.pointShadowMap,N)),se.isSkinnedMesh){Gt.setOptional(V,se,"bindMatrix"),Gt.setOptional(V,se,"bindMatrixInverse");let nn=se.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Gt.setValue(V,"boneTexture",nn.boneTexture,N))}se.isBatchedMesh&&(Gt.setOptional(V,se,"batchingTexture"),Gt.setValue(V,"batchingTexture",se._matricesTexture,N),Gt.setOptional(V,se,"batchingIdTexture"),Gt.setValue(V,"batchingIdTexture",se._indirectTexture,N),Gt.setOptional(V,se,"batchingColorTexture"),se._colorsTexture!==null&&Gt.setValue(V,"batchingColorTexture",se._colorsTexture,N));let hi=re.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&q.update(se,re,Ln),(li||ct.receiveShadow!==se.receiveShadow)&&(ct.receiveShadow=se.receiveShadow,Gt.setValue(V,"receiveShadow",se.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=rS()),li){if(Gt.setValue(V,"toneMappingExposure",U.toneMappingExposure),ct.needsLights&&Qn(Mn,ci),Ne&&K.fog===!0&&X.refreshFogUniforms(Mn,Ne),X.refreshMaterialUniforms(Mn,K,Te,ze,L.state.transmissionRenderTarget[C.id]),ct.needsLights&&ct.numLightProbeGrids>0){let nn=A,xn=0;for(let Ci of L.state.lightProbeGridArray)Ci.texture!==null&&(nn.textures[xn]=Ci.texture,nn.min[xn]=Ci.boundingBox.min,nn.max[xn]=Ci.boundingBox.max,nn.resolution[xn]=Ci.resolution,xn++);for(let Ci in nn)nn[Ci].length=xn;Mn.probesSH.value=nn.textures,Mn.probesMin.value=nn.min,Mn.probesMax.value=nn.max,Mn.probesResolution.value=nn.resolution}ta.upload(V,Ot(ct),Mn,N)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ta.upload(V,Ot(ct),Mn,N),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Gt.setValue(V,"center",se.center),Gt.setValue(V,"modelViewMatrix",se.modelViewMatrix),Gt.setValue(V,"normalMatrix",se.normalMatrix),Gt.setValue(V,"modelMatrix",se.matrixWorld),K.uniformsGroups!==void 0){let nn=K.uniformsGroups;for(let xn=0,Ci=nn.length;xn<Ci;xn++){let ca=nn[xn];ve.update(ca,Ln),ve.bind(ca,Ln)}}return Ln}function Qn(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function ei(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(C,k,re){let K=b.get(C);K.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),b.get(C.texture).__webglTexture=k,b.get(C.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:re,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let re=b.get(C);re.__webglFramebuffer=k,re.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,re=0){de=C,ee=k,$=re;let K=null,se=!1,Ne=!1;if(C){let Pe=b.get(C);if(Pe.__useDefaultFramebuffer!==void 0){m.bindFramebuffer(V.FRAMEBUFFER,Pe.__webglFramebuffer),_e.copy(C.viewport),Ie.copy(C.scissor),st=C.scissorTest,m.viewport(_e),m.scissor(Ie),m.setScissorTest(st),oe=-1;return}else if(Pe.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Pe.__hasExternalTextures)N.rebindTextures(C,b.get(C.texture).__webglTexture,b.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ot=C.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&b.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}let Be=C.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ne=!0);let nt=b.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[k])?K=nt[k][re]:K=nt[k],se=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?K=b.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[re]:K=nt,_e.copy(C.viewport),Ie.copy(C.scissor),st=C.scissorTest}else _e.copy(Ze).multiplyScalar(Te).floor(),Ie.copy(Mt).multiplyScalar(Te).floor(),st=ft;if(re!==0&&(K=H),m.bindFramebuffer(V.FRAMEBUFFER,K)&&m.drawBuffers(C,K),m.viewport(_e),m.scissor(Ie),m.setScissorTest(st),se){let Pe=b.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,re)}else if(Ne){let Pe=k;for(let Be=0;Be<C.textures.length;Be++){let nt=b.get(C.textures[Be]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Be,nt.__webglTexture,re,Pe)}}else if(C!==null&&re!==0){let Pe=b.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,re)}oe=-1};function Vn(C){let k=b.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=Nt.textureFormatReadable(C.format),k.__typeReadable=Nt.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,re,K,se,Ne,Ye,Pe=0){if(!(C&&C.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=b.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye],Array.isArray(Be)&&(Be=Be[0])),Be){m.bindFramebuffer(V.FRAMEBUFFER,Be);try{let nt=C.textures[Pe],ot=nt.format,Bt=nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);let lt=Vn(nt);if(lt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-K&&re>=0&&re<=C.height-se&&V.readPixels(k,re,K,se,ae.convert(ot),ae.convert(Bt),Ne)}finally{let nt=de!==null?b.get(de).__webglFramebuffer:null;m.bindFramebuffer(V.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,k,re,K,se,Ne,Ye,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=b.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(Be=Be[Ye],Array.isArray(Be)&&(Be=Be[0])),Be)if(k>=0&&k<=C.width-K&&re>=0&&re<=C.height-se){m.bindFramebuffer(V.FRAMEBUFFER,Be);let nt=C.textures[Pe],ot=nt.format,Bt=nt.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);let lt=Vn(nt);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Xt),V.bufferData(V.PIXEL_PACK_BUFFER,Ne.byteLength,V.STREAM_READ),V.readPixels(k,re,K,se,ae.convert(ot),ae.convert(Bt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Tn=de!==null?b.get(de).__webglFramebuffer:null;m.bindFramebuffer(V.FRAMEBUFFER,Tn);let on=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Zf(V,on,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Xt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ne),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Xt),V.deleteSync(on),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,re=0){let K=Math.pow(2,-re),se=Math.floor(C.image.width*K),Ne=Math.floor(C.image.height*K),Ye=k!==null?k.x:0,Pe=k!==null?k.y:0;N.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,Ye,Pe,se,Ne),m.unbindTexture()},this.copyTextureToTexture=function(C,k,re=null,K=null,se=0,Ne=0){let Ye,Pe,Be,nt,ot,Bt,lt,Xt,Tn,on=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(re!==null)Ye=re.max.x-re.min.x,Pe=re.max.y-re.min.y,Be=re.isBox3?re.max.z-re.min.z:1,nt=re.min.x,ot=re.min.y,Bt=re.isBox3?re.min.z:0;else{let Gt=Math.pow(2,-se);Ye=Math.floor(on.width*Gt),Pe=Math.floor(on.height*Gt),C.isDataArrayTexture?Be=on.depth:C.isData3DTexture?Be=Math.floor(on.depth*Gt):Be=1,nt=0,ot=0,Bt=0}K!==null?(lt=K.x,Xt=K.y,Tn=K.z):(lt=0,Xt=0,Tn=0);let ln=ae.convert(k.format),An=ae.convert(k.type),ct;k.isData3DTexture?(N.setTexture3D(k,0),ct=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(N.setTexture2DArray(k,0),ct=V.TEXTURE_2D_ARRAY):(N.setTexture2D(k,0),ct=V.TEXTURE_2D),m.activeTexture(V.TEXTURE0),m.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),m.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),m.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let Cn=m.getParameter(V.UNPACK_ROW_LENGTH),Qt=m.getParameter(V.UNPACK_IMAGE_HEIGHT),Xi=m.getParameter(V.UNPACK_SKIP_PIXELS),Ln=m.getParameter(V.UNPACK_SKIP_ROWS),Ni=m.getParameter(V.UNPACK_SKIP_IMAGES);m.pixelStorei(V.UNPACK_ROW_LENGTH,on.width),m.pixelStorei(V.UNPACK_IMAGE_HEIGHT,on.height),m.pixelStorei(V.UNPACK_SKIP_PIXELS,nt),m.pixelStorei(V.UNPACK_SKIP_ROWS,ot),m.pixelStorei(V.UNPACK_SKIP_IMAGES,Bt);let li=C.isDataArrayTexture||C.isData3DTexture,ci=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let Gt=b.get(C),Mn=b.get(k),hi=b.get(Gt.__renderTarget),nn=b.get(Mn.__renderTarget);m.bindFramebuffer(V.READ_FRAMEBUFFER,hi.__webglFramebuffer),m.bindFramebuffer(V.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let xn=0;xn<Be;xn++)li&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,b.get(C).__webglTexture,se,Bt+xn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,b.get(k).__webglTexture,Ne,Tn+xn)),V.blitFramebuffer(nt,ot,nt+Ye,ot+Pe,lt,Xt,lt+Ye,Xt+Pe,V.DEPTH_BUFFER_BIT,V.NEAREST);m.bindFramebuffer(V.READ_FRAMEBUFFER,null),m.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||b.has(C)){let Gt=b.get(C),Mn=b.get(k);m.bindFramebuffer(V.READ_FRAMEBUFFER,F),m.bindFramebuffer(V.DRAW_FRAMEBUFFER,j);for(let hi=0;hi<Be;hi++)li?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Bt+hi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Gt.__webglTexture,se),ci?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Mn.__webglTexture,Ne,Tn+hi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Mn.__webglTexture,Ne),se!==0?V.blitFramebuffer(nt,ot,nt+Ye,ot+Pe,lt,Xt,lt+Ye,Xt+Pe,V.COLOR_BUFFER_BIT,V.NEAREST):ci?V.copyTexSubImage3D(ct,Ne,lt,Xt,Tn+hi,nt,ot,Ye,Pe):V.copyTexSubImage2D(ct,Ne,lt,Xt,nt,ot,Ye,Pe);m.bindFramebuffer(V.READ_FRAMEBUFFER,null),m.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ci?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(ct,Ne,lt,Xt,Tn,Ye,Pe,Be,ln,An,on.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(ct,Ne,lt,Xt,Tn,Ye,Pe,Be,ln,on.data):V.texSubImage3D(ct,Ne,lt,Xt,Tn,Ye,Pe,Be,ln,An,on):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ne,lt,Xt,Ye,Pe,ln,An,on.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ne,lt,Xt,on.width,on.height,ln,on.data):V.texSubImage2D(V.TEXTURE_2D,Ne,lt,Xt,Ye,Pe,ln,An,on);m.pixelStorei(V.UNPACK_ROW_LENGTH,Cn),m.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Qt),m.pixelStorei(V.UNPACK_SKIP_PIXELS,Xi),m.pixelStorei(V.UNPACK_SKIP_ROWS,Ln),m.pixelStorei(V.UNPACK_SKIP_IMAGES,Ni),Ne===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(ct),m.unbindTexture()},this.initRenderTarget=function(C){b.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),m.unbindTexture()},this.resetState=function(){ee=0,$=0,de=null,m.reset(),ue.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}}});function zp(){return Os||(Os=document.getElementById("game-canvas"),Os||(Os=document.createElement("canvas"),Os.id="game-canvas",document.body.appendChild(Os)),Os)}function an(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Zu(){let n=Math.max(300,window.innerWidth||907),e=Math.max(300,window.innerHeight||510),i=n/e>.72,s=i?Math.max(34,Math.min(50,Math.round(e*.068))):Math.max(44,Math.min(56,Math.round(e*.064))),a=Math.max(4,Math.round(s*.14));return{width:n,height:e,topSafeInset:s,bottomSafeInset:0,notchBottom:0,headerRowTop:a,headerRowBottom:Math.max(a+24,s-a-2),menuButton:null,isDevTools:!1,isDesktopFrame:i,dpr:Math.min(Math.max(window.devicePixelRatio||1.5,1),2)}}function Ku(n,e,t=9/16,i=0,s=0){let a=Math.max(1,n),r=Math.max(0,Math.min(Math.floor(e*.14),Math.floor(i||0))),o=Math.max(0,Math.min(Math.floor(e*.06),Math.floor(s||0))),l=Math.max(1,e-r-o),c=a/l;if(c>=.42&&c<=.72)return{x:0,y:r,width:a,height:l,topSafeInset:r,bottomSafeInset:o,aspect:c,isFullscreenPortrait:!0};let u=a,p=l;if(c>.72){let M=Math.max(t,.5625);p=l,u=Math.round(p*M)}else u=a,p=Math.round(u/.42);let f=Math.floor((a-u)*.5),g=r+Math.floor((l-p)*.5);return{x:f,y:g,width:u,height:p,topSafeInset:r,bottomSafeInset:o,aspect:u/Math.max(1,p),isFullscreenPortrait:!1}}function fo(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=s=>t(s||new Error(`Image load failed: ${n}`)),i.src=n})}function Jn(n,{srgb:e=!0,mipmaps:t=!0,anisotropy:i=16}={}){let s=new Hn;s.colorSpace=e?zt:gi,s.generateMipmaps=t,s.minFilter=t?Ei:Et,s.magFilter=Et,s.anisotropy=i;let a=fo(n).then(r=>(s.image=r,s.needsUpdate=!0,s));return{texture:s,ready:a}}function kp(n,e,t){let i=(s,a)=>{let r=e(),o=(s-r.x)/Math.max(1,r.width),l=(a-r.y)/Math.max(1,r.height);return{clientX:s,clientY:a,u:o,v:l,inBounds:o>=0&&o<=1&&l>=0&&l<=1,ndcX:o*2-1,ndcY:-(l*2-1)}};n.addEventListener("contextmenu",s=>{s.preventDefault()}),n.addEventListener("pointerdown",s=>{var r,o;if(s.button===2){s.preventDefault(),(r=t.onRightClick)==null||r.call(t);return}let a=n.getBoundingClientRect();(o=t.onDown)==null||o.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointermove",s=>{var r;let a=n.getBoundingClientRect();(r=t.onMove)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointerup",s=>{var r;let a=n.getBoundingClientRect();(r=t.onUp)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointercancel",()=>{var s;(s=t.onUp)==null||s.call(t,{u:-1,v:-1,inBounds:!1,ndcX:0,ndcY:0},-1)})}function Hp(n,e=null){try{let t=window.localStorage.getItem(n);return t?JSON.parse(t):e}catch(t){return e}}function Hc(n,e){try{window.localStorage.setItem(n,JSON.stringify(e))}catch(t){}}function Gp(n,e){document.addEventListener("visibilitychange",()=>{document.hidden?n==null||n():e==null||e()}),window.addEventListener("beforeunload",()=>n==null?void 0:n()),window.addEventListener("pagehide",()=>n==null?void 0:n())}function Wp(n=0,e="Apprentice"){let t=Math.max(0,Math.floor(n||0)),i=t>0?`I reached [${e}] with ${t.toLocaleString()} points in Magic Coin Pusher!`:"Playing Magic Coin Pusher \u2014 3D physics arcade pusher!";try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return navigator.clipboard.writeText(i).catch(()=>{}),!0}catch(s){}return!1}var Os,Bs=ni(()=>{Qi();Os=null});function ms(){let n=typeof window!="undefined"&&typeof window.__OVERSEAS_TARGET__=="string"?window.__OVERSEAS_TARGET__.toLowerCase().trim():"";if(Vp.includes(n)&&n!=="web")return n;if(typeof window!="undefined"){if(window.CrazyGames&&window.CrazyGames.SDK)return"crazygames";if(window.bridge&&window.bridge.advertisement)return"playgama";if(window.Telegram&&window.Telegram.WebApp&&window.Adsgram)return"telegram";if(window.GamePix&&typeof window.GamePix.loaded=="function")return"gamepix";if(window.kongregateAPI&&typeof window.kongregateAPI.loadAPI=="function")return"kongregate";if(window.gdsdk&&typeof window.gdsdk.showAd=="function")return"gamedistribution";if(window.sdk&&typeof window.sdk.showBanner=="function")return"gamemonetize"}return Vp.includes(n)?n:"web"}function jp(){var e,t,i,s,a;if(Zp||typeof window=="undefined")return;let n=window.Telegram&&window.Telegram.WebApp;if(n){Zp=!0;try{(e=n.ready)==null||e.call(n)}catch(r){}try{(t=n.expand)==null||t.call(n)}catch(r){}try{(i=n.disableVerticalSwipes)==null||i.call(n)}catch(r){}try{(s=n.setHeaderColor)==null||s.call(n,"#120409"),(a=n.setBackgroundColor)==null||a.call(n,"#0b0306")}catch(r){}}}function ed(){if(po||typeof window=="undefined")return po;let n=typeof window.__ADSGRAM_BLOCK_ID__=="string"?window.__ADSGRAM_BLOCK_ID__.trim():String(window.__ADSGRAM_BLOCK_ID__||"").trim();if(!n)return null;if(window.Adsgram&&typeof window.Adsgram.init=="function")try{po=window.Adsgram.init({blockId:n})}catch(e){po=null}return po}function mo(){if(!($p||typeof window=="undefined")&&window.GamePix&&typeof window.GamePix.loaded=="function"){$p=!0;try{Promise.resolve(window.GamePix.loaded()).catch(()=>{})}catch(n){}}}function es(){var n;if(!ks){ks=!0,xo();try{(n=mr.onAdBegin)==null||n.call(mr)}catch(e){}}}function Sn(){var n;if(ks){ks=!1;try{(n=mr.onAdEnd)==null||n.call(mr)}catch(e){}}}function aS(){typeof window!="undefined"&&(window.__ON_GD_EVENT__=n=>{var t,i,s,a;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")es();else if(e==="SDK_REWARDED_WATCH_COMPLETE")Pn&&Pn.type==="rewarded"&&(Pn.rewardGranted=!0);else if((e==="SDK_GAME_START"||e==="AD_ERROR")&&(Sn(),Pn)){let r=Pn;Pn=null,e==="AD_ERROR"?(t=r.onError)==null||t.call(r,"No ad available right now. Please try again shortly."):r.type==="rewarded"?r.rewardGranted?(i=r.onComplete)==null||i.call(r):(s=r.onCancel)==null||s.call(r,"Watch the full video to claim your bonus coins."):(a=r.onComplete)==null||a.call(r)}},window.__ON_GM_EVENT__=n=>{var t;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")es();else if(e==="SDK_GAME_START"&&(Sn(),Pn)){let i=Pn;Pn=null,(t=i.onComplete)==null||t.call(i)}})}function Qp({onAdBegin:n,onAdEnd:e}={}){mr={onAdBegin:n||null,onAdEnd:e||null}}function gr(){let n=In||ms();return{target:n,label:{crazygames:"CrazyGames",playgama:"Playgama",gamemonetize:"GameMonetize",gamedistribution:"GameDistribution",gamepix:"GamePix",kongregate:"Kongregate",gameflare:"GameFlare",portal:"Web Portal",telegram:"Telegram Mini App",web:"Web Arcade"}[n]||"Web Arcade",ready:zs,hasRealAds:Xp.has(n),hasRewardedAd:Xp.has(n),isInstantBonusTarget:Qu.has(n)}}function e0(){return Gc||(aS(),In=ms(),Gc=(async()=>{var n,e,t,i,s,a,r,o,l;try{if(In==="crazygames"&&((e=(n=window.CrazyGames)==null?void 0:n.SDK)!=null&&e.init)){if(await window.CrazyGames.SDK.init(),zs=!0,!sa&&!ju&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.game)!=null&&s.loadingStart)){sa=!0;try{window.CrazyGames.SDK.game.loadingStart()}catch(c){}}return!0}if(In==="playgama"&&((a=window.bridge)!=null&&a.initialize)){await window.bridge.initialize({configFilePath:"./playgama-bridge-config.json"});try{(o=(r=window.bridge.platform)==null?void 0:r.sendMessage)==null||o.call(r,"game_ready")}catch(c){}return zs=!0,!0}return In==="kongregate"&&((l=window.kongregateAPI)!=null&&l.loadAPI)?(await new Promise(c=>{let u=!1,p=()=>{u||(u=!0,c())},f=setTimeout(p,2500);try{window.kongregateAPI.loadAPI(()=>{clearTimeout(f);try{Ju=window.kongregateAPI.getAPI(),window.kongregate=Ju}catch(g){}p()})}catch(g){clearTimeout(f),p()}}),zs=!0,!0):In==="telegram"?(jp(),ed(),zs=!0,!0):(zs=!0,!0)}catch(c){return zs=!1,!1}})(),Gc)}function t0(){var n,e,t;try{(In||ms())==="crazygames"&&zs&&!sa&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStart)&&(sa=!0,window.CrazyGames.SDK.game.loadingStart())}catch(i){}}function n0(){var n,e,t,i,s,a;try{let r=In||ms();r==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStop)?(!sa&&((a=(s=(i=window.CrazyGames)==null?void 0:i.SDK)==null?void 0:s.game)!=null&&a.loadingStart)&&(sa=!0,window.CrazyGames.SDK.game.loadingStart()),ju||(ju=!0,window.CrazyGames.SDK.game.loadingStop())):r==="gamepix"?mo():r==="telegram"&&(jp(),ed())}catch(r){}}function go(){var n,e,t,i,s;if(!(Wc||ks)){Wc=!0;try{In==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStart)?window.CrazyGames.SDK.game.gameplayStart():In==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_started")}catch(a){}}}function xo(){var n,e,t,i,s;if(Wc){Wc=!1;try{In==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStop)?window.CrazyGames.SDK.game.gameplayStop():In==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_stopped")}catch(a){}}}function Hs(){var e,t,i,s,a,r,o,l;let n=Date.now();if(!(n-qp<8e3)){qp=n;try{In==="crazygames"&&((i=(t=(e=window.CrazyGames)==null?void 0:e.SDK)==null?void 0:t.game)!=null&&i.happytime)?window.CrazyGames.SDK.game.happytime():In==="gamepix"&&((s=window.GamePix)!=null&&s.happyMoment)?(mo(),window.GamePix.happyMoment()):In==="telegram"&&((l=(o=(r=(a=window.Telegram)==null?void 0:a.WebApp)==null?void 0:r.HapticFeedback)==null?void 0:o.notificationOccurred)==null||l.call(o,"success"))}catch(c){}}}function i0(n){var s,a,r;let e=Math.max(0,Math.floor(Number(n)||0)),t=Date.now();if(e<=Kp||t-Jp<8e3)return;Kp=e,Jp=t;let i=In||ms();try{if(i==="gamepix"&&((s=window.GamePix)!=null&&s.updateScore))mo(),window.GamePix.updateScore(e);else if(i==="kongregate"){let o=Ju||window.kongregate;(r=(a=o==null?void 0:o.stats)==null?void 0:a.submit)==null||r.call(a,"Score",e)}}catch(o){}}function s0({onSimProgress:n,onComplete:e,onCancel:t,onError:i}={}){var c,u,p,f,g,M,h,x,S,R;if(ks){i==null||i("An ad is already in progress.");return}let s=In||ms();if(s==="crazygames"&&((p=(u=(c=window.CrazyGames)==null?void 0:c.SDK)==null?void 0:u.ad)!=null&&p.requestAd))try{window.CrazyGames.SDK.ad.requestAd("rewarded",{adStarted:()=>{es()},adFinished:()=>{Sn(),e==null||e()},adError:w=>{Sn();let A=w&&typeof w=="object"?w.code||w.message:String(w||""),D=String(A).toLowerCase().includes("adblock")?"Ad blocker detected. Disable it to earn free coins.":"No rewarded video available right now. Try again shortly.";i==null||i(D)}});return}catch(w){Sn(),i==null||i("Failed to start rewarded video.");return}if(s==="playgama"&&((g=(f=window.bridge)==null?void 0:f.advertisement)!=null&&g.showRewarded))try{let w=!1,A=!1,D=()=>{var v,E;if(!A){A=!0;try{(E=(v=window.bridge.advertisement).off)==null||E.call(v,"rewarded_state_changed",L)}catch(z){}}},L=v=>{let E=String(v||"").toLowerCase();E==="opened"?es():E==="rewarded"?w=!0:E==="closed"?(D(),Sn(),w?e==null||e():t==null||t("Watch the full video to claim your bonus coins.")):E==="failed"&&(D(),Sn(),i==null||i("No rewarded video available right now. Try again shortly."))};(h=(M=window.bridge.advertisement).on)==null||h.call(M,"rewarded_state_changed",L),window.bridge.advertisement.showRewarded();return}catch(w){Sn(),i==null||i("Failed to start rewarded video.");return}if(s==="gamedistribution"&&((x=window.gdsdk)!=null&&x.showAd)){Pn={type:"rewarded",rewardGranted:!1,onComplete:e,onCancel:t,onError:i};try{let w=window.gdsdk.showAd("rewarded");w&&typeof w.catch=="function"&&w.catch(()=>{Pn&&(Pn=null,Sn(),i==null||i("No rewarded video available right now."))});return}catch(w){Pn=null,Sn(),i==null||i("Failed to start rewarded video.");return}}if(s==="gamemonetize"&&((S=window.sdk)!=null&&S.showBanner)){Pn={type:"rewarded",rewardGranted:!0,onComplete:e,onCancel:t,onError:i};try{window.sdk.showBanner(),setTimeout(()=>{var w;if(Pn&&!ks){let A=Pn;Pn=null,(w=A.onComplete)==null||w.call(A)}},2200);return}catch(w){Pn=null,Sn(),i==null||i("Failed to start video ad.");return}}if(s==="gamepix"&&((R=window.GamePix)!=null&&R.rewardAd)){mo(),es();try{Promise.resolve(window.GamePix.rewardAd()).then(w=>{Sn(),w&&w.success?e==null||e():t==null||t("Watch the full video to claim your bonus coins.")}).catch(()=>{Sn(),i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(w){Sn(),i==null||i("Failed to start rewarded video.");return}}if(s==="telegram"){let w=ed();if(!w||typeof w.show!="function"){i==null||i("Rewarded video is unavailable right now. Open inside Telegram and try again.");return}es();try{Promise.resolve(w.show()).then(()=>{Sn(),e==null||e()}).catch(A=>{Sn(),A&&A.done===!1&&A.error===!1?t==null||t("Watch the full video to claim your bonus coins."):i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(A){Sn(),i==null||i("Failed to start rewarded video.");return}}let a=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("sim_ad")==="1";if(Qu.has(s)&&!a){setTimeout(()=>{e==null||e()},180);return}if(!(s==="web"||a)){i==null||i("Rewarded video is unavailable right now. Please try again shortly.");return}es();let o=3;n==null||n(o);let l=setInterval(()=>{o-=1,o>0?n==null||n(o):(clearInterval(l),n==null||n(0),Sn(),e==null||e())},1e3)}function yo({minCooldownMs:n=18e4}={}){var i,s,a,r,o,l,c,u,p,f;if(ks)return!1;let e=Date.now();if(e-Yp<n)return!1;let t=In||ms();if(t==="web"||Qu.has(t))return!1;Yp=e;try{if(t==="crazygames"&&((a=(s=(i=window.CrazyGames)==null?void 0:i.SDK)==null?void 0:s.ad)!=null&&a.requestAd))return window.CrazyGames.SDK.ad.requestAd("midgame",{adStarted:()=>es(),adFinished:()=>Sn(),adError:()=>Sn()}),!0;if(t==="playgama"&&((o=(r=window.bridge)==null?void 0:r.advertisement)!=null&&o.showInterstitial)){let g=M=>{var x,S;let h=String(M||"").toLowerCase();if(h==="opened")es();else if(h==="closed"||h==="failed"){try{(S=(x=window.bridge.advertisement).off)==null||S.call(x,"interstitial_state_changed",g)}catch(R){}Sn()}};return(c=(l=window.bridge.advertisement).on)==null||c.call(l,"interstitial_state_changed",g),window.bridge.advertisement.showInterstitial(),!0}if(t==="gamedistribution"&&((u=window.gdsdk)!=null&&u.showAd))return Pn={type:"midgame",rewardGranted:!1},window.gdsdk.showAd("interstitial"),!0;if(t==="gamemonetize"&&((p=window.sdk)!=null&&p.showBanner))return Pn={type:"midgame",rewardGranted:!1},window.sdk.showBanner(),!0;if(t==="gamepix"&&((f=window.GamePix)!=null&&f.interstitialAd))return mo(),es(),Promise.resolve(window.GamePix.interstitialAd()).then(()=>Sn()).catch(()=>Sn()),!0}catch(g){Sn()}return!1}async function r0(n){var t,i,s,a,r,o,l,c,u,p;let e=In||ms();try{if(e==="crazygames"&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.data)!=null&&s.getItem)){let f=window.CrazyGames.SDK.data.getItem(n);if(f&&typeof f=="string")return JSON.parse(f)}if(e==="playgama"&&((r=(a=window.bridge)==null?void 0:a.storage)!=null&&r.get)){let f=await window.bridge.storage.get(n);if(typeof f=="string"&&f)return JSON.parse(f);if(f&&typeof f=="object")return f}if(e==="telegram"&&((l=(o=window.Telegram)==null?void 0:o.WebApp)!=null&&l.initData)&&((p=(u=(c=window.Telegram)==null?void 0:c.WebApp)==null?void 0:u.CloudStorage)!=null&&p.getItem)){let f=await new Promise(g=>{try{window.Telegram.WebApp.CloudStorage.getItem(n,(M,h)=>g(M?null:h))}catch(M){g(null)}});if(typeof f=="string"&&f)return JSON.parse(f)}}catch(f){}return null}async function a0(n,e){var s,a,r,o,l,c,u,p,f,g;let t=In||ms(),i=JSON.stringify(e);try{if(t==="crazygames"&&((r=(a=(s=window.CrazyGames)==null?void 0:s.SDK)==null?void 0:a.data)!=null&&r.setItem))return window.CrazyGames.SDK.data.setItem(n,i),!0;if(t==="playgama"&&((l=(o=window.bridge)==null?void 0:o.storage)!=null&&l.set))return await window.bridge.storage.set(n,i),!0;if(t==="telegram"&&((u=(c=window.Telegram)==null?void 0:c.WebApp)!=null&&u.initData)&&((g=(f=(p=window.Telegram)==null?void 0:p.WebApp)==null?void 0:f.CloudStorage)!=null&&g.setItem))return await new Promise(M=>{try{window.Telegram.WebApp.CloudStorage.setItem(n,i,(h,x)=>M(!h&&x!==!1))}catch(h){M(!1)}})}catch(M){}return!1}var Vp,Xp,Qu,In,zs,Gc,Wc,ks,Yp,qp,$p,Ju,po,Zp,Kp,Jp,sa,ju,mr,Pn,_o=ni(()=>{Vp=["crazygames","playgama","gamemonetize","gamedistribution","gamepix","kongregate","gameflare","portal","telegram","web"],Xp=new Set(["crazygames","playgama","gamemonetize","gamedistribution","gamepix","telegram"]),Qu=new Set(["kongregate","gameflare","portal"]),In="web",zs=!1,Gc=null,Wc=!1,ks=!1,Yp=0,qp=0,$p=!1,Ju=null,po=null,Zp=!1,Kp=-1,Jp=0,sa=!1,ju=!1,mr={onAdBegin:null,onAdEnd:null},Pn=null});var fn,Mo,oS,td,it,nd=ni(()=>{fn="assets/audio/",Mo={normal:`${fn}bgm_normal.mp3`,minigame:`${fn}bgm_minigame.mp3`,jackpot:`${fn}bgm_jackpot.mp3`},oS={button:`${fn}button.mp3`,insert_0:`${fn}insert_0.mp3`,insert_1:`${fn}insert_1.mp3`,pin_0:`${fn}pin_0.mp3`,pin_1:`${fn}pin_1.mp3`,pin_2:`${fn}pin_2.mp3`,landSteel_0:`${fn}land_steel_0.mp3`,landSteel_1:`${fn}land_steel_1.mp3`,landPile_0:`${fn}land_pile_0.mp3`,landPile_1:`${fn}land_pile_1.mp3`,bounce:`${fn}bounce.mp3`,rustle:`${fn}rustle.mp3`,pitEmpty:`${fn}pit_empty.mp3`,pitPile:`${fn}pit_pile.mp3`,sweep:`${fn}sweep.mp3`,cursorHit:`${fn}cursor_hit.mp3`,bonusTrigger:`${fn}bonus_trigger.mp3`,reelStop:`${fn}reel_stop.mp3`,winSmall:`${fn}win_small.mp3`,winJackpot:`${fn}win_jackpot.mp3`,maryTick:`${fn}mary_tick.mp3`,maryOut:`${fn}mary_out.mp3`,stackStep:`${fn}stack_step.mp3`,hatBig:`${fn}hat_big.mp3`,rankUp:`${fn}rank_up.mp3`},td=class{constructor(){this.muted=!1,this.adMuted=!1,this.bgmEnabled=!0,this.sfxEnabled=!0,this.paused=!1,this.initialized=!1,this.unlocked=!1,this.bgmMood="normal",this.bgmDucked=!1,this.bgmWanted=!1,this.activeBgmSrc="",this.bgmPlaying=!1,this.bgmPlayer=null,this.sfxPool=[],this.sfxCursor=0,this.lastVariant=new Map,this.lastError="",this.lastPinTs=0,this.lastLandTs=0,this.lastBounceTs=0,this.lastPitTs=0,this.lastRustleTs=0,this.lastTickTs=0}createAudioEl(e=!1){if(typeof Audio!="function")return null;let t=new Audio;return t.loop=e,t.preload="auto",t}preload(){if(!this.initialized){this.initialized=!0;try{this.bgmPlayer=this.createAudioEl(!0),this.bgmPlayer&&(this.bgmPlayer.src=Mo.normal,this.activeBgmSrc=Mo.normal,this.bgmPlayer.volume=this.getTargetBgmVolume());for(let e=0;e<12;e++){let t=this.createAudioEl(!1);t&&this.sfxPool.push(t)}}catch(e){this.lastError=String(e||"init_err")}}}ensureContext(){return this.initialized||this.preload(),this.unlocked=!0,this.bgmPlayer}isSilenced(){return this.muted||this.adMuted||this.paused}getTargetBgmVolume(){return this.isSilenced()||!this.bgmEnabled?0:this.bgmDucked?.14:this.bgmMood==="jackpot"?.38:this.bgmMood==="minigame"?.32:.26}syncBgmVolume(){if(this.bgmPlayer)try{this.bgmPlayer.volume=this.getTargetBgmVolume()}catch(e){}}stopAllSfx(){for(let e of this.sfxPool)try{e.pause(),e.currentTime=0}catch(t){}}startBgm(){if(this.bgmWanted=!0,this.initialized||this.preload(),this.isSilenced()||!this.bgmEnabled||!this.bgmPlayer)return;let e=Mo[this.bgmMood]||Mo.normal;try{this.activeBgmSrc!==e&&(this.bgmPlayer.pause(),this.bgmPlayer.src=e,this.activeBgmSrc=e,this.bgmPlaying=!1),this.bgmPlayer.volume=this.getTargetBgmVolume();let t=this.bgmPlayer.play();t&&typeof t.then=="function"?t.then(()=>{this.bgmPlaying=!0}).catch(()=>{}):this.bgmPlaying=!0}catch(t){}}stopBgm(){this.bgmWanted=!1,this.pauseBgmOnly()}pauseBgmOnly(){if(this.bgmPlaying=!1,!!this.bgmPlayer)try{this.bgmPlayer.pause()}catch(e){}}setBgmMood(e="normal"){let t=Mo[e]?e:"normal";this.bgmMood!==t&&(this.bgmMood=t,this.bgmWanted&&!this.isSilenced()&&this.bgmEnabled&&this.startBgm())}setBgmDucking(e){let t=!!e;this.bgmDucked!==t&&(this.bgmDucked=t,this.syncBgmVolume())}setBgmEnabled(e){this.bgmEnabled=!!e,this.bgmEnabled&&!this.isSilenced()?this.startBgm():this.pauseBgmOnly(),this.syncBgmVolume()}setSfxEnabled(e){this.sfxEnabled=!!e,this.sfxEnabled||this.stopAllSfx()}setAdMuted(e){this.adMuted=!!e,this.adMuted?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm(),this.syncBgmVolume()}setPaused(e){this.paused=!!e,this.paused?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm()}setMuted(e){this.muted=!!e,this.bgmEnabled=!this.muted,this.sfxEnabled=!this.muted,this.muted?(this.pauseBgmOnly(),this.stopAllSfx()):this.isSilenced()||this.startBgm(),this.syncBgmVolume()}isMuted(){return this.muted||!this.bgmEnabled&&!this.sfxEnabled}getStatus(){return{mode:"web_audio_mp3",muted:this.muted,adMuted:this.adMuted,bgmEnabled:this.bgmEnabled,sfxEnabled:this.sfxEnabled,poolSize:this.sfxPool.length,bgmPlaying:this.bgmPlaying,lastError:this.lastError}}pickVariant(e){var a;if(!Array.isArray(e)||e.length===0)return null;if(e.length===1)return e[0];let t=e[0],i=(a=this.lastVariant.get(t))!=null?a:-1,s=Math.floor(Math.random()*e.length);return s===i&&(s=(s+1)%e.length),this.lastVariant.set(t,s),e[s]}playSfx(e,t=.78){if(this.isSilenced()||!this.sfxEnabled)return!1;this.initialized||this.preload();let i=oS[e];if(!i||!this.sfxPool.length)return!1;let s=this.sfxPool[this.sfxCursor%this.sfxPool.length];this.sfxCursor=(this.sfxCursor+1)%this.sfxPool.length;let a=Math.max(.08,Math.min(1,t));try{s.pause(),s.src=i,s.currentTime=0,s.volume=a;let r=s.play();return r&&typeof r.catch=="function"&&r.catch(()=>{}),!0}catch(r){return this.lastError=String(r||"play_err"),!1}}testAudioNow(){return this.ensureContext(),this.sfxEnabled||(this.sfxEnabled=!0),this.muted&&(this.muted=!1),this.playSfx("winSmall",.92),this.bgmEnabled&&this.startBgm(),this.getStatus()}playButtonClick(){this.playSfx("button",.65)}playCoinInsert(){this.playSfx(this.pickVariant(["insert_0","insert_1"]),.88)}playPinBounce(e=0,t=2.4){let i=performance.now();if(i-this.lastPinTs<42)return;this.lastPinTs=i;let s=Math.min(.88,.42+t*.12);this.playSfx(this.pickVariant(["pin_0","pin_1","pin_2"]),s)}playCoinLand(e=0,t=3,i="upper",s=1){let a=performance.now();if(a-this.lastLandTs<45)return;this.lastLandTs=a;let r=s>=2?this.pickVariant(["landPile_0","landPile_1"]):this.pickVariant(["landSteel_0","landSteel_1"]);this.playSfx(r,Math.min(.96,.52+t*.11))}playCoinBounce(e=0,t=1){let i=performance.now();i-this.lastBounceTs<62||(this.lastBounceTs=i,this.playSfx(t>=3?"landPile_0":"bounce",.56))}playCoinPileRustle(e=0,t=.6){let i=performance.now();i-this.lastRustleTs<120||(this.lastRustleTs=i,this.playSfx("rustle",Math.min(.72,.34+t*.34)))}playPitImpact(e=-.45,t=0,i=2.4){let s=performance.now();s-this.lastPitTs<48||(this.lastPitTs=s,this.playSfx(t>=3?"pitPile":"pitEmpty",Math.min(.98,.62+i*.12)))}playCoinCollect(){this.playSfx("pitPile",.72)}playPitSweep(){this.playSfx("sweep",.9)}playCursorHit(){this.playSfx("cursorHit",.88)}playBonusTrigger(){this.playSfx("bonusTrigger",.86)}playReelStop(){this.playSfx("reelStop",.78)}playWinFanfare(e=!1){this.playSfx(e?"winJackpot":"winSmall",e?.96:.86)}playMaryTick(e=0,t=!1){let i=performance.now();!t&&i-this.lastTickTs<52||(this.lastTickTs=i,this.playSfx(t?"maryOut":"maryTick",t?.8:.6))}playStackStep(){this.playSfx("stackStep",.82)}playHatReveal(e=!1){this.playSfx(e?"hatBig":"bonusTrigger",e?.9:.76)}playRankUp(){this.playSfx("rankUp",.96)}},it=new td});function lS(n=64){let i=an(512,64),s=i.getContext("2d"),a=an(512,64),r=a.getContext("2d"),o=an(512,64),l=o.getContext("2d"),c=s.createImageData(512,64),u=r.createImageData(512,64),p=l.createImageData(512,64);for(let h=0;h<512;h++){let x=h/512*n*Math.PI*2,S=Math.sin(x),R=Math.cos(x),w=.5+.5*S,A=202+w*48,D=200+w*48,L=196+w*46,v=-R*.42,E=Math.sqrt(Math.max(.15,1-v*v)),z=Math.round((v*.5+.5)*255),U=Math.round((E*.5+.5)*255);for(let B=0;B<64;B++){let O=(B*512+h)*4,H=B/63,F=Math.min(H,1-H),j=F<.14?.46+.54*(F/.14):1,ee=.92+.1*Math.sin(H*Math.PI);c.data[O]=Math.min(255,Math.round(A*j*ee)),c.data[O+1]=Math.min(255,Math.round(D*j*ee)),c.data[O+2]=Math.min(255,Math.round(L*j*ee)),c.data[O+3]=255;let $=(H-.5)*.52;u.data[O]=z,u.data[O+1]=Math.round(($*.5+.5)*255),u.data[O+2]=U,u.data[O+3]=255;let de=Math.round((.22-w*.08+(1-j)*.18)*255);p.data[O]=de,p.data[O+1]=de,p.data[O+2]=de,p.data[O+3]=255}}s.putImageData(c,0,0),r.putImageData(u,0,0),l.putImageData(p,0,0);let f=new rn(i);f.colorSpace=zt,f.wrapS=Si,f.wrapT=Nn,f.anisotropy=16;let g=new rn(a);g.wrapS=Si,g.wrapT=Nn,g.anisotropy=16;let M=new rn(o);return M.wrapS=Si,M.wrapT=Nn,M.anisotropy=16,{map:f,normalMap:g,roughnessMap:M}}function Xc(){if(Vc)return Vc;let n=Jn("assets/coin-steel-albedo.jpg",{srgb:!0,anisotropy:16}),e=Jn("assets/coin-normal.png",{srgb:!1,anisotropy:16}),t=Jn("assets/coin-rough.jpg",{srgb:!1,anisotropy:16}),i=Jn("assets/coin-matcap.jpg",{srgb:!0,mipmaps:!1,anisotropy:8});return Vc={face:{map:n.texture,normalMap:e.texture,roughnessMap:t.texture},edge:lS(128),matcap:i.texture,ready:Promise.all([n.ready,e.ready,t.ready,i.ready])},Vc}var Vc,id=ni(()=>{Qi();Bs();Vc=null});function o0(n=Math.random){let e=n(),t=0;for(let i=0;i<sd.length;i++)if(t+=sd[i].prob,e<t)return sd[i].id;return"miss"}function l0(){return["LV 1","LV 2","LV 3","MEGA POOL","SPINS"]}function Gs(n){return{jp1:"LV 1",jp2:"LV 2",jp3:"LV 3",all_bonus:"MEGA POOL"}[n]||"MAGIC LINE"}function xr(n=Date.now()){let e=new Date(n),t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${s}`}var ts,ht,sd,So=ni(()=>{ts={GAME_TITLE:"MAGIC COIN PUSHER",SHORT_TITLE:"MAGIC PUSHER",CLOUD_SYNC_INTERVAL_SEC:20,MIDGAME_AD_COOLDOWN_MS:18e4},ht={WELCOME_COINS:99,ENERGY_CAP:20,ENERGY_INTERVAL_SEC:600,AD_REWARD_COINS:40,AD_DAILY_LIMIT:12,AD_COOLDOWN_SEC:25,RELIEF_COINS:20,RELIEF_DAILY_LIMIT:1,SIGN_IN_REWARDS:[25,30,40,50,60,80,100],INSERT_MANUAL_COOLDOWN:.16,INSERT_HOLD_COOLDOWN:.22,FRUIT_INIT_SCORES:[12,14,16,18,14,16,12,15],FRUIT_MAX_SCORE:32,FRUIT_RESET_MIN:10,FRUIT_RESET_MAX:13,FRUIT_PASS_GAIN:1,FRUIT_OUT_PENALTY:2,FRUIT_LINE_RAIN_RATIO:.3,FRUIT_ALL_RAIN_COINS:30,COMBO_MULTIPLIERS:[1,1,1.18,1.35],JACKPOTS:{jp1:{init:80,min:80,max:160,step:.04,rainCoins:30},jp2:{init:180,min:180,max:360,step:.05,rainCoins:40},jp3:{init:380,min:380,max:700,step:.06,rainCoins:45},allPool:{init:800,min:800,max:2e3,step:.1,rainCoins:50}},HAT_PRIZES:[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],MARY_MAX_ROUNDS:5,MARY_FIXED_DECEL_STEPS:4,MARY_ITEM_RAIN_RATIO:.44,MARY_JACKPOT_BASE:14,STACK_DURATION_SEC:15,STACK_FREE_COINS:5,STACK_MULTIPLIERS:[1,2,4,8,15,30],STACK_BASE_PER_MULT:1.5,STACK_MAX_RAIN:45},sd=[{id:"all_bonus",tier:"Grand",label:"Mega Full Board",prob:4e-4},{id:"jp3",tier:"Grand",label:"LV 3 Bottom Row",prob:35e-5},{id:"jp2",tier:"Grand",label:"LV 2 Top Row",prob:7e-4},{id:"jp1",tier:"Grand",label:"LV 1 Mid Row",prob:.0016},{id:"fruit_all",tier:"Bonus",label:"Full Fruit Sweep",prob:.0042},{id:"mini_stack",tier:"Bonus",label:"Coin Stack (Diag x2)",prob:.013},{id:"mini_mary",tier:"Bonus",label:"Magic Wheel (Diag x2)",prob:.019},{id:"mini_hats",tier:"Bonus",label:"Magic Hats (2 Magicians)",prob:.026},{id:"double_line",tier:"Base",label:"Double Fruit Line",prob:.03},{id:"single_line",tier:"Base",label:"Single Fruit Line",prob:.195},{id:"miss",tier:"Normal",label:"Standard Push (Tease)",prob:.70975}]});function ld(){let s={cx:682,cy:252,r:34},a=100,r=568,o=90,l=15,c=356,u=[{key:"bgm",title:"Music",sub:"Original upbeat arcade soundtrack",x:a,y:c,w:r,h:o},{key:"sfx",title:"Sound FX",sub:"Metallic 3D coin drops & chime effects",x:a,y:c+(o+l),w:r,h:o},{key:"lock",title:"Lock Aim",sub:"Hold aim angle / Auto-swing chute",x:a,y:c+2*(o+l),w:r,h:o}],p=c+3*(o+l)+18,f=72,g=14,M=[{key:"testAudio",label:"Test Arcade Audio",x:a,y:p,w:r,h:f},{key:"rules",label:"How to Play & Odds",x:a,y:p+(f+g),w:r,h:f},{key:"supply",label:"Free Coins / Daily Bonus",x:a,y:p+2*(f+g),w:r,h:f}];return{px:64,py:230,pw:640,ph:868,closeCircle:s,toggles:u,actions:M,closeBtn:{x:244,y:1004,w:280,h:66}}}function cd(){return{px:42,py:136,pw:684,ph:1078,closeCircle:{cx:704,cy:158,r:34},listRect:{x:64,y:260,w:640,h:728},footerRect:{x:70,y:1038,w:628,h:64},shareBtn:{x:166,y:1118,w:436,h:70}}}function hd(n){let e=Math.max(0,Math.floor(n||0)),t=0,i=null,s=null;for(let a=aa.length-1;a>=0;a--){let r=aa[a];e>=r.score?(t++,i=r):s||(s=r)}return{title:i?i.unlockTitle:"Apprentice",color:i?i.titleColor:"#ffe29c",nextTarget:s?s.score:0,nextMaster:s,defeatedCount:t}}function ud(){let o=["ad","signin","relief"].map((f,g)=>({action:f,x:118,y:514+g*106,w:532,h:88})),l=o[o.length-1].y+88,c={x:254,y:l+56,w:260,h:72},u=326,p=c.y+c.h+34-u;return{showAdBtn:!0,px:74,py:u,pw:620,ph:p,btnRects:o,closeBtn:c,statusY:l+28}}function u0(n,e){if(e.length){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath()}}function It(n,e,t,i,s,a){n.beginPath(),n.roundRect?n.roundRect(e,t,i,s,a):n.rect(e,t,i,s)}function ra(n,e,t,i,s,a){n.save(),n.beginPath();for(let r=0;r<10;r++){let o=-Math.PI*.5+r*Math.PI/5,l=r%2===0?i:s,c=e+Math.cos(o)*l,u=t+Math.sin(o)*l;r===0?n.moveTo(c,u):n.lineTo(c,u)}n.closePath(),n.fillStyle=a,n.fill(),n.restore()}function mS(n,e,t,i,s=1){let a=i*2.55,r=n.createRadialGradient(e,t,i*.25,e,t,a);r.addColorStop(0,`rgba(255, 246, 200, ${(.88*s).toFixed(3)})`),r.addColorStop(.38,`rgba(255, 198, 72, ${(.56*s).toFixed(3)})`),r.addColorStop(.72,`rgba(255, 148, 36, ${(.18*s).toFixed(3)})`),r.addColorStop(1,"rgba(255, 140, 20, 0)"),n.fillStyle=r,n.beginPath(),n.arc(e,t,a,0,Math.PI*2),n.fill(),n.fillStyle="#4c2c0e",n.beginPath(),n.arc(e,t,i*1.12,0,Math.PI*2),n.fill();let o=n.createRadialGradient(e-i*.22,t-i*.22,i*.1,e,t,i);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,s>.8?"#fff2b0":"#ffdc80"),o.addColorStop(.85,"#e89624"),o.addColorStop(1,"#9c520c"),n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.85)",n.beginPath(),n.ellipse(e-i*.32,t-i*.34,i*.3,i*.18,-.5,0,Math.PI*2),n.fill()}function rd(n,e,t,i,s=1){if(n.save(),n.translate(t,i),n.scale(s,s),e==="FAN"){let l=-Math.PI*.97,c=-Math.PI*.36,u=["#f22626","#ff8c18","#ffe42c","#28d840","#20c4f6","#ffffff"],p=(c-l)/u.length;n.fillStyle="rgba(20, 26, 40, 0.25)",n.beginPath(),n.moveTo(10,24),n.arc(10,24,40,l,c),n.closePath(),n.fill(),u.forEach((f,g)=>{let M=l+g*p,h=M+p+.015;n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,M,h),n.closePath(),n.fillStyle=f,n.fill()}),n.beginPath(),n.moveTo(8,21),n.arc(8,21,39*.56,l,c),n.closePath(),n.fillStyle="#f8fbff",n.fill(),n.strokeStyle="#30445e",n.lineWidth=1.6;for(let f=0;f<=7;f++){let g=l+f*(c-l)/7;n.beginPath(),n.moveTo(8,21),n.lineTo(8+Math.cos(g)*39,21+Math.sin(g)*39),n.stroke()}n.strokeStyle="#20324a",n.lineWidth=2.6,n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,l,c),n.closePath(),n.stroke(),n.fillStyle="#e0e8f4",n.beginPath(),n.arc(8,21,3.6,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="HAT"){for(let[o,l]of[[-7,-.22],[8,.24]])n.save(),n.translate(o,-10),n.rotate(l),n.fillStyle="#ffffff",n.strokeStyle="#261c42",n.lineWidth=2.2,n.beginPath(),n.ellipse(0,-6,6.2,13.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#ff88b2",n.beginPath(),n.ellipse(0,-5,3.1,8.5,0,0,Math.PI*2),n.fill(),n.restore();n.save(),n.translate(-14,-10),n.rotate(-.65),n.fillStyle="#202636",n.fillRect(-2.4,-14,4.8,22),n.fillStyle="#ffffff",n.fillRect(-2.4,-14,4.8,6),n.restore();let a=n.createLinearGradient(-18,-4,18,22);a.addColorStop(0,"#6a7cff"),a.addColorStop(.45,"#3b3ea8"),a.addColorStop(1,"#1e1c5c"),n.fillStyle=a,n.strokeStyle="#18143c",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-2),n.lineTo(18,-2),n.lineTo(14,21),n.quadraticCurveTo(0,26,-14,21),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#ff4468",n.fillRect(-16,4,32,6.5);let r=n.createLinearGradient(-25,-4,25,2);r.addColorStop(0,"#7898ff"),r.addColorStop(.5,"#3c4ec8"),r.addColorStop(1,"#202870"),n.fillStyle=r,n.beginPath(),n.ellipse(0,-2,24.5,7.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#12102a",n.beginPath(),n.ellipse(0,-2.5,16,4.2,0,0,Math.PI*2),n.fill(),ra(n,19,-17,6.2,2.8,"#ffe868")}else if(e==="BOX")n.fillStyle="#22b2f2",n.strokeStyle="#18507c",n.lineWidth=2.2,n.beginPath(),n.moveTo(-21,-7),n.lineTo(2,2),n.lineTo(2,24),n.lineTo(-21,13),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#1484c8",n.beginPath(),n.moveTo(2,2),n.lineTo(22,-8),n.lineTo(22,13),n.lineTo(2,24),n.closePath(),n.fill(),n.stroke(),ra(n,-10,9,6.4,2.8,"#ffe458"),ra(n,12,8,6.2,2.6,"#ffcf38"),n.fillStyle="#ffdf38",n.strokeStyle="#9c6404",n.lineWidth=2.2,n.beginPath(),n.moveTo(-23,-13),n.lineTo(0,-22),n.lineTo(24,-14),n.lineTo(2,-4),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#f2b814",n.beginPath(),n.moveTo(-23,-13),n.lineTo(2,-4),n.lineTo(2,3),n.lineTo(-23,-6),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#d69408",n.beginPath(),n.moveTo(2,-4),n.lineTo(24,-14),n.lineTo(24,-7),n.lineTo(2,3),n.closePath(),n.fill(),n.stroke();else if(e==="ORB"){n.fillStyle="rgba(20, 20, 28, 0.25)",n.beginPath(),n.ellipse(0,23,17,5,0,0,Math.PI*2),n.fill();let a=n.createLinearGradient(-16,10,16,22);a.addColorStop(0,"#ffae42"),a.addColorStop(.5,"#f05a1c"),a.addColorStop(1,"#9c2208"),n.fillStyle=a,n.strokeStyle="#5c1808",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,11),n.lineTo(14,11),n.lineTo(18,21),n.quadraticCurveTo(0,27,-18,21),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#ffe878",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,16),n.quadraticCurveTo(0,20,14,16),n.stroke();let r=n.createRadialGradient(-7,-10,3,0,-2,22);r.addColorStop(0,"#eaff88"),r.addColorStop(.32,"#86f628"),r.addColorStop(.76,"#1eb824"),r.addColorStop(1,"#0a6416"),n.fillStyle=r,n.strokeStyle="#12541a",n.lineWidth=2.4,n.beginPath(),n.arc(0,-3,20,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 255, 240, 0.72)",n.beginPath(),n.ellipse(-7,-11,6.2,4,-.5,0,Math.PI*2),n.fill()}else if(e==="GEM"){n.save(),n.rotate(.11);let a=n.createLinearGradient(-20,-20,20,20);a.addColorStop(0,"#5eff78"),a.addColorStop(.5,"#26d658"),a.addColorStop(1,"#129c3a"),n.fillStyle=a,n.strokeStyle="#0c5c24",n.lineWidth=2.4,It(n,-21,-21,42,42,5),n.fill(),n.stroke(),n.strokeStyle="rgba(220, 255, 228, 0.6)",n.lineWidth=1.5,It(n,-17,-17,34,34,3),n.stroke();let r=[],o=[];for(let c=0;c<5;c++){let u=-Math.PI*.5+c*Math.PI*2/5;r.push([Math.cos(u)*16.5,Math.sin(u)*16.5]),o.push([Math.cos(u)*9.2,Math.sin(u)*9.2])}let l=n.createRadialGradient(-4,-5,2,0,0,17);l.addColorStop(0,"#ffc4ff"),l.addColorStop(.42,"#f24cf2"),l.addColorStop(1,"#9c10b8"),u0(n,r),n.fillStyle=l,n.fill(),n.strokeStyle="#620878",n.lineWidth=2,n.stroke(),n.strokeStyle="rgba(255, 224, 255, 0.72)",n.lineWidth=1.4,u0(n,o),n.stroke();for(let c=0;c<5;c++)n.beginPath(),n.moveTo(r[c][0],r[c][1]),n.lineTo(o[c][0],o[c][1]),n.stroke();n.restore()}else if(e==="UMBRELLA")n.save(),n.rotate(.48),n.strokeStyle="#d82058",n.lineWidth=4.2,n.lineCap="round",n.beginPath(),n.moveTo(0,-24),n.lineTo(0,18),n.arc(-5,18,5,0,Math.PI),n.stroke(),n.beginPath(),n.arc(0,4,23,Math.PI,0),n.quadraticCurveTo(15,0,8,4),n.quadraticCurveTo(0,0,-8,4),n.quadraticCurveTo(-15,0,-23,4),n.closePath(),n.fillStyle="#5eb6ff",n.fill(),n.save(),n.clip(),n.fillStyle="#f262a8",n.fillRect(-25,-22,12,30),n.fillRect(-5,-22,10,30),n.fillRect(13,-22,12,30),n.restore(),n.strokeStyle="#36245e",n.lineWidth=2.3,n.stroke(),n.strokeStyle="rgba(54, 36, 94, 0.65)",n.lineWidth=1.6,n.beginPath(),n.moveTo(0,-19),n.quadraticCurveTo(-10,-8,-8,4),n.moveTo(0,-19),n.quadraticCurveTo(10,-8,8,4),n.stroke(),n.fillStyle="#fff4c4",n.beginPath(),n.arc(0,-23,3.2,0,Math.PI*2),n.fill(),n.stroke(),n.restore();else if(e==="POT"){n.strokeStyle="#20748e",n.lineWidth=4.6,n.beginPath(),n.arc(14,3,9.5,-Math.PI*.45,Math.PI*.55),n.stroke(),n.fillStyle="#68d4e6",n.strokeStyle="#185468",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,2),n.quadraticCurveTo(-24,-4,-22,-14),n.lineTo(-16,-11),n.quadraticCurveTo(-16,-4,-10,-4),n.closePath(),n.fill(),n.stroke();let a=n.createRadialGradient(-5,-2,3,0,5,20);a.addColorStop(0,"#d6fbff"),a.addColorStop(.45,"#5ad0e6"),a.addColorStop(1,"#1e7894"),n.fillStyle=a,n.beginPath(),n.ellipse(0,6,17,15.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle="#ffe474",n.lineWidth=2.6,n.beginPath(),n.moveTo(-15,7),n.quadraticCurveTo(0,13,15,7),n.stroke(),n.fillStyle="#ffd848",n.strokeStyle="#6e4604",n.lineWidth=2,n.beginPath(),n.ellipse(0,-10,12,4.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.arc(0,-15,4.2,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="CUPS"){let a=(r,o,l,c,u,p=1)=>{n.save(),n.translate(r,o),n.scale(p,p);let f=n.createLinearGradient(-10,-12,10,12);f.addColorStop(0,l),f.addColorStop(.55,c),f.addColorStop(1,u),n.fillStyle=f,n.strokeStyle="#182430",n.lineWidth=2,n.beginPath(),n.moveTo(-8,-12),n.lineTo(8,-12),n.lineTo(12,12),n.quadraticCurveTo(0,16,-12,12),n.closePath(),n.fill(),n.stroke(),n.fillStyle=l,n.beginPath(),n.ellipse(0,-12,8,3.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.restore()};a(0,-5,"#ffe878","#f6a824","#b45c04",.96),a(-12,7,"#78e6ff","#1ca8ec","#0c5c94",.98),a(12,9,"#88ff78","#22cc3c","#0e7420",.98),n.fillStyle="#ff384c",n.strokeStyle="#680814",n.lineWidth=1.6,n.beginPath(),n.arc(0,19,4.8,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="MAGICIAN"){n.fillStyle="#f29a58",n.strokeStyle="#5a220c",n.lineWidth=2,n.beginPath(),n.arc(-15,9,4.8,0,Math.PI*2),n.arc(15,9,4.8,0,Math.PI*2),n.fill(),n.stroke();let a=n.createRadialGradient(-4,5,2,0,9,17);a.addColorStop(0,"#ffd8a8"),a.addColorStop(.65,"#f29c56"),a.addColorStop(1,"#c65c20"),n.fillStyle=a,n.strokeStyle="#521e0a",n.lineWidth=2.4,n.beginPath(),n.arc(0,9,15.5,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 84, 92, 0.42)",n.beginPath(),n.arc(-8.5,11.5,3.8,0,Math.PI*2),n.arc(8.5,11.5,3.8,0,Math.PI*2),n.fill();for(let o of[-5.5,5.5])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(o,5.5,3.4,4.2,0,0,Math.PI*2),n.fill(),n.fillStyle="#181024",n.beginPath(),n.arc(o,6,2,0,Math.PI*2),n.fill();n.fillStyle="#ff4438",n.beginPath(),n.arc(0,10.2,3.6,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#a83c10",n.strokeStyle="#481404",n.lineWidth=1.8,n.beginPath(),n.moveTo(0,13.5),n.quadraticCurveTo(-7,11,-13,15.5),n.quadraticCurveTo(-7,19.5,0,16),n.quadraticCurveTo(7,19.5,13,15.5),n.quadraticCurveTo(7,11,0,13.5),n.closePath(),n.fill(),n.stroke();let r=n.createLinearGradient(-18,-24,18,-2);r.addColorStop(0,"#ff80f6"),r.addColorStop(.48,"#c636e6"),r.addColorStop(1,"#6a129c"),n.fillStyle=r,n.strokeStyle="#3a0858",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-22),n.quadraticCurveTo(0,-26,18,-22),n.lineTo(14,-4),n.lineTo(-14,-4),n.closePath(),n.fill(),n.stroke(),ra(n,-6,-15,4.2,1.9,"#fff078"),ra(n,7,-12,3.6,1.6,"#fff078"),n.fillStyle="#9a24c4",n.beginPath(),n.ellipse(0,-4,24,5.2,0,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="OUT"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#f43e48"),a.addColorStop(.7,"#980a14"),a.addColorStop(1,"#3c0206"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#ffa0a8",n.lineWidth=2.6,n.stroke(),n.font='900 16px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("OUT",0,1)}else if(e==="X2"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#ffe868"),a.addColorStop(.65,"#f29210"),a.addColorStop(1,"#984204"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#fff6b4",n.lineWidth=2.6,n.stroke(),n.font='900 20px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("x2",0,1)}n.restore()}function ad(n="idleA"){let e=n==="flash",t=n==="idleB"?1:0,i=512,s=280,a=an(i,s),r=a.getContext("2d"),o=i*.5,l=s*.56,c=(h,x=1)=>{h.beginPath(),h.moveTo(o-194*x,l-34*x),h.quadraticCurveTo(o-166*x,l-82*x,o-102*x,l-58*x),h.quadraticCurveTo(o-60*x,l-46*x,o-44*x,l-78*x),h.quadraticCurveTo(o,l-134*x,o+44*x,l-78*x),h.quadraticCurveTo(o+60*x,l-46*x,o+102*x,l-58*x),h.quadraticCurveTo(o+166*x,l-82*x,o+194*x,l-34*x),h.lineTo(o+160*x,l+56*x),h.quadraticCurveTo(o+144*x,l+88*x,o+102*x,l+90*x),h.lineTo(o-102*x,l+90*x),h.quadraticCurveTo(o-144*x,l+88*x,o-160*x,l+56*x),h.closePath()};if(r.save(),e){let h=r.createRadialGradient(o,l,24,o,l,i*.46);h.addColorStop(0,"rgba(255, 250, 195, 0.96)"),h.addColorStop(.55,"rgba(255, 196, 62, 0.58)"),h.addColorStop(1,"rgba(255, 160, 40, 0)"),r.fillStyle=h,r.fillRect(0,0,i,s)}r.shadowColor="rgba(0, 0, 0, 0.72)",r.shadowBlur=16,r.shadowOffsetY=6,c(r,1);let u=r.createLinearGradient(o,l-120,o,l+94);u.addColorStop(0,"#fff4be"),u.addColorStop(.48,"#e6b856"),u.addColorStop(1,"#9a681c"),r.fillStyle=u,r.fill(),r.shadowColor="transparent",c(r,.87);let p=r.createLinearGradient(o,l-105,o,l+84);p.addColorStop(0,e?"#b22430":"#640c16"),p.addColorStop(.55,e?"#88141e":"#3a060c"),p.addColorStop(1,e?"#9c1c26":"#4e0912"),r.fillStyle=p,r.fill(),r.strokeStyle=e?"#ffffff":"#ffe8a4",r.lineWidth=3,r.stroke(),[[-182,-32],[-156,-58],[-118,-62],[-78,-54],[-42,-74],[0,-104],[42,-74],[78,-54],[118,-62],[156,-58],[182,-32],[172,6],[156,44],[134,72],[98,82],[60,82],[20,82],[-20,82],[-60,82],[-98,82],[-134,72],[-156,44],[-172,6]].forEach(([h,x],S)=>{let R=e?1.25:(S+t)%2===0?1.12:.78;mS(r,o+h,l+x,e?8.2:7,R)}),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 44px Georgia, "Times New Roman", serif',r.strokeStyle="#1e0406",r.lineWidth=7,r.strokeText("BONUS",o,l-18),r.fillStyle=e?"#ffffff":"#fff0b4",r.fillText("BONUS",o,l-18),r.font='900 56px Georgia, "Times New Roman", serif',r.strokeStyle="#1c0406",r.lineWidth=8,r.strokeText("SPIN",o,l+36);let g=r.createLinearGradient(o,l+6,o,l+64);g.addColorStop(0,"#ffffff"),g.addColorStop(.55,e?"#fff8c8":"#ffe896"),g.addColorStop(1,"#d89a2c"),r.fillStyle=g,r.fillText("SPIN",o,l+36),r.restore();let M=new rn(a);return M.colorSpace=zt,M.minFilter=Et,M.magFilter=Et,M.generateMipmaps=!1,M}function od(n,e,t){let a=an(512,160),r=a.getContext("2d");r.clearRect(0,0,512,160),r.save(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 66px Impact, "Arial Black", sans-serif',r.shadowColor=t,r.shadowBlur=22,r.strokeStyle="#180c04",r.lineWidth=12,r.strokeText(n,512*.5,68);let o=r.createLinearGradient(0,26,0,102);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#fff6c4"),o.addColorStop(1,t),r.fillStyle=o,r.fillText(n,512*.5,68),e&&(r.font='800 30px "Arial Black", "Microsoft YaHei", sans-serif',r.shadowBlur=10,r.strokeStyle="#120c14",r.lineWidth=7,r.strokeText(e,512*.5,128),r.fillStyle="#fff4cc",r.fillText(e,512*.5,128)),r.restore();let l=new rn(a);return l.colorSpace=zt,l.minFilter=Et,l.magFilter=Et,l.generateMipmaps=!1,l}function gS(n,e){let t=an(n,e),i=t.getContext("2d"),s=n*.5,a=e*.5;i.fillStyle="#dde6f4",i.fillRect(0,0,n,e);let r=32;for(let l=0;l<r;l++){let c=l*Math.PI*2/r,u=(l+.5)*Math.PI*2/r;i.beginPath(),i.moveTo(s,a),i.arc(s,a,Math.hypot(n,e),c,u),i.closePath(),i.fillStyle=l%2===0?"#ffffff":"#bcc7da",i.fill()}let o=i.createRadialGradient(s,a,18,s,a,Math.max(n,e)*.68);return o.addColorStop(0,"rgba(255, 255, 255, 0.45)"),o.addColorStop(.72,"rgba(210, 224, 242, 0.08)"),o.addColorStop(1,"rgba(110, 126, 152, 0.28)"),i.fillStyle=o,i.fillRect(0,0,n,e),t}function d0(){let n=cS,e=hS,t=an(n,e),i=t.getContext("2d"),s=new rn(t);s.colorSpace=zt,s.minFilter=Et,s.magFilter=Et,s.generateMipmaps=!1,s.anisotropy=4;let a=s,r=s,o=an(c0,h0),l=o.getContext("2d"),c=new rn(o);c.colorSpace=zt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=an(768,1020),p=u.getContext("2d"),f=new rn(u);f.colorSpace=zt,f.minFilter=Et,f.magFilter=Et,f.generateMipmaps=!1,g();function g(){p.clearRect(0,0,768,1020),p.save(),p.fillStyle="rgba(22, 8, 13, 0.97)",p.strokeStyle="#f0c86c",p.lineWidth=4;let m=28,_=24,b=712,N=972;It(p,m,_,b,N,18),p.fill(),p.stroke();let y='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';p.textAlign="center",p.font=`900 30px ${y}`,p.fillStyle="#ffe69a",p.fillText("MAGIC COIN PUSHER \xB7 HOW TO PLAY",384,_+48),p.textAlign="left";let d=[{head:!0,txt:"1. Four Physics Skills (Master Timing for Higher Scores)"},{head:!1,txt:"\xB7 Center Drop: Drop when the upper pusher pulls back to avoid side drains."},{head:!1,txt:"\xB7 Lock & Aim: Press LOCK (or L / Right-Click) to hit the Crown for x1.35 combo."},{head:!1,txt:"\xB7 Power Up Fruits: Lit channels add +1 Fruit value (max 32); OUT lanes -2."},{head:!1,txt:"\xB7 3 Mini-Games: Magic Hats (+24), Magic Wheel (4-step stop), Coin Stack (x30)."},{head:!0,txt:"2. 3x3 Card Flip Odds Table (Strictly Sums to 100.00%)"},{head:!1,txt:"\xB7 Standard Push (70.98%): Regular coin push & near-miss suspense."},{head:!1,txt:"\xB7 Fruit Lines (22.50%): Single Row 19.50% | Double Row 3.00% (30% coin rain)."},{head:!1,txt:"\xB7 Bonus Events (6.22%): Hats 2.60% | Wheel 1.90% | Stack 1.30% | Sweep 0.42%."},{head:!1,txt:"\xB7 Grand Pools (0.305% \u2014 Paid in full via coin rain + instant credit):"},{head:!1,txt:`  ${Gs("jp1")} (Mid) 0.160% (80-160) | ${Gs("jp2")} (Top) 0.070% (180-360)`},{head:!1,txt:`  ${Gs("jp3")} (Bot) 0.035% (380-700) | ${Gs("all_bonus")} (All 9) 0.040% (800-2000)`},{head:!0,txt:"3. Free Coins, Controls & Pure Arcade Play"},{head:!1,txt:"\xB7 Start with 99 Coins; auto-recovers +1 every 10 min below 20 + Daily Bonus."},{head:!1,txt:"\xB7 Desktop Keys: Space = Drop \xB7 L / Right-Click = Lock Aim \xB7 M = Mute Audio."},{head:!1,txt:"\xB7 100% Free-to-Play physics arcade entertainment. Virtual coins have no cash value."}],P=_+96;d.forEach(W=>{p.font=W.head?`800 22px ${y}`:`500 18.5px ${y}`,p.fillStyle=W.head?"#ffd86b":"#f4eae6",p.fillText(W.txt,m+22,P,b-44),P+=W.head?40:36}),p.textAlign="center",p.font=`800 22px ${y}`,p.fillStyle="#ffe896",p.fillText("\u2014 Tap Anywhere to Close \u2014",384,_+N-32),p.restore(),f.needsUpdate=!0}let M=an(768,1376),h=M.getContext("2d"),x=new rn(M);x.colorSpace=zt,x.minFilter=Et,x.magFilter=Et,x.generateMipmaps=!1;function S(m){h.clearRect(0,0,768,1376);let _='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';if(!m.showSupplyModal&&!m.showRules&&!m.showRankModal&&!m.showSettingsModal){let ie=Ws;h.save(),It(h,ie.x,ie.y,ie.w,ie.h,14);let ye=h.createLinearGradient(ie.x,ie.y,ie.x,ie.y+ie.h);ye.addColorStop(0,"#6e1928"),ye.addColorStop(1,"#360912"),h.fillStyle=ye,h.fill(),h.lineWidth=2.6,h.strokeStyle="#f4ca6c",h.stroke();let pe=ie.x+24,we=ie.y+ie.h*.5;h.save(),h.translate(pe,we),h.fillStyle="#ffe182";for(let He=0;He<8;He++)h.save(),h.rotate(He*Math.PI/4),h.fillRect(-2.4,-12.5,4.8,5),h.restore();h.beginPath(),h.arc(0,0,8.8,0,Math.PI*2),h.fill(),h.beginPath(),h.arc(0,0,4,0,Math.PI*2),h.fillStyle="#4a0d19",h.fill(),h.restore(),h.textAlign="left",h.textBaseline="middle",h.font=`900 18px ${_}`,h.fillStyle="#fff2c2",h.fillText("SETTINGS",ie.x+42,ie.y+ie.h*.5+1,ie.w-48),h.restore()}if(m.showSettingsModal){let ie=ld(),{px:ye,py:pe,pw:we,ph:He,closeCircle:T,toggles:Fe,actions:Qe,closeBtn:be}=ie;h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),It(h,ye-5,pe-5,we+10,He+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),It(h,ye,pe,we,He,28);let at=h.createLinearGradient(ye,pe,ye,pe+He);at.addColorStop(0,"#440c1a"),at.addColorStop(.55,"#2b0711"),at.addColorStop(1,"#1a040a"),h.fillStyle=at,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),It(h,ye+26,pe+22,we-52,82,18);let pt=h.createLinearGradient(ye,pe+22,ye,pe+104);pt.addColorStop(0,"#6e1424"),pt.addColorStop(1,"#3b0812"),h.fillStyle=pt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${_}`,h.fillStyle="#ffe99e",h.fillText("SETTINGS",384,pe+64),h.beginPath(),h.arc(T.cx,T.cy,T.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${_}`,h.fillStyle="#fff0be",h.fillText("\xD7",T.cx,T.cy+1);let kt={bgm:m.bgmEnabled!==!1&&!m.muted,sfx:m.sfxEnabled!==!1&&!m.muted,lock:!!m.wiperLocked};Fe.forEach(Ke=>{let ut=!!kt[Ke.key];It(h,Ke.x,Ke.y,Ke.w,Ke.h,18),h.fillStyle="rgba(64, 16, 28, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=ut?"rgba(246, 206, 112, 0.78)":"rgba(176, 120, 62, 0.42)",h.stroke(),h.textAlign="left",h.font=`800 27px ${_}`,h.fillStyle="#fff5da",h.fillText(Ke.title,Ke.x+26,Ke.y+34,Ke.w-190),h.font=`500 18px ${_}`,h.fillStyle="rgba(232, 204, 168, 0.82)",h.fillText(Ke.sub,Ke.x+26,Ke.y+68,Ke.w-190);let Ht=128,Ot=50,pn=Ke.x+Ke.w-Ht-22,wn=Ke.y+(Ke.h-Ot)*.5;It(h,pn,wn,Ht,Ot,25),h.fillStyle=ut?"#24a858":"#4a353c",h.fill(),h.lineWidth=2.4,h.strokeStyle=ut?"#a6ffc4":"rgba(205, 178, 170, 0.55)",h.stroke();let Qn=ut?pn+Ht-25:pn+25;h.beginPath(),h.arc(Qn,wn+Ot*.5,19,0,Math.PI*2),h.fillStyle="#fffdf5",h.fill(),h.textAlign="center",h.font=`800 19px ${_}`,h.fillStyle="#ffffff",h.fillText(ut?"ON":"OFF",ut?pn+42:pn+Ht-42,wn+Ot*.5+1)}),Qe.forEach(Ke=>{It(h,Ke.x,Ke.y,Ke.w,Ke.h,16);let ut=h.createLinearGradient(Ke.x,Ke.y,Ke.x,Ke.y+Ke.h);ut.addColorStop(0,"#781d2d"),ut.addColorStop(1,"#4c0f1b"),h.fillStyle=ut,h.fill(),h.lineWidth=2.2,h.strokeStyle="#e5b85c",h.stroke(),h.textAlign="center",h.font=`800 25px ${_}`,h.fillStyle="#ffefbe",h.fillText(Ke.label,Ke.x+Ke.w*.5,Ke.y+Ke.h*.5+1)}),It(h,be.x,be.y,be.w,be.h,22);let Kt=h.createLinearGradient(be.x,be.y,be.x,be.y+be.h);Kt.addColorStop(0,"#f3c556"),Kt.addColorStop(1,"#c5821c"),h.fillStyle=Kt,h.fill(),h.lineWidth=3,h.strokeStyle="#fff2be",h.stroke(),h.font=`900 28px ${_}`,h.fillStyle="#361006",h.fillText("DONE",384,be.y+be.h*.5+1),h.restore(),x.needsUpdate=!0;return}if(m.showRankModal){let ie=cd(),{px:ye,py:pe,pw:we,ph:He,closeCircle:T,listRect:Fe,footerRect:Qe,shareBtn:be}=ie,at=Math.max(0,Math.floor(m.totalWon||0)),pt=hd(at);h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),It(h,ye-5,pe-5,we+10,He+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),It(h,ye,pe,we,He,28);let kt=h.createLinearGradient(ye,pe,ye,pe+He);kt.addColorStop(0,"#440c1a"),kt.addColorStop(.55,"#2b0711"),kt.addColorStop(1,"#1a040a"),h.fillStyle=kt,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),It(h,ye+26,pe+22,we-52,84,18);let Kt=h.createLinearGradient(ye,pe+22,ye,pe+106);Kt.addColorStop(0,"#6e1424"),Kt.addColorStop(1,"#3b0812"),h.fillStyle=Kt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${_}`,h.fillStyle="#ffe99e",h.fillText("HALL OF FAME",384,pe+65),h.beginPath(),h.arc(T.cx,T.cy,T.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${_}`,h.fillStyle="#fff0be",h.fillText("\xD7",T.cx,T.cy+1);let Ke=[...aa.map(C=>({...C,isSelf:!1})),{name:"YOU (Live Score)",tier:pt.title,score:at,badge:"YOU",color:"#2eb86d",isSelf:!0}].sort((C,k)=>k.score!==C.score?k.score-C.score:C.isSelf?-1:1),ut=Ke.findIndex(C=>C.isSelf),Ht=6,Ot=[];if(ut<Ht)Ot=Ke.slice(0,Ht).map((C,k)=>({...C,rank:k+1}));else{Ot.push({...Ke[0],rank:1});let C=Math.max(1,Math.min(Ke.length-(Ht-1),ut-3));for(let k=C;k<C+(Ht-1)&&k<Ke.length;k++)Ot.push({...Ke[k],rank:k+1})}let pn=104,wn=11;Ot.forEach((C,k)=>{let re=Fe.y+4+k*(pn+wn);It(h,Fe.x+2,re,Fe.w-4,pn,16),h.fillStyle=C.isSelf?"rgba(116, 34, 44, 0.96)":"rgba(58, 15, 25, 0.88)",h.fill(),h.lineWidth=C.isSelf?3.2:1.5,h.strokeStyle=C.isSelf?"#ffdc75":"rgba(176, 120, 56, 0.48)",h.stroke();let K=Fe.x+48,se=re+pn*.5;if(C.rank<=3){let Be=["#ffd648","#dfe7f5","#e8a262"];h.beginPath(),h.arc(K,se,25,0,Math.PI*2),h.fillStyle=Be[C.rank-1],h.fill(),h.lineWidth=2.5,h.strokeStyle="#481808",h.stroke(),h.textAlign="center",h.font=`900 28px ${_}`,h.fillStyle="#361206",h.fillText(String(C.rank),K,se+1)}else h.textAlign="center",h.font=`800 28px ${_}`,h.fillStyle="#d8c2a0",h.fillText(String(C.rank),K,se+1);let Ne=Fe.x+90,Ye=re+19;It(h,Ne,Ye,66,66,15),h.fillStyle=C.color,h.fill(),h.lineWidth=2,h.strokeStyle="rgba(255, 232, 168, 0.8)",h.stroke(),h.textAlign="center",h.font=C.badge.length>2?`900 20px ${_}`:`900 28px ${_}`,h.fillStyle="#ffffff",h.fillText(C.badge,Ne+33,Ye+34);let Pe=Ne+82;if(h.textAlign="left",h.font=`800 24px ${_}`,h.fillStyle=C.isSelf?"#fff8df":"#f8ead2",h.fillText(C.name,Pe,re+32,290),C.isSelf)It(h,Pe,re+54,240,34,10),h.fillStyle="rgba(34, 8, 14, 0.92)",h.fill(),h.lineWidth=1.8,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 18px ${_}`,h.fillStyle=pt.color,h.fillText(`Title: ${pt.title}`,Pe+120,re+72,224);else{let Be=at>=C.score,nt=294;It(h,Pe,re+54,nt,34,10),h.fillStyle=Be?"rgba(20, 74, 42, 0.92)":"rgba(54, 16, 22, 0.92)",h.fill(),h.lineWidth=1.6,h.strokeStyle=Be?"#72f5a8":C.titleColor,h.stroke(),h.textAlign="center",h.font=`800 17.5px ${_}`,h.fillStyle=Be?"#b6ffd4":"#ffe8a8";let ot=Be?`\u2713 Cleared \xB7 +${C.rewardCoins} Coins Claimed`:`Reward +${C.rewardCoins} Coins \xB7 ${C.unlockTitle}`;h.fillText(ot,Pe+nt*.5,re+72,nt-12)}h.textAlign="right",h.font=`900 32px ${_}`,h.fillStyle="#ffdf74",h.fillText(Math.floor(C.score).toLocaleString(),Fe.x+Fe.w-20,re+38),h.font=`700 17px ${_}`,h.fillStyle="rgba(235, 212, 180, 0.92)",h.fillText("SCORE",Fe.x+Fe.w-20,re+74)});let Qn=ut>0?Ke[ut-1]:null,ei=Qn?`Earn ${Math.max(1,Qn.score-at).toLocaleString()} more pts to pass ${Qn.shortName} (+${Qn.rewardCoins} Coins)!`:"All 8 Masters Defeated! You are the Grand Magician!";h.textAlign="center",h.font=`700 19.5px ${_}`,h.fillStyle="#ffe59c",h.fillText(ei,384,Fe.y+Fe.h-14,we-44),It(h,Qe.x,Qe.y,Qe.w,Qe.h,14),h.fillStyle="rgba(78, 20, 32, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 22px ${_}`,h.fillStyle="#fff0bf",h.fillText(`Title: ${pt.title} \xB7 Defeated ${pt.defeatedCount}/8 \xB7 Score ${at.toLocaleString()}`,384,Qe.y+Qe.h*.5+1,Qe.w-24),It(h,be.x,be.y,be.w,be.h,24);let Vn=h.createLinearGradient(be.x,be.y,be.x,be.y+be.h);Vn.addColorStop(0,"#32ba66"),Vn.addColorStop(1,"#1d8a46"),h.fillStyle=Vn,h.fill(),h.lineWidth=3,h.strokeStyle="#b4ffca",h.stroke(),h.font=`900 27px ${_}`,h.fillStyle="#ffffff",h.fillText("COPY MY SCORE",384,be.y+be.h*.5+1),h.restore(),x.needsUpdate=!0;return}if(m.toastMsg&&!m.showSupplyModal){h.save();let ie=660,ye=62,pe=(768-ie)*.5,we=232;It(h,pe,we,ie,ye,31),h.fillStyle="rgba(28, 10, 16, 0.92)",h.fill(),h.strokeStyle="#ffd974",h.lineWidth=3,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`800 22px ${_}`,h.fillStyle="#fff3be",h.fillText(m.toastMsg,384,we+ye*.5+1,ie-36),h.restore()}if(!m.showSupplyModal){x.needsUpdate=!0;return}let b=m.supply||{},N=xr(),y=b.lastSignInDate===N,d=ht.SIGN_IN_REWARDS[(b.signInDays||0)%ht.SIGN_IN_REWARDS.length],P=Math.max(0,ht.AD_DAILY_LIMIT-(b.dailyAdCount||0)),W=Math.max(0,ht.RELIEF_DAILY_LIMIT-(b.dailyReliefCount||0)),G=Math.max(0,Math.floor(b.energyNextSec||0)),X=String(Math.floor(G/60)).padStart(2,"0"),ne=String(G%60).padStart(2,"0"),Y=ud(),{px:J,py:te,pw:I,ph:q,btnRects:Z,closeBtn:ce,statusY:ae}=Y;h.save(),h.fillStyle="rgba(10, 4, 8, 0.72)",h.fillRect(0,0,768,1376),It(h,J,te,I,q,24);let ue=h.createLinearGradient(J,te,J,te+q);ue.addColorStop(0,"#3e0c16"),ue.addColorStop(.55,"#24070e"),ue.addColorStop(1,"#18050a"),h.fillStyle=ue,h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=4,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 34px ${_}`,h.fillStyle="#ffe896",h.fillText("FREE COINS & BONUS",384,te+58);let ve=I-88,We=J+44,le=te+102;It(h,We,le,ve,56,14),h.fillStyle="rgba(0, 0, 0, 0.38)",h.fill(),h.strokeStyle="rgba(244, 203, 110, 0.40)",h.lineWidth=1.8,h.stroke();let Se=Math.floor(m.balance),Re=Se<ht.ENERGY_CAP?`Coins: ${Se}  \xB7  Next Free Coin in ${X}:${ne}`:`Coins: ${Se}  \xB7  Auto-Refills Below ${ht.ENERGY_CAP}`;h.font=`700 22px ${_}`,h.fillStyle=Se<=0?"#ffd28a":"#d8f6ff",h.fillText(Re,384,le+29,ve-28);let xe=gr(),ge={ad:{title:b.adSimRemain>0?`Playing Ad (${b.adSimRemain}s)...`:xe.isInstantBonusTarget?`Magic Refill  +${ht.AD_REWARD_COINS} Coins`:`Watch Ad  +${ht.AD_REWARD_COINS} Coins`,tag:P>0?`${P}/${ht.AD_DAILY_LIMIT} Left`:"Limit Hit",enabled:P>0&&b.adSimRemain<=0&&!b.busy,c0:"#ff9e2c",c1:"#c8500c"},signin:{title:y?"Daily Bonus Claimed":`Daily Bonus  +${d} Coins`,tag:y?"Claimed":`Day ${b.signInDays%7+1}`,enabled:!y,c0:"#e22a3c",c1:"#8e101c"},relief:{title:`Free Rescue  +${ht.RELIEF_COINS} Coins`,tag:W<=0?"Used":Se>0?"At 0 Coins":"Claim",enabled:Se<=0&&W>0,c0:"#26a868",c1:"#12643a"}};Z.forEach(ie=>{let ye=ge[ie.action];if(!ye)return;if(It(h,ie.x,ie.y,ie.w,ie.h,16),ye.enabled){let Fe=h.createLinearGradient(ie.x,ie.y,ie.x,ie.y+ie.h);Fe.addColorStop(0,ye.c0),Fe.addColorStop(1,ye.c1),h.fillStyle=Fe}else h.fillStyle="#3a3438";h.fill(),h.strokeStyle=ye.enabled?"#ffe68a":"#6e646a",h.lineWidth=2.6,h.stroke(),h.textAlign="left",h.textBaseline="middle",h.font=`900 25px ${_}`,h.fillStyle=ye.enabled?"#ffffff":"#a8a0a6",h.fillText(ye.title,ie.x+24,ie.y+ie.h*.5+1,ie.w-168);let pe=122,we=38,He=ie.x+ie.w-pe-18,T=ie.y+(ie.h-we)*.5;It(h,He,T,pe,we,19),h.fillStyle=ye.enabled?"rgba(0, 0, 0, 0.28)":"rgba(0, 0, 0, 0.22)",h.fill(),h.textAlign="center",h.font=`700 17.5px ${_}`,h.fillStyle=ye.enabled?"#fff2be":"#90888e",h.fillText(ye.tag,He+pe*.5,T+we*.5+1,pe-12)}),b.statusMsg&&(h.textAlign="center",h.font=`700 20px ${_}`,h.fillStyle="#ffec80",h.fillText(b.statusMsg,384,ae,I-80)),It(h,ce.x,ce.y,ce.w,ce.h,36),h.fillStyle=b.adSimRemain>0||b.busy?"#3a3438":"#5c1824",h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=2.8,h.stroke(),h.textAlign="center",h.font=`800 26px ${_}`,h.fillStyle="#ffe89c",h.fillText(b.adSimRemain>0||b.busy?"PLEASE WAIT...":"RESUME",384,ce.y+ce.h*.5+1),h.restore(),x.needsUpdate=!0}let R=an(1024,188),w=R.getContext("2d"),A=new rn(R);A.colorSpace=zt,A.minFilter=Ei,A.magFilter=Et,A.generateMipmaps=!0,A.anisotropy=8;function D(m){w.clearRect(0,0,1024,188),w.save();let N='"Microsoft YaHei", "PingFang SC", "Helvetica Neue", sans-serif',y='"Bahnschrift", "DIN Alternate", "Arial Narrow", "Arial Black", sans-serif',d=Math.max(0,Math.floor(m.balance||0)),P=Math.max(0,Math.floor(m.totalWon||0)),W=w.createLinearGradient(0,0,0,188);W.addColorStop(0,"#04060a"),W.addColorStop(.22,"#0a0e16"),W.addColorStop(.76,"#0d121c"),W.addColorStop(1,"#06090f"),w.fillStyle=W,w.fillRect(0,0,1024,188),w.fillStyle="rgba(255, 255, 255, 0.022)";for(let I=6;I<188;I+=6)w.fillRect(0,I,1024,1);let G=w.createLinearGradient(0,0,0,38);G.addColorStop(0,"rgba(0, 0, 0, 0.88)"),G.addColorStop(1,"rgba(0, 0, 0, 0.0)"),w.fillStyle=G,w.fillRect(0,0,1024,38);let X=w.createLinearGradient(0,22,0,166);X.addColorStop(0,"rgba(130, 148, 174, 0.08)"),X.addColorStop(.5,"rgba(155, 174, 202, 0.56)"),X.addColorStop(1,"rgba(130, 148, 174, 0.08)"),w.fillStyle=X,w.fillRect(1024*.5-1.5,22,3,144);let ne=188*.54;w.textBaseline="middle",w.save(),w.translate(22,ne),w.scale(.68,1.08),w.textAlign="left",w.font=`800 66px ${N}`,w.fillStyle=d<=0?"#ff7c84":"#e4bc72",w.shadowColor=d<=0?"rgba(255, 80, 92, 0.45)":"rgba(240, 188, 86, 0.35)",w.shadowBlur=12,w.fillText("COINS",0,0);let Y=258,J=26;w.beginPath(),w.arc(Y,0,J,0,Math.PI*2),w.fillStyle=d<=0?"rgba(255, 92, 102, 0.28)":"rgba(228, 188, 114, 0.16)",w.fill(),w.lineWidth=4.2,w.strokeStyle=d<=0?"#ff7c84":"rgba(232, 194, 118, 0.78)",w.stroke(),w.beginPath(),w.moveTo(Y-12,0),w.lineTo(Y+12,0),w.moveTo(Y,-12),w.lineTo(Y,12),w.stroke(),w.restore(),w.save(),w.translate(1024*.5-24,ne+4),w.scale(.68,1.12),w.textAlign="right",w.font=`900 116px ${y}`,w.fillStyle=d<=0?"#ff6a74":"#fff6da",w.shadowColor=d<=0?"rgba(255, 68, 84, 0.72)":"rgba(255, 206, 92, 0.65)",w.shadowBlur=16,w.fillText(String(d),0,0,340),w.restore(),w.save(),w.translate(1024*.5+24,ne),w.scale(.68,1.08),w.textAlign="left",w.font=`800 66px ${N}`,w.fillStyle="#8ad6f2",w.shadowColor="rgba(92, 208, 250, 0.38)",w.shadowBlur=12,w.fillText("SCORE",0,0),w.restore(),w.save(),w.translate(1e3,ne+4),w.scale(.68,1.12),w.textAlign="right",w.font=`900 116px ${y}`,w.fillStyle="#e6fbff",w.shadowColor="rgba(78, 212, 255, 0.62)",w.shadowBlur=16,w.fillText(String(P),0,0,360),w.restore(),w.shadowBlur=0;let te=w.createLinearGradient(0,0,1024*.65,188);te.addColorStop(0,"rgba(255, 255, 255, 0.0)"),te.addColorStop(.42,"rgba(220, 238, 255, 0.045)"),te.addColorStop(.5,"rgba(255, 255, 255, 0.095)"),te.addColorStop(.58,"rgba(220, 238, 255, 0.03)"),te.addColorStop(1,"rgba(255, 255, 255, 0.0)"),w.fillStyle=te,w.fillRect(0,0,1024,188),w.restore(),A.needsUpdate=!0}let L=ad("idleA"),v=ad("idleB"),E=ad("flash"),z={single:od("BONUS SPIN!","+1 CARD FLIP","#ffd858"),combo:od("COMBO HIT!","COMBO x1.35!","#ffae38"),fever:od("MAGIC FEVER!","MINI BOOST!","#ff5e88")},U={},B=148,O=148;for(let m of[...vo,"OUT","X2"]){let _=an(B,O);rd(_.getContext("2d"),m,B*.5,O*.5,2.22),U[m]=_}let H={};for(let m of gs){let _=an(112,112);rd(_.getContext("2d"),m.id,56,56,1.72),H[m.id]=_}let F=an(76,76);rd(F.getContext("2d"),"OUT",38,38,1.44);let j=0,ee={FAN:"assets/fruit-0.png",HAT:"assets/fruit-1.png",BOX:"assets/fruit-2.png",ORB:"assets/fruit-3.png",GEM:"assets/fruit-4.png",UMBRELLA:"assets/fruit-5.png",POT:"assets/fruit-6.png",CUPS:"assets/fruit-7.png",MAGICIAN:"assets/icon-magician.png"};for(let[m,_]of Object.entries(ee))fo(_).then(b=>{U[m]=b,H[m]&&(H[m]=b),j++}).catch(()=>{});let $={x:0,y:0,w:n,h:e},de=166,oe=4,fe=$.h-de-6,_e=758,Ie=_e+4,st=$.w-_e-10,he=28,Ae=6,Le=he,ze=oe+Ae,Te=_e-he*2,qe=fe-Ae*2,Dt=Te/3,Ze=qe/3,Mt=gS(Math.ceil(Te),Math.ceil(qe));function ft(m,_,b,N,y,d,P){m.save(),m.beginPath(),m.moveTo(_,b-N),m.lineTo(_+N*.85,b),m.lineTo(_,b+N),m.lineTo(_-N*.85,b),m.closePath(),y?(m.shadowColor=d?"#58ff7a":"#58e2ff",m.shadowBlur=14,m.fillStyle="#ffffff",m.fill(),m.strokeStyle=d?"#48ff70":"#40d8ff",m.lineWidth=2.8,m.stroke()):P?(m.fillStyle=d?"rgba(42, 168, 74, 0.36)":"rgba(54, 168, 224, 0.36)",m.fill()):(m.fillStyle=d?"#1f9c42":"#2694d4",m.fill(),m.strokeStyle=d?"#98ffb0":"#96e6ff",m.lineWidth=1.8,m.stroke()),m.restore()}function Me(m,_){let b=c0;l.clearRect(0,0,b,h0),l.save();let N=m.miniGame||{mode:"none"},y=!!m.wiperLocked,d=le=>String(Math.max(0,Math.min(999999,Math.floor(le)))),P=N.mode==="stack"?`x${Math.max(0,N.stackFreeCoins||0)}`:N.mode==="mary"?`+${Math.min(999,Math.floor(N.maryTotalWin||0))}`:N.mode==="hats"?"PICK":`x${Math.max(0,Math.min(99,m.pendingSpins||0))}`,W=(m.bonusCardFlash||0)>.1,G=[{txt:m.muted?"MUTE":"SFX",active:!!m.muted,activeCol:"#ff7a7a"},{txt:"INFO",active:!!m.showRules,activeCol:"#ffe680"},{txt:"FREE",active:!!m.showSupplyModal,activeCol:"#ffd86b"},{txt:"DAILY",active:!!m.showSupplyModal,activeCol:"#ffd86b"},{txt:y?"HELD":"LOCK",active:y,activeCol:"#74ffaa"}],X=l0(),ne=[{cx:76,x1:141,title:X[0],titleCol:"#fff3c4",val:d(m.jp1),core:"#ffd86a",glow:"rgba(255,196,72,0.42)"},{cx:229,x1:293,title:X[1],titleCol:"#ffe6a8",val:d(m.jp2),core:"#ffd262",glow:"rgba(255,180,68,0.42)"},{cx:384,x1:449,title:X[2],titleCol:"#ffdca0",val:d(m.jp3),core:"#ffca5a",glow:"rgba(255,156,78,0.44)"},{cx:539,x1:603,title:X[3],titleCol:"#fff2a0",val:d(m.allPool),core:"#ffe278",glow:"rgba(255,218,86,0.55)"},{cx:693,x1:757,title:X[4],titleCol:"#a6f4ff",val:P,core:W?"#ffffff":"#ffd86a",glow:W?"rgba(255,244,160,0.92)":"rgba(255,196,86,0.44)"}],Y='"Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif';ne.forEach((le,Se)=>{let Re=G[Se];if(Re&&Re.txt){l.save();let ye=38,pe=15,we=le.x1-ye-4,He=42;It(l,we,He,ye,pe,4.5),l.fillStyle=Re.active?"rgba(42, 16, 18, 0.92)":"rgba(26, 12, 14, 0.72)",l.fill(),l.lineWidth=1,l.strokeStyle=Re.active?Re.activeCol:"rgba(240, 200, 118, 0.45)",l.stroke(),l.textAlign="center",l.textBaseline="middle",l.font='800 9.5px "Segoe UI", Arial, sans-serif',l.fillStyle=Re.active?Re.activeCol:"rgba(255, 232, 178, 0.88)",l.fillText(Re.txt,we+ye*.5,He+pe*.5+.5,ye-4),l.restore()}l.save(),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round";let xe=le.title.length>5?20:24;l.font=`900 ${xe}px ${Y}`,l.shadowColor="rgba(0, 0, 0, 0.72)",l.shadowBlur=4,l.strokeStyle="#240508",l.lineWidth=5.5,l.strokeText(le.title,le.cx,69,122);let ge=l.createLinearGradient(0,56,0,80);ge.addColorStop(0,"#ffffff"),ge.addColorStop(.55,le.titleCol),ge.addColorStop(1,"#d89632"),l.fillStyle=ge,l.fillText(le.title,le.cx,69,122),l.restore(),l.save(),l.translate(le.cx,114),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round",l.font=`900 50px ${Y}`,l.shadowColor=le.glow,l.shadowBlur=9,l.strokeStyle="#1c0406",l.lineWidth=6.2,l.strokeText(le.val,0,0,122);let ie=l.createLinearGradient(0,-24,0,24);ie.addColorStop(0,"#fffbe0"),ie.addColorStop(.45,le.core),ie.addColorStop(1,"#b27418"),l.fillStyle=ie,l.fillText(le.val,0,0,122),l.restore()});let J=m.ambientTier||"idle",te=m.ambientColorHex||16762980,I=te>>16&255,q=te>>8&255,Z=te&255,ce=le=>{if(J==="all"){let Se=[[255,68,96],[255,198,48],[64,255,128],[48,224,255],[196,88,255],[255,92,198]];return Se[(le+_)%Se.length]}return J==="jp3"?[[255,56,72],[255,220,72],[56,232,255]][(le+_)%3]:J==="jp2"?(le+_)%2===0?[208,84,255]:[255,224,88]:J==="jp1"?[255,226,92]:J==="medium"?[[56,228,255],[255,86,188],[76,255,126],[255,218,72]][(le+_)%4]:J==="small"?(le+_)%2===0?[I,q,Z]:[255,234,148]:[255,214,108]},ae=(le,Se,Re,xe,ge)=>{let[ie,ye,pe]=ge,we=l.createRadialGradient(le,Se,2,le,Se,Re);we.addColorStop(0,`rgba(255, 254, 240, ${xe.toFixed(3)})`),we.addColorStop(.45,`rgba(${ie}, ${ye}, ${pe}, ${(xe*.65).toFixed(3)})`),we.addColorStop(1,`rgba(${ie}, ${ye}, ${pe}, 0)`),l.fillStyle=we,l.beginPath(),l.arc(le,Se,Re,0,Math.PI*2),l.fill()},ue=J!=="idle";[19,71,124,176,228,281,333,384,435,488,540,592,645,697,749].forEach((le,Se)=>{if(ue||(Se+_)%2===0){let Re=ue?(Se+_)%2===0?.82:.34:.42;ae(le,15,ue?28:22,Re,ce(Se))}}),[[38,224],[91,234],[139,216],[190,234],[242,222],[292,240],[344,220],[384,190],[426,220],[476,240],[526,222],[578,234],[629,216],[677,234],[730,224]].forEach(([le,Se],Re)=>{if(ue||(Re+_)%2===1){let xe=ue?(Re+_)%2===1?.78:.3:.36;ae(le,Se,ue?30:24,xe,ce(Re+2))}}),l.restore(),c.needsUpdate=!0}function De(m,_,b,N){let y=b.miniGame||{mode:"none"};m.save(),It(m,$.x,$.y,$.w,$.h,8),m.clip();let d=m.createLinearGradient($.x,$.y,$.x,$.y+$.h);_?(d.addColorStop(0,"#140810"),d.addColorStop(.6,"#18080c"),d.addColorStop(1,"#160c04")):(d.addColorStop(0,"#6a1220"),d.addColorStop(.45,"#861420"),d.addColorStop(.76,"#6e1018"),d.addColorStop(1,"#964e10")),m.fillStyle=d,m.fillRect($.x,$.y,$.w,$.h),y.mode==="mary"?Ge(m,_,b,N):y.mode==="stack"?ke(m,_,b,N):y.mode==="hats"?St(m,_,b,N):Ee(m,_,b,N),tt(m,_,b,N),gt(m,_,b),_||(m.fillStyle="rgba(255, 255, 255, 0.04)",m.beginPath(),m.moveTo($.x+64,$.y),m.lineTo($.x+168,$.y),m.lineTo($.x-16,$.y+$.h),m.lineTo($.x-108,$.y+$.h),m.closePath(),m.fill()),m.restore()}function Ee(m,_,b,N){let y=b.slot,d=y.winLines||[],P=new Set(d.map(ae=>ae.lineId)),W=.55+.45*Math.sin(N*.018);m.save(),It(m,Le,ze,Te,qe,6),m.clip(),_?(m.fillStyle="#1b1d22",m.fillRect(Le,ze,Te,qe)):m.drawImage(Mt,Le,ze,Te,qe);let G=vo.length,X=6,ne=5,Y=Dt-X*2,J=Ze-ne*2,te=Math.min(Y,J)*.9;for(let ae=0;ae<3;ae++){let ue=Le+ae*Dt,ve=!!y.reelStopped[ae],We=y.reelPos[ae],le=Math.floor(We);for(let Se=0;Se<3;Se++){let Re=ue+X,xe=ze+Se*Ze+ne,ge=ve&&y.targetGrid?(y.targetGrid[Se][ae]%G+G)%G:((le+Se*3+ae)%G+G)%G,ie=U[vo[ge]],ye=ve?1:Math.max(.24,Math.abs(Math.cos(N*.011+ae*1.15+Se*.65)));if(m.save(),m.translate(Re+Y*.5,xe+J*.5),m.scale(ye,1),It(m,-Y*.5,-J*.5,Y,J,10),_)m.fillStyle=ve?"rgba(54, 24, 34, 0.35)":"rgba(92, 46, 20, 0.45)",m.fill(),m.strokeStyle=ve?"rgba(244, 200, 100, 0.25)":"rgba(255, 224, 120, 0.65)",m.lineWidth=2,m.stroke();else{let pe=m.createLinearGradient(0,-J*.5,0,J*.5);ve?(pe.addColorStop(0,"rgba(255, 252, 244, 0.96)"),pe.addColorStop(1,"rgba(242, 232, 224, 0.94)")):(pe.addColorStop(0,"rgba(255, 238, 198, 0.95)"),pe.addColorStop(1,"rgba(246, 204, 134, 0.92)")),m.fillStyle=pe,m.fill(),m.strokeStyle=ve?"rgba(220, 174, 88, 0.85)":"#ffe47a",m.lineWidth=ve?2.2:3,m.stroke()}ie&&(m.globalAlpha=_?.28:1,m.drawImage(ie,-te*.5,-te*.5,te,te),m.globalAlpha=1),m.restore()}}if(y.winFlash>.05&&d.length>0){let ae=(ue,ve)=>[Le+(ve+.5)*Dt,ze+(ue+.5)*Ze];for(let ue of d){let ve=ue.lineId==="diag1"||ue.lineId==="diag2",We=ve?"#48ff78":"#ffe248";for(let[Re,xe]of ue.cells)m.save(),m.fillStyle=ve?`rgba(72, 255, 120, ${(.22*W).toFixed(3)})`:`rgba(255, 224, 72, ${(.24*W).toFixed(3)})`,m.fillRect(Le+xe*Dt+3,ze+Re*Ze+3,Dt-6,Ze-6),m.strokeStyle=We,m.lineWidth=4,m.strokeRect(Le+xe*Dt+4,ze+Re*Ze+4,Dt-8,Ze-8),m.restore();let le=ae(ue.cells[0][0],ue.cells[0][1]),Se=ae(ue.cells[2][0],ue.cells[2][1]);m.save(),m.shadowColor=We,m.shadowBlur=14,m.strokeStyle=We,m.lineWidth=7,m.lineCap="round",m.beginPath(),m.moveTo(le[0],le[1]),m.lineTo(Se[0],Se[1]),m.stroke(),m.strokeStyle="#ffffff",m.lineWidth=2.6,m.stroke(),m.restore()}y.isAllWin&&(m.save(),m.fillStyle="rgba(20, 8, 24, 0.82)",It(m,Le+46,ze+qe*.5-38,Te-92,76,12),m.fill(),m.strokeStyle="#ffe868",m.lineWidth=4.5,m.stroke(),m.font='900 36px "Arial Black", "Segoe UI", Arial, sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="#fff07c",m.fillText("MEGA FULL BOARD!",Le+Te*.5,ze+qe*.5+1,Te-110),m.restore())}m.restore(),m.strokeStyle=_?"rgba(255, 210, 100, 0.35)":"#f2c864",m.lineWidth=3.2,It(m,Le,ze,Te,qe,6),m.stroke();let I=$.x+13,q=$.x+_e-13;for(let ae=0;ae<3;ae++){let ue=ze+(ae+.5)*Ze,ve=P.has(`row${ae}`);ft(m,I,ue,10.5,ve,!1,_),ft(m,q,ue,10.5,ve,!1,_)}let Z=P.has("diag1"),ce=P.has("diag2");ft(m,I,ze+7,10,Z,!0,_),ft(m,q,ze+qe-7,10,Z,!0,_),ft(m,q,ze+7,10,ce,!0,_),ft(m,I,ze+qe-7,10,ce,!0,_)}function Ge(m,_,b,N){let y=b.miniGame,d=$.x+10,P=oe+6,W=_e-16,G=fe-12,X=W/4,ne=G/4,Y=((y.maryIndex||0)%12+12)%12,J=(Y+11)%12;m.fillStyle=_?"#0e0a1a":"#1b1036",It(m,d,P,W,G,8),m.fill(),bo.forEach((ue,ve)=>{let We=d+ue.col*X+3,le=P+ue.row*ne+3,Se=X-6,Re=ne-6,xe=ve===Y,ge=ve===J&&y.maryPhase==="running",ie=ue.type==="out";m.save(),It(m,We,le,Se,Re,7),xe?(m.shadowColor=ie?"#ff384c":"#ffe858",m.shadowBlur=18,m.fillStyle=ie?"#d81e30":"#ffd838"):ge?m.fillStyle=_?"rgba(255, 206, 80, 0.35)":"#5c3c14":m.fillStyle=_?ie?"#2c0a12":"#141428":ie?"#64101c":ue.type==="jackpot"?"#4a186e":"#282452",m.fill(),m.strokeStyle=xe?"#ffffff":ie?"#ff5c6c":"#e2b858",m.lineWidth=xe?3.5:1.6,m.stroke();let ye=U[ue.id];if(ye){let we=Math.min(Se,Re)*.68;m.globalAlpha=_?xe?.95:.38:1,m.drawImage(ye,We+(Se-we)*.5,le+2,we,we),m.globalAlpha=1}let pe=ue.type==="item"?`${Math.floor(b.fruitScores[ue.itemIdx]||20)}`:ue.title;m.font='900 15px "Arial Black", "Microsoft YaHei", sans-serif',m.textAlign="center",m.textBaseline="bottom",m.fillStyle=xe?"#1e0e04":ie?"#ff98a4":"#ffe892",m.fillText(pe,We+Se*.5,le+Re-2),m.restore()});let te=d+X+8,I=P+ne+8,q=X*2-16,Z=ne*2-16;m.save(),It(m,te,I,q,Z,10),m.fillStyle=_?"#160c24":"#2a1242",m.fill(),m.strokeStyle="#ffd85c",m.lineWidth=3,m.stroke(),m.textAlign="center",m.textBaseline="middle",m.font='900 24px "Arial Black", "Segoe UI", Arial, sans-serif',m.fillStyle="#ffe878",m.fillText("MAGIC WHEEL",te+q*.5,I+28,q-16),m.font='900 38px "Arial Black", Impact, sans-serif',m.fillStyle="#ffffff",m.fillText(`+${Math.floor(y.maryTotalWin||0)}`,te+q*.5,I+Z*.53);let ce=Math.sin(N*.014)>0;m.font='700 16px "Segoe UI", Arial, sans-serif',m.fillStyle=y.maryPhase==="running"?ce?"#78f4ff":"#ffd878":"#98ff9c";let ae=y.maryPhase==="running"?"Tap Screen / LOCK to Stop!":y.maryLastMsg||"Settling Coins...";m.fillText(ae,te+q*.5,I+Z-20,q-14),m.restore()}function ke(m,_,b,N){let y=b.miniGame,d=y.stackCounts||[0,0,0,0,0,0,0,0],P=$.x+10,W=oe+6,G=_e-16,X=fe-12;m.save(),It(m,P,W,G,X,8),m.fillStyle=_?"#0a141c":"#102436",m.fill(),m.strokeStyle="#52e4ff",m.lineWidth=2.6,m.stroke(),m.fillStyle=_?"#102030":"#183854",m.fillRect(P+2,W+2,G-4,38),m.textBaseline="middle",m.font='800 18px "Segoe UI", Arial, sans-serif',m.textAlign="left",m.fillStyle="#ffe878",m.fillText(`COIN STACK \xB7 ${Math.ceil(y.stackTimer||0)}s`,P+14,W+21),m.textAlign="center",m.fillStyle="#78f4ff",m.fillText(`FREE: ${y.stackFreeCoins||0}`,P+G*.54,W+21),m.textAlign="right",m.fillStyle="#88ff92",m.fillText(`EST +${Math.floor(y.stackPreviewWin||0)}`,P+G-14,W+21);let ne=54,Y=P+ne,J=W+46,te=G-ne-12,I=X-84,q=te/8,Z=I/6,ce=["#40d8ff","#48f088","#d2f648","#ffbe38","#ff6448","#ff48d8"];for(let ve=0;ve<6;ve++){let We=J+(5-ve)*Z;m.font='900 15px "Arial Black", sans-serif',m.textAlign="right",m.textBaseline="middle",m.fillStyle=ce[ve],m.fillText(`\xD7${dd[ve]}`,Y-6,We+Z*.5),m.strokeStyle="rgba(140, 210, 255, 0.14)",m.lineWidth=1,m.beginPath(),m.moveTo(Y,We+Z),m.lineTo(Y+te,We+Z),m.stroke()}let ae=Math.max(0,...d),ue=.65+.35*Math.sin(N*.015);for(let ve=0;ve<8;ve++){let We=Y+ve*q+4,le=q-8,Se=Math.min(6,d[ve]||0),Re=Se>0&&Se===ae;for(let ge=0;ge<6;ge++){let ie=J+(5-ge)*Z+3,ye=Z-6,pe=ge<Se;It(m,We,ie,le,ye,4),pe?(m.save(),Re&&ge===Se-1&&(m.shadowColor=ce[ge],m.shadowBlur=12*ue),m.fillStyle=ce[ge],m.globalAlpha=_?.72:1,m.fill(),m.strokeStyle="#ffffff",m.lineWidth=Re?1.8:1,m.stroke(),m.restore()):_||(m.fillStyle="rgba(255, 255, 255, 0.06)",m.fill())}let xe=H[gs[ve].id];xe&&(m.globalAlpha=_?.45:1,m.drawImage(xe,Y+ve*q+(q-30)*.5,J+I+4,30,30),m.globalAlpha=1)}m.restore()}function St(m,_,b,N){let y=b.miniGame,d=$.x+10,P=oe+6,W=_e-16,G=fe-12;m.save(),It(m,d,P,W,G,8);let X=m.createLinearGradient(d,P,d,P+G);if(_?(X.addColorStop(0,"#160824"),X.addColorStop(1,"#200a14")):(X.addColorStop(0,"#2a0e4e"),X.addColorStop(.65,"#4c1456"),X.addColorStop(1,"#681624")),m.fillStyle=X,m.fill(),m.strokeStyle="#f6c858",m.lineWidth=2.8,m.stroke(),!_)for(let Z=0;Z<3;Z++){let ce=d+W*(.2+Z*.3),ae=m.createRadialGradient(ce,P+G*.72,10,ce,P+G*.72,82);ae.addColorStop(0,"rgba(255, 236, 150, 0.36)"),ae.addColorStop(1,"rgba(255, 236, 150, 0)"),m.fillStyle=ae,m.beginPath(),m.arc(ce,P+G*.72,82,0,Math.PI*2),m.fill()}let ne=y.hatsPhase==="preview"?"Watch the Top Prize Hat!":y.hatsPhase==="shuffle"?"Shuffling... Keep Your Eyes on It!":y.hatsPhase==="pick"?"Tap a Hat (1/2/3) or Press LOCK!":y.hatsResultText||"Prize Revealed!";m.font='900 22px "Arial Black", "Segoe UI", Arial, sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="#fff098",m.fillText(ne,d+W*.5,P+28,W-24);let Y=[d+W*.2,d+W*.5,d+W*.8],J=P+G*.66,te=y.hatVisualX||[0,1,2],I=y.hatPrizes||[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],q=.5+.5*Math.sin(N*.012);for(let Z=0;Z<3;Z++){let ce=te[Z],ae=Y[0]+ce*(Y[1]-Y[0]),ue=y.hatsPicked===Z,ve=y.hatsPhase==="preview"||y.hatsPhase==="reveal"&&(ue||y.hatsRevealAll),We=ve?ue?-64:-48:y.hatsPhase==="pick"?-5*q:0,le=y.hatsPhase==="shuffle"?-Math.abs(Math.sin(ce*Math.PI))*20:0;if(m.fillStyle=_?"rgba(255, 200, 80, 0.22)":"rgba(20, 6, 26, 0.55)",m.beginPath(),m.ellipse(ae,J+28,56,14,0,0,Math.PI*2),m.fill(),ve){let Re=I[Z];m.save(),It(m,ae-52,J-14,104,42,8),m.fillStyle=Re.big?"#ff4080":"#1c5488",m.fill(),m.strokeStyle=Re.big?"#fff068":"#78e8ff",m.lineWidth=3,m.stroke(),m.font='900 22px "Arial Black", "Microsoft YaHei", sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="#ffffff",m.fillText(Re.label,ae,J+8),m.restore()}m.save(),m.translate(ae,J+We+le),ue&&y.hatsPhase==="reveal"&&m.rotate(-.18),y.hatsPhase==="pick"&&(m.shadowColor="#ffd864",m.shadowBlur=10+10*q);let Se=m.createLinearGradient(-38,-48,38,16);Se.addColorStop(0,"#c848f8"),Se.addColorStop(.45,"#7e1eb8"),Se.addColorStop(1,"#360a5c"),m.fillStyle=_?"#3a145c":Se,m.strokeStyle="#ffe278",m.lineWidth=3,m.beginPath(),m.moveTo(-30,-46),m.quadraticCurveTo(0,-52,30,-46),m.lineTo(36,14),m.lineTo(-36,14),m.closePath(),m.fill(),m.stroke(),m.fillStyle="#f2b824",m.fillRect(-34,-4,68,12),ra(m,0,-26,12,5.5,"#fff078"),m.fillStyle=_?"#4a1c74":"#9628d4",m.beginPath(),m.ellipse(0,14,52,12,0,0,Math.PI*2),m.fill(),m.stroke(),m.restore(),y.hatsPhase==="pick"&&(m.font='900 22px "Arial Black", sans-serif',m.textAlign="center",m.textBaseline="middle",m.fillStyle="#ffe878",m.fillText(`${Z+1}`,Y[Z],J+56))}m.restore()}function tt(m,_,b,N){var Re,xe,ge;let y=Ie,d=oe+6,P=st,W=fe-12,G=ie=>String(Math.max(0,Math.min(999999,Math.floor(ie)))),X=[{label:"COINS",val:G(b.balance),glow:(b.balance||0)<=10},{label:"SCORE",val:G(b.totalWon),glow:b.slot.winFlash>.1},{label:"WIN",val:G(b.lastWinCoins||0),glow:(b.lastWinCoins||0)>0&&b.slot.winFlash>.1}],ne=Math.round(W*.182),Y=Math.round(W*.022);X.forEach((ie,ye)=>{let pe=d+ye*(ne+Y);m.save(),It(m,y,pe,P,ne,10);let we=m.createLinearGradient(y,pe,y,pe+ne);_?(we.addColorStop(0,"#0c2838"),we.addColorStop(1,"#081826")):(we.addColorStop(0,"#72f0ff"),we.addColorStop(.45,"#3ec8ec"),we.addColorStop(1,"#1e90c0")),m.fillStyle=we,m.fill(),m.strokeStyle=ie.glow?"#fff278":"#ffe074",m.lineWidth=3,m.stroke(),m.textAlign="center",m.textBaseline="middle",m.lineJoin="round",m.lineCap="round",m.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',m.strokeStyle="#062038",m.lineWidth=5.6,m.strokeText(ie.label,y+P*.5,pe+ne*.27,P-12),m.fillStyle=_?"#b8f4ff":"#fffad4",m.fillText(ie.label,y+P*.5,pe+ne*.27,P-12),m.font='900 40px "Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif',m.strokeStyle="#0a1c2c",m.lineWidth=7.4,m.strokeText(ie.val,y+P*.5,pe+ne*.72,P-10),m.fillStyle=ie.glow?"#fff480":"#ffffff",m.fillText(ie.val,y+P*.5,pe+ne*.72,P-10),m.restore()});let J=d+3*(ne+Y)+8,te=(b.mysteryFlash||0)>.05||b.miniGame&&b.miniGame.mode!=="none";m.save(),m.lineJoin="round",m.lineCap="round",m.font='900 23px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',m.textAlign="center",m.textBaseline="middle",m.strokeStyle="#240808",m.lineWidth=5.4,m.strokeText(te?"BONUS":"MYSTERY",y+P*.5,J+13,P-8),m.fillStyle=te?"#ffe868":"#ff8c78",m.fillText(te?"BONUS":"MYSTERY",y+P*.5,J+13,P-8);let I=Math.round(P*.8),q=Math.round(W*.175),Z=y+(P-I)*.5,ce=J+29;if(It(m,Z,ce,I,q,9),m.fillStyle=_?te?"#342408":"#181410":"#fcf8ec",m.fill(),m.strokeStyle=te?"#fff278":"#e4a628",m.lineWidth=3.8,m.stroke(),!_){m.fillStyle="rgba(40, 32, 24, 0.28)";for(let ie=ce+8;ie<ce+q-5;ie+=8)m.fillRect(Z+5,ie,I-10,2.2)}let ae=((Re=b.miniGame)==null?void 0:Re.mode)==="mary"?"WHEEL":((xe=b.miniGame)==null?void 0:xe.mode)==="stack"?"STACK":((ge=b.miniGame)==null?void 0:ge.mode)==="hats"?"HATS":"?";m.font=ae==="?"?'900 70px "Arial Rounded MT Bold", Arial, sans-serif':'900 28px "Arial Black", Arial, sans-serif',m.strokeStyle="#3a1a04",m.lineWidth=7.4,m.strokeText(ae,Z+I*.5,ce+q*.54,I-10),m.fillStyle=te?"#fff468":"#ffa814",m.fillText(ae,Z+I*.5,ce+q*.54,I-10),m.restore();let ue=d+W-62;m.save(),m.lineJoin="round",m.lineCap="round",m.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',m.textAlign="center",m.textBaseline="middle",m.strokeStyle="#2a1004",m.lineWidth=5.4;let ve=b.pendingSpins||0,We=ve>4?`SPINS x${ve}`:"SPINS";m.strokeText(We,y+P*.5,ue+11,P-8),m.fillStyle="#ffe878",m.fillText(We,y+P*.5,ue+11,P-8),It(m,y+4,ue+28,P-8,34,16),m.fillStyle=_?"#0e283c":"#2ea6dc",m.fill(),m.strokeStyle="#ffde74",m.lineWidth=2.6,m.stroke();let le=Math.min(4,ve),Se=.72+.28*Math.sin(N*.015);for(let ie=0;ie<4;ie++){let ye=y+26+ie*((P-52)/3),pe=ue+45,we=ie<le||ve===0&&ie<2;m.beginPath(),m.arc(ye,pe,11,0,Math.PI*2),ie<le?(m.shadowColor="#ff50c8",m.shadowBlur=12*Se,m.fillStyle="#ff6ae0",m.fill(),m.strokeStyle="#ffffff",m.lineWidth=2.2,m.stroke()):_||(m.fillStyle=we?"#d854b8":"#24669c",m.fill(),m.strokeStyle="#d4eaff",m.lineWidth=1.8,m.stroke())}m.restore()}function gt(m,_,b){let N=$.y+$.h-de+2,y=de-6,d=($.w-14)/8;for(let P=0;P<8;P++){let W=$.x+7+P*d,G=d-4,X=Math.floor(b.fruitScores[P]||0),ne=b.fruitScoreFlash[P]||0,Y=gs[P];m.save(),It(m,W,N,G,y,8);let J=m.createLinearGradient(W,N,W,N+y);_?(J.addColorStop(0,ne>.1?"#3a4e18":"#241408"),J.addColorStop(1,"#140a04")):ne>.1?(J.addColorStop(0,"#fff280"),J.addColorStop(1,"#e69818")):(J.addColorStop(0,"#f2981c"),J.addColorStop(.55,"#c25216"),J.addColorStop(1,"#842410")),m.fillStyle=J,m.fill(),m.strokeStyle=ne>.1?"#ffffff":"#ffe478",m.lineWidth=ne>.1?3.5:2.6,m.stroke();let te=H[Y.id];if(te){m.save(),It(m,W+2,N+2,G-4,y-4,6),m.clip();let q=Math.min(G*.94,y*.72);m.globalAlpha=_?.36:1,m.drawImage(te,W+(G-q)*.5,N+y-q*.88,q,q),m.globalAlpha=1,m.restore()}let I=Math.round(y*.42);It(m,W+4,N+4,G-8,I,6),m.fillStyle=_?"#281608":"#e87c14",m.fill(),m.strokeStyle="#ffdc70",m.lineWidth=1.8,m.stroke(),m.lineJoin="round",m.lineCap="round",m.font='900 46px "Arial Rounded MT Bold", "YouYuan", "Trebuchet MS", sans-serif',m.textAlign="center",m.textBaseline="middle",m.strokeStyle="#140a04",m.lineWidth=8.2,m.strokeText(String(X),W+G*.5,N+4+I*.53),m.fillStyle=ne>.1?"#ffffff":X>=85?"#ffe858":"#8ef4ff",m.fillText(String(X),W+G*.5,N+4+I*.53),m.restore()}}let vt="",Lt="",V="",qt="",yt=0;function Nt(m){let _=m.slot,b=m.miniGame||{mode:"none"},N=_.phase!=="idle"||b.mode&&b.mode!=="none"||(m.mysteryFlash||0)>.05,y=performance.now(),d=(m.bonusCardFlash||0)>.08,P=m.ambientTier||"idle",G=Math.floor(y/(P==="all"||P==="jp3"?85:P!=="idle"||d?120:360))%6,X=`${G}|${P}|${m.ambientColorHex||0}|${d?1:0}|${m.muted?1:0}|${m.showRules?1:0}|${m.showSupplyModal?1:0}|${m.wiperLocked?1:0}|${b.mode}|${Math.ceil(b.stackTimer||0)}|${b.stackFreeCoins||0}|${Math.floor(b.maryTotalWin||0)}|${b.maryRound||0}|${Math.floor(m.jp1)}|${Math.floor(m.jp2)}|${Math.floor(m.jp3)}|${Math.floor(m.allPool)}|${m.pendingSpins}`;X!==Lt&&(Lt=X,Me(m,G));let ne=m.supply||{},Y=`${Math.floor(m.balance)}|${Math.floor(m.totalWon)}|${m.balance<ht.ENERGY_CAP?ne.energyNextSec||0:-1}`;Y!==qt&&(qt=Y,D(m));let J=m.showRankModal&&m.rankTab==="friends"&&isWeChat?Math.floor(y/220):0,te=`${(m.splashTimer||0)>0?1:0}|${m.showAgeModal?1:0}|${m.showSettingsModal?1:0}|${m.bgmEnabled?1:0}|${m.sfxEnabled?1:0}|${m.muted?1:0}|${m.wiperLocked?1:0}|${m.showRankModal?1:0}|${m.rankTab||""}|${m.rankOpenCount||0}|${J}|${m.showRules?1:0}|${m.showSupplyModal?1:0}|${m.toastMsg||""}|${Math.floor(m.balance)}|${Math.floor(m.totalWon)}|${Math.floor(m.bigWinCount||0)}|${ne.energyNextSec||0}|${ne.adSimRemain||0}|${ne.dailyAdCount||0}|${ne.dailyReliefCount||0}|${ne.lastSignInDate||""}|${ne.statusMsg||""}`;if(te!==V&&(V=te,S(m)),N&&y-yt<32)return;let I=m.fruitScores.map((Z,ce)=>`${Math.floor(Z)}${m.fruitScoreFlash[ce]>.1?"!":""}`).join(","),q=N?`LIVE_${Math.floor(y/32)}_${j}`:`${j}|${Math.floor(m.balance)}|${Math.floor(m.totalWon)}|${Math.floor(m.lastWinCoins||0)}|${m.pendingSpins}|${I}`;q!==vt&&(vt=q,N&&(yt=y),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,e),De(i,!1,m,y),s.needsUpdate=!0)}return{screenTexture:s,backboardTexture:a,backboardEmissiveTex:r,topHudTexture:c,rulesTexture:f,supplyTexture:x,balanceBadgeTexture:A,cursorIdleTexA:L,cursorIdleTexB:v,cursorFlashTex:E,popupTextures:z,render:Nt}}var Ws,aa,cS,hS,c0,h0,zn,vo,gs,bo,dd,uS,dS,fS,pS,tn,fd,To=ni(()=>{Qi();Bs();So();_o();Ws={x:618,y:174,w:136,h:50};aa=[{id:"m8",name:"Master \xB7 Grand Magician",shortName:"Grand Magician",unlockTitle:"Grand Magician",titleColor:"#ff7ae2",rewardCoins:3880,score:88e3,badge:"S+",color:"#e63c6e"},{id:"m7",name:"Master \xB7 Legend Pusher",shortName:"Legend Pusher",unlockTitle:"Legend Pusher",titleColor:"#ffa74a",rewardCoins:2200,score:38e3,badge:"S",color:"#ea8622"},{id:"m6",name:"Master \xB7 Diamond Ace",shortName:"Diamond Ace",unlockTitle:"Diamond Ace",titleColor:"#6ad8ff",rewardCoins:1500,score:18e3,badge:"A+",color:"#2ca2e8"},{id:"m5",name:"Master \xB7 Gold Striker",shortName:"Gold Striker",unlockTitle:"Gold Striker",titleColor:"#ffe066",rewardCoins:1e3,score:8e3,badge:"A",color:"#d6a428"},{id:"m4",name:"Master \xB7 Emerald Pro",shortName:"Emerald Pro",unlockTitle:"Emerald Pro",titleColor:"#62f2a2",rewardCoins:600,score:3500,badge:"B+",color:"#2db86c"},{id:"m3",name:"Master \xB7 Silver Ace",shortName:"Silver Ace",unlockTitle:"Silver Ace",titleColor:"#dce8fa",rewardCoins:400,score:1500,badge:"B",color:"#7e94b8"},{id:"m2",name:"Master \xB7 Bronze Star",shortName:"Bronze Star",unlockTitle:"Bronze Star",titleColor:"#eba56c",rewardCoins:250,score:500,badge:"C",color:"#b8703b"},{id:"m1",name:"Trial \xB7 Rising Spark",shortName:"Rising Spark",unlockTitle:"Rising Spark",titleColor:"#8cd8ff",rewardCoins:150,score:150,badge:"D",color:"#5889ab"}];cS=960,hS=662,c0=768,h0=260,zn={x:144,y:350,w:480,h:331},vo=["FAN","HAT","BOX","ORB","GEM","UMBRELLA","POT","CUPS","MAGICIAN"],gs=[{id:"FAN",label:"Orange",scoreIdx:0,glow:"#ff9638",rgb:[255,150,56]},{id:"HAT",label:"Apple",scoreIdx:1,glow:"#ff4858",rgb:[255,72,88]},{id:"BOX",label:"Blueberry",scoreIdx:2,glow:"#3ec4ff",rgb:[62,196,255]},{id:"ORB",label:"Watermelon",scoreIdx:3,glow:"#44ee72",rgb:[68,238,114]},{id:"GEM",label:"Grape",scoreIdx:4,glow:"#be64ff",rgb:[190,100,255]},{id:"UMBRELLA",label:"Peach",scoreIdx:5,glow:"#ff5eb8",rgb:[255,94,184]},{id:"POT",label:"Cherry",scoreIdx:6,glow:"#ff5260",rgb:[255,82,96]},{id:"CUPS",label:"Lemon",scoreIdx:7,glow:"#ffdc48",rgb:[255,220,72]}],bo=[{type:"item",itemIdx:0,id:"FAN",title:"Orange",col:0,row:0},{type:"item",itemIdx:1,id:"HAT",title:"Apple",col:1,row:0},{type:"item",itemIdx:2,id:"BOX",title:"Blueberry",col:2,row:0},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:3,row:0},{type:"item",itemIdx:3,id:"ORB",title:"Watermelon",col:3,row:1},{type:"bonus",itemIdx:-1,id:"X2",title:"x2",col:3,row:2},{type:"item",itemIdx:4,id:"GEM",title:"Grape",col:3,row:3},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:2,row:3},{type:"item",itemIdx:5,id:"UMBRELLA",title:"Peach",col:1,row:3},{type:"item",itemIdx:6,id:"POT",title:"Cherry",col:0,row:3},{type:"jackpot",itemIdx:-1,id:"MAGICIAN",title:"MAGIC",col:0,row:2},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:0,row:1}],dd=[1,2,4,8,15,30],uS=[-1.0349,-.7393,-.4436,-.1479,.1479,.4436,.7393,1.0396],dS=.104,fS=.296,pS=2.28,tn={width:2.64,height:3.4,bottomY:.22,topY:3.62,z:0,coinPlaneZ:.06,chutes:{left:{x:-.4529,y:3.62},right:{x:.4529,y:3.62}},wipers:{leftPivot:{x:-.5456,y:3.2731},rightPivot:{x:.5456,y:3.2731},armLen:.36},wheel:{centerY:2.2385,width:2.192,height:1.507},bonusRail:{y:1.216,xMin:-.74,xMax:.74,halfW:.17},channels:{y:.7373,radius:dS,totalWidth:pS,xs:uS,halfSpacing:fS*.5}},fd={topHudHeightNorm:204/1376,topButtons:{mute:{u0:.01,u1:.19,v0:0,v1:.11},rules:{u0:.2,u1:.39,v0:0,v1:.11},reset:{u0:.4,u1:.59,v0:0,v1:.11},swing:{u0:.8,u1:.99,v0:0,v1:.11}},chutes:tn.chutes,wipers:tn.wipers,bonusRail:tn.bonusRail,channels:tn.channels}});function pd(n,e={}){var B,O,H,F,j,ee,$;let t=e.textureWidth||256,i=e.textureHeight||128,s=(B=e.clipBias)!=null?B:.002,a=new mt((O=e.steelTint)!=null?O:14081768),r=new mt((H=e.baseSteelCol)!=null?H:3883596),o=(F=e.reflectivity)!=null?F:.84,l=(j=e.brushedStrength)!=null?j:.0025,c=(ee=e.topShadowStrength)!=null?ee:.42,u=($=e.sideBias)!=null?$:0,p=new $n(t,i,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),f=new jt,g=new bi({uniforms:{tDiffuse:{value:p.texture},textureMatrix:{value:f},uSteelTint:{value:a},uBaseSteel:{value:r},uReflectivity:{value:o},uBrushed:{value:l},uTopShadow:{value:c},uSideBias:{value:u}},vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vReflectUv;
      varying vec2 vLocalUv;
      void main() {
        vLocalUv = uv;
        vReflectUv = textureMatrix * vec4( position, 1.0 );
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec3 uSteelTint;
      uniform vec3 uBaseSteel;
      uniform float uReflectivity;
      uniform float uBrushed;
      uniform float uTopShadow;
      uniform float uSideBias;
      varying vec4 vReflectUv;
      varying vec2 vLocalUv;

      void main() {
        vec2 pUv = vReflectUv.xy / max(0.0001, vReflectUv.w);
        // 304 \u7CBE\u629B\u955C\u9762\u4E0D\u9508\u94A2\u6781\u5FAE\u7EC6\u6A2A\u5411\u62C9\u4E1D\u67D4\u5316\u91C7\u6837\uFF08\u4FDD\u7559\u6BCF\u4E00\u679A\u52A8\u6001\u786C\u5E01\u6E05\u6670\u955C\u50CF\uFF0C\u540C\u65F6\u62E5\u6709\u771F\u4E0D\u9508\u94A2\u8D28\u611F\uFF01\uFF09
        float brushLine = sin(vLocalUv.y * 190.0) * 0.5 + 0.5;
        vec2 du = vec2(uBrushed, 0.0);
        vec3 refC = texture2D(tDiffuse, clamp(pUv, 0.002, 0.998)).rgb * 0.56
                  + texture2D(tDiffuse, clamp(pUv + du, 0.002, 0.998)).rgb * 0.22
                  + texture2D(tDiffuse, clamp(pUv - du, 0.002, 0.998)).rgb * 0.22;

        // \u5B9E\u65F6\u53CD\u5C04\u573A\u666F\u80CC\u666F\u6781\u6697\u533A\uFF08\u7A7A\u767D\u5929\u9876/\u7A7A\u8154\uFF09\u5E73\u6ED1\u56DE\u9000\u5230\u771F\u5B9E 304 \u955C\u9762\u51B7\u94F6\u91D1\u5C5E\u6E10\u53D8\u5E95\uFF0C\u7EDD\u4E0D\u53D1\u6B7B\u9ED1\uFF01
        float refLum = dot(refC, vec3(0.299, 0.587, 0.114));
        float metalGrad = 0.72 + 0.34 * sin(vLocalUv.y * 3.14159) + 0.16 * sin((vLocalUv.x + vLocalUv.y * 0.65) * 4.2);
        vec3 steelBase = uBaseSteel * metalGrad;
        // \u659C\u5411\u9AD8\u629B\u5149\u51B7\u94F6\u9AD8\u5149\u6761\u5E26\uFF08\u6A21\u62DF\u771F\u5B9E 304 \u4E0D\u9508\u94A2\u677F\u9762\u73AF\u5883\u63A0\u5C04\u9AD8\u5149\uFF09
        float sheenPos = uSideBias < 0.0 ? (vLocalUv.x * 0.7 + vLocalUv.y * 0.4) : ((1.0 - vLocalUv.x) * 0.7 + vLocalUv.y * 0.4);
        float sheen = exp(-pow((sheenPos - 0.52) / 0.16, 2.0)) * 0.22
                    + exp(-pow((sheenPos - 0.84) / 0.10, 2.0)) * 0.14;
        steelBase += vec3(0.86, 0.90, 0.96) * sheen;

        // \u5F53\u771F\u5B9E\u786C\u5E01\u5012\u5F71\u51FA\u73B0\u65F6\u6E05\u6670\u9AD8\u4EAE\u5448\u73B0\uFF0C\u7A7A\u80CC\u666F\u533A\u67D4\u548C\u878D\u4E8E 304 \u51B7\u94F6\u955C\u9762\uFF01
        float coinMask = smoothstep(0.03, 0.18, refLum);
        vec3 tintedRef = refC * uSteelTint * 1.18;
        vec3 col = mix(steelBase, mix(steelBase * 0.32, tintedRef, uReflectivity), coinMask * 0.92 + 0.08);

        // \u5FAE\u7C73\u6A2A\u5411\u7CBE\u629B\u62C9\u4E1D\u5149\u6CFD\u4E0E\u9876\u90E8\u4E0A\u6CBF\u538B\u8FB9\u9634\u5F71
        col *= (0.96 + 0.06 * brushLine);
        float topShade = mix(1.0 - uTopShadow, 1.0, smoothstep(0.0, 0.24, 1.0 - vLocalUv.y));
        float botEdge = mix(0.82, 1.0, smoothstep(0.0, 0.08, vLocalUv.y));
        col *= topShade * botEdge;

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:Gi}),M=new je(n,g),h=new fi,x=new Q,S=new Q,R=new Q,w=new jt,A=new Q(0,0,-1),D=new dn,L=new Q,v=new Q,E=new dn,z=new Dn;function U(de,oe,fe,_e=[]){if(M.updateMatrixWorld(!0),S.setFromMatrixPosition(M.matrixWorld),R.setFromMatrixPosition(fe.matrixWorld),w.extractRotation(M.matrixWorld),x.set(0,0,1).applyMatrix4(w).normalize(),L.subVectors(S,R),L.dot(x)>0)return;L.reflect(x).negate(),L.add(S),w.extractRotation(fe.matrixWorld),A.set(0,0,-1).applyMatrix4(w).add(R),v.subVectors(S,A),v.reflect(x).negate(),v.add(S),z.position.copy(L),z.up.set(0,1,0).applyMatrix4(w).reflect(x),z.lookAt(v),z.far=fe.far,z.near=fe.near,z.fov=fe.fov,z.aspect=fe.aspect,z.updateMatrixWorld(),z.projectionMatrix.copy(fe.projectionMatrix),f.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.multiply(z.projectionMatrix),f.multiply(z.matrixWorldInverse),f.multiply(M.matrixWorld),h.setFromNormalAndCoplanarPoint(x,S),h.applyMatrix4(z.matrixWorldInverse),D.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let Ie=z.projectionMatrix;E.x=(Math.sign(D.x)+Ie.elements[8])/Ie.elements[0],E.y=(Math.sign(D.y)+Ie.elements[9])/Ie.elements[5],E.z=-1,E.w=(1+Ie.elements[10])/Ie.elements[14],D.multiplyScalar(2/D.dot(E)),Ie.elements[2]=D.x,Ie.elements[6]=D.y,Ie.elements[10]=D.z+1-s,Ie.elements[14]=D.w;let st=de.getRenderTarget(),he=de.getScissorTest(),Ae=de.toneMapping,Le=de.toneMappingExposure,ze=[];M.visible=!1;for(let Te=0;Te<_e.length;Te++){let qe=_e[Te];qe&&(ze.push([qe,qe.visible]),qe.visible=!1)}de.setScissorTest(!1),de.setRenderTarget(p),de.setViewport(0,0,t,i),de.toneMapping=Fs,de.toneMappingExposure=1.18,de.setClearColor(0,0),de.clear(!0,!0,!1),de.render(oe,z),M.visible=!0;for(let Te=0;Te<ze.length;Te++)ze[Te][0].visible=ze[Te][1];de.toneMapping=Ae,de.toneMappingExposure=Le,de.setRenderTarget(st),de.setScissorTest(he)}return{mesh:M,updateMirror:U,renderTarget:p}}function f0(n,e,t,i={}){var B;let s=i.textureWidth||256,a=i.textureHeight||128,r=(B=i.clipBias)!=null?B:.002,o=new $n(s,a,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),l=new jt,c=new mt(16762980),u=new bi({uniforms:{tDiffuse:{value:o.texture},worldTextureMatrix:{value:l},uAmbientColor:{value:c},uAmbientBoost:{value:0}},vertexShader:`
      uniform mat4 worldTextureMatrix;
      varying vec4 vReflectUv;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4( position, 1.0 );
        vWorldPos = wp.xyz;
        vReflectUv = worldTextureMatrix * wp;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D tDiffuse;
      uniform vec3 uAmbientColor;
      uniform float uAmbientBoost;
      varying vec4 vReflectUv;
      varying vec3 vWorldPos;

      void main() {
        vec2 pUv = vReflectUv.xy / max(0.0001, vReflectUv.w);
        // \u8D85\u5149\u6ED1\u955C\u9762 PMMA \u6781\u8F7B\u5FAE\u6297\u952F\u9F7F\u91C7\u6837\uFF08\u6E05\u6670\u5012\u6620\u4E0A\u65B9 304 \u62A4\u7FFC\u3001\u87BA\u9489\u4E0E\u786C\u5E01\uFF01\uFF09
        vec2 eps = vec2(0.0018, 0.0018);
        vec3 refScene = texture2D(tDiffuse, clamp(pUv, 0.003, 0.997)).rgb * 0.60
                      + texture2D(tDiffuse, clamp(pUv + vec2(eps.x, 0.0), 0.003, 0.997)).rgb * 0.10
                      + texture2D(tDiffuse, clamp(pUv - vec2(eps.x, 0.0), 0.003, 0.997)).rgb * 0.10
                      + texture2D(tDiffuse, clamp(pUv + vec2(0.0, eps.y), 0.003, 0.997)).rgb * 0.10
                      + texture2D(tDiffuse, clamp(pUv - vec2(0.0, eps.y), 0.003, 0.997)).rgb * 0.10;

        float ax = abs(vWorldPos.x);
        float zNorm = clamp((vWorldPos.z + 0.05) / 1.42, 0.0, 1.0);
        // \u8BA1\u7B97\u8DDD 34\xB0 \u4E0D\u9508\u94A2\u6321\u677F\u53CD\u5305\u538B\u8FB9\u5185\u659C\u7EBF\u7684\u8FD1\u4F3C\u8DDD\u79BB\uFF0C\u7528\u4E8E\u538B\u8FB9\u63A5\u89E6\u5FAE\u6697\u5F71
        float baffleX = zNorm < 0.44 ? 0.806 : mix(0.806, 1.282, clamp((vWorldPos.z - 0.584) / 0.772, 0.0, 1.0));
        float distFromClamp = max(0.0, ax - (baffleX + 0.044));

        // \u2460 \u6DF1\u9083\u53CC\u5C42 PMMA \u5B9D\u77F3\u9152\u7EA2\u672C\u4F53\u900F\u5149\u5C42\uFF08\u5916\u6DF1\u6697\u9ED1\u7EA2\u3001\u5185\u900F\u6DF1\u5B9D\u77F3\u7EA2\uFF0C\u7EDD\u4E0D\u53D1\u7C89\u53D1\u54D1\uFF01\uFF09
        vec3 deepRuby = vec3(0.085, 0.006, 0.014);
        vec3 midRuby  = vec3(0.300, 0.020, 0.046);
        vec3 warmRuby = vec3(0.420, 0.036, 0.068);
        float innerGlow = exp(-pow(distFromClamp / 0.34, 2.0)) * (0.45 + 0.55 * (1.0 - zNorm * 0.65));
        vec3 pmmaBase = mix(deepRuby, midRuby, clamp(zNorm * 0.62 + 0.22, 0.0, 1.0));
        pmmaBase = mix(pmmaBase, warmRuby, innerGlow * 0.52);

        // \u2461 \u771F\u5B9E\u7269\u7406\u89C6\u89D2\u83F2\u6D85\u5C14\u7CFB\u6570 (\u6298\u5C04\u7387 n \u2248 1.49 PMMA \u538B\u514B\u529B\u5149\u5B66\u7279\u6027!)
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndv = clamp(V.y, 0.0, 1.0);
        float fresnel = 0.08 + 0.68 * pow(1.0 - ndv, 3.0);

        // \u2462 \u4E0A\u65B9 2\xD79 \u4FA7\u7FFC\u6696\u9EC4\u706F\u6CE1\u5728\u6C34\u5E73\u7EA2\u4E9A\u514B\u529B\u955C\u9762\u4E0A\u7684\u67D4\u548C\u865A\u50CF\u5012\u5F71\uFF08\u9760\u8FD1\u5916\u673A\u7BB1\u7ACB\u67F1\u4FA7\u771F\u5B9E\u53CD\u5C04\uFF01\uFF09
        float outerDist = abs(ax - 1.42);
        float lampBand = exp(-pow(outerDist / 0.18, 2.0)) * (0.45 + 0.55 * exp(-pow((zNorm - 0.38) / 0.48, 2.0)));
        // 3 \u9897\u5012\u6620\u6696\u706F\u6CE1\u6CE2\u7EB9\u67D4\u6591
        float bulbDots = 0.55 + 0.45 * sin(vWorldPos.z * 9.5 + 0.8);
        vec3 lampRef = mix(vec3(1.0, 0.74, 0.34), uAmbientColor, 0.35 + uAmbientBoost * 0.55)
                     * lampBand * bulbDots * (0.34 + uAmbientBoost * 0.28);

        // \u4E0A\u65B9\u7535\u73A9\u57CE\u51B7\u767D\u9876\u68DA\u4E0E\u659C\u5411\u73BB\u7483\u63A0\u5C04\u955C\u9762\u9AD8\u5149\u5E26\uFF08\u62C9\u51FA\u5982\u9ED1\u66DC\u77F3\u7EA2\u955C\u822C\u7684\u950B\u5229\u9AD8\u5149\uFF01\uFF09
        float diagPos = (vWorldPos.x > 0.0 ? (1.55 - ax) : (1.55 - ax)) * 0.85 + zNorm * 0.55;
        float glassSheen = exp(-pow((diagPos - 0.52) / 0.11, 2.0)) * 0.22
                         + exp(-pow((diagPos - 0.82) / 0.07, 2.0)) * 0.11;
        vec3 skySpec = vec3(0.95, 0.84, 0.86) * glassSheen * fresnel;

        // \u2463 \u5B9E\u65F6 3D \u62A4\u7FFC/\u652F\u67B6/\u786C\u5E01\u5012\u5F71\u6E05\u6670\u53E0\u52A0\uFF08\u771F\u5B9E\u52A8\u6001\u53CD\u5C04\uFF01\uFF09
        float refLum = dot(refScene, vec3(0.299, 0.587, 0.114));
        float objMask = smoothstep(0.015, 0.14, refLum);
        // \u955C\u9762\u5012\u5F71\u7565\u5E26\u5B9D\u77F3\u7EA2\u73BB\u7483\u5E95\u53CD\u5149\u6E17\u900F\uFF0C\u6781\u5EA6\u903C\u771F\uFF01
        vec3 tintedObjRef = refScene * mix(vec3(1.0, 0.78, 0.82), vec3(1.0, 0.96, 0.98), fresnel);

        vec3 col = pmmaBase + lampRef * fresnel + skySpec;
        col = mix(col, col * 0.38 + tintedObjRef * 1.15, objMask * clamp(fresnel * 1.25 + 0.22, 0.38, 0.78));

        // \u2464 \u7D27\u8D34 304 \u4E0D\u9508\u94A2\u53CD\u5305\u538B\u8FB9\u5916\u4FA7\u7684\u771F\u5B9E\u538B\u5408\u5FAE\u6697\u5F71 + \u524D\u7AEF\u5916\u7F18\u6DF1\u6697\u6536\u53E3
        float clampShadow = mix(0.42, 1.0, smoothstep(0.0, 0.048, distFromClamp));
        float backShadow = mix(0.58, 1.0, smoothstep(0.0, 0.12, zNorm));
        col *= clampShadow * backShadow;

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,side:Gi}),p=new je(n,u),f=new je(e,u),g=new mn;g.name="redAcrylicMirrorTops3D",g.add(p,f);let M=new fi,h=new Q(0,1,0),x=new Q(0,t,.72),S=new Q,R=new jt,w=new Q(0,0,-1),A=new dn,D=new Q,L=new Q,v=new dn,E=new Dn;function z(O,H=0){c.setHex(O||16762980),u.uniforms.uAmbientBoost.value=H}function U(O,H,F,j=[]){if(S.setFromMatrixPosition(F.matrixWorld),x.set(0,t,.72),D.subVectors(x,S),D.dot(h)>0)return;D.reflect(h).negate(),D.add(x),R.extractRotation(F.matrixWorld),w.set(0,0,-1).applyMatrix4(R).add(S),L.subVectors(x,w),L.reflect(h).negate(),L.add(x),E.position.copy(D),E.up.set(0,1,0).applyMatrix4(R).reflect(h),E.lookAt(L),E.far=F.far,E.near=F.near,E.fov=F.fov,E.aspect=F.aspect,E.updateMatrixWorld(),E.projectionMatrix.copy(F.projectionMatrix),l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(E.projectionMatrix),l.multiply(E.matrixWorldInverse),M.setFromNormalAndCoplanarPoint(h,x),M.applyMatrix4(E.matrixWorldInverse),A.set(M.normal.x,M.normal.y,M.normal.z,M.constant);let ee=E.projectionMatrix;v.x=(Math.sign(A.x)+ee.elements[8])/ee.elements[0],v.y=(Math.sign(A.y)+ee.elements[9])/ee.elements[5],v.z=-1,v.w=(1+ee.elements[10])/ee.elements[14],A.multiplyScalar(2/A.dot(v)),ee.elements[2]=A.x,ee.elements[6]=A.y,ee.elements[10]=A.z+1-r,ee.elements[14]=A.w;let $=O.getRenderTarget(),de=O.getScissorTest(),oe=O.toneMapping,fe=O.toneMappingExposure,_e=[];g.visible=!1;for(let Ie=0;Ie<j.length;Ie++){let st=j[Ie];st&&(_e.push([st,st.visible]),st.visible=!1)}O.setScissorTest(!1),O.setRenderTarget(o),O.setViewport(0,0,s,a),O.toneMapping=Fs,O.toneMappingExposure=1.15,O.setClearColor(0,0),O.clear(!0,!0,!1),O.render(H,E),g.visible=!0;for(let Ie=0;Ie<_e.length;Ie++)_e[Ie][0].visible=_e[Ie][1];O.toneMapping=oe,O.toneMappingExposure=fe,O.setRenderTarget($),O.setScissorTest(de)}return{group:g,leftMesh:p,rightMesh:f,updateMirror:U,setAmbient:z,renderTarget:o}}var p0=ni(()=>{Qi()});function g0(n){let{flareStartZ:e,flareEndZ:t,halfWBack:i,halfWFront:s}=jn.lowerDeck;if(n<=e)return i;if(n>=t)return s;let a=(n-e)/Math.max(.01,t-e);return i+(s-i)*a}function Xs(n){let{topY:e,lipStartZ:t,maxZ:i,lipRiseY:s}=jn.lowerDeck;if(n<=t)return{y:e,tiltRx:0};let a=Math.max(.01,i-t),r=Math.max(0,Math.min(1,(n-t)/a)),o=s*(.25*r*r+.75*r),l=s/a*(.5*r+.75);return{y:e+o,tiltRx:-Math.atan(l)}}function x0(n){let i=new Float32Array(524288),s=(l,c,u,p,f,g,M)=>{let h=Math.max(0,Math.floor((l-u*2.6)*512)),x=Math.min(511,Math.ceil((l+u*2.6)*512)),S=Math.max(0,Math.floor((c-p*2.6)*256)),R=Math.min(255,Math.ceil((c+p*2.6)*256));for(let w=S;w<=R;w++){let A=((w+.5)/256-c)/p,D=A*A;for(let L=h;L<=x;L++){let v=((L+.5)/512-l)/u,E=Math.exp(-(v*v+D));if(E<.002)continue;let z=(w*512+L)*4;i[z]+=f*E,i[z+1]+=g*E,i[z+2]+=M*E}}};for(let l=0;l<256;l++){let c=(l+.5)/256,u=.022;u+=.44*Math.exp(-(((c-.14)/.055)**2)),u+=.34*Math.exp(-(((c-.32)/.052)**2)),u+=1.05*Math.exp(-(((c-.47)/.028)**2)),u+=.18*Math.exp(-(((c-.62)/.09)**2));for(let p=0;p<512;p++){let f=(p+.5)/512,g=.38+.62*(.5+.5*Math.cos((f-.5)*Math.PI*6)),M=u*(c>.36&&c<.56?g:.68+.32*g),h=(l*512+p)*4;i[h]=M*1.02,i[h+1]=M*1,i[h+2]=M*.98,i[h+3]=1}}s(.5,.25,.15,.055,1.85,1.92,2.08);for(let l=0;l<12;l++){let c=.12+l/11*.76;s(c,.13,.011,.013,5.4,4.7,3.3)}s(.28,.055,.022,.016,3.6,3.6,3.5),s(.72,.062,.022,.016,4,3.6,2.9),s(.5,.038,.018,.014,3.1,3.2,3.4);for(let l=0;l<6;l++){let c=.22+l*.052;s(.14,c,.022,.018,5.2,3.9,1.9),s(.86,c,.022,.018,5.2,3.9,1.9)}for(let l=0;l<6;l++){let c=.24+l/5*.52;s(c,.38,.028,.02,2.8,2.85,2.95)}s(.22,.46,.02,.08,3.6,3.9,4.3),s(.78,.46,.02,.08,3.6,3.9,4.3);let a=new rr(i,512,256,Zn,mi);a.mapping=Qr,a.colorSpace=sr,a.magFilter=Et,a.minFilter=Et,a.needsUpdate=!0;let r=new na(n);r.compileEquirectangularShader();let o=r.fromEquirectangular(a);return a.dispose(),r.dispose(),o.texture}function y0(){let n=new mn;n.add(new Ja(15922943,658450,.2));let e=new $r(16774630,1.45);e.position.set(-1.35,4.8,3.6),n.add(e);let t=new $r(16766617,.85);t.position.set(3.4,3.1,2.4),n.add(t);let i=new qr(16776437,5.4,4.2,1.15);i.position.set(-.76,.06,1.98),n.add(i);let s=new qr(16768160,6.4,4,1.15);return s.position.set(-.34,-.02,2.62),n.add(s),{group:n}}function m0(n,e,t){let s=an(128,128),a=s.getContext("2d"),r=a.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,n),r.addColorStop(.42,e),r.addColorStop(1,t),a.fillStyle=r,a.fillRect(0,0,128,128);let o=new rn(s);return o.colorSpace=zt,o}function Vs(n,e){return[n,ai-e]}function _0(n){let e=new mn;e.name="photorealMachine3DLayer";let t=new Hi,i=new Hi,s=Jn("assets/cabinet-bg.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,a=Jn("assets/cabinet-fg-rgb.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,r=Jn("assets/cabinet-fg-alpha.png",{srgb:!1,mipmaps:!1,anisotropy:4}).texture,o=Jn("assets/sprite-crown-cursor.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,l=Jn("assets/sprite-wiper-arm.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,c=Jn("assets/sprite-btn-stop.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,u=Jn("assets/sprite-btn-coin.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,p=Jn("assets/sprite-blue-pusher.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,f=Jn("assets/sprite-coin-stack.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,g=Jn("assets/pusher-mirror-front.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture;f.wrapS=Nn,f.wrapT=Nn;let M=m0("rgba(255,250,210,0.92)","rgba(255,196,74,0.45)","rgba(255,140,20,0)"),h=m0("rgba(255,255,255,0.95)","rgba(255,255,255,0.42)","rgba(255,255,255,0)"),x=new je(new Wt(ri,ai),new un({map:s,depthTest:!1,depthWrite:!1,toneMapped:!1}));x.position.set(ri*.5,ai*.5,0),x.renderOrder=0,t.add(x);let S=new je(new Wt(zn.w,zn.h),new un({map:n.screenTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),[R,w]=Vs(zn.x+zn.w*.5,zn.y+zn.h*.5);S.position.set(R,w,.5),S.renderOrder=10,t.add(S);let A=[];[350,417,484,551,618,685,752,819,886].forEach((Ce,bt)=>{A.push({x:63,y:Ce,phaseIdx:bt,side:-1}),A.push({x:705,y:Ce,phaseIdx:bt,side:1})});let L=new Wt(66,66),v=new un({map:h,transparent:!0,opacity:.76,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),E=new Ps(L,v,A.length);E.renderOrder=20;let z=new En,U=new mt;A.forEach((Ce,bt)=>{let[_t,Ue]=Vs(Ce.x,Ce.y);z.position.set(_t,Ue,.8),z.scale.setScalar(1),z.updateMatrix(),E.setMatrixAt(bt,z.matrix),E.setColorAt(bt,U.setHex(16765042))}),E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),t.add(E);let B=new un({map:h,color:16762980,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),O=B.clone(),H=new je(new Wt(168,640),B),[F,j]=Vs(64,614);H.position.set(F,j,.72),H.renderOrder=18,t.add(H);let ee=new je(new Wt(168,640),O),[$,de]=Vs(704,614);ee.position.set($,de,.72),ee.renderOrder=18,t.add(ee);function oe(Ce,bt){let Ue=an(128,128),me=Ue.getContext("2d"),Ve=new rn(Ue);Ve.colorSpace=zt,Ve.minFilter=Et,Ve.magFilter=Et,Ve.generateMipmaps=!1;let[$e,xt,Je]=bt.rgb||[255,190,90];function Ft(At){me.clearRect(0,0,128,128);let rt=128*.5,Ut=128*.5,Tt=me.createLinearGradient(0,4,0,124);Tt.addColorStop(0,"#727a86"),Tt.addColorStop(.35,"#e8eef5"),Tt.addColorStop(.7,"#9aa4b2"),Tt.addColorStop(1,"#4a525e"),me.beginPath(),me.arc(rt,Ut,61,0,Math.PI*2),me.fillStyle=Tt,me.fill(),me.beginPath(),me.arc(rt,Ut,55,0,Math.PI*2),me.fillStyle="#18141c",me.fill(),me.save(),me.beginPath(),me.arc(rt,Ut,52,0,Math.PI*2),me.clip();let Rt=me.createRadialGradient(rt,Ut-8,4,rt,Ut,54);if(Rt.addColorStop(0,`rgba(${Math.min(255,$e+85)}, ${Math.min(255,xt+85)}, ${Math.min(255,Je+85)}, 0.96)`),Rt.addColorStop(.52,`rgba(${$e}, ${xt}, ${Je}, 0.95)`),Rt.addColorStop(.86,`rgba(${Math.round($e*.52)}, ${Math.round(xt*.52)}, ${Math.round(Je*.52)}, 0.98)`),Rt.addColorStop(1,`rgba(${Math.round($e*.24)}, ${Math.round(xt*.24)}, ${Math.round(Je*.24)}, 1.0)`),me.fillStyle=Rt,me.fillRect(0,0,128,128),At){me.save(),me.beginPath(),me.arc(rt,Ut,45,0,Math.PI*2),me.clip(),me.globalAlpha=.88,me.shadowColor="rgba(255, 255, 255, 0.45)",me.shadowBlur=8;let $t=68;me.drawImage(At,rt-$t*.5,Ut-$t*.5+2,$t,$t),me.restore();let yn=me.createRadialGradient(rt,Ut,10,rt,Ut,52);yn.addColorStop(0,"rgba(255, 255, 255, 0.04)"),yn.addColorStop(.75,`rgba(${$e}, ${xt}, ${Je}, 0.16)`),yn.addColorStop(1,`rgba(${Math.round($e*.3)}, ${Math.round(xt*.3)}, ${Math.round(Je*.3)}, 0.46)`),me.fillStyle=yn,me.fillRect(0,0,128,128)}let dt=me.createLinearGradient(rt,Ut-52,rt,Ut-4);dt.addColorStop(0,"rgba(255, 255, 255, 0.82)"),dt.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),dt.addColorStop(1,"rgba(255, 255, 255, 0.0)"),me.beginPath(),me.ellipse(rt,Ut-26,36,20,0,0,Math.PI*2),me.fillStyle=dt,me.fill(),me.beginPath(),me.ellipse(rt-15,Ut-30,10,5.5,-.35,0,Math.PI*2),me.fillStyle="rgba(255, 255, 255, 0.88)",me.fill();let sn=me.createRadialGradient(rt,Ut+44,4,rt,Ut+44,34);sn.addColorStop(0,"rgba(255, 255, 255, 0.56)"),sn.addColorStop(.6,`rgba(${Math.min(255,$e+70)}, ${Math.min(255,xt+70)}, ${Math.min(255,Je+70)}, 0.22)`),sn.addColorStop(1,"rgba(255, 255, 255, 0.0)"),me.fillStyle=sn,me.fillRect(0,Ut+12,128,48),me.strokeStyle="rgba(12, 8, 18, 0.52)",me.lineWidth=5,me.beginPath(),me.arc(rt,Ut,51,0,Math.PI*2),me.stroke(),me.restore(),Ve.needsUpdate=!0}return Ft(null),fo(`assets/fruit-${Ce}.png`).then(At=>Ft(At)).catch(()=>{}),Ve}let fe=[164,227,290,353,416,479,542,605],_e=new Wt(72,72),Ie=new Wt(52,52),st=[],he=gs.map((Ce,bt)=>{let _t=oe(bt,Ce),Ue=new un({map:_t,transparent:!0,opacity:.98,depthTest:!1,depthWrite:!1,toneMapped:!1}),me=new je(Ie,Ue),[Ve,$e]=Vs(fe[bt],838);me.position.set(Ve,$e,.95),me.renderOrder=26,t.add(me),st.push({mesh:me,mat:Ue});let xt=new un({map:h,color:new mt(Ce.glow),transparent:!0,opacity:.16,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),Je=new je(_e,xt);return Je.position.set(Ve,$e,1.05),Je.renderOrder=30,t.add(Je),xt}),Ae=new mn;Ae.name="metalWipers3D";let Le=new gn({color:12766424,metalness:.96,roughness:.16,envMapIntensity:1.55}),ze=new gn({color:3554632,metalness:.94,roughness:.28,envMapIntensity:1.35}),Te=new gn({color:14458928,metalness:.94,roughness:.18,envMapIntensity:1.65});function qe(Ce,bt){let _t=new mn;_t.position.set(Ce.x,Ce.y,tn.coinPlaneZ+.015);let Ue=tn.wipers.armLen,me=bt?-1:1,Ve=new je(new ii(.082,.086,.046,24),Le);Ve.rotation.x=Math.PI*.5,_t.add(Ve);let $e=new je(new ii(.056,.056,.054,20),ze);$e.rotation.x=Math.PI*.5,_t.add($e);let xt=new je(new ii(.028,.028,.064,6),Le);xt.rotation.x=Math.PI*.5,_t.add(xt);let Je=new je(new en(Ue,.044,.026),Le);Je.position.set(me*Ue*.5,0,.008),_t.add(Je);let Ft=new je(new en(Ue*.72,.016,.03),ze);Ft.position.set(me*Ue*.48,0,.009),_t.add(Ft);let At=new je(new ii(.038,.038,.044,20),Te);At.rotation.x=Math.PI*.5,At.position.set(me*Ue,0,.006),_t.add(At);let rt=new je(new ii(.016,.016,.052,12),Le);return rt.rotation.x=Math.PI*.5,rt.position.set(me*Ue,0,.006),_t.add(rt),Ae.add(_t),{pivot:_t,accentMat:Te}}let Dt=qe(tn.wipers.leftPivot,!1),Ze=qe(tn.wipers.rightPivot,!0);e.add(Ae);function Mt(Ce=!1,bt=!1){let me=an(256,256),Ve=me.getContext("2d"),$e=Ce?Ve.createLinearGradient(0,0,256,0):Ve.createLinearGradient(0,0,0,256);$e.addColorStop(0,"#adb0b4"),$e.addColorStop(.32,"#cfd2d6"),$e.addColorStop(.62,"#b8bbc0"),$e.addColorStop(1,"#9a9da2"),Ve.fillStyle=$e,Ve.fillRect(0,0,256,256);for(let Je=0;Je<640;Je++){let Ft=(Math.sin(Je*12.9898+1.3)*43758.5453%1+1)%1,At=(Math.sin(Je*78.233+4.7)*29451.1357%1+1)%1,rt=Math.floor(155+Ft*88);Ve.fillStyle=`rgba(${rt},${rt},${rt},${(.06+At*.08).toFixed(3)})`,Ce?Ve.fillRect(Math.floor(At*256),0,1,256):Ve.fillRect(0,Math.floor(At*256),256,1)}if(bt){let Je=Ve.createLinearGradient(0,0,0,256);Je.addColorStop(0,"rgba(10, 10, 12, 0.84)"),Je.addColorStop(.24,"rgba(18, 19, 22, 0.36)"),Je.addColorStop(.68,"rgba(0, 0, 0, 0.02)"),Je.addColorStop(1,"rgba(10, 10, 12, 0.48)"),Ve.fillStyle=Je,Ve.fillRect(0,0,256,256)}let xt=new rn(me);return xt.colorSpace=zt,xt.wrapS=Si,xt.wrapT=bt?Nn:Si,bt||xt.repeat.set(2,2),xt}let ft=Mt(!1,!1),Me=Mt(!1,!0),De=Mt(!1,!0),Ee=new gn({map:ft,color:13686752,metalness:.96,roughness:.16,envMapIntensity:1.35}),Ge=new gn({map:ft,color:7239040,metalness:.94,roughness:.22,envMapIntensity:1.38});function ke(Ce=!1){let Ue=an(256,256),me=Ue.getContext("2d"),Ve=me.createImageData(256,256),$e=Ve.data;for(let Je=0;Je<256;Je++){let Ft=Je/255,At=Ce?148+Math.sin(Ft*Math.PI)*32-(1-Ft)*28:164+Math.sin(Ft*Math.PI)*18;for(let rt=0;rt<256;rt++){let Ut=Math.sin(rt*12.9898+Je*78.233)*43758.5453,Tt=Math.sin(rt*39.3468+Je*11.135)*24634.6345,Rt=(Ut-Math.floor(Ut)+(Tt-Math.floor(Tt))-1)*18,dt=Math.max(40,Math.min(238,Math.round(At+Rt))),sn=(Je*256+rt)*4;$e[sn]=dt,$e[sn+1]=dt,$e[sn+2]=Math.min(242,dt+2),$e[sn+3]=255}}if(me.putImageData(Ve,0,0),Ce){let Je=me.createLinearGradient(0,0,0,256);Je.addColorStop(0,"rgba(12, 13, 16, 0.80)"),Je.addColorStop(.22,"rgba(18, 20, 24, 0.32)"),Je.addColorStop(.74,"rgba(0, 0, 0, 0.0)"),Je.addColorStop(1,"rgba(10, 11, 14, 0.44)"),me.fillStyle=Je,me.fillRect(0,0,256,256)}let xt=new rn(Ue);return xt.colorSpace=zt,xt.wrapS=Si,xt.wrapT=Ce?Nn:Si,Ce||xt.repeat.set(2,2),xt}function St(){let _t=an(256,128),Ue=_t.getContext("2d"),me=Ue.createLinearGradient(0,0,0,128);me.addColorStop(0,"#c8d2de"),me.addColorStop(.16,"#6e7886"),me.addColorStop(.42,"#aeb8c6"),me.addColorStop(.66,"#76808e"),me.addColorStop(.88,"#9aa4b2"),me.addColorStop(1,"#4c5460"),Ue.fillStyle=me,Ue.fillRect(0,0,256,128);let Ve=Ue.createLinearGradient(0,0,256,128);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.24,"rgba(244,248,255,0.48)"),Ve.addColorStop(.36,"rgba(200,214,232,0.06)"),Ve.addColorStop(.64,"rgba(255,244,226,0.38)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Ue.fillStyle=Ve,Ue.fillRect(0,0,256,128);for(let Je=0;Je<12;Je++){let Ft=12+Je*21,At=128*.78+(Je%2*8-4),rt=Ue.createRadialGradient(Ft,At,2,Ft,At,21),Ut=Je>=7;rt.addColorStop(0,Ut?"rgba(255, 232, 182, 0.62)":"rgba(232, 240, 250, 0.58)"),rt.addColorStop(.55,Ut?"rgba(210, 178, 126, 0.28)":"rgba(176, 190, 208, 0.25)"),rt.addColorStop(1,"rgba(180, 190, 204, 0)"),Ue.fillStyle=rt,Ue.fillRect(Ft-22,At-20,44,40)}let $e=Ue.createLinearGradient(0,0,0,16);$e.addColorStop(0,"rgba(16, 20, 26, 0.58)"),$e.addColorStop(1,"rgba(16, 20, 26, 0)"),Ue.fillStyle=$e,Ue.fillRect(0,0,256,16),Ue.fillStyle="rgba(255, 255, 255, 0.08)";for(let Je=4;Je<128;Je+=5)Ue.fillRect(0,Je,256,1);let xt=new rn(_t);return xt.colorSpace=zt,xt}let tt=ke(!1),gt=ke(!0),vt=St(),Lt=new gn({map:vt,emissiveMap:vt,emissive:5660266,emissiveIntensity:.42,color:13687012,metalness:.84,roughness:.16,envMapIntensity:1.15,side:wi});function V(){let _t=an(256,256),Ue=_t.getContext("2d"),me=Ue.createLinearGradient(0,0,256,256);me.addColorStop(0,"#4e0512"),me.addColorStop(.32,"#860b20"),me.addColorStop(.62,"#a20f28"),me.addColorStop(.88,"#72081a"),me.addColorStop(1,"#3e040e"),Ue.fillStyle=me,Ue.fillRect(0,0,256,256);let Ve=Ue.createLinearGradient(0,0,256,256*.78);Ve.addColorStop(0,"rgba(255, 224, 212, 0.0)"),Ve.addColorStop(.4,"rgba(255, 200, 196, 0.10)"),Ve.addColorStop(.48,"rgba(255, 232, 224, 0.22)"),Ve.addColorStop(.56,"rgba(255, 192, 186, 0.06)"),Ve.addColorStop(1,"rgba(255, 224, 212, 0.0)"),Ue.fillStyle=Ve,Ue.fillRect(0,0,256,256);let $e=new rn(_t);return $e.colorSpace=zt,$e.wrapS=ir,$e.wrapT=ir,$e.repeat.set(.85,.85),$e}let qt=V(),yt=new lr({map:qt,color:16777215,emissive:3539981,emissiveIntensity:.36,metalness:.04,roughness:.14,clearcoat:.42,clearcoatRoughness:.08,reflectivity:.65,envMapIntensity:.92}),Nt=new lr({color:6424342,emissive:2097672,emissiveIntensity:.28,metalness:.06,roughness:.16,clearcoat:.35,clearcoatRoughness:.1,envMapIntensity:.85}),m=new gn({color:1835784,emissive:524547,emissiveIntensity:.18,metalness:.22,roughness:.42,envMapIntensity:.85}),_=new gn({color:16054267,metalness:.98,roughness:.08,envMapIntensity:1.65}),b=new gn({color:15134196,metalness:.96,roughness:.13,envMapIntensity:1.72}),N=new un({color:721926}),{upperDeck:y,lowerDeck:d}=jn,P=new us;P.moveTo(-.84,-.3),P.lineTo(.84,-.3),P.lineTo(.84,d.flareStartZ),P.lineTo(1.38,d.flareEndZ),P.lineTo(1.38,d.lipStartZ),P.lineTo(-1.38,d.lipStartZ),P.lineTo(-1.38,d.flareEndZ),P.lineTo(-.84,d.flareStartZ),P.closePath();let W=new je(new Xr(P),Ge.clone());W.rotation.x=-Math.PI*.5,W.scale.y=-1,W.position.y=-.003,W.material.side=wi,e.add(W);let G=new mn;G.name="true3DFrontLip304";let X=Math.hypot(d.maxZ-d.lipStartZ,d.lipRiseY),ne=Math.atan2(d.lipRiseY,d.maxZ-d.lipStartZ),Y=new je(new en(2.7,.014,X),Ge);Y.position.set(0,d.lipRiseY*.5-.007,(d.lipStartZ+d.maxZ)*.5),Y.rotation.x=-ne,G.add(Y);let J=new je(new ii(.011,.011,2.72,12),b);J.rotation.z=Math.PI*.5,J.position.set(0,d.lipRiseY-.006,d.maxZ+.003),G.add(J);let te=new je(new en(2.72,.042,.014),new gn({color:2237998,metalness:.85,roughness:.42,envMapIntensity:.75}));te.position.set(0,d.lipRiseY-.032,d.maxZ-.002),G.add(te),e.add(G);let I=[],q=new mn;q.name="sideBaffleMirrors3D",e.add(q);let Z=new mn;Z.name="redAcrylicSidePlatforms3D",e.add(Z);let ce=new mn;ce.name="baffleTrimHardware3D",e.add(ce);let ae=new mn;ae.name="mechanicalWingDeflectors3D",e.add(ae);function ue(){let _t=an(512,256),Ue=_t.getContext("2d"),me=an(512,256),Ve=me.getContext("2d"),$e=an(512,256),xt=$e.getContext("2d"),Je=Ue.createLinearGradient(0,0,512,256);Je.addColorStop(0,"#6e7684"),Je.addColorStop(.2,"#cfd8e4"),Je.addColorStop(.38,"#5a6270"),Je.addColorStop(.58,"#d8d4cc"),Je.addColorStop(.78,"#6c7482"),Je.addColorStop(1,"#a8b2c0"),Ue.fillStyle=Je,Ue.fillRect(0,0,512,256);let Ft=Ue.createLinearGradient(0,0,512,0);Ft.addColorStop(0,"rgba(255, 198, 132, 0.28)"),Ft.addColorStop(.35,"rgba(255, 246, 232, 0.30)"),Ft.addColorStop(.72,"rgba(182, 202, 224, 0.16)"),Ft.addColorStop(1,"rgba(210, 96, 112, 0.22)"),Ue.fillStyle=Ft,Ue.fillRect(0,22,512,212),Ve.fillStyle="#383838",Ve.fillRect(0,0,512,256),xt.fillStyle="#808080",xt.fillRect(0,0,512,256);let At=4207,rt=()=>(At=At*16807%2147483647,(At-1)/2147483646);for(let dt=0;dt<420;dt++){let sn=rt()*256,$t=512*(.28+rt()*.72),yn=rt()*(512-$t*.5),ui=rt()>.45;Ue.fillStyle=ui?`rgba(255,255,255,${(.05+rt()*.11).toFixed(3)})`:`rgba(28,36,48,${(.05+rt()*.1).toFixed(3)})`,Ue.fillRect(yn,sn,$t,1+rt()*1.1);let kn=ui?42+Math.floor(rt()*28):68+Math.floor(rt()*40);Ve.fillStyle=`rgb(${kn},${kn},${kn})`,Ve.fillRect(yn,sn,$t,1.3);let Js=ui?148+Math.floor(rt()*42):96-Math.floor(rt()*34);xt.fillStyle=`rgb(${Js},${Js},${Js})`,xt.fillRect(yn,sn,$t,1.2)}for(let dt of[256*.3,256*.7]){let sn=Ue.createLinearGradient(0,dt-10,0,dt+10);sn.addColorStop(0,"rgba(30, 36, 46, 0.34)"),sn.addColorStop(.32,"rgba(246, 250, 255, 0.52)"),sn.addColorStop(.65,"rgba(130, 142, 158, 0.20)"),sn.addColorStop(1,"rgba(20, 26, 36, 0.38)"),Ue.fillStyle=sn,Ue.fillRect(18,dt-9,476,18);let $t=xt.createLinearGradient(0,dt-10,0,dt+10);$t.addColorStop(0,"#404040"),$t.addColorStop(.45,"#e8e8e8"),$t.addColorStop(1,"#383838"),xt.fillStyle=$t,xt.fillRect(18,dt-9,476,18),Ve.fillStyle="#242424",Ve.fillRect(18,dt-7,476,14)}Ue.strokeStyle="rgba(245, 250, 255, 0.72)",Ue.lineWidth=6,Ue.strokeRect(3,3,506,250),Ue.strokeStyle="rgba(24, 30, 40, 0.55)",Ue.lineWidth=3,Ue.strokeRect(8,8,496,240);let Ut=new rn(_t);Ut.colorSpace=zt,Ut.anisotropy=8;let Tt=new rn(me);Tt.colorSpace=gi;let Rt=new rn($e);return Rt.colorSpace=gi,{map:Ut,roughnessMap:Tt,bumpMap:Rt}}function ve(){let _t=an(256,192),Ue=_t.getContext("2d"),me=Ue.createLinearGradient(0,0,0,192);me.addColorStop(0,"#181c24"),me.addColorStop(.28,"#363d48"),me.addColorStop(.62,"#282d38"),me.addColorStop(.86,"#481a24"),me.addColorStop(1,"#2a0c14"),Ue.fillStyle=me,Ue.fillRect(0,0,256,192);for(let $e=0;$e<192;$e+=2)Ue.fillStyle=$e%4===0?"rgba(255,255,255,0.065)":"rgba(0,0,0,0.08)",Ue.fillRect(0,$e,256,1);Ue.strokeStyle="rgba(185, 198, 214, 0.36)",Ue.lineWidth=3,Ue.strokeRect(24,34,208,124),Ue.strokeStyle="rgba(10, 12, 16, 0.65)",Ue.lineWidth=2,Ue.strokeRect(27,37,202,118);let Ve=new rn(_t);return Ve.colorSpace=zt,Ve}let We=ue(),le=ve();function Se(){let _t=an(256,64),Ue=_t.getContext("2d"),me=Ue.createLinearGradient(0,0,0,64);me.addColorStop(0,"rgba(220, 244, 255, 0.62)"),me.addColorStop(.14,"rgba(180, 220, 242, 0.16)"),me.addColorStop(.84,"rgba(165, 208, 232, 0.12)"),me.addColorStop(1,"rgba(210, 238, 252, 0.42)"),Ue.fillStyle=me,Ue.fillRect(0,0,256,64);let Ve=Ue.createLinearGradient(0,0,256,64);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.26,"rgba(255,252,244,0.34)"),Ve.addColorStop(.35,"rgba(255,255,255,0)"),Ve.addColorStop(.68,"rgba(235,248,255,0.26)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Ue.fillStyle=Ve,Ue.fillRect(0,0,256,64);let $e=new rn(_t);return $e.colorSpace=zt,$e}let Re=Se(),xe=new gn({map:We.map,roughnessMap:We.roughnessMap,bumpMap:We.bumpMap,bumpScale:.011,color:14213096,metalness:.95,roughness:.24,envMapIntensity:1.65}),ge=new gn({map:le,bumpMap:We.bumpMap,bumpScale:.005,color:10134706,metalness:.9,roughness:.32,envMapIntensity:1.25}),ie=new lr({map:Re,color:15136511,transparent:!0,opacity:.56,metalness:.05,roughness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:.96,envMapIntensity:1.85,depthWrite:!1}),ye=new gn({map:ft,color:11450566,metalness:.95,roughness:.22,envMapIntensity:1.48});function pe(Ce,bt){let _t=[],Ue=0;for(let Ft=0;Ft<Ce.length;Ft++){let{geo:At,pos:rt,rot:Ut}=Ce[Ft],Tt=At.index?At.toNonIndexed():At.clone(),Rt=new jt,dt=new Li;Ut&&dt.setFromEuler(new ki(Ut[0]||0,Ut[1]||0,Ut[2]||0)),Rt.compose(new Q(rt?rt[0]:0,rt?rt[1]:0,rt?rt[2]:0),dt,new Q(1,1,1)),Tt.applyMatrix4(Rt),Tt.attributes.normal||Tt.computeVertexNormals(),Tt.attributes.uv||Tt.setAttribute("uv",new qn(new Float32Array(Tt.attributes.position.count*2),2)),Ue+=Tt.attributes.position.count,_t.push(Tt)}let me=new Float32Array(Ue*3),Ve=new Float32Array(Ue*3),$e=new Float32Array(Ue*2),xt=0;for(let Ft=0;Ft<_t.length;Ft++){let At=_t[Ft],rt=At.attributes.position.count;me.set(At.attributes.position.array,xt*3),Ve.set(At.attributes.normal.array,xt*3),$e.set(At.attributes.uv.array,xt*2),xt+=rt,At.dispose()}let Je=new Gn;return Je.setAttribute("position",new qn(me,3)),Je.setAttribute("normal",new qn(Ve,3)),Je.setAttribute("uv",new qn($e,2)),new je(Je,bt)}let we=[],He=[],T=[],Fe=[],Qe=[],be=jn.wingDeflector,at=be.maxZ-be.minZ,pt=Math.tan(be.angleRad),kt=Math.cos(be.angleRad),Kt=Math.sin(be.angleRad),Ke=[];for(let Ce of[-1,1]){let bt=new Q(Ce*.806,0,.584),_t=new Q(Ce*1.282,0,1.356),Ue=new Q().subVectors(_t,bt),me=Ue.length(),Ve=new Q().addVectors(bt,_t).multiplyScalar(.5),$e=Math.atan2(Ue.x,Ue.z),xt=new mn;xt.position.set(Ve.x,0,Ve.z),xt.rotation.y=$e;let Je=.29,Ft=pd(new Wt(me,Je),{textureWidth:256,textureHeight:128,steelTint:14739698,baseSteelCol:6055540,reflectivity:.88,brushedStrength:.0022,topShadowStrength:.32,sideBias:Ce});Ft.mesh.rotation.y=Ce<0?Math.PI*.5:-Math.PI*.5,Ft.mesh.position.set(0,Je*.5+.004,0),xt.add(Ft.mesh),I.push(Ft),q.add(xt);let At=new mn;At.position.set(Ve.x,0,Ve.z),At.rotation.y=$e;let rt=.048,Ut=pe([{geo:new en(.014,Je+.004,me+.01),pos:[Ce*.008,Je*.5+.004,0]},{geo:new en(rt,.011,me+.016),pos:[Ce*(rt*.5-.002),.2915,0]},{geo:new en(rt+.008,Je+.008,.016),pos:[Ce*((rt+.008)*.5-.003),Je*.5+.004,me*.5+.004]}],b);At.add(Ut);let Tt=new je(new en(.02,.012,me+.008),Ee);Tt.position.set(Ce*.004,.006,0),At.add(Tt);let Rt=pe([-me*.22,me*.22].map(ti=>({geo:new ii(.016,.016,.01,12),pos:[-Ce*.003,.135,ti],rot:[0,0,Math.PI*.5]})),_);At.add(Rt),ce.add(At);let dt=.64,sn=new je(new en(rt,.011,dt),b);sn.position.set(Ce*(.806+rt*.5-.002),.2915,.584-dt*.5),ce.add(sn);let $t=new je(new en(.014,Je,dt),Ee);$t.position.set(Ce*.808,Je*.5+.004,.584-dt*.5),ce.add($t);let yn=.297,ui=be.outerX-be.innerX,kn=yn+ui*pt,Js=ui/kt,ko=.02,ch=Ce*(be.innerX+be.outerX)*.5,hh=(yn+kn)*.5,Ho=be.minZ+at*.5,uh=Ce*be.angleRad;we.push({geo:new en(Js,ko,at),pos:[ch,hh-ko*.5*kt,Ho],rot:[0,0,uh]}),He.push({geo:new en(Js+.008,.011,.014),pos:[ch,hh+.003,be.maxZ-.005],rot:[0,0,uh]}),He.push({geo:new en(.036,.012,at+.006),pos:[Ce*(be.innerX+.008),yn-.002,Ho]});let dh=.056;Qe.push({geo:new en(Js-.012,dh,.011),pos:[ch-Ce*Math.sin(be.angleRad)*(dh*.5),hh+Math.cos(be.angleRad)*(dh*.5),be.maxZ-.006],rot:[0,0,uh]});for(let ti of[.18,.5,.82]){let ga=Ce*(be.innerX+ui*ti),xa=yn+ui*ti*pt+.006;Fe.push({geo:new ii(.012,.014,.01,14),pos:[ga,xa,be.maxZ+.002],rot:[Math.PI*.5,0,0]})}let Go=kn+.056-.288;T.push({geo:new en(.02,Go,at+.014),pos:[Ce*(be.outerX+.009),.288+Go*.5,Ho]}),He.push({geo:new en(.012,Go+.004,.008),pos:[Ce*(be.outerX+.008),.288+Go*.5,be.maxZ+.006]});for(let ti of[kn+.032,kn-.045,.338])Fe.push({geo:new ii(.015,.015,.014,6),pos:[Ce*(be.outerX-.002),ti,be.maxZ-.035],rot:[0,0,Math.PI*.5]});let fh=ko/kt,ph=ko/Kt,Ss=new us;Ce<0?(Ss.moveTo(-be.outerX,kn-fh),Ss.lineTo(-be.outerX,.287),Ss.lineTo(-(be.innerX+ph),yn)):(Ss.moveTo(be.innerX+ph,yn),Ss.lineTo(be.outerX,.287),Ss.lineTo(be.outerX,kn-fh)),Ss.closePath();let mh=new or(Ss,{depth:at*.72,bevelEnabled:!1}),gh=mh.attributes.position,Id=mh.attributes.uv;for(let ti=0;ti<gh.count;ti++){let ga=Math.abs(gh.getX(ti)),xa=gh.getY(ti);Id.setXY(ti,Ai.clamp((ga-be.innerX)/Math.max(.01,ui),0,1),Ai.clamp((kn-xa)/Math.max(.01,kn-.287),0,1))}Id.needsUpdate=!0,T.push({geo:mh,pos:[0,0,be.minZ+at*.16]});let Ld=(be.outerX-(be.innerX+ph))*.88;He.push({geo:new en(Ld,.012,at*.78),pos:[Ce*(be.outerX-Ld*.5),.292,Ho]});for(let ti of[.58,.84]){let ga=Ce*(be.innerX+ui*ti),xa=.287+(kn-fh-.287)*(ti*.48);Fe.push({geo:new ii(.013,.013,.012,12),pos:[ga,xa,be.minZ+at*.88+.004],rot:[Math.PI*.5,0,0]})}let Wo=new mn,di=new us;Ce<0?(di.moveTo(-.812,.05),di.lineTo(-1.61,.05),di.lineTo(-1.415,-1.356),di.lineTo(-1.288,-1.356),di.lineTo(-.812,-.584)):(di.moveTo(.812,-.584),di.lineTo(1.288,-1.356),di.lineTo(1.415,-1.356),di.lineTo(1.61,.05),di.lineTo(.812,.05)),di.closePath();let xh=new je(new or(di,{depth:.28,bevelEnabled:!1}),m);xh.rotation.x=-Math.PI*.5,xh.position.y=-.02,Wo.add(xh);let yh=new je(new or(di,{depth:.025,bevelEnabled:!1}),[yt,Nt]);yh.rotation.x=-Math.PI*.5,yh.position.y=.26,Wo.add(yh);let Dd=1.415-1.288,Nd=new je(new en(Dd+.01,.032,.012),m);Nd.position.set(Ce*(1.288+Dd*.5),.274,1.358),Wo.add(Nd),Z.add(Wo);let _h=new Xr(di);_h.rotateX(-Math.PI*.5),_h.translate(0,.287,0),Ke.push(_h)}let ut=pe(Qe,ie);ut.renderOrder=14,ae.add(pe(we,xe),pe(He,ye),pe(T,ge),pe(Fe,_),ut);let Ht=f0(Ke[0],Ke[1],.287,{textureWidth:256,textureHeight:128});e.add(Ht.group);let Ot=new mn;Ot.name="dynamicUpperPusher304";let pn=y.halfWFront*2,wn=y.topY-y.bottomY,Qn=(y.topY+y.bottomY)*.5,ei=new gn({map:ft,color:6054506,metalness:.94,roughness:.18,envMapIntensity:1.75}),Vn=new je(new Wt(pn,y.baseMaxZ-y.minZ),ei);Vn.rotation.x=-Math.PI*.5,Vn.position.set(0,y.topY,(y.minZ+y.baseMaxZ)*.5),Ot.add(Vn);let C=pd(new Wt(pn,wn),{textureWidth:256,textureHeight:128,steelTint:13950182,baseSteelCol:4344406,reflectivity:.9,brushedStrength:.0028,topShadowStrength:.34,sideBias:0});C.mesh.position.set(0,Qn,y.baseMaxZ),Ot.add(C.mesh),I.push(C);let k=new je(new en(pn,.011,.016),Ee);k.position.set(0,y.topY-.004,y.baseMaxZ+.002),Ot.add(k),e.add(Ot);let re={group:Ot,setOffset(Ce){Ot.position.z=Ce}},K=jn.console.pit,se=K.openMaxX-K.openMinX,Ne=K.openMaxZ-K.openMinZ,Ye=K.topY-K.floorY,Pe=(K.openMinX+K.openMaxX)*.5,Be=(K.openMinZ+K.openMaxZ)*.5,nt=(K.topY+K.floorY)*.5,ot=new mn;ot.name="true3DRectangularPit304";let Bt=new gn({map:tt,color:6448490,metalness:.84,roughness:.52,envMapIntensity:.82}),lt=new gn({map:gt,color:7764350,metalness:.84,roughness:.48,envMapIntensity:.88}),Xt=new gn({map:gt,color:8817296,metalness:.85,roughness:.44,envMapIntensity:.94}),Tn=new un({color:460810}),on=new je(new Wt(se,Ne),Bt);on.rotation.x=-Math.PI*.5,on.position.set(Pe,K.floorY,Be),ot.add(on);let ln=new je(new Wt(se,Ye),lt);ln.position.set(Pe,nt,K.openMinZ),ot.add(ln);let An=new je(new Wt(Ne,Ye),Xt);An.rotation.y=Math.PI*.5,An.position.set(K.openMinX,nt,Be),ot.add(An);let ct=new je(new Wt(Ne,Ye),Xt);ct.rotation.y=-Math.PI*.5,ct.position.set(K.openMaxX,nt,Be),ot.add(ct);let Cn=new un({color:1711136}),Qt=new je(new en(se,.01,.01),Cn);Qt.position.set(Pe,K.floorY+.005,K.openMinZ+.005),ot.add(Qt);let Xi=new je(new en(.01,.01,Ne),Cn);Xi.position.set(K.openMinX+.005,K.floorY+.005,Be),ot.add(Xi);let Ln=new je(new en(.01,.01,Ne),Cn);Ln.position.set(K.openMaxX-.005,K.floorY+.005,Be),ot.add(Ln);for(let Ce of[K.openMinX+.005,K.openMaxX-.005]){let bt=new je(new en(.01,Ye,.01),Cn);bt.position.set(Ce,nt,K.openMinZ+.005),ot.add(bt)}let Ni=.78,li=.052,ci=Pe,Gt=K.rampTopY,Mn=K.openMinZ+.004,hi=new je(new Wt(Ni,li),Tn);hi.position.set(ci,Gt,Mn+.004),ot.add(hi);let nn=.013,xn=.02,Ci=new je(new en(Ni+nn*2,nn,xn+.012),Ee);Ci.position.set(ci,Gt+li*.5+nn*.5,Mn+(xn+.012)*.5),ot.add(Ci);let ca=new je(new en(nn,li+nn*2,xn),Ee);ca.position.set(ci-Ni*.5-nn*.5,Gt,Mn+xn*.5),ot.add(ca);let vd=new je(new en(nn,li+nn*2,xn),Ee);vd.position.set(ci+Ni*.5+nn*.5,Gt,Mn+xn*.5),ot.add(vd);for(let Ce of[-1,1]){let bt=new je(new ii(.014,.014,.012,14),_);bt.rotation.x=Math.PI*.5,bt.position.set(ci+Ce*(Ni*.5+.062),Gt,Mn+.006),ot.add(bt)}let Kc=.135,Jc=.56,jc=new je(new en(Ni+.024,.01,Kc),Ee);jc.position.set(ci,Gt-li*.5-Math.sin(Jc)*Kc*.5+.002,Mn+Math.cos(Jc)*Kc*.5),jc.rotation.x=Jc,ot.add(jc),e.add(ot);let Zs=jn.console.display,_r=Zs.width,Mr=Zs.slopeDepth,ys=Zs.recessDepth,Ri=new mn;Ri.name="true3DInsetConsoleDisplay",Ri.position.set(Zs.cx,Zs.cy,Zs.cz),Ri.rotation.x=Zs.slopeAngleRad;let Po=new gn({map:gt,color:2895928,metalness:.88,roughness:.38,envMapIntensity:.95}),bd=new je(new Wt(_r,ys),Po);bd.position.set(0,-ys*.5,-Mr*.5),Ri.add(bd);let Qc=new je(new Wt(_r,ys),Po);Qc.rotation.y=Math.PI,Qc.position.set(0,-ys*.5,Mr*.5),Ri.add(Qc);let eh=new je(new Wt(Mr,ys),Po);eh.rotation.y=Math.PI*.5,eh.position.set(-_r*.5,-ys*.5,0),Ri.add(eh);let th=new je(new Wt(Mr,ys),Po);th.rotation.y=-Math.PI*.5,th.position.set(_r*.5,-ys*.5,0),Ri.add(th);let V0=new un({map:n.balanceBadgeTexture,toneMapped:!1}),nh=new je(new Wt(_r-.01,Mr-.008),V0);nh.rotation.x=-Math.PI*.5,nh.position.set(0,-.013,0),Ri.add(nh);let ha=new gn({color:725016,transparent:!0,opacity:.16,metalness:.28,roughness:.05,envMapIntensity:1.75,depthWrite:!1}),Io=new je(new Wt(_r-.004,Mr-.004),ha);Io.rotation.x=-Math.PI*.5,Io.position.set(0,-.004,0),Io.renderOrder=12,Ri.add(Io),e.add(Ri);let ih=new un({color:16770168,transparent:!0,opacity:0,blending:Di,depthWrite:!1,toneMapped:!1}),Yi=new je(new Za(.18,.25,32),ih);Yi.position.set(0,tn.bonusRail.y,tn.coinPlaneZ+.14),Yi.visible=!1,e.add(Yi);let Lo=new un({map:n.popupTextures.single,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),Fi=new je(new Wt(1.12,.35),Lo);Fi.position.set(0,tn.bonusRail.y+.34,tn.coinPlaneZ+.18),Fi.visible=!1,e.add(Fi);let ua=14,yi=new Ps(new $a(.032,0),new un({color:16777215,transparent:!0,opacity:.95,blending:Di,depthWrite:!1,toneMapped:!1}),ua);yi.visible=!1;let _s=new En,Td=new mt,Ui=Array.from({length:ua},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.6,hex:16770168}));e.add(yi);let sh=new je(new Wt(ri,ai),new un({map:a,alphaMap:r,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));sh.position.set(ri*.5,ai*.5,0),sh.renderOrder=0,i.add(sh);let rh=new je(new Wt(ri,260),new un({map:n.topHudTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));rh.position.set(ri*.5,ai-130,1),rh.renderOrder=10,i.add(rh);let Ms=new mn,[X0,Y0]=Vs(384,738);Ms.position.set(X0,Y0,1.4);let wd=new un({map:M,transparent:!0,opacity:.25,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),ah=new je(new Wt(188,112),wd);ah.position.z=-.1,ah.renderOrder=18,Ms.add(ah);let Do=!!(n!=null&&n.cursorIdleTexA),No=new un({map:Do?n.cursorIdleTexA:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ed=new je(new Wt(Do?148:136,Do?82:78),No);Ed.renderOrder=20,Ms.add(Ed),i.add(Ms);function Ad(Ce,bt,_t,Ue){let me=new mn,[Ve,$e]=Vs(bt,_t);me.position.set(Ve,$e,2);let xt=new je(new Wt(102,102),new un({map:Ce,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));xt.renderOrder=50,me.add(xt);let Je=new un({map:h,color:Ue,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ft=new je(new Wt(118,118),Je);return Ft.position.z=.1,Ft.renderOrder=52,me.add(Ft),i.add(me),{group:me,baseX:Ve,baseY:$e,glowMat:Je,pressAmount:0,targetPress:0,pulseBoost:0}}let Fo=Ad(c,493,1291,16770152),Uo=Ad(u,652,1291,16734810),Cd=new un({map:M,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),oh=new je(new Wt(348,172),Cd),[q0,$0]=Vs(196,1264);oh.position.set(q0,$0,1.5),oh.renderOrder=60,i.add(oh);let Sr=new je(new Wt(736,976),new un({map:n.rulesTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));Sr.position.set(ri*.5,ai*.5,5),Sr.renderOrder=100,Sr.visible=!1,i.add(Sr);let da=new je(new Wt(ri,ai),new un({map:n.supplyTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));da.position.set(ri*.5,ai*.5,6),da.renderOrder=110,da.visible=!1,i.add(da);let Oo=99,Bo=99,zo=99,Rd=0,Ks=0,fa=0,pa=0,ma=0,Pd="idle",lh=16762980;function Z0(Ce=0,bt=1,_t=!1){Oo=0,Bo=0,zo=0,Rd=Ai.clamp(Ce,-.58,.58),Ks=1,Yi.position.x=Ce,Yi.visible=!0,ih.color.setHex(_t?16734872:bt>=2?16768086:7137535),Lo.map=_t?n.popupTextures.fever:bt>=2?n.popupTextures.combo:n.popupTextures.single,Lo.needsUpdate=!0,Fi.visible=!0;let Ue=_t?[16734872,16770150,16777215]:[16770150,6482175,16777215];for(let me=0;me<ua;me++){let Ve=me/ua*Math.PI*2+(Math.random()-.5)*.35,$e=1.2+Math.random()*1.9;Ui[me].x=Ce,Ui[me].y=tn.bonusRail.y,Ui[me].z=tn.coinPlaneZ+.14,Ui[me].vx=Math.cos(Ve)*$e,Ui[me].vy=Math.sin(Ve)*$e+.65,Ui[me].vz=.18+Math.random()*.35,Ui[me].life=.45+Math.random()*.35,Ui[me].maxLife=Ui[me].life,Ui[me].hex=Ue[me%Ue.length]}yi.visible=!0}return{group:e,bgScene:t,fgScene:i,rulesQuad:Sr,pusher:re,buttons:{confirm:Fo,insert:Uo},hitMeshes:[],backboardMesh:null,triggerCursorHitFX:Z0,setBalance(){},setButtonHeld(Ce,bt){let _t=Ce==="confirm"?Fo:Ce==="insert"?Uo:null;_t&&(_t.targetPress=bt?1:0)},pulseButton(Ce){let bt=Ce==="confirm"?Fo:Ce==="insert"?Uo:null;bt&&(bt.targetPress=1,bt.pulseBoost=1,setTimeout(()=>{bt.targetPress=0},130))},flashCoinSlot(){fa=1},flashPitChute(){ma=1},flashPitOverflow(){pa=1},syncPlayfield3D(Ce){Dt.pivot.rotation.z=-Ce.leftWiperAngle,Ze.pivot.rotation.z=Ce.rightWiperAngle,Te.color.setHex(Ce.wiperLocked?16731224:15116344);let bt=Ai.clamp(Ce.bonusCardX/tn.bonusRail.xMax,-1,1);Ms.position.x=384+bt*176;let _t=(Ce.bonusCardFlash||0)>.08;if(wd.opacity=_t?.92:.22+.12*Math.sin(performance.now()*.006),Do){let me=_t?n.cursorFlashTex:Math.floor(performance.now()/360)%2===0?n.cursorIdleTexA:n.cursorIdleTexB;No.map!==me&&(No.map=me,No.needsUpdate=!0)}let Ue=Ce.miniGame&&Ce.miniGame.mode==="stack";for(let me=0;me<he.length;me++){let Ve=Ce.channelPulse[me]||0,$e=Ue?!0:Ce.channelsLit[me];he[me].opacity=Math.min(.95,($e?.18:.05)+Ve*.78);let xt=st[me];if(xt){let Je=1+Ve*.24;xt.mesh.scale.set(Je,Je,1),xt.mat.opacity=$e||Ve>.08?1:.76}}Sr.visible=!!Ce.showRules,da.visible=!Ce.showRules||!!Ce.showAgeModal||(Ce.splashTimer||0)>0||!!Ce.showSupplyModal,Pd=Ce.ambientTier||"idle",lh=Ce.ambientColorHex||16762980},updateMirrors(Ce,bt,_t){let Ue=[ot,Ri,Z,Ht.group,ce,ae,G,Ae,Yi,Fi,yi];for(let Ve=0;Ve<I.length;Ve++)I[Ve].updateMirror(Ce,bt,_t,Ue);let me=[ot,Ri,Z,q,ce,Ot,W,G,Ae,Yi,Fi,yi];Ht.updateMirror(Ce,bt,_t,me)},update(Ce,bt=!1){let _t=Math.min(1,Ce*24),Ue=performance.now(),me=bt?.28+.28*Math.sin(Ue*.008):0;for(let[Tt,Rt]of Object.entries({confirm:Fo,insert:Uo})){Rt.pressAmount+=(Rt.targetPress-Rt.pressAmount)*_t,Rt.pulseBoost=Math.max(0,Rt.pulseBoost-Ce*4.5),Rt.group.position.y=Rt.baseY-Rt.pressAmount*3.8;let dt=1-Rt.pressAmount*.032;Rt.group.scale.set(dt,dt,1);let sn=Tt==="confirm"?me:0;Rt.glowMat.opacity=Math.min(.75,Rt.pressAmount*.55+Rt.pulseBoost*.3+sn)}if(Oo<.55){Oo+=Ce;let Tt=Oo/.55,Rt=1+Math.sin(Tt*Math.PI*2.5)*Math.exp(-Tt*4.2)*.18;Ms.scale.set(Rt,Rt,1)}else Ms.scale.x!==1&&Ms.scale.set(1,1,1);if(Bo<.48){Bo+=Ce;let Tt=Bo/.48,Rt=.65+Tt*3.1;Yi.scale.set(Rt,Rt,1),ih.opacity=Math.max(0,(1-Tt)*(1-Tt)*.92)}else Yi.visible&&(Yi.visible=!1);if(zo<1.15){zo+=Ce;let Tt=zo/1.15,Rt=1-(1-Math.min(1,Tt*3.5))**3;Fi.position.x=Rd,Fi.position.y=tn.bonusRail.y+.3+Tt*.4;let dt=.72+Rt*.32;Fi.scale.set(dt,dt,1),Lo.opacity=Tt<.18?Tt/.18:Math.max(0,1-(Tt-.18)/.82)}else Fi.visible&&(Fi.visible=!1);if(yi.visible){let Tt=0;for(let Rt=0;Rt<ua;Rt++){let dt=Ui[Rt];if(dt.life>0){dt.life-=Ce,dt.vy-=4.8*Ce,dt.x+=dt.vx*Ce,dt.y+=dt.vy*Ce,dt.z+=dt.vz*Ce;let sn=Math.max(0,dt.life/dt.maxLife);_s.position.set(dt.x,dt.y,dt.z),_s.rotation.set(dt.life*9,dt.life*7,0),_s.scale.setScalar(sn*1.15),_s.updateMatrix(),yi.setMatrixAt(Rt,_s.matrix),Td.setHex(dt.hex).multiplyScalar(sn),yi.setColorAt(Rt,Td),Tt++}else _s.scale.setScalar(1e-4),_s.updateMatrix(),yi.setMatrixAt(Rt,_s.matrix)}yi.instanceMatrix.needsUpdate=!0,yi.instanceColor&&(yi.instanceColor.needsUpdate=!0),Tt===0&&(yi.visible=!1)}Ks>0&&(Ks=Math.max(0,Ks-Ce*2.1));let Ve=Pd,$e=Ue*.001,xt=new mt(lh),Je=new mt(16765544),Ft=[3728639,16730296,4521848,16767048],At=0,rt=new mt(16762980),Ut=new mt(16762980);for(let Tt=0;Tt<A.length;Tt++){let Rt=A[Tt],dt=Rt.phaseIdx,sn=Rt.side>0;if(Ve==="all"){let $t=(($e*2.2-dt*.11+(sn?.5:0))%1+1)%1,yn=.65+.6*Math.sin($e*24+dt*.9);U.setHSL($t,.96,.58).multiplyScalar(yn),Tt===0&&(rt.setHSL($e*1.4%1,.95,.55),Ut.setHSL(($e*1.4+.5)%1,.95,.55),At=.42+.16*Math.sin($e*16))}else if(Ve==="jp3"){let $t=[16723524,16769096,2943231],yn=(Math.floor($e*12)+dt+(sn?1:0))%3,ui=.65+.55*(Math.sin($e*22+dt)>0?1:.35);U.setHex($t[yn]).multiplyScalar(ui),Tt===0&&(rt.setHex($t[Math.floor($e*8)%3]),Ut.setHex($t[(Math.floor($e*8)+2)%3]),At=.36)}else if(Ve==="jp2"){let $t=(Math.floor($e*10)+dt+(sn?1:0))%2===0,yn=.62+.52*Math.sin($e*18-dt*.7);U.setHex($t?13126911:16769108).multiplyScalar(Math.max(.35,yn)),Tt===0&&(rt.setHex($t?12077311:16765516),Ut.setHex($t?16765516:12077311),At=.32)}else if(Ve==="jp1"){let $t=.55+.7*Math.abs(Math.sin($e*14-dt*.55));U.setRGB(1.15*$t,.9*$t,.38*$t),Tt===0&&(rt.setHex(16765522),Ut.setHex(16765522),At=.28+.12*Math.sin($e*14))}else if(Ve==="medium"){let $t=(Math.floor($e*6.5)+dt)%4,yn=.55+.55*(.5+.5*Math.sin($e*10-dt*.85));U.setHex(Ft[$t]).multiplyScalar(yn),Tt===0&&(rt.setHex(Ft[Math.floor($e*3.5)%4]),Ut.setHex(Ft[(Math.floor($e*3.5)+2)%4]),At=.24)}else if(Ve==="small"){let $t=.5+.5*Math.sin($e*11-(sn?8-dt:dt)*.85);U.copy(Je).lerp(xt,$t).multiplyScalar(.58+.55*$t),Tt===0&&(rt.copy(xt),Ut.copy(xt),At=.16)}else{let $t=$e*(Ks>.1?14:4.2),yn=.26+.56*(.5+.5*Math.sin($t-dt*.72-(sn?.6:0))),ui=Ks>.05?.55*Ks:0,kn=Math.min(1.15,yn+ui);U.setRGB(kn*1.05,kn*.82,kn*.42)}E.setColorAt(Tt,U)}E.instanceColor&&(E.instanceColor.needsUpdate=!0),B.color.copy(rt),O.color.copy(Ut),B.opacity=At,O.opacity=At,Ht.setAmbient(lh,Ve==="idle"?0:Ve==="small"?.45:.85),fa>0?(fa=Math.max(0,fa-Ce*5),ha.emissive.setHex(16769170),ha.emissiveIntensity=fa*.22):ha.emissiveIntensity!==0&&(ha.emissiveIntensity=0),ma>0&&(ma=Math.max(0,ma-Ce*4.5)),pa>0&&(pa=Math.max(0,pa-Ce*2.8)),Cd.opacity=Math.min(.24,ma*.14+pa*.22)}}}var ri,ai,jn,md,gd=ni(()=>{Qi();Bs();To();p0();ri=768,ai=1376,jn={imageWidth:ri,imageHeight:ai,aspect:ri/ai,fov:34.5,pitchDeg:-11.6,camPos:[0,3.5027,9.9899],lookAt:[0,1.491,.196],targetFullHalfWAtConsole:1.52,coinRadius:.092,coinThickness:.0165,upperDeck:{bottomY:.01,topY:.175,minZ:-.32,baseMaxZ:.56,maxStroke:.18,halfWBack:.82,halfWFront:.82},lowerDeck:{topY:0,minZ:.54,flareStartZ:.6,flareEndZ:1.35,lipStartZ:1.47,maxZ:1.645,lipRiseY:.03,halfWBack:.86,halfWFront:1.36},wingDeflector:{innerX:.806,outerX:1.24,innerY:.296,angleRad:31*Math.PI/180,minZ:.04,maxZ:.24},console:{zBack:1.88,zFront:2.38,yBack:-.1,yFront:-.74,yBase:-.82,tiltX:.96,slopeLen:.78,opHalfW:1.52,zBend:1.5954,slopeAngleRad:14*Math.PI/180,pit:{topY:-.219,openMinX:-1.43,openMaxX:-.068,openMinZ:1.668,openMaxZ:2.38,botMinX:-1.39,botMaxX:-.1,botMinZ:1.72,botMaxZ:2.3,floorY:-.815,chuteMinX:-1.08,chuteMaxX:-.42,rampTopY:-.437,rampTopZ:1.68},display:{cx:.7294,cy:-.2504,cz:1.7943,width:1.376,slopeDepth:.254,recessDepth:.028,slopeAngleRad:14*Math.PI/180}}};md=[{x:-1.1172,y:3.3167,r:.025},{x:0,y:3.3167,r:.025},{x:1.1172,y:3.3167,r:.025},{x:-1.1303,y:3.1329,r:.025},{x:1.1303,y:3.1329,r:.025},{x:-1.1622,y:2.9123,r:.025},{x:1.1622,y:2.9123,r:.025},{x:-1.1685,y:2.645,r:.025},{x:1.1685,y:2.645,r:.025},{x:-1.1749,y:2.3747,r:.025},{x:1.1749,y:2.3747,r:.025},{x:-1.1814,y:2.1015,r:.025},{x:1.1814,y:2.1015,r:.025},{x:-1.1879,y:1.8252,r:.025},{x:1.1879,y:1.8252,r:.025},{x:-1.1945,y:1.5459,r:.025},{x:1.1945,y:1.5459,r:.025},{x:-1.0872,y:1.405,r:.025},{x:-.7279,y:1.405,r:.025},{x:-.3686,y:1.405,r:.025},{x:0,y:1.405,r:.025},{x:.3686,y:1.405,r:.025},{x:.7279,y:1.405,r:.025},{x:1.0872,y:1.405,r:.025},{x:-1.1621,y:.9491,r:.025},{x:-.8553,y:.9491,r:.025},{x:-.5392,y:.9491,r:.025},{x:-.2324,y:.9491,r:.025},{x:.2324,y:.9491,r:.025},{x:.5392,y:.9491,r:.025},{x:.8553,y:.9491,r:.025},{x:1.1621,y:.9491,r:.025},{x:-.8822,y:.7373,r:.025},{x:-.5881,y:.7373,r:.025},{x:-.2941,y:.7373,r:.025},{x:0,y:.7373,r:.025},{x:.2941,y:.7373,r:.025},{x:.5881,y:.7373,r:.025},{x:.8822,y:.7373,r:.025},{x:-1.0305,y:.5531,r:.025},{x:-.6558,y:.5531,r:.025},{x:-.2623,y:.5531,r:.025},{x:.2623,y:.5531,r:.025},{x:.6558,y:.5531,r:.025},{x:1.0305,y:.5531,r:.025}]});function S0(n=.084,e=.022,t=20){let i=e*.5,s=n*.042,a=e*.12,r=n-s,o=i-a,l=-i+a,c=[],u=[],p=[],f=[],g=[],M=0,h=(H,F,j,ee,$,de,oe,fe)=>(c.push(H,F,j),u.push(ee,$,de),p.push(oe,fe),M++),x=M;for(let H=0;H<=t;H++){let F=H/t,j=F*Math.PI*2,ee=Math.cos(j),$=Math.sin(j);h(ee*n,o,$*n,ee,0,$,F,1),h(ee*n,l,$*n,ee,0,$,F,0)}for(let H=0;H<t;H++){let F=x+H*2;f.push(F,F+2,F+1,F+1,F+2,F+3)}let S=Math.hypot(a,s),R=a/S,w=s/S,A=.49,D=.466,L=M;for(let H=0;H<=t;H++){let F=H/t*Math.PI*2,j=Math.cos(F),ee=Math.sin(F);h(j*n,o,ee*n,j*R,w,ee*R,.5+j*A,.5-ee*A),h(j*r,i,ee*r,j*R*.42,Math.sqrt(1-(R*.42)**2),ee*R*.42,.5+j*D,.5-ee*D)}for(let H=0;H<t;H++){let F=L+H*2;g.push(F,F+1,F+2,F+1,F+3,F+2)}let v=h(0,i,0,0,1,0,.5,.5),E=M;for(let H=0;H<=t;H++){let F=H/t*Math.PI*2,j=Math.cos(F),ee=Math.sin(F);h(j*r,i,ee*r,0,1,0,.5+j*D,.5-ee*D)}for(let H=0;H<t;H++)g.push(v,E+H+1,E+H);let z=M;for(let H=0;H<=t;H++){let F=H/t*Math.PI*2,j=Math.cos(F),ee=Math.sin(F);h(j*n,l,ee*n,j*R,-w,ee*R,.5-j*A,.5-ee*A),h(j*r,-i,ee*r,j*R*.42,-Math.sqrt(1-(R*.42)**2),ee*R*.42,.5-j*D,.5-ee*D)}for(let H=0;H<t;H++){let F=z+H*2;g.push(F,F+2,F+1,F+1,F+2,F+3)}let U=h(0,-i,0,0,-1,0,.5,.5),B=M;for(let H=0;H<=t;H++){let F=H/t*Math.PI*2,j=Math.cos(F),ee=Math.sin(F);h(j*r,-i,ee*r,0,-1,0,.5-j*D,.5-ee*D)}for(let H=0;H<t;H++)g.push(U,B+H,B+H+1);let O=new Gn;return O.setAttribute("position",new hn(c,3)),O.setAttribute("normal",new hn(u,3)),O.setAttribute("uv",new hn(p,2)),O.setIndex(f.concat(g)),O.addGroup(0,f.length,0),O.addGroup(f.length,g.length,1),O}function M0(n,e){return n.customProgramCacheKey=()=>e?"v29_photoreal_coin_face_v2":"v29_photoreal_coin_edge_v2",n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vCoinWorldPos;
        varying vec3 vCoinWorldNorm;
        varying vec2 vCoinLocalUv;
        varying vec3 vCoinLocalRight;`).replace("#include <project_vertex>",`vec4 cwp = vec4( transformed, 1.0 );
        #ifdef USE_INSTANCING
          cwp = instanceMatrix * cwp;
        #endif
        cwp = modelMatrix * cwp;
        vCoinWorldPos = cwp.xyz;
        vec3 cwn = objectNormal;
        vec3 cwr = vec3( 1.0, 0.0, 0.0 );
        #ifdef USE_INSTANCING
          cwn = mat3( instanceMatrix ) * cwn;
          cwr = mat3( instanceMatrix ) * cwr;
        #endif
        vCoinWorldNorm = normalize( mat3( modelMatrix ) * cwn );
        vCoinLocalRight = normalize( mat3( modelMatrix ) * cwr );
        vCoinLocalUv = uv;
        #include <project_vertex>`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCoinWorldPos;
        varying vec3 vCoinWorldNorm;
        varying vec2 vCoinLocalUv;
        varying vec3 vCoinLocalRight;

        vec3 evalEightLampReflection(float wx) {
          vec3 acc = vec3(0.0);
          float wSum = 0.0001;
          float d; float w;
          d = (wx + 1.035) / 0.21; w = exp(-d * d); acc += vec3(1.00, 0.54, 0.12) * w; wSum += w;
          d = (wx + 0.739) / 0.20; w = exp(-d * d); acc += vec3(1.00, 0.20, 0.24) * w; wSum += w;
          d = (wx + 0.444) / 0.20; w = exp(-d * d); acc += vec3(0.14, 0.74, 1.00) * w; wSum += w;
          d = (wx + 0.148) / 0.20; w = exp(-d * d); acc += vec3(0.16, 0.98, 0.40) * w; wSum += w;
          d = (wx - 0.148) / 0.20; w = exp(-d * d); acc += vec3(0.70, 0.30, 1.00) * w; wSum += w;
          d = (wx - 0.444) / 0.20; w = exp(-d * d); acc += vec3(1.00, 0.26, 0.78) * w; wSum += w;
          d = (wx - 0.739) / 0.20; w = exp(-d * d); acc += vec3(1.00, 0.34, 0.20) * w; wSum += w;
          d = (wx - 1.040) / 0.21; w = exp(-d * d); acc += vec3(1.00, 0.86, 0.18) * w; wSum += w;
          return acc / wSum;
        }

        float coinHash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }`).replace("#include <opaque_fragment>",`vec3 wn = normalize(vCoinWorldNorm);
        vec3 viewDirW = normalize(cameraPosition - vCoinWorldPos);
        float ndotv = clamp(abs(dot(wn, viewDirW)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.6);
        float topFacing = smoothstep(0.30, 0.88, wn.y);

        // 0. \u771F\u5B9E 304 \u7CBE\u51B2\u786C\u5E01\u6838\u5FC3\u5149\u5B66\u7279\u5F81\uFF1A\u653E\u5C04\u72B6\u8F66\u8F6E\u8F6C\u5149 (Cartwheel Luster) + \u5FAE\u78E8\u7802\u91D1\u5C5E\u95EA\u70B9\uFF01
        //    \u6BCF\u679A\u5E01\u56E0\u968F\u673A yaw \u671D\u5411\u4E0D\u540C\uFF0C\u4EA7\u751F\u72EC\u4E00\u65E0\u4E8C\u7684\u4EAE\u94F6 \u2194 \u6697\u67AA\u7070\u91D1\u5C5E\u9AD8\u53CD\u5DEE\u659C\u5149\uFF0C\u7EDD\u4E0D\u50CF\u753B\u7247\uFF01
        vec2 duv = vCoinLocalUv - vec2(0.5);
        float rad = length(duv);
        float dirDot = dot(normalize(vCoinLocalRight.xz + vec2(1e-4)), normalize(vec2(-0.52, 0.85)));
        vec2 lDir = normalize(vec2(dirDot, sqrt(max(0.0, 1.0 - dirDot * dirDot))));
        float angAlign = abs(dot(normalize(duv + vec2(1e-4)), lDir));
        float cartwheel = mix(0.68, 1.44, pow(angAlign, 2.2));
        float rimGleam = smoothstep(0.36, 0.48, rad) * (0.20 + 0.55 * pow(angAlign, 3.0));
        // \u5355\u53CD\u5FAE\u8DDD 304 \u4E0D\u9508\u94A2\u6781\u7EC6\u51B2\u538B\u5FAE\u9897\u7C92\u95EA\u70C1
        float microGrain = (coinHash21(floor(vCoinLocalUv * 180.0)) - 0.5) * 0.18;
        float faceMask = ${e?"1.0":"0.0"};
        if (faceMask > 0.5) {
          outgoingLight *= clamp(cartwheel + microGrain, 0.56, 1.56);
          outgoingLight += vec3(0.24, 0.245, 0.26) * rimGleam * topFacing * (0.55 + 0.45 * fresnel);
        } else {
          // \u6EDA\u82B1\u4FA7\u58C1\uFF1A\u5F3A\u5316\u7EAF\u6B63\u51B7\u94F6\u9AD8\u53CD\u5DEE\u5200\u950B\u95EA\u5149\uFF080 \u5F69\u8FB9\u6C61\u67D3\uFF01\uFF09
          float sideGlint = pow(clamp(abs(dot(wn.xz, normalize(vec2(0.42, 0.91)))), 0.0, 1.0), 3.0);
          outgoingLight *= (0.78 + 0.65 * sideGlint);
        }

        // 1. \u4E0B\u5E01\u6D77\u524D\u6392\u771F\u5B9E PBR \u91D1\u5C5E\u8868\u9762\u7684\u901A\u900F\u955C\u9762 8 \u5F69\u706F\u9AD8\u5149\u6298\u5C04\uFF08\u4E2D\u540E\u6392 100% \u4FDD\u6301\u7EAF\u51C0\u51DB\u51BD 304 \u94F6\u7070\uFF01\uFF09
        if (vCoinWorldPos.y > -0.22 && vCoinWorldPos.y < 0.30) {
          // \u4EC5\u843D\u5728\u6700\u524D 2~3 \u6392\u8FCE\u5149\u91D1\u5C5E\u9762\u4E0A\uFF0C\u4EE5\u9AD8\u5149\u53CD\u5C04\u6CE8\u5165\u800C\u975E\u628A\u94F6\u5E01\u5E95\u8272\u67D3\u810F\uFF01
          float deckFront = smoothstep(1.10, 1.60, vCoinWorldPos.z);
          float inLampSpan = 1.0 - smoothstep(0.96, 1.36, abs(vCoinWorldPos.x));
          vec3 lampCol = evalEightLampReflection(vCoinWorldPos.x);
          float specMask = deckFront * inLampSpan * topFacing * (0.48 + 0.52 * pow(angAlign, 1.6));
          outgoingLight = mix(outgoingLight, outgoingLight * (0.72 + 0.68 * lampCol), specMask * 0.55);
          outgoingLight += lampCol * specMask * (0.16 + 0.24 * fresnel);

          // \u4E24\u4FA7 2\xD79 \u6696\u9EC4\u706F\u6CE1\u5728\u5E01\u6D77\u5DE6\u53F3\u7FFC\u7684\u771F\u5B9E\u6696\u9999\u69DF\u4FA7\u5149
          float sideWarm = smoothstep(0.62, 1.24, abs(vCoinWorldPos.x)) * smoothstep(0.56, 1.52, vCoinWorldPos.z);
          outgoingLight *= mix(vec3(1.0), vec3(1.20, 1.05, 0.78), sideWarm * 0.68);
        } else if (vCoinWorldPos.y <= -0.34) {
          // 2. \u771F 3D \u7ACB\u4F53\u77E9\u5F62 304 \u5410\u5E01\u6DF1\u5751\u5185\u90E8\u9AD8\u53CD\u5DEE\u5355\u53CD\u94F6\u5149\uFF1A
          //    \u540E\u6392\u9760\u5410\u5E01\u5B54\u4E2D\u6027\u51B7\u94F6 -> \u524D\u6392\u8FCE\u9876\u706F\u4E0E\u53F3\u4FA7\u6696\u706F\u5448\u73B0\u6548\u679C\u56FE\u7EA7\u6696\u9999\u69DF\u91D1\u94F6\u539A\u5E01\u5806\uFF01
          float pitFront = smoothstep(1.58, 2.28, vCoinWorldPos.z);
          float pitRight = smoothstep(-1.32, -0.18, vCoinWorldPos.x);
          vec3 coldBack = vec3(1.06, 1.08, 1.12);
          vec3 warmFront = mix(vec3(1.30, 1.28, 1.24), vec3(1.64, 1.38, 0.94), 0.35 + 0.65 * pitRight);
          outgoingLight *= mix(coldBack, warmFront, pitFront);
          outgoingLight += vec3(0.24, 0.22, 0.18) * (0.35 + 0.65 * fresnel) * (0.45 + 0.55 * pitFront) * pow(angAlign, 1.8);
        }

        // \u67D4\u6027\u9AD8\u5149\u62A4\u66DD\u538B\u7F29\uFF1A\u9632\u6B62\u6781\u524D\u6392\u786C\u5E01\u7206\u767D\u4E22\u6D6E\u96D5\uFF0C\u4FDD\u4F4F\u6BCF\u4E00\u9897\u7687\u51A0\u4E0E\u73E0\u73AF\u7EC6\u8282\uFF01
        outgoingLight = outgoingLight / (vec3(1.0) + max(outgoingLight - vec3(1.65), vec3(0.0)) * 0.42);

        #include <opaque_fragment>`)},n}function v0(n={}){var o,l;let{face:e,edge:t}=Xc(),i=(o=n.faceNormalScale)!=null?o:.88,s=(l=n.edgeNormalScale)!=null?l:.62,a=M0(new gn({map:t.map,normalMap:t.normalMap,normalScale:new Xe(s,s),roughnessMap:t.roughnessMap,color:14475752,metalness:.97,roughness:.76,envMapIntensity:1.32}),!1),r=M0(new gn({map:e.map,normalMap:e.normalMap,normalScale:new Xe(i,i),roughnessMap:e.roughnessMap,color:14737114,metalness:.97,roughness:.72,envMapIntensity:1.34}),!0);return[a,r]}var b0=ni(()=>{Qi();id()});function T0(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function w0(n={}){let{coinRadius:e,coinThickness:t,upperDeck:i,lowerDeck:s,console:a,wingDeflector:r}=jn,o=Math.tan(r.angleRad),l=Math.sin(r.angleRad),c=a.pit,u=980,p=.94,f=88,g=3.2,M=4.4,h=tn.coinPlaneZ,x=-(tn.width*.5-e-.04),S=tn.width*.5-e-.04,R=tn.bonusRail.y,w=tn.bonusRail.halfW,A=tn.channels.y,D=tn.channels.xs,L=tn.channels.halfSpacing,v=S0(e,t,24),E=v0({faceNormalScale:.88,edgeNormalScale:.62}),z=new Ps(v,E,u);z.name="stainlessCoinOceanRealistic",z.castShadow=!1,z.receiveShadow=!1,z.frustumCulled=!1;let U=[new mt(16777215),new mt(16052716),new mt(15263200),new mt(16709096),new mt(14473942)],B=[],O=T0(20261228),H=0,F=0,j=0,ee=0,$=.806,de=1.282,oe=.584,fe=1.356,_e=Math.cos(Math.atan2(de-$,fe-oe)),Ie=$-e-.008,st=e/_e+.008,he=de-e-.006;function Ae(_,b){if(_===s){if(b<=oe)return[-Ie,Ie];if(b<=fe){let N=(b-oe)/(fe-oe),d=$+(de-$)*N-st;return[-d,d]}return[-he,he]}return[-Ie,Ie]}function Le(_,b){return _===s?Xs(b).y:_.topY}function ze(_,b,N,y,d,P=null){let W=y,G=0,X=null,ne=(e*1.18)**2,Y=(e*2.25)**2,J=y+t*d;for(let te=0;te<B.length;te++){let I=B[te];if(I===P||I.state!==_)continue;let q=I.x-b,Z=I.z-N,ce=q*q+Z*Z;if(ce<Y&&G++,ce<ne){let ae=I.y+t*.5;ae>W&&(W=ae,X=I)}}return{topY:Math.min(J,W),rawTopY:W,tooHigh:W>=y+t*(d-.6),nearbyCount:G,highestCoin:X}}function Te(){B.length=0,H=0,F=0,j=0;let _=T0(280952);function b({state:d,deck:P,minZ:W,maxZ:G,maxLayers:X,targetCount:ne,clusters:Y=[],overhangs:J=[]}){var xe,ge;let te=[],I=ie=>Ae(P,ie),q=ie=>Le(P,ie),Z=(ie,ye,pe)=>{let we=e*2.01,He=t*.88;for(let T=0;T<te.length;T++){let Fe=te[T];if(Math.abs(ye-Fe.y)<He){let Qe=ie-Fe.x,be=pe-Fe.z;if(Qe*Qe+be*be<we*we)return!0}}return!1},ce=(ie,ye)=>{let pe=q(ye),we=pe,He=e*1.45,T=0,Fe=0,Qe=0,be=0,at=!1;for(let Ke=0;Ke<te.length;Ke++){let ut=te[Ke];if((ie-ut.x)**2+(ye-ut.z)**2<He*He){let Ot=ut.y+t*.5;Ot>we&&(we=Ot)}}if(we>pe+t*.25){for(let Ke=0;Ke<te.length;Ke++){let ut=te[Ke],Ht=(ie-ut.x)**2+(ye-ut.z)**2,Ot=ut.y+t*.5;if(Ht<He*He&&Ot>=we-t*1.05){let pn=Math.sqrt(Ht);if(pn<e*.78&&(at=!0),pn<e*1.28){be++;let wn=1/(pn+.02);T+=ut.x*wn,Fe+=ut.z*wn,Qe+=wn}}}if(!at&&be<2)return null}let kt=(P===s?Xs(ye).tiltRx:0)+(_()-.5)*.018,Kt=(_()-.5)*.018;if(Qe>0&&we>pe+t*.25){let Ke=ie-T/Qe,ut=ye-Fe/Qe;kt+=Ai.clamp(ut/e*.11,-.13,.13),Kt+=Ai.clamp(-Ke/e*.11,-.13,.13)}return{y:we+t*.494,rx:kt,rz:Kt}},ae=(ie,ye,pe,we,He,T,Fe=!1)=>{te.push({state:d,x:ie,y:ye,z:pe,vx:0,vy:0,vz:0,rx:we,ry:T,rz:He,vrx:0,vry:0,vrz:0,scale:1,tint:_(),ao:1,glintBoost:Fe,bonusChecked:!1,channelChecked:!1,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0})},ue=e*2.03,ve=e*1.76,We=[],le=0;for(let ie=W+e*.45;ie<=G-e*.25;ie+=ve){let[ye,pe]=I(ie),we=le%2*(ue*.5);le++;for(let He=ye+e*.18+we;He<=pe-e*.18;He+=ue){let T=He+(_()-.5)*e*.08,Fe=ie+(_()-.5)*e*.08,[Qe,be]=I(Fe);if(T<Qe||T>be||Fe<W+e*.35||Fe>G-e*.18)continue;let at=P===s?Xs(Fe):{y:P.topY,tiltRx:0},pt=at.y+t*.494;Z(T,pt,Fe)||(ae(T,pt,Fe,at.tiltRx+(_()-.5)*.022,(_()-.5)*.022,_()*Math.PI*2),We.push({x:T,z:Fe}))}}for(let ie=0;ie<We.length&&!(te.length>=ne);ie++){let ye=We[ie],pe=ye.x+(ie%2===0?1:-1)*e*.96+(_()-.5)*e*.18,we=ye.z+e*.62+(_()-.5)*e*.18,[He,T]=I(we);if(pe<He||pe>T||we<W+e*.55||we>G-e*.25)continue;let Fe=ce(pe,we);Fe&&Fe.y<=q(we)+t*2.1&&!Z(pe,Fe.y,we)&&ae(pe,Fe.y,we,Fe.rx,Fe.rz,_()*Math.PI*2,_()<.28)}for(let ie of Y){let ye=ie.x,pe=ie.z,we=q(pe),He=P===s?Xs(pe).tiltRx:0;for(let T=0;T<ie.count;T++){T>0&&(ye+=(_()-.5)*e*.11,pe+=(_()-.5)*e*.11);let Fe=we+t*.494+T*t*.988;Z(ye,Fe,pe)||ae(ye,Fe,pe,He+(_()-.5)*.016,(_()-.5)*.016,_()*Math.PI*2,T>=ie.count-1)}}let Se=0,Re=ne*64;for(;te.length<ne&&Se++<Re;){let ie,ye;if(te.length>16&&_()<.62){let we=te[Math.floor(_()*te.length)];if(ie=we.x+(_()-.5)*e*1.15,ye=we.z+(_()-.5)*e*1.15,ye<W+e*.6||ye>G-e*.35)continue;let[He,T]=I(ye);if(ie<He||ie>T)continue}else{ye=W+e*.65+_()*Math.max(.05,G-W-e*1);let[we,He]=I(ye);if(He<=we)continue;ie=we+_()*(He-we)}let pe=ce(ie,ye);!pe||pe.y>q(ye)+t*X||Z(ie,pe.y,ye)||ae(ie,pe.y,ye,pe.rx,pe.rz,_()*Math.PI*2,pe.y>q(ye)+t*1.35&&_()<.32)}for(let ie of J){let ye=P===s?Xs(ie.z):{y:P.topY,tiltRx:0},pe=ie.count||1;for(let we=0;we<pe;we++){let He=ye.y+t*.494+we*t*.988;Z(ie.x,He,ie.z)||ae(ie.x+we*.004,He,ie.z,ye.tiltRx-(P===s?.012:0),(xe=ie.rz)!=null?xe:0,((ge=ie.yaw)!=null?ge:.6)+we*.9,!0)}}for(let ie=0;ie<te.length;ie++){let ye=te[ie],pe=0;for(let we=0;we<te.length;we++){if(ie===we)continue;let He=te[we],T=He.y-ye.y;if(T<=t*.12)continue;let Fe=Math.hypot(He.x-ye.x,He.z-ye.z);Fe<e*2.5&&(pe+=(1-Fe/(e*2.5))**1.8*(.65+.45*Math.min(1,T/(t*1.8))))}ye.ao=Math.max(.36,1-Math.min(.64,pe*.44)),B.push(ye)}}let N=-.2+e*.96;b({state:"upper",deck:i,minZ:N+.008,maxZ:i.baseMaxZ-.005,maxLayers:3.3,targetCount:260,clusters:[{x:-.6,z:.06,count:3},{x:-.2,z:.04,count:3},{x:.22,z:.06,count:3},{x:.6,z:.04,count:3},{x:-.6,z:.24,count:3},{x:-.22,z:.34,count:4},{x:.22,z:.26,count:4},{x:.6,z:.36,count:3},{x:0,z:.16,count:3},{x:-.44,z:.45,count:3},{x:.02,z:.46,count:4},{x:.44,z:.45,count:3}],overhangs:[{x:-.62,z:i.baseMaxZ-.022,yaw:.4,count:3},{x:-.4,z:i.baseMaxZ-.012,yaw:1.3,count:2},{x:-.18,z:i.baseMaxZ-.022,yaw:2.1,count:3},{x:.04,z:i.baseMaxZ-.012,yaw:.9,count:2},{x:.26,z:i.baseMaxZ-.022,yaw:1.8,count:3},{x:.48,z:i.baseMaxZ-.014,yaw:2.6,count:2},{x:.64,z:i.baseMaxZ-.024,yaw:1.5,count:2}]});let y=i.baseMaxZ+i.maxStroke+e*.96;b({state:"lower",deck:s,minZ:y,maxZ:s.lipStartZ+.05,maxLayers:4.4,targetCount:640,clusters:[{x:-.94,z:.96,count:3},{x:.94,z:.96,count:3},{x:-1.08,z:1.14,count:3},{x:1.08,z:1.14,count:3},{x:-1.2,z:1.32,count:3},{x:1.2,z:1.32,count:3},{x:-1.16,z:1.44,count:3},{x:-.74,z:1.46,count:4},{x:-.34,z:1.42,count:4},{x:.04,z:1.45,count:4},{x:.42,z:1.42,count:4},{x:.78,z:1.46,count:4},{x:1.16,z:1.44,count:3},{x:-.7,z:1.18,count:4},{x:-.34,z:1.2,count:4},{x:.02,z:1.16,count:4},{x:.38,z:1.2,count:4},{x:.72,z:1.18,count:4},{x:-.52,z:.98,count:3},{x:0,z:.96,count:3},{x:.52,z:.98,count:3}],overhangs:[{x:-1.2,z:s.maxZ-.036,rz:-.02,yaw:.3,count:2},{x:-.98,z:s.maxZ-.028,rz:.01,yaw:1.1,count:2},{x:-.76,z:s.maxZ-.036,rz:-.01,yaw:2,count:2},{x:-.54,z:s.maxZ-.028,rz:.02,yaw:.7,count:2},{x:-.32,z:s.maxZ-.034,rz:-.01,yaw:1.6,count:2},{x:-.1,z:s.maxZ-.028,rz:.01,yaw:2.5,count:2},{x:.12,z:s.maxZ-.034,rz:-.01,yaw:.4,count:2},{x:.34,z:s.maxZ-.028,rz:.02,yaw:1.9,count:2},{x:.56,z:s.maxZ-.034,rz:-.01,yaw:2.8,count:2},{x:.78,z:s.maxZ-.028,rz:.01,yaw:1.2,count:2},{x:1,z:s.maxZ-.036,rz:-.01,yaw:2.1,count:2},{x:1.2,z:s.maxZ-.034,rz:.01,yaw:.9,count:2}]})}function qe(){return B.length<u}function Dt(_=0,b=!1,N={}){if(!qe())return!1;let y=_===0?tn.chutes.left:tn.chutes.right,d=typeof N.timingQuality=="number"?N.timingQuality:Math.max(0,Math.min(1,1-ee*1.15));return B.push({state:"air_upper",x:y.x+(O()-.5)*.04,y:y.y-.05,z:h,vx:(O()-.5)*.18,vy:b?-1.45-O()*.45:-1.08,vz:0,rx:Math.PI*.5,ry:(O()-.5)*.24,rz:O()*Math.PI*2,vrx:0,vry:0,vrz:(O()-.5)*9,scale:.96,tint:O()*.45,ao:1,glintBoost:!0,bonusChecked:b,channelChecked:b,isRewardRain:b,isAutoHold:!!N.isAutoHold,timingQuality:d,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0}),!0}function Ze(_){var d,P,W,G,X;let b=(((d=c.chuteMinX)!=null?d:-1.08)+((P=c.chuteMaxX)!=null?P:-.42))*.5,N=Math.abs(((W=c.chuteMaxX)!=null?W:-.42)-((G=c.chuteMinX)!=null?G:-1.08))*.46;_.state="pit_slide",_.x=b+(O()-.5)*N*1.85,_.y=c.rampTopY-.012,_.z=c.rampTopZ+.015;let y=(O()-.5)*1.35;_.vx=y,_.vy=-.52-O()*.24,_.vz=.88+O()*.55,_.rx=.5,_.ry=O()*Math.PI*2,_.rz=(O()-.5)*.18,_.vrx=-1.6+(O()-.5)*1.6,_.vrz=(O()-.5)*1.8,_.scale=p,_.ao=.96,_.bounces=0,_.stateAge=0,(X=n.onPitChuteFlash)==null||X.call(n)}function Mt(_,b){if(!_.length)return;let N=e*p,y=t*p,d=N*1.94,P=d*d,W=c.botMinX+N*.92,G=c.botMaxX-N*.92,X=c.botMinZ+N*.45,ne=c.botMaxZ-N*.65;for(let te=0;te<3;te++)for(let I=0;I<_.length;I++){let q=_[I];for(let Z=I+1;Z<_.length;Z++){let ce=_[Z];if(Math.abs(q.y-ce.y)>=y*.85)continue;let ae=ce.x-q.x,ue=ce.z-q.z,ve=ae*ae+ue*ue;if(ve<P){let We=1,le=0,Se=.001;if(ve>1e-7)Se=Math.sqrt(ve),We=ae/Se,le=ue/Se;else{let xe=(I*1.7+Z*2.3)%(Math.PI*2);We=Math.cos(xe),le=Math.sin(xe)}let Re=(d-Se)*.48;q.x-=We*Re,q.z-=le*Re,ce.x+=We*Re,ce.z+=le*Re}}q.x<W?q.x=W:q.x>G&&(q.x=G),q.z<X?q.z=X:q.z>ne&&(q.z=ne)}let Y=(N*1.24)**2,J=Math.min(1,b*14);for(let te=0;te<_.length;te++){let I=_[te],q=c.floorY,Z=0,ce=0,ae=0,ue=0;for(let Se=0;Se<_.length;Se++){if(te===Se)continue;let Re=_[Se],xe=(I.x-Re.x)**2+(I.z-Re.z)**2;if(Re.y<I.y-y*.32&&xe<Y){q=Math.max(q,Re.y+y*.494);let ge=1/(Math.sqrt(xe)+.03);Z+=Re.x*ge,ce+=Re.z*ge,ae+=ge}else Re.y>I.y+y*.3&&xe<Y&&ue++}let ve=Math.min(c.floorY+y*4.8,q+y*.494);I.y+=(ve-I.y)*J;let We=.08,le=0;if(ae>0&&q>c.floorY+y*.25){let Se=I.x-Z/ae,Re=I.z-ce/ae;We=Ai.clamp(.1+Re/N*.32,-.22,.48),le=Ai.clamp(-Se/N*.32,-.34,.34)}I.rx+=(We-I.rx)*J,I.rz+=(le-I.rz)*J,I.ao+=(Math.max(.72,1-ue*.11)-I.ao)*J}}function ft(){let _=0;for(let b=B.length-1;b>=0;b--){let N=B[b].state;(N==="pit"||N==="pit_slide"||N==="pit_chute_delay")&&(B.splice(b,1),_++)}return H=0,_}function Me(_,b){let{leftPivot:N,rightPivot:y,armLen:d}=tn.wipers,P=_===0?N:y,W=_===0?Math.cos(b):-Math.cos(b),G=-Math.sin(b);return{ax:P.x,ay:P.y,bx:P.x+W*d,by:P.y+G*d,side:_}}function De(_,b,N){var I;if(_.wiperHitCooldown>0)return;let y=b.bx-b.ax,d=b.by-b.ay,P=y*y+d*d;if(P<1e-6)return;let W=Math.max(.05,Math.min(1.06,((_.x-b.ax)*y+(_.y-b.ay)*d)/P)),G=b.ax+y*W,X=b.ay+d*W,ne=_.x-G,Y=_.y-X,J=e*.86+.044,te=ne*ne+Y*Y;if(te<J*J&&te>1e-7){let q=Math.sqrt(te),Z=ne/q,ce=Y/q;ce<0&&_.vy<0&&(Z=-Z,ce=Math.abs(ce)),_.x=G+Z*(J+.01),_.y=X+ce*(J+.01);let ae=_.vx*Z+_.vy*ce;if(ae<0){_.vx-=(1+.44)*ae*Z,_.vy=Math.min(.32,_.vy-(1+.44)*ae*ce);let ve=b.side===0?1:-1,We=(.95+Math.abs(Z)*1.25)*ve;_.vx=_.vx*.55+We+N*(b.side===0?-.48:.48),Math.abs(_.vx)<.62&&(_.vx=(_.vx>=0?1:-1)*.68),_.vrz=(O()-.5)*15,_.wiperHitCooldown=.14,(I=n.onPinBounce)==null||I.call(n,_.x,Math.abs(ae)+1.2)}}}let Ee=new Map;function Ge(_,b,N,y,d){var le,Se,Re;let P=e*2.22,W=e*2,G=W*W,X=b===i,ne=X?g:M;for(let xe=0;xe<_.length;xe++){let ge=_[xe];ge._prevX=ge.x,ge._prevZ=ge.z,ge._driven=ge.justLanded>0,ge.justLanded>0&&(ge.justLanded=Math.max(0,ge.justLanded-d))}let Y=!X&&y>5e-5,J=X&&y<-5e-5,te=0,I=0,q=-.2+e*.96;for(let xe=0;xe<_.length;xe++){let ge=_[xe];if(X)ge.z<q&&(ge.z=q,(J||ge.justLanded>0)&&(ge._driven=!0));else{let ie=N+e*.96;ge.z<ie&&(ge.z=ie,Y&&(ge._driven=!0))}}let Z=()=>{Ee.clear();for(let xe=0;xe<_.length;xe++){let ge=_[xe],ie=Le(b,ge.z),ye=Math.max(0,Math.round((ge.y-ie)/t)),pe=Math.floor(ge.x/P),we=Math.floor(ge.z/P),He=ye<<16^pe+128<<8^we+128,T=Ee.get(He);T||(T=[],Ee.set(He,T)),T.push(ge)}},ce=!1;for(let xe=0;xe<_.length;xe++)if(_[xe]._driven){ce=!0;break}if(ce){for(let ie=0;ie<6;ie++){Z();for(let ye=0;ye<_.length;ye++){let pe=_[ye];if(!pe._driven)continue;let we=Le(b,pe.z),He=Math.max(0,Math.round((pe.y-we)/t)),T=Math.floor(pe.x/P),Fe=Math.floor(pe.z/P);for(let at=-1;at<=1;at++)for(let pt=-1;pt<=1;pt++){let kt=He<<16^T+at+128<<8^Fe+pt+128,Kt=Ee.get(kt);if(Kt)for(let Ke=0;Ke<Kt.length;Ke++){let ut=Kt[Ke];if(ut===pe||Math.abs(pe.y-ut.y)>=t*.72)continue;let Ht=ut.x-pe.x,Ot=ut.z-pe.z,pn=Ht*Ht+Ot*Ot;if(pn<G&&pn>1e-7){let wn=Math.sqrt(pn),Qn=!X&&ut.z>s.lipStartZ?.54:1,ei=(W-wn)*.78*Qn,Vn=Ht/wn,C=Ot/wn;ut.x+=Vn*ei,ut.z+=C*ei,pe.x-=Vn*ei*.16,pe.z-=C*ei*.16;let[k,re]=Ae(b,ut.z);if(ut.x<k){let K=k-ut.x;ut.x=k,pe.x+=K*.85}else if(ut.x>re){let K=ut.x-re;ut.x=re,pe.x-=K*.85}ut._driven=!0,te++,I+=ut.x}}}let[Qe,be]=Ae(b,pe.z);if(pe.x<Qe?pe.x=Qe:pe.x>be&&(pe.x=be),X)pe.z<q&&(pe.z=q);else{let at=N+e*.96;pe.z<at&&(pe.z=at)}}}if(X&&J){let ie=0,ye=0,pe=0;for(let we=0;we<_.length;we++){let He=_[we],T=He.z-He._prevZ;He._driven&&T>3e-4&&(ie+=T,ye+=He.x,pe++)}if(pe>0){let we=ye/pe,He=Math.min(Math.abs(y)*.38,ie/pe*.26);for(let T=0;T<_.length;T++){let Fe=_[T],Qe=Math.abs(Fe.x-we);Qe<.36&&(Fe.z+=He*(1-Qe/.36*.62),Fe._driven=!0)}}}else if(!X&&Y){let ie=0,ye=0,pe=0,we=0;for(let He=0;He<_.length;He++){let T=_[He],Fe=T.z-T._prevZ;T._driven&&Fe>3e-4&&T.z<s.lipStartZ-.05&&(ie+=Fe,ye+=T.x,we+=(le=T.timingQuality)!=null?le:.55,pe++)}if(pe>0){let He=ye/pe,T=we/pe,Fe=Math.max(.7,1-Math.abs(He)*.38),Qe=.74+T*.38,be=Math.min(y*.21,ie/pe*.16)*Fe*Qe;if(be>6e-5)for(let at=0;at<_.length;at++){let pt=_[at];if(pt.z>N+e*1.1){let kt=Math.abs(pt.x-He);if(kt<.4){let Kt=1-kt/.4*.58,Ke=pt.z>s.lipStartZ?.48:1;if(pt.z+=be*Kt*Ke,Math.abs(pt.x)>.52){let ut=pt.x>=0?1:-1;pt.x+=ut*be*Kt*.24;let[Ht,Ot]=Ae(b,pt.z);pt.x<Ht?pt.x=Ht:pt.x>Ot&&(pt.x=Ot)}pt._driven=!0,te++,I+=pt.x}}}}}Z();let xe=_.slice().sort((ie,ye)=>ie.y-ye.y),ge=(e*1.15)**2;for(let ie=0;ie<xe.length;ie++){let ye=xe[ie],pe=Le(b,ye.z),we=Math.max(0,Math.round((ye.y-pe)/t));if(we===0)continue;let He=Math.floor(ye.x/P),T=Math.floor(ye.z/P),Fe=0,Qe=0,be=0,at=we-1;for(let pt=-1;pt<=1;pt++)for(let kt=-1;kt<=1;kt++){let Kt=at<<16^He+pt+128<<8^T+kt+128,Ke=Ee.get(Kt);if(Ke)for(let ut=0;ut<Ke.length;ut++){let Ht=Ke[ut];(ye.x-Ht._prevX)**2+(ye.z-Ht._prevZ)**2<ge&&(Fe+=Ht.x-Ht._prevX,Qe+=Ht.z-Ht._prevZ,be++)}}if(be>0){let pt=Fe/be*.94,kt=Qe/be*.94;if(Math.abs(pt)>1e-6||Math.abs(kt)>1e-6){ye.x+=pt,ye.z+=kt;let[Kt,Ke]=Ae(b,ye.z);ye.x<Kt?ye.x=Kt:ye.x>Ke&&(ye.x=Ke)}}}te>=8&&((Se=n.onCoinPileRustle)==null||Se.call(n,I/te,Math.min(1,te/28)))}Z();let ae=(e*1.18)**2,ue=(e*2.2)**2,ve=0,We=0;for(let xe=0;xe<_.length;xe++){let ge=_[xe];ge.vx=0,ge.vz=0;let ie=X?{y:i.topY,tiltRx:0}:Xs(ge.z),ye=ie.y,pe=ye,we=0,He=0,T=0,Fe=0,Qe=1/0,be=0,at=Math.max(0,Math.round((ge.y-ye)/t)),pt=Math.floor(ge.x/P),kt=Math.floor(ge.z/P);if(at>0)for(let k=1;k<=2;k++){let re=at-k;if(re<0)break;for(let K=-1;K<=1;K++)for(let se=-1;se<=1;se++){let Ne=re<<16^pt+K+128<<8^kt+se+128,Ye=Ee.get(Ne);if(Ye)for(let Pe=0;Pe<Ye.length;Pe++){let Be=Ye[Pe];if(Be===ge||Be.y>=ge.y-t*.35)continue;let nt=(ge.x-Be.x)**2+(ge.z-Be.z)**2;if(nt<ae){let ot=Math.sqrt(nt),Bt=Be.y+t*.5;Bt>pe&&(pe=Bt),ot<Qe&&(Qe=ot),Fe++;let lt=1/(ot+.02);we+=Be.x*lt,He+=Be.z*lt,T+=lt}}}}let Kt=ye+t*ne,Ke=ge.y>Kt+t*.15,ut=Qe<e*.78||Fe>=2,Ht=at>=1&&T>0&&!ut&&(ge._driven||ge.justLanded>0);if(Ke||Ht){let k=T>0?ge.x-we/T:O()-.5,re=T>0?ge.z-He/T:.65,K=Math.hypot(k,re);if(K<.008){let Pe=(O()-.5)*Math.PI*1.1;k=Math.sin(Pe),re=Math.max(.25,Math.cos(Pe)),K=Math.hypot(k,re)}let se=(Ke?2.4:1.45)*e*d*6.5;ge.x+=k/K*se,ge.z+=re/K*se;let[Ne,Ye]=Ae(b,ge.z);ge.x=Math.max(Ne,Math.min(Ye,ge.x)),X&&ge.z<q&&(ge.z=q),ge.justLanded=Math.max(ge.justLanded,.12),ve++,We+=ge.x}let Ot=at+1;for(let k=-1;k<=1;k++)for(let re=-1;re<=1;re++){let K=Ot<<16^pt+k+128<<8^kt+re+128,se=Ee.get(K);if(se)for(let Ne=0;Ne<se.length;Ne++){let Ye=se[Ne];if(Ye.y<=ge.y+t*.25)continue;let Pe=(ge.x-Ye.x)**2+(ge.z-Ye.z)**2;Pe<ue&&(be+=1-Math.sqrt(Pe)/(e*2.2))}}let pn=Math.max(.36,1-Math.min(.64,be*.46));ge.ao+=(pn-ge.ao)*Math.min(1,d*8);let wn=ie.tiltRx,Qn=0;if(T>0&&pe>ye+t*.2){let k=ge.x-we/T,re=ge.z-He/T;wn+=Ai.clamp(re/e*.13,-.16,.16),Qn+=Ai.clamp(-k/e*.13,-.16,.16)}if(!X&&ge.z>s.maxZ-e*.16){let k=ge.z-(s.maxZ-e*.16);wn=Math.min(.36,ie.tiltRx+k*2.8)}let ei=Math.min(Kt,pe+t*.494);ge.y>ei?ge.y=Math.max(ei,ge.y-7.5*d):ge.y<ei&&(ge.y=Math.min(ei,ge.y+6.5*d)),ge.rx+=(wn-ge.rx)*Math.min(1,d*12),ge.rz+=(Qn-ge.rz)*Math.min(1,d*12);let[Vn,C]=Ae(b,ge.z);ge.x<Vn?ge.x=Vn:ge.x>C&&(ge.x=C)}ve>=2&&((Re=n.onCoinPileRustle)==null||Re.call(n,We/ve,Math.min(.85,ve*.25)))}let ke=0,St=0,tt=.48,gt=.48,vt=new En,Lt=new mt;function V(_,b,N=.48,y=.48){var ae,ue,ve,We,le,Se,Re,xe,ge,ie,ye,pe,we;let d=Math.min(.033,Math.max(.001,_));ke+=d*2.25;let P=i.maxStroke*.5*(1-Math.cos(ke));ee=i.maxStroke>0?P/i.maxStroke:0;let W=P-St;St=P;let G=i.baseMaxZ+P,X=(N-tt)/d,ne=(y-gt)/d;tt=N,gt=y;let Y=Me(0,N),J=Me(1,y),te=[],I=[],q=[];for(let He=B.length-1;He>=0;He--){let T=B[He];if(T.age+=d,T.stateAge=(T.stateAge||0)+d,T.wiperHitCooldown>0&&(T.wiperHitCooldown=Math.max(0,T.wiperHitCooldown-d)),T.state==="air_upper"){if(T.vy-=14*d,T.vy=Math.max(T.vy,-6.2),T.x+=T.vx*d,T.y+=T.vy*d,T.rz+=T.vrz*d,T.x<x?(T.x=x,T.vx=Math.abs(T.vx)*.55):T.x>S&&(T.x=S,T.vx=-Math.abs(T.vx)*.55),T.y>2.82&&(T.wiperZoneTime=(T.wiperZoneTime||0)+d,T.wiperZoneTime<.52?(De(T,Y,X),De(T,J,ne)):(T.vy=Math.min(T.vy,-1.85),Math.abs(T.vx)<.45&&(T.vx=(T.x>=0?1:-1)*.55))),T.stateAge<2.2)for(let Qe=0;Qe<md.length;Qe++){let be=md[Qe],at=T.x-be.x,pt=T.y-be.y,kt=e*.86+be.r,Kt=at*at+pt*pt;if(Kt<kt*kt&&Kt>1e-6){let Ke=Math.sqrt(Kt),ut=at/Ke,Ht=pt/Ke;T.x=be.x+ut*(kt+.006),T.y=be.y+Ht*(kt+.006);let Ot=T.vx*ut+T.vy*Ht;Ot<0&&(T.vx-=(1+.44)*Ot*ut,T.vy=Math.min(.8,T.vy-(1+.44)*Ot*Ht),Math.abs(ut)<.25&&(T.vx=(at>=0?1:-1)*(.9+O()*.38)),T.vrz=(O()-.5)*14,(ae=n.onPinBounce)==null||ae.call(n,T.x,Math.abs(Ot)))}}if(!T.bonusChecked&&T.y<=R&&(T.bonusChecked=!0,Math.abs(T.x-b)<=w&&((ue=n.onHitBonusCard)==null||ue.call(n,T.x,!T.isAutoHold))),!T.channelChecked&&T.y<=A){T.channelChecked=!0;let Qe=-1,be=L;for(let at=0;at<D.length;at++){let pt=Math.abs(T.x-D[at]);pt<be&&(be=pt,Qe=at)}Qe>=0&&((ve=n.onPassChannel)==null||ve.call(n,Qe))}if(Math.abs(T.x)>r.innerX-e*.25){let Qe=r.innerY+Math.max(0,Math.abs(T.x)-r.innerX)*o+e*.72;if(T.y<=Qe){let be=T.x<0?-1:1,at=Math.abs(T.vy);T.state="wing_slide",T.stateAge=0,T.wingSide=be,T.y=Qe,T.z=Math.max(r.minZ+e*.7,Math.min(r.maxZ-e*.7,T.z+.09)),T.vx=-be*Math.min(2.2,Math.max(.88,at*.22+.55)),T.vy=-Math.abs(T.vx)*o,T.vz=.26+O()*.16,T.vrz=be*16,T.scale=1,(We=n.onPinBounce)==null||We.call(n,T.x,Math.min(3.5,at*.65));continue}}let Fe=ze("upper",T.x,T.z+.08,i.topY,g,T);if(T.y<=Fe.topY+e*.88||T.stateAge>2.8){let Qe=Math.abs(T.vy);T.state="land_bounce",T.stateAge=0,T.y=Fe.topY+e*.88,T.vy=Math.min(1.65,Math.max(.65,Qe*.25));let be=T.isAutoHold||((le=T.timingQuality)!=null?le:.5)<.35?1.38:1,at=(Fe.tooHigh?1.05:Fe.nearbyCount>0?.52:.2)*be;T.vx=T.vx*.35+(O()-.5)*at,T.vz=.4+O()*(Fe.tooHigh?.56:.28),T.vrx=-8.8,T.scale=1,T.bounces=1,(Se=n.onCoinLand)==null||Se.call(n,T.x,Qe,"upper",Fe.nearbyCount)}}else if(T.state==="wing_slide"){let Fe=T.wingSide||(T.x<0?-1:1);T.vx+=-Fe*(11.5*l)*d,T.x+=T.vx*d,T.z=Math.min(r.maxZ-e*.6,T.z+T.vz*d);let Qe=Math.abs(T.x);T.y=r.innerY+Math.max(0,Qe-r.innerX)*o+e*.72,T.rz+=T.vrz*d,T.rx=Math.max(.35,T.rx-2.6*d),(Qe<=r.innerX-e*.16||T.stateAge>.75)&&(T.state="land_bounce",T.stateAge=0,T.x=Fe*Math.min(Qe,r.innerX-e*.35),T.vx=-Fe*Math.min(1.15,Math.max(.45,Math.abs(T.vx)*.58)),T.vy=-.35,T.vz=.36+O()*.18,T.vrx=-8.2,T.bounces=0)}else if(T.state==="land_bounce"){T.vy-=15.2*d,T.x+=T.vx*d,T.y+=T.vy*d,T.z+=T.vz*d,T.vx*=.92,T.vz*=.91;let[Fe,Qe]=Ae(i,T.z);T.x<Fe?(T.x=Fe,T.vx=Math.abs(T.vx)*.38):T.x>Qe&&(T.x=Qe,T.vx=-Math.abs(T.vx)*.38);let be=tn.z+e*.96;T.z<be&&(T.z=be),T.z>G-e*.4&&(T.z=G-e*.4,T.vz*=-.25),T.rx=Math.max(0,T.rx+T.vrx*d),T.rz*=.86;let at=ze("upper",T.x,T.z,i.topY,g,T),pt=Math.sin(T.rx)*e+Math.cos(T.rx)*t*.502;(T.y<=at.topY+pt||T.stateAge>.65)&&(T.y=at.topY+pt,T.bounces<2&&Math.abs(T.vy)>.52&&T.stateAge<.5?(T.vy=Math.abs(T.vy)*.25,T.bounces++,(Re=n.onCoinBounce)==null||Re.call(n,T.x,at.nearbyCount)):(T.state="upper",T.stateAge=0,T.y=Math.min(i.topY+t*g,at.topY+t*.502),T.vx=0,T.vy=0,T.vz=0,T.rx=0,T.rz=0,T.ao=1,T.justLanded=.32))}else if(T.state==="upper")T.z+=W,T.z>G+e*.38?(T.state="fall_step",T.stateAge=0,T.vy=-.18,T.vz=.38+O()*.16,T.vx=(O()-.5)*.26,T.vrx=6.2+O()*4.2,T.vrz=(O()-.5)*4):te.push(T);else if(T.state==="fall_step"){T.vy-=12.2*d,T.x+=T.vx*d,T.y+=T.vy*d,T.z+=T.vz*d,T.rx+=T.vrx*d,T.rz+=T.vrz*d;let[Fe,Qe]=Ae(s,T.z);T.x<Fe?(T.x=Fe,T.vx=Math.abs(T.vx)*.35):T.x>Qe&&(T.x=Qe,T.vx=-Math.abs(T.vx)*.35);let be=Xs(T.z).y,at=ze("lower",T.x,T.z,be,M,T);if(T.y<=at.topY+t*.55||T.stateAge>1.2){let pt=Math.abs(T.vy);T.state="lower",T.stateAge=0,T.y=Math.min(be+t*M,at.topY+t*.52);let kt=i.baseMaxZ+i.maxStroke+e*.45;T.z=Math.max(G+e*.62,Math.min(kt,T.z));let[Kt,Ke]=Ae(s,T.z);T.x=Math.max(Kt,Math.min(Ke,T.x)),T.vx=0,T.vy=0,T.vz=0,T.rx=(O()-.5)*.03,T.rz=(O()-.5)*.03,T.justLanded=.42,(xe=n.onCoinLand)==null||xe.call(n,T.x,pt,"lower",at.nearbyCount)}}else if(T.state==="lower"){let Fe=g0(T.z)-e*.45;T.z>s.maxZ+e*.08?Math.abs(T.x)>.68?(T.state="fall_gutter",T.stateAge=0,T.vy=-.32,T.vx=(T.x>=0?1:-1)*(.28+O()*.14),T.vz=.24,T.vrz=(T.x>=0?-1:1)*7):(T.state="fall_collect",T.stateAge=0,T.vy=-.26,T.vz=.38+O()*.18,T.vrx=8.8+O()*5,T.vrz=(O()-.5)*5):T._driven&&T.z>1.26&&Math.abs(T.x)>=Fe-.008?(T.state="fall_gutter",T.stateAge=0,T.vy=-.3,T.vx=(T.x>=0?1:-1)*(.34+O()*.12),T.vz=.18,T.vrz=(T.x>=0?-1:1)*8.2):I.push(T)}else if(T.state==="fall_gutter")T.vy-=14.2*d,T.x+=T.vx*d,T.y+=T.vy*d,T.z+=T.vz*d*.35,T.rz+=T.vrz*d,T.y<-.14&&(j++,(ge=n.onCoinGutterDrain)==null||ge.call(n,T.x),B.splice(He,1));else if(T.state==="fall_collect")T.vy-=14*d,T.x+=T.vx*d,T.y+=T.vy*d,T.z=Math.min(s.maxZ+.025,T.z+T.vz*d*.35),T.rx+=T.vrx*d,T.rz+=T.vrz*d,T.y<-.1&&(F++,(ie=n.onCoinScored)==null||ie.call(n),T.state="pit_chute_delay",T.chuteDelay=.08+O()*.06,T.scale=1e-4);else if(T.state==="pit_chute_delay")T.chuteDelay-=d,T.chuteDelay<=0&&Ze(T);else if(T.state==="pit_slide"){T.vy-=11.4*d,T.x+=T.vx*d,T.y+=T.vy*d,T.z+=T.vz*d,T.rx=Math.max(0,T.rx+T.vrx*d),T.rz+=T.vrz*d;let Fe=e*p*.92;T.x<c.botMinX+Fe?(T.x=c.botMinX+Fe,T.vx=Math.abs(T.vx)*.42):T.x>c.botMaxX-Fe&&(T.x=c.botMaxX-Fe,T.vx=-Math.abs(T.vx)*.42),T.z>c.botMaxZ-e*p*.65&&(T.z=c.botMaxZ-e*p*.65,T.vz=-Math.abs(T.vz)*.32);let Qe=ze("pit",T.x,T.z,c.floorY,4.8,T);if(T.y<=Qe.topY+t*p*.55||T.stateAge>.85){let be=Math.abs(T.vy);T.bounces===0&&((ye=n.onPitImpact)==null||ye.call(n,T.x,H,be)),H>=f?((pe=n.onPitOverflow)==null||pe.call(n),B.splice(He,1)):T.bounces<1&&be>.58&&T.stateAge<.52?(T.y=Qe.topY+t*p*.55,T.vy=Math.min(.36,be*.24),T.vx*=.65,T.vz*=.68,T.vrx*=.4,T.bounces++):(T.state="pit",T.stateAge=0,T.y=Math.min(c.floorY+t*p*4.8,Qe.topY+t*p*.494),T.rx=.06+(O()-.5)*.08,T.rz=(O()-.5)*.08,T.vy=0,H++,q.push(T))}}else T.state==="pit"&&q.push(T)}Ge(te,i,G,W,d),Ge(I,s,G,W,d),Mt(q,d);let Z=Math.min(B.length,u);z.count=Z;let ce=new mt;for(let He=0;He<Z;He++){let T=B[He];vt.position.set(T.x,T.y,T.z),vt.rotation.set(T.rx,T.ry,T.rz),vt.scale.setScalar(T.scale),vt.updateMatrix(),z.setMatrixAt(He,vt.matrix);let Fe=Math.min(U.length-1,Math.floor(T.tint*U.length));Lt.copy(U[Fe]);let Qe=T.glintBoost?1.07:1;Lt.multiplyScalar(((we=T.ao)!=null?we:1)*Qe),z.setColorAt(He,Lt)}return z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),{pushOffset:P,activeCount:Z,pitVisualCount:H}}function qt(){let _=[];for(let b=0;b<B.length;b++)B[b].state==="lower"&&_.push({idx:b,x:B[b].x,z:B[b].z});return _}function yt(){let _=i.topY,b=s.topY;for(let N=0;N<B.length;N++){let y=B[N];y.state==="upper"&&y.y>_&&(_=y.y),y.state==="lower"&&y.y>b&&(b=y.y)}return{maxUpperY:Number(_.toFixed(4)),maxLowerY:Number(b.toFixed(4)),upperLayers:Number(((_-i.topY)/t).toFixed(2)),lowerLayers:Number(((b-s.topY)/t).toFixed(2))}}function Nt(){let _=0;for(let b=0;b<B.length;b++){let N=B[b].state;(N==="air_upper"||N==="wing_slide"||N==="land_bounce"||N==="fall_step"||N==="fall_collect"||N==="pit_chute_delay"||N==="pit_slide")&&_++}return _}function m(){let _=0;for(let b=0;b<B.length;b++){let N=B[b];N.state==="air_upper"&&N.y>2.8&&N.stateAge>1.2&&_++}return _}return Te(),{mesh:z,step:V,spawnCoinFromChute:Dt,collectPitCoins:ft,reset:Te,getCount:()=>B.length,getPitCount:()=>H,getPushPhaseRatio:()=>ee,getActiveFlyingCount:Nt,getStuckWiperCoinCount:m,getDrainStats:()=>({scoredCount:F,gutterDrainCount:j}),getLowerCoinsSnapshot:qt,getMaxDeckCoinHeights:yt}}var E0=ni(()=>{Qi();b0();gd();To()});function A0(n=Date.now()){let e=xr(n);return{schemaVersion:31,claimedWelcome99:!0,balance:ht.WELCOME_COINS,totalWon:0,totalInserted:0,jp1:ht.JACKPOTS.jp1.init,jp2:ht.JACKPOTS.jp2.init,jp3:ht.JACKPOTS.jp3.init,allPool:ht.JACKPOTS.allPool.init,fruitScores:ht.FRUIT_INIT_SCORES.slice(),pendingSpins:0,rewardRainQueue:0,lastEnergyTs:n,lastSaveTs:n,signInDays:0,lastSignInDate:"",dailyDate:e,dailyAdCount:0,lastAdTs:0,dailyReliefCount:0,bigWinCount:0,claimedChallengeIds:[],bgmEnabled:!0,sfxEnabled:!0}}function Yc(n,e=Date.now()){let t=ht.ENERGY_CAP,i=ht.ENERGY_INTERVAL_SEC*1e3;if(n.balance>=t)return n.lastEnergyTs=e,{gained:0,nextSec:ht.ENERGY_INTERVAL_SEC};let s=typeof n.lastEnergyTs=="number"&&n.lastEnergyTs>0?n.lastEnergyTs:e,a=Math.max(0,e-s),r=Math.floor(a/i),o=0;r>0&&(o=Math.min(t-Math.floor(n.balance),r),n.balance+=o,n.balance>=t?n.lastEnergyTs=e:n.lastEnergyTs=s+r*i);let l=n.balance>=t?i:Math.max(0,i-(e-n.lastEnergyTs));return{gained:o,nextSec:Math.ceil(l/1e3)}}function Ys(n,e=Date.now()){let t=xr(e);return n.dailyDate!==t&&(n.dailyDate=t,n.dailyAdCount=0,n.dailyReliefCount=0),t}function C0(){let n=Date.now(),e=Hp(oa,null);if(!e||typeof e!="object"||e.schemaVersion!==31){let s=A0(n);return Hc(oa,s),{profile:s,isNewUser:!0,offlineRecovered:0}}let t={...A0(n),...e,claimedChallengeIds:Array.isArray(e.claimedChallengeIds)?e.claimedChallengeIds.slice(0,16):[],bgmEnabled:e.bgmEnabled!==!1,sfxEnabled:e.sfxEnabled!==!1,fruitScores:Array.isArray(e.fruitScores)&&e.fruitScores.length===8?e.fruitScores.map(s=>Math.max(8,Math.min(ht.FRUIT_MAX_SCORE,Math.floor(s)))):ht.FRUIT_INIT_SCORES.slice()};Ys(t,n);let{gained:i}=Yc(t,n);return Hc(oa,t),{profile:t,isNewUser:!1,offlineRecovered:i}}function qs(n){n.lastSaveTs=Date.now(),Hc(oa,n)}async function R0(){let n=await r0(oa);if(!n||typeof n!="object"||n.schemaVersion!==31)return null;let e=Date.now();Ys(n,e);let{gained:t}=Yc(n,e);return{profile:n,offlineRecovered:t}}async function P0(n){return a0(oa,n)}function I0(n){s0(n)}var oa,L0=ni(()=>{Bs();So();_o();oa="magic_coin_pusher_global_v1_profile"});function wo(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ns(n=[]){let e=[];for(let t=0;t<8;t++)n.includes(t)||e.push(t);return e[Math.floor(Math.random()*e.length)]}function yS(n){let e=[[0,1,2],[3,4,5],[6,7,0]],t=(s,a,r=9)=>{let o=0;for(let l=0;l<3;l++)for(let c=0;c<3;c++)s[l][c]===oi&&o++;if(o>r)return!0;for(let l of xs){let[c,u,p]=l.cells,f=s[c[0]][c[1]],g=s[u[0]][u[1]],M=s[p[0]][p[1]];if(f===g&&g===M&&!a.includes(l.lineId))return!0}return!1},i=(s,a,r=1)=>{let o=new Set(s.map(([u,p])=>`${u},${p}`));for(let u=0;u<40;u++){for(let p=0;p<3;p++)for(let f=0;f<3;f++)o.has(`${p},${f}`)||(e[p][f]=Math.floor(Math.random()*8));if(!t(e,a,r))return e}let l=[0,1,2,3,4,5,6,7],c=0;for(let u=0;u<3;u++)for(let p=0;p<3;p++)o.has(`${u},${p}`)||(e[u][p]=l[c++%8]);return e};if(n==="all_bonus"){for(let s=0;s<3;s++)for(let a=0;a<3;a++)e[s][a]=oi;return e}if(n==="jp1")return e[1][0]=e[1][1]=e[1][2]=oi,i([[1,0],[1,1],[1,2]],["row1"],3);if(n==="jp2")return e[0][0]=e[0][1]=e[0][2]=oi,i([[0,0],[0,1],[0,2]],["row0"],3);if(n==="jp3")return e[2][0]=e[2][1]=e[2][2]=oi,i([[2,0],[2,1],[2,2]],["row2"],3);if(n==="fruit_all"){let s=ns(),a=ns([s]),r=ns([s,a]);return e[0]=[s,s,s],e[1]=[a,a,a],e[2]=[r,r,r],e}if(n==="mini_mary"){let s=Math.random()<.35?oi:ns();return e[0][0]=e[1][1]=e[2][2]=s,i([[0,0],[1,1],[2,2]],["diag1"],s===oi?3:1)}if(n==="mini_stack"){let s=Math.random()<.35?oi:ns();return e[2][0]=e[1][1]=e[0][2]=s,i([[2,0],[1,1],[0,2]],["diag2"],s===oi?3:1)}if(n==="mini_hats"){let s=[wo(0,2),0],a=[wo(0,2),2];return e[s[0]][s[1]]=oi,e[a[0]][a[1]]=oi,i([s,a],[],2)}if(n==="double_line"){let s=[0,1,2],a=s[Math.floor(Math.random()*3)],r=s.filter(u=>u!==a),o=ns(),l=ns([o]);e[r[0]]=[o,o,o],e[r[1]]=[l,l,l];let c=[];for(let u of r)for(let p=0;p<3;p++)c.push([u,p]);return i(c,r.map(u=>`row${u}`),1)}if(n==="single_line"){let s=wo(0,2),a=ns();return e[s]=[a,a,a],i([[s,0],[s,1],[s,2]],[`row${s}`],1)}if(Math.random()<.38){let s=ns(),a=ns([s]);return e[1][0]=s,e[1][1]=s,e[1][2]=a,i([[1,0],[1,1],[1,2]],[],1)}return i([],[],1)}function D0({rig:n,physics:e}){let{profile:t,isNewUser:i,offlineRecovered:s}=C0(),a=[[0,3,5],[1,4,6],[2,7,0]],r={balance:t.balance,totalWon:t.totalWon,totalInserted:t.totalInserted||0,bigWinCount:t.bigWinCount||0,lastWinCoins:0,jp1:t.jp1,jp2:t.jp2,jp3:t.jp3,allPool:t.allPool,pendingSpins:t.pendingSpins||0,insertCooldown:0,insertHeld:!1,insertHoldTimer:0,nextChuteSide:0,leftChuteFlash:0,rightChuteFlash:0,wiperClock:0,wiperLocked:!1,leftWiperAngle:.42,rightWiperAngle:.42,ambientTier:"idle",ambientTimer:0,ambientColorHex:16762980,bonusRailClock:.65,bonusCardX:.16,bonusCardFlash:0,bonusHitStopTimer:0,cursorCombo:0,cursorComboTimer:0,mysteryFlash:0,fruitScores:t.fruitScores.slice(),fruitScoreFlash:[0,0,0,0,0,0,0,0],channelsLit:[!0,!1,!0,!0,!0,!0,!1,!0],outChannels:[!1,!0,!1,!1,!1,!1,!0,!1],channelPulse:new Array(qc).fill(0),lampShiftClock:0,rewardRainQueue:t.rewardRainQueue||0,rewardRainCooldown:0,muted:t.bgmEnabled===!1&&t.sfxEnabled===!1,bgmEnabled:t.bgmEnabled!==!1,sfxEnabled:t.sfxEnabled!==!1,claimedChallengeIds:Array.isArray(t.claimedChallengeIds)?t.claimedChallengeIds.slice():[],showRules:!1,showSupplyModal:!1,showRankModal:!1,showSettingsModal:!1,rankTab:"challenge",rankOpenCount:0,splashTimer:0,supply:{lastEnergyTs:t.lastEnergyTs,energyNextSec:ht.ENERGY_INTERVAL_SEC,signInDays:t.signInDays||0,lastSignInDate:t.lastSignInDate||"",dailyDate:t.dailyDate||xr(),dailyAdCount:t.dailyAdCount||0,lastAdTs:t.lastAdTs||0,dailyReliefCount:t.dailyReliefCount||0,adSimRemain:0,busy:!1,statusMsg:""},toastMsg:i?"Welcome! 99 Free Coins granted \u2014 aim for the Crown!":s>0?`Welcome back! +${s} Coins recovered offline!`:"",toastTimer:i||s>0?4.2:0,zeroCoinIdleTimer:0,slot:{hasSpunOnce:!1,phase:"idle",reelPos:[1,4,6],reelSpeed:[0,0,0],reelStopped:[!0,!0,!0],targetCenters:[1,4,6],targetGrid:a,plannedOutcome:"miss",spinComboMult:1,stopTimers:[0,0,0],winFlash:0,winLines:[],isAllWin:!1,celebrateTimer:0,queuedMiniGame:null,bannerText:"\u2605 99 FREE COINS \xB7 AIM CROWN FOR x1.35 COMBO \xB7 AVOID OUT \u2605"},miniGame:{mode:"none",maryPhase:"running",maryIndex:0,maryStepTimer:0,maryInterval:.068,maryRunElapsed:0,maryStopping:!1,maryDecelSteps:0,maryResultTimer:0,maryRound:1,maryMul:1,maryTotalWin:0,maryLastMsg:"",stackTimer:0,stackFreeCoins:0,stackCounts:[0,0,0,0,0,0,0,0],stackPreviewWin:0,stackSettling:!1,stackSettleTimer:0,hatsPhase:"preview",hatsTimer:0,hatPrizes:ht.HAT_PRIZES.map(_=>({..._})),hatSlots:[0,1,2],hatVisualX:[0,1,2],hatSwaps:[],hatSwapIdx:0,hatSwapT:0,hatsPicked:-1,hatsRevealAll:!1,hatsResultText:""}},o=0,l=ts.CLOUD_SYNC_INTERVAL_SEC,c=!1,u=0;function p(){return!!(r.showRules||r.showSupplyModal||r.showRankModal||r.showSettingsModal)}function f(){p()?xo():go()}function g(_,b=3.2){r.toastMsg=_,r.toastTimer=b}function M(_="idle",b=2.4,N=16762980){r.ambientTier=_,r.ambientTimer=b,N&&(r.ambientColorHex=N)}function h(){let _=r.supply;return{schemaVersion:31,claimedWelcome99:!0,balance:Math.max(0,Math.floor(r.balance)),totalWon:Math.max(0,Math.floor(r.totalWon)),totalInserted:Math.max(0,Math.floor(r.totalInserted)),bigWinCount:Math.max(0,Math.floor(r.bigWinCount)),jp1:Math.floor(r.jp1),jp2:Math.floor(r.jp2),jp3:Math.floor(r.jp3),allPool:Math.floor(r.allPool),fruitScores:r.fruitScores.map(b=>Math.floor(b)),pendingSpins:Math.max(0,Math.floor(r.pendingSpins)),rewardRainQueue:Math.max(0,Math.floor(r.rewardRainQueue)),lastEnergyTs:_.lastEnergyTs,lastSaveTs:Date.now(),signInDays:_.signInDays,lastSignInDate:_.lastSignInDate,dailyDate:_.dailyDate,dailyAdCount:_.dailyAdCount,lastAdTs:_.lastAdTs,dailyReliefCount:_.dailyReliefCount,claimedChallengeIds:r.claimedChallengeIds.slice(0,16),bgmEnabled:r.bgmEnabled,sfxEnabled:r.sfxEnabled}}function x(_,b=0){var y,d,P,W,G,X,ne,Y,J,te,I,q,Z;if(!_||(_.totalWon||0)<(r.totalWon||0))return;r.balance=Math.max(0,Math.floor((y=_.balance)!=null?y:r.balance)),r.totalWon=Math.max(0,Math.floor((d=_.totalWon)!=null?d:r.totalWon)),r.totalInserted=Math.max(0,Math.floor((P=_.totalInserted)!=null?P:r.totalInserted)),r.bigWinCount=Math.max(0,Math.floor((W=_.bigWinCount)!=null?W:r.bigWinCount)),r.jp1=(G=_.jp1)!=null?G:r.jp1,r.jp2=(X=_.jp2)!=null?X:r.jp2,r.jp3=(ne=_.jp3)!=null?ne:r.jp3,r.allPool=(Y=_.allPool)!=null?Y:r.allPool,Array.isArray(_.fruitScores)&&_.fruitScores.length===8&&(r.fruitScores=_.fruitScores.slice()),r.pendingSpins=Math.max(r.pendingSpins,_.pendingSpins||0),r.rewardRainQueue=Math.max(r.rewardRainQueue,_.rewardRainQueue||0);let N=r.supply;N.lastEnergyTs=_.lastEnergyTs||N.lastEnergyTs,N.signInDays=(J=_.signInDays)!=null?J:N.signInDays,N.lastSignInDate=(te=_.lastSignInDate)!=null?te:N.lastSignInDate,N.dailyDate=_.dailyDate||N.dailyDate,N.dailyAdCount=(I=_.dailyAdCount)!=null?I:N.dailyAdCount,N.lastAdTs=(q=_.lastAdTs)!=null?q:N.lastAdTs,N.dailyReliefCount=(Z=_.dailyReliefCount)!=null?Z:N.dailyReliefCount,n.setBalance(r.balance,!1),qs(h()),b>0&&g(`Cloud sync restored +${b} offline Coins!`,3.6)}function S(){R0().then(_=>{_&&_.profile&&x(_.profile,_.offlineRecovered||0)})}function R(_=!1){o=0;let b=h();qs(b),(_||c)&&(c=!1,l=ts.CLOUD_SYNC_INTERVAL_SEC,P0(b))}function w(_=!1){c=!0,_?R(!0):o=Math.min(o>0?o:1,1)}function A(_){let b=Math.max(0,Math.round(_));if(b<=0)return;r.lastWinCoins=b;let N=180,y=r.rewardRainQueue+b;y>N?(r.rewardRainQueue=N,L(y-N,!0)):(r.rewardRainQueue=y,w(!1))}function D(){let _=Math.floor(r.totalWon||0);_>0&&i0(_);let b=0,N=null;for(let y=aa.length-1;y>=0;y--){let d=aa[y];_>=d.score&&!r.claimedChallengeIds.includes(d.id)&&(r.claimedChallengeIds.push(d.id),b+=d.rewardCoins,N=d)}b>0&&N&&(r.balance+=b,r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),M("jp1",3.2,16767066),it.playRankUp(),Hs(),g(`Passed ${N.shortName}! Unlocked [${N.unlockTitle}] +${b} Coins!`,4.6),R(!0))}function L(_,b=!0){let N=Math.max(0,Math.round(_));N<=0||(r.balance+=N,b&&(r.totalWon+=N,r.lastWinCoins=Math.max(r.lastWinCoins,N)),r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),w(!0),b&&D())}function v(){let _=r.miniGame;_.mode="mary",_.maryPhase="running",_.maryIndex=0,_.maryStepTimer=.068,_.maryInterval=.068,_.maryRunElapsed=0,_.maryStopping=!1,_.maryDecelSteps=0,_.maryResultTimer=0,_.maryRound=1,_.maryMul=1,_.maryTotalWin=0,_.maryLastMsg="",r.mysteryFlash=1,it.playWinFanfare(!1)}function E(){let _=r.miniGame;return _.mode!=="mary"||_.maryPhase!=="running"||_.maryStopping?!1:(_.maryStopping=!0,_.maryDecelSteps=ht.MARY_FIXED_DECEL_STEPS,it.playButtonClick(),!0)}function z(){let _=r.miniGame,b=bo[_.maryIndex%12];if(_.maryPhase="result",_.maryResultTimer=1.35,b.type==="out"){_.maryLastMsg=`Landed OUT! Round total +${_.maryTotalWin} Coins`,it.playReelStop(0);return}let N=0;if(b.type==="item"){let y=b.itemIdx,d=Math.floor(r.fruitScores[y]||14);N=Math.max(5,Math.min(18,Math.round(d*ht.MARY_ITEM_RAIN_RATIO*_.maryMul))),r.fruitScores[y]=wo(ht.FRUIT_RESET_MIN,ht.FRUIT_RESET_MAX),r.fruitScoreFlash[y]=1,_.maryLastMsg=`Hit ${b.title}! +${N} Coins \xB7 Keep rolling!`,it.playWinFanfare(!1)}else b.type==="bonus"?(_.maryMul=Math.min(3,_.maryMul*2),N=5,_.maryLastMsg=`x${_.maryMul} Boost! +5 Coins!`,it.playWinFanfare(!0)):b.type==="jackpot"&&(N=Math.min(30,ht.MARY_JACKPOT_BASE*_.maryMul),_.maryLastMsg=`Magician Hit! +${N} Coins!`,it.playWinFanfare(!0),Hs());_.maryTotalWin+=N,A(N),R(!1)}function U(){let _=r.miniGame;_.mode="stack",_.stackTimer=ht.STACK_DURATION_SEC,_.stackFreeCoins=ht.STACK_FREE_COINS,_.stackCounts=[0,0,0,0,0,0,0,0],_.stackPreviewWin=0,_.stackSettling=!1,_.stackSettleTimer=0,r.mysteryFlash=1;for(let b=0;b<qc;b++)r.outChannels[b]=!1,r.channelsLit[b]=!0;it.playWinFanfare(!1)}function B(){let _=r.miniGame,b=0;for(let N=0;N<8;N++){let y=_.stackCounts[N];if(y<=0)continue;let d=dd[Math.min(5,y-1)],P=Math.min(ht.STACK_MAX_RAIN,Math.round(ht.STACK_BASE_PER_MULT*d));P>b&&(b=P)}_.stackPreviewWin=b}function O(){let _=r.miniGame;if(_.stackSettling)return;_.stackSettling=!0,_.stackSettleTimer=1.6,B();let b=Math.max(6,_.stackPreviewWin);A(b),r.slot.bannerText=`\u2605 COIN STACK COMPLETE! +${b} COIN RAIN! \u2605`,it.playWinFanfare(b>=24),b>=24&&Hs(),R(!0)}function H(){let _=r.miniGame;_.mode="hats",_.hatsPhase="preview",_.hatsTimer=1.35,_.hatsPicked=-1,_.hatsRevealAll=!1,_.hatsResultText="";let b=ht.HAT_PRIZES.map(d=>({...d}));for(let d=b.length-1;d>0;d--){let P=Math.floor(Math.random()*(d+1));[b[d],b[P]]=[b[P],b[d]]}_.hatPrizes=b,_.hatSlots=[0,1,2],_.hatVisualX=[0,1,2];let N=[[0,1],[1,2],[0,2]];_.hatSwaps=[];let y=-1;for(let d=0;d<5;d++){let P=Math.floor(Math.random()*3);P===y&&(P=(P+1)%3),y=P,_.hatSwaps.push(N[P])}_.hatSwapIdx=0,_.hatSwapT=0,r.mysteryFlash=1,it.playWinFanfare(!1)}function F(_){let b=r.miniGame;if(b.mode!=="hats"||b.hatsPhase!=="pick")return!1;let N=Math.max(0,Math.min(2,_)),y=b.hatSlots.findIndex(P=>P===N);y<0&&(y=N),b.hatsPicked=y,b.hatsPhase="reveal",b.hatsTimer=2.2,b.hatsRevealAll=!1;let d=b.hatPrizes[y];return b.hatsResultText=d.big?`Eagle Eye! Won ${d.label}!`:`Magic Hat Won ${d.label}!`,A(d.coins),it.playHatReveal(d.big),d.big&&Hs(),R(!0),!0}function j(){r.showRules=!1,r.showSupplyModal=!1,r.showSettingsModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.rankTab="challenge",r.showRankModal=!0,r.rankOpenCount+=1,it.playButtonClick(),D(),f()}function ee(){r.showRankModal=!1,it.playButtonClick(),yo({minCooldownMs:ts.MIDGAME_AD_COOLDOWN_MS}),f()}function $(_,b){if(!r.showRankModal)return!1;let N=cd(),y=W=>_>=W.x&&_<=W.x+W.w&&b>=W.y&&b<=W.y+W.h,d=Math.hypot(_-N.closeCircle.cx,b-N.closeCircle.cy)<=N.closeCircle.r+10,P=_<N.px||_>N.px+N.pw||b<N.py||b>N.py+N.ph;if(d||P)return ee(),!0;if(y(N.shareBtn)){it.playButtonClick();let W=hd(r.totalWon).title,G=Wp(r.totalWon,W);return g(G?`Score copied! Rank [${W}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts`:`Rank [${W}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts!`,2.6),!0}return!0}function de(){let _=!it.isMuted();r.muted=_,r.bgmEnabled=!_,r.sfxEnabled=!_,it.setMuted(_),qs(h()),g(_?"Audio muted":"Audio enabled",1.6)}function oe(){r.showRules=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.showSettingsModal=!0,it.ensureContext(),it.playButtonClick(),f()}function fe(){r.showSettingsModal=!1,it.playButtonClick(),f()}function _e(){r.showSettingsModal=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.showRules=!0,it.playButtonClick(),f()}function Ie(){r.showRules=!1,it.playButtonClick(),f()}function st(_,b){if(!r.showSettingsModal)return!1;let N=ld(),y=G=>_>=G.x&&_<=G.x+G.w&&b>=G.y&&b<=G.y+G.h,d=Math.hypot(_-N.closeCircle.cx,b-N.closeCircle.cy)<=N.closeCircle.r+10,P=y(N.closeBtn),W=_<N.px||_>N.px+N.pw||b<N.py||b>N.py+N.ph;if(d||P||W)return fe(),!0;for(let G of N.toggles)if(y(G))return G.key==="bgm"?(r.bgmEnabled=!r.bgmEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,it.muted=r.muted,it.setBgmEnabled(r.bgmEnabled),it.playButtonClick(),qs(h()),g(r.bgmEnabled?"Music ON":"Music OFF",1.6)):G.key==="sfx"?(r.sfxEnabled=!r.sfxEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,it.muted=r.muted,it.setSfxEnabled(r.sfxEnabled),r.sfxEnabled&&it.playCoinInsert(),qs(h()),g(r.sfxEnabled?"Sound FX ON":"Sound FX OFF",1.6)):G.key==="lock"&&(r.wiperLocked=!r.wiperLocked,it.playButtonClick(),g(r.wiperLocked?"Aim Locked":"Aim Unlocked",1.6)),!0;for(let G of N.actions)if(y(G))return G.key==="testAudio"?(r.sfxEnabled=!0,r.muted=!1,it.testAudioNow(),qs(h()),g("Arcade audio test played!",2.2),!0):(r.showSettingsModal=!1,it.playButtonClick(),G.key==="rules"?_e():G.key==="supply"&&he(),!0);return!0}function he(_=""){Ys(r.supply),r.showRules=!1,r.showRankModal=!1,r.showSettingsModal=!1,r.showSupplyModal=!0,r.insertHeld=!1,n.setButtonHeld("insert",!1),_&&(r.supply.statusMsg=_),it.playButtonClick(),f()}function Ae(){r.supply.adSimRemain>0||r.supply.busy||(r.showSupplyModal=!1,r.supply.statusMsg="",it.playButtonClick(),f())}async function Le(){let _=r.supply;if(_.busy)return!1;let b=Ys(_);if(_.lastSignInDate===b)return _.statusMsg="Daily bonus claimed! Come back tomorrow.",!1;let N=_.signInDays%ht.SIGN_IN_REWARDS.length,y=ht.SIGN_IN_REWARDS[N];return _.signInDays+=1,_.lastSignInDate=b,L(y,!1),_.statusMsg=`Day ${N+1} Bonus Claimed! +${y} Coins!`,g(_.statusMsg,3.2),it.playWinFanfare(!1),!0}function ze(){let _=r.supply;if(_.busy||_.adSimRemain>0)return!1;if(Ys(_),_.dailyAdCount>=ht.AD_DAILY_LIMIT)return _.statusMsg=`Daily limit (${ht.AD_DAILY_LIMIT}) reached. Try tomorrow!`,!1;let b=gr(),N=Math.ceil((ht.AD_COOLDOWN_SEC*1e3-(Date.now()-(_.lastAdTs||0)))/1e3);return _.lastAdTs>0&&N>0?(_.statusMsg=b.isInstantBonusTarget?`Next magic refill ready in ${N}s`:`Next video ready in ${N}s`,!1):(_.busy=!0,_.statusMsg=b.isInstantBonusTarget?"Channeling magic coins...":"Loading rewarded video...",I0({onSimProgress(y){_.adSimRemain=y,_.statusMsg=y>0?`Preview Rewarded Ad (${y}s)...`:"Granting coins..."},onComplete(){_.busy=!1,_.adSimRemain=0,_.dailyAdCount+=1,_.lastAdTs=Date.now(),L(ht.AD_REWARD_COINS,!1),_.statusMsg=b.isInstantBonusTarget?`Magic refill claimed! +${ht.AD_REWARD_COINS} Coins!`:`Reward claimed! +${ht.AD_REWARD_COINS} Coins!`,g(_.statusMsg,3.2),it.playWinFanfare(!1)},onCancel(y){_.busy=!1,_.adSimRemain=0,_.statusMsg=y||"Watch the full video to earn coins."},onError(y){_.busy=!1,_.adSimRemain=0,_.statusMsg=y||"No video available right now."}}),!0)}async function Te(){let _=r.supply;return _.busy?!1:(Ys(_),r.balance>0?(_.statusMsg="Available when your coins reach 0.",!1):_.dailyReliefCount>=ht.RELIEF_DAILY_LIMIT?(_.statusMsg="Daily rescue already claimed.",!1):(_.dailyReliefCount+=1,L(ht.RELIEF_COINS,!1),_.statusMsg=`Free rescue granted! +${ht.RELIEF_COINS} Coins!`,g(_.statusMsg,3),it.playBonusTrigger(1),!0))}function qe(){r.splashTimer=0}function Dt(_,b){if(!r.showSupplyModal)return!1;if(r.supply.adSimRemain>0||r.supply.busy)return!0;let N=ud();for(let W of N.btnRects)if(_>=W.x&&_<=W.x+W.w&&b>=W.y&&b<=W.y+W.h)return W.action==="ad"?ze():W.action==="signin"?Le():W.action==="relief"&&Te(),!0;let y=N.closeBtn,d=_>=y.x&&_<=y.x+y.w&&b>=y.y&&b<=y.y+y.h,P=_<N.px||_>N.px+N.pw||b<N.py||b>N.py+N.ph;return(d||P)&&Ae(),!0}function Ze(_=!1){if(r.insertCooldown>0||p())return!1;let b=r.miniGame,N=b.mode==="stack"&&!b.stackSettling&&b.stackFreeCoins>0;if(!N&&r.balance<=0)return e.getActiveFlyingCount()>0||r.rewardRainQueue>0?g("Settling coins, please wait...",1.8):he(),!1;if(go(),r.insertCooldown=_?ht.INSERT_HOLD_COOLDOWN:ht.INSERT_MANUAL_COOLDOWN,n.pulseButton("insert"),it.playButtonClick(),N)b.stackFreeCoins-=1;else{let W=r.balance>=ht.ENERGY_CAP;r.balance-=1,r.totalInserted+=1,W&&r.balance<ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now())}let y=ht.JACKPOTS;r.jp1=Math.min(y.jp1.max,r.jp1+y.jp1.step),r.jp2=Math.min(y.jp2.max,r.jp2+y.jp2.step),r.jp3=Math.min(y.jp3.max,r.jp3+y.jp3.step),r.allPool=Math.min(y.allPool.max,r.allPool+y.allPool.step);let d=r.nextChuteSide;r.nextChuteSide=1-d,d===0?r.leftChuteFlash=1:r.rightChuteFlash=1,e.spawnCoinFromChute(d,N,{isAutoHold:_}),n.setBalance(r.balance,!1),n.flashCoinSlot();let P=d===0?tn.chutes.left.x:tn.chutes.right.x;return it.playCoinInsert(P),w(!1),!0}function Mt(){p()||(r.insertHeld=!0,r.insertHoldTimer=0,n.setButtonHeld("insert",!0),Ze(!1))}function ft(){r.insertHeld=!1,r.insertHoldTimer=0,n.setButtonHeld("insert",!1)}function Me(){Ze(!1)}function De(_=null){if(r.slot.phase!=="idle"||r.miniGame.mode!=="none")return;if(!_){if(r.pendingSpins<=0)return;r.pendingSpins-=1}let b=_||o0(),N=yS(b),y=Math.min(ht.COMBO_MULTIPLIERS.length-1,Math.max(0,r.cursorCombo)),d=ht.COMBO_MULTIPLIERS[y],P=r.slot;P.hasSpunOnce=!0,P.phase="spinning",P.plannedOutcome=b,P.targetGrid=N,P.targetCenters=[N[1][0],N[1][1],N[1][2]],P.spinComboMult=d,P.reelStopped=[!1,!1,!1],P.reelSpeed=[15.5,17.8,20.4];let W=N[1][0]===N[1][1]||b!=="miss";P.stopTimers=[.82,1.32,W?2.18:1.82],P.winFlash=0,P.winLines=[],P.isAllWin=!1,P.queuedMiniGame=null,P.bannerText=d>1?`\u2605 COMBO x${d.toFixed(2)} ACTIVE! SPINS LEFT: ${r.pendingSpins} \u2605`:`\u2605 FLIPPING MAGIC CARDS \xB7 SPINS LEFT: ${r.pendingSpins} \u2605`,w(!1)}function Ee(){var J;let _=r.slot,b=_.targetGrid,N=_.plannedOutcome,y=_.spinComboMult||1,d=[],P=0,W=0,G=!1,X=null,ne=[],Y=ht.JACKPOTS;if(N==="all_bonus"){G=!0,_.isAllWin=!0,d.push({...xs[0],symbolIdx:oi},{...xs[1],symbolIdx:oi},{...xs[2],symbolIdx:oi});let te=Math.floor(r.allPool);P=Y.allPool.rainCoins,W=Math.max(0,te-P),r.allPool=Y.allPool.init,r.bigWinCount+=1,M("all",6.5,16767048),Hs(),ne.push(`${Gs("all_bonus")} FULL BOARD! +${te} COINS`)}else if(N==="jp1"||N==="jp2"||N==="jp3"){G=!0;let te=N==="jp2"?0:N==="jp1"?1:2;d.push({...xs[te],symbolIdx:oi});let I=Y[N],q=Math.floor(r[N]);P=I.rainCoins,W=Math.max(0,q-P),r[N]=I.init,r.bigWinCount+=1,M(N,N==="jp3"?5.5:N==="jp2"?5:4.5,16767048),Hs(),ne.push(`${Gs(N)} TRIPLE MAGICIANS! +${q} COINS`)}else if(N==="fruit_all"){G=!0,_.isAllWin=!0;for(let te=0;te<3;te++)d.push({...xs[te],symbolIdx:b[te][0]});P=ht.FRUIT_ALL_RAIN_COINS||30,M("medium",3.8,4521848),Hs(),ne.push(`FULL FRUIT SWEEP! +${P} COINS`)}else if(N==="mini_mary")d.push({...xs[3],symbolIdx:b[1][1]}),X="mary",M("medium",4,3728639),ne.push("DIAGONAL x2 \u2192 MAGIC WHEEL!");else if(N==="mini_stack")d.push({...xs[4],symbolIdx:b[1][1]}),X="stack",M("medium",4,16730296),ne.push("DIAGONAL x2 \u2192 COIN STACK!");else if(N==="mini_hats")X="hats",M("medium",4,13133055),ne.push("DOUBLE MAGICIANS \u2192 MAGIC HATS!");else if(N==="single_line"||N==="double_line"){let te=0;for(let ce=0;ce<3;ce++){let ae=b[ce][0];if(ae===b[ce][1]&&ae===b[ce][2]&&ae<8){te=ae,d.push({...xs[ce],symbolIdx:ae});let ue=Math.floor(r.fruitScores[ae]||14),ve=Math.max(4,Math.min(22,Math.round(ue*ht.FRUIT_LINE_RAIN_RATIO*y)));P+=ve,r.fruitScores[ae]=wo(ht.FRUIT_RESET_MIN,ht.FRUIT_RESET_MAX),r.fruitScoreFlash[ae]=1}}let I=((J=gs[te])==null?void 0:J.rgb)||[255,200,88],q=I[0]<<16|I[1]<<8|I[2];M("small",d.length>=2?2.8:2.1,q);let Z=y>1?` (x${y.toFixed(2)})`:"";ne.push(`${d.length}x FRUIT LINE${Z}! +${P} COINS`)}_.winLines=d,_.queuedMiniGame=X,P>0||W>0||X?(P>0&&A(P),W>0&&L(W,!0),_.winFlash=1,_.phase="celebrate",_.celebrateTimer=X?1.45:G?2.5:1.45,_.bannerText=`\u2605 ${ne.join(" \xB7 ")} \u2605`,it.playWinFanfare(G||!!X),R(G)):(_.phase="idle",_.bannerText=r.pendingSpins>0?`\u2605 ${r.pendingSpins} SPINS LEFT \xB7 KEEP PUSHING FOR MEGA! \u2605`:"\u2605 PRESS LOCK (OR L / RIGHT-CLICK) TO AIM FOR THE CROWN! \u2605")}function Ge(){if(p())return;n.pulseButton("confirm"),it.playButtonClick();let _=r.miniGame;if(_.mode==="mary"){E();return}if(_.mode==="hats"){_.hatsPhase==="pick"&&F(1);return}if(_.mode==="stack"){Ze(!1);return}if(r.slot.phase==="spinning"){for(let b=0;b<3;b++)if(!r.slot.reelStopped[b]){r.slot.stopTimers[b]=.01;return}return}r.wiperLocked=!r.wiperLocked,r.slot.bannerText=r.wiperLocked?"\u2605 AIM LOCKED \xB7 DROP WHEN PUSHER PULLS BACK! \u2605":"\u2605 AIM UNLOCKED \xB7 PRESS LOCK ANYTIME TO HOLD ANGLE \u2605"}function ke(_,b){if(p())return!0;let N=r.miniGame;if(N.mode==="mary")return E();if(N.mode==="hats"){if(N.hatsPhase!=="pick")return!0;let y=Math.max(0,Math.min(.999,_/.742)),d=y<.333?0:y<.666?1:2;return F(d)}if(N.mode==="stack")return Ze(!1),!0;if(r.slot.phase==="spinning"){for(let y=0;y<3;y++)if(!r.slot.reelStopped[y])return r.slot.stopTimers[y]=.01,!0}return!1}function St(){if(p())return;e.collectPitCoins()>0&&(it.playPitSweep(),n.setBalance(r.balance,!0))}function tt(_,b){if(r.showRules)return Ie(),!0;if(r.showSupplyModal)return!0;if(b>fd.topHudHeightNorm)return!1;let N=fd.topButtons,y=d=>_>=d.u0&&_<=d.u1&&b>=d.v0&&b<=d.v1;return y(N.mute)?(de(),!0):y(N.rules)?(_e(),!0):y(N.reset)||_>=.6&&_<=.79&&b>=0&&b<=.11?(he(),!0):(y(N.swing)&&Ge(),!0)}function gt(_=r.bonusCardX,b=!0){var y;b?(r.cursorCombo=r.cursorComboTimer>0?Math.min(5,r.cursorCombo+1):1,r.cursorComboTimer=6.5):(r.cursorCombo=0,r.cursorComboTimer=0),r.bonusCardFlash=1,r.bonusHitStopTimer=.16;let N=r.miniGame.mode!=="none"||r.cursorCombo>=3;r.pendingSpins=Math.min(12,r.pendingSpins+1),(y=n.triggerCursorHitFX)==null||y.call(n,_,Math.max(1,r.cursorCombo),N),it.playCursorHit(Math.max(1,r.cursorCombo)),w(!1),r.slot.phase==="idle"&&r.miniGame.mode==="none"&&De()}function vt(_){let b=gs[_];if(!b)return;r.channelPulse[_]=1;let N=r.miniGame;if(N.mode==="stack"&&!N.stackSettling){N.stackCounts[_]=Math.min(6,(N.stackCounts[_]||0)+1);let d=N.stackCounts[_];r.fruitScoreFlash[_]=1,B(),it.playStackStep(d),d>=6&&O();return}let y=b.scoreIdx;if(r.outChannels[_]){r.cursorCombo=0,r.cursorComboTimer=0,y>=0&&(r.fruitScores[y]=Math.max(8,r.fruitScores[y]-ht.FRUIT_OUT_PENALTY)),r.mysteryFlash=.5,it.playReelStop(0);return}y>=0&&r.channelsLit[_]&&(r.fruitScores[y]=Math.min(ht.FRUIT_MAX_SCORE,r.fruitScores[y]+ht.FRUIT_PASS_GAIN),r.fruitScoreFlash[y]=1,it.playBonusTrigger(_*.12),w(!1))}function Lt(){r.balance+=1,r.totalWon+=1,r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),w(!1),D()}function V(){it.playReelStop(0)}function qt(){n.flashPitOverflow()}function yt(_="spin"){let b=r.slot,N=r.miniGame;if(_==="mary"){b.phase="idle",b.winFlash=0,v();return}if(_==="stack"){b.phase="idle",b.winFlash=0,U(),N.stackCounts=[1,3,2,4,2,1,3,2],B();return}if(_==="hats"){b.phase="idle",b.winFlash=0,H();return}if(_==="allwin"){N.mode="none",b.phase="idle",De("all_bonus"),b.stopTimers=[.22,.44,.66];return}if(_==="diagwin"){N.mode="none",b.phase="idle",De("mini_mary"),b.stopTimers=[.22,.44,.66];return}gt(r.bonusCardX,!0)}function Nt(_){let b=r.miniGame;if(b.mode==="mary"){if(b.maryPhase==="running"){if(b.maryRunElapsed+=_,!b.maryStopping&&b.maryRunElapsed>=3.2&&(b.maryStopping=!0,b.maryDecelSteps=4+Math.floor(Math.random()*5)),b.maryStepTimer-=_,b.maryStepTimer<=0){b.maryIndex=(b.maryIndex+1)%12;let N=bo[b.maryIndex];if(it.playMaryTick(b.maryIndex,N.type==="out"),b.maryStopping&&(b.maryDecelSteps-=1,b.maryInterval=Math.min(.34,b.maryInterval*1.28+.015),b.maryDecelSteps<=0)){z();return}b.maryStepTimer=b.maryInterval}}else b.maryPhase==="result"&&(b.maryResultTimer-=_,b.maryResultTimer<=0&&(bo[b.maryIndex%12].type==="out"||b.maryRound>=ht.MARY_MAX_ROUNDS?(b.mode="none",r.slot.bannerText=`\u2605 MAGIC WHEEL FINISH! TOTAL +${b.maryTotalWin} COINS! \u2605`,R(!0),yo({minCooldownMs:ts.MIDGAME_AD_COOLDOWN_MS})):(b.maryRound+=1,b.maryPhase="running",b.maryRunElapsed=0,b.maryStopping=!1,b.maryInterval=.068,b.maryStepTimer=.068,b.maryLastMsg="")));return}if(b.mode==="stack"){b.stackSettling?(b.stackSettleTimer-=_,b.stackSettleTimer<=0&&(b.mode="none",yo({minCooldownMs:ts.MIDGAME_AD_COOLDOWN_MS}))):(b.stackTimer=Math.max(0,b.stackTimer-_),b.stackTimer<=0&&O());return}if(b.mode==="hats")if(b.hatsPhase==="preview")b.hatsTimer-=_,b.hatsTimer<=0&&(b.hatsPhase="shuffle",b.hatSwapIdx=0,b.hatSwapT=0);else if(b.hatsPhase==="shuffle"){b.hatSwapT+=_/.34;let[y,d]=b.hatSwaps[b.hatSwapIdx],P=b.hatSlots.indexOf(y),W=b.hatSlots.indexOf(d),G=Math.min(1,b.hatSwapT),X=.5-.5*Math.cos(G*Math.PI);for(let ne=0;ne<3;ne++)ne===P?b.hatVisualX[ne]=y+(d-y)*X:ne===W?b.hatVisualX[ne]=d+(y-d)*X:b.hatVisualX[ne]=b.hatSlots[ne];b.hatSwapT>=1&&(b.hatSlots[P]=d,b.hatSlots[W]=y,b.hatVisualX=b.hatSlots.slice(),it.playMaryTick(b.hatSwapIdx*2,!1),b.hatSwapIdx+=1,b.hatSwapT=0,b.hatSwapIdx>=b.hatSwaps.length&&(b.hatsPhase="pick",b.hatsTimer=12))}else b.hatsPhase==="pick"?(b.hatsTimer-=_,b.hatsTimer<=0&&F(1)):b.hatsPhase==="reveal"&&(b.hatsTimer-=_,b.hatsTimer<1.45&&(b.hatsRevealAll=!0),b.hatsTimer<=0&&(b.mode="none",r.slot.bannerText="\u2605 MAGIC HATS COMPLETE \xB7 KEEP DROPPING FOR MORE! \u2605",yo({minCooldownMs:ts.MIDGAME_AD_COOLDOWN_MS})))}function m(_){var d,P,W,G;let b=Math.min(.05,_);if(r.splashTimer>0&&(r.splashTimer=Math.max(0,r.splashTimer-b)),r.toastTimer>0&&(r.toastTimer=Math.max(0,r.toastTimer-b),r.toastTimer<=0&&(r.toastMsg="")),u+=b,u>=1){u=0;let X=Date.now();Ys(r.supply,X);let ne={balance:r.balance,lastEnergyTs:r.supply.lastEnergyTs},{gained:Y,nextSec:J}=Yc(ne,X);r.supply.energyNextSec=J,r.supply.lastEnergyTs=ne.lastEnergyTs,Y>0&&(r.balance=ne.balance,n.setBalance(r.balance,!0),g(`Auto-recovered +${Y} Free Coin!`,2.6),w(!1))}if(r.insertCooldown>0&&(r.insertCooldown=Math.max(0,r.insertCooldown-b)),r.insertHeld&&!p()&&(r.insertHoldTimer+=b,r.insertHoldTimer>=.34&&r.insertCooldown<=0&&Ze(!0)),r.leftChuteFlash>0&&(r.leftChuteFlash=Math.max(0,r.leftChuteFlash-b*5)),r.rightChuteFlash>0&&(r.rightChuteFlash=Math.max(0,r.rightChuteFlash-b*5)),r.mysteryFlash>0&&(r.mysteryFlash=Math.max(0,r.mysteryFlash-b*1.4)),!r.wiperLocked){r.wiperClock+=b;let X=.5-.5*Math.cos(r.wiperClock*1.82);r.leftWiperAngle=.06+X*.95,r.rightWiperAngle=.06+(1-X)*.95}if(r.miniGame.mode!=="none"?((r.ambientTier==="idle"||r.ambientTier==="small")&&(r.ambientTier="medium"),r.ambientTimer=Math.max(r.ambientTimer,.8)):r.ambientTimer>0&&(r.ambientTimer=Math.max(0,r.ambientTimer-b),r.ambientTimer<=0&&(r.ambientTier="idle")),r.cursorComboTimer>0&&(r.cursorComboTimer=Math.max(0,r.cursorComboTimer-b),r.cursorComboTimer<=0&&(r.cursorCombo=0)),r.bonusHitStopTimer>0)r.bonusHitStopTimer=Math.max(0,r.bonusHitStopTimer-b);else{r.bonusRailClock+=b*1.02;let X=.5+.5*Math.sin(r.bonusRailClock),{xMin:ne,xMax:Y}=tn.bonusRail;r.bonusCardX=ne+X*(Y-ne)}if(r.bonusCardFlash=Math.max(0,r.bonusCardFlash-b*1.8),r.miniGame.mode!=="stack"&&(r.lampShiftClock+=b,r.lampShiftClock>=5)){r.lampShiftClock=0;let X=Math.floor(performance.now()/5e3),ne=[[1,6],[2,5],[0,7],[3,4]],[Y,J]=ne[X%ne.length];for(let te=0;te<qc;te++){let I=te===Y||te===J;r.outChannels[te]=I,r.channelsLit[te]=!I}}for(let X=0;X<qc;X++)r.channelPulse[X]>0&&(r.channelPulse[X]=Math.max(0,r.channelPulse[X]-b*2.5));for(let X=0;X<8;X++)r.fruitScoreFlash[X]>0&&(r.fruitScoreFlash[X]=Math.max(0,r.fruitScoreFlash[X]-b*2.2));if(r.rewardRainQueue>0&&(r.rewardRainCooldown-=b,r.rewardRainCooldown<=0)){r.rewardRainCooldown=.13,r.rewardRainQueue-=1;let X=r.rewardRainQueue%2;X===0?r.leftChuteFlash=.95:r.rightChuteFlash=.95,e.spawnCoinFromChute(X,!0,{timingQuality:.65})}if(r.miniGame.mode!=="none")Nt(b);else{let X=r.slot;if(X.phase==="spinning"){let ne=!0;for(let Y=0;Y<3;Y++)X.reelStopped[Y]||(ne=!1,X.stopTimers[Y]-=b,X.stopTimers[Y]<=0?(X.reelStopped[Y]=!0,X.reelPos[Y]=X.targetCenters[Y],X.reelSpeed[Y]=0,it.playReelStop(Y)):X.reelPos[Y]=(X.reelPos[Y]+X.reelSpeed[Y]*b)%xS);ne&&Ee()}else if(X.phase==="celebrate"){if(X.celebrateTimer-=b,X.winFlash=.55+.45*Math.sin(performance.now()*.018),X.celebrateTimer<=0){let ne=X.queuedMiniGame;X.queuedMiniGame=null,X.phase="idle",X.winFlash=0,X.winLines=[],X.isAllWin=!1,ne==="mary"?v():ne==="stack"?U():ne==="hats"?H():r.pendingSpins>0&&De()}}else r.pendingSpins>0&&De()}r.balance<=0&&r.rewardRainQueue<=0&&r.pendingSpins<=0&&r.slot.phase==="idle"&&r.miniGame.mode==="none"&&e.getActiveFlyingCount()===0&&!p()?(r.zeroCoinIdleTimer+=b,r.zeroCoinIdleTimer>=1&&(r.zeroCoinIdleTimer=0,he())):r.zeroCoinIdleTimer=0,o>0&&(o-=b,o<=0&&qs(h())),c&&(l-=b,l<=0&&R(!0));let y=r.ambientTier==="jp1"||r.ambientTier==="jp2"||r.ambientTier==="jp3"||r.ambientTier==="all"?"jackpot":r.miniGame.mode!=="none"?"minigame":"normal";(P=(d=it).setBgmMood)==null||P.call(d,y),(G=(W=it).setBgmDucking)==null||G.call(W,r.rewardRainQueue>4||r.slot.phase==="celebrate"),n.update(b,r.wiperLocked||r.slot.phase==="spinning"||r.miniGame.mode!=="none")}return n.setBalance(r.balance,!1),it.muted=r.muted,it.bgmEnabled=r.bgmEnabled,it.sfxEnabled=r.sfxEnabled,{state:r,loadCloudOnReady:S,toggleMute:de,onInsertDown:Mt,onInsertUp:ft,onInsertTap:Me,onConfirmPress:Ge,handleScreenTap:ke,handleSupplyModalTap:Dt,openSupplyModal:he,closeSupplyModal:Ae,openRankModal:j,closeRankModal:ee,handleRankModalTap:$,openSettingsModal:oe,closeSettingsModal:fe,handleSettingsModalTap:st,openRulesModal:_e,closeRulesModal:Ie,claimSignIn:Le,claimRewardedAd:ze,claimBankruptRelief:Te,dismissSplash:qe,onPitTap:St,handleTopHudTap:tt,onHitBonusCard:gt,onPassChannel:vt,onCoinScored:Lt,onCoinGutterDrain:V,onPitOverflow:qt,flushSave:R,triggerAmbientTier:M,update:m,triggerMiniGame:yt,triggerBonusDemo(){gt(r.bonusCardX,!0)}}}var qc,xS,oi,xs,N0=ni(()=>{nd();Bs();So();L0();_o();To();qc=gs.length,xS=vo.length,oi=8,xs=[{lineId:"row0",cells:[[0,0],[0,1],[0,2]],mult:1,label:"Top Row"},{lineId:"row1",cells:[[1,0],[1,1],[1,2]],mult:1,label:"Middle Row"},{lineId:"row2",cells:[[2,0],[2,1],[2,2]],mult:1,label:"Bottom Row"},{lineId:"diag1",cells:[[0,0],[1,1],[2,2]],mult:2,label:"Diagonal x2"},{lineId:"diag2",cells:[[2,0],[1,1],[0,2]],mult:2,label:"Diagonal x2"}]});function F0(){let n=an(780,160),e=n.getContext("2d"),t=new rn(n);t.colorSpace=zt,t.minFilter=Et,t.magFilter=Et,t.generateMipmaps=!1;let i=new Hi,s=new ds(0,1,1,0,-1,1),a=new un({map:t,transparent:!1,depthTest:!1,depthWrite:!1}),r=new je(new Wt(1,1),a);r.position.set(.5,.5,0),i.add(r);let o=an(780,68),l=o.getContext("2d"),c=new rn(o);c.colorSpace=zt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=new Hi,p=new un({map:c,transparent:!1,depthTest:!1,depthWrite:!1}),f=new je(new Wt(1,1),p);f.position.set(.5,.5,0),u.add(f);function g(E,z,U){z&&z.dispose();let B=new rn(U);return B.colorSpace=zt,B.minFilter=Et,B.magFilter=Et,B.generateMipmaps=!1,E.map=B,E.needsUpdate=!0,B}let M={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},x="",S="";function R(E,z,U,B,O){let H=Math.min(O,U*.5,B*.5);e.beginPath(),e.moveTo(E+H,z),e.arcTo(E+U,z,E+U,z+B,H),e.arcTo(E+U,z+B,E,z+B,H),e.arcTo(E,z+B,E,z,H),e.arcTo(E,z,E+U,z,H),e.closePath()}function w(E,z,U,B){let O=Math.max(1,Math.round(E.width)),H=Math.max(0,Math.round(E.y));if(H<=2)return M={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},!1;let F=(U.bonusCardFlash||0)>.08||(U.rewardRainQueue||0)>0,j=U.ambientTier||"idle",$=Math.floor(B/(j==="all"||j==="jp3"?95:j!=="idle"||F?140:420))%2,de=!!U.muted||U.bgmEnabled===!1&&U.sfxEnabled===!1,oe=`${Math.round(z.headerRowTop||0)},${Math.round(z.headerRowBottom||0)}`,fe=`${O}|${H}|${$}|${j}|${F?1:0}|${U.showRankModal?1:0}|${de?1:0}|${oe}`;if(fe===x)return!0;x=fe;let _e=2,Ie=O*_e,st=H*_e;(n.width!==Ie||n.height!==st)&&(n.width=Ie,n.height=st,t=g(a,t,n)),e.save(),e.setTransform(_e,0,0,_e,0,0),e.clearRect(0,0,O,H);let he=e.createLinearGradient(0,0,0,H);he.addColorStop(0,"#2a060d"),he.addColorStop(.45,"#4b0d19"),he.addColorStop(.68,"#6e1425"),he.addColorStop(.92,"#420a14"),he.addColorStop(1,"#28050b"),e.fillStyle=he,e.fillRect(0,0,O,H),e.fillStyle="#9e661e",e.fillRect(0,H-4,O,4);let Ae=e.createLinearGradient(0,H-3.5,0,H-1);Ae.addColorStop(0,"#fff0b8"),Ae.addColorStop(.5,"#f0be58"),Ae.addColorStop(1,"#9b6018"),e.fillStyle=Ae,e.fillRect(0,H-3.5,O,2.5),e.fillStyle="#361206",e.fillRect(0,H-1,O,1);let Le=Number.isFinite(z.headerRowTop)?z.headerRowTop:Math.max(4,H-36),ze=Number.isFinite(z.headerRowBottom)?z.headerRowBottom:H-5;ze=Math.min(H-4,Math.max(Le+22,ze)),Le=Math.max(3,Math.min(Le,ze-22));let Te=Math.max(22,ze-Le),qe=(Le+ze)*.5,Dt='"Segoe UI", "Helvetica Neue", Arial, sans-serif',Ze=8,Mt=Math.min(82,Math.max(58,Math.round(O*.21))),ft=Le,Me=Te;M={x:E.x+Ze-4,y:ft-4,w:Mt+8,h:Me+8};let De=!!U.showRankModal;R(Ze,ft,Mt,Me,Math.min(11,Me*.42));let Ee=e.createLinearGradient(Ze,ft,Ze,ft+Me);Ee.addColorStop(0,De?"#9c3424":"#6e1928"),Ee.addColorStop(1,De?"#5e1810":"#3a0a14"),e.fillStyle=Ee,e.fill(),e.lineWidth=1.6,e.strokeStyle=De?"#fff0a8":"#f0c468",e.stroke();let Ge=Math.min(1,Te/30),ke=Ze+Math.round(14*Ge)+2,St=qe;e.save(),e.translate(ke,St),e.scale(Ge,Ge),e.fillStyle="#ffd558",e.strokeStyle="#6c3808",e.lineWidth=1.1,e.beginPath(),e.moveTo(-6,-6),e.lineTo(6,-6),e.quadraticCurveTo(5.5,2,0,3),e.quadraticCurveTo(-5.5,2,-6,-6),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffca44",e.fillRect(-1.5,2.5,3,3.5),e.fillRect(-4.5,5.5,9,2),e.restore(),e.textAlign="left",e.textBaseline="middle",e.font=`800 ${Math.round(Math.min(13.5,Math.max(10,Te*.42)))}px ${Dt}`,e.fillStyle="#fff0bc",e.fillText("RANK",Ze+Math.round(25*Ge)+2,qe+.5,Mt-Math.round(28*Ge));let tt=Mt,gt=O-8-tt;h={x:E.x+gt-4,y:ft-4,w:tt+8,h:Me+8},R(gt,ft,tt,Me,Math.min(11,Me*.42));let vt=e.createLinearGradient(gt,ft,gt,ft+Me);vt.addColorStop(0,de?"#552028":"#235e3e"),vt.addColorStop(1,de?"#300f15":"#133a25"),e.fillStyle=vt,e.fill(),e.lineWidth=1.6,e.strokeStyle=de?"#ff8b94":"#7ef2ae",e.stroke();let Lt=gt+Math.round(14*Ge)+2;e.save(),e.translate(Lt,qe),e.scale(Ge,Ge),e.fillStyle=de?"#ff9ea6":"#d8ffe8",e.beginPath(),e.moveTo(-6,-3),e.lineTo(-2,-3),e.lineTo(2.5,-7),e.lineTo(2.5,7),e.lineTo(-2,3),e.lineTo(-6,3),e.closePath(),e.fill(),e.strokeStyle=de?"#ff6b78":"#7ef2ae",e.lineWidth=1.5,de?(e.beginPath(),e.moveTo(4.5,-4),e.lineTo(9.5,4),e.moveTo(9.5,-4),e.lineTo(4.5,4),e.stroke()):(e.beginPath(),e.arc(3.2,0,3.6,-Math.PI*.35,Math.PI*.35),e.stroke(),e.beginPath(),e.arc(3.5,0,6.2,-Math.PI*.35,Math.PI*.35),e.stroke()),e.restore(),e.textAlign="left",e.font=`800 ${Math.round(Math.min(13,Math.max(9.5,Te*.4)))}px ${Dt}`,e.fillStyle=de?"#ffc2c8":"#e6fff0",e.fillText(de?"MUTE":"SFX",gt+Math.round(29*Ge)+2,qe+.5,tt-Math.round(32*Ge));let V=Ze+Mt+6,qt=Math.max(90,gt-6-V),yt=Le,Nt=Math.min(H-yt-4,Te);e.save(),R(V-1.5,yt-1.5,qt+3,Nt+3,10),e.strokeStyle=F||j!=="idle"?"rgba(255, 226, 118, 0.72)":"rgba(240, 188, 84, 0.45)",e.lineWidth=2.6,e.stroke(),e.restore(),R(V,yt,qt,Nt,9);let m=e.createLinearGradient(V,yt,V,yt+Nt);m.addColorStop(0,"#3a0714"),m.addColorStop(.5,"#520c1d"),m.addColorStop(1,"#2c050e"),e.fillStyle=m,e.fill(),e.lineWidth=1.6,e.strokeStyle="#f2c464",e.stroke();let _=Math.max(5,Math.min(9,Math.floor((qt-14)/20))),b=(qt-18)/Math.max(1,_-1);for(let G=0;G<_;G++){let X=V+9+G*b;for(let ne=0;ne<2;ne++){let Y=ne===0?yt+1.8:yt+Nt-1.8,J=(G+ne+$)%2===0;e.beginPath(),e.arc(X,Y,J?2.2:1.7,0,Math.PI*2),e.fillStyle=J?"#ffe68c":"rgba(210, 142, 54, 0.75)",e.fill()}}let N=qt<155?ts.SHORT_TITLE:ts.GAME_TITLE,y=Math.round(Math.min(18,Math.max(10.5,Nt*.5)));e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font=`900 ${y}px "Arial Black", "Segoe UI", Arial, sans-serif`;let d=V+qt*.5,P=yt+Nt*.5+.5;e.strokeStyle="#200308",e.lineWidth=3.6,e.strokeText(N,d,P,qt-14);let W=e.createLinearGradient(0,P-y*.5,0,P+y*.5);return W.addColorStop(0,"#fffce6"),W.addColorStop(.45,"#ffdf78"),W.addColorStop(1,"#d88f24"),e.fillStyle=W,e.fillText(N,d,P,qt-14),e.restore(),e.restore(),t.needsUpdate=!0,!0}function A(E,z,U){let B=Math.max(0,Math.round(z.y));if(B<=2)return;let O=z.x,H=U.height-B,F=z.width;E.setViewport(O,H,F,B),E.setScissor(O,H,F,B),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(i,s)}function D(E,z,U){let B=Math.max(0,Math.round(U.height-z.y-z.height));if(B<=1)return;let O=Math.max(1,Math.round(z.width)),H=`${O}|${B}`;if(H!==S){S=H;let ee=2,$=O*ee,de=B*ee;(o.width!==$||o.height!==de)&&(o.width=$,o.height=de,c=g(p,c,o)),l.save(),l.setTransform(ee,0,0,ee,0,0);let oe=l.createLinearGradient(0,0,0,B);oe.addColorStop(0,"#160405"),oe.addColorStop(.55,"#110304"),oe.addColorStop(1,"#090203"),l.fillStyle=oe,l.fillRect(0,0,O,B),l.restore(),c.needsUpdate=!0}let F=z.x,j=0;E.setViewport(F,j,O,B),E.setScissor(F,j,O,B),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(u,s)}function L(E,z){return M.w<=0||M.h<=0?!1:E>=M.x&&E<=M.x+M.w&&z>=M.y&&z<=M.y+M.h}function v(E,z){return h.w<=0||h.h<=0?!1:E>=h.x&&E<=h.x+h.w&&z>=h.y&&z<=h.y+h.h}return{update:w,render:A,renderBottomPlinth:D,hitTestRankButton:L,hitTestMuteButton:v}}var U0=ni(()=>{Qi();Bs();So()});var MS=K0(()=>{Qi();Bs();_o();nd();id();gd();To();E0();N0();U0();t0();var k0=zp(),Zt=new Bc({canvas:k0,antialias:!0,powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!1});Zt.outputColorSpace=zt;Zt.toneMapping=Wn;Zt.toneMappingExposure=1;Zt.shadowMap.enabled=!1;Zt.autoClear=!1;Zt.info.autoReset=!1;var yr=new Hi;yr.background=null;yr.environment=x0(Zt);var _S=y0();yr.add(_S.group);var H0=d0(),$s=_0(H0);yr.add($s.group);Xc();it.preload();var Oe=null,Md=w0({onPinBounce:(n,e)=>it.playPinBounce(n,e),onCoinLand:(n,e,t,i)=>it.playCoinLand(n,e,t,i),onCoinBounce:(n,e)=>it.playCoinBounce(n,e),onCoinPileRustle:(n,e)=>it.playCoinPileRustle(n,e),onPitImpact:(n,e,t)=>it.playPitImpact(n,e,t),onPitChuteFlash:()=>$s.flashPitChute(),onHitBonusCard:(n,e)=>Oe==null?void 0:Oe.onHitBonusCard(n,e),onPassChannel:n=>Oe==null?void 0:Oe.onPassChannel(n),onCoinScored:()=>Oe==null?void 0:Oe.onCoinScored(),onCoinGutterDrain:()=>Oe==null?void 0:Oe.onCoinGutterDrain(),onPitOverflow:()=>Oe==null?void 0:Oe.onPitOverflow()});yr.add(Md.mesh);Oe=D0({rig:$s,physics:Md});var Ao=F0(),Co=new Dn(jn.fov,ri/ai,.1,60),O0=jn.pitchDeg*Math.PI/180;Co.position.set(...jn.camPos);Co.lookAt(0,jn.camPos[1]+Math.sin(O0)*10,jn.camPos[2]-Math.cos(O0)*10);Co.updateProjectionMatrix();var B0=new ds(0,ri,ai,0,-10,10),bn=Zu(),xi=Ku(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset);function Sd(){bn=Zu(),xi=Ku(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset),Zt.setPixelRatio(bn.dpr),Zt.setSize(bn.width,bn.height,!0)}Sd();window.addEventListener("resize",Sd);var _d=!1,$c=!1;function Zc(){return _d||$c}Qp({onAdBegin(){$c=!0,Oe.onInsertUp(),it.setAdMuted(!0),Oe.flushSave(!0)},onAdEnd(){$c=!1,Ro=performance.now(),it.setAdMuted(!1)}});e0().then(()=>{n0(),Oe.loadCloudOnReady()});kp(k0,()=>xi,{onRightClick(){Zc()||(it.ensureContext(),it.startBgm(),Oe.onConfirmPress())},onDown(n){if(Zc())return;if(it.ensureContext(),it.startBgm(),Oe.state.splashTimer>0){Oe.dismissSplash();return}if(Ao.hitTestRankButton(n.clientX,n.clientY)){Oe.state.showRankModal?Oe.closeRankModal():Oe.openRankModal();return}if(Ao.hitTestMuteButton(n.clientX,n.clientY)){Oe.toggleMute();return}if(!n.inBounds)return;if(Oe.state.showRules){Oe.closeRulesModal();return}let e=n.u*ri,t=n.v*ai;if(Oe.state.showSettingsModal){Oe.handleSettingsModalTap(e,t);return}if(Oe.state.showRankModal){Oe.handleRankModalTap(e,t);return}if(Oe.state.showSupplyModal){Oe.handleSupplyModalTap(e,t);return}if(e>=Ws.x-8&&e<=Ws.x+Ws.w+8&&t>=Ws.y-8&&t<=Ws.y+Ws.h+8){Oe.openSettingsModal();return}if(t<=165){Oe.handleTopHudTap(n.u,n.v);return}if(e>=zn.x&&e<=zn.x+zn.w&&t>=zn.y&&t<=zn.y+zn.h){let i=(e-zn.x)/zn.w,s=(t-zn.y)/zn.h;if(Oe.handleScreenTap(i,s))return}if(Math.hypot(e-493,t-1291)<=60){Oe.onConfirmPress();return}if(Math.hypot(e-652,t-1291)<=60){Oe.onInsertDown();return}if(e>=396&&e<=574&&t>=1178&&t<=1224){Oe.openSupplyModal();return}if(e>=14&&e<=372&&t>=1178&&t<=1352){Oe.onPitTap();return}},onUp(){Oe.onInsertUp()}});window.addEventListener("keydown",n=>{if(Zc())return;let e=n.code||"";(e==="Space"||e==="ArrowDown"||e==="ArrowUp")&&n.preventDefault(),!n.repeat&&(it.ensureContext(),it.startBgm(),e==="Space"?Oe.onInsertDown():e==="KeyL"||e==="Enter"?Oe.onConfirmPress():e==="KeyM"?Oe.toggleMute():e==="Escape"?Oe.state.showRules?Oe.closeRulesModal():Oe.state.showSettingsModal?Oe.closeSettingsModal():Oe.state.showRankModal?Oe.closeRankModal():Oe.state.showSupplyModal&&Oe.closeSupplyModal():Oe.state.miniGame.mode==="hats"&&Oe.state.miniGame.hatsPhase==="pick"&&(e==="Digit1"?Oe.handleScreenTap(.12,.5):e==="Digit2"?Oe.handleScreenTap(.37,.5):e==="Digit3"&&Oe.handleScreenTap(.62,.5)))});window.addEventListener("keyup",n=>{(n.code||"")==="Space"&&Oe.onInsertUp()});Gp(()=>{_d=!0,Oe.onInsertUp(),xo(),it.setPaused(!0),Oe.flushSave(!0)},()=>{_d=!1,Ro=performance.now(),it.setPaused(!1),$c||go()});var Ro=performance.now(),xd=0,yd=Ro,z0=60,Eo={calls:0,triangles:0,coins:0,pitCoins:0,fps:60,dpr:1.5},la=null,G0=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("debug")==="1";if(G0){let n=document.createElement("div");n.id="global-debug-bar",n.style.cssText="position:fixed;top:64px;left:10px;z-index:50;display:flex;flex-direction:column;gap:6px;padding:7px 10px;border-radius:10px;background:rgba(12,14,20,0.88);border:1px solid rgba(226,196,120,0.4);color:#8ee7ff;font:12px monospace;",la=document.createElement("div"),la.id="global-debug-stats",la.textContent="Loading stats...";let e=document.createElement("div");e.style.cssText="display:flex;flex-wrap:wrap;gap:4px;";let t=[{id:"btn-demo-spin",label:"Flip",kind:"spin"},{id:"btn-demo-mary",label:"Wheel",kind:"mary"},{id:"btn-demo-stack",label:"Stack",kind:"stack"},{id:"btn-demo-hats",label:"Hats",kind:"hats"},{id:"btn-demo-all",label:"Mega",kind:"allwin"}];for(let i of t){let s=document.createElement("button");s.id=i.id,s.textContent=i.label,s.style.cssText="padding:4px 7px;border-radius:6px;border:1px solid #80d8ff;background:#1a2b4c;color:#fff;cursor:pointer;font-size:11px;",s.addEventListener("click",()=>Oe.triggerMiniGame(i.kind)),e.appendChild(s)}n.appendChild(la),n.appendChild(e),document.body.appendChild(n),window.__THREE_GAME_TEST_HOOKS__={getMetrics(){return{...Eo,platform:gr(),balance:Math.floor(Oe.state.balance),totalWon:Math.floor(Oe.state.totalWon),jp1:Math.floor(Oe.state.jp1),jp2:Math.floor(Oe.state.jp2),jp3:Math.floor(Oe.state.jp3),allPool:Math.floor(Oe.state.allPool),pendingSpins:Oe.state.pendingSpins,rewardRainQueue:Oe.state.rewardRainQueue,wiperLocked:Oe.state.wiperLocked,showSupplyModal:Oe.state.showSupplyModal,showRankModal:Oe.state.showRankModal,showSettingsModal:Oe.state.showSettingsModal,showRules:Oe.state.showRules,audioStatus:it.getStatus(),miniMode:Oe.state.miniGame.mode,viewport:{...xi,winW:bn.width,winH:bn.height}}},triggerInsert(){Oe.onInsertTap()},toggleMute(){Oe.toggleMute()},openSupplyModal(){Oe.openSupplyModal()},closeSupplyModal(){Oe.closeSupplyModal()},openRankModal(){Oe.openRankModal()},closeRankModal(){Oe.closeRankModal()},openSettingsModal(){Oe.openSettingsModal()},closeSettingsModal(){Oe.closeSettingsModal()},openRulesModal(){Oe.openRulesModal()},closeRulesModal(){Oe.closeRulesModal()},triggerMiniGame(i){Oe.triggerMiniGame(i)},claimRewardedAd(){return Oe.claimRewardedAd()}}}function W0(n){if(requestAnimationFrame(W0),Zc())return;(window.innerWidth!==bn.width||window.innerHeight!==bn.height)&&Sd();let e=Math.min(.05,Math.max(.001,(n-Ro)/1e3));Ro=n,Oe.update(e);let t=Md.step(e,Oe.state.bonusCardX,Oe.state.leftWiperAngle,Oe.state.rightWiperAngle);$s.pusher.setOffset(t.pushOffset),$s.syncPlayfield3D(Oe.state),H0.render(Oe.state);let i=xi.x,s=bn.height-xi.y-xi.height,a=xi.width,r=xi.height;if(Zt.info.reset(),Zt.setScissorTest(!1),Zt.setViewport(0,0,bn.width,bn.height),Zt.setClearColor(0,0),Zt.clear(!0,!0,!0),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render($s.bgScene,B0),$s.updateMirrors(Zt,yr,Co),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.clearDepth(),Zt.toneMapping=Fs,Zt.toneMappingExposure=1.12,Zt.render(yr,Co),Zt.clearDepth(),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render($s.fgScene,B0),Oe.state.splashTimer<=0&&xi.y>2&&(Ao.update(xi,bn,Oe.state,n),Ao.render(Zt,xi,bn)),bn.height-xi.y-xi.height>1&&Ao.renderBottomPlinth(Zt,xi,bn),Zt.setScissorTest(!1),xd++,n-yd>=500&&(z0=Math.round(xd*1e3/(n-yd)),xd=0,yd=n,Eo={fps:z0,calls:Zt.info.render.calls,triangles:Zt.info.render.triangles,coins:t.activeCount,pitCoins:t.pitVisualCount,dpr:Zt.getPixelRatio()},G0&&la)){let o=gr();la.textContent=`[${o.label}] FPS ${Eo.fps} \xB7 DC ${Eo.calls} \xB7 Coins ${Eo.coins} \xB7 Bal ${Math.floor(Oe.state.balance)} \xB7 Aim ${Oe.state.wiperLocked?"LOCK":"SWING"}`}}requestAnimationFrame(W0)});MS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
