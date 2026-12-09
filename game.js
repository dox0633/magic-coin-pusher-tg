(()=>{var ni=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var J0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function j0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Q0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=La("canvas");return n.style.display="block",n}function Tu(...n){let e="THREE."+n.shift();kr?kr("log",e,...n):console.log(e,...n)}function $f(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=$f(n);let e="THREE."+n.shift();if(kr)kr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ct(...n){n=$f(n);let e="THREE."+n.shift();if(kr)kr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ir(...n){let e=n.join(" ");e in Fd||(Fd[e]=!0,wt(...n))}function Zf(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function pr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function wu(n,e){return(n%e+e)%e}function em(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function tm(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function nm(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function im(n,e=1){return e-Math.abs(wu(n,e*2)-e)}function sm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function rm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function am(n,e){return n+Math.floor(Math.random()*(e-n+1))}function om(n,e){return n+Math.random()*(e-n)}function lm(n){return n*(.5-Math.random())}function cm(n){n!==void 0&&(Ud=n);let e=Ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hm(n){return n*Ea}function um(n){return n*Hr}function dm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Eu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pm(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),d=a((e-i)/2),f=r((e-i)/2),m=a((i-e)/2),y=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*y,l*m,o*c);break;case"YXY":n.set(l*m,o*u,l*y,o*c);break;case"ZYZ":n.set(l*y,l*m,o*u,o*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Au(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(n,e){if(e.constructor===Float32Array)return n;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jf(n,e){if(e.constructor===Float32Array)return n;let t=Au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function mm(){let n={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===cn&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===cn&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[rr]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:Od,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}function ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function vh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}function wh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Dh(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){er.fromArray(n,a);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Im(n,e,t,i,s,a,r,o){let l;if(e.side===si?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Gi,o),l===null)return null;sl.copy(o),sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(sl);return c<t.near||c>t.far?null:{distance:c,point:sl.clone(),object:n}}function rl(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,el),n.getVertexPosition(l,tl),n.getVertexPosition(c,nl);let u=Im(n,e,t,i,el,tl,nl,Kd);if(u){let d=new ee;As.getBarycoord(Kd,el,tl,nl,d),s&&(u.uv=As.getInterpolatedAttribute(s,o,l,c,d,new Xe)),a&&(u.uv1=As.getInterpolatedAttribute(a,o,l,c,d,new Xe)),r&&(u.normal=As.getInterpolatedAttribute(r,o,l,c,d,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new ee,materialIndex:0};As.getNormal(el,tl,nl,f.normal),u.face=f,u.barycoord=d}return u}function Cu(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,d){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,m=(o-r)/u-(l-r)/(u+d)+(l-o)/d;f*=u,m*=u,s(r,o,f,m)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}function nf(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Nm(n,e){let t=1-n;return t*t*e}function Fm(n,e){return 2*(1-n)*n*e}function Um(n,e){return n*n*e}function Ca(n,e,t,i){return Nm(n,e)+Fm(n,t)+Um(n,i)}function Bm(n,e){let t=1-n;return t*t*t*e}function Om(n,e){let t=1-n;return 3*t*t*n*e}function zm(n,e){return 3*(1-n)*n*n*e}function km(n,e){return n*n*n*e}function Ra(n,e,t,i,s){return Bm(n,e)+Om(n,t)+zm(n,i)+km(n,s)}function Hm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=ep(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=Ym(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<s;f+=t){let m=n[f],y=n[f+1];m<o&&(o=m),y<l&&(l=y),m>u&&(u=m),y>d&&(d=y)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ya(a,r,t,o,l,c,0),r}function ep(n,e,t,i,s){let a;if(s===ig(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=sf(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=sf(r/i|0,n[r],n[r+1],a);return a&&Xr(a,a.next)&&($a(a),a=a.next),a}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Xr(t,t.next)||vn(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ya(n,e,t,i,s,a,r){if(!n)return;!r&&a&&Jm(n,i,s,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?Wm(n,i,s,a):Gm(n)){e.push(l.i,n.i,c.i),$a(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=Vm(or(n),e),Ya(n,e,t,i,s,a,2)):r===2&&Xm(n,e,t,i,s,a):Ya(or(n),e,t,i,s,a,1);break}}}function Gm(n){let e=n.prev,t=n,i=n.next;if(vn(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,a,r),d=Math.min(o,l,c),f=Math.max(s,a,r),m=Math.max(o,l,c),y=i.next;for(;y!==e;){if(y.x>=u&&y.x<=f&&y.y>=d&&y.y<=m&&wa(s,o,a,l,r,c,y.x,y.y)&&vn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Wm(n,e,t,i){let s=n.prev,a=n,r=n.next;if(vn(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,d=a.y,f=r.y,m=Math.min(o,l,c),y=Math.min(u,d,f),h=Math.max(o,l,c),g=Math.max(u,d,f),_=$h(m,y,e,t,i),R=$h(h,g,e,t,i),v=n.prevZ,A=n.nextZ;for(;v&&v.z>=_&&A&&A.z<=R;){if(v.x>=m&&v.x<=h&&v.y>=y&&v.y<=g&&v!==s&&v!==r&&wa(o,u,l,d,c,f,v.x,v.y)&&vn(v.prev,v,v.next)>=0||(v=v.prevZ,A.x>=m&&A.x<=h&&A.y>=y&&A.y<=g&&A!==s&&A!==r&&wa(o,u,l,d,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;v&&v.z>=_;){if(v.x>=m&&v.x<=h&&v.y>=y&&v.y<=g&&v!==s&&v!==r&&wa(o,u,l,d,c,f,v.x,v.y)&&vn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;A&&A.z<=R;){if(A.x>=m&&A.x<=h&&A.y>=y&&A.y<=g&&A!==s&&A!==r&&wa(o,u,l,d,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function Vm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Xr(i,s)&&np(i,t,t.next,s)&&qa(i,s)&&qa(s,i)&&(e.push(i.i,t.i,s.i),$a(t),$a(t.next),t=n=s),t=t.next}while(t!==n);return or(t)}function Xm(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&eg(r,o)){let l=ip(r,o);r=or(r,r.next),l=or(l,l.next),Ya(r,e,t,i,s,a,0),Ya(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Ym(n,e,t,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=ep(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Qm(c))}s.sort(qm);for(let a=0;a<s.length;a++)t=$m(s[a],t);return t}function qm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function $m(n,e){let t=Zm(n,e);if(!t)return e;let i=ip(t,n);return or(i,i.next),or(t,t.next)}function Zm(n,e){let t=e,i=n.x,s=n.y,a=-1/0,r;if(Xr(n,t))return t;do{if(Xr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&tp(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);qa(t,n)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&Km(r,t)))&&(r=t,u=d)}t=t.next}while(t!==o);return r}function Km(n,e){return vn(n.prev,n,e.prev)<0&&vn(e.next,n,n.next)<0}function Jm(n,e,t,i){let s=n;do s.z===0&&(s.z=$h(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function $h(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Qm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function tp(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function wa(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&tp(n,e,t,i,s,a,r,o)}function eg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!tg(n,e)&&(qa(n,e)&&qa(e,n)&&ng(n,e)&&(vn(n.prev,n,e.prev)||vn(n,e.prev,e))||Xr(n,e)&&vn(n.prev,n,n.next)>0&&vn(e.prev,e,e.next)>0)}function vn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Xr(n,e){return n.x===e.x&&n.y===e.y}function np(n,e,t,i){let s=cl(vn(n,e,t)),a=cl(vn(n,e,i)),r=cl(vn(t,i,n)),o=cl(vn(t,i,e));return!!(s!==a&&r!==o||s===0&&ll(n,t,e)||a===0&&ll(n,i,e)||r===0&&ll(t,n,i)||o===0&&ll(t,e,i))}function ll(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function tg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&np(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qa(n,e){return vn(n.prev,n,n.next)<0?vn(n,e,n.next)>=0&&vn(n,n.prev,e)>=0:vn(n,e,n.prev)<0||vn(n,n.next,e)<0}function ng(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ip(n,e){let t=Zh(n.i,n.x,n.y),i=Zh(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function sf(n,e,t,i){let s=Zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}function rf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function af(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function rg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ag(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(of(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(of(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=mr(n[t]);for(let s in i)e[s]=i[s]}return e}function of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function og(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ru(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}function Nr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function rp(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function hg(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function ug(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=rp(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=hg(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function lf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function cf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Lu(n,e,t,i){let s=Sg(i);switch(t){case yu:return n*e;case tc:return n*e/s.components*s.byteLength;case nc:return n*e/s.components*s.byteLength;case Us:return n*e*2/s.components*s.byteLength;case ic:return n*e*2/s.components*s.byteLength;case _u:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case sc:return n*e*4/s.components*s.byteLength;case io:case so:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ac:case lc:return Math.max(n,16)*Math.max(e,8)/4;case rc:case oc:return Math.max(n,8)*Math.max(e,8)/2;case cc:case hc:case dc:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uc:case oo:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lo:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sg(n){switch(n){case pi:case pu:return{byteLength:1,components:1};case ta:case mu:case Vi:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case Wi:case jl:case mi:return{byteLength:4,components:1};case gu:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var pf,tu,mf,to,gf,Jr,Gi,si,wi,hr,jr,Di,nu,iu,xf,ur,yf,_f,Sf,Mf,vf,bf,Tf,wf,su,ru,Ef,Af,Cf,Rf,Pf,If,Lf,Df,Nf,ml,gl,xl,Or,yl,_l,Sl,Ml,au,Ff,Uf,Wn,ou,lu,cu,Fs,hu,uu,du,fu,dr,Qr,ea,Kl,Mi,Nn,sr,On,Bf,no,Et,Jl,Ei,pi,pu,mu,ta,jl,Wi,mi,Vi,Ql,ec,fr,gu,xu,yu,_u,Zn,cs,fs,tc,nc,Us,ic,sc,io,so,ro,ao,rc,ac,oc,lc,cc,hc,uc,dc,fc,oo,pc,mc,gc,xc,yc,_c,Sc,Mc,vc,bc,Tc,wc,Ec,Ac,Cc,Rc,Pc,Ic,Lc,Dc,lo,Nc,Pa,vl,fl,Wh,Vh,Xh,Yh,Of,Fc,zf,gi,zt,rr,Ia,cn,pl,kf,Hf,Gf,Wf,Su,Vf,Xf,Mu,vu,Yf,bu,Ii,zr,Fd,kr,Kf,Zi,Xn,Ud,Ea,Hr,Ai,Du,Xe,Li,Nu,ee,Sh,Bd,Fu,It,Mh,Od,zd,Jt,br,bl,gm,Gr,xm,bh,Hn,Uu,dn,Tl,$n,Da,wl,Zl,jt,Tr,Bi,ym,_m,vs,Vo,_i,kd,Hd,ki,Na,Sm,Gd,wr,is,Xo,_a,Mm,vm,Wd,Vd,Xd,Yd,bm,Er,Th,En,mn,Tm,Wr,Qf,bs,Yo,gt,Yn,Hi,Oi,ss,Eh,rs,Ar,Cr,qd,Ah,Ch,Rh,Ph,Ih,Lh,As,Ki,as,zi,qo,Rr,Pr,Ir,Ts,ws,Qs,Sa,$o,Zo,er,Rn,Ko,wm,qn,Fa,Ua,hn,Em,Ma,Nh,Cs,Am,Pi,Fh,Lr,Si,va,Bn,Gn,Uh,Cm,Rm,fi,Pm,Rs,os,Bh,Jo,jo,El,un,$d,tr,Qo,Zd,el,tl,nl,Oh,il,Kd,sl,Je,ar,Ba,Dr,Jd,al,jd,Lm,ba,Ta,Ps,nr,Dm,ol,Is,Qd,Al,Oa,rn,hs,za,ka,en,ii,Cl,vi,Vr,Rl,ef,tf,zh,kh,Hh,Pl,Ha,Il,Ga,Ll,Wa,Dl,Va,qh,Nl,Xa,us,Kh,$i,lr,sg,Za,Wt,Ka,Yr,sp,lg,cg,bi,Fl,gn,cr,Ul,Bl,Ls,Ol,zl,kl,Hl,Ti,Ds,Gl,Wl,Vl,Ja,Ns,Xl,Yl,ap,ql,qr,ja,Gh,hf,uf,Qa,ul,dl,qi,eo,Es,df,ff,Dn,Jh,$r,ds,jh,Zr,Fr,Ur,Kr,$l,Pu,dg,Iu,fg,pg,mg,gg,xg,yg,_g,Qh,_n,bM,Bu,eu,Ou=ni(()=>{pf=0,tu=1,mf=2,to=1,gf=2,Jr=3,Gi=0,si=1,wi=2,hr=0,jr=1,Di=2,nu=3,iu=4,xf=5,ur=100,yf=101,_f=102,Sf=103,Mf=104,vf=200,bf=201,Tf=202,wf=203,su=204,ru=205,Ef=206,Af=207,Cf=208,Rf=209,Pf=210,If=211,Lf=212,Df=213,Nf=214,ml=0,gl=1,xl=2,Or=3,yl=4,_l=5,Sl=6,Ml=7,au=0,Ff=1,Uf=2,Wn=0,ou=1,lu=2,cu=3,Fs=4,hu=5,uu=6,du=7,fu=300,dr=301,Qr=302,ea=303,Kl=304,Mi=1e3,Nn=1001,sr=1002,On=1003,Bf=1004,no=1005,Et=1006,Jl=1007,Ei=1008,pi=1009,pu=1010,mu=1011,ta=1012,jl=1013,Wi=1014,mi=1015,Vi=1016,Ql=1017,ec=1018,fr=1020,gu=35902,xu=35899,yu=1021,_u=1022,Zn=1023,cs=1026,fs=1027,tc=1028,nc=1029,Us=1030,ic=1031,sc=1033,io=33776,so=33777,ro=33778,ao=33779,rc=35840,ac=35841,oc=35842,lc=35843,cc=36196,hc=37492,uc=37496,dc=37488,fc=37489,oo=37490,pc=37491,mc=37808,gc=37809,xc=37810,yc=37811,_c=37812,Sc=37813,Mc=37814,vc=37815,bc=37816,Tc=37817,wc=37818,Ec=37819,Ac=37820,Cc=37821,Rc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,lo=36285,Nc=36286,Pa=2300,vl=2301,fl=2302,Wh=2303,Vh=2400,Xh=2401,Yh=2402,Of=3200,Fc=0,zf=1,gi="",zt="srgb",rr="srgb-linear",Ia="linear",cn="srgb",pl=7680,kf=519,Hf=512,Gf=513,Wf=514,Su=515,Vf=516,Xf=517,Mu=518,vu=519,Yf=35044,bu="300 es",Ii=2e3,zr=2001;Fd={},kr=null;Kf={[ml]:ml,[xl]:Sl,[yl]:yl,[Or]:_l,[gl]:gl,[Sl]:xl,[Ml]:Ml,[_l]:Or},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ud=1234567,Ea=Math.PI/180,Hr=180/Math.PI;Ai={DEG2RAD:Ea,RAD2DEG:Hr,generateUUID:pr,clamp:Yt,euclideanModulo:wu,mapLinear:em,inverseLerp:tm,lerp:Aa,damp:nm,pingpong:im,smoothstep:sm,smootherstep:rm,randInt:am,randFloat:om,randFloatSpread:lm,seededRandom:cm,degToRad:hm,radToDeg:um,isPowerOfTwo:dm,ceilPowerOfTwo:fm,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:pm,normalize:jf,denormalize:Jf},Du=class Du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Du.prototype.isVector2=!0;Xe=Du,Li=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=a[r+0],m=a[r+1],y=a[r+2],h=a[r+3];if(d!==h||l!==f||c!==m||u!==y){let g=l*f+c*m+u*y+d*h;g<0&&(f=-f,m=-m,y=-y,h=-h,g=-g);let _=1-o;if(g<.9995){let R=Math.acos(g),v=Math.sin(R);_=Math.sin(_*R)/v,o=Math.sin(o*R)/v,l=l*_+f*o,c=c*_+m*o,u=u*_+y*o,d=d*_+h*o}else{l=l*_+f*o,c=c*_+m*o,u=u*_+y*o,d=d*_+h*o;let R=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=R,c*=R,u*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=a[r],f=a[r+1],m=a[r+2],y=a[r+3];return e[t]=o*y+u*d+l*m-c*f,e[t+1]=l*y+u*f+c*d-o*m,e[t+2]=c*y+u*m+o*f-l*d,e[t+3]=u*y-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(a/2),f=l(i/2),m=l(s/2),y=l(a/2);switch(r){case"XYZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"YXZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"ZXY":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"ZYX":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"YZX":this._x=f*u*d+c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d-f*m*y;break;case"XZY":this._x=f*u*d-c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d+f*m*y;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nu=class Nu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+l*c+r*d-o*u,this.y=i+l*u+o*c-a*d,this.z=s+l*d+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sh.copy(this).projectOnVector(e),this.sub(Sh)}reflect(e){return this.sub(Sh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nu.prototype.isVector3=!0;ee=Nu,Sh=new ee,Bd=new Li,Fu=class Fu{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],y=i[8],h=s[0],g=s[3],_=s[6],R=s[1],v=s[4],A=s[7],I=s[2],L=s[5],S=s[8];return a[0]=r*h+o*R+l*I,a[3]=r*g+o*v+l*L,a[6]=r*_+o*A+l*S,a[1]=c*h+u*R+d*I,a[4]=c*g+u*v+d*L,a[7]=c*_+u*A+d*S,a[2]=f*h+m*R+y*I,a[5]=f*g+m*v+y*L,a[8]=f*_+m*A+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*r-o*c,f=o*l-u*a,m=c*a-r*l,y=t*d+i*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/y;return e[0]=d*h,e[1]=(s*c-u*i)*h,e[2]=(o*i-s*r)*h,e[3]=f*h,e[4]=(u*t-s*l)*h,e[5]=(s*a-o*t)*h,e[6]=m*h,e[7]=(i*l-c*t)*h,e[8]=(r*t-i*a)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fu.prototype.isMatrix3=!0;It=Fu,Mh=new It,Od=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=mm();bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{br===void 0&&(br=La("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ls(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ls(t[i]/255)*255):t[i]=ls(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(vh(s[r].image)):a.push(vh(s[r]))}else a=vh(s);i.url=a}return t||(e.images[this.uuid]=i),i}};xm=0,bh=new ee,Hn=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,s=Nn,a=Et,r=Ei,o=Zn,l=pi,c=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=pr(),this.name="",this.source=new Gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=fu;Hn.DEFAULT_ANISOTROPY=1;Uu=class Uu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],m=l[5],y=l[9],h=l[2],g=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-h)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+h)<.1&&Math.abs(y+g)<.1&&Math.abs(c+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,A=(m+1)/2,I=(_+1)/2,L=(u+f)/4,S=(d+h)/4,E=(y+g)/4;return v>A&&v>I?v<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(v),s=L/i,a=S/i):A>I?A<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),i=L/s,a=E/s):I<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(I),i=S/a,s=E/a),this.set(i,s,a,t),this}let R=Math.sqrt((g-y)*(g-y)+(d-h)*(d-h)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(g-y)/R,this.y=(d-h)/R,this.z=(f-u)/R,this.w=Math.acos((c+m+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this.w=Yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this.w=Yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uu.prototype.isVector4=!0;dn=Uu,Tl=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Hn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Tl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wl=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Zl=class Zl{constructor(e,t,i,s,a,r,o,l,c,u,d,f,m,y,h,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,d,f,m,y,h,g)}set(e,t,i,s,a,r,o,l,c,u,d,f,m,y,h,g){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=a,_[5]=r,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=m,_[7]=y,_[11]=h,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),a=1/Tr.setFromMatrixColumn(e,1).length(),r=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=r*u,m=r*d,y=o*u,h=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=m+y*c,t[5]=f-h*c,t[9]=-o*l,t[2]=h-f*c,t[6]=y+m*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,m=l*d,y=c*u,h=c*d;t[0]=f+h*o,t[4]=y*o-m,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-o,t[2]=m*o-y,t[6]=h+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,m=l*d,y=c*u,h=c*d;t[0]=f-h*o,t[4]=-r*d,t[8]=y+m*o,t[1]=m+y*o,t[5]=r*u,t[9]=h-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,m=r*d,y=o*u,h=o*d;t[0]=l*u,t[4]=y*c-m,t[8]=f*c+h,t[1]=l*d,t[5]=h*c+f,t[9]=m*c-y,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,m=r*c,y=o*l,h=o*c;t[0]=l*u,t[4]=h-f*d,t[8]=y*d+m,t[1]=d,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*d+y,t[10]=f-h*d}else if(e.order==="XZY"){let f=r*l,m=r*c,y=o*l,h=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+h,t[5]=r*u,t[9]=m*d-y,t[2]=y*d-m,t[6]=o*u,t[10]=h*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ym,e,_m)}lookAt(e,t,i){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vs.crossVectors(i,_i),vs.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vs.crossVectors(i,_i)),vs.normalize(),Vo.crossVectors(_i,vs),s[0]=vs.x,s[4]=Vo.x,s[8]=_i.x,s[1]=vs.y,s[5]=Vo.y,s[9]=_i.y,s[2]=vs.z,s[6]=Vo.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],y=i[2],h=i[6],g=i[10],_=i[14],R=i[3],v=i[7],A=i[11],I=i[15],L=s[0],S=s[4],E=s[8],z=s[12],U=s[1],O=s[5],B=s[9],q=s[13],N=s[2],Q=s[6],te=s[10],K=s[14],de=s[3],le=s[7],me=s[11],Me=s[15];return a[0]=r*L+o*U+l*N+c*de,a[4]=r*S+o*O+l*Q+c*le,a[8]=r*E+o*B+l*te+c*me,a[12]=r*z+o*q+l*K+c*Me,a[1]=u*L+d*U+f*N+m*de,a[5]=u*S+d*O+f*Q+m*le,a[9]=u*E+d*B+f*te+m*me,a[13]=u*z+d*q+f*K+m*Me,a[2]=y*L+h*U+g*N+_*de,a[6]=y*S+h*O+g*Q+_*le,a[10]=y*E+h*B+g*te+_*me,a[14]=y*z+h*q+g*K+_*Me,a[3]=R*L+v*U+A*N+I*de,a[7]=R*S+v*O+A*Q+I*le,a[11]=R*E+v*B+A*te+I*me,a[15]=R*z+v*q+A*K+I*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],m=e[14],y=e[3],h=e[7],g=e[11],_=e[15],R=l*m-c*f,v=o*m-c*d,A=o*f-l*d,I=r*m-c*u,L=r*f-l*u,S=r*d-o*u;return t*(h*R-g*v+_*A)-i*(y*R-g*I+_*L)+s*(y*v-h*I+_*S)-a*(y*A-h*L+g*S)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],m=e[11],y=e[12],h=e[13],g=e[14],_=e[15],R=t*o-i*r,v=t*l-s*r,A=t*c-a*r,I=i*l-s*o,L=i*c-a*o,S=s*c-a*l,E=u*h-d*y,z=u*g-f*y,U=u*_-m*y,O=d*g-f*h,B=d*_-m*h,q=f*_-m*g,N=R*q-v*B+A*O+I*U-L*z+S*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/N;return e[0]=(o*q-l*B+c*O)*Q,e[1]=(s*B-i*q-a*O)*Q,e[2]=(h*S-g*L+_*I)*Q,e[3]=(f*L-d*S-m*I)*Q,e[4]=(l*U-r*q-c*z)*Q,e[5]=(t*q-s*U+a*z)*Q,e[6]=(g*A-y*S-_*v)*Q,e[7]=(u*S-f*A+m*v)*Q,e[8]=(r*B-o*U+c*E)*Q,e[9]=(i*U-t*B-a*E)*Q,e[10]=(y*L-h*A+_*R)*Q,e[11]=(d*A-u*L-m*R)*Q,e[12]=(o*z-r*O-l*E)*Q,e[13]=(t*O-i*z+s*E)*Q,e[14]=(h*v-y*I-g*R)*Q,e[15]=(u*I-d*v+f*R)*Q,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,d=o+o,f=a*c,m=a*u,y=a*d,h=r*u,g=r*d,_=o*d,R=l*c,v=l*u,A=l*d,I=i.x,L=i.y,S=i.z;return s[0]=(1-(h+_))*I,s[1]=(m+A)*I,s[2]=(y-v)*I,s[3]=0,s[4]=(m-A)*L,s[5]=(1-(f+_))*L,s[6]=(g+R)*L,s[7]=0,s[8]=(y+v)*S,s[9]=(g-R)*S,s[10]=(1-(f+h))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Bi.copy(this);let c=1/r,u=1/o,d=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,t.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Ii,l=!1){let c=this.elements,u=2*a/(t-e),d=2*a/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s),y,h;if(l)y=a/(r-a),h=r*a/(r-a);else if(o===Ii)y=-(r+a)/(r-a),h=-2*r*a/(r-a);else if(o===zr)y=-r/(r-a),h=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s),y,h;if(l)y=1/(r-a),h=r/(r-a);else if(o===Ii)y=-2/(r-a),h=-(r+a)/(r-a);else if(o===zr)y=-1/(r-a),h=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zl.prototype.isMatrix4=!0;jt=Zl,Tr=new ee,Bi=new jt,ym=new ee(0,0,0),_m=new ee(1,1,1),vs=new ee,Vo=new ee,_i=new ee,kd=new jt,Hd=new Li,ki=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hd.setFromEuler(this),this.setFromQuaternion(Hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sm=0,Gd=new ee,wr=new Li,is=new jt,Xo=new ee,_a=new ee,Mm=new ee,vm=new Li,Wd=new ee(1,0,0),Vd=new ee(0,1,0),Xd=new ee(0,0,1),Yd={type:"added"},bm={type:"removed"},Er={type:"childadded",child:null},Th={type:"childremoved",child:null},En=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new ki,i=new Li,s=new ee(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new It}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.multiply(wr),this}rotateOnWorldAxis(e,t){return wr.setFromAxisAngle(e,t),this.quaternion.premultiply(wr),this}rotateX(e){return this.rotateOnAxis(Wd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Xd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xo.copy(e):Xo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(_a,Xo,this.up):is.lookAt(Xo,_a,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),wr.setFromRotationMatrix(is),this.quaternion.premultiply(wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),Er.child=e,this.dispatchEvent(Er),Er.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bm),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),is.multiply(e.parent.matrixWorld)),e.applyMatrix4(is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,Mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),m=r(e.animations),y=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new ee(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let h of e.hand.values()){let g=t.getJointPose(h,i),_=this._getHandJoint(c,h);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&f>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Yo={h:0,s:0,l:0};gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Jt.workingColorSpace){if(e=wu(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=wh(r,a,e+1/3),this.g=wh(r,a,e),this.b=wh(r,a,e-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function i(a){a!==void 0&&parseFloat(a)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return Jt.workingToColorSpace(Yn.copy(this),e),Math.round(Yt(Yn.r*255,0,255))*65536+Math.round(Yt(Yn.g*255,0,255))*256+Math.round(Yt(Yn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,a=Yn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=u<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=zt){Jt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Yo);let i=Aa(bs.h,Yo.h,t),s=Aa(bs.s,Yo.s,t),a=Aa(bs.l,Yo.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new gt;gt.NAMES=Qf;Hi=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new ee,ss=new ee,Eh=new ee,rs=new ee,Ar=new ee,Cr=new ee,qd=new ee,Ah=new ee,Ch=new ee,Rh=new ee,Ph=new dn,Ih=new dn,Lh=new dn,As=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Oi.subVectors(e,t),s.cross(Oi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Oi.subVectors(s,t),ss.subVectors(i,t),Eh.subVectors(e,t);let r=Oi.dot(Oi),o=Oi.dot(ss),l=Oi.dot(Eh),c=ss.dot(ss),u=ss.dot(Eh),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,m=(c*l-o*u)*f,y=(r*u-o*l)*f;return a.set(1-m-y,y,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,rs.x),l.addScaledVector(r,rs.y),l.addScaledVector(o,rs.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,i),Lh.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ph,a.x),r.addScaledVector(Ih,a.y),r.addScaledVector(Lh,a.z),r}static isFrontFacing(e,t,i,s){return Oi.subVectors(i,t),ss.subVectors(e,t),Oi.cross(ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Oi.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Ar.subVectors(s,i),Cr.subVectors(a,i),Ah.subVectors(e,i);let l=Ar.dot(Ah),c=Cr.dot(Ah);if(l<=0&&c<=0)return t.copy(i);Ch.subVectors(e,s);let u=Ar.dot(Ch),d=Cr.dot(Ch);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(Ar,r);Rh.subVectors(e,a);let m=Ar.dot(Rh),y=Cr.dot(Rh);if(y>=0&&m<=y)return t.copy(a);let h=m*c-l*y;if(h<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Cr,o);let g=u*y-m*d;if(g<=0&&d-u>=0&&m-y>=0)return qd.subVectors(a,s),o=(d-u)/(d-u+(m-y)),t.copy(s).addScaledVector(qd,o);let _=1/(g+h+f);return r=h*_,o=f*_,t.copy(i).addScaledVector(Ar,r).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ki=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zi):zi.fromBufferAttribute(a,r),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),$o.subVectors(this.max,Sa),Rr.subVectors(e.a,Sa),Pr.subVectors(e.b,Sa),Ir.subVectors(e.c,Sa),Ts.subVectors(Pr,Rr),ws.subVectors(Ir,Pr),Qs.subVectors(Rr,Ir);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-Qs.z,Qs.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,Qs.z,0,-Qs.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-Qs.y,Qs.x,0];return!Dh(t,Rr,Pr,Ir,$o)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,Rr,Pr,Ir,$o))?!1:(Zo.crossVectors(Ts,ws),t=[Zo.x,Zo.y,Zo.z],Dh(t,Rr,Pr,Ir,$o))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],zi=new ee,qo=new Ki,Rr=new ee,Pr=new ee,Ir=new ee,Ts=new ee,ws=new ee,Qs=new ee,Sa=new ee,$o=new ee,Zo=new ee,er=new ee;Rn=new ee,Ko=new Xe,wm=0,qn=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yf,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jf(e,this.array)}},Fa=class extends qn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ua=class extends qn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},hn=class extends qn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Em=new Ki,Ma=new ee,Nh=new ee,Cs=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Em.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Nh)),this.expandByPoint(Ma.copy(e.center).sub(Nh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,Pi=new jt,Fh=new En,Lr=new ee,Si=new Ki,va=new Ki,Bn=new ee,Gn=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(j0(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new It().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];va.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(Si.min,va.min),Si.expandByPoint(Bn),Bn.addVectors(Si.max,va.max),Si.expandByPoint(Bn)):(Si.expandByPoint(va.min),Si.expandByPoint(va.max))}Si.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Bn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Bn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bn.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(e,c),Bn.add(Lr)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new ee,l[z]=new ee;let u=new ee,d=new ee,f=new ee,m=new Xe,y=new Xe,h=new Xe,g=new ee,_=new ee;function R(z,U,O){c[z]=c[U]=c[O]=1,u.fromBufferAttribute(i,z),d.fromBufferAttribute(i,U),f.fromBufferAttribute(i,O),m.fromBufferAttribute(a,z),y.fromBufferAttribute(a,U),h.fromBufferAttribute(a,O),d.sub(u),f.sub(u),y.sub(m),h.sub(m);let B=1/(y.x*h.y-h.x*y.y);isFinite(B)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-y.y).multiplyScalar(B),_.copy(f).multiplyScalar(y.x).addScaledVector(d,-h.x).multiplyScalar(B),o[z].add(g),o[U].add(g),o[O].add(g),l[z].add(_),l[U].add(_),l[O].add(_))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let z=0,U=v.length;z<U;++z){let O=v[z],B=O.start,q=O.count;for(let N=B,Q=B+q;N<Q;N+=3)R(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let A=new ee,I=new ee,L=new ee,S=new ee;function E(z){L.fromBufferAttribute(s,z),S.copy(L);let U=o[z];A.copy(U),A.sub(L.multiplyScalar(L.dot(U))).normalize(),I.crossVectors(S,U);let B=I.dot(l[z])<0?-1:1;r.setXYZW(z,A.x,A.y,A.z,B)}for(let z=0,U=i.count;z<U;++z)c[z]&&E(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new ee,a=new ee,r=new ee,o=new ee,l=new ee,c=new ee,u=new ee,d=new ee;if(e)for(let f=0,m=e.count;f<m;f+=3){let y=e.getX(f+0),h=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,h),r.fromBufferAttribute(t,g),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,h),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(h,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),m=0,y=0;for(let h=0,g=l.length;h<g;h++){o.isInterleavedBufferAttribute?m=l[h]*o.data.stride+o.offset:m=l[h]*u;for(let _=0;_<u;_++)f[y++]=c[m++]}return new qn(f,u,d)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],d=a[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uh=new ee,Cm=new ee,Rm=new It,fi=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uh.subVectors(i,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(Uh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pm=0,Rs=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=jr,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=su,this.blendDst=ru,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=new ee,Bh=new ee,Jo=new ee,jo=new ee,El=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Bh.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),jo.copy(this.origin).sub(Bh);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Jo),o=jo.dot(this.direction),l=-jo.dot(Jo),c=jo.lengthSq(),u=Math.abs(1-r*r),d,f,m,y;if(u>0)if(d=r*l-o,f=r*o-l,y=a*u,d>=0)if(f>=-y)if(f<=y){let h=1/u;d*=h,f*=h,m=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-y?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c):f<=y?(d=0,f=Math.min(Math.max(-a,-l),a),m=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),m=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),m=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bh).addScaledVector(Jo,f),m}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-r.x,f=e.y-r.y,m=e.z-r.z,y=t.x-r.x,h=t.y-r.y,g=t.z-r.z,_=i.x-r.x,R=i.y-r.y,v=i.z-r.z,A=Math.abs(l),I=Math.abs(c),L=Math.abs(u),S,E,z,U,O,B,q,N,Q,te,K,de;if(A>=I&&A>=L?(z=l,B=d,Q=y,de=_,l>=0?(S=c,E=u,U=f,O=m,q=h,N=g,te=R,K=v):(S=u,E=c,U=m,O=f,q=g,N=h,te=v,K=R)):I>=L?(z=c,B=f,Q=h,de=R,c>=0?(S=u,E=l,U=m,O=d,q=g,N=y,te=v,K=_):(S=l,E=u,U=d,O=m,q=y,N=g,te=_,K=v)):(z=u,B=m,Q=g,de=v,u>=0?(S=l,E=c,U=d,O=f,q=y,N=h,te=_,K=R):(S=c,E=l,U=f,O=d,q=h,N=y,te=R,K=_)),z===0)return null;let le=S/z,me=E/z,Me=1/z,Ie=U-le*B,st=O-me*B,ue=q-le*Q,Re=N-me*Q,Le=te-le*de,Ge=K-me*de,we=Le*Re-Ge*ue,qe=Ie*Ge-st*Le,Rt=ue*st-Re*Ie;if(s){if(we<0||qe<0||Rt<0)return null}else if((we<0||qe<0||Rt<0)&&(we>0||qe>0||Rt>0))return null;let je=we+qe+Rt;if(je===0)return null;let yt=Me*(we*B+qe*Q+Rt*de);return(je>0?yt<0:yt>0)?null:this.at(yt/je,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$d=new jt,tr=new El,Qo=new Cs,Zd=new ee,el=new ee,tl=new ee,nl=new ee,Oh=new ee,il=new ee,Kd=new ee,sl=new ee,Je=class extends En{constructor(e=new Gn,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){il.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],d=a[l];u!==0&&(Oh.fromBufferAttribute(d,e),r?il.addScaledVector(Oh,u):il.addScaledVector(Oh.sub(t),u))}t.add(il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(a),tr.copy(e.ray).recast(e.near),!(Qo.containsPoint(tr.origin)===!1&&(tr.intersectSphere(Qo,Zd)===null||tr.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&($d.copy(a).invert(),tr.copy(e.ray).applyMatrix4($d),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,h=f.length;y<h;y++){let g=f[y],_=r[g.materialIndex],R=Math.max(g.start,m.start),v=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let A=R,I=v;A<I;A+=3){let L=o.getX(A),S=o.getX(A+1),E=o.getX(A+2);s=rl(this,_,e,i,c,u,d,L,S,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),h=Math.min(o.count,m.start+m.count);for(let g=y,_=h;g<_;g+=3){let R=o.getX(g),v=o.getX(g+1),A=o.getX(g+2);s=rl(this,r,e,i,c,u,d,R,v,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,h=f.length;y<h;y++){let g=f[y],_=r[g.materialIndex],R=Math.max(g.start,m.start),v=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let A=R,I=v;A<I;A+=3){let L=A,S=A+1,E=A+2;s=rl(this,_,e,i,c,u,d,L,S,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),h=Math.min(l.count,m.start+m.count);for(let g=y,_=h;g<_;g+=3){let R=g,v=g+1,A=g+2;s=rl(this,r,e,i,c,u,d,R,v,A),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};ar=class extends Hn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=On,u=On,d,f){super(null,r,o,l,c,u,s,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ba=class extends qn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new jt,Jd=new jt,al=[],jd=new Ki,Lm=new jt,ba=new Je,Ta=new Cs,Ps=class extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),jd.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Dr),Ta.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Dr),Jd.multiplyMatrices(i,Dr),ba.matrixWorld=Jd,ba.raycast(e,al);for(let r=0,o=al.length;r<o;r++){let l=al[r];l.instanceId=a,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,tc,mi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nr=new Cs,Dm=new Xe(.5,.5),ol=new ee,Is=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,a=new fi,r=new fi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],m=a[7],y=a[8],h=a[9],g=a[10],_=a[11],R=a[12],v=a[13],A=a[14],I=a[15];if(s[0].setComponents(c-r,m-u,_-y,I-R).normalize(),s[1].setComponents(c+r,m+u,_+y,I+R).normalize(),s[2].setComponents(c+o,m+d,_+h,I+v).normalize(),s[3].setComponents(c-o,m-d,_-h,I-v).normalize(),i)s[4].setComponents(l,f,g,A).normalize(),s[5].setComponents(c-l,m-f,_-g,I-A).normalize();else if(s[4].setComponents(c-l,m-f,_-g,I-A).normalize(),t===Ii)s[5].setComponents(c+l,m+f,_+g,I+A).normalize();else if(t===zr)s[5].setComponents(l,f,g,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Dm.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ol.x=s.normal.x>0?e.max.x:e.min.x,ol.y=s.normal.y>0?e.max.y:e.min.y,ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new jt,Al=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Qd.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(Qd,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Oa=class extends Hn{constructor(e=[],t=dr,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Hn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hs=class extends Hn{constructor(e,t,i=Wi,s,a,r,o=On,l=On,c,u=cs,d=1){if(u!==cs&&u!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends hs{constructor(e,t=Wi,i=dr,s,a,r=On,o=On,l,c=cs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class n extends Gn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,m=0;y("z","y","x",-1,-1,i,t,e,r,a,0),y("z","y","x",1,-1,i,t,-e,r,a,1),y("x","z","y",1,1,e,i,t,s,r,2),y("x","z","y",1,-1,e,i,-t,s,r,3),y("x","y","z",1,-1,e,t,i,s,a,4),y("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(u,3)),this.setAttribute("uv",new hn(d,2));function y(h,g,_,R,v,A,I,L,S,E,z){let U=A/S,O=I/E,B=A/2,q=I/2,N=L/2,Q=S+1,te=E+1,K=0,de=0,le=new ee;for(let me=0;me<te;me++){let Me=me*O-q;for(let Ie=0;Ie<Q;Ie++){let st=Ie*U-B;le[h]=st*R,le[g]=Me*v,le[_]=N,c.push(le.x,le.y,le.z),le[h]=0,le[g]=0,le[_]=L>0?1:-1,u.push(le.x,le.y,le.z),d.push(Ie/S),d.push(1-me/E),K+=1}}for(let me=0;me<E;me++)for(let Me=0;Me<S;Me++){let Ie=f+Me+Q*me,st=f+Me+Q*(me+1),ue=f+(Me+1)+Q*(me+1),Re=f+(Me+1)+Q*me;l.push(Ie,st,Re),l.push(st,ue,Re),de+=6}o.addGroup(m,de,z),m+=de,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ii=class n extends Gn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],d=[],f=[],m=[],y=0,h=[],g=i/2,_=0;R(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(f,3)),this.setAttribute("uv",new hn(m,2));function R(){let A=new ee,I=new ee,L=0,S=(t-e)/i;for(let E=0;E<=a;E++){let z=[],U=E/a,O=U*(t-e)+e;for(let B=0;B<=s;B++){let q=B/s,N=q*l+o,Q=Math.sin(N),te=Math.cos(N);I.x=O*Q,I.y=-U*i+g,I.z=O*te,d.push(I.x,I.y,I.z),A.set(Q,S,te).normalize(),f.push(A.x,A.y,A.z),m.push(q,1-U),z.push(y++)}h.push(z)}for(let E=0;E<s;E++)for(let z=0;z<a;z++){let U=h[z][E],O=h[z+1][E],B=h[z+1][E+1],q=h[z][E+1];(e>0||z!==0)&&(u.push(U,O,q),L+=3),(t>0||z!==a-1)&&(u.push(O,B,q),L+=3)}c.addGroup(_,L,0),_+=L}function v(A){let I=y,L=new Xe,S=new ee,E=0,z=A===!0?e:t,U=A===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*U,0),f.push(0,U,0),m.push(.5,.5),y++;let O=y;for(let B=0;B<=s;B++){let N=B/s*l+o,Q=Math.cos(N),te=Math.sin(N);S.x=z*te,S.y=g*U,S.z=z*Q,d.push(S.x,S.y,S.z),f.push(0,U,0),L.x=Q*.5+.5,L.y=te*.5*U+.5,m.push(L.x,L.y),y++}for(let B=0;B<s;B++){let q=I+B,N=O+B;A===!0?u.push(N,N+1,q):u.push(N+1,N,q),E+=3}c.addGroup(_,E,A===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class n extends Gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),c(i),u(),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(a.slice(),3)),this.setAttribute("uv",new hn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let v=new ee,A=new ee,I=new ee;for(let L=0;L<t.length;L+=3)m(t[L+0],v),m(t[L+1],A),m(t[L+2],I),l(v,A,I,R)}function l(R,v,A,I){let L=I+1,S=[];for(let E=0;E<=L;E++){S[E]=[];let z=R.clone().lerp(A,E/L),U=v.clone().lerp(A,E/L),O=L-E;for(let B=0;B<=O;B++)B===0&&E===L?S[E][B]=z:S[E][B]=z.clone().lerp(U,B/O)}for(let E=0;E<L;E++)for(let z=0;z<2*(L-E)-1;z++){let U=Math.floor(z/2);z%2===0?(f(S[E][U+1]),f(S[E+1][U]),f(S[E][U])):(f(S[E][U+1]),f(S[E+1][U+1]),f(S[E+1][U]))}}function c(R){let v=new ee;for(let A=0;A<a.length;A+=3)v.x=a[A+0],v.y=a[A+1],v.z=a[A+2],v.normalize().multiplyScalar(R),a[A+0]=v.x,a[A+1]=v.y,a[A+2]=v.z}function u(){let R=new ee;for(let v=0;v<a.length;v+=3){R.x=a[v+0],R.y=a[v+1],R.z=a[v+2];let A=g(R)/2/Math.PI+.5,I=_(R)/Math.PI+.5;r.push(A,1-I)}y(),d()}function d(){for(let R=0;R<r.length;R+=6){let v=r[R+0],A=r[R+2],I=r[R+4],L=Math.max(v,A,I),S=Math.min(v,A,I);L>.9&&S<.1&&(v<.2&&(r[R+0]+=1),A<.2&&(r[R+2]+=1),I<.2&&(r[R+4]+=1))}}function f(R){a.push(R.x,R.y,R.z)}function m(R,v){let A=R*3;v.x=e[A+0],v.y=e[A+1],v.z=e[A+2]}function y(){let R=new ee,v=new ee,A=new ee,I=new ee,L=new Xe,S=new Xe,E=new Xe;for(let z=0,U=0;z<a.length;z+=9,U+=6){R.set(a[z+0],a[z+1],a[z+2]),v.set(a[z+3],a[z+4],a[z+5]),A.set(a[z+6],a[z+7],a[z+8]),L.set(r[U+0],r[U+1]),S.set(r[U+2],r[U+3]),E.set(r[U+4],r[U+5]),I.copy(R).add(v).add(A).divideScalar(3);let O=g(I);h(L,U+0,R,O),h(S,U+2,v,O),h(E,U+4,A,O)}}function h(R,v,A,I){I<0&&R.x===1&&(r[v]=R.x-1),A.x===0&&A.z===0&&(r[v]=I/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function _(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],f=i[s+1]-u,m=(r-u)/f;return(s+m)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Xe:new ee);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new ee,s=[],a=[],r=[],o=new ee,l=new jt;for(let m=0;m<=e;m++){let y=m/e;s[m]=this.getTangentAt(y,new ee)}a[0]=new ee,r[0]=new ee;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),r[m]=r[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Yt(s[m-1].dot(s[m]),-1,1));a[m].applyMatrix4(l.makeRotationAxis(o,y))}r[m].crossVectors(s[m],a[m])}if(t===!0){let m=Math.acos(Yt(a[0].dot(a[e]),-1,1));m/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let y=1;y<=e;y++)a[y].applyMatrix4(l.makeRotationAxis(s[y],m*y)),r[y].crossVectors(s[y],a[y])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends vi{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Xe){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*d+this.aX,c=f*d+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rl=class extends Vr{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};ef=new ee,tf=new ee,zh=new Cu,kh=new Cu,Hh=new Cu,Pl=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new ee){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(tf.subVectors(s[0],s[1]).add(s[0]),c=tf);let d=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(ef.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),m),h=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);h<1e-4&&(h=1),y<1e-4&&(y=h),g<1e-4&&(g=h),zh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,y,h,g),kh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,y,h,g),Hh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,y,h,g)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),kh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Hh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(zh.calc(l),kh.calc(l),Hh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ha=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ra(e,s.x,a.x,r.x,o.x),Ra(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends vi{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ra(e,s.x,a.x,r.x,o.x),Ra(e,s.y,a.y,r.y,o.y),Ra(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends vi{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends vi{constructor(e=new ee,t=new ee){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ca(e,s.x,a.x,r.x),Ca(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends vi{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ca(e,s.x,a.x,r.x),Ca(e,s.y,a.y,r.y),Ca(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(nf(o,l.x,c.x,u.x,d.x),nf(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Rl,CatmullRomCurve3:Pl,CubicBezierCurve:Ha,CubicBezierCurve3:Il,EllipseCurve:Vr,LineCurve:Ga,LineCurve3:Ll,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:Dl,SplineCurve:Va}),Nl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xa=class extends Nl{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ga(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new Wa(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){let o=new Ha(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s),new Xe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Va(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){let c=new Vr(e,t,i,s,a,r,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},us=class extends Xa{constructor(e){super(e),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Xa().fromJSON(s))}return this}};Kh=class{static triangulate(e,t,i=2){return Hm(e,t,i)}},$i=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];rf(e),af(i,e);let r=e.length;t.forEach(rf);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,af(i,t[l]);let o=Kh.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};lr=class n extends Gn{constructor(e=new us([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new hn(s,3)),this.setAttribute("uv",new hn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:m-.1,h=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,R=t.UVGenerator!==void 0?t.UVGenerator:sg,v,A=!1,I,L,S,E;if(_){v=_.getSpacedPoints(u),A=!0,f=!1;let ve=_.isCatmullRomCurve3?_.closed:!1;I=_.computeFrenetFrames(u,ve),L=new ee,S=new ee,E=new ee}f||(g=0,m=0,y=0,h=0);let z=o.extractPoints(c),U=z.shape,O=z.holes;if(!$i.isClockWise(U)){U=U.reverse();for(let ve=0,ze=O.length;ve<ze;ve++){let Ee=O[ve];$i.isClockWise(Ee)&&(O[ve]=Ee.reverse())}}function q(ve){let Ee=10000000000000001e-36,He=ve[0];for(let We=1;We<=ve.length;We++){let Mt=We%ve.length,tt=ve[Mt],mt=tt.x-He.x,vt=tt.y-He.y,Dt=mt*mt+vt*vt,$=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(He.x),Math.abs(He.y)),qt=Ee*$*$;if(Dt<=qt){ve.splice(Mt,1),We--;continue}He=tt}}q(U),O.forEach(q);let N=O.length,Q=U;for(let ve=0;ve<N;ve++){let ze=O[ve];U=U.concat(ze)}function te(ve,ze,Ee){return ze||Ct("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(ze,Ee)}let K=U.length;function de(ve,ze,Ee){let He,We,Mt,tt=ve.x-ze.x,mt=ve.y-ze.y,vt=Ee.x-ve.x,Dt=Ee.y-ve.y,$=tt*tt+mt*mt,qt=tt*Dt-mt*vt;if(Math.abs(qt)>Number.EPSILON){let _t=Math.sqrt($),Nt=Math.sqrt(vt*vt+Dt*Dt),p=ze.x-mt/_t,H=ze.y+tt/_t,j=Ee.x-Dt/Nt,ce=Ee.y+vt/Nt,w=((j-p)*Dt-(ce-H)*vt)/(tt*Dt-mt*vt);He=p+tt*w-ve.x,We=H+mt*w-ve.y;let x=He*He+We*We;if(x<=2)return new Xe(He,We);Mt=Math.sqrt(x/2)}else{let _t=!1;tt>Number.EPSILON?vt>Number.EPSILON&&(_t=!0):tt<-Number.EPSILON?vt<-Number.EPSILON&&(_t=!0):Math.sign(mt)===Math.sign(Dt)&&(_t=!0),_t?(He=-mt,We=tt,Mt=Math.sqrt($)):(He=tt,We=mt,Mt=Math.sqrt($/2))}return new Xe(He/Mt,We/Mt)}let le=[];for(let ve=0,ze=Q.length,Ee=ze-1,He=ve+1;ve<ze;ve++,Ee++,He++)Ee===ze&&(Ee=0),He===ze&&(He=0),le[ve]=de(Q[ve],Q[Ee],Q[He]);let me=[],Me,Ie=le.concat();for(let ve=0,ze=N;ve<ze;ve++){let Ee=O[ve];Me=[];for(let He=0,We=Ee.length,Mt=We-1,tt=He+1;He<We;He++,Mt++,tt++)Mt===We&&(Mt=0),tt===We&&(tt=0),Me[He]=de(Ee[He],Ee[Mt],Ee[tt]);me.push(Me),Ie=Ie.concat(Me)}let st;if(g===0)st=$i.triangulateShape(Q,O);else{let ve=[],ze=[];for(let Ee=0;Ee<g;Ee++){let He=Ee/g,We=m*Math.cos(He*Math.PI/2),Mt=y*Math.sin(He*Math.PI/2)+h;for(let tt=0,mt=Q.length;tt<mt;tt++){let vt=te(Q[tt],le[tt],Mt);qe(vt.x,vt.y,-We),He===0&&ve.push(vt)}for(let tt=0,mt=N;tt<mt;tt++){let vt=O[tt];Me=me[tt];let Dt=[];for(let $=0,qt=vt.length;$<qt;$++){let _t=te(vt[$],Me[$],Mt);qe(_t.x,_t.y,-We),He===0&&Dt.push(_t)}He===0&&ze.push(Dt)}}st=$i.triangulateShape(ve,ze)}let ue=st.length,Re=y+h;for(let ve=0;ve<K;ve++){let ze=f?te(U[ve],Ie[ve],Re):U[ve];A?(S.copy(I.normals[0]).multiplyScalar(ze.x),L.copy(I.binormals[0]).multiplyScalar(ze.y),E.copy(v[0]).add(S).add(L),qe(E.x,E.y,E.z)):qe(ze.x,ze.y,0)}for(let ve=1;ve<=u;ve++)for(let ze=0;ze<K;ze++){let Ee=f?te(U[ze],Ie[ze],Re):U[ze];A?(S.copy(I.normals[ve]).multiplyScalar(Ee.x),L.copy(I.binormals[ve]).multiplyScalar(Ee.y),E.copy(v[ve]).add(S).add(L),qe(E.x,E.y,E.z)):qe(Ee.x,Ee.y,d/u*ve)}for(let ve=g-1;ve>=0;ve--){let ze=ve/g,Ee=m*Math.cos(ze*Math.PI/2),He=y*Math.sin(ze*Math.PI/2)+h;for(let We=0,Mt=Q.length;We<Mt;We++){let tt=te(Q[We],le[We],He);qe(tt.x,tt.y,d+Ee)}for(let We=0,Mt=O.length;We<Mt;We++){let tt=O[We];Me=me[We];for(let mt=0,vt=tt.length;mt<vt;mt++){let Dt=te(tt[mt],Me[mt],He);A?qe(Dt.x,Dt.y+v[u-1].y,v[u-1].x+Ee):qe(Dt.x,Dt.y,d+Ee)}}}Le(),Ge();function Le(){let ve=s.length/3;if(f){let ze=0,Ee=K*ze;for(let He=0;He<ue;He++){let We=st[He];Rt(We[2]+Ee,We[1]+Ee,We[0]+Ee)}ze=u+g*2,Ee=K*ze;for(let He=0;He<ue;He++){let We=st[He];Rt(We[0]+Ee,We[1]+Ee,We[2]+Ee)}}else{for(let ze=0;ze<ue;ze++){let Ee=st[ze];Rt(Ee[2],Ee[1],Ee[0])}for(let ze=0;ze<ue;ze++){let Ee=st[ze];Rt(Ee[0]+K*u,Ee[1]+K*u,Ee[2]+K*u)}}i.addGroup(ve,s.length/3-ve,0)}function Ge(){let ve=s.length/3,ze=0;we(Q,ze),ze+=Q.length;for(let Ee=0,He=O.length;Ee<He;Ee++){let We=O[Ee];we(We,ze),ze+=We.length}i.addGroup(ve,s.length/3-ve,1)}function we(ve,ze){let Ee=ve.length;for(;--Ee>=0;){let He=Ee,We=Ee-1;We<0&&(We=ve.length-1);for(let Mt=0,tt=u+g*2;Mt<tt;Mt++){let mt=K*Mt,vt=K*(Mt+1),Dt=ze+He+mt,$=ze+We+mt,qt=ze+We+vt,_t=ze+He+vt;je(Dt,$,qt,_t)}}}function qe(ve,ze,Ee){l.push(ve),l.push(ze),l.push(Ee)}function Rt(ve,ze,Ee){yt(ve),yt(ze),yt(Ee);let He=s.length/3,We=R.generateTopUV(i,s,He-3,He-2,He-1);ft(We[0]),ft(We[1]),ft(We[2])}function je(ve,ze,Ee,He){yt(ve),yt(ze),yt(He),yt(ze),yt(Ee),yt(He);let We=s.length/3,Mt=R.generateSideWallUV(i,s,We-6,We-3,We-2,We-1);ft(Mt[0]),ft(Mt[1]),ft(Mt[3]),ft(Mt[1]),ft(Mt[2]),ft(Mt[3])}function yt(ve){s.push(l[ve*3+0]),s.push(l[ve*3+1]),s.push(l[ve*3+2])}function ft(ve){a.push(ve.x),a.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return rg(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qh[s.type]().fromJSON(s)),new n(i,e.options)}},sg={generateTopUV:function(n,e,t,i,s){let a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Xe(a,r),new Xe(o,l),new Xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],m=e[s*3+1],y=e[s*3+2],h=e[a*3],g=e[a*3+1],_=e[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new Xe(r,1-l),new Xe(c,1-d),new Xe(f,1-y),new Xe(h,1-_)]:[new Xe(o,1-l),new Xe(u,1-d),new Xe(m,1-y),new Xe(g,1-_)]}};Za=class n extends Cl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,m=[],y=[],h=[],g=[];for(let _=0;_<u;_++){let R=_*f-r;for(let v=0;v<c;v++){let A=v*d-a;y.push(A,-R,0),h.push(0,0,1),g.push(v/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let R=0;R<o;R++){let v=R+c*_,A=R+c*(_+1),I=R+1+c*(_+1),L=R+1+c*_;m.push(v,A,L),m.push(A,I,L)}this.setIndex(m),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ka=class n extends Gn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,f=(t-e)/s,m=new ee,y=new Xe;for(let h=0;h<=s;h++){for(let g=0;g<=i;g++){let _=a+g/i*r;m.x=d*Math.cos(_),m.y=d*Math.sin(_),l.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/t+1)/2,y.y=(m.y/t+1)/2,u.push(y.x,y.y)}d+=f}for(let h=0;h<s;h++){let g=h*(i+1);for(let _=0;_<i;_++){let R=_+g,v=R,A=R+i+1,I=R+i+2,L=R+1;o.push(v,A,L),o.push(A,I,L)}}this.setIndex(o),this.setAttribute("position",new hn(l,3)),this.setAttribute("normal",new hn(c,3)),this.setAttribute("uv",new hn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yr=class n extends Gn{constructor(e=new us([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(r,2));function c(u){let d=s.length/3,f=u.extractPoints(t),m=f.shape,y=f.holes;$i.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,_=y.length;g<_;g++){let R=y[g];$i.isClockWise(R)===!0&&(y[g]=R.reverse())}let h=$i.triangulateShape(m,y);for(let g=0,_=y.length;g<_;g++){let R=y[g];m=m.concat(R)}for(let g=0,_=m.length;g<_;g++){let R=m[g];s.push(R.x,R.y,0),a.push(0,0,1),r.push(R.x,R.y)}for(let g=0,_=h.length;g<_;g++){let R=h[g],v=R[0]+d,A=R[1]+d,I=R[2]+d;i.push(v,A,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return ag(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};sp={clone:mr,merge:Kn},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=cg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new It().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Fl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends Rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cr=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ir('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ul=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Of,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ol=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Xh:a=e,o=2*t-i;break;case Yh:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:r=e,l=2*i-t;break;case Yh:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(i-t)/(s-t),h=y*y,g=h*y,_=-f*g+2*f*h-f*y,R=(1+f)*g+(-1.5-2*f)*h+(-.5+f)*y+1,v=(-1-m)*g+(1.5+m)*h+.5*y,A=m*g-m*h;for(let I=0;I!==o;++I)a[I]=_*r[u+I]+R*r[c+I]+v*r[l+I]+A*r[d+I];return a}},zl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*u;return a}},kl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends Ls{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let y=(i-t)/(s-t),h=1-y;for(let g=0;g!==o;++g)a[g]=r[c+g]*h+r[l+g]*y;return a}let f=o*2,m=e-1;for(let y=0;y!==o;++y){let h=r[c+y],g=r[l+y],_=m*f+y*2,R=d[_],v=d[_+1],A=e*f+y*2,I=u[A],L=u[A+1],S=ug(i,t,R,I,s);a[y]=rp(S,h,v,L,g)}return a}};Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),hl(e.settings)&&(i.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pa:t=this.InterpolantFactoryMethodDiscrete;break;case vl:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case Wh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return vl;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;hl(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;hl(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ct("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Ct("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Q0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ct("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,m=d+i;for(let y=0;y!==i;++y){let h=t[d+y];if(h!==t[f+y]||h!==t[m+y]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,f=r*i;for(let m=0;m!==i;++m)t[f+m]=t[d+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=vl;Ds=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Pa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;Gl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Gl.prototype.ValueTypeName="color";Wl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="number";Vl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Li.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ja=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;Ns=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Pa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Xl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Xl.prototype.ValueTypeName="vector";Yl=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new Yl,ql=class{constructor(e){this.manager=e!==void 0?e:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";qr=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new jt,hf=new ee,uf=new ee,Qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hf.setFromMatrixPosition(e.matrixWorld),t.position.copy(hf),uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new ee,dl=new Li,qi=new ee,eo=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,dl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ul,dl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new ee,df=new Xe,ff=new Xe,Dn=class extends eo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,df,ff),t.subVectors(ff,df)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jh=class extends Qa{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},$r=class extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ds=class extends eo{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jh=class extends Qa{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new jh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Fr=-90,Ur=1,Kr=class extends En{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Fr,Ur,e,t);s.layers=this.layers,this.add(s);let a=new Dn(Fr,Ur,e,t);a.layers=this.layers,this.add(a);let r=new Dn(Fr,Ur,e,t);r.layers=this.layers,this.add(r);let o=new Dn(Fr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new Dn(Fr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new Dn(Fr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let h=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=h,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},$l=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Pu="\\[\\]\\.:\\/",dg=new RegExp("["+Pu+"]","g"),Iu="[^"+Pu+"]",fg="[^"+Pu.replace("\\.","")+"]",pg=/((?:WC+[\/:])*)/.source.replace("WC",Iu),mg=/(WCOD+)?/.source.replace("WCOD",fg),gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Iu),xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Iu),yg=new RegExp("^"+pg+mg+gg+xg+"$"),_g=["material","materials","bones","map"],Qh=class{constructor(e,t,i){let s=i||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_n=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dg,"")}static parseTrackName(e){let t=yg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);_g.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Ct("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Qh;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];bM=new Float32Array(1),Bu=class Bu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Bu.prototype.isMatrix2=!0;eu=Bu;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Cp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function vg(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((m,y)=>m.start-y.start);let f=0;for(let m=1;m<d.length;m++){let y=d[f],h=d[m];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++f,d[f]=h)}d.length=f+1;for(let m=0,y=d.length;m<y;m++){let h=d[m];n.bufferSubData(c,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function i_(n,e,t,i,s,a){let r=new gt(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function m(R){let v=R.isScene===!0?R.background:null;if(v&&v.isTexture){let A=R.backgroundBlurriness>0;v=e.get(v,A)}return v}function y(R){let v=!1,A=m(R);A===null?g(r,o):A&&A.isColor&&(g(A,1),v=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(R,v){let A=m(v);A&&A.isCubeTexture?(c===void 0&&(c=new Je(new en(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:mr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,L,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(v.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rp),c.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Je(new Wt(2,2),new bi({name:"BackgroundMaterial",uniforms:mr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function g(R,v){R.getRGB(Uc,Ru(n)),t.buffers.color.setClear(Uc.r,Uc.g,Uc.b,v,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(R,v=1){r.set(R),o=v,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,g(r,o)},render:y,addToRenderList:h,dispose:_}}function s_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(O,B,q,N,Q){let te=!1,K=d(O,N,q,B);a!==K&&(a=K,c(a.object)),te=m(O,N,q,Q),te&&y(O,N,q,Q),Q!==null&&e.update(Q,n.ELEMENT_ARRAY_BUFFER),(te||r)&&(r=!1,A(O,B,q,N),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function u(O){return n.deleteVertexArray(O)}function d(O,B,q,N){let Q=N.wireframe===!0,te=i[B.id];te===void 0&&(te={},i[B.id]=te);let K=O.isInstancedMesh===!0?O.id:0,de=te[K];de===void 0&&(de={},te[K]=de);let le=de[q.id];le===void 0&&(le={},de[q.id]=le);let me=le[Q];return me===void 0&&(me=f(l()),le[Q]=me),me}function f(O){let B=[],q=[],N=[];for(let Q=0;Q<t;Q++)B[Q]=0,q[Q]=0,N[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:N,object:O,attributes:{},index:null}}function m(O,B,q,N){let Q=a.attributes,te=B.attributes,K=0,de=q.getAttributes();for(let le in de)if(de[le].location>=0){let Me=Q[le],Ie=te[le];if(Ie===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor)),Me===void 0||Me.attribute!==Ie||Ie&&Me.data!==Ie.data)return!0;K++}return a.attributesNum!==K||a.index!==N}function y(O,B,q,N){let Q={},te=B.attributes,K=0,de=q.getAttributes();for(let le in de)if(de[le].location>=0){let Me=te[le];Me===void 0&&(le==="instanceMatrix"&&O.instanceMatrix&&(Me=O.instanceMatrix),le==="instanceColor"&&O.instanceColor&&(Me=O.instanceColor));let Ie={};Ie.attribute=Me,Me&&Me.data&&(Ie.data=Me.data),Q[le]=Ie,K++}a.attributes=Q,a.attributesNum=K,a.index=N}function h(){let O=a.newAttributes;for(let B=0,q=O.length;B<q;B++)O[B]=0}function g(O){_(O,0)}function _(O,B){let q=a.newAttributes,N=a.enabledAttributes,Q=a.attributeDivisors;q[O]=1,N[O]===0&&(n.enableVertexAttribArray(O),N[O]=1),Q[O]!==B&&(n.vertexAttribDivisor(O,B),Q[O]=B)}function R(){let O=a.newAttributes,B=a.enabledAttributes;for(let q=0,N=B.length;q<N;q++)B[q]!==O[q]&&(n.disableVertexAttribArray(q),B[q]=0)}function v(O,B,q,N,Q,te,K){K===!0?n.vertexAttribIPointer(O,B,q,Q,te):n.vertexAttribPointer(O,B,q,N,Q,te)}function A(O,B,q,N){h();let Q=N.attributes,te=q.getAttributes(),K=B.defaultAttributeValues;for(let de in te){let le=te[de];if(le.location>=0){let me=Q[de];if(me===void 0&&(de==="instanceMatrix"&&O.instanceMatrix&&(me=O.instanceMatrix),de==="instanceColor"&&O.instanceColor&&(me=O.instanceColor)),me!==void 0){let Me=me.normalized,Ie=me.itemSize,st=e.get(me);if(st===void 0)continue;let ue=st.buffer,Re=st.type,Le=st.bytesPerElement,Ge=Re===n.INT||Re===n.UNSIGNED_INT||me.gpuType===jl;if(me.isInterleavedBufferAttribute){let we=me.data,qe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Rt=me.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let je=0;je<le.locationSize;je++)_(le.location+je,we.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let je=0;je<le.locationSize;je++)g(le.location+je);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let je=0;je<le.locationSize;je++)v(le.location+je,Ie/le.locationSize,Re,Me,qe*Le,(Rt+Ie/le.locationSize*je)*Le,Ge)}else{if(me.isInstancedBufferAttribute){for(let we=0;we<le.locationSize;we++)_(le.location+we,me.meshPerAttribute);O.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let we=0;we<le.locationSize;we++)g(le.location+we);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let we=0;we<le.locationSize;we++)v(le.location+we,Ie/le.locationSize,Re,Me,Ie*Le,Ie/le.locationSize*we*Le,Ge)}}else if(K!==void 0){let Me=K[de];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(le.location,Me);break;case 3:n.vertexAttrib3fv(le.location,Me);break;case 4:n.vertexAttrib4fv(le.location,Me);break;default:n.vertexAttrib1fv(le.location,Me)}}}}R()}function I(){z();for(let O in i){let B=i[O];for(let q in B){let N=B[q];for(let Q in N){let te=N[Q];for(let K in te)u(te[K].object),delete te[K];delete N[Q]}}delete i[O]}}function L(O){if(i[O.id]===void 0)return;let B=i[O.id];for(let q in B){let N=B[q];for(let Q in N){let te=N[Q];for(let K in te)u(te[K].object),delete te[K];delete N[Q]}}delete i[O.id]}function S(O){for(let B in i){let q=i[B];for(let N in q){let Q=q[N];if(Q[O.id]===void 0)continue;let te=Q[O.id];for(let K in te)u(te[K].object),delete te[K];delete Q[O.id]}}}function E(O){for(let B in i){let q=i[B],N=O.isInstancedMesh===!0?O.id:0,Q=q[N];if(Q!==void 0){for(let te in Q){let K=Q[te];for(let de in K)u(K[de].object),delete K[de];delete Q[te]}delete q[N],Object.keys(q).length===0&&delete i[B]}}}function z(){U(),r=!0,a!==s&&(a=s,c(a.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:U,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfObject:E,releaseStatesOfProgram:S,initAttributes:h,enableAttribute:g,disableUnusedAttributes:R}}function r_(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function a_(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==Zn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pi&&S!==mi&&!E&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:R,maxVaryings:v,maxFragmentUniforms:A,maxSamples:I,samples:L}}function o_(n){let e=this,t=null,i=0,s=!1,a=!1,r=new fi,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){let y=d.clippingPlanes,h=d.clipIntersection,g=d.clipShadows,_=n.get(d);if(!s||y===null||y.length===0||a&&!g)a?u(null):c();else{let R=a?0:i,v=R*4,A=_.clippingState||null;l.value=A,A=u(y,f,v,m);for(let I=0;I!==v;++I)A[I]=t[I];_.clippingState=A,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,m,y){let h=d!==null?d.length:0,g=null;if(h!==0){if(g=l.value,y!==!0||g===null){let _=m+h*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<_)&&(g=new Float32Array(_));for(let v=0,A=m;v!==h;++v,A+=4)r.copy(d[v]).applyMatrix4(R,o),r.normal.toArray(g,A),g[A+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=h,e.numIntersection=0,g}}function lp(n,e,t){return new uo(n,{minFilter:Ei,generateMipmaps:e,type:Vi,colorSpace:rr,depthBuffer:t})}function fo(n,e,t){return new bi({name:n,uniforms:e,vertexShader:Vt.cube_vert,fragmentShader:t,side:si,blending:hr,depthTest:!1,depthWrite:!1})}function f_(){return fo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function p_(){return fo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function m_(){return fo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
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
	`)}function cp(){return fo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hp(){return fo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function g_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?r(f):a(f)}function a(f){if(f&&f.isTexture){let m=f.mapping;if(m===ea||m===Kl)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let h=new uo(y.height);return h.fromEquirectangularTexture(n,f),e.set(f,h),f.addEventListener("dispose",c),o(h.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,y=m===ea||m===Kl,h=m===dr||m===Qr;if(y||h){let g=t.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new ia(n)),g=y?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let R=f.image;return y&&R&&R.height>0||h&&R&&l(R)?(i===null&&(i=new ia(n)),g=y?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,m){return m===ea?f.mapping=dr:m===Kl&&(f.mapping=Qr),f}function l(f){let m=0,y=6;for(let h=0;h<y;h++)f[h]!==void 0&&m++;return m===y}function c(f){let m=f.target;m.removeEventListener("dispose",c);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function u(f){let m=f.target;m.removeEventListener("dispose",u);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function x_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ir("WebGLRenderer: "+i+" extension not supported."),s}}}function y_(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let g in y.attributes)e.remove(y.attributes[g]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let h=a.get(y);h&&(e.remove(h),a.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,h){return s[h.id]!==void 0||(h.addEventListener("dispose",o),s[h.id]=new WeakRef(h),r.register(h,h.id,h),t.memory.geometries++),h}function u(y){let h=y.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER)}function d(y){let h=y.index,g=y.attributes.position,_=0;if(g===void 0)return;let R=h!==null?h.array.length:g.array.length/3-1,v=g.count>=65535?Ua:Fa,A=new v(Math.ceil(R/3)*6,1),I=A.array;if(h!==null){let S=h.array;_=h.version;for(let E=0,z=0;E<R;E+=3){let U=S[E+0],O=S[E+1],B=S[E+2];I[z++]=U,I[z++]=O,I[z++]=O,I[z++]=B,I[z++]=B,I[z++]=U}}else{_=g.version;for(let S=0,E=0;S<R;S+=3){let z=S+0,U=S+1,O=S+2;I[E++]=z,I[E++]=U,I[E++]=U,I[E++]=O,I[E++]=O,I[E++]=z}}A.version=_;let L=a.get(y);L&&e.remove(L),a.set(y,A)}function f(y){let h=a.get(y);if(h){let g=y.index;g!==null&&h.version<g.version&&d(y)}else d(y);return a.get(y)}function m(){for(let y in s){let h=s[y].deref();h!==void 0&&l(h)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function __(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*r),t.update(f,i,1)}function c(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,a,d*r,m),t.update(f,i,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,m);let h=0;for(let g=0;g<m;g++)h+=f[g];t.update(h,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Ct("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,e,t){let i=new WeakMap,s=new dn;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let z=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",z)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],v=0;m===!0&&(v=1),y===!0&&(v=2),h===!0&&(v=3);let A=o.attributes.position.count*v,I=1;A>e.maxTextureSize&&(I=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let L=new Float32Array(A*I*4*d),S=new Da(L,A,I,d);S.type=mi,S.needsUpdate=!0;let E=v*4;for(let U=0;U<d;U++){let O=g[U],B=_[U],q=R[U],N=A*I*4*U;for(let Q=0;Q<O.count;Q++){let te=Q*E;m===!0&&(s.fromBufferAttribute(O,Q),L[N+te+0]=s.x,L[N+te+1]=s.y,L[N+te+2]=s.z,L[N+te+3]=0),y===!0&&(s.fromBufferAttribute(B,Q),L[N+te+4]=s.x,L[N+te+5]=s.y,L[N+te+6]=s.z,L[N+te+7]=0),h===!0&&(s.fromBufferAttribute(q,Q),L[N+te+8]=s.x,L[N+te+9]=s.y,L[N+te+10]=s.z,L[N+te+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:S,size:new Xe(A,I)},i.set(o,f),o.addEventListener("dispose",z)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let h=0;h<c.length;h++)m+=c[h];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function v_(n,e,t,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function T_(n,e,t,i,s,a){let r=new $n(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new hn([0,2,0,0,2,0],2));let d=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Je(u,d),m=new ds(-1,1,1,-1,0,1),y=null,h=null,g=!1,_,R=null,v=[],A=!1;this.setSize=function(I,L){r.setSize(I,L),o!==null&&o.setSize(I,L),l!==null&&l.setSize(I,L);for(let S=0;S<v.length;S++){let E=v[S];E.setSize&&E.setSize(I,L)}},this.setEffects=function(I){v=I,A=v.length>0&&v[0].isRenderPass===!0;let L=r.width,S=r.height;v.length>0&&o===null&&(o=new $n(L,S,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(L,S,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(z=>z.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new hs(L,S),a===!0&&(c.format=fs,c.type=fr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let z=0;z<v.length;z++){let U=v[z];U.setSize&&U.setSize(L,S),E&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(I,L){if(g||I.toneMapping===Wn&&v.length===0)return!1;if(R=L,L!==null){let S=L.width,E=L.height;(r.width!==S||r.height!==E)&&this.setSize(S,E)}return A===!1&&I.setRenderTarget(r),_=I.toneMapping,I.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(I,L){I.toneMapping=_,g=!0;let S=r,E=o;for(let z=0;z<v.length;z++){let U=v[z];U.enabled!==!1&&(U.render(I,E,S,L),U.needsSwap!==!1&&(S=E,E=E===o?l:o))}if(y!==I.outputColorSpace||h!==I.toneMapping){y=I.outputColorSpace,h=I.toneMapping,d.defines={},Jt.getTransfer(y)===cn&&(d.defines.SRGB_TRANSFER="");let z=b_[h];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,I.setRenderTarget(R),I.render(f,m),R=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function sa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=up[s];if(a===void 0&&(a=new Float32Array(s),up[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),Un(t,i)}}function P_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),Un(t,i)}}function I_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),Un(t,i)}}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function kc(n){return n.version===0&&(n.compareFunction=vu,n.needsUpdate=!0),n}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=kc(Dp):a=Lp,t.setTexture2D(e||a,s)}function H_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Up,s)}function G_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=kc(Np):a=Bp,t.setTextureCube(e||a,s)}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function V_(n){switch(n){case 5126:return w_;case 35664:return E_;case 35665:return A_;case 35666:return C_;case 35674:return R_;case 35675:return P_;case 35676:return I_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return F_;case 5125:return U_;case 36294:return B_;case 36295:return O_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function X_(n,e){n.uniform1fv(this.addr,e)}function Y_(n,e){let t=sa(e,this.size,2);n.uniform2fv(this.addr,t)}function q_(n,e){let t=sa(e,this.size,3);n.uniform3fv(this.addr,t)}function $_(n,e){let t=sa(e,this.size,4);n.uniform4fv(this.addr,t)}function Z_(n,e){let t=sa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function K_(n,e){let t=sa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J_(n,e){let t=sa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j_(n,e){n.uniform1iv(this.addr,e)}function Q_(n,e){n.uniform2iv(this.addr,e)}function eS(n,e){n.uniform3iv(this.addr,e)}function tS(n,e){n.uniform4iv(this.addr,e)}function nS(n,e){n.uniform1uiv(this.addr,e)}function iS(n,e){n.uniform2uiv(this.addr,e)}function sS(n,e){n.uniform3uiv(this.addr,e)}function rS(n,e){n.uniform4uiv(this.addr,e)}function aS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=kc(Dp):r=Lp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function oS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Up,a[r])}function lS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=kc(Np):r=Bp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function cS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Fp,a[r])}function hS(n){switch(n){case 5126:return X_;case 35664:return Y_;case 35665:return q_;case 35666:return $_;case 35674:return Z_;case 35675:return K_;case 35676:return J_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return eS;case 35669:case 35673:return tS;case 5125:return nS;case 36294:return iS;case 36295:return sS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return aS;case 35679:case 36299:case 36307:return oS;case 35680:case 36300:case 36308:case 36293:return lS;case 36289:case 36303:case 36311:case 36292:return cS}}function gp(n,e){n.seq.push(e),n.map[e.id]=e}function uS(n,e,t){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let a=zu.exec(i),r=zu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){gp(t,c===void 0?new Hu(o,n,e):new Gu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Wu(o),gp(t,d)),t=d}}}function xp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function pS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}function mS(n){Jt._getMatrix(yp,Jt.workingColorSpace,n);let e=`mat3( ${yp.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+pS(n.getShaderSource(e),o)}else return a}function gS(n,e){let t=mS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function yS(n,e){let t=xS[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function _S(){Jt.getLuminanceCoefficients(Bc);let n=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function MS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function ho(n){return n!==""}function Sp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Mp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Vu(n){return n.replace(bS,TS)}function TS(n,e){let t=Vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vu(t)}function vp(n){return n.replace(wS,ES)}function ES(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function bp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function CS(n){return AS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function PS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":RS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function LS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":IS[n.combine]||"ENVMAP_BLENDING_NONE"}function DS(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=CS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=PS(t),d=LS(t),f=SS(t),m=MS(a),y=s.createProgram(),h,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ho).join(`
`),h.length>0&&(h+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(h=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Vt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?yS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,gS("linearToOutputTexel",t.outputColorSpace),_S(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),r=Vu(r),r=Sp(r,t),r=Mp(r,t),o=Vu(o),o=Sp(o,t),o=Mp(o,t),r=vp(r),o=vp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,g=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=_+h+r,v=_+g+o,A=xp(s,s.VERTEX_SHADER,R),I=xp(s,s.FRAGMENT_SHADER,v);s.attachShader(y,A),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function L(U){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(y)||"",B=s.getShaderInfoLog(A)||"",q=s.getShaderInfoLog(I)||"",N=O.trim(),Q=B.trim(),te=q.trim(),K=!0,de=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,I);else{let le=_p(s,A,"vertex"),me=_p(s,I,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+le+`
`+me)}else N!==""?wt("WebGLProgram: Program Info Log:",N):(Q===""||te==="")&&(de=!1);de&&(U.diagnostics={runnable:K,programLog:N,vertexShader:{log:Q,prefix:h},fragmentShader:{log:te,prefix:g}})}s.deleteShader(A),s.deleteShader(I),S=new na(s,y),E=vS(s,y)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let E;this.getAttributes=function(){return E===void 0&&L(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(y,dS)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=I,this}function FS(n){return n===Us||n===oo||n===lo}function US(n,e,t,i,s,a){let r=new Na,o=new Xu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function y(S,E,z,U,O,B){let q=U.fog,N=O.geometry,Q=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,te=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,K=e.get(S.envMap||Q,te),de=f[S.type],le=i.precision;S.precision!==null&&(le=i.getMaxPrecision(S.precision),le!==S.precision&&wt("WebGLProgram.getParameters:",S.precision,"not supported, using",le,"instead."));let me=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Me=me!==void 0?me.length:0,Ie=0;N.morphAttributes.position!==void 0&&(Ie=1),N.morphAttributes.normal!==void 0&&(Ie=2),N.morphAttributes.color!==void 0&&(Ie=3);let st,ue,Re,Le;if(de){let he=ji[de];st=he.vertexShader,ue=he.fragmentShader}else{st=S.vertexShader,ue=S.fragmentShader;let he=o.getVertexShaderStage(S),ge=o.getFragmentShaderStage(S);o.update(S,he,ge),Re=he.id,Le=ge.id}let Ge=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),qe=O.isInstancedMesh===!0,Rt=O.isBatchedMesh===!0,je=!!S.map,yt=!!S.matcap,ft=!!K,ve=ft&&K.isPMREMTexture===!0,ze=!!S.aoMap,Ee=!!S.lightMap,He=!!S.bumpMap&&S.wireframe===!1,We=!!S.normalMap,Mt=!!S.displacementMap,tt=!!S.emissiveMap,mt=!!S.metalnessMap,vt=!!S.roughnessMap,Dt=S.anisotropy>0,$=S.clearcoat>0,qt=S.diffuseRoughness>0,_t=S.dispersion>0,Nt=S.retroreflectivity>0,p=S.iridescence>0,H=S.sheen>0,j=S.transmission>0,ce=Dt&&!!S.anisotropyMap,w=$&&!!S.clearcoatMap,x=$&&!!S.clearcoatNormalMap,F=$&&!!S.clearcoatRoughnessMap,b=qt&&!!S.diffuseRoughnessMap,M=p&&!!S.iridescenceMap,D=p&&!!S.iridescenceThicknessMap,X=H&&!!S.sheenColorMap,W=H&&!!S.sheenRoughnessMap,G=!!S.specularMap,Z=!!S.specularColorMap,P=!!S.specularIntensityMap,k=j&&!!S.transmissionMap,V=j&&!!S.thicknessMap,ne=!!S.gradientMap,ae=!!S.alphaMap,oe=S.alphaTest>0,ye=!!S.alphaHash,Be=!!S.extensions,Se=Wn;S.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Se=n.toneMapping);let fe=ve?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,be={shaderID:de,shaderType:S.type,shaderName:S.name,vertexShader:st,fragmentShader:ue,defines:S.defines,customVertexShaderID:Re,customFragmentShaderID:Le,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:le,batching:Rt,batchingColor:Rt&&O._colorsTexture!==null,instancing:qe,instancingColor:qe&&O.instanceColor!==null,instancingMorph:qe&&O.morphTexture!==null,outputColorSpace:Ge===null?n.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:je,matcap:yt,envMap:ft,envMapMode:ft&&K.mapping,envMapPMREM:ve,envMapMaxLod:ve?fe.length-1:null,envMapSize:ve?fe[0].width:null,aoMap:ze,lightMap:Ee,bumpMap:He,normalMap:We,displacementMap:Mt,emissiveMap:tt,normalMapObjectSpace:We&&S.normalMapType===zf,normalMapTangentSpace:We&&S.normalMapType===Fc,packedNormalMap:We&&S.normalMapType===Fc&&FS(S.normalMap.format),metalnessMap:mt,roughnessMap:vt,anisotropy:Dt,anisotropyMap:ce,clearcoat:$,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:qt,diffuseRoughnessMap:b,dispersion:_t,retroreflection:Nt,iridescence:p,iridescenceMap:M,iridescenceThicknessMap:D,sheen:H,sheenColorMap:X,sheenRoughnessMap:W,specularMap:G,specularColorMap:Z,specularIntensityMap:P,transmission:j,transmissionMap:k,thicknessMap:V,gradientMap:ne,opaque:S.transparent===!1&&S.blending===jr&&S.alphaToCoverage===!1,alphaMap:ae,alphaTest:oe,alphaHash:ye,combine:S.combine,mapUv:je&&m(S.map.channel),aoMapUv:ze&&m(S.aoMap.channel),lightMapUv:Ee&&m(S.lightMap.channel),bumpMapUv:He&&m(S.bumpMap.channel),normalMapUv:We&&m(S.normalMap.channel),displacementMapUv:Mt&&m(S.displacementMap.channel),emissiveMapUv:tt&&m(S.emissiveMap.channel),metalnessMapUv:mt&&m(S.metalnessMap.channel),roughnessMapUv:vt&&m(S.roughnessMap.channel),anisotropyMapUv:ce&&m(S.anisotropyMap.channel),clearcoatMapUv:w&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:b&&m(S.diffuseRoughnessMap.channel),iridescenceMapUv:M&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:D&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:X&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:W&&m(S.sheenRoughnessMap.channel),specularMapUv:G&&m(S.specularMap.channel),specularColorMapUv:Z&&m(S.specularColorMap.channel),specularIntensityMapUv:P&&m(S.specularIntensityMap.channel),transmissionMapUv:k&&m(S.transmissionMap.channel),thicknessMapUv:V&&m(S.thicknessMap.channel),alphaMapUv:ae&&m(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(We||Dt),vertexNormals:!!N.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!N.attributes.uv&&(je||ae),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&We===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:je&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===cn,decodeVideoTextureEmissive:tt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===cn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wi,flipSided:S.side===si,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Be&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&S.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function h(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)E.push(z),E.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(g(E,S),_(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function g(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapPMREM),S.push(E.envMapMaxLod),S.push(E.envMapSize),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.diffuseRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.numLightProbeGrids),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function R(S){let E=f[S.type],z;if(E){let U=ji[E];z=sp.clone(U.uniforms)}else z=S.uniforms;return z}function v(S,E){let z=u.get(E);return z!==void 0?++z.usedTimes:(z=new DS(n,E,S,s),c.push(z),u.set(E,z)),z}function A(S){if(--S.usedTimes===0){let E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),u.delete(S.cacheKey),S.destroy()}}function I(S){o.remove(S)}function L(){o.dispose()}return{getParameters:y,getProgramCacheKey:h,getUniforms:R,acquireProgram:v,releaseProgram:A,releaseShaderCache:I,programs:c,dispose:L}}function BS(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function OS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,y,h,g,_){let R=n[e];return R===void 0?(R={id:f.id,object:f,geometry:m,material:y,materialVariant:r(f),groupOrder:h,renderOrder:f.renderOrder,z:g,group:_},n[e]=R):(R.id=f.id,R.object=f,R.geometry=m,R.material=y,R.materialVariant=r(f),R.groupOrder=h,R.renderOrder=f.renderOrder,R.z=g,R.group=_),e++,R}function l(f,m,y,h,g,_,R){R.reversedDepth===!0&&(g=-g);let v=o(f,m,y,h,g,_);y.transmission>0?i.push(v):y.transparent===!0?s.push(v):t.push(v)}function c(f,m,y,h,g,_){let R=o(f,m,y,h,g,_);y.transmission>0?i.unshift(R):y.transparent===!0?s.unshift(R):t.unshift(R)}function u(f,m){t.length>1&&t.sort(f||OS),i.length>1&&i.sort(m||Tp),s.length>1&&s.sort(m||Tp)}function d(){for(let f=e,m=n.length;f<m;f++){let y=n[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:u}}function zS(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new wp,n.set(i,[r])):s>=a.length?(r=new wp,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function kS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new gt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function HS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function WS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function VS(n){let e=new kS,t=HS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ee);let s=new ee,a=new jt,r=new jt;function o(c){let u=0,d=0,f=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let m=0,y=0,h=0,g=0,_=0,R=0,v=0,A=0,I=0,L=0,S=0,E=0,z=0,U=0;c.sort(WS);for(let B=0,q=c.length;B<q;B++){let N=c[B],Q=N.color,te=N.intensity,K=N.distance,de=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?de=N.shadow.map.texture:de=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=Q.r*te,d+=Q.g*te,f+=Q.b*te;else if(N.isLightProbe){for(let le=0;le<9;le++)i.probe[le].addScaledVector(N.sh.coefficients[le],te);U++}else if(N.isSunLight){let le=e.get(N);if(le.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let me=N.shadow,Me=t.get(N);Me.shadowIntensity=me.intensity,Me.shadowBias=me.bias,Me.shadowNormalBias=me.normalBias,Me.shadowRadius=me.radius,Me.shadowMapSize.copy(me.mapSize).multiply(me.getFrameExtents()),i.sunShadow[y]=Me,i.sunShadowMap[y]=de;let Ie=me.getViewportCount();for(let st=0;st<Ie;st++)i.sunShadowMatrix[h+st]=me.getMatrix(st),i.sunShadowCascade[h+st]=me._cascadeData[st];h+=Ie,y++}i.sun[m]=le,m++}else if(N.isDirectionalLight){let le=e.get(N);if(le.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let me=N.shadow,Me=t.get(N);Me.shadowIntensity=me.intensity,Me.shadowBias=me.bias,Me.shadowNormalBias=me.normalBias,Me.shadowRadius=me.radius,Me.shadowMapSize=me.mapSize,i.directionalShadow[g]=Me,i.directionalShadowMap[g]=de,i.directionalShadowMatrix[g]=N.shadow.matrix,I++}i.directional[g]=le,g++}else if(N.isSpotLight){let le=e.get(N);le.position.setFromMatrixPosition(N.matrixWorld),le.color.copy(Q).multiplyScalar(te),le.distance=K,le.coneCos=Math.cos(N.angle),le.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),le.decay=N.decay,i.spot[R]=le;let me=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,me.updateMatrices(N),N.castShadow&&z++),i.spotLightMatrix[R]=me.matrix,N.castShadow){let Me=t.get(N);Me.shadowIntensity=me.intensity,Me.shadowBias=me.bias,Me.shadowNormalBias=me.normalBias,Me.shadowRadius=me.radius,Me.shadowMapSize=me.mapSize,i.spotShadow[R]=Me,i.spotShadowMap[R]=de,S++}R++}else if(N.isRectAreaLight){let le=e.get(N);le.color.copy(Q).multiplyScalar(te),le.halfWidth.set(N.width*.5,0,0),le.halfHeight.set(0,N.height*.5,0),i.rectArea[v]=le,v++}else if(N.isPointLight){let le=e.get(N);if(le.color.copy(N.color).multiplyScalar(N.intensity),le.distance=N.distance,le.decay=N.decay,N.castShadow){let me=N.shadow,Me=t.get(N);Me.shadowIntensity=me.intensity,Me.shadowBias=me.bias,Me.shadowNormalBias=me.normalBias,Me.shadowRadius=me.radius,Me.shadowMapSize=me.mapSize,Me.shadowCameraNear=me.camera.near,Me.shadowCameraFar=me.camera.far,i.pointShadow[_]=Me,i.pointShadowMap[_]=de,i.pointShadowMatrix[_]=N.shadow.matrix,L++}i.point[_]=le,_++}else if(N.isHemisphereLight){let le=e.get(N);le.skyColor.copy(N.color).multiplyScalar(te),le.groundColor.copy(N.groundColor).multiplyScalar(te),i.hemi[A]=le,A++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==m||O.directionalLength!==g||O.pointLength!==_||O.spotLength!==R||O.rectAreaLength!==v||O.hemiLength!==A||O.numSunShadows!==y||O.numDirectionalShadows!==I||O.numPointShadows!==L||O.numSpotShadows!==S||O.numSpotMaps!==E||O.numLightProbes!==U)&&(i.sun.length=m,i.directional.length=g,i.spot.length=R,i.rectArea.length=v,i.point.length=_,i.hemi.length=A,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=h,i.sunShadowCascade.length=h,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=U,O.sunLength=m,O.directionalLength=g,O.pointLength=_,O.spotLength=R,O.rectAreaLength=v,O.hemiLength=A,O.numSunShadows=y,O.numDirectionalShadows=I,O.numPointShadows=L,O.numSpotShadows=S,O.numSpotMaps=E,O.numLightProbes=U,i.version=GS++)}function l(c,u){let d=0,f=0,m=0,y=0,h=0,g=0,_=u.matrixWorldInverse;for(let R=0,v=c.length;R<v;R++){let A=c[R];if(A.isSunLight){let I=i.sun[d];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(_),d++}else if(A.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),f++}else if(A.isSpotLight){let I=i.spot[y];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(_),I.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(_),y++}else if(A.isRectAreaLight){let I=i.rectArea[h];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(_),r.identity(),a.copy(A.matrixWorld),a.premultiply(_),r.extractRotation(a),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),I.halfWidth.applyMatrix4(r),I.halfHeight.applyMatrix4(r),h++}else if(A.isPointLight){let I=i.point[m];I.position.setFromMatrixPosition(A.matrixWorld),I.position.applyMatrix4(_),m++}else if(A.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(A.matrixWorld),I.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:i}}function Ep(n){let e=new VS(n),t=[],i=[],s=[];function a(d){u.camera=d,t.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function XS(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Ep(n),e.set(s,[o])):a>=r.length?(o=new Ep(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function KS(n,e,t){let i=new Is,s=new Xe,a=new Xe,r=new dn,o=new Ul,l=new Bl,c={},u=t.maxTextureSize,d={[Gi]:si,[si]:Gi,[wi]:wi},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:YS,fragmentShader:qS}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Je(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let _=this.type;this.render=function(L,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;this.type===gf&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let z=n.getRenderTarget(),U=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),B=n.state;B.setBlending(hr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=_!==this.type;q&&S.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Q=>Q.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Q=L.length;N<Q;N++){let te=L[N],K=te.shadow;if(K===void 0){wt("WebGLShadowMap:",te,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let de=K.getFrameExtents();s.multiply(de),a.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/de.x),s.x=a.x*de.x,K.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/de.y),s.y=a.y*de.y,K.mapSize.y=a.y));let le=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=le,K.map===null||q===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Jr){if(te.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new $n(s.x,s.y,{format:Us,type:Vi,minFilter:Et,magFilter:Et,generateMipmaps:!1}),K.map.texture.name=te.name+".shadowMap",K.map.depthTexture=new hs(s.x,s.y,mi),K.map.depthTexture.name=te.name+".shadowMapDepth",K.map.depthTexture.format=cs,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On}else te.isPointLight?(K.map=new uo(s.x),K.map.depthTexture=new za(s.x,Wi)):(K.map=new $n(s.x,s.y),K.map.depthTexture=new hs(s.x,s.y,Wi)),K.map.depthTexture.name=te.name+".shadowMap",K.map.depthTexture.format=cs,this.type===to?(K.map.depthTexture.compareFunction=le?Mu:Su,K.map.depthTexture.minFilter=Et,K.map.depthTexture.magFilter=Et):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=On,K.map.depthTexture.magFilter=On);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let me=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();te.isPointLight!==!0&&K.updateMatrices(te,E);let Me=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:E.layers;for(let Ie=0;Ie<me;Ie++){let st=K.getCamera(Ie);if(te.isPointLight){let ue=K.camera,Re=K.matrix,Le=te.distance||ue.far;Le!==ue.far&&(ue.far=Le,ue.updateProjectionMatrix()),co.setFromMatrixPosition(te.matrixWorld),ue.position.copy(co),ku.copy(ue.position),ku.add($S[Ie]),ue.up.copy(ZS[Ie]),ue.lookAt(ku),ue.updateMatrixWorld(),Re.makeTranslation(-co.x,-co.y,-co.z),Ap.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Ap,ue.coordinateSystem,ue.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(K.map),n.clear());let ue=K.getViewport(Ie);r.set(a.x*ue.x,a.y*ue.y,a.x*ue.z,a.y*ue.w),B.viewport(r)}i=K.getFrustum(Ie),A(S,E,st,te,Me,this.type)}K.isPointLightShadow!==!0&&this.type===Jr&&R(K,E),K.needsUpdate=!1}_=this.type,g.needsUpdate=!1,n.setRenderTarget(z,U,O)};function R(L,S){let E=e.update(h);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null?L.mapPass=new $n(s.x,s.y,{format:Us,type:Vi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),f.uniforms.shadow_pass.value=L.map.depthTexture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,h,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value.set(L.map.width,L.map.height),m.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(S,null,E,m,h,null)}function v(L,S,E,z){let U=null,O=E.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(O!==void 0)U=O;else if(U=E.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let B=U.uuid,q=S.uuid,N=c[B];N===void 0&&(N={},c[B]=N);let Q=N[q];Q===void 0&&(Q=U.clone(),N[q]=Q,S.addEventListener("dispose",I)),U=Q}if(U.visible=S.visible,U.wireframe=S.wireframe,z===Jr?U.side=S.shadowSide!==null?S.shadowSide:S.side:U.side=S.shadowSide!==null?S.shadowSide:d[S.side],U.alphaMap=S.alphaMap,U.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,U.map=S.map,U.clipShadows=S.clipShadows,U.clippingPlanes=S.clippingPlanes,U.clipIntersection=S.clipIntersection,U.displacementMap=S.displacementMap,U.displacementScale=S.displacementScale,U.displacementBias=S.displacementBias,U.wireframeLinewidth=S.wireframeLinewidth,U.linewidth=S.linewidth,E.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let B=n.properties.get(U);B.light=E}return U}function A(L,S,E,z,U,O){if(L.visible===!1)return;if(L.layers.test(U)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&O===Jr)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,L.matrixWorld);let N=e.update(L),Q=L.material;if(Array.isArray(Q)){let te=N.groups;for(let K=0,de=te.length;K<de;K++){let le=te[K],me=Q[le.materialIndex];if(me&&me.visible){let Me=v(L,me,z,O);L.onBeforeShadow(n,L,S,E,N,Me,le),n.renderBufferDirect(E,null,N,Me,L,le),L.onAfterShadow(n,L,S,E,N,Me,le)}}}else if(Q.visible){let te=v(L,Q,z,O);L.onBeforeShadow(n,L,S,E,N,te,null),n.renderBufferDirect(E,null,N,te,L,null),L.onAfterShadow(n,L,S,E,N,te,null)}}let q=L.children;for(let N=0,Q=q.length;N<Q;N++)A(q[N],S,E,z,U,O)}function I(L){L.target.removeEventListener("dispose",I);for(let E in c){let z=c[E],U=L.target.uuid;U in z&&(z[U].dispose(),delete z[U])}}}function JS(n,e){function t(){let P=!1,k=new dn,V=null,ne=new dn(0,0,0,0);return{setMask:function(ae){V!==ae&&!P&&(n.colorMask(ae,ae,ae,ae),V=ae)},setLocked:function(ae){P=ae},setClear:function(ae,oe,ye,Be,Se){Se===!0&&(ae*=Be,oe*=Be,ye*=Be),k.set(ae,oe,ye,Be),ne.equals(k)===!1&&(n.clearColor(ae,oe,ye,Be),ne.copy(k))},reset:function(){P=!1,V=null,ne.set(-1,0,0,0)}}}function i(){let P=!1,k=!1,V=null,ne=null,ae=null;return{setReversed:function(oe){if(k!==oe){let ye=e.get("EXT_clip_control");oe?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),k=oe;let Be=ae;ae=null,this.setClear(Be)}},getReversed:function(){return k},setTest:function(oe){oe?we(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(oe){V!==oe&&!P&&(n.depthMask(oe),V=oe)},setFunc:function(oe){if(k&&(oe=Kf[oe]),ne!==oe){switch(oe){case ml:n.depthFunc(n.NEVER);break;case gl:n.depthFunc(n.ALWAYS);break;case xl:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case Sl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ne=oe}},setLocked:function(oe){P=oe},setClear:function(oe){ae!==oe&&(ae=oe,k&&(oe=1-oe),n.clearDepth(oe))},reset:function(){P=!1,V=null,ne=null,ae=null,k=!1}}}function s(){let P=!1,k=null,V=null,ne=null,ae=null,oe=null,ye=null,Be=null,Se=null;return{setTest:function(fe){P||(fe?we(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(fe){k!==fe&&!P&&(n.stencilMask(fe),k=fe)},setFunc:function(fe,be,he){(V!==fe||ne!==be||ae!==he)&&(n.stencilFunc(fe,be,he),V=fe,ne=be,ae=he)},setOp:function(fe,be,he){(oe!==fe||ye!==be||Be!==he)&&(n.stencilOp(fe,be,he),oe=fe,ye=be,Be=he)},setLocked:function(fe){P=fe},setClear:function(fe){Se!==fe&&(n.clearStencil(fe),Se=fe)},reset:function(){P=!1,k=null,V=null,ne=null,ae=null,oe=null,ye=null,Be=null,Se=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,u={},d={},f={},m=new WeakMap,y=[],h=null,g=!1,_=null,R=null,v=null,A=null,I=null,L=null,S=null,E=new gt(0,0,0),z=0,U=!1,O=null,B=null,q=null,N=null,Q=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,de=0,le=n.getParameter(n.VERSION);le.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(le)[1]),K=de>=1):le.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),K=de>=2);let me=null,Me={},Ie=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),ue=new dn().fromArray(Ie),Re=new dn().fromArray(st);function Le(P,k,V,ne){let ae=new Uint8Array(4),oe=n.createTexture();n.bindTexture(P,oe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<V;ye++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(k,0,n.RGBA,1,1,ne,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(k+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return oe}let Ge={};Ge[n.TEXTURE_2D]=Le(n.TEXTURE_2D,n.TEXTURE_2D,1),Ge[n.TEXTURE_CUBE_MAP]=Le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[n.TEXTURE_2D_ARRAY]=Le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ge[n.TEXTURE_3D]=Le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),we(n.DEPTH_TEST),r.setFunc(Or),He(!1),We(tu),we(n.CULL_FACE),ze(hr);function we(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function qe(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Rt(P,k){return f[P]!==k?(n.bindFramebuffer(P,k),f[P]=k,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=k),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=k),!0):!1}function je(P,k){let V=y,ne=!1;if(P){V=m.get(k),V===void 0&&(V=[],m.set(k,V));let ae=P.textures;if(V.length!==ae.length||V[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,ye=ae.length;oe<ye;oe++)V[oe]=n.COLOR_ATTACHMENT0+oe;V.length=ae.length,ne=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,ne=!0);ne&&n.drawBuffers(V)}function yt(P){return h!==P?(n.useProgram(P),h=P,!0):!1}let ft={[ur]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ft[Sf]=n.MIN,ft[Mf]=n.MAX;let ve={[vf]:n.ZERO,[bf]:n.ONE,[Tf]:n.SRC_COLOR,[su]:n.SRC_ALPHA,[Pf]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[Ef]:n.DST_ALPHA,[wf]:n.ONE_MINUS_SRC_COLOR,[ru]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Lf]:n.ONE_MINUS_CONSTANT_COLOR,[Df]:n.CONSTANT_ALPHA,[Nf]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(P,k,V,ne,ae,oe,ye,Be,Se,fe){if(P===hr){g===!0&&(qe(n.BLEND),g=!1);return}if(g===!1&&(we(n.BLEND),g=!0),P!==xf){if(P!==_||fe!==U){if((R!==ur||I!==ur)&&(n.blendEquation(n.FUNC_ADD),R=ur,I=ur),fe)switch(P){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFunc(n.ONE,n.ONE);break;case nu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case iu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ct("WebGLState: Invalid blending: ",P);break}else switch(P){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Di:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nu:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",P);break}v=null,A=null,L=null,S=null,E.set(0,0,0),z=0,_=P,U=fe}return}ae=ae||k,oe=oe||V,ye=ye||ne,(k!==R||ae!==I)&&(n.blendEquationSeparate(ft[k],ft[ae]),R=k,I=ae),(V!==v||ne!==A||oe!==L||ye!==S)&&(n.blendFuncSeparate(ve[V],ve[ne],ve[oe],ve[ye]),v=V,A=ne,L=oe,S=ye),(Be.equals(E)===!1||Se!==z)&&(n.blendColor(Be.r,Be.g,Be.b,Se),E.copy(Be),z=Se),_=P,U=!1}function Ee(P,k){P.side===wi?qe(n.CULL_FACE):we(n.CULL_FACE);let V=P.side===si;k&&(V=!V),He(V),P.blending===jr&&P.transparent===!1?ze(hr):ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let ne=P.stencilWrite;o.setTest(ne),ne&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),tt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(P){O!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),O=P)}function We(P){P!==pf?(we(n.CULL_FACE),P!==B&&(P===tu?n.cullFace(n.BACK):P===mf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),B=P}function Mt(P){P!==q&&(K&&n.lineWidth(P),q=P)}function tt(P,k,V){P?(we(n.POLYGON_OFFSET_FILL),(N!==k||Q!==V)&&(N=k,Q=V,r.getReversed()&&(k=-k,V=-V),n.polygonOffset(k,V))):qe(n.POLYGON_OFFSET_FILL)}function mt(P){P?we(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function vt(P){P===void 0&&(P=n.TEXTURE0+te-1),me!==P&&(n.activeTexture(P),me=P)}function Dt(P,k,V){V===void 0&&(me===null?V=n.TEXTURE0+te-1:V=me);let ne=Me[V];ne===void 0&&(ne={type:void 0,texture:void 0},Me[V]=ne),(ne.type!==P||ne.texture!==k)&&(me!==V&&(n.activeTexture(V),me=V),n.bindTexture(P,k||Ge[P]),ne.type=P,ne.texture=k)}function $(){let P=Me[me];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function _t(){try{n.compressedTexImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function p(){try{n.texSubImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function j(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function ce(){try{n.texStorage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function w(){try{n.texStorage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function x(){try{n.texImage2D(...arguments)}catch(P){Ct("WebGLState:",P)}}function F(){try{n.texImage3D(...arguments)}catch(P){Ct("WebGLState:",P)}}function b(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function M(P,k){d[P]!==k&&(n.pixelStorei(P,k),d[P]=k)}function D(P){ue.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ue.copy(P))}function X(P){Re.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Re.copy(P))}function W(P,k){let V=c.get(k);V===void 0&&(V=new WeakMap,c.set(k,V));let ne=V.get(P);ne===void 0&&(ne=n.getUniformBlockIndex(k,P.name),n.uniformBlockBinding(k,ne,ne),V.set(P,ne))}function G(P,k,V){let ae=c.get(k).get(P);l[ae]!==V&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,V),l[ae]=V)}function Z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},me=null,Me={},f={},l={},m=new WeakMap,y=[],h=null,g=!1,_=null,R=null,v=null,A=null,I=null,L=null,S=null,E=new gt(0,0,0),z=0,U=!1,O=null,B=null,q=null,N=null,Q=null,ue.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:we,disable:qe,bindFramebuffer:Rt,drawBuffers:je,useProgram:yt,setBlending:ze,setMaterial:Ee,setFlipSided:He,setCullFace:We,setLineWidth:Mt,setPolygonOffset:tt,setScissorTest:mt,activeTexture:vt,bindTexture:Dt,unbindTexture:$,compressedTexImage2D:qt,compressedTexImage3D:_t,texImage2D:x,texImage3D:F,pixelStorei:M,getParameter:b,updateUBOMapping:W,uniformBlockBinding:G,texStorage2D:ce,texStorage3D:w,texSubImage2D:Nt,texSubImage3D:p,compressedTexSubImage2D:H,compressedTexSubImage3D:j,scissor:D,viewport:X,reset:Z}}function jS(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,d=new Set,f,m=new WeakMap,y=new Set,h=new FinalizationRegistry(w=>y.delete(w)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function _(w,x){return g?new OffscreenCanvas(w,x):La("canvas")}function R(w,x,F){let b=1,M=ce(w);if((M.width>F||M.height>F)&&(b=F/Math.max(M.width,M.height)),b<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let D=Math.floor(b*M.width),X=Math.floor(b*M.height);f===void 0&&(f=_(D,X));let W=x?_(D,X):f;return W.width=D,W.height=X,W.getContext("2d").drawImage(w,0,0,D,X),wt("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+D+"x"+X+")."),W}else return"data"in w&&wt("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),w;return w}function v(w){return w.generateMipmaps}function A(w){n.generateMipmap(w)}function I(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(w,x,F,b,M,D=!1){if(w!==null){if(n[w]!==void 0)return n[w];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let X;b&&(X=e.get("EXT_texture_norm16"),X||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=x;if(x===n.RED&&(F===n.FLOAT&&(W=n.R32F),F===n.HALF_FLOAT&&(W=n.R16F),F===n.UNSIGNED_BYTE&&(W=n.R8),F===n.UNSIGNED_SHORT&&X&&(W=X.R16_EXT),F===n.SHORT&&X&&(W=X.R16_SNORM_EXT)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.R8UI),F===n.UNSIGNED_SHORT&&(W=n.R16UI),F===n.UNSIGNED_INT&&(W=n.R32UI),F===n.BYTE&&(W=n.R8I),F===n.SHORT&&(W=n.R16I),F===n.INT&&(W=n.R32I)),x===n.RG&&(F===n.FLOAT&&(W=n.RG32F),F===n.HALF_FLOAT&&(W=n.RG16F),F===n.UNSIGNED_BYTE&&(W=n.RG8),F===n.UNSIGNED_SHORT&&X&&(W=X.RG16_EXT),F===n.SHORT&&X&&(W=X.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RG8UI),F===n.UNSIGNED_SHORT&&(W=n.RG16UI),F===n.UNSIGNED_INT&&(W=n.RG32UI),F===n.BYTE&&(W=n.RG8I),F===n.SHORT&&(W=n.RG16I),F===n.INT&&(W=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGB8UI),F===n.UNSIGNED_SHORT&&(W=n.RGB16UI),F===n.UNSIGNED_INT&&(W=n.RGB32UI),F===n.BYTE&&(W=n.RGB8I),F===n.SHORT&&(W=n.RGB16I),F===n.INT&&(W=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),F===n.UNSIGNED_INT&&(W=n.RGBA32UI),F===n.BYTE&&(W=n.RGBA8I),F===n.SHORT&&(W=n.RGBA16I),F===n.INT&&(W=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_SHORT&&X&&(W=X.RGB16_EXT),F===n.SHORT&&X&&(W=X.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),x===n.RGBA){let G=D?Ia:Jt.getTransfer(M);F===n.FLOAT&&(W=n.RGBA32F),F===n.HALF_FLOAT&&(W=n.RGBA16F),F===n.UNSIGNED_BYTE&&(W=G===cn?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&X&&(W=X.RGBA16_EXT),F===n.SHORT&&X&&(W=X.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function S(w,x){let F;return w?x===null||x===Wi||x===fr?F=n.DEPTH24_STENCIL8:x===mi?F=n.DEPTH32F_STENCIL8:x===ta&&(F=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Wi||x===fr?F=n.DEPTH_COMPONENT24:x===mi?F=n.DEPTH_COMPONENT32F:x===ta&&(F=n.DEPTH_COMPONENT16),F}function E(w,x){return v(w)===!0||w.isFramebufferTexture&&w.minFilter!==On&&w.minFilter!==Et?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function z(w){let x=new WeakRef(w);i.get(w).__ref=x,y.add(x),h.register(w,x,x)}function U(w){let x=i.get(w).__ref;x!==void 0&&(y.delete(x),h.unregister(x))}function O(w){q(w.target)}function B(w){N(w.target)}function q(w){w.removeEventListener("dispose",O),U(w),te(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function N(w){w.removeEventListener("dispose",B),U(w),de(w)}function Q(){for(let w of y){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):q(x))}y.clear(),d.clear()}function te(w){let x=i.get(w);if(x.__webglInit===void 0)return;let F=w.source,b=m.get(F);if(b){let M=b[x.__cacheKey];M.usedTimes--,M.usedTimes===0&&K(w),Object.keys(b).length===0&&m.delete(F)}i.remove(w)}function K(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let F=w.source,b=m.get(F);delete b[x.__cacheKey],r.memory.textures--}function de(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&q(F),w.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(x.__webglFramebuffer[M]))for(let D=0;D<x.__webglFramebuffer[M].length;D++)n.deleteFramebuffer(x.__webglFramebuffer[M][D]);else n.deleteFramebuffer(x.__webglFramebuffer[M]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[M])}else{if(Array.isArray(x.__webglFramebuffer))for(let M=0;M<x.__webglFramebuffer.length;M++)n.deleteFramebuffer(x.__webglFramebuffer[M]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let M=0;M<x.__webglColorRenderbuffer.length;M++)x.__webglColorRenderbuffer[M]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[M]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let b=w.textures;for(let M=0,D=b.length;M<D;M++){let X=i.get(b[M]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),r.memory.textures--),i.remove(b[M])}i.remove(w)}let le=0;function me(){le=0}function Me(){return le}function Ie(w){le=w}function st(){let w=le;return w>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),le+=1,w}function ue(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function Re(w,x){let F=i.get(w);if(w.isVideoTexture&&H(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let b=w.image;if(b===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(b.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(F,w,x);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function Le(w,x){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,x);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function Ge(w,x){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ee(F,w,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function we(w,x){let F=i.get(w);if(w.version>0&&F.__version!==w.version){He(F,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let qe={[Mi]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[sr]:n.MIRRORED_REPEAT},Rt={[On]:n.NEAREST,[Bf]:n.NEAREST_MIPMAP_NEAREST,[no]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},je={[Hf]:n.NEVER,[vu]:n.ALWAYS,[Gf]:n.LESS,[Su]:n.LEQUAL,[Wf]:n.EQUAL,[Mu]:n.GEQUAL,[Vf]:n.GREATER,[Xf]:n.NOTEQUAL};function yt(w,x){if(x.type===mi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Et||x.magFilter===Jl||x.magFilter===no||x.magFilter===Ei||x.minFilter===Et||x.minFilter===Jl||x.minFilter===no||x.minFilter===Ei)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,qe[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,qe[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,qe[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Rt[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Rt[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,je[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===On||x.minFilter!==no&&x.minFilter!==Ei||x.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ft(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",O),z(x));let b=x.source,M=m.get(b);M===void 0&&(M={},m.set(b,M));let D=ue(x);if(D!==w.__cacheKey){M[D]===void 0&&(M[D]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),M[D].usedTimes++;let X=M[w.__cacheKey];X!==void 0&&(M[w.__cacheKey].usedTimes--,X.usedTimes===0&&K(x)),w.__cacheKey=D,w.__webglTexture=M[D].texture}return F}function ve(w,x,F){return Math.floor(Math.floor(w/F)/x)}function ze(w,x,F,b){let D=w.updateRanges;if(D.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,b,x.data);else{D.sort((P,k)=>P.start-k.start);let X=0;for(let P=1;P<D.length;P++){let k=D[X],V=D[P],ne=k.start+k.count,ae=ve(V.start,x.width,4),oe=ve(k.start,x.width,4);V.start<=ne+1&&ae===oe&&ve(V.start+V.count-1,x.width,4)===ae?k.count=Math.max(k.count,V.start+V.count-k.start):(++X,D[X]=V)}D.length=X+1;let W=t.getParameter(n.UNPACK_ROW_LENGTH),G=t.getParameter(n.UNPACK_SKIP_PIXELS),Z=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let P=0,k=D.length;P<k;P++){let V=D[P],ne=Math.floor(V.start/4),ae=Math.ceil(V.count/4),oe=ne%x.width,ye=Math.floor(ne/x.width),Be=ae,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(n.TEXTURE_2D,0,oe,ye,Be,Se,F,b,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,W),t.pixelStorei(n.UNPACK_SKIP_PIXELS,G),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z)}}function Ee(w,x,F){let b=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(b=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(b=n.TEXTURE_3D);let M=ft(w,x),D=x.source;t.bindTexture(b,w.__webglTexture,n.TEXTURE0+F);let X=i.get(D);if(D.version!==X.__version||M===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let Se=Jt.getPrimaries(Jt.workingColorSpace),fe=x.colorSpace===gi?null:Jt.getPrimaries(x.colorSpace),be=x.colorSpace===gi||Se===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let G=R(x.image,!1,s.maxTextureSize);G=j(x,G);let Z=a.convert(x.format,x.colorSpace),P=a.convert(x.type),k=L(x.internalFormat,Z,P,x.normalized,x.colorSpace,x.isVideoTexture);yt(b,x);let V,ne=x.mipmaps,ae=x.isVideoTexture!==!0,oe=X.__version===void 0||M===!0,ye=D.dataReady,Be=E(x,G);if(x.isDepthTexture)k=S(x.format===fs,x.type),oe&&(ae?t.texStorage2D(n.TEXTURE_2D,1,k,G.width,G.height):t.texImage2D(n.TEXTURE_2D,0,k,G.width,G.height,0,Z,P,null));else if(x.isDataTexture)if(ne.length>0){ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Be,k,ne[0].width,ne[0].height);for(let Se=0,fe=ne.length;Se<fe;Se++)V=ne[Se],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,V.width,V.height,Z,P,V.data):t.texImage2D(n.TEXTURE_2D,Se,k,V.width,V.height,0,Z,P,V.data);x.generateMipmaps=!1}else ae?(oe&&t.texStorage2D(n.TEXTURE_2D,Be,k,G.width,G.height),ye&&ze(x,G,Z,P)):t.texImage2D(n.TEXTURE_2D,0,k,G.width,G.height,0,Z,P,G.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ae&&oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,k,ne[0].width,ne[0].height,G.depth);for(let Se=0,fe=ne.length;Se<fe;Se++)if(V=ne[Se],x.format!==Zn)if(Z!==null)if(ae){if(ye)if(x.layerUpdates.size>0){let be=Lu(V.width,V.height,x.format,x.type);for(let he of x.layerUpdates){let ge=V.data.subarray(he*be/V.data.BYTES_PER_ELEMENT,(he+1)*be/V.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,he,V.width,V.height,1,Z,ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,V.width,V.height,G.depth,Z,V.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,k,V.width,V.height,G.depth,0,V.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,V.width,V.height,G.depth,Z,P,V.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,k,V.width,V.height,G.depth,0,Z,P,V.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ae&&oe&&t.texStorage2D(n.TEXTURE_2D,Be,k,ne[0].width,ne[0].height);for(let Se=0,fe=ne.length;Se<fe;Se++)V=ne[Se],x.format!==Zn?Z!==null?ae?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,V.width,V.height,Z,V.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,k,V.width,V.height,0,V.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ye&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,V.width,V.height,Z,P,V.data):t.texImage2D(n.TEXTURE_2D,Se,k,V.width,V.height,0,Z,P,V.data)}else if(x.isDataArrayTexture)if(ae){if(oe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,k,G.width,G.height,G.depth),ye)if(x.layerUpdates.size>0){let Se=Lu(G.width,G.height,x.format,x.type);for(let fe of x.layerUpdates){let be=G.data.subarray(fe*Se/G.data.BYTES_PER_ELEMENT,(fe+1)*Se/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,G.width,G.height,1,Z,P,be)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,Z,P,G.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,G.width,G.height,G.depth,0,Z,P,G.data);else if(x.isData3DTexture)ae?(oe&&t.texStorage3D(n.TEXTURE_3D,Be,k,G.width,G.height,G.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,Z,P,G.data)):t.texImage3D(n.TEXTURE_3D,0,k,G.width,G.height,G.depth,0,Z,P,G.data);else if(x.isFramebufferTexture){if(oe)if(ae)t.texStorage2D(n.TEXTURE_2D,Be,k,G.width,G.height);else{let Se=G.width,fe=G.height;for(let be=0;be<Be;be++)t.texImage2D(n.TEXTURE_2D,be,k,Se,fe,0,Z,P,null),Se>>=1,fe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),G.parentNode!==Se){Se.appendChild(G),d.add(x),Se.onpaint=fe=>{let be=fe.changedElements;for(let he of d)be.includes(he.image)&&(he.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,G);else{let be=n.RGBA,he=n.RGBA,ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,be,he,ge,G)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&oe){let Se=ce(ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,k,Se.width,Se.height)}for(let Se=0,fe=ne.length;Se<fe;Se++)V=ne[Se],ae?ye&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Z,P,V):t.texImage2D(n.TEXTURE_2D,Se,k,Z,P,V);x.generateMipmaps=!1}else if(ae){if(oe){let Se=ce(G);t.texStorage2D(n.TEXTURE_2D,Be,k,Se.width,Se.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Z,P,G)}else t.texImage2D(n.TEXTURE_2D,0,k,Z,P,G);v(x)&&x.mipmapsAutoUpdate===!0&&A(b),X.__version=D.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function He(w,x,F){if(x.image.length!==6)return;let b=ft(w,x),M=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);let D=i.get(M);if(M.version!==D.__version||b===!0){t.activeTexture(n.TEXTURE0+F);let X=Jt.getPrimaries(Jt.workingColorSpace),W=x.colorSpace===gi?null:Jt.getPrimaries(x.colorSpace),G=x.colorSpace===gi||X===W?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let Z=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,k=[];for(let he=0;he<6;he++)!Z&&!P?k[he]=R(x.image[he],!0,s.maxCubemapSize):k[he]=P?x.image[he].image:x.image[he],k[he]=j(x,k[he]);let V=k[0],ne=a.convert(x.format,x.colorSpace),ae=a.convert(x.type),oe=L(x.internalFormat,ne,ae,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,Be=D.__version===void 0||b===!0,Se=M.dataReady,fe=E(x,V);yt(n.TEXTURE_CUBE_MAP,x);let be;if(x.isDepthTexture){if(oe=S(x.format===fs,x.type),Be)if(ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,oe,V.width,V.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,oe,V.width,V.height,0,ne,ae,null)}else if(Z){ye&&Be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,oe,V.width,V.height);for(let he=0;he<6;he++){be=k[he].mipmaps;for(let ge=0;ge<be.length;ge++){let ie=be[ge];x.format!==Zn?ne!==null?ye?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge,0,0,ie.width,ie.height,ne,ie.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge,oe,ie.width,ie.height,0,ie.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge,0,0,ie.width,ie.height,ne,ae,ie.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge,oe,ie.width,ie.height,0,ne,ae,ie.data)}}}else{if(be=x.mipmaps,ye&&Be){be.length>0&&fe++;let he=ce(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,oe,he.width,he.height)}for(let he=0;he<6;he++)if(P){ye?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,k[he].width,k[he].height,ne,ae,k[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,oe,k[he].width,k[he].height,0,ne,ae,k[he].data);for(let ge=0;ge<be.length;ge++){let _e=be[ge].image[he].image;ye?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge+1,0,0,_e.width,_e.height,ne,ae,_e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge+1,oe,_e.width,_e.height,0,ne,ae,_e.data)}}else{ye?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,ne,ae,k[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,oe,ne,ae,k[he]);for(let ge=0;ge<be.length;ge++){let ie=be[ge];ye?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge+1,0,0,ne,ae,ie.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge+1,oe,ne,ae,ie.image[he])}}}v(x)&&x.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),D.__version=M.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function We(w,x,F,b,M,D){let X=a.convert(F.format,F.colorSpace),W=a.convert(F.type),G=L(F.internalFormat,X,W,F.normalized,F.colorSpace),Z=i.get(x),P=i.get(F);if(P.__renderTarget=x,!Z.__hasExternalTextures){let k=Math.max(1,x.width>>D),V=Math.max(1,x.height>>D);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,D,G,k,V,x.depth,0,X,W,null):t.texImage2D(M,D,G,k,V,0,X,W,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,b,M,P.__webglTexture,0,Nt(x)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,b,M,P.__webglTexture,D),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(w,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let b=x.depthTexture,M=b&&b.isDepthTexture?b.type:null,D=S(x.stencilBuffer,M),X=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;p(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(x),D,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(x),D,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,D,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,w)}else{let b=x.textures;for(let M=0;M<b.length;M++){let D=b[M],X=a.convert(D.format,D.colorSpace),W=a.convert(D.type),G=L(D.internalFormat,X,W,D.normalized,D.colorSpace);p(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(x),G,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(x),G,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,G,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tt(w,x,F){let b=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let M=i.get(x.depthTexture);M.__renderTarget=x;let D=b?x.depthTexture.image[0]:x.depthTexture.image;(!M.__webglTexture||D.width!==x.width||D.height!==x.height)&&(D.width=x.width,D.height=x.height,x.depthTexture.needsUpdate=!0),b?we(x.depthTexture,0):Re(x.depthTexture,0);let X=M.__webglTexture,W=Nt(x),G=b?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,Z=x.depthTexture.format===fs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===cs)p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,G,X,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,Z,G,X,0);else if(x.depthTexture.format===fs)p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,G,X,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,Z,G,X,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(w){let x=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let b=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),b){let M=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,b.removeEventListener("dispose",M)};b.addEventListener("dispose",M),x.__depthDisposeCallback=M}x.__boundDepthTexture=b}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let b=0;b<6;b++)tt(x.__webglFramebuffer[b],w,b);else w.texture.mipmaps.length>0?tt(x.__webglFramebuffer[0],w,0):tt(x.__webglFramebuffer,w,0);else if(F){x.__webglDepthbuffer=[];for(let b=0;b<6;b++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[b]),x.__webglDepthbuffer[b]===void 0)x.__webglDepthbuffer[b]=n.createRenderbuffer(),Mt(x.__webglDepthbuffer[b],w,!1);else{let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=x.__webglDepthbuffer[b];n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,D)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Mt(x.__webglDepthbuffer,w,!1);else{let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,D),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,D)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(w,x,F){let b=i.get(w);x!==void 0&&We(b.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&mt(w)}function Dt(w){let x=w.texture,F=i.get(w),b=i.get(x);w.addEventListener("dispose",B),z(w);let M=w.textures,D=w.isWebGLCubeRenderTarget===!0,X=M.length>1;if(X||(b.__webglTexture===void 0&&(b.__webglTexture=n.createTexture()),b.__version=x.version,r.memory.textures++),D){F.__webglFramebuffer=[];for(let W=0;W<6;W++)if(x.mipmaps.length>0){F.__webglFramebuffer[W]=[];for(let G=0;G<x.mipmaps.length;G++)F.__webglFramebuffer[W][G]=n.createFramebuffer()}else F.__webglFramebuffer[W]=n.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let W=0;W<x.mipmaps.length;W++)F.__webglFramebuffer[W]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(X)for(let W=0,G=M.length;W<G;W++){let Z=i.get(M[W]);Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture(),r.memory.textures++)}if(w.samples>0&&p(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let W=0;W<M.length;W++){let G=M[W];F.__webglColorRenderbuffer[W]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[W]);let Z=a.convert(G.format,G.colorSpace),P=a.convert(G.type),k=L(G.internalFormat,Z,P,G.normalized,G.colorSpace,w.isXRRenderTarget===!0),V=Nt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,k,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+W,n.RENDERBUFFER,F.__webglColorRenderbuffer[W])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(D){t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture),yt(n.TEXTURE_CUBE_MAP,x);for(let W=0;W<6;W++)if(x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)We(F.__webglFramebuffer[W][G],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,G);else We(F.__webglFramebuffer[W],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);v(x)?A(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(X){for(let W=0,G=M.length;W<G;W++){let Z=M[W],P=i.get(Z),k=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(k=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,P.__webglTexture),yt(k,Z),We(F.__webglFramebuffer,w,Z,n.COLOR_ATTACHMENT0+W,k,0),v(Z)&&A(k)}t.unbindTexture()}else{let W=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(W,b.__webglTexture),yt(W,x),x.mipmaps.length>0)for(let G=0;G<x.mipmaps.length;G++)We(F.__webglFramebuffer[G],w,x,n.COLOR_ATTACHMENT0,W,G);else We(F.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,W,0);v(x)?A(W):x.mipmaps.length>0&&n.texParameteri(W,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&mt(w)}function $(w){let x=w.textures;for(let F=0,b=x.length;F<b;F++){let M=x[F];if(v(M)&&M.mipmapsAutoUpdate===!0){let D=I(w),X=i.get(M).__webglTexture;t.bindTexture(D,X),A(D),t.unbindTexture()}}}let qt=[];function _t(w){if(w.samples>0){if(p(w)===!1){let x=w.textures,F=w.width,b=w.height,M=n.COLOR_BUFFER_BIT,D=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=i.get(w),W=x.length>1;if(W)for(let Z=0;Z<x.length;Z++)t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let Z=0;Z<x.length;Z++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),W){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);let P=i.get(x[Z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,F,b,0,0,F,b,M,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+Z),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&qt.push(D),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),W)for(let Z=0;Z<x.length;Z++){t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);let P=i.get(x[Z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,X.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Nt(w){return Math.min(s.maxSamples,w.samples)}function p(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function H(w){let x=r.render.frame;u.get(w)!==x&&(u.set(w,x),w.update())}function j(w,x){let F=w.colorSpace,b=w.format,M=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==rr&&F!==gi&&(Jt.getTransfer(F)===cn?(b!==Zn||M!==pi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",F)),x}function ce(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=me,this.getTextureUnits=Me,this.setTextureUnits=Ie,this.setTexture2D=Re,this.setTexture2DArray=Le,this.setTexture3D=Ge,this.setTextureCube=we,this.rebindTextures=vt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=We,this.useMultisampledRTT=p,this.dispose=Q}function QS(n,e){function t(i,s=gi){let a,r=Jt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pu)return n.BYTE;if(i===mu)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===yu)return n.ALPHA;if(i===_u)return n.RGB;if(i===Zn)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===tc)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===ic)return n.RG_INTEGER;if(i===sc)return n.RGBA_INTEGER;if(i===io||i===so||i===ro||i===ao)if(r===cn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===io)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===io)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rc||i===ac||i===oc||i===lc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ac)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===hc||i===uc||i===dc||i===fc||i===oo||i===pc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cc||i===hc)return r===cn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===uc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===dc)return a.COMPRESSED_R11_EAC;if(i===fc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return a.COMPRESSED_RG11_EAC;if(i===pc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===xc||i===yc||i===_c||i===Sc||i===Mc||i===vc||i===bc||i===Tc||i===wc||i===Ec||i===Ac||i===Cc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===mc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_c)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Pc||i===Ic)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Rc)return r===cn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Dc||i===lo||i===Nc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Lc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function iM(n,e){function t(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Ru(n)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,R,v,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?a(g,_):_.isMeshLambertMaterial?(a(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(a(g,_),d(g,_)):_.isMeshPhongMaterial?(a(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(a(g,_),f(g,_),_.isMeshPhysicalMaterial&&m(g,_,A)):_.isMeshMatcapMaterial?(a(g,_),y(g,_)):_.isMeshDepthMaterial?a(g,_):_.isMeshDistanceMaterial?(a(g,_),h(g,_)):_.isMeshNormalMaterial?a(g,_):_.isLineBasicMaterial?(r(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,R,v):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function a(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,t(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===si&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,t(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===si&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,t(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,t(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let R=e.get(_),v=R.envMap,A=R.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(A)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Op),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,g.aoMapTransform))}function r(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,R,v){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*R,g.scale.value=v*.5,_.map&&(g.map.value=_.map,t(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,t(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,t(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function m(g,_,R){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===si&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,_){_.matcap&&(g.matcap.value=_.matcap)}function h(g,_){let R=e.get(_).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sM(n,e,t,i){let s={},a={};function r(R,v){let A=v.program;i.uniformBlockBinding(R,A,s[R.id])}function o(R,v){let A=s[R.id];A===void 0&&(y(R),A=l(R),s[R.id]=A,R.addEventListener("dispose",g));let I=v.program;i.updateUBOMapping(R,I);let L=e.render.frame;a[R.id]!==L&&(c(R),a[R.id]=L)}function l(R){let v=n.createBuffer(),A=R.__size,I=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,A,I),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(R){let v=s[R.id],A=R.uniforms,I=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let L=0,S=A.length;L<S;L++){let E=A[L];if(Array.isArray(E))for(let z=0,U=E.length;z<U;z++)u(E[z],L,z,I);else u(E,L,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(R,v,A,I){if(f(R,v,A,I)===!0){let L=R.__offset,S=R.value;if(Array.isArray(S)){let E=0;for(let z=0;z<S.length;z++){let U=S[z],O=h(U,!0);d(U,R.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(S,R.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}function d(R,v,A){typeof R=="number"||typeof R=="boolean"?v[A]=R:R.isMatrix3?(v[A]=R.elements[0],v[A+1]=R.elements[1],v[A+2]=R.elements[2],v[A+3]=0,v[A+4]=R.elements[3],v[A+5]=R.elements[4],v[A+6]=R.elements[5],v[A+7]=0,v[A+8]=R.elements[6],v[A+9]=R.elements[7],v[A+10]=R.elements[8],v[A+11]=0):ArrayBuffer.isView(R)?v.set(R.subarray(0,v.length-A),A):R.toArray(v,A)}function f(R,v,A,I){let L=R.value,S=v+"_"+A;if(Array.isArray(L)){I[S]===void 0&&(I[S]=[]);let E=I[S],z=!1;for(let U=0;U<L.length;U++)m(L[U],E,U)===!0&&(z=!0);return z}return m(L,I,S)}function m(R,v,A){if(v[A]===void 0)return typeof R=="number"||typeof R=="boolean"?v[A]=R:ArrayBuffer.isView(R)?v[A]=R.slice():v[A]=R.clone(),!0;{let I=v[A];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return v[A]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(I.equals(R)===!1)return I.copy(R),!0}}return!1}function y(R){let v=R.uniforms,A=0,I=16;for(let S=0,E=v.length;S<E;S++){let z=Array.isArray(v[S])?v[S]:[v[S]];for(let U=0,O=z.length;U<O;U++){let B=z[U],q=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(v[S])||Array.isArray(B.value),Q=A;for(let K=0,de=q.length;K<de;K++){let le=q[K],me=h(le,N),Me=A%I,Ie=Me%me.boundary,st=Me+Ie;A+=Ie,st!==0&&I-st<me.storage&&(A+=I-st),K===0&&(Q=A),A+=me.storage}let te=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new te((A-Q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Q}}let L=A%I;return L>0&&(A+=I-L),R.__size=A,R.__cache={},this}function h(R,v){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=16,A.storage=48):R.isMatrix4?(A.boundary=16,A.storage=64):R.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(A.boundary=16,A.storage=R.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",R),v===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function g(R){let v=R.target;v.removeEventListener("dispose",g),n.deleteBuffer(s[v.id]),delete s[v.id],delete a[v.id]}function _(){for(let R in s)n.deleteBuffer(s[R]);s={},a={}}return{bind:r,update:o,dispose:_}}function aM(){return Ji===null&&(Ji=new ar(rM,16,16,Us,Vi),Ji.name="DFG_LUT",Ji.minFilter=Et,Ji.magFilter=Et,Ji.wrapS=Nn,Ji.wrapT=Nn,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var bg,Tg,wg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Bg,Og,zg,kg,Hg,Gg,Wg,Vg,Xg,Yg,qg,$g,Zg,Kg,Jg,jg,Qg,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Sx,Mx,vx,bx,Tx,wx,Ex,Ax,Cx,Rx,Px,Ix,Lx,Dx,Nx,Fx,Ux,Bx,Ox,zx,kx,Hx,Gx,Wx,Vx,Xx,Yx,qx,$x,Zx,Kx,Jx,jx,Qx,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Sy,My,vy,by,Ty,wy,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Uy,By,Oy,zy,ky,Hy,Gy,Wy,Vy,Xy,Yy,qy,$y,Zy,Ky,Jy,jy,Qy,e_,t_,Vt,et,ji,Uc,n_,Rp,uo,op,l_,c_,Pp,Ip,h_,u_,d_,ia,b_,Lp,Dp,Np,Fp,Up,Bp,up,dp,fp,pp,mp,Hu,Gu,Wu,zu,na,dS,fS,yp,xS,Bc,bS,wS,AS,RS,IS,NS,Xu,Yu,GS,YS,qS,$S,ZS,Ap,co,ku,eM,tM,qu,$u,nM,Op,rM,Ji,Oc,Qi=ni(()=>{Ou();Ou();bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ag=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rg=`#ifdef USE_AOMAP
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
#endif`,Pg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ig=`#ifdef USE_BATCHING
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
#endif`,Lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ug=`#ifdef USE_IRIDESCENCE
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
#endif`,Bg=`#ifdef USE_BUMPMAP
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
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yg=`#define PI 3.141592653589793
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
} // validated`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,$g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_x=`PhysicalMaterial material;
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
#endif`,Sx=`uniform sampler2D dfgLUT;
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bx=`#ifdef USE_MORPHNORMALS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ey=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ny=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oy=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,dy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform float backgroundBlurriness;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,By=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,Hy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Wy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,Yy=`#define STANDARD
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
}`,qy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Zy=`#define TOON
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
}`,Ky=`uniform float size;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:bg,alphahash_pars_fragment:Tg,alphamap_fragment:wg,alphamap_pars_fragment:Eg,alphatest_fragment:Ag,alphatest_pars_fragment:Cg,aomap_fragment:Rg,aomap_pars_fragment:Pg,batching_pars_vertex:Ig,batching_vertex:Lg,begin_vertex:Dg,beginnormal_vertex:Ng,bsdfs:Fg,iridescence_fragment:Ug,bumpmap_pars_fragment:Bg,clipping_planes_fragment:Og,clipping_planes_pars_fragment:zg,clipping_planes_pars_vertex:kg,clipping_planes_vertex:Hg,color_fragment:Gg,color_pars_fragment:Wg,color_pars_vertex:Vg,color_vertex:Xg,common:Yg,defaultnormal_vertex:qg,displacementmap_pars_vertex:$g,displacementmap_vertex:Zg,emissivemap_fragment:Kg,emissivemap_pars_fragment:Jg,colorspace_fragment:jg,colorspace_pars_fragment:Qg,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:dx,lights_pars_begin:fx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:xx,lights_phong_pars_fragment:yx,lights_physical_fragment:_x,lights_physical_pars_fragment:Sx,lights_fragment_begin:Mx,lights_fragment_maps:vx,lights_fragment_end:bx,lightprobes_pars_fragment:Tx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Rx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Fx,morphcolor_vertex:Ux,morphnormal_vertex:Bx,morphtarget_pars_vertex:Ox,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Hx,normal_pars_fragment:Gx,normal_pars_vertex:Wx,normal_vertex:Vx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:qx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Kx,packing:Jx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:ey,dithering_pars_fragment:ty,roughnessmap_fragment:ny,roughnessmap_pars_fragment:iy,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:ay,shadowmask_pars_fragment:oy,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:dy,specularmap_pars_fragment:fy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:xy,uv_pars_fragment:yy,uv_pars_vertex:_y,uv_vertex:Sy,worldpos_vertex:My,background_vert:vy,background_frag:by,backgroundCube_vert:Ty,backgroundCube_frag:wy,cube_vert:Ey,cube_frag:Ay,depth_vert:Cy,depth_frag:Ry,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Ny,linedashed_frag:Fy,meshbasic_vert:Uy,meshbasic_frag:By,meshlambert_vert:Oy,meshlambert_frag:zy,meshmatcap_vert:ky,meshmatcap_frag:Hy,meshnormal_vert:Gy,meshnormal_frag:Wy,meshphong_vert:Vy,meshphong_frag:Xy,meshphysical_vert:Yy,meshphysical_frag:qy,meshtoon_vert:$y,meshtoon_frag:Zy,points_vert:Ky,points_frag:Jy,shadow_vert:jy,shadow_frag:Qy,sprite_vert:e_,sprite_frag:t_},et={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},ji={basic:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Kn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Kn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Kn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new gt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Kn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Kn([et.points,et.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Kn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Kn([et.common,et.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Kn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Kn([et.sprite,et.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Kn([et.common,et.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Kn([et.lights,et.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};ji.physical={uniforms:Kn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};Uc={r:0,b:0,g:0},n_=new jt,Rp=new It;Rp.set(-1,0,0,0,1,0,0,0,1);uo=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),a=new bi({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:hr});a.uniforms.tEquirect.value=t;let r=new Je(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Et),new Kr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},op=256,l_=3,c_=20,Pp=256,Ip=16,h_=3,u_=new ee,d_=new gt,ia=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Je(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=u_}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,h=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,h===null&&(e.background=l.getClearColor(d_));let g=new Kr(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=y,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(op,Eu(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===Qr?this._setSize(e.image.length===0?op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=lp(e,!1,!1),i=Math.log2(e)-l_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=lp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dr||e.mapping===Qr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=f_(),this._integrationMaterial=p_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ip);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-h_)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m_());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};b_={[ou]:"LINEAR_TONE_MAPPING",[lu]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[du]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};Lp=new Hn,Dp=new hs(1,1),Np=new za(1),Fp=new Da,Up=new wl,Bp=new Oa,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);Hu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}},Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hS(t.type)}},Wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;na=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);uS(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};dS=37297,fS=0;yp=new It;xS={[ou]:"Linear",[lu]:"Reinhard",[cu]:"Cineon",[Fs]:"ACESFilmic",[uu]:"AgX",[du]:"Neutral",[hu]:"Custom"};Bc=new ee;bS=/^[ \t]*#include +<([\w\d./]+)>/gm;wS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;AS={[to]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};RS={[Qr]:"ENVMAP_MODE_REFRACTION"};IS={[au]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};NS=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yu(e),t.set(e,i)),i}},Yu=class{constructor(e){this.id=NS++,this.code=e,this.usedTimes=0}};GS=0;YS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qS=`uniform sampler2D shadow_pass;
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
}`,$S=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],ZS=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],Ap=new jt,co=new ee,ku=new ee;eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tM=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ka(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:eM,fragmentShader:tM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$u=class extends Zi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,m=null,y=null,h=typeof XRWebGLBinding!="undefined",g=new qu,_={},R=t.getContextAttributes(),v=null,A=null,I=[],L=[],S=new Xe,E=null,z=null,U=new Dn;U.viewport=new dn;let O=new Dn;O.viewport=new dn;let B=[U,O],q=new $l,N=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Re=I[ue];return Re===void 0&&(Re=new Wr,I[ue]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(ue){let Re=I[ue];return Re===void 0&&(Re=new Wr,I[ue]=Re),Re.getGripSpace()},this.getHand=function(ue){let Re=I[ue];return Re===void 0&&(Re=new Wr,I[ue]=Re),Re.getHandSpace()};function te(ue){let Re=L.indexOf(ue.inputSource);if(Re===-1)return;let Le=I[Re];Le!==void 0&&(Le.update(ue.inputSource,ue.frame,c||r),Le.dispatchEvent({type:ue.type,data:ue.inputSource}))}function K(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",de);for(let ue=0;ue<I.length;ue++){let Re=L[ue];Re!==null&&(L[ue]=null,I[ue].disconnect(Re))}N=null,Q=null,g.reset();for(let ue in _)delete _[ue];if(e.setRenderTarget(v),m=null,f=null,d=null,s=null,A=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),z!==null){let ue=z.camera;ue.fov=z.fov,ue.zoom=z.zoom,ue.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){a=ue,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){o=ue,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ue){c=ue},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",K),s.addEventListener("inputsourceschange",de),R.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ge=null,we=null;R.depth&&(we=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=R.stencil?fs:cs,Ge=R.stencil?fr:Wi);let qe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new $n(f.textureWidth,f.textureHeight,{format:Zn,type:pi,depthTexture:new hs(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Le={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,Le),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new $n(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function de(ue){for(let Re=0;Re<ue.removed.length;Re++){let Le=ue.removed[Re],Ge=L.indexOf(Le);Ge>=0&&(L[Ge]=null,I[Ge].disconnect(Le))}for(let Re=0;Re<ue.added.length;Re++){let Le=ue.added[Re],Ge=L.indexOf(Le);if(Ge===-1){for(let qe=0;qe<I.length;qe++)if(qe>=L.length){L.push(Le),Ge=qe;break}else if(L[qe]===null){L[qe]=Le,Ge=qe;break}if(Ge===-1)break}let we=I[Ge];we&&we.connect(Le)}}function le(ue,Re){Re===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Re.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Re=ue.near,Le=ue.far;g.texture!==null&&(g.depthNear>0&&(Re=g.depthNear),g.depthFar>0&&(Le=g.depthFar)),q.near=O.near=U.near=Re,q.far=O.far=U.far=Le,(N!==q.near||Q!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,Q=q.far),q.layers.mask=ue.layers.mask|6,U.layers.mask=q.layers.mask&-5,O.layers.mask=q.layers.mask&-3;let Ge=ue.parent,we=q.cameras;le(q,Ge);for(let qe=0;qe<we.length;qe++)le(we[qe],Ge);q.projectionMatrix.copy(U.projectionMatrix),q.projectionMatrixInverse.copy(U.projectionMatrixInverse),z===null&&ue.isPerspectiveCamera&&(z={camera:ue,fov:ue.fov,zoom:ue.zoom}),me(ue,q,Ge)};function me(ue,Re,Le){Le===null?ue.matrix.copy(Re.matrixWorld):(ue.matrix.copy(Le.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Re.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Re.projectionMatrix),ue.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Hr*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(ue){l=ue,f!==null&&(f.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(ue){return _[ue]};let Me=null;function Ie(ue,Re){if(u=Re.getViewerPose(c||r),y=Re,u!==null){let Le=u.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let Ge=!1;Le.length!==q.cameras.length&&(q.cameras.length=0,Ge=!0);for(let je=0;je<Le.length;je++){let yt=Le[je],ft=null;if(m!==null)ft=m.getViewport(yt);else{let ze=d.getViewSubImage(f,yt);ft=ze.viewport,je===0&&(e.setRenderTargetTextures(A,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(A))}let ve=B[je];ve===void 0&&(ve=new Dn,ve.layers.enable(je),ve.viewport=new dn,B[je]=ve),ve.matrix.fromArray(yt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(yt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ft.x,ft.y,ft.width,ft.height),je===0&&(q.matrix.copy(ve.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Ge===!0&&q.cameras.push(ve)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){d=i.getBinding();let je=d.getDepthInformation(Le[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(we&&we.includes("camera-access")&&h){e.state.unbindTexture(),d=i.getBinding();for(let je=0;je<Le.length;je++){let yt=Le[je].camera;if(yt){let ft=_[yt];ft||(ft=new ka,_[yt]=ft);let ve=d.getCameraImage(yt);ft.sourceTexture=ve}}}}for(let Le=0;Le<I.length;Le++){let Ge=L[Le],we=I[Le];Ge!==null&&we!==void 0&&we.update(Ge,Re,c||r)}Me&&Me(ue,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),y=null}let st=new Cp;st.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){Me=ue},this.dispose=function(){}}},nM=new jt,Op=new It;Op.set(-1,0,0,0,1,0,0,0,1);rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;Oc=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=pi}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=r;let h=m,g=new Set([sc,ic,nc]),_=new Set([pi,Wi,ta,fr,Ql,ec]),R=new Uint32Array(4),v=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},I=null,L=null,S=[],E=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,O=!1,B=null,q=null,N=null,Q=null;this._outputColorSpace=zt;let te=0,K=0,de=null,le=-1,me=null,Me=new dn,Ie=new dn,st=null,ue=new gt(0),Re=0,Le=t.width,Ge=t.height,we=1,qe=null,Rt=null,je=new dn(0,0,Le,Ge),yt=new dn(0,0,Le,Ge),ft=!1,ve=new Is,ze=new Al,Ee=!1,He=!1,We=new jt,Mt=new ee,tt=new dn,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Dt(){return de===null?we:1}let $=i;function qt(C,Y){return t.getContext(C,Y)}let _t,Nt,p,H,j,ce,w,x,F,b,M,D,X,W,G,Z,P,k,V,ne,ae,oe,ye;try{let C={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",he,!1),$===null){let Y="webgl2";if($=qt(Y,C),$===null)throw qt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(C){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ct("WebGLRenderer: "+C.message),C}function Be(){_t=new x_($),_t.init(),ae=new QS($,_t),Nt=new a_($,_t,e,ae),p=new JS($,_t),Nt.reversedDepthBuffer&&f&&p.buffers.depth.setReversed(!0),q=$.createFramebuffer(),N=$.createFramebuffer(),Q=$.createFramebuffer(),H=new S_($),j=new BS,ce=new jS($,_t,p,j,Nt,ae,H),w=new g_(U),x=new vg($),oe=new s_($,x),F=new y_($,x,H,oe),b=new v_($,F,x,oe,H),k=new M_($,Nt,ce),G=new o_(j),M=new US(U,w,_t,Nt,oe,G),D=new iM(U,j),X=new zS,W=new XS(_t),P=new i_(U,w,p,b,y,l),Z=new KS(U,b,Nt),ye=new sM($,H,Nt,p),V=new r_($,_t,H),ne=new __($,_t,H),H.programs=M.programs,U.capabilities=Nt,U.extensions=_t,U.properties=j,U.renderLists=X,U.shadowMap=Z,U.state=p,U.info=H}h!==pi&&(z=new T_(h,t.width,t.height,o,s,a));let Se=new $u(U,$);this.xr=Se,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=_t.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_t.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C!==void 0&&(we=C,this.setSize(Le,Ge,!1))},this.getSize=function(C){return C.set(Le,Ge)},this.setSize=function(C,Y,re=!0){if(Se.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=C,Ge=Y,t.width=Math.floor(C*we),t.height=Math.floor(Y*we),re===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(Le*we,Ge*we).floor()},this.setDrawingBufferSize=function(C,Y,re){Le=C,Ge=Y,we=re,t.width=Math.floor(C*re),t.height=Math.floor(Y*re),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(h===pi){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Me)},this.getViewport=function(C){return C.copy(je)},this.setViewport=function(C,Y,re,J){C.isVector4?je.set(C.x,C.y,C.z,C.w):je.set(C,Y,re,J),p.viewport(Me.copy(je).multiplyScalar(Dt()).round())},this.getScissor=function(C){return C.copy(yt)},this.setScissor=function(C,Y,re,J){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,Y,re,J),p.scissor(Ie.copy(yt).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){p.setScissorTest(ft=C)},this.setOpaqueSort=function(C){qe=C},this.setTransparentSort=function(C){Rt=C},this.getClearColor=function(C){return C.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,re=!0){let J=0;if(C){let se=!1;if(de!==null){let De=de.texture.format;se=g.has(De)}if(se){let De=de.texture.type,Ye=_.has(De),Pe=P.getClearColor(),ke=P.getClearAlpha(),nt=Pe.r,ot=Pe.g,Ot=Pe.b;Ye?(R[0]=nt,R[1]=ot,R[2]=Ot,R[3]=ke,$.clearBufferuiv($.COLOR,0,R)):(v[0]=nt,v[1]=ot,v[2]=Ot,v[3]=ke,$.clearBufferiv($.COLOR,0,v))}else J|=$.COLOR_BUFFER_BIT}Y&&(J|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(J|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&$.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",he,!1),P.dispose(),X.dispose(),W.dispose(),ce.dispose(),j.dispose(),w.dispose(),b.dispose(),F.dispose(),oe.dispose(),ye.dispose(),M.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",T),Se.removeEventListener("sessionend",Ne),Qe.stop()};function fe(C){C.preventDefault(),Tu("WebGLRenderer: Context Lost."),O=!0}function be(){Tu("WebGLRenderer: Context Restored."),O=!1;let C=H.autoReset,Y=Z.enabled,re=Z.autoUpdate,J=Z.needsUpdate,se=Z.type;Be(),H.autoReset=C,Z.enabled=Y,Z.autoUpdate=re,Z.needsUpdate=J,Z.type=se}function he(C){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ge(C){let Y=C.target;Y.removeEventListener("dispose",ge),ie(Y)}function ie(C){_e(C),j.remove(C)}function _e(C){let Y=j.get(C).programs;Y!==void 0&&(Y.forEach(function(re){M.releaseProgram(re)}),C.isShaderMaterial&&M.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,re,J,se,De){Y===null&&(Y=mt);let Ye=se.isMesh&&se.matrixWorld.determinantAffine()<0,Pe=wn(C,Y,re,J,se);p.setMaterial(J,Ye);let ke=re.index,nt=1;if(J.wireframe===!0){if(ke=F.getWireframeAttribute(re),ke===void 0)return;nt=2}let ot=re.drawRange,Ot=re.attributes.position,lt=ot.start*nt,Xt=(ot.start+ot.count)*nt;De!==null&&(lt=Math.max(lt,De.start*nt),Xt=Math.min(Xt,(De.start+De.count)*nt)),ke!==null?(lt=Math.max(lt,0),Xt=Math.min(Xt,ke.count)):Ot!=null&&(lt=Math.max(lt,0),Xt=Math.min(Xt,Ot.count));let Tn=Xt-lt;if(Tn<0||Tn===1/0)return;oe.setup(se,J,Pe,re,ke);let on,ln=V;if(ke!==null&&(on=x.get(ke),ln=ne,ln.setIndex(on)),se.isMesh)J.wireframe===!0?(p.setLineWidth(J.wireframeLinewidth*Dt()),ln.setMode($.LINES)):ln.setMode($.TRIANGLES);else if(se.isLine){let An=J.linewidth;An===void 0&&(An=1),p.setLineWidth(An*Dt()),se.isLineSegments?ln.setMode($.LINES):se.isLineLoop?ln.setMode($.LINE_LOOP):ln.setMode($.LINE_STRIP)}else se.isPoints?ln.setMode($.POINTS):se.isSprite&&ln.setMode($.TRIANGLES);if(se.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ln.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let An=se._multiDrawStarts,ct=se._multiDrawCounts,Cn=se._multiDrawCount,Qt=ke?x.get(ke).bytesPerElement:1,Xi=j.get(J).currentProgram.getUniforms();for(let Ln=0;Ln<Cn;Ln++)Xi.setValue($,"_gl_DrawID",Ln),ln.render(An[Ln]/Qt,ct[Ln])}else if(se.isInstancedMesh)ln.renderInstances(lt,Tn,se.count);else if(re.isInstancedBufferGeometry){let An=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ct=Math.min(re.instanceCount,An);ln.renderInstances(lt,Tn,ct)}else ln.render(lt,Tn)};function pe(C,Y,re,J){B!==null&&C.isNodeMaterial&&B.setObject(J,C),Ee===!0&&G.setState(C,re,!1),C.transparent===!0&&C.side===wi&&C.forceSinglePass===!1?(C.side=si,C.needsUpdate=!0,ut(C,Y,J),C.side=Gi,C.needsUpdate=!0,ut(C,Y,J),C.side=wi):ut(C,Y,J)}this.compile=function(C,Y,re=null){re===null&&(re=C),B!==null&&B.renderStart(C,Y,re),L=W.get(re),L.init(Y),E.push(L),re.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),C!==re&&C.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),L.setupLights(),B!==null&&B.updateLights(L.state.lightsArray),He=this.localClippingEnabled,Ee=G.init(this.clippingPlanes,He),Ee===!0&&G.setGlobalState(this.clippingPlanes,Y),B!==null&&Z.render(L.state.shadowsArray,re,Y);let J=new Set;return C.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let De=se.material;if(De)if(Array.isArray(De))for(let Ye=0;Ye<De.length;Ye++){let Pe=De[Ye];pe(Pe,re,Y,se),J.add(Pe)}else pe(De,re,Y,se),J.add(De)}),L=E.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(C,Y,re=null){let J=this.compile(C,Y,re);return new Promise(se=>{function De(){if(J.forEach(function(Ye){let ke=j.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&J.delete(Ye)}),J.size===0){se(C);return}setTimeout(De,10)}_t.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ae=null;function Oe(C){Ae&&Ae(C)}function T(){Qe.stop()}function Ne(){Qe.start()}let Qe=new Cp;Qe.setAnimationLoop(Oe),typeof self!="undefined"&&Qe.setContext(self),this.setAnimationLoop=function(C){Ae=C,Se.setAnimationLoop(C),C===null?Qe.stop():Qe.start()},Se.addEventListener("sessionstart",T),Se.addEventListener("sessionend",Ne),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(C,Y);let re=Se.enabled===!0&&Se.isPresenting===!0,J=z!==null&&(de===null||re)&&z.begin(U,de);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Y),Y=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,Y,de),L=W.get(C,E.length),L.init(Y),L.state.textureUnits=ce.getTextureUnits(),E.push(L),We.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ze.setFromArrayCamera(Y):ve.setFromProjectionMatrix(We,Ii,Y.reversedDepth),He=this.localClippingEnabled,Ee=G.init(this.clippingPlanes,He),I=X.get(C,S.length),I.init(),S.push(I),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ye=U.xr.getDepthSensingMesh();Ye!==null&&Te(Ye,Y,-1/0,U.sortObjects)}Te(C,Y,0,U.sortObjects),I.finish(),B!==null&&B.updateLights(L.state.lightsArray),U.sortObjects===!0&&I.sort(qe,Rt),vt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,vt&&P.addToRenderList(I,C),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&G.beginShadows();let se=L.state.shadowsArray;if(Z.render(se,C,Y),Ee===!0&&G.endShadows(),(J&&z.hasRenderPass())===!1){let Ye=I.opaque,Pe=I.transmissive;if(L.setupLights(),Y.isArrayCamera){let ke=Y.cameras;if(Pe.length>0)for(let nt=0,ot=ke.length;nt<ot;nt++){let Ot=ke[nt];pt(Ye,Pe,C,Ot)}vt&&P.render(C);for(let nt=0,ot=ke.length;nt<ot;nt++){let Ot=ke[nt];at(I,C,Ot,Ot.viewport)}}else Pe.length>0&&pt(Ye,Pe,C,Y),vt&&P.render(C),at(I,C,Y)}de!==null&&K===0&&(ce.updateMultisampleRenderTarget(de),ce.updateRenderTargetMipmap(de)),J&&z.end(U),C.isScene===!0&&C.onAfterRender(U,C,Y),oe.resetDefaultState(),le=-1,me=null,E.pop(),E.length>0?(L=E[E.length-1],ce.setTextureUnits(L.state.textureUnits),Ee===!0&&G.setGlobalState(U.clippingPlanes,L.state.camera)):L=null,S.pop(),S.length>0?I=S[S.length-1]:I=null,B!==null&&B.renderEnd()};function Te(C,Y,re,J){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){let Ye=Y.isArrayCamera?ze:ve;if(!C.frustumCulled||C.intersectsFrustum(Ye)){J&&tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(We);let Pe=b.update(C),ke=C.material;ke.visible&&I.push(C,Pe,ke,re,tt.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){let Ye=Y.isArrayCamera?ze:ve;if(!C.frustumCulled||C.intersectsFrustum(Ye)){let Pe=b.update(C),ke=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),tt.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),tt.copy(Pe.boundingSphere.center)),tt.applyMatrix4(C.matrixWorld).applyMatrix4(We)),Array.isArray(ke)){let nt=Pe.groups;for(let ot=0,Ot=nt.length;ot<Ot;ot++){let lt=nt[ot],Xt=ke[lt.materialIndex];Xt&&Xt.visible&&I.push(C,Pe,Xt,re,tt.z,lt,Y)}}else ke.visible&&I.push(C,Pe,ke,re,tt.z,null,Y)}}}let De=C.children;for(let Ye=0,Pe=De.length;Ye<Pe;Ye++)Te(De[Ye],Y,re,J)}function at(C,Y,re,J){let{opaque:se,transmissive:De,transparent:Ye}=C;L.setupLightsView(re),Ee===!0&&G.setGlobalState(U.clippingPlanes,re),J&&p.viewport(Me.copy(J)),se.length>0&&kt(se,Y,re),De.length>0&&kt(De,Y,re),Ye.length>0&&kt(Ye,Y,re),p.buffers.depth.setTest(!0),p.buffers.depth.setMask(!0),p.buffers.color.setMask(!0),p.setPolygonOffset(!1)}function pt(C,Y,re,J){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[J.id]===void 0){let lt=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[J.id]=new $n(1,1,{generateMipmaps:!0,type:lt?Vi:pi,minFilter:Ei,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let De=L.state.transmissionRenderTarget[J.id],Ye=J.viewport||Me;De.setSize(Ye.z*U.transmissionResolutionScale,Ye.w*U.transmissionResolutionScale);let Pe=U.getRenderTarget(),ke=U.getActiveCubeFace(),nt=U.getActiveMipmapLevel();U.setRenderTarget(De),U.getClearColor(ue),Re=U.getClearAlpha(),Re<1&&U.setClearColor(16777215,.5),U.clear(),vt&&P.render(re);let ot=U.toneMapping;U.toneMapping=Wn;let Ot=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),L.setupLightsView(J),Ee===!0&&G.setGlobalState(U.clippingPlanes,J),kt(C,re,J),ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De),_t.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Xt=0,Tn=Y.length;Xt<Tn;Xt++){let on=Y[Xt],{object:ln,geometry:An,material:ct,group:Cn}=on;if(ct.side===wi&&ln.layers.test(J.layers)){let Qt=ct.side;ct.side=si,ct.needsUpdate=!0,Kt(ln,re,J,An,ct,Cn),ct.side=Qt,ct.needsUpdate=!0,lt=!0}}lt===!0&&(ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De))}U.setRenderTarget(Pe,ke,nt),U.setClearColor(ue,Re),Ot!==void 0&&(J.viewport=Ot),U.toneMapping=ot}function kt(C,Y,re){let J=Y.isScene===!0?Y.overrideMaterial:null;for(let se=0,De=C.length;se<De;se++){let Ye=C[se],{object:Pe,geometry:ke,group:nt}=Ye,ot=Ye.material;ot.allowOverride===!0&&J!==null&&(ot=J),Pe.layers.test(re.layers)&&Kt(Pe,Y,re,ke,ot,nt)}}function Kt(C,Y,re,J,se,De){B!==null&&se.isNodeMaterial&&B.setObject(C,se),C.onBeforeRender(U,Y,re,J,se,De),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),se.onBeforeRender(U,Y,re,J,C,De),se.transparent===!0&&se.side===wi&&se.forceSinglePass===!1?(se.side=si,se.needsUpdate=!0,U.renderBufferDirect(re,Y,J,se,C,De),se.side=Gi,se.needsUpdate=!0,U.renderBufferDirect(re,Y,J,se,C,De),se.side=wi):U.renderBufferDirect(re,Y,J,se,C,De),C.onAfterRender(U,Y,re,J,se,De)}function Ze(C){let Y=0;for(let re of C)re.texture!==null&&Y++;return Y}function ut(C,Y,re){Y.isScene!==!0&&(Y=mt);let J=j.get(C),se=L.state.lights,De=L.state.shadowsArray,Ye=se.state.version,Pe=M.getParameters(C,se.state,De,Y,re,L.state.lightProbeGridArray),ke=M.getProgramCacheKey(Pe),nt=J.programs;J.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,J.fog=Y.fog;let ot=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;J.envMap=w.get(C.envMap||J.environment,ot),J.envMapRotation=J.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,nt===void 0&&(C.addEventListener("dispose",ge),nt=new Map,J.programs=nt,J.programVariants=new Map);let Ot=nt.get(ke);if(Ot!==void 0){if(J.currentProgram===Ot&&J.lightsStateVersion===Ye)return pn(C,Pe),Ot}else Pe.uniforms=M.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,re,Pe),C.onBeforeCompile(Pe,U),Ot=M.acquireProgram(Pe,ke),nt.set(ke,Ot),J.uniforms=Pe.uniforms;let lt=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(lt.clippingPlanes=G.uniform),pn(C,Pe),J.needsLights=ei(C),J.lightsStateVersion=Ye,J.needsLights&&(lt.ambientLightColor.value=se.state.ambient,lt.lightProbe.value=se.state.probe,lt.sunLights.value=se.state.sun,lt.sunLightShadows.value=se.state.sunShadow,lt.directionalLights.value=se.state.directional,lt.directionalLightShadows.value=se.state.directionalShadow,lt.spotLights.value=se.state.spot,lt.spotLightShadows.value=se.state.spotShadow,lt.rectAreaLights.value=se.state.rectArea,lt.ltc_1.value=se.state.rectAreaLTC1,lt.ltc_2.value=se.state.rectAreaLTC2,lt.pointLights.value=se.state.point,lt.pointLightShadows.value=se.state.pointShadow,lt.hemisphereLights.value=se.state.hemi,lt.sunShadowMatrix.value=se.state.sunShadowMatrix,lt.sunShadowCascade.value=se.state.sunShadowCascade,lt.directionalShadowMatrix.value=se.state.directionalShadowMatrix,lt.spotLightMatrix.value=se.state.spotLightMatrix,lt.spotLightMap.value=se.state.spotLightMap,lt.pointShadowMatrix.value=se.state.pointShadowMatrix),J.numLightProbeGrids=Ze(L.state.lightProbeGridArray),J.currentProgram=Ot,J.uniformsList=null,Ot}function Ht(C,Y,re,J,se){let De=j.get(C),Ye=De.currentProgram.id+","+J+","+se,Pe=De.programVariants.get(Ye);return Pe===void 0?(Pe=ut(C,Y,re),De.programVariants.set(Ye,Pe)):(De.currentProgram=Pe,De.uniformsList=null,De.outputColorSpace=J,De.toneMapping=se),Pe}function Bt(C){if(C.uniformsList===null){let Y=C.currentProgram.getUniforms();C.uniformsList=na.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function pn(C,Y){let re=j.get(C);re.outputColorSpace=Y.outputColorSpace,re.batching=Y.batching,re.batchingColor=Y.batchingColor,re.instancing=Y.instancing,re.instancingColor=Y.instancingColor,re.instancingMorph=Y.instancingMorph,re.skinning=Y.skinning,re.morphTargets=Y.morphTargets,re.morphNormals=Y.morphNormals,re.morphColors=Y.morphColors,re.morphTargetsCount=Y.morphTargetsCount,re.numClippingPlanes=Y.numClippingPlanes,re.numIntersection=Y.numClipIntersection,re.vertexAlphas=Y.vertexAlphas,re.vertexTangents=Y.vertexTangents,re.toneMapping=Y.toneMapping}function wn(C,Y,re,J,se){Y.isScene!==!0&&(Y=mt),ce.resetTextureUnits();let De=Y.fog,Ye=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?Y.environment:null,Pe=de===null?U.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Jt.workingColorSpace,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,nt=w.get(J.envMap||Ye,ke),ot=J.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,Ot=!!re.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),lt=!!re.morphAttributes.position,Xt=!!re.morphAttributes.normal,Tn=!!re.morphAttributes.color,on=Wn;J.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(on=U.toneMapping);let ln=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,An=ln!==void 0?ln.length:0,ct=j.get(J),Cn=L.state.lights;if(Ee===!0&&(He===!0||C!==me)){let nn=C===me&&J.id===le;G.setState(J,C,nn)}let Qt=!1,Xi=!1;J.version===ct.__version?ct.needsLights&&ct.lightsStateVersion!==Cn.state.version||se.isBatchedMesh&&ct.batching===!1||!se.isBatchedMesh&&ct.batching===!0||se.isBatchedMesh&&ct.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&ct.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&ct.instancing===!1||!se.isInstancedMesh&&ct.instancing===!0||se.isSkinnedMesh&&ct.skinning===!1||!se.isSkinnedMesh&&ct.skinning===!0||se.isInstancedMesh&&ct.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&ct.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&ct.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&ct.instancingMorph===!1&&se.morphTexture!==null||ct.envMap!==nt||J.fog===!0&&ct.fog!==De||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==G.numPlanes||ct.numIntersection!==G.numIntersection)||ct.vertexAlphas!==ot||ct.vertexTangents!==Ot||ct.morphTargets!==lt||ct.morphNormals!==Xt||ct.morphColors!==Tn||ct.morphTargetsCount!==An||ct.numLightProbeGrids!==Ze(L.state.lightProbeGridArray)?Qt=!0:(ct.outputColorSpace!==Pe||ct.toneMapping!==on)&&(Xi=!0):(Qt=!0,ct.__version=J.version);let Ln=ct.currentProgram;(Qt===!0||Xi===!0)&&(Ln=Xi===!0?Ht(J,Y,se,Pe,on):ut(J,Y,se),B&&J.isNodeMaterial&&B.onUpdateProgram(J,Ln,ct));let Ni=!1,li=!1,ci=!1,Gt=Ln.getUniforms(),Sn=ct.uniforms;if(p.useProgram(Ln.program)&&(Ni=!0,li=!0,ci=!0),J.id!==le&&(le=J.id,li=!0),Ni||me!==C){p.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue($,"projectionMatrix",C.projectionMatrix),Gt.setValue($,"viewMatrix",C.matrixWorldInverse);let xn=Gt.map.cameraPosition;xn!==void 0&&xn.setValue($,Mt.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&Gt.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Gt.setValue($,"isOrthographic",C.isOrthographicCamera===!0),me!==C&&(me=C,li=!0,ci=!0)}if(ct.needsLights&&(Cn.state.sunShadowMap.length>0&&Gt.setValue($,"sunShadowMap",Cn.state.sunShadowMap,ce),Cn.state.directionalShadowMap.length>0&&Gt.setValue($,"directionalShadowMap",Cn.state.directionalShadowMap,ce),Cn.state.spotShadowMap.length>0&&Gt.setValue($,"spotShadowMap",Cn.state.spotShadowMap,ce),Cn.state.pointShadowMap.length>0&&Gt.setValue($,"pointShadowMap",Cn.state.pointShadowMap,ce)),se.isSkinnedMesh){Gt.setOptional($,se,"bindMatrix"),Gt.setOptional($,se,"bindMatrixInverse");let nn=se.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Gt.setValue($,"boneTexture",nn.boneTexture,ce))}se.isBatchedMesh&&(Gt.setOptional($,se,"batchingTexture"),Gt.setValue($,"batchingTexture",se._matricesTexture,ce),Gt.setOptional($,se,"batchingIdTexture"),Gt.setValue($,"batchingIdTexture",se._indirectTexture,ce),Gt.setOptional($,se,"batchingColorTexture"),se._colorsTexture!==null&&Gt.setValue($,"batchingColorTexture",se._colorsTexture,ce));let hi=re.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&k.update(se,re,Ln),(li||ct.receiveShadow!==se.receiveShadow)&&(ct.receiveShadow=se.receiveShadow,Gt.setValue($,"receiveShadow",se.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&Y.environment!==null&&(Sn.envMapIntensity.value=Y.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=aM()),li){if(Gt.setValue($,"toneMappingExposure",U.toneMappingExposure),ct.needsLights&&Qn(Sn,ci),De&&J.fog===!0&&D.refreshFogUniforms(Sn,De),D.refreshMaterialUniforms(Sn,J,we,Ge,L.state.transmissionRenderTarget[C.id]),ct.needsLights&&ct.numLightProbeGrids>0){let nn=A,xn=0;for(let Ci of L.state.lightProbeGridArray)Ci.texture!==null&&(nn.textures[xn]=Ci.texture,nn.min[xn]=Ci.boundingBox.min,nn.max[xn]=Ci.boundingBox.max,nn.resolution[xn]=Ci.resolution,xn++);for(let Ci in nn)nn[Ci].length=xn;Sn.probesSH.value=nn.textures,Sn.probesMin.value=nn.min,Sn.probesMax.value=nn.max,Sn.probesResolution.value=nn.resolution}na.upload($,Bt(ct),Sn,ce)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(na.upload($,Bt(ct),Sn,ce),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Gt.setValue($,"center",se.center),Gt.setValue($,"modelViewMatrix",se.modelViewMatrix),Gt.setValue($,"normalMatrix",se.normalMatrix),Gt.setValue($,"modelMatrix",se.matrixWorld),J.uniformsGroups!==void 0){let nn=J.uniformsGroups;for(let xn=0,Ci=nn.length;xn<Ci;xn++){let ha=nn[xn];ye.update(ha,Ln),ye.bind(ha,Ln)}}return Ln}function Qn(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function ei(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(C,Y,re){let J=j.get(C);J.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=Y,j.get(C.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:re,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){let re=j.get(C);re.__webglFramebuffer=Y,re.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,re=0){de=C,te=Y,K=re;let J=null,se=!1,De=!1;if(C){let Pe=j.get(C);if(Pe.__useDefaultFramebuffer!==void 0){p.bindFramebuffer($.FRAMEBUFFER,Pe.__webglFramebuffer),Me.copy(C.viewport),Ie.copy(C.scissor),st=C.scissorTest,p.viewport(Me),p.scissor(Ie),p.setScissorTest(st),le=-1;return}else if(Pe.__webglFramebuffer===void 0)ce.setupRenderTarget(C);else if(Pe.__hasExternalTextures)ce.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ot=C.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&j.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(C)}}let ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(De=!0);let nt=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[Y])?J=nt[Y][re]:J=nt[Y],se=!0):C.samples>0&&ce.useMultisampledRTT(C)===!1?J=j.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[re]:J=nt,Me.copy(C.viewport),Ie.copy(C.scissor),st=C.scissorTest}else Me.copy(je).multiplyScalar(we).floor(),Ie.copy(yt).multiplyScalar(we).floor(),st=ft;if(re!==0&&(J=q),p.bindFramebuffer($.FRAMEBUFFER,J)&&p.drawBuffers(C,J),p.viewport(Me),p.scissor(Ie),p.setScissorTest(st),se){let Pe=j.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Pe.__webglTexture,re)}else if(De){let Pe=Y;for(let ke=0;ke<C.textures.length;ke++){let nt=j.get(C.textures[ke]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ke,nt.__webglTexture,re,Pe)}}else if(C!==null&&re!==0){let Pe=j.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Pe.__webglTexture,re)}le=-1};function Vn(C){let Y=j.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=Nt.textureFormatReadable(C.format),Y.__typeReadable=Nt.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,re,J,se,De,Ye,Pe=0){if(!(C&&C.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){p.bindFramebuffer($.FRAMEBUFFER,ke);try{let nt=C.textures[Pe],ot=nt.format,Ot=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe);let lt=Vn(nt);if(lt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-J&&re>=0&&re<=C.height-se&&$.readPixels(Y,re,J,se,ae.convert(ot),ae.convert(Ot),De)}finally{let nt=de!==null?j.get(de).__webglFramebuffer:null;p.bindFramebuffer($.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(C,Y,re,J,se,De,Ye,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(Y>=0&&Y<=C.width-J&&re>=0&&re<=C.height-se){p.bindFramebuffer($.FRAMEBUFFER,ke);let nt=C.textures[Pe],ot=nt.format,Ot=nt.type;C.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Pe);let lt=Vn(nt);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Xt),$.bufferData($.PIXEL_PACK_BUFFER,De.byteLength,$.STREAM_READ),$.readPixels(Y,re,J,se,ae.convert(ot),ae.convert(Ot),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Tn=de!==null?j.get(de).__webglFramebuffer:null;p.bindFramebuffer($.FRAMEBUFFER,Tn);let on=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Zf($,on,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Xt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,De),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Xt),$.deleteSync(on),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,re=0){let J=Math.pow(2,-re),se=Math.floor(C.image.width*J),De=Math.floor(C.image.height*J),Ye=Y!==null?Y.x:0,Pe=Y!==null?Y.y:0;ce.setTexture2D(C,0),$.copyTexSubImage2D($.TEXTURE_2D,re,0,0,Ye,Pe,se,De),p.unbindTexture()},this.copyTextureToTexture=function(C,Y,re=null,J=null,se=0,De=0){let Ye,Pe,ke,nt,ot,Ot,lt,Xt,Tn,on=C.isCompressedTexture?C.mipmaps[De]:C.image;if(re!==null)Ye=re.max.x-re.min.x,Pe=re.max.y-re.min.y,ke=re.isBox3?re.max.z-re.min.z:1,nt=re.min.x,ot=re.min.y,Ot=re.isBox3?re.min.z:0;else{let Gt=Math.pow(2,-se);Ye=Math.floor(on.width*Gt),Pe=Math.floor(on.height*Gt),C.isDataArrayTexture?ke=on.depth:C.isData3DTexture?ke=Math.floor(on.depth*Gt):ke=1,nt=0,ot=0,Ot=0}J!==null?(lt=J.x,Xt=J.y,Tn=J.z):(lt=0,Xt=0,Tn=0);let ln=ae.convert(Y.format),An=ae.convert(Y.type),ct;Y.isData3DTexture?(ce.setTexture3D(Y,0),ct=$.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ce.setTexture2DArray(Y,0),ct=$.TEXTURE_2D_ARRAY):(ce.setTexture2D(Y,0),ct=$.TEXTURE_2D),p.activeTexture($.TEXTURE0),p.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Y.flipY),p.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),p.pixelStorei($.UNPACK_ALIGNMENT,Y.unpackAlignment);let Cn=p.getParameter($.UNPACK_ROW_LENGTH),Qt=p.getParameter($.UNPACK_IMAGE_HEIGHT),Xi=p.getParameter($.UNPACK_SKIP_PIXELS),Ln=p.getParameter($.UNPACK_SKIP_ROWS),Ni=p.getParameter($.UNPACK_SKIP_IMAGES);p.pixelStorei($.UNPACK_ROW_LENGTH,on.width),p.pixelStorei($.UNPACK_IMAGE_HEIGHT,on.height),p.pixelStorei($.UNPACK_SKIP_PIXELS,nt),p.pixelStorei($.UNPACK_SKIP_ROWS,ot),p.pixelStorei($.UNPACK_SKIP_IMAGES,Ot);let li=C.isDataArrayTexture||C.isData3DTexture,ci=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){let Gt=j.get(C),Sn=j.get(Y),hi=j.get(Gt.__renderTarget),nn=j.get(Sn.__renderTarget);p.bindFramebuffer($.READ_FRAMEBUFFER,hi.__webglFramebuffer),p.bindFramebuffer($.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let xn=0;xn<ke;xn++)li&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,j.get(C).__webglTexture,se,Ot+xn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,j.get(Y).__webglTexture,De,Tn+xn)),$.blitFramebuffer(nt,ot,nt+Ye,ot+Pe,lt,Xt,lt+Ye,Xt+Pe,$.DEPTH_BUFFER_BIT,$.NEAREST);p.bindFramebuffer($.READ_FRAMEBUFFER,null),p.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(se!==0||C.isRenderTargetTexture||j.has(C)){let Gt=j.get(C),Sn=j.get(Y);p.bindFramebuffer($.READ_FRAMEBUFFER,N),p.bindFramebuffer($.DRAW_FRAMEBUFFER,Q);for(let hi=0;hi<ke;hi++)li?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Gt.__webglTexture,se,Ot+hi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Gt.__webglTexture,se),ci?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Sn.__webglTexture,De,Tn+hi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Sn.__webglTexture,De),se!==0?$.blitFramebuffer(nt,ot,nt+Ye,ot+Pe,lt,Xt,lt+Ye,Xt+Pe,$.COLOR_BUFFER_BIT,$.NEAREST):ci?$.copyTexSubImage3D(ct,De,lt,Xt,Tn+hi,nt,ot,Ye,Pe):$.copyTexSubImage2D(ct,De,lt,Xt,nt,ot,Ye,Pe);p.bindFramebuffer($.READ_FRAMEBUFFER,null),p.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ci?C.isDataTexture||C.isData3DTexture?$.texSubImage3D(ct,De,lt,Xt,Tn,Ye,Pe,ke,ln,An,on.data):Y.isCompressedArrayTexture?$.compressedTexSubImage3D(ct,De,lt,Xt,Tn,Ye,Pe,ke,ln,on.data):$.texSubImage3D(ct,De,lt,Xt,Tn,Ye,Pe,ke,ln,An,on):C.isDataTexture?$.texSubImage2D($.TEXTURE_2D,De,lt,Xt,Ye,Pe,ln,An,on.data):C.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,De,lt,Xt,on.width,on.height,ln,on.data):$.texSubImage2D($.TEXTURE_2D,De,lt,Xt,Ye,Pe,ln,An,on);p.pixelStorei($.UNPACK_ROW_LENGTH,Cn),p.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qt),p.pixelStorei($.UNPACK_SKIP_PIXELS,Xi),p.pixelStorei($.UNPACK_SKIP_ROWS,Ln),p.pixelStorei($.UNPACK_SKIP_IMAGES,Ni),De===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&$.generateMipmap(ct),p.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ce.setTextureCube(C,0):C.isData3DTexture?ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ce.setTexture2DArray(C,0):ce.setTexture2D(C,0),p.unbindTexture()},this.resetState=function(){te=0,K=0,de=null,p.reset(),oe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}}});function zp(){return Bs||(Bs=document.getElementById("game-canvas"),Bs||(Bs=document.createElement("canvas"),Bs.id="game-canvas",document.body.appendChild(Bs)),Bs)}function an(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Zu(){let n=Math.max(300,window.innerWidth||907),e=Math.max(300,window.innerHeight||510),i=n/e>.72,s=i?Math.max(34,Math.min(50,Math.round(e*.068))):Math.max(44,Math.min(56,Math.round(e*.064))),a=Math.max(4,Math.round(s*.14));return{width:n,height:e,topSafeInset:s,bottomSafeInset:0,notchBottom:0,headerRowTop:a,headerRowBottom:Math.max(a+24,s-a-2),menuButton:null,isDevTools:!1,isDesktopFrame:i,dpr:Math.min(Math.max(window.devicePixelRatio||1.5,1),2)}}function Ku(n,e,t=9/16,i=0,s=0){let a=Math.max(1,n),r=Math.max(0,Math.min(Math.floor(e*.14),Math.floor(i||0))),o=Math.max(0,Math.min(Math.floor(e*.06),Math.floor(s||0))),l=Math.max(1,e-r-o),c=a/l;if(c>=.42&&c<=.72)return{x:0,y:r,width:a,height:l,topSafeInset:r,bottomSafeInset:o,aspect:c,isFullscreenPortrait:!0};let u=a,d=l;if(c>.72){let y=Math.max(t,.5625);d=l,u=Math.round(d*y)}else u=a,d=Math.round(u/.42);let f=Math.floor((a-u)*.5),m=r+Math.floor((l-d)*.5);return{x:f,y:m,width:u,height:d,topSafeInset:r,bottomSafeInset:o,aspect:u/Math.max(1,d),isFullscreenPortrait:!1}}function po(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=s=>t(s||new Error(`Image load failed: ${n}`)),i.src=n})}function Jn(n,{srgb:e=!0,mipmaps:t=!0,anisotropy:i=16}={}){let s=new Hn;s.colorSpace=e?zt:gi,s.generateMipmaps=t,s.minFilter=t?Ei:Et,s.magFilter=Et,s.anisotropy=i;let a=po(n).then(r=>(s.image=r,s.needsUpdate=!0,s));return{texture:s,ready:a}}function kp(n,e,t){let i=(s,a)=>{let r=e(),o=(s-r.x)/Math.max(1,r.width),l=(a-r.y)/Math.max(1,r.height);return{clientX:s,clientY:a,u:o,v:l,inBounds:o>=0&&o<=1&&l>=0&&l<=1,ndcX:o*2-1,ndcY:-(l*2-1)}};n.addEventListener("contextmenu",s=>{s.preventDefault()}),n.addEventListener("pointerdown",s=>{var r,o;if(s.button===2){s.preventDefault(),(r=t.onRightClick)==null||r.call(t);return}let a=n.getBoundingClientRect();(o=t.onDown)==null||o.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointermove",s=>{var r;let a=n.getBoundingClientRect();(r=t.onMove)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointerup",s=>{var r;let a=n.getBoundingClientRect();(r=t.onUp)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointercancel",()=>{var s;(s=t.onUp)==null||s.call(t,{u:-1,v:-1,inBounds:!1,ndcX:0,ndcY:0},-1)})}function Hp(n,e=null){try{let t=window.localStorage.getItem(n);return t?JSON.parse(t):e}catch(t){return e}}function Hc(n,e){try{window.localStorage.setItem(n,JSON.stringify(e))}catch(t){}}function Gp(n,e){document.addEventListener("visibilitychange",()=>{document.hidden?n==null||n():e==null||e()}),window.addEventListener("beforeunload",()=>n==null?void 0:n()),window.addEventListener("pagehide",()=>n==null?void 0:n())}function Wp(n=0,e="Apprentice"){let t=Math.max(0,Math.floor(n||0)),i=t>0?`I reached [${e}] with ${t.toLocaleString()} points in Magic Coin Pusher!`:"Playing Magic Coin Pusher \u2014 3D physics arcade pusher!";try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return navigator.clipboard.writeText(i).catch(()=>{}),!0}catch(s){}return!1}var Bs,Os=ni(()=>{Qi();Bs=null});function ms(){let n=typeof window!="undefined"&&typeof window.__OVERSEAS_TARGET__=="string"?window.__OVERSEAS_TARGET__.toLowerCase().trim():"";if(Vp.includes(n)&&n!=="web")return n;if(typeof window!="undefined"){if(window.CrazyGames&&window.CrazyGames.SDK)return"crazygames";if(window.bridge&&window.bridge.advertisement)return"playgama";if(window.Telegram&&window.Telegram.WebApp&&window.Adsgram)return"telegram";if(window.GamePix&&typeof window.GamePix.loaded=="function")return"gamepix";if(window.kongregateAPI&&typeof window.kongregateAPI.loadAPI=="function")return"kongregate";if(window.gdsdk&&typeof window.gdsdk.showAd=="function")return"gamedistribution";if(window.sdk&&typeof window.sdk.showBanner=="function")return"gamemonetize"}return Vp.includes(n)?n:"web"}function jp(){var e,t,i,s,a;if($p||typeof window=="undefined")return;let n=window.Telegram&&window.Telegram.WebApp;if(n){$p=!0;try{(e=n.ready)==null||e.call(n)}catch(r){}try{(t=n.expand)==null||t.call(n)}catch(r){}try{(i=n.disableVerticalSwipes)==null||i.call(n)}catch(r){}try{(s=n.setHeaderColor)==null||s.call(n,"#120409"),(a=n.setBackgroundColor)==null||a.call(n,"#0b0306")}catch(r){}}}function ed(){if(mo||typeof window=="undefined")return mo;let n=typeof window.__ADSGRAM_BLOCK_ID__=="string"?window.__ADSGRAM_BLOCK_ID__.trim():String(window.__ADSGRAM_BLOCK_ID__||"").trim();if(!n)return null;if(window.Adsgram&&typeof window.Adsgram.init=="function")try{mo=window.Adsgram.init({blockId:n})}catch(e){mo=null}return mo}function go(){if(!(qp||typeof window=="undefined")&&window.GamePix&&typeof window.GamePix.loaded=="function"){qp=!0;try{Promise.resolve(window.GamePix.loaded()).catch(()=>{})}catch(n){}}}function es(){var n;if(!Hs){Hs=!0,yo();try{(n=gr.onAdBegin)==null||n.call(gr)}catch(e){}}}function Mn(){var n;if(Hs){Hs=!1;try{(n=gr.onAdEnd)==null||n.call(gr)}catch(e){}}}function Jp(){zs=Date.now()}function oM(){typeof window!="undefined"&&(window.__ON_GD_EVENT__=n=>{var t,i,s,a;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")es();else if(e==="SDK_REWARDED_WATCH_COMPLETE")Pn&&Pn.type==="rewarded"&&(Pn.rewardGranted=!0);else if((e==="SDK_GAME_START"||e==="AD_ERROR")&&(Mn(),Pn)){let r=Pn;Pn=null,e==="AD_ERROR"?(t=r.onError)==null||t.call(r,"No ad available right now. Please try again shortly."):r.type==="rewarded"?r.rewardGranted?(i=r.onComplete)==null||i.call(r):(s=r.onCancel)==null||s.call(r,"Watch the full video to claim your bonus coins."):(a=r.onComplete)==null||a.call(r)}},window.__ON_GM_EVENT__=n=>{var t;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")es();else if(e==="SDK_GAME_START"&&(Mn(),Pn)){let i=Pn;Pn=null,(t=i.onComplete)==null||t.call(i)}})}function Qp({onAdBegin:n,onAdEnd:e}={}){gr={onAdBegin:n||null,onAdEnd:e||null}}function ts(){let n=In||ms();return{target:n,label:{crazygames:"CrazyGames",playgama:"Playgama",gamemonetize:"GameMonetize",gamedistribution:"GameDistribution",gamepix:"GamePix",kongregate:"Kongregate",gameflare:"GameFlare",portal:"Web Portal",telegram:"Telegram Mini App",web:"Web Arcade"}[n]||"Web Arcade",ready:ks,hasRealAds:Xp.has(n),hasRewardedAd:Xp.has(n),isInstantBonusTarget:Qu.has(n)}}function e0(){return Gc||(oM(),In=ms(),Gc=(async()=>{var n,e,t,i,s,a,r,o,l;try{if(In==="crazygames"&&((e=(n=window.CrazyGames)==null?void 0:n.SDK)!=null&&e.init)){if(await window.CrazyGames.SDK.init(),ks=!0,!ra&&!ju&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.game)!=null&&s.loadingStart)){ra=!0;try{window.CrazyGames.SDK.game.loadingStart()}catch(c){}}return!0}if(In==="playgama"&&((a=window.bridge)!=null&&a.initialize)){await window.bridge.initialize({configFilePath:"./playgama-bridge-config.json"});try{(o=(r=window.bridge.platform)==null?void 0:r.sendMessage)==null||o.call(r,"game_ready")}catch(c){}return ks=!0,!0}return In==="kongregate"&&((l=window.kongregateAPI)!=null&&l.loadAPI)?(await new Promise(c=>{let u=!1,d=()=>{u||(u=!0,c())},f=setTimeout(d,2500);try{window.kongregateAPI.loadAPI(()=>{clearTimeout(f);try{Ju=window.kongregateAPI.getAPI(),window.kongregate=Ju}catch(m){}d()})}catch(m){clearTimeout(f),d()}}),ks=!0,!0):In==="telegram"?(jp(),ed(),ks=!0,!0):(ks=!0,!0)}catch(c){return ks=!1,!1}})(),Gc)}function t0(){var n,e,t;try{(In||ms())==="crazygames"&&ks&&!ra&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStart)&&(ra=!0,window.CrazyGames.SDK.game.loadingStart())}catch(i){}}function n0(){var n,e,t,i,s,a;try{let r=In||ms();r==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStop)?(!ra&&((a=(s=(i=window.CrazyGames)==null?void 0:i.SDK)==null?void 0:s.game)!=null&&a.loadingStart)&&(ra=!0,window.CrazyGames.SDK.game.loadingStart()),ju||(ju=!0,window.CrazyGames.SDK.game.loadingStop())):r==="gamepix"?go():r==="telegram"&&(jp(),ed())}catch(r){}}function xo(){var n,e,t,i,s;if(!(Wc||Hs)){Wc=!0;try{In==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStart)?window.CrazyGames.SDK.game.gameplayStart():In==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_started")}catch(a){}}}function yo(){var n,e,t,i,s;if(Wc){Wc=!1;try{In==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStop)?window.CrazyGames.SDK.game.gameplayStop():In==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_stopped")}catch(a){}}}function Gs(){var e,t,i,s,a,r,o,l;let n=Date.now();if(!(n-Yp<8e3)){Yp=n;try{In==="crazygames"&&((i=(t=(e=window.CrazyGames)==null?void 0:e.SDK)==null?void 0:t.game)!=null&&i.happytime)?window.CrazyGames.SDK.game.happytime():In==="gamepix"&&((s=window.GamePix)!=null&&s.happyMoment)?(go(),window.GamePix.happyMoment()):In==="telegram"&&((l=(o=(r=(a=window.Telegram)==null?void 0:a.WebApp)==null?void 0:r.HapticFeedback)==null?void 0:o.notificationOccurred)==null||l.call(o,"success"))}catch(c){}}}function i0(n){var s,a,r;let e=Math.max(0,Math.floor(Number(n)||0)),t=Date.now();if(e<=Zp||t-Kp<8e3)return;Zp=e,Kp=t;let i=In||ms();try{if(i==="gamepix"&&((s=window.GamePix)!=null&&s.updateScore))go(),window.GamePix.updateScore(e);else if(i==="kongregate"){let o=Ju||window.kongregate;(r=(a=o==null?void 0:o.stats)==null?void 0:a.submit)==null||r.call(a,"Score",e)}}catch(o){}}function s0({onSimProgress:n,onComplete:e,onCancel:t,onError:i}={}){var c,u,d,f,m,y,h,g,_,R;if(Hs){i==null||i("An ad is already in progress.");return}let s=In||ms();if(s==="crazygames"&&((d=(u=(c=window.CrazyGames)==null?void 0:c.SDK)==null?void 0:u.ad)!=null&&d.requestAd))try{window.CrazyGames.SDK.ad.requestAd("rewarded",{adStarted:()=>{es()},adFinished:()=>{Mn(),Jp(),e==null||e()},adError:v=>{Mn();let A=v&&typeof v=="object"?v.code||v.message:String(v||""),I=String(A).toLowerCase().includes("adblock")?"Ad blocker detected. Disable it to earn free coins.":"No rewarded video available right now. Try again shortly.";i==null||i(I)}});return}catch(v){Mn(),i==null||i("Failed to start rewarded video.");return}if(s==="playgama"&&((m=(f=window.bridge)==null?void 0:f.advertisement)!=null&&m.showRewarded))try{let v=!1,A=!1,I=()=>{var S,E;if(!A){A=!0;try{(E=(S=window.bridge.advertisement).off)==null||E.call(S,"rewarded_state_changed",L)}catch(z){}}},L=S=>{let E=String(S||"").toLowerCase();E==="opened"?es():E==="rewarded"?v=!0:E==="closed"?(I(),Mn(),v?(Jp(),e==null||e()):t==null||t("Watch the full video to claim your bonus coins.")):E==="failed"&&(I(),Mn(),i==null||i("No rewarded video available right now. Try again shortly."))};(h=(y=window.bridge.advertisement).on)==null||h.call(y,"rewarded_state_changed",L),window.bridge.advertisement.showRewarded();return}catch(v){Mn(),i==null||i("Failed to start rewarded video.");return}if(s==="gamedistribution"&&((g=window.gdsdk)!=null&&g.showAd)){Pn={type:"rewarded",rewardGranted:!1,onComplete:e,onCancel:t,onError:i};try{let v=window.gdsdk.showAd("rewarded");v&&typeof v.catch=="function"&&v.catch(()=>{Pn&&(Pn=null,Mn(),i==null||i("No rewarded video available right now."))});return}catch(v){Pn=null,Mn(),i==null||i("Failed to start rewarded video.");return}}if(s==="gamemonetize"&&((_=window.sdk)!=null&&_.showBanner)){Pn={type:"rewarded",rewardGranted:!0,onComplete:e,onCancel:t,onError:i};try{window.sdk.showBanner(),setTimeout(()=>{var v;if(Pn&&!Hs){let A=Pn;Pn=null,(v=A.onComplete)==null||v.call(A)}},2200);return}catch(v){Pn=null,Mn(),i==null||i("Failed to start video ad.");return}}if(s==="gamepix"&&((R=window.GamePix)!=null&&R.rewardAd)){go(),es();try{Promise.resolve(window.GamePix.rewardAd()).then(v=>{Mn(),v&&v.success?e==null||e():t==null||t("Watch the full video to claim your bonus coins.")}).catch(()=>{Mn(),i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(v){Mn(),i==null||i("Failed to start rewarded video.");return}}if(s==="telegram"){let v=ed();if(!v||typeof v.show!="function"){i==null||i("Rewarded video is unavailable right now. Open inside Telegram and try again.");return}es();try{Promise.resolve(v.show()).then(()=>{Mn(),e==null||e()}).catch(A=>{Mn(),A&&A.done===!1&&A.error===!1?t==null||t("Watch the full video to claim your bonus coins."):i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(A){Mn(),i==null||i("Failed to start rewarded video.");return}}let a=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("sim_ad")==="1";if(Qu.has(s)&&!a){setTimeout(()=>{e==null||e()},180);return}if(!(s==="web"||a)){i==null||i("Rewarded video is unavailable right now. Please try again shortly.");return}es();let o=3;n==null||n(o);let l=setInterval(()=>{o-=1,o>0?n==null||n(o):(clearInterval(l),n==null||n(0),Mn(),e==null||e())},1e3)}function r0({minCooldownMs:n=9e4}={}){var s,a,r,o,l,c,u,d,f,m;if(Hs)return!1;let e=In||ms();if(e==="web"||e==="telegram"||Qu.has(e))return!1;let t=Date.now(),i=e==="playgama"?Math.min(n,15e3):n;if(zs>0&&t-zs<i)return!1;try{if(e==="crazygames"&&((r=(a=(s=window.CrazyGames)==null?void 0:s.SDK)==null?void 0:a.ad)!=null&&r.requestAd))return zs=t,window.CrazyGames.SDK.ad.requestAd("midgame",{adStarted:()=>es(),adFinished:()=>Mn(),adError:()=>Mn()}),!0;if(e==="playgama"&&((l=(o=window.bridge)==null?void 0:o.advertisement)!=null&&l.showInterstitial)){if(window.bridge.advertisement.isInterstitialSupported===!1)return!1;zs=t;let y=!1,h=()=>{var _,R;if(!y){y=!0;try{(R=(_=window.bridge.advertisement).off)==null||R.call(_,"interstitial_state_changed",g)}catch(v){}}},g=_=>{let R=String(_||"").toLowerCase();R==="opened"?es():(R==="closed"||R==="failed")&&(h(),Mn())};return(u=(c=window.bridge.advertisement).on)==null||u.call(c,"interstitial_state_changed",g),window.bridge.advertisement.showInterstitial(),!0}if(e==="gamedistribution"&&((d=window.gdsdk)!=null&&d.showAd))return zs=t,Pn={type:"midgame",rewardGranted:!1},window.gdsdk.showAd("interstitial"),!0;if(e==="gamemonetize"&&((f=window.sdk)!=null&&f.showBanner))return zs=t,Pn={type:"midgame",rewardGranted:!1},window.sdk.showBanner(),!0;if(e==="gamepix"&&((m=window.GamePix)!=null&&m.interstitialAd))return zs=t,go(),es(),Promise.resolve(window.GamePix.interstitialAd()).then(()=>Mn()).catch(()=>Mn()),!0}catch(y){Mn()}return!1}async function a0(n){var t,i,s,a,r,o,l,c,u,d;let e=In||ms();try{if(e==="crazygames"&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.data)!=null&&s.getItem)){let f=window.CrazyGames.SDK.data.getItem(n);if(f&&typeof f=="string")return JSON.parse(f)}if(e==="playgama"&&((r=(a=window.bridge)==null?void 0:a.storage)!=null&&r.get)){let f=await window.bridge.storage.get(n);if(typeof f=="string"&&f)return JSON.parse(f);if(f&&typeof f=="object")return f}if(e==="telegram"&&((l=(o=window.Telegram)==null?void 0:o.WebApp)!=null&&l.initData)&&((d=(u=(c=window.Telegram)==null?void 0:c.WebApp)==null?void 0:u.CloudStorage)!=null&&d.getItem)){let f=await new Promise(m=>{try{window.Telegram.WebApp.CloudStorage.getItem(n,(y,h)=>m(y?null:h))}catch(y){m(null)}});if(typeof f=="string"&&f)return JSON.parse(f)}}catch(f){}return null}async function o0(n,e){var s,a,r,o,l,c,u,d,f,m;let t=In||ms(),i=JSON.stringify(e);try{if(t==="crazygames"&&((r=(a=(s=window.CrazyGames)==null?void 0:s.SDK)==null?void 0:a.data)!=null&&r.setItem))return window.CrazyGames.SDK.data.setItem(n,i),!0;if(t==="playgama"&&((l=(o=window.bridge)==null?void 0:o.storage)!=null&&l.set))return await window.bridge.storage.set(n,i),!0;if(t==="telegram"&&((u=(c=window.Telegram)==null?void 0:c.WebApp)!=null&&u.initData)&&((m=(f=(d=window.Telegram)==null?void 0:d.WebApp)==null?void 0:f.CloudStorage)!=null&&m.setItem))return await new Promise(y=>{try{window.Telegram.WebApp.CloudStorage.setItem(n,i,(h,g)=>y(!h&&g!==!1))}catch(h){y(!1)}})}catch(y){}return!1}var Vp,Xp,Qu,In,ks,Gc,Wc,Hs,zs,Yp,qp,Ju,mo,$p,Zp,Kp,ra,ju,gr,Pn,_o=ni(()=>{Vp=["crazygames","playgama","gamemonetize","gamedistribution","gamepix","kongregate","gameflare","portal","telegram","web"],Xp=new Set(["crazygames","playgama","gamemonetize","gamedistribution","gamepix","telegram"]),Qu=new Set(["kongregate","gameflare","portal"]),In="",ks=!1,Gc=null,Wc=!1,Hs=!1,zs=0,Yp=0,qp=!1,Ju=null,mo=null,$p=!1,Zp=-1,Kp=0,ra=!1,ju=!1,gr={onAdBegin:null,onAdEnd:null},Pn=null});var fn,So,lM,td,it,nd=ni(()=>{fn="assets/audio/",So={normal:`${fn}bgm_normal.mp3`,minigame:`${fn}bgm_minigame.mp3`,jackpot:`${fn}bgm_jackpot.mp3`},lM={button:`${fn}button.mp3`,insert_0:`${fn}insert_0.mp3`,insert_1:`${fn}insert_1.mp3`,pin_0:`${fn}pin_0.mp3`,pin_1:`${fn}pin_1.mp3`,pin_2:`${fn}pin_2.mp3`,landSteel_0:`${fn}land_steel_0.mp3`,landSteel_1:`${fn}land_steel_1.mp3`,landPile_0:`${fn}land_pile_0.mp3`,landPile_1:`${fn}land_pile_1.mp3`,bounce:`${fn}bounce.mp3`,rustle:`${fn}rustle.mp3`,pitEmpty:`${fn}pit_empty.mp3`,pitPile:`${fn}pit_pile.mp3`,sweep:`${fn}sweep.mp3`,cursorHit:`${fn}cursor_hit.mp3`,bonusTrigger:`${fn}bonus_trigger.mp3`,reelStop:`${fn}reel_stop.mp3`,winSmall:`${fn}win_small.mp3`,winJackpot:`${fn}win_jackpot.mp3`,maryTick:`${fn}mary_tick.mp3`,maryOut:`${fn}mary_out.mp3`,stackStep:`${fn}stack_step.mp3`,hatBig:`${fn}hat_big.mp3`,rankUp:`${fn}rank_up.mp3`},td=class{constructor(){this.muted=!1,this.adMuted=!1,this.bgmEnabled=!0,this.sfxEnabled=!0,this.paused=!1,this.initialized=!1,this.unlocked=!1,this.bgmMood="normal",this.bgmDucked=!1,this.bgmWanted=!1,this.activeBgmSrc="",this.bgmPlaying=!1,this.bgmPlayer=null,this.sfxPool=[],this.sfxCursor=0,this.lastVariant=new Map,this.lastError="",this.lastPinTs=0,this.lastLandTs=0,this.lastBounceTs=0,this.lastPitTs=0,this.lastRustleTs=0,this.lastTickTs=0}createAudioEl(e=!1){if(typeof Audio!="function")return null;let t=new Audio;return t.loop=e,t.preload="auto",t}preload(){if(!this.initialized){this.initialized=!0;try{this.bgmPlayer=this.createAudioEl(!0),this.bgmPlayer&&(this.bgmPlayer.src=So.normal,this.activeBgmSrc=So.normal,this.bgmPlayer.volume=this.getTargetBgmVolume());for(let e=0;e<12;e++){let t=this.createAudioEl(!1);t&&this.sfxPool.push(t)}}catch(e){this.lastError=String(e||"init_err")}}}ensureContext(){return this.initialized||this.preload(),this.unlocked=!0,this.bgmPlayer}isSilenced(){return this.muted||this.adMuted||this.paused}getTargetBgmVolume(){return this.isSilenced()||!this.bgmEnabled?0:this.bgmDucked?.14:this.bgmMood==="jackpot"?.38:this.bgmMood==="minigame"?.32:.26}syncBgmVolume(){if(this.bgmPlayer)try{this.bgmPlayer.volume=this.getTargetBgmVolume()}catch(e){}}stopAllSfx(){for(let e of this.sfxPool)try{e.pause(),e.currentTime=0}catch(t){}}startBgm(){if(this.bgmWanted=!0,this.initialized||this.preload(),this.isSilenced()||!this.bgmEnabled||!this.bgmPlayer)return;let e=So[this.bgmMood]||So.normal;try{this.activeBgmSrc!==e&&(this.bgmPlayer.pause(),this.bgmPlayer.src=e,this.activeBgmSrc=e,this.bgmPlaying=!1),this.bgmPlayer.volume=this.getTargetBgmVolume();let t=this.bgmPlayer.play();t&&typeof t.then=="function"?t.then(()=>{this.bgmPlaying=!0}).catch(()=>{}):this.bgmPlaying=!0}catch(t){}}stopBgm(){this.bgmWanted=!1,this.pauseBgmOnly()}pauseBgmOnly(){if(this.bgmPlaying=!1,!!this.bgmPlayer)try{this.bgmPlayer.pause()}catch(e){}}setBgmMood(e="normal"){let t=So[e]?e:"normal";this.bgmMood!==t&&(this.bgmMood=t,this.bgmWanted&&!this.isSilenced()&&this.bgmEnabled&&this.startBgm())}setBgmDucking(e){let t=!!e;this.bgmDucked!==t&&(this.bgmDucked=t,this.syncBgmVolume())}setBgmEnabled(e){this.bgmEnabled=!!e,this.bgmEnabled&&!this.isSilenced()?this.startBgm():this.pauseBgmOnly(),this.syncBgmVolume()}setSfxEnabled(e){this.sfxEnabled=!!e,this.sfxEnabled||this.stopAllSfx()}setAdMuted(e){this.adMuted=!!e,this.adMuted?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm(),this.syncBgmVolume()}setPaused(e){this.paused=!!e,this.paused?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm()}setMuted(e){this.muted=!!e,this.bgmEnabled=!this.muted,this.sfxEnabled=!this.muted,this.muted?(this.pauseBgmOnly(),this.stopAllSfx()):this.isSilenced()||this.startBgm(),this.syncBgmVolume()}isMuted(){return this.muted||!this.bgmEnabled&&!this.sfxEnabled}getStatus(){return{mode:"web_audio_mp3",muted:this.muted,adMuted:this.adMuted,bgmEnabled:this.bgmEnabled,sfxEnabled:this.sfxEnabled,poolSize:this.sfxPool.length,bgmPlaying:this.bgmPlaying,lastError:this.lastError}}pickVariant(e){var a;if(!Array.isArray(e)||e.length===0)return null;if(e.length===1)return e[0];let t=e[0],i=(a=this.lastVariant.get(t))!=null?a:-1,s=Math.floor(Math.random()*e.length);return s===i&&(s=(s+1)%e.length),this.lastVariant.set(t,s),e[s]}playSfx(e,t=.78){if(this.isSilenced()||!this.sfxEnabled)return!1;this.initialized||this.preload();let i=lM[e];if(!i||!this.sfxPool.length)return!1;let s=this.sfxPool[this.sfxCursor%this.sfxPool.length];this.sfxCursor=(this.sfxCursor+1)%this.sfxPool.length;let a=Math.max(.08,Math.min(1,t));try{s.pause(),s.src=i,s.currentTime=0,s.volume=a;let r=s.play();return r&&typeof r.catch=="function"&&r.catch(()=>{}),!0}catch(r){return this.lastError=String(r||"play_err"),!1}}testAudioNow(){return this.ensureContext(),this.sfxEnabled||(this.sfxEnabled=!0),this.muted&&(this.muted=!1),this.playSfx("winSmall",.92),this.bgmEnabled&&this.startBgm(),this.getStatus()}playButtonClick(){this.playSfx("button",.65)}playCoinInsert(){this.playSfx(this.pickVariant(["insert_0","insert_1"]),.88)}playPinBounce(e=0,t=2.4){let i=performance.now();if(i-this.lastPinTs<42)return;this.lastPinTs=i;let s=Math.min(.88,.42+t*.12);this.playSfx(this.pickVariant(["pin_0","pin_1","pin_2"]),s)}playCoinLand(e=0,t=3,i="upper",s=1){let a=performance.now();if(a-this.lastLandTs<45)return;this.lastLandTs=a;let r=s>=2?this.pickVariant(["landPile_0","landPile_1"]):this.pickVariant(["landSteel_0","landSteel_1"]);this.playSfx(r,Math.min(.96,.52+t*.11))}playCoinBounce(e=0,t=1){let i=performance.now();i-this.lastBounceTs<62||(this.lastBounceTs=i,this.playSfx(t>=3?"landPile_0":"bounce",.56))}playCoinPileRustle(e=0,t=.6){let i=performance.now();i-this.lastRustleTs<120||(this.lastRustleTs=i,this.playSfx("rustle",Math.min(.72,.34+t*.34)))}playPitImpact(e=-.45,t=0,i=2.4){let s=performance.now();s-this.lastPitTs<48||(this.lastPitTs=s,this.playSfx(t>=3?"pitPile":"pitEmpty",Math.min(.98,.62+i*.12)))}playCoinCollect(){this.playSfx("pitPile",.72)}playPitSweep(){this.playSfx("sweep",.9)}playCursorHit(){this.playSfx("cursorHit",.88)}playBonusTrigger(){this.playSfx("bonusTrigger",.86)}playReelStop(){this.playSfx("reelStop",.78)}playWinFanfare(e=!1){this.playSfx(e?"winJackpot":"winSmall",e?.96:.86)}playMaryTick(e=0,t=!1){let i=performance.now();!t&&i-this.lastTickTs<52||(this.lastTickTs=i,this.playSfx(t?"maryOut":"maryTick",t?.8:.6))}playStackStep(){this.playSfx("stackStep",.82)}playHatReveal(e=!1){this.playSfx(e?"hatBig":"bonusTrigger",e?.9:.76)}playRankUp(){this.playSfx("rankUp",.96)}},it=new td});function cM(n=64){let i=an(512,64),s=i.getContext("2d"),a=an(512,64),r=a.getContext("2d"),o=an(512,64),l=o.getContext("2d"),c=s.createImageData(512,64),u=r.createImageData(512,64),d=l.createImageData(512,64);for(let h=0;h<512;h++){let g=h/512*n*Math.PI*2,_=Math.sin(g),R=Math.cos(g),v=.5+.5*_,A=202+v*48,I=200+v*48,L=196+v*46,S=-R*.42,E=Math.sqrt(Math.max(.15,1-S*S)),z=Math.round((S*.5+.5)*255),U=Math.round((E*.5+.5)*255);for(let O=0;O<64;O++){let B=(O*512+h)*4,q=O/63,N=Math.min(q,1-q),Q=N<.14?.46+.54*(N/.14):1,te=.92+.1*Math.sin(q*Math.PI);c.data[B]=Math.min(255,Math.round(A*Q*te)),c.data[B+1]=Math.min(255,Math.round(I*Q*te)),c.data[B+2]=Math.min(255,Math.round(L*Q*te)),c.data[B+3]=255;let K=(q-.5)*.52;u.data[B]=z,u.data[B+1]=Math.round((K*.5+.5)*255),u.data[B+2]=U,u.data[B+3]=255;let de=Math.round((.22-v*.08+(1-Q)*.18)*255);d.data[B]=de,d.data[B+1]=de,d.data[B+2]=de,d.data[B+3]=255}}s.putImageData(c,0,0),r.putImageData(u,0,0),l.putImageData(d,0,0);let f=new rn(i);f.colorSpace=zt,f.wrapS=Mi,f.wrapT=Nn,f.anisotropy=16;let m=new rn(a);m.wrapS=Mi,m.wrapT=Nn,m.anisotropy=16;let y=new rn(o);return y.wrapS=Mi,y.wrapT=Nn,y.anisotropy=16,{map:f,normalMap:m,roughnessMap:y}}function Xc(){if(Vc)return Vc;let n=Jn("assets/coin-steel-albedo.jpg",{srgb:!0,anisotropy:16}),e=Jn("assets/coin-normal.png",{srgb:!1,anisotropy:16}),t=Jn("assets/coin-rough.jpg",{srgb:!1,anisotropy:16}),i=Jn("assets/coin-matcap.jpg",{srgb:!0,mipmaps:!1,anisotropy:8});return Vc={face:{map:n.texture,normalMap:e.texture,roughnessMap:t.texture},edge:cM(128),matcap:i.texture,ready:Promise.all([n.ready,e.ready,t.ready,i.ready])},Vc}var Vc,id=ni(()=>{Qi();Os();Vc=null});function l0(n=Math.random){let e=n(),t=0;for(let i=0;i<sd.length;i++)if(t+=sd[i].prob,e<t)return sd[i].id;return"miss"}function c0(){return["LV 1","LV 2","LV 3","MEGA POOL","SPINS"]}function Ws(n){return{jp1:"LV 1",jp2:"LV 2",jp3:"LV 3",all_bonus:"MEGA POOL"}[n]||"MAGIC LINE"}function yr(n=Date.now()){let e=new Date(n),t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${s}`}var xr,ht,sd,Mo=ni(()=>{xr={GAME_TITLE:"MAGIC COIN PUSHER",SHORT_TITLE:"MAGIC PUSHER",CLOUD_SYNC_INTERVAL_SEC:20,MIDGAME_AD_COOLDOWN_MS:9e4},ht={WELCOME_COINS:99,ENERGY_CAP:20,ENERGY_INTERVAL_SEC:600,AD_REWARD_COINS:40,AD_DAILY_LIMIT:12,AD_COOLDOWN_SEC:25,RELIEF_COINS:20,RELIEF_DAILY_LIMIT:1,SIGN_IN_REWARDS:[25,30,40,50,60,80,100],INSERT_MANUAL_COOLDOWN:.16,INSERT_HOLD_COOLDOWN:.22,FRUIT_INIT_SCORES:[12,14,16,18,14,16,12,15],FRUIT_MAX_SCORE:32,FRUIT_RESET_MIN:10,FRUIT_RESET_MAX:13,FRUIT_PASS_GAIN:1,FRUIT_OUT_PENALTY:2,FRUIT_LINE_RAIN_RATIO:.3,FRUIT_ALL_RAIN_COINS:30,COMBO_MULTIPLIERS:[1,1,1.18,1.35],JACKPOTS:{jp1:{init:80,min:80,max:160,step:.04,rainCoins:30},jp2:{init:180,min:180,max:360,step:.05,rainCoins:40},jp3:{init:380,min:380,max:700,step:.06,rainCoins:45},allPool:{init:800,min:800,max:2e3,step:.1,rainCoins:50}},HAT_PRIZES:[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],MARY_MAX_ROUNDS:5,MARY_FIXED_DECEL_STEPS:4,MARY_ITEM_RAIN_RATIO:.44,MARY_JACKPOT_BASE:14,STACK_DURATION_SEC:15,STACK_FREE_COINS:5,STACK_MULTIPLIERS:[1,2,4,8,15,30],STACK_BASE_PER_MULT:1.5,STACK_MAX_RAIN:45},sd=[{id:"all_bonus",tier:"Grand",label:"Mega Full Board",prob:4e-4},{id:"jp3",tier:"Grand",label:"LV 3 Bottom Row",prob:35e-5},{id:"jp2",tier:"Grand",label:"LV 2 Top Row",prob:7e-4},{id:"jp1",tier:"Grand",label:"LV 1 Mid Row",prob:.0016},{id:"fruit_all",tier:"Bonus",label:"Full Fruit Sweep",prob:.0042},{id:"mini_stack",tier:"Bonus",label:"Coin Stack (Diag x2)",prob:.013},{id:"mini_mary",tier:"Bonus",label:"Magic Wheel (Diag x2)",prob:.019},{id:"mini_hats",tier:"Bonus",label:"Magic Hats (2 Magicians)",prob:.026},{id:"double_line",tier:"Base",label:"Double Fruit Line",prob:.03},{id:"single_line",tier:"Base",label:"Single Fruit Line",prob:.195},{id:"miss",tier:"Normal",label:"Standard Push (Tease)",prob:.70975}]});function ld(){let s={cx:682,cy:252,r:34},a=100,r=568,o=90,l=15,c=356,u=[{key:"bgm",title:"Music",sub:"Original upbeat arcade soundtrack",x:a,y:c,w:r,h:o},{key:"sfx",title:"Sound FX",sub:"Metallic 3D coin drops & chime effects",x:a,y:c+(o+l),w:r,h:o},{key:"lock",title:"Lock Aim",sub:"Hold aim angle / Auto-swing chute",x:a,y:c+2*(o+l),w:r,h:o}],d=c+3*(o+l)+18,f=72,m=14,y=[{key:"testAudio",label:"Test Arcade Audio",x:a,y:d,w:r,h:f},{key:"rules",label:"How to Play & Odds",x:a,y:d+(f+m),w:r,h:f},{key:"supply",label:"Free Coins / Daily Bonus",x:a,y:d+2*(f+m),w:r,h:f}];return{px:64,py:230,pw:640,ph:868,closeCircle:s,toggles:u,actions:y,closeBtn:{x:244,y:1004,w:280,h:66}}}function cd(){return{px:42,py:136,pw:684,ph:1078,closeCircle:{cx:704,cy:158,r:34},listRect:{x:64,y:260,w:640,h:728},footerRect:{x:70,y:1038,w:628,h:64},shareBtn:{x:166,y:1118,w:436,h:70}}}function hd(n){let e=Math.max(0,Math.floor(n||0)),t=0,i=null,s=null;for(let a=oa.length-1;a>=0;a--){let r=oa[a];e>=r.score?(t++,i=r):s||(s=r)}return{title:i?i.unlockTitle:"Apprentice",color:i?i.titleColor:"#ffe29c",nextTarget:s?s.score:0,nextMaster:s,defeatedCount:t}}function ud(){let o=["ad","signin","relief"].map((f,m)=>({action:f,x:118,y:514+m*106,w:532,h:88})),l=o[o.length-1].y+88,c={x:254,y:l+56,w:260,h:72},u=326,d=c.y+c.h+34-u;return{showAdBtn:!0,px:74,py:u,pw:620,ph:d,btnRects:o,closeBtn:c,statusY:l+28}}function d0(n,e){if(e.length){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath()}}function Lt(n,e,t,i,s,a){n.beginPath(),n.roundRect?n.roundRect(e,t,i,s,a):n.rect(e,t,i,s)}function aa(n,e,t,i,s,a){n.save(),n.beginPath();for(let r=0;r<10;r++){let o=-Math.PI*.5+r*Math.PI/5,l=r%2===0?i:s,c=e+Math.cos(o)*l,u=t+Math.sin(o)*l;r===0?n.moveTo(c,u):n.lineTo(c,u)}n.closePath(),n.fillStyle=a,n.fill(),n.restore()}function gM(n,e,t,i,s=1){let a=i*2.55,r=n.createRadialGradient(e,t,i*.25,e,t,a);r.addColorStop(0,`rgba(255, 246, 200, ${(.88*s).toFixed(3)})`),r.addColorStop(.38,`rgba(255, 198, 72, ${(.56*s).toFixed(3)})`),r.addColorStop(.72,`rgba(255, 148, 36, ${(.18*s).toFixed(3)})`),r.addColorStop(1,"rgba(255, 140, 20, 0)"),n.fillStyle=r,n.beginPath(),n.arc(e,t,a,0,Math.PI*2),n.fill(),n.fillStyle="#4c2c0e",n.beginPath(),n.arc(e,t,i*1.12,0,Math.PI*2),n.fill();let o=n.createRadialGradient(e-i*.22,t-i*.22,i*.1,e,t,i);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,s>.8?"#fff2b0":"#ffdc80"),o.addColorStop(.85,"#e89624"),o.addColorStop(1,"#9c520c"),n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.85)",n.beginPath(),n.ellipse(e-i*.32,t-i*.34,i*.3,i*.18,-.5,0,Math.PI*2),n.fill()}function rd(n,e,t,i,s=1){if(n.save(),n.translate(t,i),n.scale(s,s),e==="FAN"){let l=-Math.PI*.97,c=-Math.PI*.36,u=["#f22626","#ff8c18","#ffe42c","#28d840","#20c4f6","#ffffff"],d=(c-l)/u.length;n.fillStyle="rgba(20, 26, 40, 0.25)",n.beginPath(),n.moveTo(10,24),n.arc(10,24,40,l,c),n.closePath(),n.fill(),u.forEach((f,m)=>{let y=l+m*d,h=y+d+.015;n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,y,h),n.closePath(),n.fillStyle=f,n.fill()}),n.beginPath(),n.moveTo(8,21),n.arc(8,21,39*.56,l,c),n.closePath(),n.fillStyle="#f8fbff",n.fill(),n.strokeStyle="#30445e",n.lineWidth=1.6;for(let f=0;f<=7;f++){let m=l+f*(c-l)/7;n.beginPath(),n.moveTo(8,21),n.lineTo(8+Math.cos(m)*39,21+Math.sin(m)*39),n.stroke()}n.strokeStyle="#20324a",n.lineWidth=2.6,n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,l,c),n.closePath(),n.stroke(),n.fillStyle="#e0e8f4",n.beginPath(),n.arc(8,21,3.6,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="HAT"){for(let[o,l]of[[-7,-.22],[8,.24]])n.save(),n.translate(o,-10),n.rotate(l),n.fillStyle="#ffffff",n.strokeStyle="#261c42",n.lineWidth=2.2,n.beginPath(),n.ellipse(0,-6,6.2,13.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#ff88b2",n.beginPath(),n.ellipse(0,-5,3.1,8.5,0,0,Math.PI*2),n.fill(),n.restore();n.save(),n.translate(-14,-10),n.rotate(-.65),n.fillStyle="#202636",n.fillRect(-2.4,-14,4.8,22),n.fillStyle="#ffffff",n.fillRect(-2.4,-14,4.8,6),n.restore();let a=n.createLinearGradient(-18,-4,18,22);a.addColorStop(0,"#6a7cff"),a.addColorStop(.45,"#3b3ea8"),a.addColorStop(1,"#1e1c5c"),n.fillStyle=a,n.strokeStyle="#18143c",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-2),n.lineTo(18,-2),n.lineTo(14,21),n.quadraticCurveTo(0,26,-14,21),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#ff4468",n.fillRect(-16,4,32,6.5);let r=n.createLinearGradient(-25,-4,25,2);r.addColorStop(0,"#7898ff"),r.addColorStop(.5,"#3c4ec8"),r.addColorStop(1,"#202870"),n.fillStyle=r,n.beginPath(),n.ellipse(0,-2,24.5,7.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#12102a",n.beginPath(),n.ellipse(0,-2.5,16,4.2,0,0,Math.PI*2),n.fill(),aa(n,19,-17,6.2,2.8,"#ffe868")}else if(e==="BOX")n.fillStyle="#22b2f2",n.strokeStyle="#18507c",n.lineWidth=2.2,n.beginPath(),n.moveTo(-21,-7),n.lineTo(2,2),n.lineTo(2,24),n.lineTo(-21,13),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#1484c8",n.beginPath(),n.moveTo(2,2),n.lineTo(22,-8),n.lineTo(22,13),n.lineTo(2,24),n.closePath(),n.fill(),n.stroke(),aa(n,-10,9,6.4,2.8,"#ffe458"),aa(n,12,8,6.2,2.6,"#ffcf38"),n.fillStyle="#ffdf38",n.strokeStyle="#9c6404",n.lineWidth=2.2,n.beginPath(),n.moveTo(-23,-13),n.lineTo(0,-22),n.lineTo(24,-14),n.lineTo(2,-4),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#f2b814",n.beginPath(),n.moveTo(-23,-13),n.lineTo(2,-4),n.lineTo(2,3),n.lineTo(-23,-6),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#d69408",n.beginPath(),n.moveTo(2,-4),n.lineTo(24,-14),n.lineTo(24,-7),n.lineTo(2,3),n.closePath(),n.fill(),n.stroke();else if(e==="ORB"){n.fillStyle="rgba(20, 20, 28, 0.25)",n.beginPath(),n.ellipse(0,23,17,5,0,0,Math.PI*2),n.fill();let a=n.createLinearGradient(-16,10,16,22);a.addColorStop(0,"#ffae42"),a.addColorStop(.5,"#f05a1c"),a.addColorStop(1,"#9c2208"),n.fillStyle=a,n.strokeStyle="#5c1808",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,11),n.lineTo(14,11),n.lineTo(18,21),n.quadraticCurveTo(0,27,-18,21),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#ffe878",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,16),n.quadraticCurveTo(0,20,14,16),n.stroke();let r=n.createRadialGradient(-7,-10,3,0,-2,22);r.addColorStop(0,"#eaff88"),r.addColorStop(.32,"#86f628"),r.addColorStop(.76,"#1eb824"),r.addColorStop(1,"#0a6416"),n.fillStyle=r,n.strokeStyle="#12541a",n.lineWidth=2.4,n.beginPath(),n.arc(0,-3,20,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 255, 240, 0.72)",n.beginPath(),n.ellipse(-7,-11,6.2,4,-.5,0,Math.PI*2),n.fill()}else if(e==="GEM"){n.save(),n.rotate(.11);let a=n.createLinearGradient(-20,-20,20,20);a.addColorStop(0,"#5eff78"),a.addColorStop(.5,"#26d658"),a.addColorStop(1,"#129c3a"),n.fillStyle=a,n.strokeStyle="#0c5c24",n.lineWidth=2.4,Lt(n,-21,-21,42,42,5),n.fill(),n.stroke(),n.strokeStyle="rgba(220, 255, 228, 0.6)",n.lineWidth=1.5,Lt(n,-17,-17,34,34,3),n.stroke();let r=[],o=[];for(let c=0;c<5;c++){let u=-Math.PI*.5+c*Math.PI*2/5;r.push([Math.cos(u)*16.5,Math.sin(u)*16.5]),o.push([Math.cos(u)*9.2,Math.sin(u)*9.2])}let l=n.createRadialGradient(-4,-5,2,0,0,17);l.addColorStop(0,"#ffc4ff"),l.addColorStop(.42,"#f24cf2"),l.addColorStop(1,"#9c10b8"),d0(n,r),n.fillStyle=l,n.fill(),n.strokeStyle="#620878",n.lineWidth=2,n.stroke(),n.strokeStyle="rgba(255, 224, 255, 0.72)",n.lineWidth=1.4,d0(n,o),n.stroke();for(let c=0;c<5;c++)n.beginPath(),n.moveTo(r[c][0],r[c][1]),n.lineTo(o[c][0],o[c][1]),n.stroke();n.restore()}else if(e==="UMBRELLA")n.save(),n.rotate(.48),n.strokeStyle="#d82058",n.lineWidth=4.2,n.lineCap="round",n.beginPath(),n.moveTo(0,-24),n.lineTo(0,18),n.arc(-5,18,5,0,Math.PI),n.stroke(),n.beginPath(),n.arc(0,4,23,Math.PI,0),n.quadraticCurveTo(15,0,8,4),n.quadraticCurveTo(0,0,-8,4),n.quadraticCurveTo(-15,0,-23,4),n.closePath(),n.fillStyle="#5eb6ff",n.fill(),n.save(),n.clip(),n.fillStyle="#f262a8",n.fillRect(-25,-22,12,30),n.fillRect(-5,-22,10,30),n.fillRect(13,-22,12,30),n.restore(),n.strokeStyle="#36245e",n.lineWidth=2.3,n.stroke(),n.strokeStyle="rgba(54, 36, 94, 0.65)",n.lineWidth=1.6,n.beginPath(),n.moveTo(0,-19),n.quadraticCurveTo(-10,-8,-8,4),n.moveTo(0,-19),n.quadraticCurveTo(10,-8,8,4),n.stroke(),n.fillStyle="#fff4c4",n.beginPath(),n.arc(0,-23,3.2,0,Math.PI*2),n.fill(),n.stroke(),n.restore();else if(e==="POT"){n.strokeStyle="#20748e",n.lineWidth=4.6,n.beginPath(),n.arc(14,3,9.5,-Math.PI*.45,Math.PI*.55),n.stroke(),n.fillStyle="#68d4e6",n.strokeStyle="#185468",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,2),n.quadraticCurveTo(-24,-4,-22,-14),n.lineTo(-16,-11),n.quadraticCurveTo(-16,-4,-10,-4),n.closePath(),n.fill(),n.stroke();let a=n.createRadialGradient(-5,-2,3,0,5,20);a.addColorStop(0,"#d6fbff"),a.addColorStop(.45,"#5ad0e6"),a.addColorStop(1,"#1e7894"),n.fillStyle=a,n.beginPath(),n.ellipse(0,6,17,15.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle="#ffe474",n.lineWidth=2.6,n.beginPath(),n.moveTo(-15,7),n.quadraticCurveTo(0,13,15,7),n.stroke(),n.fillStyle="#ffd848",n.strokeStyle="#6e4604",n.lineWidth=2,n.beginPath(),n.ellipse(0,-10,12,4.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.arc(0,-15,4.2,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="CUPS"){let a=(r,o,l,c,u,d=1)=>{n.save(),n.translate(r,o),n.scale(d,d);let f=n.createLinearGradient(-10,-12,10,12);f.addColorStop(0,l),f.addColorStop(.55,c),f.addColorStop(1,u),n.fillStyle=f,n.strokeStyle="#182430",n.lineWidth=2,n.beginPath(),n.moveTo(-8,-12),n.lineTo(8,-12),n.lineTo(12,12),n.quadraticCurveTo(0,16,-12,12),n.closePath(),n.fill(),n.stroke(),n.fillStyle=l,n.beginPath(),n.ellipse(0,-12,8,3.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.restore()};a(0,-5,"#ffe878","#f6a824","#b45c04",.96),a(-12,7,"#78e6ff","#1ca8ec","#0c5c94",.98),a(12,9,"#88ff78","#22cc3c","#0e7420",.98),n.fillStyle="#ff384c",n.strokeStyle="#680814",n.lineWidth=1.6,n.beginPath(),n.arc(0,19,4.8,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="MAGICIAN"){n.fillStyle="#f29a58",n.strokeStyle="#5a220c",n.lineWidth=2,n.beginPath(),n.arc(-15,9,4.8,0,Math.PI*2),n.arc(15,9,4.8,0,Math.PI*2),n.fill(),n.stroke();let a=n.createRadialGradient(-4,5,2,0,9,17);a.addColorStop(0,"#ffd8a8"),a.addColorStop(.65,"#f29c56"),a.addColorStop(1,"#c65c20"),n.fillStyle=a,n.strokeStyle="#521e0a",n.lineWidth=2.4,n.beginPath(),n.arc(0,9,15.5,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 84, 92, 0.42)",n.beginPath(),n.arc(-8.5,11.5,3.8,0,Math.PI*2),n.arc(8.5,11.5,3.8,0,Math.PI*2),n.fill();for(let o of[-5.5,5.5])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(o,5.5,3.4,4.2,0,0,Math.PI*2),n.fill(),n.fillStyle="#181024",n.beginPath(),n.arc(o,6,2,0,Math.PI*2),n.fill();n.fillStyle="#ff4438",n.beginPath(),n.arc(0,10.2,3.6,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#a83c10",n.strokeStyle="#481404",n.lineWidth=1.8,n.beginPath(),n.moveTo(0,13.5),n.quadraticCurveTo(-7,11,-13,15.5),n.quadraticCurveTo(-7,19.5,0,16),n.quadraticCurveTo(7,19.5,13,15.5),n.quadraticCurveTo(7,11,0,13.5),n.closePath(),n.fill(),n.stroke();let r=n.createLinearGradient(-18,-24,18,-2);r.addColorStop(0,"#ff80f6"),r.addColorStop(.48,"#c636e6"),r.addColorStop(1,"#6a129c"),n.fillStyle=r,n.strokeStyle="#3a0858",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-22),n.quadraticCurveTo(0,-26,18,-22),n.lineTo(14,-4),n.lineTo(-14,-4),n.closePath(),n.fill(),n.stroke(),aa(n,-6,-15,4.2,1.9,"#fff078"),aa(n,7,-12,3.6,1.6,"#fff078"),n.fillStyle="#9a24c4",n.beginPath(),n.ellipse(0,-4,24,5.2,0,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="OUT"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#f43e48"),a.addColorStop(.7,"#980a14"),a.addColorStop(1,"#3c0206"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#ffa0a8",n.lineWidth=2.6,n.stroke(),n.font='900 16px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("OUT",0,1)}else if(e==="X2"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#ffe868"),a.addColorStop(.65,"#f29210"),a.addColorStop(1,"#984204"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#fff6b4",n.lineWidth=2.6,n.stroke(),n.font='900 20px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("x2",0,1)}n.restore()}function ad(n="idleA"){let e=n==="flash",t=n==="idleB"?1:0,i=512,s=280,a=an(i,s),r=a.getContext("2d"),o=i*.5,l=s*.56,c=(h,g=1)=>{h.beginPath(),h.moveTo(o-194*g,l-34*g),h.quadraticCurveTo(o-166*g,l-82*g,o-102*g,l-58*g),h.quadraticCurveTo(o-60*g,l-46*g,o-44*g,l-78*g),h.quadraticCurveTo(o,l-134*g,o+44*g,l-78*g),h.quadraticCurveTo(o+60*g,l-46*g,o+102*g,l-58*g),h.quadraticCurveTo(o+166*g,l-82*g,o+194*g,l-34*g),h.lineTo(o+160*g,l+56*g),h.quadraticCurveTo(o+144*g,l+88*g,o+102*g,l+90*g),h.lineTo(o-102*g,l+90*g),h.quadraticCurveTo(o-144*g,l+88*g,o-160*g,l+56*g),h.closePath()};if(r.save(),e){let h=r.createRadialGradient(o,l,24,o,l,i*.46);h.addColorStop(0,"rgba(255, 250, 195, 0.96)"),h.addColorStop(.55,"rgba(255, 196, 62, 0.58)"),h.addColorStop(1,"rgba(255, 160, 40, 0)"),r.fillStyle=h,r.fillRect(0,0,i,s)}r.shadowColor="rgba(0, 0, 0, 0.72)",r.shadowBlur=16,r.shadowOffsetY=6,c(r,1);let u=r.createLinearGradient(o,l-120,o,l+94);u.addColorStop(0,"#fff4be"),u.addColorStop(.48,"#e6b856"),u.addColorStop(1,"#9a681c"),r.fillStyle=u,r.fill(),r.shadowColor="transparent",c(r,.87);let d=r.createLinearGradient(o,l-105,o,l+84);d.addColorStop(0,e?"#b22430":"#640c16"),d.addColorStop(.55,e?"#88141e":"#3a060c"),d.addColorStop(1,e?"#9c1c26":"#4e0912"),r.fillStyle=d,r.fill(),r.strokeStyle=e?"#ffffff":"#ffe8a4",r.lineWidth=3,r.stroke(),[[-182,-32],[-156,-58],[-118,-62],[-78,-54],[-42,-74],[0,-104],[42,-74],[78,-54],[118,-62],[156,-58],[182,-32],[172,6],[156,44],[134,72],[98,82],[60,82],[20,82],[-20,82],[-60,82],[-98,82],[-134,72],[-156,44],[-172,6]].forEach(([h,g],_)=>{let R=e?1.25:(_+t)%2===0?1.12:.78;gM(r,o+h,l+g,e?8.2:7,R)}),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 44px Georgia, "Times New Roman", serif',r.strokeStyle="#1e0406",r.lineWidth=7,r.strokeText("BONUS",o,l-18),r.fillStyle=e?"#ffffff":"#fff0b4",r.fillText("BONUS",o,l-18),r.font='900 56px Georgia, "Times New Roman", serif',r.strokeStyle="#1c0406",r.lineWidth=8,r.strokeText("SPIN",o,l+36);let m=r.createLinearGradient(o,l+6,o,l+64);m.addColorStop(0,"#ffffff"),m.addColorStop(.55,e?"#fff8c8":"#ffe896"),m.addColorStop(1,"#d89a2c"),r.fillStyle=m,r.fillText("SPIN",o,l+36),r.restore();let y=new rn(a);return y.colorSpace=zt,y.minFilter=Et,y.magFilter=Et,y.generateMipmaps=!1,y}function od(n,e,t){let a=an(512,160),r=a.getContext("2d");r.clearRect(0,0,512,160),r.save(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 66px Impact, "Arial Black", sans-serif',r.shadowColor=t,r.shadowBlur=22,r.strokeStyle="#180c04",r.lineWidth=12,r.strokeText(n,512*.5,68);let o=r.createLinearGradient(0,26,0,102);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#fff6c4"),o.addColorStop(1,t),r.fillStyle=o,r.fillText(n,512*.5,68),e&&(r.font='800 30px "Arial Black", "Microsoft YaHei", sans-serif',r.shadowBlur=10,r.strokeStyle="#120c14",r.lineWidth=7,r.strokeText(e,512*.5,128),r.fillStyle="#fff4cc",r.fillText(e,512*.5,128)),r.restore();let l=new rn(a);return l.colorSpace=zt,l.minFilter=Et,l.magFilter=Et,l.generateMipmaps=!1,l}function xM(n,e){let t=an(n,e),i=t.getContext("2d"),s=n*.5,a=e*.5;i.fillStyle="#dde6f4",i.fillRect(0,0,n,e);let r=32;for(let l=0;l<r;l++){let c=l*Math.PI*2/r,u=(l+.5)*Math.PI*2/r;i.beginPath(),i.moveTo(s,a),i.arc(s,a,Math.hypot(n,e),c,u),i.closePath(),i.fillStyle=l%2===0?"#ffffff":"#bcc7da",i.fill()}let o=i.createRadialGradient(s,a,18,s,a,Math.max(n,e)*.68);return o.addColorStop(0,"rgba(255, 255, 255, 0.45)"),o.addColorStop(.72,"rgba(210, 224, 242, 0.08)"),o.addColorStop(1,"rgba(110, 126, 152, 0.28)"),i.fillStyle=o,i.fillRect(0,0,n,e),t}function f0(){let n=hM,e=uM,t=an(n,e),i=t.getContext("2d"),s=new rn(t);s.colorSpace=zt,s.minFilter=Et,s.magFilter=Et,s.generateMipmaps=!1,s.anisotropy=4;let a=s,r=s,o=an(h0,u0),l=o.getContext("2d"),c=new rn(o);c.colorSpace=zt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=an(768,1020),d=u.getContext("2d"),f=new rn(u);f.colorSpace=zt,f.minFilter=Et,f.magFilter=Et,f.generateMipmaps=!1,m();function m(){d.clearRect(0,0,768,1020),d.save(),d.fillStyle="rgba(22, 8, 13, 0.97)",d.strokeStyle="#f0c86c",d.lineWidth=4;let p=28,H=24,j=712,ce=972;Lt(d,p,H,j,ce,18),d.fill(),d.stroke();let w='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';d.textAlign="center",d.font=`900 30px ${w}`,d.fillStyle="#ffe69a",d.fillText("MAGIC COIN PUSHER \xB7 HOW TO PLAY",384,H+48),d.textAlign="left";let x=[{head:!0,txt:"1. Four Physics Skills (Master Timing for Higher Scores)"},{head:!1,txt:"\xB7 Center Drop: Drop when the upper pusher pulls back to avoid side drains."},{head:!1,txt:"\xB7 Lock & Aim: Press LOCK (or L / Right-Click) to hit the Crown for x1.35 combo."},{head:!1,txt:"\xB7 Power Up Fruits: Lit channels add +1 Fruit value (max 32); OUT lanes -2."},{head:!1,txt:"\xB7 3 Mini-Games: Magic Hats (+24), Magic Wheel (4-step stop), Coin Stack (x30)."},{head:!0,txt:"2. 3x3 Card Flip Odds Table (Strictly Sums to 100.00%)"},{head:!1,txt:"\xB7 Standard Push (70.98%): Regular coin push & near-miss suspense."},{head:!1,txt:"\xB7 Fruit Lines (22.50%): Single Row 19.50% | Double Row 3.00% (30% coin rain)."},{head:!1,txt:"\xB7 Bonus Events (6.22%): Hats 2.60% | Wheel 1.90% | Stack 1.30% | Sweep 0.42%."},{head:!1,txt:"\xB7 Grand Pools (0.305% \u2014 Paid in full via coin rain + instant credit):"},{head:!1,txt:`  ${Ws("jp1")} (Mid) 0.160% (80-160) | ${Ws("jp2")} (Top) 0.070% (180-360)`},{head:!1,txt:`  ${Ws("jp3")} (Bot) 0.035% (380-700) | ${Ws("all_bonus")} (All 9) 0.040% (800-2000)`},{head:!0,txt:"3. Free Coins, Controls & Pure Arcade Play"},{head:!1,txt:"\xB7 Start with 99 Coins; auto-recovers +1 every 10 min below 20 + Daily Bonus."},{head:!1,txt:"\xB7 Desktop Keys: Space = Drop \xB7 L / Right-Click = Lock Aim \xB7 M = Mute Audio."},{head:!1,txt:"\xB7 100% Free-to-Play physics arcade entertainment. Virtual coins have no cash value."}],F=H+96;x.forEach(b=>{d.font=b.head?`800 22px ${w}`:`500 18.5px ${w}`,d.fillStyle=b.head?"#ffd86b":"#f4eae6",d.fillText(b.txt,p+22,F,j-44),F+=b.head?40:36}),d.textAlign="center",d.font=`800 22px ${w}`,d.fillStyle="#ffe896",d.fillText("\u2014 Tap Anywhere to Close \u2014",384,H+ce-32),d.restore(),f.needsUpdate=!0}let y=an(768,1376),h=y.getContext("2d"),g=new rn(y);g.colorSpace=zt,g.minFilter=Et,g.magFilter=Et,g.generateMipmaps=!1;function _(p){h.clearRect(0,0,768,1376);let H='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';if(!p.showSupplyModal&&!p.showRules&&!p.showRankModal&&!p.showSettingsModal){let ie=Vs;h.save(),Lt(h,ie.x,ie.y,ie.w,ie.h,14);let _e=h.createLinearGradient(ie.x,ie.y,ie.x,ie.y+ie.h);_e.addColorStop(0,"#6e1928"),_e.addColorStop(1,"#360912"),h.fillStyle=_e,h.fill(),h.lineWidth=2.6,h.strokeStyle="#f4ca6c",h.stroke();let pe=ie.x+24,Ae=ie.y+ie.h*.5;h.save(),h.translate(pe,Ae),h.fillStyle="#ffe182";for(let Oe=0;Oe<8;Oe++)h.save(),h.rotate(Oe*Math.PI/4),h.fillRect(-2.4,-12.5,4.8,5),h.restore();h.beginPath(),h.arc(0,0,8.8,0,Math.PI*2),h.fill(),h.beginPath(),h.arc(0,0,4,0,Math.PI*2),h.fillStyle="#4a0d19",h.fill(),h.restore(),h.textAlign="left",h.textBaseline="middle",h.font=`900 18px ${H}`,h.fillStyle="#fff2c2",h.fillText("SETTINGS",ie.x+42,ie.y+ie.h*.5+1,ie.w-48),h.restore()}if(p.showSettingsModal){let ie=ld(),{px:_e,py:pe,pw:Ae,ph:Oe,closeCircle:T,toggles:Ne,actions:Qe,closeBtn:Te}=ie;h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),Lt(h,_e-5,pe-5,Ae+10,Oe+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),Lt(h,_e,pe,Ae,Oe,28);let at=h.createLinearGradient(_e,pe,_e,pe+Oe);at.addColorStop(0,"#440c1a"),at.addColorStop(.55,"#2b0711"),at.addColorStop(1,"#1a040a"),h.fillStyle=at,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),Lt(h,_e+26,pe+22,Ae-52,82,18);let pt=h.createLinearGradient(_e,pe+22,_e,pe+104);pt.addColorStop(0,"#6e1424"),pt.addColorStop(1,"#3b0812"),h.fillStyle=pt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${H}`,h.fillStyle="#ffe99e",h.fillText("SETTINGS",384,pe+64),h.beginPath(),h.arc(T.cx,T.cy,T.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${H}`,h.fillStyle="#fff0be",h.fillText("\xD7",T.cx,T.cy+1);let kt={bgm:p.bgmEnabled!==!1&&!p.muted,sfx:p.sfxEnabled!==!1&&!p.muted,lock:!!p.wiperLocked};Ne.forEach(Ze=>{let ut=!!kt[Ze.key];Lt(h,Ze.x,Ze.y,Ze.w,Ze.h,18),h.fillStyle="rgba(64, 16, 28, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=ut?"rgba(246, 206, 112, 0.78)":"rgba(176, 120, 62, 0.42)",h.stroke(),h.textAlign="left",h.font=`800 27px ${H}`,h.fillStyle="#fff5da",h.fillText(Ze.title,Ze.x+26,Ze.y+34,Ze.w-190),h.font=`500 18px ${H}`,h.fillStyle="rgba(232, 204, 168, 0.82)",h.fillText(Ze.sub,Ze.x+26,Ze.y+68,Ze.w-190);let Ht=128,Bt=50,pn=Ze.x+Ze.w-Ht-22,wn=Ze.y+(Ze.h-Bt)*.5;Lt(h,pn,wn,Ht,Bt,25),h.fillStyle=ut?"#24a858":"#4a353c",h.fill(),h.lineWidth=2.4,h.strokeStyle=ut?"#a6ffc4":"rgba(205, 178, 170, 0.55)",h.stroke();let Qn=ut?pn+Ht-25:pn+25;h.beginPath(),h.arc(Qn,wn+Bt*.5,19,0,Math.PI*2),h.fillStyle="#fffdf5",h.fill(),h.textAlign="center",h.font=`800 19px ${H}`,h.fillStyle="#ffffff",h.fillText(ut?"ON":"OFF",ut?pn+42:pn+Ht-42,wn+Bt*.5+1)}),Qe.forEach(Ze=>{Lt(h,Ze.x,Ze.y,Ze.w,Ze.h,16);let ut=h.createLinearGradient(Ze.x,Ze.y,Ze.x,Ze.y+Ze.h);ut.addColorStop(0,"#781d2d"),ut.addColorStop(1,"#4c0f1b"),h.fillStyle=ut,h.fill(),h.lineWidth=2.2,h.strokeStyle="#e5b85c",h.stroke(),h.textAlign="center",h.font=`800 25px ${H}`,h.fillStyle="#ffefbe",h.fillText(Ze.label,Ze.x+Ze.w*.5,Ze.y+Ze.h*.5+1)}),Lt(h,Te.x,Te.y,Te.w,Te.h,22);let Kt=h.createLinearGradient(Te.x,Te.y,Te.x,Te.y+Te.h);Kt.addColorStop(0,"#f3c556"),Kt.addColorStop(1,"#c5821c"),h.fillStyle=Kt,h.fill(),h.lineWidth=3,h.strokeStyle="#fff2be",h.stroke(),h.font=`900 28px ${H}`,h.fillStyle="#361006",h.fillText("DONE",384,Te.y+Te.h*.5+1),h.restore(),g.needsUpdate=!0;return}if(p.showRankModal){let ie=cd(),{px:_e,py:pe,pw:Ae,ph:Oe,closeCircle:T,listRect:Ne,footerRect:Qe,shareBtn:Te}=ie,at=Math.max(0,Math.floor(p.totalWon||0)),pt=hd(at);h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),Lt(h,_e-5,pe-5,Ae+10,Oe+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),Lt(h,_e,pe,Ae,Oe,28);let kt=h.createLinearGradient(_e,pe,_e,pe+Oe);kt.addColorStop(0,"#440c1a"),kt.addColorStop(.55,"#2b0711"),kt.addColorStop(1,"#1a040a"),h.fillStyle=kt,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),Lt(h,_e+26,pe+22,Ae-52,84,18);let Kt=h.createLinearGradient(_e,pe+22,_e,pe+106);Kt.addColorStop(0,"#6e1424"),Kt.addColorStop(1,"#3b0812"),h.fillStyle=Kt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${H}`,h.fillStyle="#ffe99e",h.fillText("HALL OF FAME",384,pe+65),h.beginPath(),h.arc(T.cx,T.cy,T.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${H}`,h.fillStyle="#fff0be",h.fillText("\xD7",T.cx,T.cy+1);let Ze=[...oa.map(C=>({...C,isSelf:!1})),{name:"YOU (Live Score)",tier:pt.title,score:at,badge:"YOU",color:"#2eb86d",isSelf:!0}].sort((C,Y)=>Y.score!==C.score?Y.score-C.score:C.isSelf?-1:1),ut=Ze.findIndex(C=>C.isSelf),Ht=6,Bt=[];if(ut<Ht)Bt=Ze.slice(0,Ht).map((C,Y)=>({...C,rank:Y+1}));else{Bt.push({...Ze[0],rank:1});let C=Math.max(1,Math.min(Ze.length-(Ht-1),ut-3));for(let Y=C;Y<C+(Ht-1)&&Y<Ze.length;Y++)Bt.push({...Ze[Y],rank:Y+1})}let pn=104,wn=11;Bt.forEach((C,Y)=>{let re=Ne.y+4+Y*(pn+wn);Lt(h,Ne.x+2,re,Ne.w-4,pn,16),h.fillStyle=C.isSelf?"rgba(116, 34, 44, 0.96)":"rgba(58, 15, 25, 0.88)",h.fill(),h.lineWidth=C.isSelf?3.2:1.5,h.strokeStyle=C.isSelf?"#ffdc75":"rgba(176, 120, 56, 0.48)",h.stroke();let J=Ne.x+48,se=re+pn*.5;if(C.rank<=3){let ke=["#ffd648","#dfe7f5","#e8a262"];h.beginPath(),h.arc(J,se,25,0,Math.PI*2),h.fillStyle=ke[C.rank-1],h.fill(),h.lineWidth=2.5,h.strokeStyle="#481808",h.stroke(),h.textAlign="center",h.font=`900 28px ${H}`,h.fillStyle="#361206",h.fillText(String(C.rank),J,se+1)}else h.textAlign="center",h.font=`800 28px ${H}`,h.fillStyle="#d8c2a0",h.fillText(String(C.rank),J,se+1);let De=Ne.x+90,Ye=re+19;Lt(h,De,Ye,66,66,15),h.fillStyle=C.color,h.fill(),h.lineWidth=2,h.strokeStyle="rgba(255, 232, 168, 0.8)",h.stroke(),h.textAlign="center",h.font=C.badge.length>2?`900 20px ${H}`:`900 28px ${H}`,h.fillStyle="#ffffff",h.fillText(C.badge,De+33,Ye+34);let Pe=De+82;if(h.textAlign="left",h.font=`800 24px ${H}`,h.fillStyle=C.isSelf?"#fff8df":"#f8ead2",h.fillText(C.name,Pe,re+32,290),C.isSelf)Lt(h,Pe,re+54,240,34,10),h.fillStyle="rgba(34, 8, 14, 0.92)",h.fill(),h.lineWidth=1.8,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 18px ${H}`,h.fillStyle=pt.color,h.fillText(`Title: ${pt.title}`,Pe+120,re+72,224);else{let ke=at>=C.score,nt=294;Lt(h,Pe,re+54,nt,34,10),h.fillStyle=ke?"rgba(20, 74, 42, 0.92)":"rgba(54, 16, 22, 0.92)",h.fill(),h.lineWidth=1.6,h.strokeStyle=ke?"#72f5a8":C.titleColor,h.stroke(),h.textAlign="center",h.font=`800 17.5px ${H}`,h.fillStyle=ke?"#b6ffd4":"#ffe8a8";let ot=ke?`\u2713 Cleared \xB7 +${C.rewardCoins} Coins Claimed`:`Reward +${C.rewardCoins} Coins \xB7 ${C.unlockTitle}`;h.fillText(ot,Pe+nt*.5,re+72,nt-12)}h.textAlign="right",h.font=`900 32px ${H}`,h.fillStyle="#ffdf74",h.fillText(Math.floor(C.score).toLocaleString(),Ne.x+Ne.w-20,re+38),h.font=`700 17px ${H}`,h.fillStyle="rgba(235, 212, 180, 0.92)",h.fillText("SCORE",Ne.x+Ne.w-20,re+74)});let Qn=ut>0?Ze[ut-1]:null,ei=Qn?`Earn ${Math.max(1,Qn.score-at).toLocaleString()} more pts to pass ${Qn.shortName} (+${Qn.rewardCoins} Coins)!`:"All 8 Masters Defeated! You are the Grand Magician!";h.textAlign="center",h.font=`700 19.5px ${H}`,h.fillStyle="#ffe59c",h.fillText(ei,384,Ne.y+Ne.h-14,Ae-44),Lt(h,Qe.x,Qe.y,Qe.w,Qe.h,14),h.fillStyle="rgba(78, 20, 32, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 22px ${H}`,h.fillStyle="#fff0bf",h.fillText(`Title: ${pt.title} \xB7 Defeated ${pt.defeatedCount}/8 \xB7 Score ${at.toLocaleString()}`,384,Qe.y+Qe.h*.5+1,Qe.w-24),Lt(h,Te.x,Te.y,Te.w,Te.h,24);let Vn=h.createLinearGradient(Te.x,Te.y,Te.x,Te.y+Te.h);Vn.addColorStop(0,"#32ba66"),Vn.addColorStop(1,"#1d8a46"),h.fillStyle=Vn,h.fill(),h.lineWidth=3,h.strokeStyle="#b4ffca",h.stroke(),h.font=`900 27px ${H}`,h.fillStyle="#ffffff",h.fillText("COPY MY SCORE",384,Te.y+Te.h*.5+1),h.restore(),g.needsUpdate=!0;return}if(p.toastMsg&&!p.showSupplyModal){h.save();let ie=660,_e=62,pe=(768-ie)*.5,Ae=232;Lt(h,pe,Ae,ie,_e,31),h.fillStyle="rgba(28, 10, 16, 0.92)",h.fill(),h.strokeStyle="#ffd974",h.lineWidth=3,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`800 22px ${H}`,h.fillStyle="#fff3be",h.fillText(p.toastMsg,384,Ae+_e*.5+1,ie-36),h.restore()}if(!p.showSupplyModal){g.needsUpdate=!0;return}let j=p.supply||{},ce=yr(),w=j.lastSignInDate===ce,x=ht.SIGN_IN_REWARDS[(j.signInDays||0)%ht.SIGN_IN_REWARDS.length],F=Math.max(0,ht.AD_DAILY_LIMIT-(j.dailyAdCount||0)),b=Math.max(0,ht.RELIEF_DAILY_LIMIT-(j.dailyReliefCount||0)),M=Math.max(0,Math.floor(j.energyNextSec||0)),D=String(Math.floor(M/60)).padStart(2,"0"),X=String(M%60).padStart(2,"0"),W=ud(),{px:G,py:Z,pw:P,ph:k,btnRects:V,closeBtn:ne,statusY:ae}=W;h.save(),h.fillStyle="rgba(10, 4, 8, 0.72)",h.fillRect(0,0,768,1376),Lt(h,G,Z,P,k,24);let oe=h.createLinearGradient(G,Z,G,Z+k);oe.addColorStop(0,"#3e0c16"),oe.addColorStop(.55,"#24070e"),oe.addColorStop(1,"#18050a"),h.fillStyle=oe,h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=4,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 34px ${H}`,h.fillStyle="#ffe896",h.fillText("FREE COINS & BONUS",384,Z+58);let ye=P-88,Be=G+44,Se=Z+102;Lt(h,Be,Se,ye,56,14),h.fillStyle="rgba(0, 0, 0, 0.38)",h.fill(),h.strokeStyle="rgba(244, 203, 110, 0.40)",h.lineWidth=1.8,h.stroke();let fe=Math.floor(p.balance),be=fe<ht.ENERGY_CAP?`Coins: ${fe}  \xB7  Next Free Coin in ${D}:${X}`:`Coins: ${fe}  \xB7  Auto-Refills Below ${ht.ENERGY_CAP}`;h.font=`700 22px ${H}`,h.fillStyle=fe<=0?"#ffd28a":"#d8f6ff",h.fillText(be,384,Se+29,ye-28);let he=ts(),ge={ad:{title:j.adSimRemain>0?`Playing Ad (${j.adSimRemain}s)...`:he.isInstantBonusTarget?`Magic Refill  +${ht.AD_REWARD_COINS} Coins`:`Watch Ad  +${ht.AD_REWARD_COINS} Coins`,tag:F>0?`${F}/${ht.AD_DAILY_LIMIT} Left`:"Limit Hit",enabled:F>0&&j.adSimRemain<=0&&!j.busy,c0:"#ff9e2c",c1:"#c8500c"},signin:{title:w?"Daily Bonus Claimed":`Daily Bonus  +${x} Coins`,tag:w?"Claimed":`Day ${j.signInDays%7+1}`,enabled:!w,c0:"#e22a3c",c1:"#8e101c"},relief:{title:`Free Rescue  +${ht.RELIEF_COINS} Coins`,tag:b<=0?"Used":fe>0?"At 0 Coins":"Claim",enabled:fe<=0&&b>0,c0:"#26a868",c1:"#12643a"}};V.forEach(ie=>{let _e=ge[ie.action];if(!_e)return;if(Lt(h,ie.x,ie.y,ie.w,ie.h,16),_e.enabled){let Ne=h.createLinearGradient(ie.x,ie.y,ie.x,ie.y+ie.h);Ne.addColorStop(0,_e.c0),Ne.addColorStop(1,_e.c1),h.fillStyle=Ne}else h.fillStyle="#3a3438";h.fill(),h.strokeStyle=_e.enabled?"#ffe68a":"#6e646a",h.lineWidth=2.6,h.stroke(),h.textAlign="left",h.textBaseline="middle",h.font=`900 25px ${H}`,h.fillStyle=_e.enabled?"#ffffff":"#a8a0a6",h.fillText(_e.title,ie.x+24,ie.y+ie.h*.5+1,ie.w-168);let pe=122,Ae=38,Oe=ie.x+ie.w-pe-18,T=ie.y+(ie.h-Ae)*.5;Lt(h,Oe,T,pe,Ae,19),h.fillStyle=_e.enabled?"rgba(0, 0, 0, 0.28)":"rgba(0, 0, 0, 0.22)",h.fill(),h.textAlign="center",h.font=`700 17.5px ${H}`,h.fillStyle=_e.enabled?"#fff2be":"#90888e",h.fillText(_e.tag,Oe+pe*.5,T+Ae*.5+1,pe-12)}),j.statusMsg&&(h.textAlign="center",h.font=`700 20px ${H}`,h.fillStyle="#ffec80",h.fillText(j.statusMsg,384,ae,P-80)),Lt(h,ne.x,ne.y,ne.w,ne.h,36),h.fillStyle=j.adSimRemain>0||j.busy?"#3a3438":"#5c1824",h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=2.8,h.stroke(),h.textAlign="center",h.font=`800 26px ${H}`,h.fillStyle="#ffe89c",h.fillText(j.adSimRemain>0||j.busy?"PLEASE WAIT...":"RESUME",384,ne.y+ne.h*.5+1),h.restore(),g.needsUpdate=!0}let R=an(1024,188),v=R.getContext("2d"),A=new rn(R);A.colorSpace=zt,A.minFilter=Ei,A.magFilter=Et,A.generateMipmaps=!0,A.anisotropy=8;function I(p){v.clearRect(0,0,1024,188),v.save();let ce='"Microsoft YaHei", "PingFang SC", "Helvetica Neue", sans-serif',w='"Bahnschrift", "DIN Alternate", "Arial Narrow", "Arial Black", sans-serif',x=Math.max(0,Math.floor(p.balance||0)),F=Math.max(0,Math.floor(p.totalWon||0)),b=v.createLinearGradient(0,0,0,188);b.addColorStop(0,"#04060a"),b.addColorStop(.22,"#0a0e16"),b.addColorStop(.76,"#0d121c"),b.addColorStop(1,"#06090f"),v.fillStyle=b,v.fillRect(0,0,1024,188),v.fillStyle="rgba(255, 255, 255, 0.022)";for(let Z=6;Z<188;Z+=6)v.fillRect(0,Z,1024,1);let M=v.createLinearGradient(0,0,0,38);M.addColorStop(0,"rgba(0, 0, 0, 0.88)"),M.addColorStop(1,"rgba(0, 0, 0, 0.0)"),v.fillStyle=M,v.fillRect(0,0,1024,38);let D=v.createLinearGradient(0,22,0,166);D.addColorStop(0,"rgba(130, 148, 174, 0.08)"),D.addColorStop(.5,"rgba(155, 174, 202, 0.56)"),D.addColorStop(1,"rgba(130, 148, 174, 0.08)"),v.fillStyle=D,v.fillRect(1024*.5-1.5,22,3,144);let X=188*.54;if(v.textBaseline="middle",v.save(),v.translate(22,X),v.scale(.68,1.08),v.textAlign="left",v.font=`800 66px ${ce}`,v.fillStyle=x<=0?"#ff7c84":"#e4bc72",v.shadowColor=x<=0?"rgba(255, 80, 92, 0.45)":"rgba(240, 188, 86, 0.35)",v.shadowBlur=12,v.fillText("COINS",0,0),ts().hasRewardedAd){Lt(v,226,-62*.5,148,62,31);let V=v.createLinearGradient(226,-62*.5,226,62*.5);V.addColorStop(0,"#ffae38"),V.addColorStop(1,"#c8500c"),v.fillStyle=V,v.fill(),v.lineWidth=3.5,v.strokeStyle="#ffe896",v.stroke(),v.textAlign="center",v.font=`900 40px ${ce}`,v.fillStyle="#fff9e6",v.shadowColor="rgba(0, 0, 0, 0.65)",v.shadowBlur=6,v.fillText("+AD",226+148*.5,2,134)}else v.beginPath(),v.arc(258,0,26,0,Math.PI*2),v.fillStyle=x<=0?"rgba(255, 92, 102, 0.28)":"rgba(228, 188, 114, 0.16)",v.fill(),v.lineWidth=4.2,v.strokeStyle=x<=0?"#ff7c84":"rgba(232, 194, 118, 0.78)",v.stroke(),v.beginPath(),v.moveTo(246,0),v.lineTo(270,0),v.moveTo(258,-12),v.lineTo(258,12),v.stroke();v.restore(),v.save(),v.translate(1024*.5-24,X+4),v.scale(.68,1.12),v.textAlign="right",v.font=`900 116px ${w}`,v.fillStyle=x<=0?"#ff6a74":"#fff6da",v.shadowColor=x<=0?"rgba(255, 68, 84, 0.72)":"rgba(255, 206, 92, 0.65)",v.shadowBlur=16,v.fillText(String(x),0,0,340),v.restore(),v.save(),v.translate(1024*.5+24,X),v.scale(.68,1.08),v.textAlign="left",v.font=`800 66px ${ce}`,v.fillStyle="#8ad6f2",v.shadowColor="rgba(92, 208, 250, 0.38)",v.shadowBlur=12,v.fillText("SCORE",0,0),v.restore(),v.save(),v.translate(1e3,X+4),v.scale(.68,1.12),v.textAlign="right",v.font=`900 116px ${w}`,v.fillStyle="#e6fbff",v.shadowColor="rgba(78, 212, 255, 0.62)",v.shadowBlur=16,v.fillText(String(F),0,0,360),v.restore(),v.shadowBlur=0;let G=v.createLinearGradient(0,0,1024*.65,188);G.addColorStop(0,"rgba(255, 255, 255, 0.0)"),G.addColorStop(.42,"rgba(220, 238, 255, 0.045)"),G.addColorStop(.5,"rgba(255, 255, 255, 0.095)"),G.addColorStop(.58,"rgba(220, 238, 255, 0.03)"),G.addColorStop(1,"rgba(255, 255, 255, 0.0)"),v.fillStyle=G,v.fillRect(0,0,1024,188),v.restore(),A.needsUpdate=!0}let L=ad("idleA"),S=ad("idleB"),E=ad("flash"),z={single:od("BONUS SPIN!","+1 CARD FLIP","#ffd858"),combo:od("COMBO HIT!","COMBO x1.35!","#ffae38"),fever:od("MAGIC FEVER!","MINI BOOST!","#ff5e88")},U={},O=148,B=148;for(let p of[...vo,"OUT","X2"]){let H=an(O,B);rd(H.getContext("2d"),p,O*.5,B*.5,2.22),U[p]=H}let q={};for(let p of gs){let H=an(112,112);rd(H.getContext("2d"),p.id,56,56,1.72),q[p.id]=H}let N=an(76,76);rd(N.getContext("2d"),"OUT",38,38,1.44);let Q=0,te={FAN:"assets/fruit-0.png",HAT:"assets/fruit-1.png",BOX:"assets/fruit-2.png",ORB:"assets/fruit-3.png",GEM:"assets/fruit-4.png",UMBRELLA:"assets/fruit-5.png",POT:"assets/fruit-6.png",CUPS:"assets/fruit-7.png",MAGICIAN:"assets/icon-magician.png"};for(let[p,H]of Object.entries(te))po(H).then(j=>{U[p]=j,q[p]&&(q[p]=j),Q++}).catch(()=>{});let K={x:0,y:0,w:n,h:e},de=166,le=4,me=K.h-de-6,Me=758,Ie=Me+4,st=K.w-Me-10,ue=28,Re=6,Le=ue,Ge=le+Re,we=Me-ue*2,qe=me-Re*2,Rt=we/3,je=qe/3,yt=xM(Math.ceil(we),Math.ceil(qe));function ft(p,H,j,ce,w,x,F){p.save(),p.beginPath(),p.moveTo(H,j-ce),p.lineTo(H+ce*.85,j),p.lineTo(H,j+ce),p.lineTo(H-ce*.85,j),p.closePath(),w?(p.shadowColor=x?"#58ff7a":"#58e2ff",p.shadowBlur=14,p.fillStyle="#ffffff",p.fill(),p.strokeStyle=x?"#48ff70":"#40d8ff",p.lineWidth=2.8,p.stroke()):F?(p.fillStyle=x?"rgba(42, 168, 74, 0.36)":"rgba(54, 168, 224, 0.36)",p.fill()):(p.fillStyle=x?"#1f9c42":"#2694d4",p.fill(),p.strokeStyle=x?"#98ffb0":"#96e6ff",p.lineWidth=1.8,p.stroke()),p.restore()}function ve(p,H){let j=h0;l.clearRect(0,0,j,u0),l.save();let ce=p.miniGame||{mode:"none"},w=!!p.wiperLocked,x=fe=>String(Math.max(0,Math.min(999999,Math.floor(fe)))),F=ce.mode==="stack"?`x${Math.max(0,ce.stackFreeCoins||0)}`:ce.mode==="mary"?`+${Math.min(999,Math.floor(ce.maryTotalWin||0))}`:ce.mode==="hats"?"PICK":`x${Math.max(0,Math.min(99,p.pendingSpins||0))}`,b=(p.bonusCardFlash||0)>.1,M=ts().hasRewardedAd,D=[{txt:p.muted?"MUTE":"SFX",active:!!p.muted,activeCol:"#ff7a7a"},{txt:"INFO",active:!!p.showRules,activeCol:"#ffe680"},{txt:M?"AD +40":"FREE",active:!!p.showSupplyModal||M,activeCol:M?"#ffae38":"#ffd86b"},{txt:"DAILY",active:!!p.showSupplyModal,activeCol:"#ffd86b"},{txt:w?"HELD":"LOCK",active:w,activeCol:"#74ffaa"}],X=c0(),W=[{cx:76,x1:141,title:X[0],titleCol:"#fff3c4",val:x(p.jp1),core:"#ffd86a",glow:"rgba(255,196,72,0.42)"},{cx:229,x1:293,title:X[1],titleCol:"#ffe6a8",val:x(p.jp2),core:"#ffd262",glow:"rgba(255,180,68,0.42)"},{cx:384,x1:449,title:X[2],titleCol:"#ffdca0",val:x(p.jp3),core:"#ffca5a",glow:"rgba(255,156,78,0.44)"},{cx:539,x1:603,title:X[3],titleCol:"#fff2a0",val:x(p.allPool),core:"#ffe278",glow:"rgba(255,218,86,0.55)"},{cx:693,x1:757,title:X[4],titleCol:"#a6f4ff",val:F,core:b?"#ffffff":"#ffd86a",glow:b?"rgba(255,244,160,0.92)":"rgba(255,196,86,0.44)"}],G='"Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif';W.forEach((fe,be)=>{let he=D[be];if(he&&he.txt){l.save();let pe=he.txt.length>5?48:40,Ae=15,Oe=fe.x1-pe-4,T=42;Lt(l,Oe,T,pe,Ae,4.5),l.fillStyle=he.active?"rgba(42, 16, 18, 0.92)":"rgba(26, 12, 14, 0.72)",l.fill(),l.lineWidth=1,l.strokeStyle=he.active?he.activeCol:"rgba(240, 200, 118, 0.45)",l.stroke(),l.textAlign="center",l.textBaseline="middle",l.font='800 9.5px "Segoe UI", Arial, sans-serif',l.fillStyle=he.active?he.activeCol:"rgba(255, 232, 178, 0.88)",l.fillText(he.txt,Oe+pe*.5,T+Ae*.5+.5,pe-4),l.restore()}l.save(),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round";let ge=fe.title.length>5?20:24;l.font=`900 ${ge}px ${G}`,l.shadowColor="rgba(0, 0, 0, 0.72)",l.shadowBlur=4,l.strokeStyle="#240508",l.lineWidth=5.5,l.strokeText(fe.title,fe.cx,69,122);let ie=l.createLinearGradient(0,56,0,80);ie.addColorStop(0,"#ffffff"),ie.addColorStop(.55,fe.titleCol),ie.addColorStop(1,"#d89632"),l.fillStyle=ie,l.fillText(fe.title,fe.cx,69,122),l.restore(),l.save(),l.translate(fe.cx,114),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round",l.font=`900 50px ${G}`,l.shadowColor=fe.glow,l.shadowBlur=9,l.strokeStyle="#1c0406",l.lineWidth=6.2,l.strokeText(fe.val,0,0,122);let _e=l.createLinearGradient(0,-24,0,24);_e.addColorStop(0,"#fffbe0"),_e.addColorStop(.45,fe.core),_e.addColorStop(1,"#b27418"),l.fillStyle=_e,l.fillText(fe.val,0,0,122),l.restore()});let Z=p.ambientTier||"idle",P=p.ambientColorHex||16762980,k=P>>16&255,V=P>>8&255,ne=P&255,ae=fe=>{if(Z==="all"){let be=[[255,68,96],[255,198,48],[64,255,128],[48,224,255],[196,88,255],[255,92,198]];return be[(fe+H)%be.length]}return Z==="jp3"?[[255,56,72],[255,220,72],[56,232,255]][(fe+H)%3]:Z==="jp2"?(fe+H)%2===0?[208,84,255]:[255,224,88]:Z==="jp1"?[255,226,92]:Z==="medium"?[[56,228,255],[255,86,188],[76,255,126],[255,218,72]][(fe+H)%4]:Z==="small"?(fe+H)%2===0?[k,V,ne]:[255,234,148]:[255,214,108]},oe=(fe,be,he,ge,ie)=>{let[_e,pe,Ae]=ie,Oe=l.createRadialGradient(fe,be,2,fe,be,he);Oe.addColorStop(0,`rgba(255, 254, 240, ${ge.toFixed(3)})`),Oe.addColorStop(.45,`rgba(${_e}, ${pe}, ${Ae}, ${(ge*.65).toFixed(3)})`),Oe.addColorStop(1,`rgba(${_e}, ${pe}, ${Ae}, 0)`),l.fillStyle=Oe,l.beginPath(),l.arc(fe,be,he,0,Math.PI*2),l.fill()},ye=Z!=="idle";[19,71,124,176,228,281,333,384,435,488,540,592,645,697,749].forEach((fe,be)=>{if(ye||(be+H)%2===0){let he=ye?(be+H)%2===0?.82:.34:.42;oe(fe,15,ye?28:22,he,ae(be))}}),[[38,224],[91,234],[139,216],[190,234],[242,222],[292,240],[344,220],[384,190],[426,220],[476,240],[526,222],[578,234],[629,216],[677,234],[730,224]].forEach(([fe,be],he)=>{if(ye||(he+H)%2===1){let ge=ye?(he+H)%2===1?.78:.3:.36;oe(fe,be,ye?30:24,ge,ae(he+2))}}),l.restore(),c.needsUpdate=!0}function ze(p,H,j,ce){let w=j.miniGame||{mode:"none"};p.save(),Lt(p,K.x,K.y,K.w,K.h,8),p.clip();let x=p.createLinearGradient(K.x,K.y,K.x,K.y+K.h);H?(x.addColorStop(0,"#140810"),x.addColorStop(.6,"#18080c"),x.addColorStop(1,"#160c04")):(x.addColorStop(0,"#6a1220"),x.addColorStop(.45,"#861420"),x.addColorStop(.76,"#6e1018"),x.addColorStop(1,"#964e10")),p.fillStyle=x,p.fillRect(K.x,K.y,K.w,K.h),w.mode==="mary"?He(p,H,j,ce):w.mode==="stack"?We(p,H,j,ce):w.mode==="hats"?Mt(p,H,j,ce):Ee(p,H,j,ce),tt(p,H,j,ce),mt(p,H,j),H||(p.fillStyle="rgba(255, 255, 255, 0.04)",p.beginPath(),p.moveTo(K.x+64,K.y),p.lineTo(K.x+168,K.y),p.lineTo(K.x-16,K.y+K.h),p.lineTo(K.x-108,K.y+K.h),p.closePath(),p.fill()),p.restore()}function Ee(p,H,j,ce){let w=j.slot,x=w.winLines||[],F=new Set(x.map(ae=>ae.lineId)),b=.55+.45*Math.sin(ce*.018);p.save(),Lt(p,Le,Ge,we,qe,6),p.clip(),H?(p.fillStyle="#1b1d22",p.fillRect(Le,Ge,we,qe)):p.drawImage(yt,Le,Ge,we,qe);let M=vo.length,D=6,X=5,W=Rt-D*2,G=je-X*2,Z=Math.min(W,G)*.9;for(let ae=0;ae<3;ae++){let oe=Le+ae*Rt,ye=!!w.reelStopped[ae],Be=w.reelPos[ae],Se=Math.floor(Be);for(let fe=0;fe<3;fe++){let be=oe+D,he=Ge+fe*je+X,ge=ye&&w.targetGrid?(w.targetGrid[fe][ae]%M+M)%M:((Se+fe*3+ae)%M+M)%M,ie=U[vo[ge]],_e=ye?1:Math.max(.24,Math.abs(Math.cos(ce*.011+ae*1.15+fe*.65)));if(p.save(),p.translate(be+W*.5,he+G*.5),p.scale(_e,1),Lt(p,-W*.5,-G*.5,W,G,10),H)p.fillStyle=ye?"rgba(54, 24, 34, 0.35)":"rgba(92, 46, 20, 0.45)",p.fill(),p.strokeStyle=ye?"rgba(244, 200, 100, 0.25)":"rgba(255, 224, 120, 0.65)",p.lineWidth=2,p.stroke();else{let pe=p.createLinearGradient(0,-G*.5,0,G*.5);ye?(pe.addColorStop(0,"rgba(255, 252, 244, 0.96)"),pe.addColorStop(1,"rgba(242, 232, 224, 0.94)")):(pe.addColorStop(0,"rgba(255, 238, 198, 0.95)"),pe.addColorStop(1,"rgba(246, 204, 134, 0.92)")),p.fillStyle=pe,p.fill(),p.strokeStyle=ye?"rgba(220, 174, 88, 0.85)":"#ffe47a",p.lineWidth=ye?2.2:3,p.stroke()}ie&&(p.globalAlpha=H?.28:1,p.drawImage(ie,-Z*.5,-Z*.5,Z,Z),p.globalAlpha=1),p.restore()}}if(w.winFlash>.05&&x.length>0){let ae=(oe,ye)=>[Le+(ye+.5)*Rt,Ge+(oe+.5)*je];for(let oe of x){let ye=oe.lineId==="diag1"||oe.lineId==="diag2",Be=ye?"#48ff78":"#ffe248";for(let[be,he]of oe.cells)p.save(),p.fillStyle=ye?`rgba(72, 255, 120, ${(.22*b).toFixed(3)})`:`rgba(255, 224, 72, ${(.24*b).toFixed(3)})`,p.fillRect(Le+he*Rt+3,Ge+be*je+3,Rt-6,je-6),p.strokeStyle=Be,p.lineWidth=4,p.strokeRect(Le+he*Rt+4,Ge+be*je+4,Rt-8,je-8),p.restore();let Se=ae(oe.cells[0][0],oe.cells[0][1]),fe=ae(oe.cells[2][0],oe.cells[2][1]);p.save(),p.shadowColor=Be,p.shadowBlur=14,p.strokeStyle=Be,p.lineWidth=7,p.lineCap="round",p.beginPath(),p.moveTo(Se[0],Se[1]),p.lineTo(fe[0],fe[1]),p.stroke(),p.strokeStyle="#ffffff",p.lineWidth=2.6,p.stroke(),p.restore()}w.isAllWin&&(p.save(),p.fillStyle="rgba(20, 8, 24, 0.82)",Lt(p,Le+46,Ge+qe*.5-38,we-92,76,12),p.fill(),p.strokeStyle="#ffe868",p.lineWidth=4.5,p.stroke(),p.font='900 36px "Arial Black", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#fff07c",p.fillText("MEGA FULL BOARD!",Le+we*.5,Ge+qe*.5+1,we-110),p.restore())}p.restore(),p.strokeStyle=H?"rgba(255, 210, 100, 0.35)":"#f2c864",p.lineWidth=3.2,Lt(p,Le,Ge,we,qe,6),p.stroke();let P=K.x+13,k=K.x+Me-13;for(let ae=0;ae<3;ae++){let oe=Ge+(ae+.5)*je,ye=F.has(`row${ae}`);ft(p,P,oe,10.5,ye,!1,H),ft(p,k,oe,10.5,ye,!1,H)}let V=F.has("diag1"),ne=F.has("diag2");ft(p,P,Ge+7,10,V,!0,H),ft(p,k,Ge+qe-7,10,V,!0,H),ft(p,k,Ge+7,10,ne,!0,H),ft(p,P,Ge+qe-7,10,ne,!0,H)}function He(p,H,j,ce){let w=j.miniGame,x=K.x+10,F=le+6,b=Me-16,M=me-12,D=b/4,X=M/4,W=((w.maryIndex||0)%12+12)%12,G=(W+11)%12;p.fillStyle=H?"#0e0a1a":"#1b1036",Lt(p,x,F,b,M,8),p.fill(),bo.forEach((oe,ye)=>{let Be=x+oe.col*D+3,Se=F+oe.row*X+3,fe=D-6,be=X-6,he=ye===W,ge=ye===G&&w.maryPhase==="running",ie=oe.type==="out";p.save(),Lt(p,Be,Se,fe,be,7),he?(p.shadowColor=ie?"#ff384c":"#ffe858",p.shadowBlur=18,p.fillStyle=ie?"#d81e30":"#ffd838"):ge?p.fillStyle=H?"rgba(255, 206, 80, 0.35)":"#5c3c14":p.fillStyle=H?ie?"#2c0a12":"#141428":ie?"#64101c":oe.type==="jackpot"?"#4a186e":"#282452",p.fill(),p.strokeStyle=he?"#ffffff":ie?"#ff5c6c":"#e2b858",p.lineWidth=he?3.5:1.6,p.stroke();let _e=U[oe.id];if(_e){let Ae=Math.min(fe,be)*.68;p.globalAlpha=H?he?.95:.38:1,p.drawImage(_e,Be+(fe-Ae)*.5,Se+2,Ae,Ae),p.globalAlpha=1}let pe=oe.type==="item"?`${Math.floor(j.fruitScores[oe.itemIdx]||20)}`:oe.title;p.font='900 15px "Arial Black", "Microsoft YaHei", sans-serif',p.textAlign="center",p.textBaseline="bottom",p.fillStyle=he?"#1e0e04":ie?"#ff98a4":"#ffe892",p.fillText(pe,Be+fe*.5,Se+be-2),p.restore()});let Z=x+D+8,P=F+X+8,k=D*2-16,V=X*2-16;p.save(),Lt(p,Z,P,k,V,10),p.fillStyle=H?"#160c24":"#2a1242",p.fill(),p.strokeStyle="#ffd85c",p.lineWidth=3,p.stroke(),p.textAlign="center",p.textBaseline="middle",p.font='900 24px "Arial Black", "Segoe UI", Arial, sans-serif',p.fillStyle="#ffe878",p.fillText("MAGIC WHEEL",Z+k*.5,P+28,k-16),p.font='900 38px "Arial Black", Impact, sans-serif',p.fillStyle="#ffffff",p.fillText(`+${Math.floor(w.maryTotalWin||0)}`,Z+k*.5,P+V*.53);let ne=Math.sin(ce*.014)>0;p.font='700 16px "Segoe UI", Arial, sans-serif',p.fillStyle=w.maryPhase==="running"?ne?"#78f4ff":"#ffd878":"#98ff9c";let ae=w.maryPhase==="running"?"Tap Screen / LOCK to Stop!":w.maryLastMsg||"Settling Coins...";p.fillText(ae,Z+k*.5,P+V-20,k-14),p.restore()}function We(p,H,j,ce){let w=j.miniGame,x=w.stackCounts||[0,0,0,0,0,0,0,0],F=K.x+10,b=le+6,M=Me-16,D=me-12;p.save(),Lt(p,F,b,M,D,8),p.fillStyle=H?"#0a141c":"#102436",p.fill(),p.strokeStyle="#52e4ff",p.lineWidth=2.6,p.stroke(),p.fillStyle=H?"#102030":"#183854",p.fillRect(F+2,b+2,M-4,38),p.textBaseline="middle",p.font='800 18px "Segoe UI", Arial, sans-serif',p.textAlign="left",p.fillStyle="#ffe878",p.fillText(`COIN STACK \xB7 ${Math.ceil(w.stackTimer||0)}s`,F+14,b+21),p.textAlign="center",p.fillStyle="#78f4ff",p.fillText(`FREE: ${w.stackFreeCoins||0}`,F+M*.54,b+21),p.textAlign="right",p.fillStyle="#88ff92",p.fillText(`EST +${Math.floor(w.stackPreviewWin||0)}`,F+M-14,b+21);let X=54,W=F+X,G=b+46,Z=M-X-12,P=D-84,k=Z/8,V=P/6,ne=["#40d8ff","#48f088","#d2f648","#ffbe38","#ff6448","#ff48d8"];for(let ye=0;ye<6;ye++){let Be=G+(5-ye)*V;p.font='900 15px "Arial Black", sans-serif',p.textAlign="right",p.textBaseline="middle",p.fillStyle=ne[ye],p.fillText(`\xD7${dd[ye]}`,W-6,Be+V*.5),p.strokeStyle="rgba(140, 210, 255, 0.14)",p.lineWidth=1,p.beginPath(),p.moveTo(W,Be+V),p.lineTo(W+Z,Be+V),p.stroke()}let ae=Math.max(0,...x),oe=.65+.35*Math.sin(ce*.015);for(let ye=0;ye<8;ye++){let Be=W+ye*k+4,Se=k-8,fe=Math.min(6,x[ye]||0),be=fe>0&&fe===ae;for(let ge=0;ge<6;ge++){let ie=G+(5-ge)*V+3,_e=V-6,pe=ge<fe;Lt(p,Be,ie,Se,_e,4),pe?(p.save(),be&&ge===fe-1&&(p.shadowColor=ne[ge],p.shadowBlur=12*oe),p.fillStyle=ne[ge],p.globalAlpha=H?.72:1,p.fill(),p.strokeStyle="#ffffff",p.lineWidth=be?1.8:1,p.stroke(),p.restore()):H||(p.fillStyle="rgba(255, 255, 255, 0.06)",p.fill())}let he=q[gs[ye].id];he&&(p.globalAlpha=H?.45:1,p.drawImage(he,W+ye*k+(k-30)*.5,G+P+4,30,30),p.globalAlpha=1)}p.restore()}function Mt(p,H,j,ce){let w=j.miniGame,x=K.x+10,F=le+6,b=Me-16,M=me-12;p.save(),Lt(p,x,F,b,M,8);let D=p.createLinearGradient(x,F,x,F+M);if(H?(D.addColorStop(0,"#160824"),D.addColorStop(1,"#200a14")):(D.addColorStop(0,"#2a0e4e"),D.addColorStop(.65,"#4c1456"),D.addColorStop(1,"#681624")),p.fillStyle=D,p.fill(),p.strokeStyle="#f6c858",p.lineWidth=2.8,p.stroke(),!H)for(let V=0;V<3;V++){let ne=x+b*(.2+V*.3),ae=p.createRadialGradient(ne,F+M*.72,10,ne,F+M*.72,82);ae.addColorStop(0,"rgba(255, 236, 150, 0.36)"),ae.addColorStop(1,"rgba(255, 236, 150, 0)"),p.fillStyle=ae,p.beginPath(),p.arc(ne,F+M*.72,82,0,Math.PI*2),p.fill()}let X=w.hatsPhase==="preview"?"Watch the Top Prize Hat!":w.hatsPhase==="shuffle"?"Shuffling... Keep Your Eyes on It!":w.hatsPhase==="pick"?"Tap a Hat (1/2/3) or Press LOCK!":w.hatsResultText||"Prize Revealed!";p.font='900 22px "Arial Black", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#fff098",p.fillText(X,x+b*.5,F+28,b-24);let W=[x+b*.2,x+b*.5,x+b*.8],G=F+M*.66,Z=w.hatVisualX||[0,1,2],P=w.hatPrizes||[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],k=.5+.5*Math.sin(ce*.012);for(let V=0;V<3;V++){let ne=Z[V],ae=W[0]+ne*(W[1]-W[0]),oe=w.hatsPicked===V,ye=w.hatsPhase==="preview"||w.hatsPhase==="reveal"&&(oe||w.hatsRevealAll),Be=ye?oe?-64:-48:w.hatsPhase==="pick"?-5*k:0,Se=w.hatsPhase==="shuffle"?-Math.abs(Math.sin(ne*Math.PI))*20:0;if(p.fillStyle=H?"rgba(255, 200, 80, 0.22)":"rgba(20, 6, 26, 0.55)",p.beginPath(),p.ellipse(ae,G+28,56,14,0,0,Math.PI*2),p.fill(),ye){let be=P[V];p.save(),Lt(p,ae-52,G-14,104,42,8),p.fillStyle=be.big?"#ff4080":"#1c5488",p.fill(),p.strokeStyle=be.big?"#fff068":"#78e8ff",p.lineWidth=3,p.stroke(),p.font='900 22px "Arial Black", "Microsoft YaHei", sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#ffffff",p.fillText(be.label,ae,G+8),p.restore()}p.save(),p.translate(ae,G+Be+Se),oe&&w.hatsPhase==="reveal"&&p.rotate(-.18),w.hatsPhase==="pick"&&(p.shadowColor="#ffd864",p.shadowBlur=10+10*k);let fe=p.createLinearGradient(-38,-48,38,16);fe.addColorStop(0,"#c848f8"),fe.addColorStop(.45,"#7e1eb8"),fe.addColorStop(1,"#360a5c"),p.fillStyle=H?"#3a145c":fe,p.strokeStyle="#ffe278",p.lineWidth=3,p.beginPath(),p.moveTo(-30,-46),p.quadraticCurveTo(0,-52,30,-46),p.lineTo(36,14),p.lineTo(-36,14),p.closePath(),p.fill(),p.stroke(),p.fillStyle="#f2b824",p.fillRect(-34,-4,68,12),aa(p,0,-26,12,5.5,"#fff078"),p.fillStyle=H?"#4a1c74":"#9628d4",p.beginPath(),p.ellipse(0,14,52,12,0,0,Math.PI*2),p.fill(),p.stroke(),p.restore(),w.hatsPhase==="pick"&&(p.font='900 22px "Arial Black", sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#ffe878",p.fillText(`${V+1}`,W[V],G+56))}p.restore()}function tt(p,H,j,ce){var be,he,ge;let w=Ie,x=le+6,F=st,b=me-12,M=ie=>String(Math.max(0,Math.min(999999,Math.floor(ie)))),D=[{label:"COINS",val:M(j.balance),glow:(j.balance||0)<=10},{label:"SCORE",val:M(j.totalWon),glow:j.slot.winFlash>.1},{label:"WIN",val:M(j.lastWinCoins||0),glow:(j.lastWinCoins||0)>0&&j.slot.winFlash>.1}],X=Math.round(b*.182),W=Math.round(b*.022);D.forEach((ie,_e)=>{let pe=x+_e*(X+W);p.save(),Lt(p,w,pe,F,X,10);let Ae=p.createLinearGradient(w,pe,w,pe+X);H?(Ae.addColorStop(0,"#0c2838"),Ae.addColorStop(1,"#081826")):(Ae.addColorStop(0,"#72f0ff"),Ae.addColorStop(.45,"#3ec8ec"),Ae.addColorStop(1,"#1e90c0")),p.fillStyle=Ae,p.fill(),p.strokeStyle=ie.glow?"#fff278":"#ffe074",p.lineWidth=3,p.stroke(),p.textAlign="center",p.textBaseline="middle",p.lineJoin="round",p.lineCap="round",p.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.strokeStyle="#062038",p.lineWidth=5.6,p.strokeText(ie.label,w+F*.5,pe+X*.27,F-12),p.fillStyle=H?"#b8f4ff":"#fffad4",p.fillText(ie.label,w+F*.5,pe+X*.27,F-12),p.font='900 40px "Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif',p.strokeStyle="#0a1c2c",p.lineWidth=7.4,p.strokeText(ie.val,w+F*.5,pe+X*.72,F-10),p.fillStyle=ie.glow?"#fff480":"#ffffff",p.fillText(ie.val,w+F*.5,pe+X*.72,F-10),p.restore()});let G=x+3*(X+W)+8,Z=(j.mysteryFlash||0)>.05||j.miniGame&&j.miniGame.mode!=="none";p.save(),p.lineJoin="round",p.lineCap="round",p.font='900 23px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#240808",p.lineWidth=5.4,p.strokeText(Z?"BONUS":"MYSTERY",w+F*.5,G+13,F-8),p.fillStyle=Z?"#ffe868":"#ff8c78",p.fillText(Z?"BONUS":"MYSTERY",w+F*.5,G+13,F-8);let P=Math.round(F*.8),k=Math.round(b*.175),V=w+(F-P)*.5,ne=G+29;if(Lt(p,V,ne,P,k,9),p.fillStyle=H?Z?"#342408":"#181410":"#fcf8ec",p.fill(),p.strokeStyle=Z?"#fff278":"#e4a628",p.lineWidth=3.8,p.stroke(),!H){p.fillStyle="rgba(40, 32, 24, 0.28)";for(let ie=ne+8;ie<ne+k-5;ie+=8)p.fillRect(V+5,ie,P-10,2.2)}let ae=((be=j.miniGame)==null?void 0:be.mode)==="mary"?"WHEEL":((he=j.miniGame)==null?void 0:he.mode)==="stack"?"STACK":((ge=j.miniGame)==null?void 0:ge.mode)==="hats"?"HATS":"?";p.font=ae==="?"?'900 70px "Arial Rounded MT Bold", Arial, sans-serif':'900 28px "Arial Black", Arial, sans-serif',p.strokeStyle="#3a1a04",p.lineWidth=7.4,p.strokeText(ae,V+P*.5,ne+k*.54,P-10),p.fillStyle=Z?"#fff468":"#ffa814",p.fillText(ae,V+P*.5,ne+k*.54,P-10),p.restore();let oe=x+b-62;p.save(),p.lineJoin="round",p.lineCap="round",p.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#2a1004",p.lineWidth=5.4;let ye=j.pendingSpins||0,Be=ye>4?`SPINS x${ye}`:"SPINS";p.strokeText(Be,w+F*.5,oe+11,F-8),p.fillStyle="#ffe878",p.fillText(Be,w+F*.5,oe+11,F-8),Lt(p,w+4,oe+28,F-8,34,16),p.fillStyle=H?"#0e283c":"#2ea6dc",p.fill(),p.strokeStyle="#ffde74",p.lineWidth=2.6,p.stroke();let Se=Math.min(4,ye),fe=.72+.28*Math.sin(ce*.015);for(let ie=0;ie<4;ie++){let _e=w+26+ie*((F-52)/3),pe=oe+45,Ae=ie<Se||ye===0&&ie<2;p.beginPath(),p.arc(_e,pe,11,0,Math.PI*2),ie<Se?(p.shadowColor="#ff50c8",p.shadowBlur=12*fe,p.fillStyle="#ff6ae0",p.fill(),p.strokeStyle="#ffffff",p.lineWidth=2.2,p.stroke()):H||(p.fillStyle=Ae?"#d854b8":"#24669c",p.fill(),p.strokeStyle="#d4eaff",p.lineWidth=1.8,p.stroke())}p.restore()}function mt(p,H,j){let ce=K.y+K.h-de+2,w=de-6,x=(K.w-14)/8;for(let F=0;F<8;F++){let b=K.x+7+F*x,M=x-4,D=Math.floor(j.fruitScores[F]||0),X=j.fruitScoreFlash[F]||0,W=gs[F];p.save(),Lt(p,b,ce,M,w,8);let G=p.createLinearGradient(b,ce,b,ce+w);H?(G.addColorStop(0,X>.1?"#3a4e18":"#241408"),G.addColorStop(1,"#140a04")):X>.1?(G.addColorStop(0,"#fff280"),G.addColorStop(1,"#e69818")):(G.addColorStop(0,"#f2981c"),G.addColorStop(.55,"#c25216"),G.addColorStop(1,"#842410")),p.fillStyle=G,p.fill(),p.strokeStyle=X>.1?"#ffffff":"#ffe478",p.lineWidth=X>.1?3.5:2.6,p.stroke();let Z=q[W.id];if(Z){p.save(),Lt(p,b+2,ce+2,M-4,w-4,6),p.clip();let k=Math.min(M*.94,w*.72);p.globalAlpha=H?.36:1,p.drawImage(Z,b+(M-k)*.5,ce+w-k*.88,k,k),p.globalAlpha=1,p.restore()}let P=Math.round(w*.42);Lt(p,b+4,ce+4,M-8,P,6),p.fillStyle=H?"#281608":"#e87c14",p.fill(),p.strokeStyle="#ffdc70",p.lineWidth=1.8,p.stroke(),p.lineJoin="round",p.lineCap="round",p.font='900 46px "Arial Rounded MT Bold", "YouYuan", "Trebuchet MS", sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#140a04",p.lineWidth=8.2,p.strokeText(String(D),b+M*.5,ce+4+P*.53),p.fillStyle=X>.1?"#ffffff":D>=85?"#ffe858":"#8ef4ff",p.fillText(String(D),b+M*.5,ce+4+P*.53),p.restore()}}let vt="",Dt="",$="",qt="",_t=0;function Nt(p){let H=p.slot,j=p.miniGame||{mode:"none"},ce=H.phase!=="idle"||j.mode&&j.mode!=="none"||(p.mysteryFlash||0)>.05,w=performance.now(),x=(p.bonusCardFlash||0)>.08,F=p.ambientTier||"idle",M=Math.floor(w/(F==="all"||F==="jp3"?85:F!=="idle"||x?120:360))%6,D=`${M}|${F}|${p.ambientColorHex||0}|${x?1:0}|${p.muted?1:0}|${p.showRules?1:0}|${p.showSupplyModal?1:0}|${p.wiperLocked?1:0}|${j.mode}|${Math.ceil(j.stackTimer||0)}|${j.stackFreeCoins||0}|${Math.floor(j.maryTotalWin||0)}|${j.maryRound||0}|${Math.floor(p.jp1)}|${Math.floor(p.jp2)}|${Math.floor(p.jp3)}|${Math.floor(p.allPool)}|${p.pendingSpins}`;D!==Dt&&(Dt=D,ve(p,M));let X=p.supply||{},W=`${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${p.balance<ht.ENERGY_CAP?X.energyNextSec||0:-1}`;W!==qt&&(qt=W,I(p));let G=p.showRankModal&&p.rankTab==="friends"&&isWeChat?Math.floor(w/220):0,Z=`${(p.splashTimer||0)>0?1:0}|${p.showAgeModal?1:0}|${p.showSettingsModal?1:0}|${p.bgmEnabled?1:0}|${p.sfxEnabled?1:0}|${p.muted?1:0}|${p.wiperLocked?1:0}|${p.showRankModal?1:0}|${p.rankTab||""}|${p.rankOpenCount||0}|${G}|${p.showRules?1:0}|${p.showSupplyModal?1:0}|${p.toastMsg||""}|${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${Math.floor(p.bigWinCount||0)}|${X.energyNextSec||0}|${X.adSimRemain||0}|${X.dailyAdCount||0}|${X.dailyReliefCount||0}|${X.lastSignInDate||""}|${X.statusMsg||""}`;if(Z!==$&&($=Z,_(p)),ce&&w-_t<32)return;let P=p.fruitScores.map((V,ne)=>`${Math.floor(V)}${p.fruitScoreFlash[ne]>.1?"!":""}`).join(","),k=ce?`LIVE_${Math.floor(w/32)}_${Q}`:`${Q}|${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${Math.floor(p.lastWinCoins||0)}|${p.pendingSpins}|${P}`;k!==vt&&(vt=k,ce&&(_t=w),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,e),ze(i,!1,p,w),s.needsUpdate=!0)}return{screenTexture:s,backboardTexture:a,backboardEmissiveTex:r,topHudTexture:c,rulesTexture:f,supplyTexture:g,balanceBadgeTexture:A,cursorIdleTexA:L,cursorIdleTexB:S,cursorFlashTex:E,popupTextures:z,render:Nt}}var Vs,oa,hM,uM,h0,u0,zn,vo,gs,bo,dd,dM,fM,pM,mM,tn,fd,To=ni(()=>{Qi();Os();Mo();_o();Vs={x:618,y:174,w:136,h:50};oa=[{id:"m8",name:"Master \xB7 Grand Magician",shortName:"Grand Magician",unlockTitle:"Grand Magician",titleColor:"#ff7ae2",rewardCoins:3880,score:88e3,badge:"S+",color:"#e63c6e"},{id:"m7",name:"Master \xB7 Legend Pusher",shortName:"Legend Pusher",unlockTitle:"Legend Pusher",titleColor:"#ffa74a",rewardCoins:2200,score:38e3,badge:"S",color:"#ea8622"},{id:"m6",name:"Master \xB7 Diamond Ace",shortName:"Diamond Ace",unlockTitle:"Diamond Ace",titleColor:"#6ad8ff",rewardCoins:1500,score:18e3,badge:"A+",color:"#2ca2e8"},{id:"m5",name:"Master \xB7 Gold Striker",shortName:"Gold Striker",unlockTitle:"Gold Striker",titleColor:"#ffe066",rewardCoins:1e3,score:8e3,badge:"A",color:"#d6a428"},{id:"m4",name:"Master \xB7 Emerald Pro",shortName:"Emerald Pro",unlockTitle:"Emerald Pro",titleColor:"#62f2a2",rewardCoins:600,score:3500,badge:"B+",color:"#2db86c"},{id:"m3",name:"Master \xB7 Silver Ace",shortName:"Silver Ace",unlockTitle:"Silver Ace",titleColor:"#dce8fa",rewardCoins:400,score:1500,badge:"B",color:"#7e94b8"},{id:"m2",name:"Master \xB7 Bronze Star",shortName:"Bronze Star",unlockTitle:"Bronze Star",titleColor:"#eba56c",rewardCoins:250,score:500,badge:"C",color:"#b8703b"},{id:"m1",name:"Trial \xB7 Rising Spark",shortName:"Rising Spark",unlockTitle:"Rising Spark",titleColor:"#8cd8ff",rewardCoins:150,score:150,badge:"D",color:"#5889ab"}];hM=960,uM=662,h0=768,u0=260,zn={x:144,y:350,w:480,h:331},vo=["FAN","HAT","BOX","ORB","GEM","UMBRELLA","POT","CUPS","MAGICIAN"],gs=[{id:"FAN",label:"Orange",scoreIdx:0,glow:"#ff9638",rgb:[255,150,56]},{id:"HAT",label:"Apple",scoreIdx:1,glow:"#ff4858",rgb:[255,72,88]},{id:"BOX",label:"Blueberry",scoreIdx:2,glow:"#3ec4ff",rgb:[62,196,255]},{id:"ORB",label:"Watermelon",scoreIdx:3,glow:"#44ee72",rgb:[68,238,114]},{id:"GEM",label:"Grape",scoreIdx:4,glow:"#be64ff",rgb:[190,100,255]},{id:"UMBRELLA",label:"Peach",scoreIdx:5,glow:"#ff5eb8",rgb:[255,94,184]},{id:"POT",label:"Cherry",scoreIdx:6,glow:"#ff5260",rgb:[255,82,96]},{id:"CUPS",label:"Lemon",scoreIdx:7,glow:"#ffdc48",rgb:[255,220,72]}],bo=[{type:"item",itemIdx:0,id:"FAN",title:"Orange",col:0,row:0},{type:"item",itemIdx:1,id:"HAT",title:"Apple",col:1,row:0},{type:"item",itemIdx:2,id:"BOX",title:"Blueberry",col:2,row:0},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:3,row:0},{type:"item",itemIdx:3,id:"ORB",title:"Watermelon",col:3,row:1},{type:"bonus",itemIdx:-1,id:"X2",title:"x2",col:3,row:2},{type:"item",itemIdx:4,id:"GEM",title:"Grape",col:3,row:3},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:2,row:3},{type:"item",itemIdx:5,id:"UMBRELLA",title:"Peach",col:1,row:3},{type:"item",itemIdx:6,id:"POT",title:"Cherry",col:0,row:3},{type:"jackpot",itemIdx:-1,id:"MAGICIAN",title:"MAGIC",col:0,row:2},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:0,row:1}],dd=[1,2,4,8,15,30],dM=[-1.0349,-.7393,-.4436,-.1479,.1479,.4436,.7393,1.0396],fM=.104,pM=.296,mM=2.28,tn={width:2.64,height:3.4,bottomY:.22,topY:3.62,z:0,coinPlaneZ:.06,chutes:{left:{x:-.4529,y:3.62},right:{x:.4529,y:3.62}},wipers:{leftPivot:{x:-.5456,y:3.2731},rightPivot:{x:.5456,y:3.2731},armLen:.36},wheel:{centerY:2.2385,width:2.192,height:1.507},bonusRail:{y:1.216,xMin:-.74,xMax:.74,halfW:.17},channels:{y:.7373,radius:fM,totalWidth:mM,xs:dM,halfSpacing:pM*.5}},fd={topHudHeightNorm:204/1376,topButtons:{mute:{u0:.01,u1:.19,v0:0,v1:.11},rules:{u0:.2,u1:.39,v0:0,v1:.11},reset:{u0:.4,u1:.59,v0:0,v1:.11},swing:{u0:.8,u1:.99,v0:0,v1:.11}},chutes:tn.chutes,wipers:tn.wipers,bonusRail:tn.bonusRail,channels:tn.channels}});function pd(n,e={}){var O,B,q,N,Q,te,K;let t=e.textureWidth||256,i=e.textureHeight||128,s=(O=e.clipBias)!=null?O:.002,a=new gt((B=e.steelTint)!=null?B:14081768),r=new gt((q=e.baseSteelCol)!=null?q:3883596),o=(N=e.reflectivity)!=null?N:.84,l=(Q=e.brushedStrength)!=null?Q:.0025,c=(te=e.topShadowStrength)!=null?te:.42,u=(K=e.sideBias)!=null?K:0,d=new $n(t,i,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),f=new jt,m=new bi({uniforms:{tDiffuse:{value:d.texture},textureMatrix:{value:f},uSteelTint:{value:a},uBaseSteel:{value:r},uReflectivity:{value:o},uBrushed:{value:l},uTopShadow:{value:c},uSideBias:{value:u}},vertexShader:`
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
    `,side:Gi}),y=new Je(n,m),h=new fi,g=new ee,_=new ee,R=new ee,v=new jt,A=new ee(0,0,-1),I=new dn,L=new ee,S=new ee,E=new dn,z=new Dn;function U(de,le,me,Me=[]){if(y.updateMatrixWorld(!0),_.setFromMatrixPosition(y.matrixWorld),R.setFromMatrixPosition(me.matrixWorld),v.extractRotation(y.matrixWorld),g.set(0,0,1).applyMatrix4(v).normalize(),L.subVectors(_,R),L.dot(g)>0)return;L.reflect(g).negate(),L.add(_),v.extractRotation(me.matrixWorld),A.set(0,0,-1).applyMatrix4(v).add(R),S.subVectors(_,A),S.reflect(g).negate(),S.add(_),z.position.copy(L),z.up.set(0,1,0).applyMatrix4(v).reflect(g),z.lookAt(S),z.far=me.far,z.near=me.near,z.fov=me.fov,z.aspect=me.aspect,z.updateMatrixWorld(),z.projectionMatrix.copy(me.projectionMatrix),f.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.multiply(z.projectionMatrix),f.multiply(z.matrixWorldInverse),f.multiply(y.matrixWorld),h.setFromNormalAndCoplanarPoint(g,_),h.applyMatrix4(z.matrixWorldInverse),I.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let Ie=z.projectionMatrix;E.x=(Math.sign(I.x)+Ie.elements[8])/Ie.elements[0],E.y=(Math.sign(I.y)+Ie.elements[9])/Ie.elements[5],E.z=-1,E.w=(1+Ie.elements[10])/Ie.elements[14],I.multiplyScalar(2/I.dot(E)),Ie.elements[2]=I.x,Ie.elements[6]=I.y,Ie.elements[10]=I.z+1-s,Ie.elements[14]=I.w;let st=de.getRenderTarget(),ue=de.getScissorTest(),Re=de.toneMapping,Le=de.toneMappingExposure,Ge=[];y.visible=!1;for(let we=0;we<Me.length;we++){let qe=Me[we];qe&&(Ge.push([qe,qe.visible]),qe.visible=!1)}de.setScissorTest(!1),de.setRenderTarget(d),de.setViewport(0,0,t,i),de.toneMapping=Fs,de.toneMappingExposure=1.18,de.setClearColor(0,0),de.clear(!0,!0,!1),de.render(le,z),y.visible=!0;for(let we=0;we<Ge.length;we++)Ge[we][0].visible=Ge[we][1];de.toneMapping=Re,de.toneMappingExposure=Le,de.setRenderTarget(st),de.setScissorTest(ue)}return{mesh:y,updateMirror:U,renderTarget:d}}function p0(n,e,t,i={}){var O;let s=i.textureWidth||256,a=i.textureHeight||128,r=(O=i.clipBias)!=null?O:.002,o=new $n(s,a,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),l=new jt,c=new gt(16762980),u=new bi({uniforms:{tDiffuse:{value:o.texture},worldTextureMatrix:{value:l},uAmbientColor:{value:c},uAmbientBoost:{value:0}},vertexShader:`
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
    `,side:Gi}),d=new Je(n,u),f=new Je(e,u),m=new mn;m.name="redAcrylicMirrorTops3D",m.add(d,f);let y=new fi,h=new ee(0,1,0),g=new ee(0,t,.72),_=new ee,R=new jt,v=new ee(0,0,-1),A=new dn,I=new ee,L=new ee,S=new dn,E=new Dn;function z(B,q=0){c.setHex(B||16762980),u.uniforms.uAmbientBoost.value=q}function U(B,q,N,Q=[]){if(_.setFromMatrixPosition(N.matrixWorld),g.set(0,t,.72),I.subVectors(g,_),I.dot(h)>0)return;I.reflect(h).negate(),I.add(g),R.extractRotation(N.matrixWorld),v.set(0,0,-1).applyMatrix4(R).add(_),L.subVectors(g,v),L.reflect(h).negate(),L.add(g),E.position.copy(I),E.up.set(0,1,0).applyMatrix4(R).reflect(h),E.lookAt(L),E.far=N.far,E.near=N.near,E.fov=N.fov,E.aspect=N.aspect,E.updateMatrixWorld(),E.projectionMatrix.copy(N.projectionMatrix),l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(E.projectionMatrix),l.multiply(E.matrixWorldInverse),y.setFromNormalAndCoplanarPoint(h,g),y.applyMatrix4(E.matrixWorldInverse),A.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let te=E.projectionMatrix;S.x=(Math.sign(A.x)+te.elements[8])/te.elements[0],S.y=(Math.sign(A.y)+te.elements[9])/te.elements[5],S.z=-1,S.w=(1+te.elements[10])/te.elements[14],A.multiplyScalar(2/A.dot(S)),te.elements[2]=A.x,te.elements[6]=A.y,te.elements[10]=A.z+1-r,te.elements[14]=A.w;let K=B.getRenderTarget(),de=B.getScissorTest(),le=B.toneMapping,me=B.toneMappingExposure,Me=[];m.visible=!1;for(let Ie=0;Ie<Q.length;Ie++){let st=Q[Ie];st&&(Me.push([st,st.visible]),st.visible=!1)}B.setScissorTest(!1),B.setRenderTarget(o),B.setViewport(0,0,s,a),B.toneMapping=Fs,B.toneMappingExposure=1.15,B.setClearColor(0,0),B.clear(!0,!0,!1),B.render(q,E),m.visible=!0;for(let Ie=0;Ie<Me.length;Ie++)Me[Ie][0].visible=Me[Ie][1];B.toneMapping=le,B.toneMappingExposure=me,B.setRenderTarget(K),B.setScissorTest(de)}return{group:m,leftMesh:d,rightMesh:f,updateMirror:U,setAmbient:z,renderTarget:o}}var m0=ni(()=>{Qi()});function x0(n){let{flareStartZ:e,flareEndZ:t,halfWBack:i,halfWFront:s}=jn.lowerDeck;if(n<=e)return i;if(n>=t)return s;let a=(n-e)/Math.max(.01,t-e);return i+(s-i)*a}function Ys(n){let{topY:e,lipStartZ:t,maxZ:i,lipRiseY:s}=jn.lowerDeck;if(n<=t)return{y:e,tiltRx:0};let a=Math.max(.01,i-t),r=Math.max(0,Math.min(1,(n-t)/a)),o=s*(.25*r*r+.75*r),l=s/a*(.5*r+.75);return{y:e+o,tiltRx:-Math.atan(l)}}function y0(n){let i=new Float32Array(524288),s=(l,c,u,d,f,m,y)=>{let h=Math.max(0,Math.floor((l-u*2.6)*512)),g=Math.min(511,Math.ceil((l+u*2.6)*512)),_=Math.max(0,Math.floor((c-d*2.6)*256)),R=Math.min(255,Math.ceil((c+d*2.6)*256));for(let v=_;v<=R;v++){let A=((v+.5)/256-c)/d,I=A*A;for(let L=h;L<=g;L++){let S=((L+.5)/512-l)/u,E=Math.exp(-(S*S+I));if(E<.002)continue;let z=(v*512+L)*4;i[z]+=f*E,i[z+1]+=m*E,i[z+2]+=y*E}}};for(let l=0;l<256;l++){let c=(l+.5)/256,u=.022;u+=.44*Math.exp(-(((c-.14)/.055)**2)),u+=.34*Math.exp(-(((c-.32)/.052)**2)),u+=1.05*Math.exp(-(((c-.47)/.028)**2)),u+=.18*Math.exp(-(((c-.62)/.09)**2));for(let d=0;d<512;d++){let f=(d+.5)/512,m=.38+.62*(.5+.5*Math.cos((f-.5)*Math.PI*6)),y=u*(c>.36&&c<.56?m:.68+.32*m),h=(l*512+d)*4;i[h]=y*1.02,i[h+1]=y*1,i[h+2]=y*.98,i[h+3]=1}}s(.5,.25,.15,.055,1.85,1.92,2.08);for(let l=0;l<12;l++){let c=.12+l/11*.76;s(c,.13,.011,.013,5.4,4.7,3.3)}s(.28,.055,.022,.016,3.6,3.6,3.5),s(.72,.062,.022,.016,4,3.6,2.9),s(.5,.038,.018,.014,3.1,3.2,3.4);for(let l=0;l<6;l++){let c=.22+l*.052;s(.14,c,.022,.018,5.2,3.9,1.9),s(.86,c,.022,.018,5.2,3.9,1.9)}for(let l=0;l<6;l++){let c=.24+l/5*.52;s(c,.38,.028,.02,2.8,2.85,2.95)}s(.22,.46,.02,.08,3.6,3.9,4.3),s(.78,.46,.02,.08,3.6,3.9,4.3);let a=new ar(i,512,256,Zn,mi);a.mapping=ea,a.colorSpace=rr,a.magFilter=Et,a.minFilter=Et,a.needsUpdate=!0;let r=new ia(n);r.compileEquirectangularShader();let o=r.fromEquirectangular(a);return a.dispose(),r.dispose(),o.texture}function _0(){let n=new mn;n.add(new ja(15922943,658450,.2));let e=new Zr(16774630,1.45);e.position.set(-1.35,4.8,3.6),n.add(e);let t=new Zr(16766617,.85);t.position.set(3.4,3.1,2.4),n.add(t);let i=new $r(16776437,5.4,4.2,1.15);i.position.set(-.76,.06,1.98),n.add(i);let s=new $r(16768160,6.4,4,1.15);return s.position.set(-.34,-.02,2.62),n.add(s),{group:n}}function g0(n,e,t){let s=an(128,128),a=s.getContext("2d"),r=a.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,n),r.addColorStop(.42,e),r.addColorStop(1,t),a.fillStyle=r,a.fillRect(0,0,128,128);let o=new rn(s);return o.colorSpace=zt,o}function Xs(n,e){return[n,ai-e]}function S0(n){let e=new mn;e.name="photorealMachine3DLayer";let t=new Hi,i=new Hi,s=Jn("assets/cabinet-bg.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,a=Jn("assets/cabinet-fg-rgb.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,r=Jn("assets/cabinet-fg-alpha.png",{srgb:!1,mipmaps:!1,anisotropy:4}).texture,o=Jn("assets/sprite-crown-cursor.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,l=Jn("assets/sprite-wiper-arm.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,c=Jn("assets/sprite-btn-stop.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,u=Jn("assets/sprite-btn-coin.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,d=Jn("assets/sprite-blue-pusher.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,f=Jn("assets/sprite-coin-stack.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,m=Jn("assets/pusher-mirror-front.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture;f.wrapS=Nn,f.wrapT=Nn;let y=g0("rgba(255,250,210,0.92)","rgba(255,196,74,0.45)","rgba(255,140,20,0)"),h=g0("rgba(255,255,255,0.95)","rgba(255,255,255,0.42)","rgba(255,255,255,0)"),g=new Je(new Wt(ri,ai),new un({map:s,depthTest:!1,depthWrite:!1,toneMapped:!1}));g.position.set(ri*.5,ai*.5,0),g.renderOrder=0,t.add(g);let _=new Je(new Wt(zn.w,zn.h),new un({map:n.screenTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),[R,v]=Xs(zn.x+zn.w*.5,zn.y+zn.h*.5);_.position.set(R,v,.5),_.renderOrder=10,t.add(_);let A=[];[350,417,484,551,618,685,752,819,886].forEach((Ce,bt)=>{A.push({x:63,y:Ce,phaseIdx:bt,side:-1}),A.push({x:705,y:Ce,phaseIdx:bt,side:1})});let L=new Wt(66,66),S=new un({map:h,transparent:!0,opacity:.76,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),E=new Ps(L,S,A.length);E.renderOrder=20;let z=new En,U=new gt;A.forEach((Ce,bt)=>{let[St,Fe]=Xs(Ce.x,Ce.y);z.position.set(St,Fe,.8),z.scale.setScalar(1),z.updateMatrix(),E.setMatrixAt(bt,z.matrix),E.setColorAt(bt,U.setHex(16765042))}),E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),t.add(E);let O=new un({map:h,color:16762980,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),B=O.clone(),q=new Je(new Wt(168,640),O),[N,Q]=Xs(64,614);q.position.set(N,Q,.72),q.renderOrder=18,t.add(q);let te=new Je(new Wt(168,640),B),[K,de]=Xs(704,614);te.position.set(K,de,.72),te.renderOrder=18,t.add(te);function le(Ce,bt){let Fe=an(128,128),xe=Fe.getContext("2d"),Ve=new rn(Fe);Ve.colorSpace=zt,Ve.minFilter=Et,Ve.magFilter=Et,Ve.generateMipmaps=!1;let[$e,xt,Ke]=bt.rgb||[255,190,90];function Ft(At){xe.clearRect(0,0,128,128);let rt=128*.5,Ut=128*.5,Tt=xe.createLinearGradient(0,4,0,124);Tt.addColorStop(0,"#727a86"),Tt.addColorStop(.35,"#e8eef5"),Tt.addColorStop(.7,"#9aa4b2"),Tt.addColorStop(1,"#4a525e"),xe.beginPath(),xe.arc(rt,Ut,61,0,Math.PI*2),xe.fillStyle=Tt,xe.fill(),xe.beginPath(),xe.arc(rt,Ut,55,0,Math.PI*2),xe.fillStyle="#18141c",xe.fill(),xe.save(),xe.beginPath(),xe.arc(rt,Ut,52,0,Math.PI*2),xe.clip();let Pt=xe.createRadialGradient(rt,Ut-8,4,rt,Ut,54);if(Pt.addColorStop(0,`rgba(${Math.min(255,$e+85)}, ${Math.min(255,xt+85)}, ${Math.min(255,Ke+85)}, 0.96)`),Pt.addColorStop(.52,`rgba(${$e}, ${xt}, ${Ke}, 0.95)`),Pt.addColorStop(.86,`rgba(${Math.round($e*.52)}, ${Math.round(xt*.52)}, ${Math.round(Ke*.52)}, 0.98)`),Pt.addColorStop(1,`rgba(${Math.round($e*.24)}, ${Math.round(xt*.24)}, ${Math.round(Ke*.24)}, 1.0)`),xe.fillStyle=Pt,xe.fillRect(0,0,128,128),At){xe.save(),xe.beginPath(),xe.arc(rt,Ut,45,0,Math.PI*2),xe.clip(),xe.globalAlpha=.88,xe.shadowColor="rgba(255, 255, 255, 0.45)",xe.shadowBlur=8;let $t=68;xe.drawImage(At,rt-$t*.5,Ut-$t*.5+2,$t,$t),xe.restore();let yn=xe.createRadialGradient(rt,Ut,10,rt,Ut,52);yn.addColorStop(0,"rgba(255, 255, 255, 0.04)"),yn.addColorStop(.75,`rgba(${$e}, ${xt}, ${Ke}, 0.16)`),yn.addColorStop(1,`rgba(${Math.round($e*.3)}, ${Math.round(xt*.3)}, ${Math.round(Ke*.3)}, 0.46)`),xe.fillStyle=yn,xe.fillRect(0,0,128,128)}let dt=xe.createLinearGradient(rt,Ut-52,rt,Ut-4);dt.addColorStop(0,"rgba(255, 255, 255, 0.82)"),dt.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),dt.addColorStop(1,"rgba(255, 255, 255, 0.0)"),xe.beginPath(),xe.ellipse(rt,Ut-26,36,20,0,0,Math.PI*2),xe.fillStyle=dt,xe.fill(),xe.beginPath(),xe.ellipse(rt-15,Ut-30,10,5.5,-.35,0,Math.PI*2),xe.fillStyle="rgba(255, 255, 255, 0.88)",xe.fill();let sn=xe.createRadialGradient(rt,Ut+44,4,rt,Ut+44,34);sn.addColorStop(0,"rgba(255, 255, 255, 0.56)"),sn.addColorStop(.6,`rgba(${Math.min(255,$e+70)}, ${Math.min(255,xt+70)}, ${Math.min(255,Ke+70)}, 0.22)`),sn.addColorStop(1,"rgba(255, 255, 255, 0.0)"),xe.fillStyle=sn,xe.fillRect(0,Ut+12,128,48),xe.strokeStyle="rgba(12, 8, 18, 0.52)",xe.lineWidth=5,xe.beginPath(),xe.arc(rt,Ut,51,0,Math.PI*2),xe.stroke(),xe.restore(),Ve.needsUpdate=!0}return Ft(null),po(`assets/fruit-${Ce}.png`).then(At=>Ft(At)).catch(()=>{}),Ve}let me=[164,227,290,353,416,479,542,605],Me=new Wt(72,72),Ie=new Wt(52,52),st=[],ue=gs.map((Ce,bt)=>{let St=le(bt,Ce),Fe=new un({map:St,transparent:!0,opacity:.98,depthTest:!1,depthWrite:!1,toneMapped:!1}),xe=new Je(Ie,Fe),[Ve,$e]=Xs(me[bt],838);xe.position.set(Ve,$e,.95),xe.renderOrder=26,t.add(xe),st.push({mesh:xe,mat:Fe});let xt=new un({map:h,color:new gt(Ce.glow),transparent:!0,opacity:.16,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ke=new Je(Me,xt);return Ke.position.set(Ve,$e,1.05),Ke.renderOrder=30,t.add(Ke),xt}),Re=new mn;Re.name="metalWipers3D";let Le=new gn({color:12766424,metalness:.96,roughness:.16,envMapIntensity:1.55}),Ge=new gn({color:3554632,metalness:.94,roughness:.28,envMapIntensity:1.35}),we=new gn({color:14458928,metalness:.94,roughness:.18,envMapIntensity:1.65});function qe(Ce,bt){let St=new mn;St.position.set(Ce.x,Ce.y,tn.coinPlaneZ+.015);let Fe=tn.wipers.armLen,xe=bt?-1:1,Ve=new Je(new ii(.082,.086,.046,24),Le);Ve.rotation.x=Math.PI*.5,St.add(Ve);let $e=new Je(new ii(.056,.056,.054,20),Ge);$e.rotation.x=Math.PI*.5,St.add($e);let xt=new Je(new ii(.028,.028,.064,6),Le);xt.rotation.x=Math.PI*.5,St.add(xt);let Ke=new Je(new en(Fe,.044,.026),Le);Ke.position.set(xe*Fe*.5,0,.008),St.add(Ke);let Ft=new Je(new en(Fe*.72,.016,.03),Ge);Ft.position.set(xe*Fe*.48,0,.009),St.add(Ft);let At=new Je(new ii(.038,.038,.044,20),we);At.rotation.x=Math.PI*.5,At.position.set(xe*Fe,0,.006),St.add(At);let rt=new Je(new ii(.016,.016,.052,12),Le);return rt.rotation.x=Math.PI*.5,rt.position.set(xe*Fe,0,.006),St.add(rt),Re.add(St),{pivot:St,accentMat:we}}let Rt=qe(tn.wipers.leftPivot,!1),je=qe(tn.wipers.rightPivot,!0);e.add(Re);function yt(Ce=!1,bt=!1){let xe=an(256,256),Ve=xe.getContext("2d"),$e=Ce?Ve.createLinearGradient(0,0,256,0):Ve.createLinearGradient(0,0,0,256);$e.addColorStop(0,"#adb0b4"),$e.addColorStop(.32,"#cfd2d6"),$e.addColorStop(.62,"#b8bbc0"),$e.addColorStop(1,"#9a9da2"),Ve.fillStyle=$e,Ve.fillRect(0,0,256,256);for(let Ke=0;Ke<640;Ke++){let Ft=(Math.sin(Ke*12.9898+1.3)*43758.5453%1+1)%1,At=(Math.sin(Ke*78.233+4.7)*29451.1357%1+1)%1,rt=Math.floor(155+Ft*88);Ve.fillStyle=`rgba(${rt},${rt},${rt},${(.06+At*.08).toFixed(3)})`,Ce?Ve.fillRect(Math.floor(At*256),0,1,256):Ve.fillRect(0,Math.floor(At*256),256,1)}if(bt){let Ke=Ve.createLinearGradient(0,0,0,256);Ke.addColorStop(0,"rgba(10, 10, 12, 0.84)"),Ke.addColorStop(.24,"rgba(18, 19, 22, 0.36)"),Ke.addColorStop(.68,"rgba(0, 0, 0, 0.02)"),Ke.addColorStop(1,"rgba(10, 10, 12, 0.48)"),Ve.fillStyle=Ke,Ve.fillRect(0,0,256,256)}let xt=new rn(xe);return xt.colorSpace=zt,xt.wrapS=Mi,xt.wrapT=bt?Nn:Mi,bt||xt.repeat.set(2,2),xt}let ft=yt(!1,!1),ve=yt(!1,!0),ze=yt(!1,!0),Ee=new gn({map:ft,color:13686752,metalness:.96,roughness:.16,envMapIntensity:1.35}),He=new gn({map:ft,color:7239040,metalness:.94,roughness:.22,envMapIntensity:1.38});function We(Ce=!1){let Fe=an(256,256),xe=Fe.getContext("2d"),Ve=xe.createImageData(256,256),$e=Ve.data;for(let Ke=0;Ke<256;Ke++){let Ft=Ke/255,At=Ce?148+Math.sin(Ft*Math.PI)*32-(1-Ft)*28:164+Math.sin(Ft*Math.PI)*18;for(let rt=0;rt<256;rt++){let Ut=Math.sin(rt*12.9898+Ke*78.233)*43758.5453,Tt=Math.sin(rt*39.3468+Ke*11.135)*24634.6345,Pt=(Ut-Math.floor(Ut)+(Tt-Math.floor(Tt))-1)*18,dt=Math.max(40,Math.min(238,Math.round(At+Pt))),sn=(Ke*256+rt)*4;$e[sn]=dt,$e[sn+1]=dt,$e[sn+2]=Math.min(242,dt+2),$e[sn+3]=255}}if(xe.putImageData(Ve,0,0),Ce){let Ke=xe.createLinearGradient(0,0,0,256);Ke.addColorStop(0,"rgba(12, 13, 16, 0.80)"),Ke.addColorStop(.22,"rgba(18, 20, 24, 0.32)"),Ke.addColorStop(.74,"rgba(0, 0, 0, 0.0)"),Ke.addColorStop(1,"rgba(10, 11, 14, 0.44)"),xe.fillStyle=Ke,xe.fillRect(0,0,256,256)}let xt=new rn(Fe);return xt.colorSpace=zt,xt.wrapS=Mi,xt.wrapT=Ce?Nn:Mi,Ce||xt.repeat.set(2,2),xt}function Mt(){let St=an(256,128),Fe=St.getContext("2d"),xe=Fe.createLinearGradient(0,0,0,128);xe.addColorStop(0,"#c8d2de"),xe.addColorStop(.16,"#6e7886"),xe.addColorStop(.42,"#aeb8c6"),xe.addColorStop(.66,"#76808e"),xe.addColorStop(.88,"#9aa4b2"),xe.addColorStop(1,"#4c5460"),Fe.fillStyle=xe,Fe.fillRect(0,0,256,128);let Ve=Fe.createLinearGradient(0,0,256,128);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.24,"rgba(244,248,255,0.48)"),Ve.addColorStop(.36,"rgba(200,214,232,0.06)"),Ve.addColorStop(.64,"rgba(255,244,226,0.38)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Fe.fillStyle=Ve,Fe.fillRect(0,0,256,128);for(let Ke=0;Ke<12;Ke++){let Ft=12+Ke*21,At=128*.78+(Ke%2*8-4),rt=Fe.createRadialGradient(Ft,At,2,Ft,At,21),Ut=Ke>=7;rt.addColorStop(0,Ut?"rgba(255, 232, 182, 0.62)":"rgba(232, 240, 250, 0.58)"),rt.addColorStop(.55,Ut?"rgba(210, 178, 126, 0.28)":"rgba(176, 190, 208, 0.25)"),rt.addColorStop(1,"rgba(180, 190, 204, 0)"),Fe.fillStyle=rt,Fe.fillRect(Ft-22,At-20,44,40)}let $e=Fe.createLinearGradient(0,0,0,16);$e.addColorStop(0,"rgba(16, 20, 26, 0.58)"),$e.addColorStop(1,"rgba(16, 20, 26, 0)"),Fe.fillStyle=$e,Fe.fillRect(0,0,256,16),Fe.fillStyle="rgba(255, 255, 255, 0.08)";for(let Ke=4;Ke<128;Ke+=5)Fe.fillRect(0,Ke,256,1);let xt=new rn(St);return xt.colorSpace=zt,xt}let tt=We(!1),mt=We(!0),vt=Mt(),Dt=new gn({map:vt,emissiveMap:vt,emissive:5660266,emissiveIntensity:.42,color:13687012,metalness:.84,roughness:.16,envMapIntensity:1.15,side:wi});function $(){let St=an(256,256),Fe=St.getContext("2d"),xe=Fe.createLinearGradient(0,0,256,256);xe.addColorStop(0,"#4e0512"),xe.addColorStop(.32,"#860b20"),xe.addColorStop(.62,"#a20f28"),xe.addColorStop(.88,"#72081a"),xe.addColorStop(1,"#3e040e"),Fe.fillStyle=xe,Fe.fillRect(0,0,256,256);let Ve=Fe.createLinearGradient(0,0,256,256*.78);Ve.addColorStop(0,"rgba(255, 224, 212, 0.0)"),Ve.addColorStop(.4,"rgba(255, 200, 196, 0.10)"),Ve.addColorStop(.48,"rgba(255, 232, 224, 0.22)"),Ve.addColorStop(.56,"rgba(255, 192, 186, 0.06)"),Ve.addColorStop(1,"rgba(255, 224, 212, 0.0)"),Fe.fillStyle=Ve,Fe.fillRect(0,0,256,256);let $e=new rn(St);return $e.colorSpace=zt,$e.wrapS=sr,$e.wrapT=sr,$e.repeat.set(.85,.85),$e}let qt=$(),_t=new cr({map:qt,color:16777215,emissive:3539981,emissiveIntensity:.36,metalness:.04,roughness:.14,clearcoat:.42,clearcoatRoughness:.08,reflectivity:.65,envMapIntensity:.92}),Nt=new cr({color:6424342,emissive:2097672,emissiveIntensity:.28,metalness:.06,roughness:.16,clearcoat:.35,clearcoatRoughness:.1,envMapIntensity:.85}),p=new gn({color:1835784,emissive:524547,emissiveIntensity:.18,metalness:.22,roughness:.42,envMapIntensity:.85}),H=new gn({color:16054267,metalness:.98,roughness:.08,envMapIntensity:1.65}),j=new gn({color:15134196,metalness:.96,roughness:.13,envMapIntensity:1.72}),ce=new un({color:721926}),{upperDeck:w,lowerDeck:x}=jn,F=new us;F.moveTo(-.84,-.3),F.lineTo(.84,-.3),F.lineTo(.84,x.flareStartZ),F.lineTo(1.38,x.flareEndZ),F.lineTo(1.38,x.lipStartZ),F.lineTo(-1.38,x.lipStartZ),F.lineTo(-1.38,x.flareEndZ),F.lineTo(-.84,x.flareStartZ),F.closePath();let b=new Je(new Yr(F),He.clone());b.rotation.x=-Math.PI*.5,b.scale.y=-1,b.position.y=-.003,b.material.side=wi,e.add(b);let M=new mn;M.name="true3DFrontLip304";let D=Math.hypot(x.maxZ-x.lipStartZ,x.lipRiseY),X=Math.atan2(x.lipRiseY,x.maxZ-x.lipStartZ),W=new Je(new en(2.7,.014,D),He);W.position.set(0,x.lipRiseY*.5-.007,(x.lipStartZ+x.maxZ)*.5),W.rotation.x=-X,M.add(W);let G=new Je(new ii(.011,.011,2.72,12),j);G.rotation.z=Math.PI*.5,G.position.set(0,x.lipRiseY-.006,x.maxZ+.003),M.add(G);let Z=new Je(new en(2.72,.042,.014),new gn({color:2237998,metalness:.85,roughness:.42,envMapIntensity:.75}));Z.position.set(0,x.lipRiseY-.032,x.maxZ-.002),M.add(Z),e.add(M);let P=[],k=new mn;k.name="sideBaffleMirrors3D",e.add(k);let V=new mn;V.name="redAcrylicSidePlatforms3D",e.add(V);let ne=new mn;ne.name="baffleTrimHardware3D",e.add(ne);let ae=new mn;ae.name="mechanicalWingDeflectors3D",e.add(ae);function oe(){let St=an(512,256),Fe=St.getContext("2d"),xe=an(512,256),Ve=xe.getContext("2d"),$e=an(512,256),xt=$e.getContext("2d"),Ke=Fe.createLinearGradient(0,0,512,256);Ke.addColorStop(0,"#6e7684"),Ke.addColorStop(.2,"#cfd8e4"),Ke.addColorStop(.38,"#5a6270"),Ke.addColorStop(.58,"#d8d4cc"),Ke.addColorStop(.78,"#6c7482"),Ke.addColorStop(1,"#a8b2c0"),Fe.fillStyle=Ke,Fe.fillRect(0,0,512,256);let Ft=Fe.createLinearGradient(0,0,512,0);Ft.addColorStop(0,"rgba(255, 198, 132, 0.28)"),Ft.addColorStop(.35,"rgba(255, 246, 232, 0.30)"),Ft.addColorStop(.72,"rgba(182, 202, 224, 0.16)"),Ft.addColorStop(1,"rgba(210, 96, 112, 0.22)"),Fe.fillStyle=Ft,Fe.fillRect(0,22,512,212),Ve.fillStyle="#383838",Ve.fillRect(0,0,512,256),xt.fillStyle="#808080",xt.fillRect(0,0,512,256);let At=4207,rt=()=>(At=At*16807%2147483647,(At-1)/2147483646);for(let dt=0;dt<420;dt++){let sn=rt()*256,$t=512*(.28+rt()*.72),yn=rt()*(512-$t*.5),ui=rt()>.45;Fe.fillStyle=ui?`rgba(255,255,255,${(.05+rt()*.11).toFixed(3)})`:`rgba(28,36,48,${(.05+rt()*.1).toFixed(3)})`,Fe.fillRect(yn,sn,$t,1+rt()*1.1);let kn=ui?42+Math.floor(rt()*28):68+Math.floor(rt()*40);Ve.fillStyle=`rgb(${kn},${kn},${kn})`,Ve.fillRect(yn,sn,$t,1.3);let js=ui?148+Math.floor(rt()*42):96-Math.floor(rt()*34);xt.fillStyle=`rgb(${js},${js},${js})`,xt.fillRect(yn,sn,$t,1.2)}for(let dt of[256*.3,256*.7]){let sn=Fe.createLinearGradient(0,dt-10,0,dt+10);sn.addColorStop(0,"rgba(30, 36, 46, 0.34)"),sn.addColorStop(.32,"rgba(246, 250, 255, 0.52)"),sn.addColorStop(.65,"rgba(130, 142, 158, 0.20)"),sn.addColorStop(1,"rgba(20, 26, 36, 0.38)"),Fe.fillStyle=sn,Fe.fillRect(18,dt-9,476,18);let $t=xt.createLinearGradient(0,dt-10,0,dt+10);$t.addColorStop(0,"#404040"),$t.addColorStop(.45,"#e8e8e8"),$t.addColorStop(1,"#383838"),xt.fillStyle=$t,xt.fillRect(18,dt-9,476,18),Ve.fillStyle="#242424",Ve.fillRect(18,dt-7,476,14)}Fe.strokeStyle="rgba(245, 250, 255, 0.72)",Fe.lineWidth=6,Fe.strokeRect(3,3,506,250),Fe.strokeStyle="rgba(24, 30, 40, 0.55)",Fe.lineWidth=3,Fe.strokeRect(8,8,496,240);let Ut=new rn(St);Ut.colorSpace=zt,Ut.anisotropy=8;let Tt=new rn(xe);Tt.colorSpace=gi;let Pt=new rn($e);return Pt.colorSpace=gi,{map:Ut,roughnessMap:Tt,bumpMap:Pt}}function ye(){let St=an(256,192),Fe=St.getContext("2d"),xe=Fe.createLinearGradient(0,0,0,192);xe.addColorStop(0,"#181c24"),xe.addColorStop(.28,"#363d48"),xe.addColorStop(.62,"#282d38"),xe.addColorStop(.86,"#481a24"),xe.addColorStop(1,"#2a0c14"),Fe.fillStyle=xe,Fe.fillRect(0,0,256,192);for(let $e=0;$e<192;$e+=2)Fe.fillStyle=$e%4===0?"rgba(255,255,255,0.065)":"rgba(0,0,0,0.08)",Fe.fillRect(0,$e,256,1);Fe.strokeStyle="rgba(185, 198, 214, 0.36)",Fe.lineWidth=3,Fe.strokeRect(24,34,208,124),Fe.strokeStyle="rgba(10, 12, 16, 0.65)",Fe.lineWidth=2,Fe.strokeRect(27,37,202,118);let Ve=new rn(St);return Ve.colorSpace=zt,Ve}let Be=oe(),Se=ye();function fe(){let St=an(256,64),Fe=St.getContext("2d"),xe=Fe.createLinearGradient(0,0,0,64);xe.addColorStop(0,"rgba(220, 244, 255, 0.62)"),xe.addColorStop(.14,"rgba(180, 220, 242, 0.16)"),xe.addColorStop(.84,"rgba(165, 208, 232, 0.12)"),xe.addColorStop(1,"rgba(210, 238, 252, 0.42)"),Fe.fillStyle=xe,Fe.fillRect(0,0,256,64);let Ve=Fe.createLinearGradient(0,0,256,64);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.26,"rgba(255,252,244,0.34)"),Ve.addColorStop(.35,"rgba(255,255,255,0)"),Ve.addColorStop(.68,"rgba(235,248,255,0.26)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Fe.fillStyle=Ve,Fe.fillRect(0,0,256,64);let $e=new rn(St);return $e.colorSpace=zt,$e}let be=fe(),he=new gn({map:Be.map,roughnessMap:Be.roughnessMap,bumpMap:Be.bumpMap,bumpScale:.011,color:14213096,metalness:.95,roughness:.24,envMapIntensity:1.65}),ge=new gn({map:Se,bumpMap:Be.bumpMap,bumpScale:.005,color:10134706,metalness:.9,roughness:.32,envMapIntensity:1.25}),ie=new cr({map:be,color:15136511,transparent:!0,opacity:.56,metalness:.05,roughness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:.96,envMapIntensity:1.85,depthWrite:!1}),_e=new gn({map:ft,color:11450566,metalness:.95,roughness:.22,envMapIntensity:1.48});function pe(Ce,bt){let St=[],Fe=0;for(let Ft=0;Ft<Ce.length;Ft++){let{geo:At,pos:rt,rot:Ut}=Ce[Ft],Tt=At.index?At.toNonIndexed():At.clone(),Pt=new jt,dt=new Li;Ut&&dt.setFromEuler(new ki(Ut[0]||0,Ut[1]||0,Ut[2]||0)),Pt.compose(new ee(rt?rt[0]:0,rt?rt[1]:0,rt?rt[2]:0),dt,new ee(1,1,1)),Tt.applyMatrix4(Pt),Tt.attributes.normal||Tt.computeVertexNormals(),Tt.attributes.uv||Tt.setAttribute("uv",new qn(new Float32Array(Tt.attributes.position.count*2),2)),Fe+=Tt.attributes.position.count,St.push(Tt)}let xe=new Float32Array(Fe*3),Ve=new Float32Array(Fe*3),$e=new Float32Array(Fe*2),xt=0;for(let Ft=0;Ft<St.length;Ft++){let At=St[Ft],rt=At.attributes.position.count;xe.set(At.attributes.position.array,xt*3),Ve.set(At.attributes.normal.array,xt*3),$e.set(At.attributes.uv.array,xt*2),xt+=rt,At.dispose()}let Ke=new Gn;return Ke.setAttribute("position",new qn(xe,3)),Ke.setAttribute("normal",new qn(Ve,3)),Ke.setAttribute("uv",new qn($e,2)),new Je(Ke,bt)}let Ae=[],Oe=[],T=[],Ne=[],Qe=[],Te=jn.wingDeflector,at=Te.maxZ-Te.minZ,pt=Math.tan(Te.angleRad),kt=Math.cos(Te.angleRad),Kt=Math.sin(Te.angleRad),Ze=[];for(let Ce of[-1,1]){let bt=new ee(Ce*.806,0,.584),St=new ee(Ce*1.282,0,1.356),Fe=new ee().subVectors(St,bt),xe=Fe.length(),Ve=new ee().addVectors(bt,St).multiplyScalar(.5),$e=Math.atan2(Fe.x,Fe.z),xt=new mn;xt.position.set(Ve.x,0,Ve.z),xt.rotation.y=$e;let Ke=.29,Ft=pd(new Wt(xe,Ke),{textureWidth:256,textureHeight:128,steelTint:14739698,baseSteelCol:6055540,reflectivity:.88,brushedStrength:.0022,topShadowStrength:.32,sideBias:Ce});Ft.mesh.rotation.y=Ce<0?Math.PI*.5:-Math.PI*.5,Ft.mesh.position.set(0,Ke*.5+.004,0),xt.add(Ft.mesh),P.push(Ft),k.add(xt);let At=new mn;At.position.set(Ve.x,0,Ve.z),At.rotation.y=$e;let rt=.048,Ut=pe([{geo:new en(.014,Ke+.004,xe+.01),pos:[Ce*.008,Ke*.5+.004,0]},{geo:new en(rt,.011,xe+.016),pos:[Ce*(rt*.5-.002),.2915,0]},{geo:new en(rt+.008,Ke+.008,.016),pos:[Ce*((rt+.008)*.5-.003),Ke*.5+.004,xe*.5+.004]}],j);At.add(Ut);let Tt=new Je(new en(.02,.012,xe+.008),Ee);Tt.position.set(Ce*.004,.006,0),At.add(Tt);let Pt=pe([-xe*.22,xe*.22].map(ti=>({geo:new ii(.016,.016,.01,12),pos:[-Ce*.003,.135,ti],rot:[0,0,Math.PI*.5]})),H);At.add(Pt),ne.add(At);let dt=.64,sn=new Je(new en(rt,.011,dt),j);sn.position.set(Ce*(.806+rt*.5-.002),.2915,.584-dt*.5),ne.add(sn);let $t=new Je(new en(.014,Ke,dt),Ee);$t.position.set(Ce*.808,Ke*.5+.004,.584-dt*.5),ne.add($t);let yn=.297,ui=Te.outerX-Te.innerX,kn=yn+ui*pt,js=ui/kt,ko=.02,ch=Ce*(Te.innerX+Te.outerX)*.5,hh=(yn+kn)*.5,Ho=Te.minZ+at*.5,uh=Ce*Te.angleRad;Ae.push({geo:new en(js,ko,at),pos:[ch,hh-ko*.5*kt,Ho],rot:[0,0,uh]}),Oe.push({geo:new en(js+.008,.011,.014),pos:[ch,hh+.003,Te.maxZ-.005],rot:[0,0,uh]}),Oe.push({geo:new en(.036,.012,at+.006),pos:[Ce*(Te.innerX+.008),yn-.002,Ho]});let dh=.056;Qe.push({geo:new en(js-.012,dh,.011),pos:[ch-Ce*Math.sin(Te.angleRad)*(dh*.5),hh+Math.cos(Te.angleRad)*(dh*.5),Te.maxZ-.006],rot:[0,0,uh]});for(let ti of[.18,.5,.82]){let xa=Ce*(Te.innerX+ui*ti),ya=yn+ui*ti*pt+.006;Ne.push({geo:new ii(.012,.014,.01,14),pos:[xa,ya,Te.maxZ+.002],rot:[Math.PI*.5,0,0]})}let Go=kn+.056-.288;T.push({geo:new en(.02,Go,at+.014),pos:[Ce*(Te.outerX+.009),.288+Go*.5,Ho]}),Oe.push({geo:new en(.012,Go+.004,.008),pos:[Ce*(Te.outerX+.008),.288+Go*.5,Te.maxZ+.006]});for(let ti of[kn+.032,kn-.045,.338])Ne.push({geo:new ii(.015,.015,.014,6),pos:[Ce*(Te.outerX-.002),ti,Te.maxZ-.035],rot:[0,0,Math.PI*.5]});let fh=ko/kt,ph=ko/Kt,Ms=new us;Ce<0?(Ms.moveTo(-Te.outerX,kn-fh),Ms.lineTo(-Te.outerX,.287),Ms.lineTo(-(Te.innerX+ph),yn)):(Ms.moveTo(Te.innerX+ph,yn),Ms.lineTo(Te.outerX,.287),Ms.lineTo(Te.outerX,kn-fh)),Ms.closePath();let mh=new lr(Ms,{depth:at*.72,bevelEnabled:!1}),gh=mh.attributes.position,Id=mh.attributes.uv;for(let ti=0;ti<gh.count;ti++){let xa=Math.abs(gh.getX(ti)),ya=gh.getY(ti);Id.setXY(ti,Ai.clamp((xa-Te.innerX)/Math.max(.01,ui),0,1),Ai.clamp((kn-ya)/Math.max(.01,kn-.287),0,1))}Id.needsUpdate=!0,T.push({geo:mh,pos:[0,0,Te.minZ+at*.16]});let Ld=(Te.outerX-(Te.innerX+ph))*.88;Oe.push({geo:new en(Ld,.012,at*.78),pos:[Ce*(Te.outerX-Ld*.5),.292,Ho]});for(let ti of[.58,.84]){let xa=Ce*(Te.innerX+ui*ti),ya=.287+(kn-fh-.287)*(ti*.48);Ne.push({geo:new ii(.013,.013,.012,12),pos:[xa,ya,Te.minZ+at*.88+.004],rot:[Math.PI*.5,0,0]})}let Wo=new mn,di=new us;Ce<0?(di.moveTo(-.812,.05),di.lineTo(-1.61,.05),di.lineTo(-1.415,-1.356),di.lineTo(-1.288,-1.356),di.lineTo(-.812,-.584)):(di.moveTo(.812,-.584),di.lineTo(1.288,-1.356),di.lineTo(1.415,-1.356),di.lineTo(1.61,.05),di.lineTo(.812,.05)),di.closePath();let xh=new Je(new lr(di,{depth:.28,bevelEnabled:!1}),p);xh.rotation.x=-Math.PI*.5,xh.position.y=-.02,Wo.add(xh);let yh=new Je(new lr(di,{depth:.025,bevelEnabled:!1}),[_t,Nt]);yh.rotation.x=-Math.PI*.5,yh.position.y=.26,Wo.add(yh);let Dd=1.415-1.288,Nd=new Je(new en(Dd+.01,.032,.012),p);Nd.position.set(Ce*(1.288+Dd*.5),.274,1.358),Wo.add(Nd),V.add(Wo);let _h=new Yr(di);_h.rotateX(-Math.PI*.5),_h.translate(0,.287,0),Ze.push(_h)}let ut=pe(Qe,ie);ut.renderOrder=14,ae.add(pe(Ae,he),pe(Oe,_e),pe(T,ge),pe(Ne,H),ut);let Ht=p0(Ze[0],Ze[1],.287,{textureWidth:256,textureHeight:128});e.add(Ht.group);let Bt=new mn;Bt.name="dynamicUpperPusher304";let pn=w.halfWFront*2,wn=w.topY-w.bottomY,Qn=(w.topY+w.bottomY)*.5,ei=new gn({map:ft,color:6054506,metalness:.94,roughness:.18,envMapIntensity:1.75}),Vn=new Je(new Wt(pn,w.baseMaxZ-w.minZ),ei);Vn.rotation.x=-Math.PI*.5,Vn.position.set(0,w.topY,(w.minZ+w.baseMaxZ)*.5),Bt.add(Vn);let C=pd(new Wt(pn,wn),{textureWidth:256,textureHeight:128,steelTint:13950182,baseSteelCol:4344406,reflectivity:.9,brushedStrength:.0028,topShadowStrength:.34,sideBias:0});C.mesh.position.set(0,Qn,w.baseMaxZ),Bt.add(C.mesh),P.push(C);let Y=new Je(new en(pn,.011,.016),Ee);Y.position.set(0,w.topY-.004,w.baseMaxZ+.002),Bt.add(Y),e.add(Bt);let re={group:Bt,setOffset(Ce){Bt.position.z=Ce}},J=jn.console.pit,se=J.openMaxX-J.openMinX,De=J.openMaxZ-J.openMinZ,Ye=J.topY-J.floorY,Pe=(J.openMinX+J.openMaxX)*.5,ke=(J.openMinZ+J.openMaxZ)*.5,nt=(J.topY+J.floorY)*.5,ot=new mn;ot.name="true3DRectangularPit304";let Ot=new gn({map:tt,color:6448490,metalness:.84,roughness:.52,envMapIntensity:.82}),lt=new gn({map:mt,color:7764350,metalness:.84,roughness:.48,envMapIntensity:.88}),Xt=new gn({map:mt,color:8817296,metalness:.85,roughness:.44,envMapIntensity:.94}),Tn=new un({color:460810}),on=new Je(new Wt(se,De),Ot);on.rotation.x=-Math.PI*.5,on.position.set(Pe,J.floorY,ke),ot.add(on);let ln=new Je(new Wt(se,Ye),lt);ln.position.set(Pe,nt,J.openMinZ),ot.add(ln);let An=new Je(new Wt(De,Ye),Xt);An.rotation.y=Math.PI*.5,An.position.set(J.openMinX,nt,ke),ot.add(An);let ct=new Je(new Wt(De,Ye),Xt);ct.rotation.y=-Math.PI*.5,ct.position.set(J.openMaxX,nt,ke),ot.add(ct);let Cn=new un({color:1711136}),Qt=new Je(new en(se,.01,.01),Cn);Qt.position.set(Pe,J.floorY+.005,J.openMinZ+.005),ot.add(Qt);let Xi=new Je(new en(.01,.01,De),Cn);Xi.position.set(J.openMinX+.005,J.floorY+.005,ke),ot.add(Xi);let Ln=new Je(new en(.01,.01,De),Cn);Ln.position.set(J.openMaxX-.005,J.floorY+.005,ke),ot.add(Ln);for(let Ce of[J.openMinX+.005,J.openMaxX-.005]){let bt=new Je(new en(.01,Ye,.01),Cn);bt.position.set(Ce,nt,J.openMinZ+.005),ot.add(bt)}let Ni=.78,li=.052,ci=Pe,Gt=J.rampTopY,Sn=J.openMinZ+.004,hi=new Je(new Wt(Ni,li),Tn);hi.position.set(ci,Gt,Sn+.004),ot.add(hi);let nn=.013,xn=.02,Ci=new Je(new en(Ni+nn*2,nn,xn+.012),Ee);Ci.position.set(ci,Gt+li*.5+nn*.5,Sn+(xn+.012)*.5),ot.add(Ci);let ha=new Je(new en(nn,li+nn*2,xn),Ee);ha.position.set(ci-Ni*.5-nn*.5,Gt,Sn+xn*.5),ot.add(ha);let vd=new Je(new en(nn,li+nn*2,xn),Ee);vd.position.set(ci+Ni*.5+nn*.5,Gt,Sn+xn*.5),ot.add(vd);for(let Ce of[-1,1]){let bt=new Je(new ii(.014,.014,.012,14),H);bt.rotation.x=Math.PI*.5,bt.position.set(ci+Ce*(Ni*.5+.062),Gt,Sn+.006),ot.add(bt)}let Kc=.135,Jc=.56,jc=new Je(new en(Ni+.024,.01,Kc),Ee);jc.position.set(ci,Gt-li*.5-Math.sin(Jc)*Kc*.5+.002,Sn+Math.cos(Jc)*Kc*.5),jc.rotation.x=Jc,ot.add(jc),e.add(ot);let Ks=jn.console.display,Sr=Ks.width,Mr=Ks.slopeDepth,ys=Ks.recessDepth,Ri=new mn;Ri.name="true3DInsetConsoleDisplay",Ri.position.set(Ks.cx,Ks.cy,Ks.cz),Ri.rotation.x=Ks.slopeAngleRad;let Po=new gn({map:mt,color:2895928,metalness:.88,roughness:.38,envMapIntensity:.95}),bd=new Je(new Wt(Sr,ys),Po);bd.position.set(0,-ys*.5,-Mr*.5),Ri.add(bd);let Qc=new Je(new Wt(Sr,ys),Po);Qc.rotation.y=Math.PI,Qc.position.set(0,-ys*.5,Mr*.5),Ri.add(Qc);let eh=new Je(new Wt(Mr,ys),Po);eh.rotation.y=Math.PI*.5,eh.position.set(-Sr*.5,-ys*.5,0),Ri.add(eh);let th=new Je(new Wt(Mr,ys),Po);th.rotation.y=-Math.PI*.5,th.position.set(Sr*.5,-ys*.5,0),Ri.add(th);let X0=new un({map:n.balanceBadgeTexture,toneMapped:!1}),nh=new Je(new Wt(Sr-.01,Mr-.008),X0);nh.rotation.x=-Math.PI*.5,nh.position.set(0,-.013,0),Ri.add(nh);let ua=new gn({color:725016,transparent:!0,opacity:.16,metalness:.28,roughness:.05,envMapIntensity:1.75,depthWrite:!1}),Io=new Je(new Wt(Sr-.004,Mr-.004),ua);Io.rotation.x=-Math.PI*.5,Io.position.set(0,-.004,0),Io.renderOrder=12,Ri.add(Io),e.add(Ri);let ih=new un({color:16770168,transparent:!0,opacity:0,blending:Di,depthWrite:!1,toneMapped:!1}),Yi=new Je(new Ka(.18,.25,32),ih);Yi.position.set(0,tn.bonusRail.y,tn.coinPlaneZ+.14),Yi.visible=!1,e.add(Yi);let Lo=new un({map:n.popupTextures.single,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),Fi=new Je(new Wt(1.12,.35),Lo);Fi.position.set(0,tn.bonusRail.y+.34,tn.coinPlaneZ+.18),Fi.visible=!1,e.add(Fi);let da=14,yi=new Ps(new Za(.032,0),new un({color:16777215,transparent:!0,opacity:.95,blending:Di,depthWrite:!1,toneMapped:!1}),da);yi.visible=!1;let _s=new En,Td=new gt,Ui=Array.from({length:da},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.6,hex:16770168}));e.add(yi);let sh=new Je(new Wt(ri,ai),new un({map:a,alphaMap:r,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));sh.position.set(ri*.5,ai*.5,0),sh.renderOrder=0,i.add(sh);let rh=new Je(new Wt(ri,260),new un({map:n.topHudTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));rh.position.set(ri*.5,ai-130,1),rh.renderOrder=10,i.add(rh);let Ss=new mn,[Y0,q0]=Xs(384,738);Ss.position.set(Y0,q0,1.4);let wd=new un({map:y,transparent:!0,opacity:.25,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),ah=new Je(new Wt(188,112),wd);ah.position.z=-.1,ah.renderOrder=18,Ss.add(ah);let Do=!!(n!=null&&n.cursorIdleTexA),No=new un({map:Do?n.cursorIdleTexA:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ed=new Je(new Wt(Do?148:136,Do?82:78),No);Ed.renderOrder=20,Ss.add(Ed),i.add(Ss);function Ad(Ce,bt,St,Fe){let xe=new mn,[Ve,$e]=Xs(bt,St);xe.position.set(Ve,$e,2);let xt=new Je(new Wt(102,102),new un({map:Ce,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));xt.renderOrder=50,xe.add(xt);let Ke=new un({map:h,color:Fe,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ft=new Je(new Wt(118,118),Ke);return Ft.position.z=.1,Ft.renderOrder=52,xe.add(Ft),i.add(xe),{group:xe,baseX:Ve,baseY:$e,glowMat:Ke,pressAmount:0,targetPress:0,pulseBoost:0}}let Fo=Ad(c,493,1291,16770152),Uo=Ad(u,652,1291,16734810),Cd=new un({map:y,transparent:!0,opacity:0,blending:Di,depthTest:!1,depthWrite:!1,toneMapped:!1}),oh=new Je(new Wt(348,172),Cd),[$0,Z0]=Xs(196,1264);oh.position.set($0,Z0,1.5),oh.renderOrder=60,i.add(oh);let vr=new Je(new Wt(736,976),new un({map:n.rulesTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));vr.position.set(ri*.5,ai*.5,5),vr.renderOrder=100,vr.visible=!1,i.add(vr);let fa=new Je(new Wt(ri,ai),new un({map:n.supplyTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));fa.position.set(ri*.5,ai*.5,6),fa.renderOrder=110,fa.visible=!1,i.add(fa);let Bo=99,Oo=99,zo=99,Rd=0,Js=0,pa=0,ma=0,ga=0,Pd="idle",lh=16762980;function K0(Ce=0,bt=1,St=!1){Bo=0,Oo=0,zo=0,Rd=Ai.clamp(Ce,-.58,.58),Js=1,Yi.position.x=Ce,Yi.visible=!0,ih.color.setHex(St?16734872:bt>=2?16768086:7137535),Lo.map=St?n.popupTextures.fever:bt>=2?n.popupTextures.combo:n.popupTextures.single,Lo.needsUpdate=!0,Fi.visible=!0;let Fe=St?[16734872,16770150,16777215]:[16770150,6482175,16777215];for(let xe=0;xe<da;xe++){let Ve=xe/da*Math.PI*2+(Math.random()-.5)*.35,$e=1.2+Math.random()*1.9;Ui[xe].x=Ce,Ui[xe].y=tn.bonusRail.y,Ui[xe].z=tn.coinPlaneZ+.14,Ui[xe].vx=Math.cos(Ve)*$e,Ui[xe].vy=Math.sin(Ve)*$e+.65,Ui[xe].vz=.18+Math.random()*.35,Ui[xe].life=.45+Math.random()*.35,Ui[xe].maxLife=Ui[xe].life,Ui[xe].hex=Fe[xe%Fe.length]}yi.visible=!0}return{group:e,bgScene:t,fgScene:i,rulesQuad:vr,pusher:re,buttons:{confirm:Fo,insert:Uo},hitMeshes:[],backboardMesh:null,triggerCursorHitFX:K0,setBalance(){},setButtonHeld(Ce,bt){let St=Ce==="confirm"?Fo:Ce==="insert"?Uo:null;St&&(St.targetPress=bt?1:0)},pulseButton(Ce){let bt=Ce==="confirm"?Fo:Ce==="insert"?Uo:null;bt&&(bt.targetPress=1,bt.pulseBoost=1,setTimeout(()=>{bt.targetPress=0},130))},flashCoinSlot(){pa=1},flashPitChute(){ga=1},flashPitOverflow(){ma=1},syncPlayfield3D(Ce){Rt.pivot.rotation.z=-Ce.leftWiperAngle,je.pivot.rotation.z=Ce.rightWiperAngle,we.color.setHex(Ce.wiperLocked?16731224:15116344);let bt=Ai.clamp(Ce.bonusCardX/tn.bonusRail.xMax,-1,1);Ss.position.x=384+bt*176;let St=(Ce.bonusCardFlash||0)>.08;if(wd.opacity=St?.92:.22+.12*Math.sin(performance.now()*.006),Do){let xe=St?n.cursorFlashTex:Math.floor(performance.now()/360)%2===0?n.cursorIdleTexA:n.cursorIdleTexB;No.map!==xe&&(No.map=xe,No.needsUpdate=!0)}let Fe=Ce.miniGame&&Ce.miniGame.mode==="stack";for(let xe=0;xe<ue.length;xe++){let Ve=Ce.channelPulse[xe]||0,$e=Fe?!0:Ce.channelsLit[xe];ue[xe].opacity=Math.min(.95,($e?.18:.05)+Ve*.78);let xt=st[xe];if(xt){let Ke=1+Ve*.24;xt.mesh.scale.set(Ke,Ke,1),xt.mat.opacity=$e||Ve>.08?1:.76}}vr.visible=!!Ce.showRules,fa.visible=!Ce.showRules||!!Ce.showAgeModal||(Ce.splashTimer||0)>0||!!Ce.showSupplyModal,Pd=Ce.ambientTier||"idle",lh=Ce.ambientColorHex||16762980},updateMirrors(Ce,bt,St){let Fe=[ot,Ri,V,Ht.group,ne,ae,M,Re,Yi,Fi,yi];for(let Ve=0;Ve<P.length;Ve++)P[Ve].updateMirror(Ce,bt,St,Fe);let xe=[ot,Ri,V,k,ne,Bt,b,M,Re,Yi,Fi,yi];Ht.updateMirror(Ce,bt,St,xe)},update(Ce,bt=!1){let St=Math.min(1,Ce*24),Fe=performance.now(),xe=bt?.28+.28*Math.sin(Fe*.008):0;for(let[Tt,Pt]of Object.entries({confirm:Fo,insert:Uo})){Pt.pressAmount+=(Pt.targetPress-Pt.pressAmount)*St,Pt.pulseBoost=Math.max(0,Pt.pulseBoost-Ce*4.5),Pt.group.position.y=Pt.baseY-Pt.pressAmount*3.8;let dt=1-Pt.pressAmount*.032;Pt.group.scale.set(dt,dt,1);let sn=Tt==="confirm"?xe:0;Pt.glowMat.opacity=Math.min(.75,Pt.pressAmount*.55+Pt.pulseBoost*.3+sn)}if(Bo<.55){Bo+=Ce;let Tt=Bo/.55,Pt=1+Math.sin(Tt*Math.PI*2.5)*Math.exp(-Tt*4.2)*.18;Ss.scale.set(Pt,Pt,1)}else Ss.scale.x!==1&&Ss.scale.set(1,1,1);if(Oo<.48){Oo+=Ce;let Tt=Oo/.48,Pt=.65+Tt*3.1;Yi.scale.set(Pt,Pt,1),ih.opacity=Math.max(0,(1-Tt)*(1-Tt)*.92)}else Yi.visible&&(Yi.visible=!1);if(zo<1.15){zo+=Ce;let Tt=zo/1.15,Pt=1-(1-Math.min(1,Tt*3.5))**3;Fi.position.x=Rd,Fi.position.y=tn.bonusRail.y+.3+Tt*.4;let dt=.72+Pt*.32;Fi.scale.set(dt,dt,1),Lo.opacity=Tt<.18?Tt/.18:Math.max(0,1-(Tt-.18)/.82)}else Fi.visible&&(Fi.visible=!1);if(yi.visible){let Tt=0;for(let Pt=0;Pt<da;Pt++){let dt=Ui[Pt];if(dt.life>0){dt.life-=Ce,dt.vy-=4.8*Ce,dt.x+=dt.vx*Ce,dt.y+=dt.vy*Ce,dt.z+=dt.vz*Ce;let sn=Math.max(0,dt.life/dt.maxLife);_s.position.set(dt.x,dt.y,dt.z),_s.rotation.set(dt.life*9,dt.life*7,0),_s.scale.setScalar(sn*1.15),_s.updateMatrix(),yi.setMatrixAt(Pt,_s.matrix),Td.setHex(dt.hex).multiplyScalar(sn),yi.setColorAt(Pt,Td),Tt++}else _s.scale.setScalar(1e-4),_s.updateMatrix(),yi.setMatrixAt(Pt,_s.matrix)}yi.instanceMatrix.needsUpdate=!0,yi.instanceColor&&(yi.instanceColor.needsUpdate=!0),Tt===0&&(yi.visible=!1)}Js>0&&(Js=Math.max(0,Js-Ce*2.1));let Ve=Pd,$e=Fe*.001,xt=new gt(lh),Ke=new gt(16765544),Ft=[3728639,16730296,4521848,16767048],At=0,rt=new gt(16762980),Ut=new gt(16762980);for(let Tt=0;Tt<A.length;Tt++){let Pt=A[Tt],dt=Pt.phaseIdx,sn=Pt.side>0;if(Ve==="all"){let $t=(($e*2.2-dt*.11+(sn?.5:0))%1+1)%1,yn=.65+.6*Math.sin($e*24+dt*.9);U.setHSL($t,.96,.58).multiplyScalar(yn),Tt===0&&(rt.setHSL($e*1.4%1,.95,.55),Ut.setHSL(($e*1.4+.5)%1,.95,.55),At=.42+.16*Math.sin($e*16))}else if(Ve==="jp3"){let $t=[16723524,16769096,2943231],yn=(Math.floor($e*12)+dt+(sn?1:0))%3,ui=.65+.55*(Math.sin($e*22+dt)>0?1:.35);U.setHex($t[yn]).multiplyScalar(ui),Tt===0&&(rt.setHex($t[Math.floor($e*8)%3]),Ut.setHex($t[(Math.floor($e*8)+2)%3]),At=.36)}else if(Ve==="jp2"){let $t=(Math.floor($e*10)+dt+(sn?1:0))%2===0,yn=.62+.52*Math.sin($e*18-dt*.7);U.setHex($t?13126911:16769108).multiplyScalar(Math.max(.35,yn)),Tt===0&&(rt.setHex($t?12077311:16765516),Ut.setHex($t?16765516:12077311),At=.32)}else if(Ve==="jp1"){let $t=.55+.7*Math.abs(Math.sin($e*14-dt*.55));U.setRGB(1.15*$t,.9*$t,.38*$t),Tt===0&&(rt.setHex(16765522),Ut.setHex(16765522),At=.28+.12*Math.sin($e*14))}else if(Ve==="medium"){let $t=(Math.floor($e*6.5)+dt)%4,yn=.55+.55*(.5+.5*Math.sin($e*10-dt*.85));U.setHex(Ft[$t]).multiplyScalar(yn),Tt===0&&(rt.setHex(Ft[Math.floor($e*3.5)%4]),Ut.setHex(Ft[(Math.floor($e*3.5)+2)%4]),At=.24)}else if(Ve==="small"){let $t=.5+.5*Math.sin($e*11-(sn?8-dt:dt)*.85);U.copy(Ke).lerp(xt,$t).multiplyScalar(.58+.55*$t),Tt===0&&(rt.copy(xt),Ut.copy(xt),At=.16)}else{let $t=$e*(Js>.1?14:4.2),yn=.26+.56*(.5+.5*Math.sin($t-dt*.72-(sn?.6:0))),ui=Js>.05?.55*Js:0,kn=Math.min(1.15,yn+ui);U.setRGB(kn*1.05,kn*.82,kn*.42)}E.setColorAt(Tt,U)}E.instanceColor&&(E.instanceColor.needsUpdate=!0),O.color.copy(rt),B.color.copy(Ut),O.opacity=At,B.opacity=At,Ht.setAmbient(lh,Ve==="idle"?0:Ve==="small"?.45:.85),pa>0?(pa=Math.max(0,pa-Ce*5),ua.emissive.setHex(16769170),ua.emissiveIntensity=pa*.22):ua.emissiveIntensity!==0&&(ua.emissiveIntensity=0),ga>0&&(ga=Math.max(0,ga-Ce*4.5)),ma>0&&(ma=Math.max(0,ma-Ce*2.8)),Cd.opacity=Math.min(.24,ga*.14+ma*.22)}}}var ri,ai,jn,md,gd=ni(()=>{Qi();Os();To();m0();ri=768,ai=1376,jn={imageWidth:ri,imageHeight:ai,aspect:ri/ai,fov:34.5,pitchDeg:-11.6,camPos:[0,3.5027,9.9899],lookAt:[0,1.491,.196],targetFullHalfWAtConsole:1.52,coinRadius:.092,coinThickness:.0165,upperDeck:{bottomY:.01,topY:.175,minZ:-.32,baseMaxZ:.56,maxStroke:.18,halfWBack:.82,halfWFront:.82},lowerDeck:{topY:0,minZ:.54,flareStartZ:.6,flareEndZ:1.35,lipStartZ:1.47,maxZ:1.645,lipRiseY:.03,halfWBack:.86,halfWFront:1.36},wingDeflector:{innerX:.806,outerX:1.24,innerY:.296,angleRad:31*Math.PI/180,minZ:.04,maxZ:.24},console:{zBack:1.88,zFront:2.38,yBack:-.1,yFront:-.74,yBase:-.82,tiltX:.96,slopeLen:.78,opHalfW:1.52,zBend:1.5954,slopeAngleRad:14*Math.PI/180,pit:{topY:-.219,openMinX:-1.43,openMaxX:-.068,openMinZ:1.668,openMaxZ:2.38,botMinX:-1.39,botMaxX:-.1,botMinZ:1.72,botMaxZ:2.3,floorY:-.815,chuteMinX:-1.08,chuteMaxX:-.42,rampTopY:-.437,rampTopZ:1.68},display:{cx:.7294,cy:-.2504,cz:1.7943,width:1.376,slopeDepth:.254,recessDepth:.028,slopeAngleRad:14*Math.PI/180}}};md=[{x:-1.1172,y:3.3167,r:.025},{x:0,y:3.3167,r:.025},{x:1.1172,y:3.3167,r:.025},{x:-1.1303,y:3.1329,r:.025},{x:1.1303,y:3.1329,r:.025},{x:-1.1622,y:2.9123,r:.025},{x:1.1622,y:2.9123,r:.025},{x:-1.1685,y:2.645,r:.025},{x:1.1685,y:2.645,r:.025},{x:-1.1749,y:2.3747,r:.025},{x:1.1749,y:2.3747,r:.025},{x:-1.1814,y:2.1015,r:.025},{x:1.1814,y:2.1015,r:.025},{x:-1.1879,y:1.8252,r:.025},{x:1.1879,y:1.8252,r:.025},{x:-1.1945,y:1.5459,r:.025},{x:1.1945,y:1.5459,r:.025},{x:-1.0872,y:1.405,r:.025},{x:-.7279,y:1.405,r:.025},{x:-.3686,y:1.405,r:.025},{x:0,y:1.405,r:.025},{x:.3686,y:1.405,r:.025},{x:.7279,y:1.405,r:.025},{x:1.0872,y:1.405,r:.025},{x:-1.1621,y:.9491,r:.025},{x:-.8553,y:.9491,r:.025},{x:-.5392,y:.9491,r:.025},{x:-.2324,y:.9491,r:.025},{x:.2324,y:.9491,r:.025},{x:.5392,y:.9491,r:.025},{x:.8553,y:.9491,r:.025},{x:1.1621,y:.9491,r:.025},{x:-.8822,y:.7373,r:.025},{x:-.5881,y:.7373,r:.025},{x:-.2941,y:.7373,r:.025},{x:0,y:.7373,r:.025},{x:.2941,y:.7373,r:.025},{x:.5881,y:.7373,r:.025},{x:.8822,y:.7373,r:.025},{x:-1.0305,y:.5531,r:.025},{x:-.6558,y:.5531,r:.025},{x:-.2623,y:.5531,r:.025},{x:.2623,y:.5531,r:.025},{x:.6558,y:.5531,r:.025},{x:1.0305,y:.5531,r:.025}]});function v0(n=.084,e=.022,t=20){let i=e*.5,s=n*.042,a=e*.12,r=n-s,o=i-a,l=-i+a,c=[],u=[],d=[],f=[],m=[],y=0,h=(q,N,Q,te,K,de,le,me)=>(c.push(q,N,Q),u.push(te,K,de),d.push(le,me),y++),g=y;for(let q=0;q<=t;q++){let N=q/t,Q=N*Math.PI*2,te=Math.cos(Q),K=Math.sin(Q);h(te*n,o,K*n,te,0,K,N,1),h(te*n,l,K*n,te,0,K,N,0)}for(let q=0;q<t;q++){let N=g+q*2;f.push(N,N+2,N+1,N+1,N+2,N+3)}let _=Math.hypot(a,s),R=a/_,v=s/_,A=.49,I=.466,L=y;for(let q=0;q<=t;q++){let N=q/t*Math.PI*2,Q=Math.cos(N),te=Math.sin(N);h(Q*n,o,te*n,Q*R,v,te*R,.5+Q*A,.5-te*A),h(Q*r,i,te*r,Q*R*.42,Math.sqrt(1-(R*.42)**2),te*R*.42,.5+Q*I,.5-te*I)}for(let q=0;q<t;q++){let N=L+q*2;m.push(N,N+1,N+2,N+1,N+3,N+2)}let S=h(0,i,0,0,1,0,.5,.5),E=y;for(let q=0;q<=t;q++){let N=q/t*Math.PI*2,Q=Math.cos(N),te=Math.sin(N);h(Q*r,i,te*r,0,1,0,.5+Q*I,.5-te*I)}for(let q=0;q<t;q++)m.push(S,E+q+1,E+q);let z=y;for(let q=0;q<=t;q++){let N=q/t*Math.PI*2,Q=Math.cos(N),te=Math.sin(N);h(Q*n,l,te*n,Q*R,-v,te*R,.5-Q*A,.5-te*A),h(Q*r,-i,te*r,Q*R*.42,-Math.sqrt(1-(R*.42)**2),te*R*.42,.5-Q*I,.5-te*I)}for(let q=0;q<t;q++){let N=z+q*2;m.push(N,N+2,N+1,N+1,N+2,N+3)}let U=h(0,-i,0,0,-1,0,.5,.5),O=y;for(let q=0;q<=t;q++){let N=q/t*Math.PI*2,Q=Math.cos(N),te=Math.sin(N);h(Q*r,-i,te*r,0,-1,0,.5-Q*I,.5-te*I)}for(let q=0;q<t;q++)m.push(U,O+q,O+q+1);let B=new Gn;return B.setAttribute("position",new hn(c,3)),B.setAttribute("normal",new hn(u,3)),B.setAttribute("uv",new hn(d,2)),B.setIndex(f.concat(m)),B.addGroup(0,f.length,0),B.addGroup(f.length,m.length,1),B}function M0(n,e){return n.customProgramCacheKey=()=>e?"v29_photoreal_coin_face_v2":"v29_photoreal_coin_edge_v2",n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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

        #include <opaque_fragment>`)},n}function b0(n={}){var o,l;let{face:e,edge:t}=Xc(),i=(o=n.faceNormalScale)!=null?o:.88,s=(l=n.edgeNormalScale)!=null?l:.62,a=M0(new gn({map:t.map,normalMap:t.normalMap,normalScale:new Xe(s,s),roughnessMap:t.roughnessMap,color:14475752,metalness:.97,roughness:.76,envMapIntensity:1.32}),!1),r=M0(new gn({map:e.map,normalMap:e.normalMap,normalScale:new Xe(i,i),roughnessMap:e.roughnessMap,color:14737114,metalness:.97,roughness:.72,envMapIntensity:1.34}),!0);return[a,r]}var T0=ni(()=>{Qi();id()});function w0(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function E0(n={}){let{coinRadius:e,coinThickness:t,upperDeck:i,lowerDeck:s,console:a,wingDeflector:r}=jn,o=Math.tan(r.angleRad),l=Math.sin(r.angleRad),c=a.pit,u=980,d=.94,f=88,m=3.2,y=4.4,h=tn.coinPlaneZ,g=-(tn.width*.5-e-.04),_=tn.width*.5-e-.04,R=tn.bonusRail.y,v=tn.bonusRail.halfW,A=tn.channels.y,I=tn.channels.xs,L=tn.channels.halfSpacing,S=v0(e,t,24),E=b0({faceNormalScale:.88,edgeNormalScale:.62}),z=new Ps(S,E,u);z.name="stainlessCoinOceanRealistic",z.castShadow=!1,z.receiveShadow=!1,z.frustumCulled=!1;let U=[new gt(16777215),new gt(16052716),new gt(15263200),new gt(16709096),new gt(14473942)],O=[],B=w0(20261228),q=0,N=0,Q=0,te=0,K=.806,de=1.282,le=.584,me=1.356,Me=Math.cos(Math.atan2(de-K,me-le)),Ie=K-e-.008,st=e/Me+.008,ue=de-e-.006;function Re(H,j){if(H===s){if(j<=le)return[-Ie,Ie];if(j<=me){let ce=(j-le)/(me-le),x=K+(de-K)*ce-st;return[-x,x]}return[-ue,ue]}return[-Ie,Ie]}function Le(H,j){return H===s?Ys(j).y:H.topY}function Ge(H,j,ce,w,x,F=null){let b=w,M=0,D=null,X=(e*1.18)**2,W=(e*2.25)**2,G=w+t*x;for(let Z=0;Z<O.length;Z++){let P=O[Z];if(P===F||P.state!==H)continue;let k=P.x-j,V=P.z-ce,ne=k*k+V*V;if(ne<W&&M++,ne<X){let ae=P.y+t*.5;ae>b&&(b=ae,D=P)}}return{topY:Math.min(G,b),rawTopY:b,tooHigh:b>=w+t*(x-.6),nearbyCount:M,highestCoin:D}}function we(){O.length=0,q=0,N=0,Q=0;let H=w0(280952);function j({state:x,deck:F,minZ:b,maxZ:M,maxLayers:D,targetCount:X,clusters:W=[],overhangs:G=[]}){var he,ge;let Z=[],P=ie=>Re(F,ie),k=ie=>Le(F,ie),V=(ie,_e,pe)=>{let Ae=e*2.01,Oe=t*.88;for(let T=0;T<Z.length;T++){let Ne=Z[T];if(Math.abs(_e-Ne.y)<Oe){let Qe=ie-Ne.x,Te=pe-Ne.z;if(Qe*Qe+Te*Te<Ae*Ae)return!0}}return!1},ne=(ie,_e)=>{let pe=k(_e),Ae=pe,Oe=e*1.45,T=0,Ne=0,Qe=0,Te=0,at=!1;for(let Ze=0;Ze<Z.length;Ze++){let ut=Z[Ze];if((ie-ut.x)**2+(_e-ut.z)**2<Oe*Oe){let Bt=ut.y+t*.5;Bt>Ae&&(Ae=Bt)}}if(Ae>pe+t*.25){for(let Ze=0;Ze<Z.length;Ze++){let ut=Z[Ze],Ht=(ie-ut.x)**2+(_e-ut.z)**2,Bt=ut.y+t*.5;if(Ht<Oe*Oe&&Bt>=Ae-t*1.05){let pn=Math.sqrt(Ht);if(pn<e*.78&&(at=!0),pn<e*1.28){Te++;let wn=1/(pn+.02);T+=ut.x*wn,Ne+=ut.z*wn,Qe+=wn}}}if(!at&&Te<2)return null}let kt=(F===s?Ys(_e).tiltRx:0)+(H()-.5)*.018,Kt=(H()-.5)*.018;if(Qe>0&&Ae>pe+t*.25){let Ze=ie-T/Qe,ut=_e-Ne/Qe;kt+=Ai.clamp(ut/e*.11,-.13,.13),Kt+=Ai.clamp(-Ze/e*.11,-.13,.13)}return{y:Ae+t*.494,rx:kt,rz:Kt}},ae=(ie,_e,pe,Ae,Oe,T,Ne=!1)=>{Z.push({state:x,x:ie,y:_e,z:pe,vx:0,vy:0,vz:0,rx:Ae,ry:T,rz:Oe,vrx:0,vry:0,vrz:0,scale:1,tint:H(),ao:1,glintBoost:Ne,bonusChecked:!1,channelChecked:!1,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0})},oe=e*2.03,ye=e*1.76,Be=[],Se=0;for(let ie=b+e*.45;ie<=M-e*.25;ie+=ye){let[_e,pe]=P(ie),Ae=Se%2*(oe*.5);Se++;for(let Oe=_e+e*.18+Ae;Oe<=pe-e*.18;Oe+=oe){let T=Oe+(H()-.5)*e*.08,Ne=ie+(H()-.5)*e*.08,[Qe,Te]=P(Ne);if(T<Qe||T>Te||Ne<b+e*.35||Ne>M-e*.18)continue;let at=F===s?Ys(Ne):{y:F.topY,tiltRx:0},pt=at.y+t*.494;V(T,pt,Ne)||(ae(T,pt,Ne,at.tiltRx+(H()-.5)*.022,(H()-.5)*.022,H()*Math.PI*2),Be.push({x:T,z:Ne}))}}for(let ie=0;ie<Be.length&&!(Z.length>=X);ie++){let _e=Be[ie],pe=_e.x+(ie%2===0?1:-1)*e*.96+(H()-.5)*e*.18,Ae=_e.z+e*.62+(H()-.5)*e*.18,[Oe,T]=P(Ae);if(pe<Oe||pe>T||Ae<b+e*.55||Ae>M-e*.25)continue;let Ne=ne(pe,Ae);Ne&&Ne.y<=k(Ae)+t*2.1&&!V(pe,Ne.y,Ae)&&ae(pe,Ne.y,Ae,Ne.rx,Ne.rz,H()*Math.PI*2,H()<.28)}for(let ie of W){let _e=ie.x,pe=ie.z,Ae=k(pe),Oe=F===s?Ys(pe).tiltRx:0;for(let T=0;T<ie.count;T++){T>0&&(_e+=(H()-.5)*e*.11,pe+=(H()-.5)*e*.11);let Ne=Ae+t*.494+T*t*.988;V(_e,Ne,pe)||ae(_e,Ne,pe,Oe+(H()-.5)*.016,(H()-.5)*.016,H()*Math.PI*2,T>=ie.count-1)}}let fe=0,be=X*64;for(;Z.length<X&&fe++<be;){let ie,_e;if(Z.length>16&&H()<.62){let Ae=Z[Math.floor(H()*Z.length)];if(ie=Ae.x+(H()-.5)*e*1.15,_e=Ae.z+(H()-.5)*e*1.15,_e<b+e*.6||_e>M-e*.35)continue;let[Oe,T]=P(_e);if(ie<Oe||ie>T)continue}else{_e=b+e*.65+H()*Math.max(.05,M-b-e*1);let[Ae,Oe]=P(_e);if(Oe<=Ae)continue;ie=Ae+H()*(Oe-Ae)}let pe=ne(ie,_e);!pe||pe.y>k(_e)+t*D||V(ie,pe.y,_e)||ae(ie,pe.y,_e,pe.rx,pe.rz,H()*Math.PI*2,pe.y>k(_e)+t*1.35&&H()<.32)}for(let ie of G){let _e=F===s?Ys(ie.z):{y:F.topY,tiltRx:0},pe=ie.count||1;for(let Ae=0;Ae<pe;Ae++){let Oe=_e.y+t*.494+Ae*t*.988;V(ie.x,Oe,ie.z)||ae(ie.x+Ae*.004,Oe,ie.z,_e.tiltRx-(F===s?.012:0),(he=ie.rz)!=null?he:0,((ge=ie.yaw)!=null?ge:.6)+Ae*.9,!0)}}for(let ie=0;ie<Z.length;ie++){let _e=Z[ie],pe=0;for(let Ae=0;Ae<Z.length;Ae++){if(ie===Ae)continue;let Oe=Z[Ae],T=Oe.y-_e.y;if(T<=t*.12)continue;let Ne=Math.hypot(Oe.x-_e.x,Oe.z-_e.z);Ne<e*2.5&&(pe+=(1-Ne/(e*2.5))**1.8*(.65+.45*Math.min(1,T/(t*1.8))))}_e.ao=Math.max(.36,1-Math.min(.64,pe*.44)),O.push(_e)}}let ce=-.2+e*.96;j({state:"upper",deck:i,minZ:ce+.008,maxZ:i.baseMaxZ-.005,maxLayers:3.3,targetCount:260,clusters:[{x:-.6,z:.06,count:3},{x:-.2,z:.04,count:3},{x:.22,z:.06,count:3},{x:.6,z:.04,count:3},{x:-.6,z:.24,count:3},{x:-.22,z:.34,count:4},{x:.22,z:.26,count:4},{x:.6,z:.36,count:3},{x:0,z:.16,count:3},{x:-.44,z:.45,count:3},{x:.02,z:.46,count:4},{x:.44,z:.45,count:3}],overhangs:[{x:-.62,z:i.baseMaxZ-.022,yaw:.4,count:3},{x:-.4,z:i.baseMaxZ-.012,yaw:1.3,count:2},{x:-.18,z:i.baseMaxZ-.022,yaw:2.1,count:3},{x:.04,z:i.baseMaxZ-.012,yaw:.9,count:2},{x:.26,z:i.baseMaxZ-.022,yaw:1.8,count:3},{x:.48,z:i.baseMaxZ-.014,yaw:2.6,count:2},{x:.64,z:i.baseMaxZ-.024,yaw:1.5,count:2}]});let w=i.baseMaxZ+i.maxStroke+e*.96;j({state:"lower",deck:s,minZ:w,maxZ:s.lipStartZ+.05,maxLayers:4.4,targetCount:640,clusters:[{x:-.94,z:.96,count:3},{x:.94,z:.96,count:3},{x:-1.08,z:1.14,count:3},{x:1.08,z:1.14,count:3},{x:-1.2,z:1.32,count:3},{x:1.2,z:1.32,count:3},{x:-1.16,z:1.44,count:3},{x:-.74,z:1.46,count:4},{x:-.34,z:1.42,count:4},{x:.04,z:1.45,count:4},{x:.42,z:1.42,count:4},{x:.78,z:1.46,count:4},{x:1.16,z:1.44,count:3},{x:-.7,z:1.18,count:4},{x:-.34,z:1.2,count:4},{x:.02,z:1.16,count:4},{x:.38,z:1.2,count:4},{x:.72,z:1.18,count:4},{x:-.52,z:.98,count:3},{x:0,z:.96,count:3},{x:.52,z:.98,count:3}],overhangs:[{x:-1.2,z:s.maxZ-.036,rz:-.02,yaw:.3,count:2},{x:-.98,z:s.maxZ-.028,rz:.01,yaw:1.1,count:2},{x:-.76,z:s.maxZ-.036,rz:-.01,yaw:2,count:2},{x:-.54,z:s.maxZ-.028,rz:.02,yaw:.7,count:2},{x:-.32,z:s.maxZ-.034,rz:-.01,yaw:1.6,count:2},{x:-.1,z:s.maxZ-.028,rz:.01,yaw:2.5,count:2},{x:.12,z:s.maxZ-.034,rz:-.01,yaw:.4,count:2},{x:.34,z:s.maxZ-.028,rz:.02,yaw:1.9,count:2},{x:.56,z:s.maxZ-.034,rz:-.01,yaw:2.8,count:2},{x:.78,z:s.maxZ-.028,rz:.01,yaw:1.2,count:2},{x:1,z:s.maxZ-.036,rz:-.01,yaw:2.1,count:2},{x:1.2,z:s.maxZ-.034,rz:.01,yaw:.9,count:2}]})}function qe(){return O.length<u}function Rt(H=0,j=!1,ce={}){if(!qe())return!1;let w=H===0?tn.chutes.left:tn.chutes.right,x=typeof ce.timingQuality=="number"?ce.timingQuality:Math.max(0,Math.min(1,1-te*1.15));return O.push({state:"air_upper",x:w.x+(B()-.5)*.04,y:w.y-.05,z:h,vx:(B()-.5)*.18,vy:j?-1.45-B()*.45:-1.08,vz:0,rx:Math.PI*.5,ry:(B()-.5)*.24,rz:B()*Math.PI*2,vrx:0,vry:0,vrz:(B()-.5)*9,scale:.96,tint:B()*.45,ao:1,glintBoost:!0,bonusChecked:j,channelChecked:j,isRewardRain:j,isAutoHold:!!ce.isAutoHold,timingQuality:x,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0}),!0}function je(H){var x,F,b,M,D;let j=(((x=c.chuteMinX)!=null?x:-1.08)+((F=c.chuteMaxX)!=null?F:-.42))*.5,ce=Math.abs(((b=c.chuteMaxX)!=null?b:-.42)-((M=c.chuteMinX)!=null?M:-1.08))*.46;H.state="pit_slide",H.x=j+(B()-.5)*ce*1.85,H.y=c.rampTopY-.012,H.z=c.rampTopZ+.015;let w=(B()-.5)*1.35;H.vx=w,H.vy=-.52-B()*.24,H.vz=.88+B()*.55,H.rx=.5,H.ry=B()*Math.PI*2,H.rz=(B()-.5)*.18,H.vrx=-1.6+(B()-.5)*1.6,H.vrz=(B()-.5)*1.8,H.scale=d,H.ao=.96,H.bounces=0,H.stateAge=0,(D=n.onPitChuteFlash)==null||D.call(n)}function yt(H,j){if(!H.length)return;let ce=e*d,w=t*d,x=ce*1.94,F=x*x,b=c.botMinX+ce*.92,M=c.botMaxX-ce*.92,D=c.botMinZ+ce*.45,X=c.botMaxZ-ce*.65;for(let Z=0;Z<3;Z++)for(let P=0;P<H.length;P++){let k=H[P];for(let V=P+1;V<H.length;V++){let ne=H[V];if(Math.abs(k.y-ne.y)>=w*.85)continue;let ae=ne.x-k.x,oe=ne.z-k.z,ye=ae*ae+oe*oe;if(ye<F){let Be=1,Se=0,fe=.001;if(ye>1e-7)fe=Math.sqrt(ye),Be=ae/fe,Se=oe/fe;else{let he=(P*1.7+V*2.3)%(Math.PI*2);Be=Math.cos(he),Se=Math.sin(he)}let be=(x-fe)*.48;k.x-=Be*be,k.z-=Se*be,ne.x+=Be*be,ne.z+=Se*be}}k.x<b?k.x=b:k.x>M&&(k.x=M),k.z<D?k.z=D:k.z>X&&(k.z=X)}let W=(ce*1.24)**2,G=Math.min(1,j*14);for(let Z=0;Z<H.length;Z++){let P=H[Z],k=c.floorY,V=0,ne=0,ae=0,oe=0;for(let fe=0;fe<H.length;fe++){if(Z===fe)continue;let be=H[fe],he=(P.x-be.x)**2+(P.z-be.z)**2;if(be.y<P.y-w*.32&&he<W){k=Math.max(k,be.y+w*.494);let ge=1/(Math.sqrt(he)+.03);V+=be.x*ge,ne+=be.z*ge,ae+=ge}else be.y>P.y+w*.3&&he<W&&oe++}let ye=Math.min(c.floorY+w*4.8,k+w*.494);P.y+=(ye-P.y)*G;let Be=.08,Se=0;if(ae>0&&k>c.floorY+w*.25){let fe=P.x-V/ae,be=P.z-ne/ae;Be=Ai.clamp(.1+be/ce*.32,-.22,.48),Se=Ai.clamp(-fe/ce*.32,-.34,.34)}P.rx+=(Be-P.rx)*G,P.rz+=(Se-P.rz)*G,P.ao+=(Math.max(.72,1-oe*.11)-P.ao)*G}}function ft(){let H=0;for(let j=O.length-1;j>=0;j--){let ce=O[j].state;(ce==="pit"||ce==="pit_slide"||ce==="pit_chute_delay")&&(O.splice(j,1),H++)}return q=0,H}function ve(H,j){let{leftPivot:ce,rightPivot:w,armLen:x}=tn.wipers,F=H===0?ce:w,b=H===0?Math.cos(j):-Math.cos(j),M=-Math.sin(j);return{ax:F.x,ay:F.y,bx:F.x+b*x,by:F.y+M*x,side:H}}function ze(H,j,ce){var P;if(H.wiperHitCooldown>0)return;let w=j.bx-j.ax,x=j.by-j.ay,F=w*w+x*x;if(F<1e-6)return;let b=Math.max(.05,Math.min(1.06,((H.x-j.ax)*w+(H.y-j.ay)*x)/F)),M=j.ax+w*b,D=j.ay+x*b,X=H.x-M,W=H.y-D,G=e*.86+.044,Z=X*X+W*W;if(Z<G*G&&Z>1e-7){let k=Math.sqrt(Z),V=X/k,ne=W/k;ne<0&&H.vy<0&&(V=-V,ne=Math.abs(ne)),H.x=M+V*(G+.01),H.y=D+ne*(G+.01);let ae=H.vx*V+H.vy*ne;if(ae<0){H.vx-=(1+.44)*ae*V,H.vy=Math.min(.32,H.vy-(1+.44)*ae*ne);let ye=j.side===0?1:-1,Be=(.95+Math.abs(V)*1.25)*ye;H.vx=H.vx*.55+Be+ce*(j.side===0?-.48:.48),Math.abs(H.vx)<.62&&(H.vx=(H.vx>=0?1:-1)*.68),H.vrz=(B()-.5)*15,H.wiperHitCooldown=.14,(P=n.onPinBounce)==null||P.call(n,H.x,Math.abs(ae)+1.2)}}}let Ee=new Map;function He(H,j,ce,w,x){var Se,fe,be;let F=e*2.22,b=e*2,M=b*b,D=j===i,X=D?m:y;for(let he=0;he<H.length;he++){let ge=H[he];ge._prevX=ge.x,ge._prevZ=ge.z,ge._driven=ge.justLanded>0,ge.justLanded>0&&(ge.justLanded=Math.max(0,ge.justLanded-x))}let W=!D&&w>5e-5,G=D&&w<-5e-5,Z=0,P=0,k=-.2+e*.96;for(let he=0;he<H.length;he++){let ge=H[he];if(D)ge.z<k&&(ge.z=k,(G||ge.justLanded>0)&&(ge._driven=!0));else{let ie=ce+e*.96;ge.z<ie&&(ge.z=ie,W&&(ge._driven=!0))}}let V=()=>{Ee.clear();for(let he=0;he<H.length;he++){let ge=H[he],ie=Le(j,ge.z),_e=Math.max(0,Math.round((ge.y-ie)/t)),pe=Math.floor(ge.x/F),Ae=Math.floor(ge.z/F),Oe=_e<<16^pe+128<<8^Ae+128,T=Ee.get(Oe);T||(T=[],Ee.set(Oe,T)),T.push(ge)}},ne=!1;for(let he=0;he<H.length;he++)if(H[he]._driven){ne=!0;break}if(ne){for(let ie=0;ie<6;ie++){V();for(let _e=0;_e<H.length;_e++){let pe=H[_e];if(!pe._driven)continue;let Ae=Le(j,pe.z),Oe=Math.max(0,Math.round((pe.y-Ae)/t)),T=Math.floor(pe.x/F),Ne=Math.floor(pe.z/F);for(let at=-1;at<=1;at++)for(let pt=-1;pt<=1;pt++){let kt=Oe<<16^T+at+128<<8^Ne+pt+128,Kt=Ee.get(kt);if(Kt)for(let Ze=0;Ze<Kt.length;Ze++){let ut=Kt[Ze];if(ut===pe||Math.abs(pe.y-ut.y)>=t*.72)continue;let Ht=ut.x-pe.x,Bt=ut.z-pe.z,pn=Ht*Ht+Bt*Bt;if(pn<M&&pn>1e-7){let wn=Math.sqrt(pn),Qn=!D&&ut.z>s.lipStartZ?.54:1,ei=(b-wn)*.78*Qn,Vn=Ht/wn,C=Bt/wn;ut.x+=Vn*ei,ut.z+=C*ei,pe.x-=Vn*ei*.16,pe.z-=C*ei*.16;let[Y,re]=Re(j,ut.z);if(ut.x<Y){let J=Y-ut.x;ut.x=Y,pe.x+=J*.85}else if(ut.x>re){let J=ut.x-re;ut.x=re,pe.x-=J*.85}ut._driven=!0,Z++,P+=ut.x}}}let[Qe,Te]=Re(j,pe.z);if(pe.x<Qe?pe.x=Qe:pe.x>Te&&(pe.x=Te),D)pe.z<k&&(pe.z=k);else{let at=ce+e*.96;pe.z<at&&(pe.z=at)}}}if(D&&G){let ie=0,_e=0,pe=0;for(let Ae=0;Ae<H.length;Ae++){let Oe=H[Ae],T=Oe.z-Oe._prevZ;Oe._driven&&T>3e-4&&(ie+=T,_e+=Oe.x,pe++)}if(pe>0){let Ae=_e/pe,Oe=Math.min(Math.abs(w)*.38,ie/pe*.26);for(let T=0;T<H.length;T++){let Ne=H[T],Qe=Math.abs(Ne.x-Ae);Qe<.36&&(Ne.z+=Oe*(1-Qe/.36*.62),Ne._driven=!0)}}}else if(!D&&W){let ie=0,_e=0,pe=0,Ae=0;for(let Oe=0;Oe<H.length;Oe++){let T=H[Oe],Ne=T.z-T._prevZ;T._driven&&Ne>3e-4&&T.z<s.lipStartZ-.05&&(ie+=Ne,_e+=T.x,Ae+=(Se=T.timingQuality)!=null?Se:.55,pe++)}if(pe>0){let Oe=_e/pe,T=Ae/pe,Ne=Math.max(.7,1-Math.abs(Oe)*.38),Qe=.74+T*.38,Te=Math.min(w*.21,ie/pe*.16)*Ne*Qe;if(Te>6e-5)for(let at=0;at<H.length;at++){let pt=H[at];if(pt.z>ce+e*1.1){let kt=Math.abs(pt.x-Oe);if(kt<.4){let Kt=1-kt/.4*.58,Ze=pt.z>s.lipStartZ?.48:1;if(pt.z+=Te*Kt*Ze,Math.abs(pt.x)>.52){let ut=pt.x>=0?1:-1;pt.x+=ut*Te*Kt*.24;let[Ht,Bt]=Re(j,pt.z);pt.x<Ht?pt.x=Ht:pt.x>Bt&&(pt.x=Bt)}pt._driven=!0,Z++,P+=pt.x}}}}}V();let he=H.slice().sort((ie,_e)=>ie.y-_e.y),ge=(e*1.15)**2;for(let ie=0;ie<he.length;ie++){let _e=he[ie],pe=Le(j,_e.z),Ae=Math.max(0,Math.round((_e.y-pe)/t));if(Ae===0)continue;let Oe=Math.floor(_e.x/F),T=Math.floor(_e.z/F),Ne=0,Qe=0,Te=0,at=Ae-1;for(let pt=-1;pt<=1;pt++)for(let kt=-1;kt<=1;kt++){let Kt=at<<16^Oe+pt+128<<8^T+kt+128,Ze=Ee.get(Kt);if(Ze)for(let ut=0;ut<Ze.length;ut++){let Ht=Ze[ut];(_e.x-Ht._prevX)**2+(_e.z-Ht._prevZ)**2<ge&&(Ne+=Ht.x-Ht._prevX,Qe+=Ht.z-Ht._prevZ,Te++)}}if(Te>0){let pt=Ne/Te*.94,kt=Qe/Te*.94;if(Math.abs(pt)>1e-6||Math.abs(kt)>1e-6){_e.x+=pt,_e.z+=kt;let[Kt,Ze]=Re(j,_e.z);_e.x<Kt?_e.x=Kt:_e.x>Ze&&(_e.x=Ze)}}}Z>=8&&((fe=n.onCoinPileRustle)==null||fe.call(n,P/Z,Math.min(1,Z/28)))}V();let ae=(e*1.18)**2,oe=(e*2.2)**2,ye=0,Be=0;for(let he=0;he<H.length;he++){let ge=H[he];ge.vx=0,ge.vz=0;let ie=D?{y:i.topY,tiltRx:0}:Ys(ge.z),_e=ie.y,pe=_e,Ae=0,Oe=0,T=0,Ne=0,Qe=1/0,Te=0,at=Math.max(0,Math.round((ge.y-_e)/t)),pt=Math.floor(ge.x/F),kt=Math.floor(ge.z/F);if(at>0)for(let Y=1;Y<=2;Y++){let re=at-Y;if(re<0)break;for(let J=-1;J<=1;J++)for(let se=-1;se<=1;se++){let De=re<<16^pt+J+128<<8^kt+se+128,Ye=Ee.get(De);if(Ye)for(let Pe=0;Pe<Ye.length;Pe++){let ke=Ye[Pe];if(ke===ge||ke.y>=ge.y-t*.35)continue;let nt=(ge.x-ke.x)**2+(ge.z-ke.z)**2;if(nt<ae){let ot=Math.sqrt(nt),Ot=ke.y+t*.5;Ot>pe&&(pe=Ot),ot<Qe&&(Qe=ot),Ne++;let lt=1/(ot+.02);Ae+=ke.x*lt,Oe+=ke.z*lt,T+=lt}}}}let Kt=_e+t*X,Ze=ge.y>Kt+t*.15,ut=Qe<e*.78||Ne>=2,Ht=at>=1&&T>0&&!ut&&(ge._driven||ge.justLanded>0);if(Ze||Ht){let Y=T>0?ge.x-Ae/T:B()-.5,re=T>0?ge.z-Oe/T:.65,J=Math.hypot(Y,re);if(J<.008){let Pe=(B()-.5)*Math.PI*1.1;Y=Math.sin(Pe),re=Math.max(.25,Math.cos(Pe)),J=Math.hypot(Y,re)}let se=(Ze?2.4:1.45)*e*x*6.5;ge.x+=Y/J*se,ge.z+=re/J*se;let[De,Ye]=Re(j,ge.z);ge.x=Math.max(De,Math.min(Ye,ge.x)),D&&ge.z<k&&(ge.z=k),ge.justLanded=Math.max(ge.justLanded,.12),ye++,Be+=ge.x}let Bt=at+1;for(let Y=-1;Y<=1;Y++)for(let re=-1;re<=1;re++){let J=Bt<<16^pt+Y+128<<8^kt+re+128,se=Ee.get(J);if(se)for(let De=0;De<se.length;De++){let Ye=se[De];if(Ye.y<=ge.y+t*.25)continue;let Pe=(ge.x-Ye.x)**2+(ge.z-Ye.z)**2;Pe<oe&&(Te+=1-Math.sqrt(Pe)/(e*2.2))}}let pn=Math.max(.36,1-Math.min(.64,Te*.46));ge.ao+=(pn-ge.ao)*Math.min(1,x*8);let wn=ie.tiltRx,Qn=0;if(T>0&&pe>_e+t*.2){let Y=ge.x-Ae/T,re=ge.z-Oe/T;wn+=Ai.clamp(re/e*.13,-.16,.16),Qn+=Ai.clamp(-Y/e*.13,-.16,.16)}if(!D&&ge.z>s.maxZ-e*.16){let Y=ge.z-(s.maxZ-e*.16);wn=Math.min(.36,ie.tiltRx+Y*2.8)}let ei=Math.min(Kt,pe+t*.494);ge.y>ei?ge.y=Math.max(ei,ge.y-7.5*x):ge.y<ei&&(ge.y=Math.min(ei,ge.y+6.5*x)),ge.rx+=(wn-ge.rx)*Math.min(1,x*12),ge.rz+=(Qn-ge.rz)*Math.min(1,x*12);let[Vn,C]=Re(j,ge.z);ge.x<Vn?ge.x=Vn:ge.x>C&&(ge.x=C)}ye>=2&&((be=n.onCoinPileRustle)==null||be.call(n,Be/ye,Math.min(.85,ye*.25)))}let We=0,Mt=0,tt=.48,mt=.48,vt=new En,Dt=new gt;function $(H,j,ce=.48,w=.48){var ae,oe,ye,Be,Se,fe,be,he,ge,ie,_e,pe,Ae;let x=Math.min(.033,Math.max(.001,H));We+=x*2.25;let F=i.maxStroke*.5*(1-Math.cos(We));te=i.maxStroke>0?F/i.maxStroke:0;let b=F-Mt;Mt=F;let M=i.baseMaxZ+F,D=(ce-tt)/x,X=(w-mt)/x;tt=ce,mt=w;let W=ve(0,ce),G=ve(1,w),Z=[],P=[],k=[];for(let Oe=O.length-1;Oe>=0;Oe--){let T=O[Oe];if(T.age+=x,T.stateAge=(T.stateAge||0)+x,T.wiperHitCooldown>0&&(T.wiperHitCooldown=Math.max(0,T.wiperHitCooldown-x)),T.state==="air_upper"){if(T.vy-=14*x,T.vy=Math.max(T.vy,-6.2),T.x+=T.vx*x,T.y+=T.vy*x,T.rz+=T.vrz*x,T.x<g?(T.x=g,T.vx=Math.abs(T.vx)*.55):T.x>_&&(T.x=_,T.vx=-Math.abs(T.vx)*.55),T.y>2.82&&(T.wiperZoneTime=(T.wiperZoneTime||0)+x,T.wiperZoneTime<.52?(ze(T,W,D),ze(T,G,X)):(T.vy=Math.min(T.vy,-1.85),Math.abs(T.vx)<.45&&(T.vx=(T.x>=0?1:-1)*.55))),T.stateAge<2.2)for(let Qe=0;Qe<md.length;Qe++){let Te=md[Qe],at=T.x-Te.x,pt=T.y-Te.y,kt=e*.86+Te.r,Kt=at*at+pt*pt;if(Kt<kt*kt&&Kt>1e-6){let Ze=Math.sqrt(Kt),ut=at/Ze,Ht=pt/Ze;T.x=Te.x+ut*(kt+.006),T.y=Te.y+Ht*(kt+.006);let Bt=T.vx*ut+T.vy*Ht;Bt<0&&(T.vx-=(1+.44)*Bt*ut,T.vy=Math.min(.8,T.vy-(1+.44)*Bt*Ht),Math.abs(ut)<.25&&(T.vx=(at>=0?1:-1)*(.9+B()*.38)),T.vrz=(B()-.5)*14,(ae=n.onPinBounce)==null||ae.call(n,T.x,Math.abs(Bt)))}}if(!T.bonusChecked&&T.y<=R&&(T.bonusChecked=!0,Math.abs(T.x-j)<=v&&((oe=n.onHitBonusCard)==null||oe.call(n,T.x,!T.isAutoHold))),!T.channelChecked&&T.y<=A){T.channelChecked=!0;let Qe=-1,Te=L;for(let at=0;at<I.length;at++){let pt=Math.abs(T.x-I[at]);pt<Te&&(Te=pt,Qe=at)}Qe>=0&&((ye=n.onPassChannel)==null||ye.call(n,Qe))}if(Math.abs(T.x)>r.innerX-e*.25){let Qe=r.innerY+Math.max(0,Math.abs(T.x)-r.innerX)*o+e*.72;if(T.y<=Qe){let Te=T.x<0?-1:1,at=Math.abs(T.vy);T.state="wing_slide",T.stateAge=0,T.wingSide=Te,T.y=Qe,T.z=Math.max(r.minZ+e*.7,Math.min(r.maxZ-e*.7,T.z+.09)),T.vx=-Te*Math.min(2.2,Math.max(.88,at*.22+.55)),T.vy=-Math.abs(T.vx)*o,T.vz=.26+B()*.16,T.vrz=Te*16,T.scale=1,(Be=n.onPinBounce)==null||Be.call(n,T.x,Math.min(3.5,at*.65));continue}}let Ne=Ge("upper",T.x,T.z+.08,i.topY,m,T);if(T.y<=Ne.topY+e*.88||T.stateAge>2.8){let Qe=Math.abs(T.vy);T.state="land_bounce",T.stateAge=0,T.y=Ne.topY+e*.88,T.vy=Math.min(1.65,Math.max(.65,Qe*.25));let Te=T.isAutoHold||((Se=T.timingQuality)!=null?Se:.5)<.35?1.38:1,at=(Ne.tooHigh?1.05:Ne.nearbyCount>0?.52:.2)*Te;T.vx=T.vx*.35+(B()-.5)*at,T.vz=.4+B()*(Ne.tooHigh?.56:.28),T.vrx=-8.8,T.scale=1,T.bounces=1,(fe=n.onCoinLand)==null||fe.call(n,T.x,Qe,"upper",Ne.nearbyCount)}}else if(T.state==="wing_slide"){let Ne=T.wingSide||(T.x<0?-1:1);T.vx+=-Ne*(11.5*l)*x,T.x+=T.vx*x,T.z=Math.min(r.maxZ-e*.6,T.z+T.vz*x);let Qe=Math.abs(T.x);T.y=r.innerY+Math.max(0,Qe-r.innerX)*o+e*.72,T.rz+=T.vrz*x,T.rx=Math.max(.35,T.rx-2.6*x),(Qe<=r.innerX-e*.16||T.stateAge>.75)&&(T.state="land_bounce",T.stateAge=0,T.x=Ne*Math.min(Qe,r.innerX-e*.35),T.vx=-Ne*Math.min(1.15,Math.max(.45,Math.abs(T.vx)*.58)),T.vy=-.35,T.vz=.36+B()*.18,T.vrx=-8.2,T.bounces=0)}else if(T.state==="land_bounce"){T.vy-=15.2*x,T.x+=T.vx*x,T.y+=T.vy*x,T.z+=T.vz*x,T.vx*=.92,T.vz*=.91;let[Ne,Qe]=Re(i,T.z);T.x<Ne?(T.x=Ne,T.vx=Math.abs(T.vx)*.38):T.x>Qe&&(T.x=Qe,T.vx=-Math.abs(T.vx)*.38);let Te=tn.z+e*.96;T.z<Te&&(T.z=Te),T.z>M-e*.4&&(T.z=M-e*.4,T.vz*=-.25),T.rx=Math.max(0,T.rx+T.vrx*x),T.rz*=.86;let at=Ge("upper",T.x,T.z,i.topY,m,T),pt=Math.sin(T.rx)*e+Math.cos(T.rx)*t*.502;(T.y<=at.topY+pt||T.stateAge>.65)&&(T.y=at.topY+pt,T.bounces<2&&Math.abs(T.vy)>.52&&T.stateAge<.5?(T.vy=Math.abs(T.vy)*.25,T.bounces++,(be=n.onCoinBounce)==null||be.call(n,T.x,at.nearbyCount)):(T.state="upper",T.stateAge=0,T.y=Math.min(i.topY+t*m,at.topY+t*.502),T.vx=0,T.vy=0,T.vz=0,T.rx=0,T.rz=0,T.ao=1,T.justLanded=.32))}else if(T.state==="upper")T.z+=b,T.z>M+e*.38?(T.state="fall_step",T.stateAge=0,T.vy=-.18,T.vz=.38+B()*.16,T.vx=(B()-.5)*.26,T.vrx=6.2+B()*4.2,T.vrz=(B()-.5)*4):Z.push(T);else if(T.state==="fall_step"){T.vy-=12.2*x,T.x+=T.vx*x,T.y+=T.vy*x,T.z+=T.vz*x,T.rx+=T.vrx*x,T.rz+=T.vrz*x;let[Ne,Qe]=Re(s,T.z);T.x<Ne?(T.x=Ne,T.vx=Math.abs(T.vx)*.35):T.x>Qe&&(T.x=Qe,T.vx=-Math.abs(T.vx)*.35);let Te=Ys(T.z).y,at=Ge("lower",T.x,T.z,Te,y,T);if(T.y<=at.topY+t*.55||T.stateAge>1.2){let pt=Math.abs(T.vy);T.state="lower",T.stateAge=0,T.y=Math.min(Te+t*y,at.topY+t*.52);let kt=i.baseMaxZ+i.maxStroke+e*.45;T.z=Math.max(M+e*.62,Math.min(kt,T.z));let[Kt,Ze]=Re(s,T.z);T.x=Math.max(Kt,Math.min(Ze,T.x)),T.vx=0,T.vy=0,T.vz=0,T.rx=(B()-.5)*.03,T.rz=(B()-.5)*.03,T.justLanded=.42,(he=n.onCoinLand)==null||he.call(n,T.x,pt,"lower",at.nearbyCount)}}else if(T.state==="lower"){let Ne=x0(T.z)-e*.45;T.z>s.maxZ+e*.08?Math.abs(T.x)>.68?(T.state="fall_gutter",T.stateAge=0,T.vy=-.32,T.vx=(T.x>=0?1:-1)*(.28+B()*.14),T.vz=.24,T.vrz=(T.x>=0?-1:1)*7):(T.state="fall_collect",T.stateAge=0,T.vy=-.26,T.vz=.38+B()*.18,T.vrx=8.8+B()*5,T.vrz=(B()-.5)*5):T._driven&&T.z>1.26&&Math.abs(T.x)>=Ne-.008?(T.state="fall_gutter",T.stateAge=0,T.vy=-.3,T.vx=(T.x>=0?1:-1)*(.34+B()*.12),T.vz=.18,T.vrz=(T.x>=0?-1:1)*8.2):P.push(T)}else if(T.state==="fall_gutter")T.vy-=14.2*x,T.x+=T.vx*x,T.y+=T.vy*x,T.z+=T.vz*x*.35,T.rz+=T.vrz*x,T.y<-.14&&(Q++,(ge=n.onCoinGutterDrain)==null||ge.call(n,T.x),O.splice(Oe,1));else if(T.state==="fall_collect")T.vy-=14*x,T.x+=T.vx*x,T.y+=T.vy*x,T.z=Math.min(s.maxZ+.025,T.z+T.vz*x*.35),T.rx+=T.vrx*x,T.rz+=T.vrz*x,T.y<-.1&&(N++,(ie=n.onCoinScored)==null||ie.call(n),T.state="pit_chute_delay",T.chuteDelay=.08+B()*.06,T.scale=1e-4);else if(T.state==="pit_chute_delay")T.chuteDelay-=x,T.chuteDelay<=0&&je(T);else if(T.state==="pit_slide"){T.vy-=11.4*x,T.x+=T.vx*x,T.y+=T.vy*x,T.z+=T.vz*x,T.rx=Math.max(0,T.rx+T.vrx*x),T.rz+=T.vrz*x;let Ne=e*d*.92;T.x<c.botMinX+Ne?(T.x=c.botMinX+Ne,T.vx=Math.abs(T.vx)*.42):T.x>c.botMaxX-Ne&&(T.x=c.botMaxX-Ne,T.vx=-Math.abs(T.vx)*.42),T.z>c.botMaxZ-e*d*.65&&(T.z=c.botMaxZ-e*d*.65,T.vz=-Math.abs(T.vz)*.32);let Qe=Ge("pit",T.x,T.z,c.floorY,4.8,T);if(T.y<=Qe.topY+t*d*.55||T.stateAge>.85){let Te=Math.abs(T.vy);T.bounces===0&&((_e=n.onPitImpact)==null||_e.call(n,T.x,q,Te)),q>=f?((pe=n.onPitOverflow)==null||pe.call(n),O.splice(Oe,1)):T.bounces<1&&Te>.58&&T.stateAge<.52?(T.y=Qe.topY+t*d*.55,T.vy=Math.min(.36,Te*.24),T.vx*=.65,T.vz*=.68,T.vrx*=.4,T.bounces++):(T.state="pit",T.stateAge=0,T.y=Math.min(c.floorY+t*d*4.8,Qe.topY+t*d*.494),T.rx=.06+(B()-.5)*.08,T.rz=(B()-.5)*.08,T.vy=0,q++,k.push(T))}}else T.state==="pit"&&k.push(T)}He(Z,i,M,b,x),He(P,s,M,b,x),yt(k,x);let V=Math.min(O.length,u);z.count=V;let ne=new gt;for(let Oe=0;Oe<V;Oe++){let T=O[Oe];vt.position.set(T.x,T.y,T.z),vt.rotation.set(T.rx,T.ry,T.rz),vt.scale.setScalar(T.scale),vt.updateMatrix(),z.setMatrixAt(Oe,vt.matrix);let Ne=Math.min(U.length-1,Math.floor(T.tint*U.length));Dt.copy(U[Ne]);let Qe=T.glintBoost?1.07:1;Dt.multiplyScalar(((Ae=T.ao)!=null?Ae:1)*Qe),z.setColorAt(Oe,Dt)}return z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),{pushOffset:F,activeCount:V,pitVisualCount:q}}function qt(){let H=[];for(let j=0;j<O.length;j++)O[j].state==="lower"&&H.push({idx:j,x:O[j].x,z:O[j].z});return H}function _t(){let H=i.topY,j=s.topY;for(let ce=0;ce<O.length;ce++){let w=O[ce];w.state==="upper"&&w.y>H&&(H=w.y),w.state==="lower"&&w.y>j&&(j=w.y)}return{maxUpperY:Number(H.toFixed(4)),maxLowerY:Number(j.toFixed(4)),upperLayers:Number(((H-i.topY)/t).toFixed(2)),lowerLayers:Number(((j-s.topY)/t).toFixed(2))}}function Nt(){let H=0;for(let j=0;j<O.length;j++){let ce=O[j].state;(ce==="air_upper"||ce==="wing_slide"||ce==="land_bounce"||ce==="fall_step"||ce==="fall_collect"||ce==="pit_chute_delay"||ce==="pit_slide")&&H++}return H}function p(){let H=0;for(let j=0;j<O.length;j++){let ce=O[j];ce.state==="air_upper"&&ce.y>2.8&&ce.stateAge>1.2&&H++}return H}return we(),{mesh:z,step:$,spawnCoinFromChute:Rt,collectPitCoins:ft,reset:we,getCount:()=>O.length,getPitCount:()=>q,getPushPhaseRatio:()=>te,getActiveFlyingCount:Nt,getStuckWiperCoinCount:p,getDrainStats:()=>({scoredCount:N,gutterDrainCount:Q}),getLowerCoinsSnapshot:qt,getMaxDeckCoinHeights:_t}}var A0=ni(()=>{Qi();T0();gd();To()});function C0(n=Date.now()){let e=yr(n);return{schemaVersion:31,claimedWelcome99:!0,balance:ht.WELCOME_COINS,totalWon:0,totalInserted:0,jp1:ht.JACKPOTS.jp1.init,jp2:ht.JACKPOTS.jp2.init,jp3:ht.JACKPOTS.jp3.init,allPool:ht.JACKPOTS.allPool.init,fruitScores:ht.FRUIT_INIT_SCORES.slice(),pendingSpins:0,rewardRainQueue:0,lastEnergyTs:n,lastSaveTs:n,signInDays:0,lastSignInDate:"",dailyDate:e,dailyAdCount:0,lastAdTs:0,dailyReliefCount:0,bigWinCount:0,claimedChallengeIds:[],bgmEnabled:!0,sfxEnabled:!0}}function Yc(n,e=Date.now()){let t=ht.ENERGY_CAP,i=ht.ENERGY_INTERVAL_SEC*1e3;if(n.balance>=t)return n.lastEnergyTs=e,{gained:0,nextSec:ht.ENERGY_INTERVAL_SEC};let s=typeof n.lastEnergyTs=="number"&&n.lastEnergyTs>0?n.lastEnergyTs:e,a=Math.max(0,e-s),r=Math.floor(a/i),o=0;r>0&&(o=Math.min(t-Math.floor(n.balance),r),n.balance+=o,n.balance>=t?n.lastEnergyTs=e:n.lastEnergyTs=s+r*i);let l=n.balance>=t?i:Math.max(0,i-(e-n.lastEnergyTs));return{gained:o,nextSec:Math.ceil(l/1e3)}}function qs(n,e=Date.now()){let t=yr(e);return n.dailyDate!==t&&(n.dailyDate=t,n.dailyAdCount=0,n.dailyReliefCount=0),t}function R0(){let n=Date.now(),e=Hp(la,null);if(!e||typeof e!="object"||e.schemaVersion!==31){let s=C0(n);return Hc(la,s),{profile:s,isNewUser:!0,offlineRecovered:0}}let t={...C0(n),...e,claimedChallengeIds:Array.isArray(e.claimedChallengeIds)?e.claimedChallengeIds.slice(0,16):[],bgmEnabled:e.bgmEnabled!==!1,sfxEnabled:e.sfxEnabled!==!1,fruitScores:Array.isArray(e.fruitScores)&&e.fruitScores.length===8?e.fruitScores.map(s=>Math.max(8,Math.min(ht.FRUIT_MAX_SCORE,Math.floor(s)))):ht.FRUIT_INIT_SCORES.slice()};qs(t,n);let{gained:i}=Yc(t,n);return Hc(la,t),{profile:t,isNewUser:!1,offlineRecovered:i}}function $s(n){n.lastSaveTs=Date.now(),Hc(la,n)}async function P0(){let n=await a0(la);if(!n||typeof n!="object"||n.schemaVersion!==31)return null;let e=Date.now();qs(n,e);let{gained:t}=Yc(n,e);return{profile:n,offlineRecovered:t}}async function I0(n){return o0(la,n)}function L0(n){s0(n)}var la,D0=ni(()=>{Os();Mo();_o();la="magic_coin_pusher_global_v1_profile"});function wo(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ns(n=[]){let e=[];for(let t=0;t<8;t++)n.includes(t)||e.push(t);return e[Math.floor(Math.random()*e.length)]}function _M(n){let e=[[0,1,2],[3,4,5],[6,7,0]],t=(s,a,r=9)=>{let o=0;for(let l=0;l<3;l++)for(let c=0;c<3;c++)s[l][c]===oi&&o++;if(o>r)return!0;for(let l of xs){let[c,u,d]=l.cells,f=s[c[0]][c[1]],m=s[u[0]][u[1]],y=s[d[0]][d[1]];if(f===m&&m===y&&!a.includes(l.lineId))return!0}return!1},i=(s,a,r=1)=>{let o=new Set(s.map(([u,d])=>`${u},${d}`));for(let u=0;u<40;u++){for(let d=0;d<3;d++)for(let f=0;f<3;f++)o.has(`${d},${f}`)||(e[d][f]=Math.floor(Math.random()*8));if(!t(e,a,r))return e}let l=[0,1,2,3,4,5,6,7],c=0;for(let u=0;u<3;u++)for(let d=0;d<3;d++)o.has(`${u},${d}`)||(e[u][d]=l[c++%8]);return e};if(n==="all_bonus"){for(let s=0;s<3;s++)for(let a=0;a<3;a++)e[s][a]=oi;return e}if(n==="jp1")return e[1][0]=e[1][1]=e[1][2]=oi,i([[1,0],[1,1],[1,2]],["row1"],3);if(n==="jp2")return e[0][0]=e[0][1]=e[0][2]=oi,i([[0,0],[0,1],[0,2]],["row0"],3);if(n==="jp3")return e[2][0]=e[2][1]=e[2][2]=oi,i([[2,0],[2,1],[2,2]],["row2"],3);if(n==="fruit_all"){let s=ns(),a=ns([s]),r=ns([s,a]);return e[0]=[s,s,s],e[1]=[a,a,a],e[2]=[r,r,r],e}if(n==="mini_mary"){let s=Math.random()<.35?oi:ns();return e[0][0]=e[1][1]=e[2][2]=s,i([[0,0],[1,1],[2,2]],["diag1"],s===oi?3:1)}if(n==="mini_stack"){let s=Math.random()<.35?oi:ns();return e[2][0]=e[1][1]=e[0][2]=s,i([[2,0],[1,1],[0,2]],["diag2"],s===oi?3:1)}if(n==="mini_hats"){let s=[wo(0,2),0],a=[wo(0,2),2];return e[s[0]][s[1]]=oi,e[a[0]][a[1]]=oi,i([s,a],[],2)}if(n==="double_line"){let s=[0,1,2],a=s[Math.floor(Math.random()*3)],r=s.filter(u=>u!==a),o=ns(),l=ns([o]);e[r[0]]=[o,o,o],e[r[1]]=[l,l,l];let c=[];for(let u of r)for(let d=0;d<3;d++)c.push([u,d]);return i(c,r.map(u=>`row${u}`),1)}if(n==="single_line"){let s=wo(0,2),a=ns();return e[s]=[a,a,a],i([[s,0],[s,1],[s,2]],[`row${s}`],1)}if(Math.random()<.38){let s=ns(),a=ns([s]);return e[1][0]=s,e[1][1]=s,e[1][2]=a,i([[1,0],[1,1],[1,2]],[],1)}return i([],[],1)}function N0({rig:n,physics:e}){let{profile:t,isNewUser:i,offlineRecovered:s}=R0(),a=[[0,3,5],[1,4,6],[2,7,0]],r={balance:t.balance,totalWon:t.totalWon,totalInserted:t.totalInserted||0,bigWinCount:t.bigWinCount||0,lastWinCoins:0,jp1:t.jp1,jp2:t.jp2,jp3:t.jp3,allPool:t.allPool,pendingSpins:t.pendingSpins||0,insertCooldown:0,insertHeld:!1,insertHoldTimer:0,nextChuteSide:0,leftChuteFlash:0,rightChuteFlash:0,wiperClock:0,wiperLocked:!1,leftWiperAngle:.42,rightWiperAngle:.42,ambientTier:"idle",ambientTimer:0,ambientColorHex:16762980,bonusRailClock:.65,bonusCardX:.16,bonusCardFlash:0,bonusHitStopTimer:0,cursorCombo:0,cursorComboTimer:0,mysteryFlash:0,fruitScores:t.fruitScores.slice(),fruitScoreFlash:[0,0,0,0,0,0,0,0],channelsLit:[!0,!1,!0,!0,!0,!0,!1,!0],outChannels:[!1,!0,!1,!1,!1,!1,!0,!1],channelPulse:new Array(qc).fill(0),lampShiftClock:0,rewardRainQueue:t.rewardRainQueue||0,rewardRainCooldown:0,muted:t.bgmEnabled===!1&&t.sfxEnabled===!1,bgmEnabled:t.bgmEnabled!==!1,sfxEnabled:t.sfxEnabled!==!1,claimedChallengeIds:Array.isArray(t.claimedChallengeIds)?t.claimedChallengeIds.slice():[],showRules:!1,showSupplyModal:!1,showRankModal:!1,showSettingsModal:!1,rankTab:"challenge",rankOpenCount:0,splashTimer:0,supply:{lastEnergyTs:t.lastEnergyTs,energyNextSec:ht.ENERGY_INTERVAL_SEC,signInDays:t.signInDays||0,lastSignInDate:t.lastSignInDate||"",dailyDate:t.dailyDate||yr(),dailyAdCount:t.dailyAdCount||0,lastAdTs:t.lastAdTs||0,dailyReliefCount:t.dailyReliefCount||0,adSimRemain:0,busy:!1,statusMsg:""},toastMsg:i?ts().hasRewardedAd?"Welcome! 99 Free Coins \u2014 Tap +AD or AD +40 anytime for +40!":"Welcome! 99 Free Coins granted \u2014 aim for the Crown!":s>0?`Welcome back! +${s} Coins recovered offline!`:"",toastTimer:i||s>0?4.2:0,zeroCoinIdleTimer:0,slot:{hasSpunOnce:!1,phase:"idle",reelPos:[1,4,6],reelSpeed:[0,0,0],reelStopped:[!0,!0,!0],targetCenters:[1,4,6],targetGrid:a,plannedOutcome:"miss",spinComboMult:1,stopTimers:[0,0,0],winFlash:0,winLines:[],isAllWin:!1,celebrateTimer:0,queuedMiniGame:null,bannerText:"\u2605 99 FREE COINS \xB7 AIM CROWN FOR x1.35 COMBO \xB7 AVOID OUT \u2605"},miniGame:{mode:"none",maryPhase:"running",maryIndex:0,maryStepTimer:0,maryInterval:.068,maryRunElapsed:0,maryStopping:!1,maryDecelSteps:0,maryResultTimer:0,maryRound:1,maryMul:1,maryTotalWin:0,maryLastMsg:"",stackTimer:0,stackFreeCoins:0,stackCounts:[0,0,0,0,0,0,0,0],stackPreviewWin:0,stackSettling:!1,stackSettleTimer:0,hatsPhase:"preview",hatsTimer:0,hatPrizes:ht.HAT_PRIZES.map(b=>({...b})),hatSlots:[0,1,2],hatVisualX:[0,1,2],hatSwaps:[],hatSwapIdx:0,hatSwapT:0,hatsPicked:-1,hatsRevealAll:!1,hatsResultText:""}},o=0,l=xr.CLOUD_SYNC_INTERVAL_SEC,c=!1,u=0,d=0,f=!1,m=0,y=Date.now(),h=!1;function g(){return!!(r.showRules||r.showSupplyModal||r.showRankModal||r.showSettingsModal)}function _(){g()?yo():xo()}function R(b=!1){if(g()||!b&&(r.miniGame.mode!=="none"||r.slot.phase!=="idle"||r.rewardRainQueue>0))return!1;let M=r0({minCooldownMs:xr.MIDGAME_AD_COOLDOWN_MS});return M&&(r.insertHeld=!1,n.setButtonHeld("insert",!1),d=0,f=!1,m=0,y=Date.now()),M}function v(b,M=3.2){r.toastMsg=b,r.toastTimer=M}function A(b="idle",M=2.4,D=16762980){r.ambientTier=b,r.ambientTimer=M,D&&(r.ambientColorHex=D)}function I(){let b=r.supply;return{schemaVersion:31,claimedWelcome99:!0,balance:Math.max(0,Math.floor(r.balance)),totalWon:Math.max(0,Math.floor(r.totalWon)),totalInserted:Math.max(0,Math.floor(r.totalInserted)),bigWinCount:Math.max(0,Math.floor(r.bigWinCount)),jp1:Math.floor(r.jp1),jp2:Math.floor(r.jp2),jp3:Math.floor(r.jp3),allPool:Math.floor(r.allPool),fruitScores:r.fruitScores.map(M=>Math.floor(M)),pendingSpins:Math.max(0,Math.floor(r.pendingSpins)),rewardRainQueue:Math.max(0,Math.floor(r.rewardRainQueue)),lastEnergyTs:b.lastEnergyTs,lastSaveTs:Date.now(),signInDays:b.signInDays,lastSignInDate:b.lastSignInDate,dailyDate:b.dailyDate,dailyAdCount:b.dailyAdCount,lastAdTs:b.lastAdTs,dailyReliefCount:b.dailyReliefCount,claimedChallengeIds:r.claimedChallengeIds.slice(0,16),bgmEnabled:r.bgmEnabled,sfxEnabled:r.sfxEnabled}}function L(b,M=0){var X,W,G,Z,P,k,V,ne,ae,oe,ye,Be,Se;if(!b||(b.totalWon||0)<(r.totalWon||0))return;r.balance=Math.max(0,Math.floor((X=b.balance)!=null?X:r.balance)),r.totalWon=Math.max(0,Math.floor((W=b.totalWon)!=null?W:r.totalWon)),r.totalInserted=Math.max(0,Math.floor((G=b.totalInserted)!=null?G:r.totalInserted)),r.bigWinCount=Math.max(0,Math.floor((Z=b.bigWinCount)!=null?Z:r.bigWinCount)),r.jp1=(P=b.jp1)!=null?P:r.jp1,r.jp2=(k=b.jp2)!=null?k:r.jp2,r.jp3=(V=b.jp3)!=null?V:r.jp3,r.allPool=(ne=b.allPool)!=null?ne:r.allPool,Array.isArray(b.fruitScores)&&b.fruitScores.length===8&&(r.fruitScores=b.fruitScores.slice()),r.pendingSpins=Math.max(r.pendingSpins,b.pendingSpins||0),r.rewardRainQueue=Math.max(r.rewardRainQueue,b.rewardRainQueue||0);let D=r.supply;D.lastEnergyTs=b.lastEnergyTs||D.lastEnergyTs,D.signInDays=(ae=b.signInDays)!=null?ae:D.signInDays,D.lastSignInDate=(oe=b.lastSignInDate)!=null?oe:D.lastSignInDate,D.dailyDate=b.dailyDate||D.dailyDate,D.dailyAdCount=(ye=b.dailyAdCount)!=null?ye:D.dailyAdCount,D.lastAdTs=(Be=b.lastAdTs)!=null?Be:D.lastAdTs,D.dailyReliefCount=(Se=b.dailyReliefCount)!=null?Se:D.dailyReliefCount,n.setBalance(r.balance,!1),$s(I()),M>0&&v(`Cloud sync restored +${M} offline Coins!`,3.6)}function S(){P0().then(b=>{b&&b.profile&&L(b.profile,b.offlineRecovered||0)})}function E(b=!1){o=0;let M=I();$s(M),(b||c)&&(c=!1,l=xr.CLOUD_SYNC_INTERVAL_SEC,I0(M))}function z(b=!1){c=!0,b?E(!0):o=Math.min(o>0?o:1,1)}function U(b){let M=Math.max(0,Math.round(b));if(M<=0)return;r.lastWinCoins=M;let D=180,X=r.rewardRainQueue+M;X>D?(r.rewardRainQueue=D,B(X-D,!0)):(r.rewardRainQueue=X,z(!1))}function O(){let b=Math.floor(r.totalWon||0);b>0&&i0(b);let M=0,D=null;for(let X=oa.length-1;X>=0;X--){let W=oa[X];b>=W.score&&!r.claimedChallengeIds.includes(W.id)&&(r.claimedChallengeIds.push(W.id),M+=W.rewardCoins,D=W)}M>0&&D&&(r.balance+=M,r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),A("jp1",3.2,16767066),it.playRankUp(),Gs(),v(`Passed ${D.shortName}! Unlocked [${D.unlockTitle}] +${M} Coins!`,4.6),E(!0))}function B(b,M=!0){let D=Math.max(0,Math.round(b));D<=0||(r.balance+=D,M&&(r.totalWon+=D,r.lastWinCoins=Math.max(r.lastWinCoins,D)),r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),z(!0),M&&O())}function q(){let b=r.miniGame;b.mode="mary",b.maryPhase="running",b.maryIndex=0,b.maryStepTimer=.068,b.maryInterval=.068,b.maryRunElapsed=0,b.maryStopping=!1,b.maryDecelSteps=0,b.maryResultTimer=0,b.maryRound=1,b.maryMul=1,b.maryTotalWin=0,b.maryLastMsg="",r.mysteryFlash=1,it.playWinFanfare(!1)}function N(){let b=r.miniGame;return b.mode!=="mary"||b.maryPhase!=="running"||b.maryStopping?!1:(b.maryStopping=!0,b.maryDecelSteps=ht.MARY_FIXED_DECEL_STEPS,it.playButtonClick(),!0)}function Q(){let b=r.miniGame,M=bo[b.maryIndex%12];if(b.maryPhase="result",b.maryResultTimer=1.35,M.type==="out"){b.maryLastMsg=`Landed OUT! Round total +${b.maryTotalWin} Coins`,it.playReelStop(0);return}let D=0;if(M.type==="item"){let X=M.itemIdx,W=Math.floor(r.fruitScores[X]||14);D=Math.max(5,Math.min(18,Math.round(W*ht.MARY_ITEM_RAIN_RATIO*b.maryMul))),r.fruitScores[X]=wo(ht.FRUIT_RESET_MIN,ht.FRUIT_RESET_MAX),r.fruitScoreFlash[X]=1,b.maryLastMsg=`Hit ${M.title}! +${D} Coins \xB7 Keep rolling!`,it.playWinFanfare(!1)}else M.type==="bonus"?(b.maryMul=Math.min(3,b.maryMul*2),D=5,b.maryLastMsg=`x${b.maryMul} Boost! +5 Coins!`,it.playWinFanfare(!0)):M.type==="jackpot"&&(D=Math.min(30,ht.MARY_JACKPOT_BASE*b.maryMul),b.maryLastMsg=`Magician Hit! +${D} Coins!`,it.playWinFanfare(!0),Gs());b.maryTotalWin+=D,U(D),E(!1)}function te(){let b=r.miniGame;b.mode="stack",b.stackTimer=ht.STACK_DURATION_SEC,b.stackFreeCoins=ht.STACK_FREE_COINS,b.stackCounts=[0,0,0,0,0,0,0,0],b.stackPreviewWin=0,b.stackSettling=!1,b.stackSettleTimer=0,r.mysteryFlash=1;for(let M=0;M<qc;M++)r.outChannels[M]=!1,r.channelsLit[M]=!0;it.playWinFanfare(!1)}function K(){let b=r.miniGame,M=0;for(let D=0;D<8;D++){let X=b.stackCounts[D];if(X<=0)continue;let W=dd[Math.min(5,X-1)],G=Math.min(ht.STACK_MAX_RAIN,Math.round(ht.STACK_BASE_PER_MULT*W));G>M&&(M=G)}b.stackPreviewWin=M}function de(){let b=r.miniGame;if(b.stackSettling)return;b.stackSettling=!0,b.stackSettleTimer=1.6,K();let M=Math.max(6,b.stackPreviewWin);U(M),r.slot.bannerText=`\u2605 COIN STACK COMPLETE! +${M} COIN RAIN! \u2605`,it.playWinFanfare(M>=24),M>=24&&Gs(),E(!0)}function le(){let b=r.miniGame;b.mode="hats",b.hatsPhase="preview",b.hatsTimer=1.35,b.hatsPicked=-1,b.hatsRevealAll=!1,b.hatsResultText="";let M=ht.HAT_PRIZES.map(W=>({...W}));for(let W=M.length-1;W>0;W--){let G=Math.floor(Math.random()*(W+1));[M[W],M[G]]=[M[G],M[W]]}b.hatPrizes=M,b.hatSlots=[0,1,2],b.hatVisualX=[0,1,2];let D=[[0,1],[1,2],[0,2]];b.hatSwaps=[];let X=-1;for(let W=0;W<5;W++){let G=Math.floor(Math.random()*3);G===X&&(G=(G+1)%3),X=G,b.hatSwaps.push(D[G])}b.hatSwapIdx=0,b.hatSwapT=0,r.mysteryFlash=1,it.playWinFanfare(!1)}function me(b){let M=r.miniGame;if(M.mode!=="hats"||M.hatsPhase!=="pick")return!1;let D=Math.max(0,Math.min(2,b)),X=M.hatSlots.findIndex(G=>G===D);X<0&&(X=D),M.hatsPicked=X,M.hatsPhase="reveal",M.hatsTimer=2.2,M.hatsRevealAll=!1;let W=M.hatPrizes[X];return M.hatsResultText=W.big?`Eagle Eye! Won ${W.label}!`:`Magic Hat Won ${W.label}!`,U(W.coins),it.playHatReveal(W.big),W.big&&Gs(),E(!0),!0}function Me(){r.showRules=!1,r.showSupplyModal=!1,r.showSettingsModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.rankTab="challenge",r.showRankModal=!0,r.rankOpenCount+=1,it.playButtonClick(),O(),_()}function Ie(){r.showRankModal=!1,it.playButtonClick(),R(!0),_()}function st(b,M){if(!r.showRankModal)return!1;let D=cd(),X=Z=>b>=Z.x&&b<=Z.x+Z.w&&M>=Z.y&&M<=Z.y+Z.h,W=Math.hypot(b-D.closeCircle.cx,M-D.closeCircle.cy)<=D.closeCircle.r+10,G=b<D.px||b>D.px+D.pw||M<D.py||M>D.py+D.ph;if(W||G)return Ie(),!0;if(X(D.shareBtn)){it.playButtonClick();let Z=hd(r.totalWon).title,P=Wp(r.totalWon,Z);return v(P?`Score copied! Rank [${Z}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts`:`Rank [${Z}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts!`,2.6),!0}return!0}function ue(){let b=!it.isMuted();r.muted=b,r.bgmEnabled=!b,r.sfxEnabled=!b,it.setMuted(b),$s(I()),v(b?"Audio muted":"Audio enabled",1.6)}function Re(){r.showRules=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.showSettingsModal=!0,it.ensureContext(),it.playButtonClick(),_()}function Le(){r.showSettingsModal=!1,it.playButtonClick(),R(!0),_()}function Ge(){r.showSettingsModal=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.showRules=!0,it.playButtonClick(),_()}function we(){r.showRules=!1,it.playButtonClick(),R(!0),_()}function qe(b,M){if(!r.showSettingsModal)return!1;let D=ld(),X=P=>b>=P.x&&b<=P.x+P.w&&M>=P.y&&M<=P.y+P.h,W=Math.hypot(b-D.closeCircle.cx,M-D.closeCircle.cy)<=D.closeCircle.r+10,G=X(D.closeBtn),Z=b<D.px||b>D.px+D.pw||M<D.py||M>D.py+D.ph;if(W||G||Z)return Le(),!0;for(let P of D.toggles)if(X(P))return P.key==="bgm"?(r.bgmEnabled=!r.bgmEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,it.muted=r.muted,it.setBgmEnabled(r.bgmEnabled),it.playButtonClick(),$s(I()),v(r.bgmEnabled?"Music ON":"Music OFF",1.6)):P.key==="sfx"?(r.sfxEnabled=!r.sfxEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,it.muted=r.muted,it.setSfxEnabled(r.sfxEnabled),r.sfxEnabled&&it.playCoinInsert(),$s(I()),v(r.sfxEnabled?"Sound FX ON":"Sound FX OFF",1.6)):P.key==="lock"&&(r.wiperLocked=!r.wiperLocked,it.playButtonClick(),v(r.wiperLocked?"Aim Locked":"Aim Unlocked",1.6)),!0;for(let P of D.actions)if(X(P))return P.key==="testAudio"?(r.sfxEnabled=!0,r.muted=!1,it.testAudioNow(),$s(I()),v("Arcade audio test played!",2.2),!0):(r.showSettingsModal=!1,it.playButtonClick(),P.key==="rules"?Ge():P.key==="supply"&&Rt(),!0);return!0}function Rt(b=""){qs(r.supply),r.showRules=!1,r.showRankModal=!1,r.showSettingsModal=!1,r.showSupplyModal=!0,h=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),b&&(r.supply.statusMsg=b),it.playButtonClick(),_()}function je(){r.supply.adSimRemain>0||r.supply.busy||(r.showSupplyModal=!1,r.supply.statusMsg="",it.playButtonClick(),h||R(!0),h=!1,_())}async function yt(){let b=r.supply;if(b.busy)return!1;let M=qs(b);if(b.lastSignInDate===M)return b.statusMsg="Daily bonus claimed! Come back tomorrow.",!1;let D=b.signInDays%ht.SIGN_IN_REWARDS.length,X=ht.SIGN_IN_REWARDS[D];return b.signInDays+=1,b.lastSignInDate=M,B(X,!1),b.statusMsg=`Day ${D+1} Bonus Claimed! +${X} Coins!`,v(b.statusMsg,3.2),it.playWinFanfare(!1),!0}function ft(){let b=r.supply;if(b.busy||b.adSimRemain>0)return!1;if(qs(b),b.dailyAdCount>=ht.AD_DAILY_LIMIT)return b.statusMsg=`Daily limit (${ht.AD_DAILY_LIMIT}) reached. Try tomorrow!`,!1;let M=ts(),D=Math.ceil((ht.AD_COOLDOWN_SEC*1e3-(Date.now()-(b.lastAdTs||0)))/1e3);return b.lastAdTs>0&&D>0?(b.statusMsg=M.isInstantBonusTarget?`Next magic refill ready in ${D}s`:`Next video ready in ${D}s`,!1):(b.busy=!0,b.statusMsg=M.isInstantBonusTarget?"Channeling magic coins...":"Loading rewarded video...",L0({onSimProgress(X){b.adSimRemain=X,b.statusMsg=X>0?`Preview Rewarded Ad (${X}s)...`:"Granting coins..."},onComplete(){b.busy=!1,b.adSimRemain=0,b.dailyAdCount+=1,b.lastAdTs=Date.now(),h=!0,d=0,f=!1,B(ht.AD_REWARD_COINS,!1),b.statusMsg=M.isInstantBonusTarget?`Magic refill claimed! +${ht.AD_REWARD_COINS} Coins!`:`Reward claimed! +${ht.AD_REWARD_COINS} Coins!`,v(b.statusMsg,3.2),it.playWinFanfare(!1)},onCancel(X){b.busy=!1,b.adSimRemain=0,b.statusMsg=X||"Watch the full video to earn coins."},onError(X){b.busy=!1,b.adSimRemain=0,b.statusMsg=X||"No video available right now."}}),!0)}async function ve(){let b=r.supply;return b.busy?!1:(qs(b),r.balance>0?(b.statusMsg="Available when your coins reach 0.",!1):b.dailyReliefCount>=ht.RELIEF_DAILY_LIMIT?(b.statusMsg="Daily rescue already claimed.",!1):(b.dailyReliefCount+=1,B(ht.RELIEF_COINS,!1),b.statusMsg=`Free rescue granted! +${ht.RELIEF_COINS} Coins!`,v(b.statusMsg,3),it.playBonusTrigger(1),!0))}function ze(){r.splashTimer=0}function Ee(b,M){if(!r.showSupplyModal)return!1;if(r.supply.adSimRemain>0||r.supply.busy)return!0;let D=ud();for(let Z of D.btnRects)if(b>=Z.x&&b<=Z.x+Z.w&&M>=Z.y&&M<=Z.y+Z.h)return Z.action==="ad"?ft():Z.action==="signin"?yt():Z.action==="relief"&&ve(),!0;let X=D.closeBtn,W=b>=X.x&&b<=X.x+X.w&&M>=X.y&&M<=X.y+X.h,G=b<D.px||b>D.px+D.pw||M<D.py||M>D.py+D.ph;return(W||G)&&je(),!0}function He(b=!1){if(r.insertCooldown>0||g())return!1;let M=r.miniGame,D=M.mode==="stack"&&!M.stackSettling&&M.stackFreeCoins>0;if(!D&&r.balance<=0)return e.getActiveFlyingCount()>0||r.rewardRainQueue>0?v("Settling coins, please wait...",1.8):Rt(),!1;if(xo(),r.insertCooldown=b?ht.INSERT_HOLD_COOLDOWN:ht.INSERT_MANUAL_COOLDOWN,n.pulseButton("insert"),it.playButtonClick(),D)M.stackFreeCoins-=1;else{let Z=r.balance>=ht.ENERGY_CAP;r.balance-=1,r.totalInserted+=1,d+=1,m=Date.now(),d>=10&&(f=!0),Z&&r.balance<ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now())}let X=ht.JACKPOTS;r.jp1=Math.min(X.jp1.max,r.jp1+X.jp1.step),r.jp2=Math.min(X.jp2.max,r.jp2+X.jp2.step),r.jp3=Math.min(X.jp3.max,r.jp3+X.jp3.step),r.allPool=Math.min(X.allPool.max,r.allPool+X.allPool.step);let W=r.nextChuteSide;r.nextChuteSide=1-W,W===0?r.leftChuteFlash=1:r.rightChuteFlash=1,e.spawnCoinFromChute(W,D,{isAutoHold:b}),n.setBalance(r.balance,!1),n.flashCoinSlot();let G=W===0?tn.chutes.left.x:tn.chutes.right.x;return it.playCoinInsert(G),z(!1),!0}function We(){g()||(r.insertHeld=!0,r.insertHoldTimer=0,n.setButtonHeld("insert",!0),He(!1))}function Mt(){r.insertHeld=!1,r.insertHoldTimer=0,n.setButtonHeld("insert",!1)}function tt(){He(!1)}function mt(b=null){if(r.slot.phase!=="idle"||r.miniGame.mode!=="none")return;if(!b){if(r.pendingSpins<=0)return;r.pendingSpins-=1}let M=b||l0(),D=_M(M),X=Math.min(ht.COMBO_MULTIPLIERS.length-1,Math.max(0,r.cursorCombo)),W=ht.COMBO_MULTIPLIERS[X],G=r.slot;G.hasSpunOnce=!0,G.phase="spinning",G.plannedOutcome=M,G.targetGrid=D,G.targetCenters=[D[1][0],D[1][1],D[1][2]],G.spinComboMult=W,G.reelStopped=[!1,!1,!1],G.reelSpeed=[15.5,17.8,20.4];let Z=D[1][0]===D[1][1]||M!=="miss";G.stopTimers=[.82,1.32,Z?2.18:1.82],G.winFlash=0,G.winLines=[],G.isAllWin=!1,G.queuedMiniGame=null,G.bannerText=W>1?`\u2605 COMBO x${W.toFixed(2)} ACTIVE! SPINS LEFT: ${r.pendingSpins} \u2605`:`\u2605 FLIPPING MAGIC CARDS \xB7 SPINS LEFT: ${r.pendingSpins} \u2605`,z(!1)}function vt(){var ae;let b=r.slot,M=b.targetGrid,D=b.plannedOutcome,X=b.spinComboMult||1,W=[],G=0,Z=0,P=!1,k=null,V=[],ne=ht.JACKPOTS;if(D==="all_bonus"){P=!0,b.isAllWin=!0,W.push({...xs[0],symbolIdx:oi},{...xs[1],symbolIdx:oi},{...xs[2],symbolIdx:oi});let oe=Math.floor(r.allPool);G=ne.allPool.rainCoins,Z=Math.max(0,oe-G),r.allPool=ne.allPool.init,r.bigWinCount+=1,A("all",6.5,16767048),Gs(),V.push(`${Ws("all_bonus")} FULL BOARD! +${oe} COINS`)}else if(D==="jp1"||D==="jp2"||D==="jp3"){P=!0;let oe=D==="jp2"?0:D==="jp1"?1:2;W.push({...xs[oe],symbolIdx:oi});let ye=ne[D],Be=Math.floor(r[D]);G=ye.rainCoins,Z=Math.max(0,Be-G),r[D]=ye.init,r.bigWinCount+=1,A(D,D==="jp3"?5.5:D==="jp2"?5:4.5,16767048),Gs(),V.push(`${Ws(D)} TRIPLE MAGICIANS! +${Be} COINS`)}else if(D==="fruit_all"){P=!0,b.isAllWin=!0;for(let oe=0;oe<3;oe++)W.push({...xs[oe],symbolIdx:M[oe][0]});G=ht.FRUIT_ALL_RAIN_COINS||30,A("medium",3.8,4521848),Gs(),V.push(`FULL FRUIT SWEEP! +${G} COINS`)}else if(D==="mini_mary")W.push({...xs[3],symbolIdx:M[1][1]}),k="mary",A("medium",4,3728639),V.push("DIAGONAL x2 \u2192 MAGIC WHEEL!");else if(D==="mini_stack")W.push({...xs[4],symbolIdx:M[1][1]}),k="stack",A("medium",4,16730296),V.push("DIAGONAL x2 \u2192 COIN STACK!");else if(D==="mini_hats")k="hats",A("medium",4,13133055),V.push("DOUBLE MAGICIANS \u2192 MAGIC HATS!");else if(D==="single_line"||D==="double_line"){let oe=0;for(let fe=0;fe<3;fe++){let be=M[fe][0];if(be===M[fe][1]&&be===M[fe][2]&&be<8){oe=be,W.push({...xs[fe],symbolIdx:be});let he=Math.floor(r.fruitScores[be]||14),ge=Math.max(4,Math.min(22,Math.round(he*ht.FRUIT_LINE_RAIN_RATIO*X)));G+=ge,r.fruitScores[be]=wo(ht.FRUIT_RESET_MIN,ht.FRUIT_RESET_MAX),r.fruitScoreFlash[be]=1}}let ye=((ae=gs[oe])==null?void 0:ae.rgb)||[255,200,88],Be=ye[0]<<16|ye[1]<<8|ye[2];A("small",W.length>=2?2.8:2.1,Be);let Se=X>1?` (x${X.toFixed(2)})`:"";V.push(`${W.length}x FRUIT LINE${Se}! +${G} COINS`)}b.winLines=W,b.queuedMiniGame=k,G>0||Z>0||k?(G>0&&U(G),Z>0&&B(Z,!0),b.winFlash=1,b.phase="celebrate",b.celebrateTimer=k?1.45:P?2.5:1.45,b.bannerText=`\u2605 ${V.join(" \xB7 ")} \u2605`,it.playWinFanfare(P||!!k),E(P)):(b.phase="idle",b.bannerText=r.pendingSpins>0?`\u2605 ${r.pendingSpins} SPINS LEFT \xB7 KEEP PUSHING FOR MEGA! \u2605`:"\u2605 PRESS LOCK (OR L / RIGHT-CLICK) TO AIM FOR THE CROWN! \u2605")}function Dt(){if(g())return;n.pulseButton("confirm"),it.playButtonClick();let b=r.miniGame;if(b.mode==="mary"){N();return}if(b.mode==="hats"){b.hatsPhase==="pick"&&me(1);return}if(b.mode==="stack"){He(!1);return}if(r.slot.phase==="spinning"){for(let M=0;M<3;M++)if(!r.slot.reelStopped[M]){r.slot.stopTimers[M]=.01;return}return}r.wiperLocked=!r.wiperLocked,r.slot.bannerText=r.wiperLocked?"\u2605 AIM LOCKED \xB7 DROP WHEN PUSHER PULLS BACK! \u2605":"\u2605 AIM UNLOCKED \xB7 PRESS LOCK ANYTIME TO HOLD ANGLE \u2605"}function $(b,M){if(g())return!0;let D=r.miniGame;if(D.mode==="mary")return N();if(D.mode==="hats"){if(D.hatsPhase!=="pick")return!0;let X=Math.max(0,Math.min(.999,b/.742)),W=X<.333?0:X<.666?1:2;return me(W)}if(D.mode==="stack")return He(!1),!0;if(r.slot.phase==="spinning"){for(let X=0;X<3;X++)if(!r.slot.reelStopped[X])return r.slot.stopTimers[X]=.01,!0}return!1}function qt(){if(g())return;e.collectPitCoins()>0&&(it.playPitSweep(),n.setBalance(r.balance,!0))}function _t(b,M){if(r.showRules)return we(),!0;if(r.showSupplyModal)return!0;if(M>fd.topHudHeightNorm)return!1;let D=fd.topButtons,X=W=>b>=W.u0&&b<=W.u1&&M>=W.v0&&M<=W.v1;return X(D.mute)?(ue(),!0):X(D.rules)?(Ge(),!0):X(D.reset)||b>=.6&&b<=.79&&M>=0&&M<=.11?(Rt(),!0):(X(D.swing)&&Dt(),!0)}function Nt(b=r.bonusCardX,M=!0){var X;M?(r.cursorCombo=r.cursorComboTimer>0?Math.min(5,r.cursorCombo+1):1,r.cursorComboTimer=6.5):(r.cursorCombo=0,r.cursorComboTimer=0),r.bonusCardFlash=1,r.bonusHitStopTimer=.16;let D=r.miniGame.mode!=="none"||r.cursorCombo>=3;r.pendingSpins=Math.min(12,r.pendingSpins+1),(X=n.triggerCursorHitFX)==null||X.call(n,b,Math.max(1,r.cursorCombo),D),it.playCursorHit(Math.max(1,r.cursorCombo)),z(!1),r.slot.phase==="idle"&&r.miniGame.mode==="none"&&mt()}function p(b){let M=gs[b];if(!M)return;r.channelPulse[b]=1;let D=r.miniGame;if(D.mode==="stack"&&!D.stackSettling){D.stackCounts[b]=Math.min(6,(D.stackCounts[b]||0)+1);let W=D.stackCounts[b];r.fruitScoreFlash[b]=1,K(),it.playStackStep(W),W>=6&&de();return}let X=M.scoreIdx;if(r.outChannels[b]){r.cursorCombo=0,r.cursorComboTimer=0,X>=0&&(r.fruitScores[X]=Math.max(8,r.fruitScores[X]-ht.FRUIT_OUT_PENALTY)),r.mysteryFlash=.5,it.playReelStop(0);return}X>=0&&r.channelsLit[b]&&(r.fruitScores[X]=Math.min(ht.FRUIT_MAX_SCORE,r.fruitScores[X]+ht.FRUIT_PASS_GAIN),r.fruitScoreFlash[X]=1,it.playBonusTrigger(b*.12),z(!1))}function H(){r.balance+=1,r.totalWon+=1,r.balance>=ht.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),z(!1),O()}function j(){it.playReelStop(0)}function ce(){n.flashPitOverflow()}function w(b="spin"){let M=r.slot,D=r.miniGame;if(b==="mary"){M.phase="idle",M.winFlash=0,q();return}if(b==="stack"){M.phase="idle",M.winFlash=0,te(),D.stackCounts=[1,3,2,4,2,1,3,2],K();return}if(b==="hats"){M.phase="idle",M.winFlash=0,le();return}if(b==="allwin"){D.mode="none",M.phase="idle",mt("all_bonus"),M.stopTimers=[.22,.44,.66];return}if(b==="diagwin"){D.mode="none",M.phase="idle",mt("mini_mary"),M.stopTimers=[.22,.44,.66];return}Nt(r.bonusCardX,!0)}function x(b){let M=r.miniGame;if(M.mode==="mary"){if(M.maryPhase==="running"){if(M.maryRunElapsed+=b,!M.maryStopping&&M.maryRunElapsed>=3.2&&(M.maryStopping=!0,M.maryDecelSteps=4+Math.floor(Math.random()*5)),M.maryStepTimer-=b,M.maryStepTimer<=0){M.maryIndex=(M.maryIndex+1)%12;let D=bo[M.maryIndex];if(it.playMaryTick(M.maryIndex,D.type==="out"),M.maryStopping&&(M.maryDecelSteps-=1,M.maryInterval=Math.min(.34,M.maryInterval*1.28+.015),M.maryDecelSteps<=0)){Q();return}M.maryStepTimer=M.maryInterval}}else M.maryPhase==="result"&&(M.maryResultTimer-=b,M.maryResultTimer<=0&&(bo[M.maryIndex%12].type==="out"||M.maryRound>=ht.MARY_MAX_ROUNDS?(M.mode="none",r.slot.bannerText=`\u2605 MAGIC WHEEL FINISH! TOTAL +${M.maryTotalWin} COINS! \u2605`,E(!0),R(!0)):(M.maryRound+=1,M.maryPhase="running",M.maryRunElapsed=0,M.maryStopping=!1,M.maryInterval=.068,M.maryStepTimer=.068,M.maryLastMsg="")));return}if(M.mode==="stack"){M.stackSettling?(M.stackSettleTimer-=b,M.stackSettleTimer<=0&&(M.mode="none",R(!0))):(M.stackTimer=Math.max(0,M.stackTimer-b),M.stackTimer<=0&&de());return}if(M.mode==="hats")if(M.hatsPhase==="preview")M.hatsTimer-=b,M.hatsTimer<=0&&(M.hatsPhase="shuffle",M.hatSwapIdx=0,M.hatSwapT=0);else if(M.hatsPhase==="shuffle"){M.hatSwapT+=b/.34;let[X,W]=M.hatSwaps[M.hatSwapIdx],G=M.hatSlots.indexOf(X),Z=M.hatSlots.indexOf(W),P=Math.min(1,M.hatSwapT),k=.5-.5*Math.cos(P*Math.PI);for(let V=0;V<3;V++)V===G?M.hatVisualX[V]=X+(W-X)*k:V===Z?M.hatVisualX[V]=W+(X-W)*k:M.hatVisualX[V]=M.hatSlots[V];M.hatSwapT>=1&&(M.hatSlots[G]=W,M.hatSlots[Z]=X,M.hatVisualX=M.hatSlots.slice(),it.playMaryTick(M.hatSwapIdx*2,!1),M.hatSwapIdx+=1,M.hatSwapT=0,M.hatSwapIdx>=M.hatSwaps.length&&(M.hatsPhase="pick",M.hatsTimer=12))}else M.hatsPhase==="pick"?(M.hatsTimer-=b,M.hatsTimer<=0&&me(1)):M.hatsPhase==="reveal"&&(M.hatsTimer-=b,M.hatsTimer<1.45&&(M.hatsRevealAll=!0),M.hatsTimer<=0&&(M.mode="none",r.slot.bannerText="\u2605 MAGIC HATS COMPLETE \xB7 KEEP DROPPING FOR MORE! \u2605",R(!0)))}function F(b){var W,G,Z,P;let M=Math.min(.05,b);if(r.splashTimer>0&&(r.splashTimer=Math.max(0,r.splashTimer-M)),r.toastTimer>0&&(r.toastTimer=Math.max(0,r.toastTimer-M),r.toastTimer<=0&&(r.toastMsg="")),u+=M,u>=1){u=0;let k=Date.now();qs(r.supply,k);let V={balance:r.balance,lastEnergyTs:r.supply.lastEnergyTs},{gained:ne,nextSec:ae}=Yc(V,k);r.supply.energyNextSec=ae,r.supply.lastEnergyTs=V.lastEnergyTs,ne>0&&(r.balance=V.balance,n.setBalance(r.balance,!0),v(`Auto-recovered +${ne} Free Coin!`,2.6),z(!1))}if(r.insertCooldown>0&&(r.insertCooldown=Math.max(0,r.insertCooldown-M)),r.insertHeld&&!g()&&(r.insertHoldTimer+=M,r.insertHoldTimer>=.34&&r.insertCooldown<=0&&He(!0)),r.leftChuteFlash>0&&(r.leftChuteFlash=Math.max(0,r.leftChuteFlash-M*5)),r.rightChuteFlash>0&&(r.rightChuteFlash=Math.max(0,r.rightChuteFlash-M*5)),r.mysteryFlash>0&&(r.mysteryFlash=Math.max(0,r.mysteryFlash-M*1.4)),!r.wiperLocked){r.wiperClock+=M;let k=.5-.5*Math.cos(r.wiperClock*1.82);r.leftWiperAngle=.06+k*.95,r.rightWiperAngle=.06+(1-k)*.95}if(r.miniGame.mode!=="none"?((r.ambientTier==="idle"||r.ambientTier==="small")&&(r.ambientTier="medium"),r.ambientTimer=Math.max(r.ambientTimer,.8)):r.ambientTimer>0&&(r.ambientTimer=Math.max(0,r.ambientTimer-M),r.ambientTimer<=0&&(r.ambientTier="idle")),r.cursorComboTimer>0&&(r.cursorComboTimer=Math.max(0,r.cursorComboTimer-M),r.cursorComboTimer<=0&&(r.cursorCombo=0)),r.bonusHitStopTimer>0)r.bonusHitStopTimer=Math.max(0,r.bonusHitStopTimer-M);else{r.bonusRailClock+=M*1.02;let k=.5+.5*Math.sin(r.bonusRailClock),{xMin:V,xMax:ne}=tn.bonusRail;r.bonusCardX=V+k*(ne-V)}if(r.bonusCardFlash=Math.max(0,r.bonusCardFlash-M*1.8),r.miniGame.mode!=="stack"&&(r.lampShiftClock+=M,r.lampShiftClock>=5)){r.lampShiftClock=0;let k=Math.floor(performance.now()/5e3),V=[[1,6],[2,5],[0,7],[3,4]],[ne,ae]=V[k%V.length];for(let oe=0;oe<qc;oe++){let ye=oe===ne||oe===ae;r.outChannels[oe]=ye,r.channelsLit[oe]=!ye}}for(let k=0;k<qc;k++)r.channelPulse[k]>0&&(r.channelPulse[k]=Math.max(0,r.channelPulse[k]-M*2.5));for(let k=0;k<8;k++)r.fruitScoreFlash[k]>0&&(r.fruitScoreFlash[k]=Math.max(0,r.fruitScoreFlash[k]-M*2.2));if(r.rewardRainQueue>0&&(r.rewardRainCooldown-=M,r.rewardRainCooldown<=0)){r.rewardRainCooldown=.13,r.rewardRainQueue-=1;let k=r.rewardRainQueue%2;k===0?r.leftChuteFlash=.95:r.rightChuteFlash=.95,e.spawnCoinFromChute(k,!0,{timingQuality:.65})}if(r.miniGame.mode!=="none")x(M);else{let k=r.slot;if(k.phase==="spinning"){let V=!0;for(let ne=0;ne<3;ne++)k.reelStopped[ne]||(V=!1,k.stopTimers[ne]-=M,k.stopTimers[ne]<=0?(k.reelStopped[ne]=!0,k.reelPos[ne]=k.targetCenters[ne],k.reelSpeed[ne]=0,it.playReelStop(ne)):k.reelPos[ne]=(k.reelPos[ne]+k.reelSpeed[ne]*M)%yM);V&&vt()}else if(k.phase==="celebrate"){if(k.celebrateTimer-=M,k.winFlash=.55+.45*Math.sin(performance.now()*.018),k.celebrateTimer<=0){let V=k.queuedMiniGame;k.queuedMiniGame=null,k.phase="idle",k.winFlash=0,k.winLines=[],k.isAllWin=!1,V==="mary"?q():V==="stack"?te():V==="hats"?le():r.pendingSpins>0?mt():r.rewardRainQueue<=0&&R(!1)}}else r.pendingSpins>0&&mt()}if(!g()&&r.miniGame.mode==="none"&&r.slot.phase==="idle"&&r.rewardRainQueue<=0){let k=Date.now(),V=d>=1&&k-y>=45e3;if(r.insertHeld)d>=30&&R(!1);else{let ne=m>0?k-m:0;(f||V)&&ne>=1e3&&R(!1)}}r.balance<=0&&r.rewardRainQueue<=0&&r.pendingSpins<=0&&r.slot.phase==="idle"&&r.miniGame.mode==="none"&&e.getActiveFlyingCount()===0&&!g()?(r.zeroCoinIdleTimer+=M,r.zeroCoinIdleTimer>=1&&(r.zeroCoinIdleTimer=0,Rt())):r.zeroCoinIdleTimer=0,o>0&&(o-=M,o<=0&&$s(I())),c&&(l-=M,l<=0&&E(!0));let X=r.ambientTier==="jp1"||r.ambientTier==="jp2"||r.ambientTier==="jp3"||r.ambientTier==="all"?"jackpot":r.miniGame.mode!=="none"?"minigame":"normal";(G=(W=it).setBgmMood)==null||G.call(W,X),(P=(Z=it).setBgmDucking)==null||P.call(Z,r.rewardRainQueue>4||r.slot.phase==="celebrate"),n.update(M,r.wiperLocked||r.slot.phase==="spinning"||r.miniGame.mode!=="none")}return n.setBalance(r.balance,!1),it.muted=r.muted,it.bgmEnabled=r.bgmEnabled,it.sfxEnabled=r.sfxEnabled,{state:r,loadCloudOnReady:S,toggleMute:ue,onInsertDown:We,onInsertUp:Mt,onInsertTap:tt,onConfirmPress:Dt,handleScreenTap:$,handleSupplyModalTap:Ee,openSupplyModal:Rt,closeSupplyModal:je,openRankModal:Me,closeRankModal:Ie,handleRankModalTap:st,openSettingsModal:Re,closeSettingsModal:Le,handleSettingsModalTap:qe,openRulesModal:Ge,closeRulesModal:we,claimSignIn:yt,claimRewardedAd:ft,claimBankruptRelief:ve,dismissSplash:ze,onPitTap:qt,handleTopHudTap:_t,onHitBonusCard:Nt,onPassChannel:p,onCoinScored:H,onCoinGutterDrain:j,onPitOverflow:ce,flushSave:E,triggerAmbientTier:A,update:F,triggerMiniGame:w,triggerBonusDemo(){Nt(r.bonusCardX,!0)}}}var qc,yM,oi,xs,F0=ni(()=>{nd();Os();Mo();D0();_o();To();qc=gs.length,yM=vo.length,oi=8,xs=[{lineId:"row0",cells:[[0,0],[0,1],[0,2]],mult:1,label:"Top Row"},{lineId:"row1",cells:[[1,0],[1,1],[1,2]],mult:1,label:"Middle Row"},{lineId:"row2",cells:[[2,0],[2,1],[2,2]],mult:1,label:"Bottom Row"},{lineId:"diag1",cells:[[0,0],[1,1],[2,2]],mult:2,label:"Diagonal x2"},{lineId:"diag2",cells:[[2,0],[1,1],[0,2]],mult:2,label:"Diagonal x2"}]});function U0(){let n=an(780,160),e=n.getContext("2d"),t=new rn(n);t.colorSpace=zt,t.minFilter=Et,t.magFilter=Et,t.generateMipmaps=!1;let i=new Hi,s=new ds(0,1,1,0,-1,1),a=new un({map:t,transparent:!1,depthTest:!1,depthWrite:!1}),r=new Je(new Wt(1,1),a);r.position.set(.5,.5,0),i.add(r);let o=an(780,68),l=o.getContext("2d"),c=new rn(o);c.colorSpace=zt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=new Hi,d=new un({map:c,transparent:!1,depthTest:!1,depthWrite:!1}),f=new Je(new Wt(1,1),d);f.position.set(.5,.5,0),u.add(f);function m(E,z,U){z&&z.dispose();let O=new rn(U);return O.colorSpace=zt,O.minFilter=Et,O.magFilter=Et,O.generateMipmaps=!1,E.map=O,E.needsUpdate=!0,O}let y={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},g="",_="";function R(E,z,U,O,B){let q=Math.min(B,U*.5,O*.5);e.beginPath(),e.moveTo(E+q,z),e.arcTo(E+U,z,E+U,z+O,q),e.arcTo(E+U,z+O,E,z+O,q),e.arcTo(E,z+O,E,z,q),e.arcTo(E,z,E+U,z,q),e.closePath()}function v(E,z,U,O){let B=Math.max(1,Math.round(E.width)),q=Math.max(0,Math.round(E.y));if(q<=2)return y={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},!1;let N=(U.bonusCardFlash||0)>.08||(U.rewardRainQueue||0)>0,Q=U.ambientTier||"idle",K=Math.floor(O/(Q==="all"||Q==="jp3"?95:Q!=="idle"||N?140:420))%2,de=!!U.muted||U.bgmEnabled===!1&&U.sfxEnabled===!1,le=`${Math.round(z.headerRowTop||0)},${Math.round(z.headerRowBottom||0)}`,me=`${B}|${q}|${K}|${Q}|${N?1:0}|${U.showRankModal?1:0}|${de?1:0}|${le}`;if(me===g)return!0;g=me;let Me=2,Ie=B*Me,st=q*Me;(n.width!==Ie||n.height!==st)&&(n.width=Ie,n.height=st,t=m(a,t,n)),e.save(),e.setTransform(Me,0,0,Me,0,0),e.clearRect(0,0,B,q);let ue=e.createLinearGradient(0,0,0,q);ue.addColorStop(0,"#2a060d"),ue.addColorStop(.45,"#4b0d19"),ue.addColorStop(.68,"#6e1425"),ue.addColorStop(.92,"#420a14"),ue.addColorStop(1,"#28050b"),e.fillStyle=ue,e.fillRect(0,0,B,q),e.fillStyle="#9e661e",e.fillRect(0,q-4,B,4);let Re=e.createLinearGradient(0,q-3.5,0,q-1);Re.addColorStop(0,"#fff0b8"),Re.addColorStop(.5,"#f0be58"),Re.addColorStop(1,"#9b6018"),e.fillStyle=Re,e.fillRect(0,q-3.5,B,2.5),e.fillStyle="#361206",e.fillRect(0,q-1,B,1);let Le=Number.isFinite(z.headerRowTop)?z.headerRowTop:Math.max(4,q-36),Ge=Number.isFinite(z.headerRowBottom)?z.headerRowBottom:q-5;Ge=Math.min(q-4,Math.max(Le+22,Ge)),Le=Math.max(3,Math.min(Le,Ge-22));let we=Math.max(22,Ge-Le),qe=(Le+Ge)*.5,Rt='"Segoe UI", "Helvetica Neue", Arial, sans-serif',je=8,yt=Math.min(82,Math.max(58,Math.round(B*.21))),ft=Le,ve=we;y={x:E.x+je-4,y:ft-4,w:yt+8,h:ve+8};let ze=!!U.showRankModal;R(je,ft,yt,ve,Math.min(11,ve*.42));let Ee=e.createLinearGradient(je,ft,je,ft+ve);Ee.addColorStop(0,ze?"#9c3424":"#6e1928"),Ee.addColorStop(1,ze?"#5e1810":"#3a0a14"),e.fillStyle=Ee,e.fill(),e.lineWidth=1.6,e.strokeStyle=ze?"#fff0a8":"#f0c468",e.stroke();let He=Math.min(1,we/30),We=je+Math.round(14*He)+2,Mt=qe;e.save(),e.translate(We,Mt),e.scale(He,He),e.fillStyle="#ffd558",e.strokeStyle="#6c3808",e.lineWidth=1.1,e.beginPath(),e.moveTo(-6,-6),e.lineTo(6,-6),e.quadraticCurveTo(5.5,2,0,3),e.quadraticCurveTo(-5.5,2,-6,-6),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffca44",e.fillRect(-1.5,2.5,3,3.5),e.fillRect(-4.5,5.5,9,2),e.restore(),e.textAlign="left",e.textBaseline="middle",e.font=`800 ${Math.round(Math.min(13.5,Math.max(10,we*.42)))}px ${Rt}`,e.fillStyle="#fff0bc",e.fillText("RANK",je+Math.round(25*He)+2,qe+.5,yt-Math.round(28*He));let tt=yt,mt=B-8-tt;h={x:E.x+mt-4,y:ft-4,w:tt+8,h:ve+8},R(mt,ft,tt,ve,Math.min(11,ve*.42));let vt=e.createLinearGradient(mt,ft,mt,ft+ve);vt.addColorStop(0,de?"#552028":"#235e3e"),vt.addColorStop(1,de?"#300f15":"#133a25"),e.fillStyle=vt,e.fill(),e.lineWidth=1.6,e.strokeStyle=de?"#ff8b94":"#7ef2ae",e.stroke();let Dt=mt+Math.round(14*He)+2;e.save(),e.translate(Dt,qe),e.scale(He,He),e.fillStyle=de?"#ff9ea6":"#d8ffe8",e.beginPath(),e.moveTo(-6,-3),e.lineTo(-2,-3),e.lineTo(2.5,-7),e.lineTo(2.5,7),e.lineTo(-2,3),e.lineTo(-6,3),e.closePath(),e.fill(),e.strokeStyle=de?"#ff6b78":"#7ef2ae",e.lineWidth=1.5,de?(e.beginPath(),e.moveTo(4.5,-4),e.lineTo(9.5,4),e.moveTo(9.5,-4),e.lineTo(4.5,4),e.stroke()):(e.beginPath(),e.arc(3.2,0,3.6,-Math.PI*.35,Math.PI*.35),e.stroke(),e.beginPath(),e.arc(3.5,0,6.2,-Math.PI*.35,Math.PI*.35),e.stroke()),e.restore(),e.textAlign="left",e.font=`800 ${Math.round(Math.min(13,Math.max(9.5,we*.4)))}px ${Rt}`,e.fillStyle=de?"#ffc2c8":"#e6fff0",e.fillText(de?"MUTE":"SFX",mt+Math.round(29*He)+2,qe+.5,tt-Math.round(32*He));let $=je+yt+6,qt=Math.max(90,mt-6-$),_t=Le,Nt=Math.min(q-_t-4,we);e.save(),R($-1.5,_t-1.5,qt+3,Nt+3,10),e.strokeStyle=N||Q!=="idle"?"rgba(255, 226, 118, 0.72)":"rgba(240, 188, 84, 0.45)",e.lineWidth=2.6,e.stroke(),e.restore(),R($,_t,qt,Nt,9);let p=e.createLinearGradient($,_t,$,_t+Nt);p.addColorStop(0,"#3a0714"),p.addColorStop(.5,"#520c1d"),p.addColorStop(1,"#2c050e"),e.fillStyle=p,e.fill(),e.lineWidth=1.6,e.strokeStyle="#f2c464",e.stroke();let H=Math.max(5,Math.min(9,Math.floor((qt-14)/20))),j=(qt-18)/Math.max(1,H-1);for(let M=0;M<H;M++){let D=$+9+M*j;for(let X=0;X<2;X++){let W=X===0?_t+1.8:_t+Nt-1.8,G=(M+X+K)%2===0;e.beginPath(),e.arc(D,W,G?2.2:1.7,0,Math.PI*2),e.fillStyle=G?"#ffe68c":"rgba(210, 142, 54, 0.75)",e.fill()}}let ce=qt<155?xr.SHORT_TITLE:xr.GAME_TITLE,w=Math.round(Math.min(18,Math.max(10.5,Nt*.5)));e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font=`900 ${w}px "Arial Black", "Segoe UI", Arial, sans-serif`;let x=$+qt*.5,F=_t+Nt*.5+.5;e.strokeStyle="#200308",e.lineWidth=3.6,e.strokeText(ce,x,F,qt-14);let b=e.createLinearGradient(0,F-w*.5,0,F+w*.5);return b.addColorStop(0,"#fffce6"),b.addColorStop(.45,"#ffdf78"),b.addColorStop(1,"#d88f24"),e.fillStyle=b,e.fillText(ce,x,F,qt-14),e.restore(),e.restore(),t.needsUpdate=!0,!0}function A(E,z,U){let O=Math.max(0,Math.round(z.y));if(O<=2)return;let B=z.x,q=U.height-O,N=z.width;E.setViewport(B,q,N,O),E.setScissor(B,q,N,O),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(i,s)}function I(E,z,U){let O=Math.max(0,Math.round(U.height-z.y-z.height));if(O<=1)return;let B=Math.max(1,Math.round(z.width)),q=`${B}|${O}`;if(q!==_){_=q;let te=2,K=B*te,de=O*te;(o.width!==K||o.height!==de)&&(o.width=K,o.height=de,c=m(d,c,o)),l.save(),l.setTransform(te,0,0,te,0,0);let le=l.createLinearGradient(0,0,0,O);le.addColorStop(0,"#160405"),le.addColorStop(.55,"#110304"),le.addColorStop(1,"#090203"),l.fillStyle=le,l.fillRect(0,0,B,O),l.restore(),c.needsUpdate=!0}let N=z.x,Q=0;E.setViewport(N,Q,B,O),E.setScissor(N,Q,B,O),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(u,s)}function L(E,z){return y.w<=0||y.h<=0?!1:E>=y.x&&E<=y.x+y.w&&z>=y.y&&z<=y.y+y.h}function S(E,z){return h.w<=0||h.h<=0?!1:E>=h.x&&E<=h.x+h.w&&z>=h.y&&z<=h.y+h.h}return{update:v,render:A,renderBottomPlinth:I,hitTestRankButton:L,hitTestMuteButton:S}}var B0=ni(()=>{Qi();Os();Mo()});var MM=J0(()=>{Qi();Os();_o();nd();id();gd();To();A0();F0();B0();t0();var H0=zp(),Zt=new Oc({canvas:H0,antialias:!0,powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!1});Zt.outputColorSpace=zt;Zt.toneMapping=Wn;Zt.toneMappingExposure=1;Zt.shadowMap.enabled=!1;Zt.autoClear=!1;Zt.info.autoReset=!1;var _r=new Hi;_r.background=null;_r.environment=y0(Zt);var SM=_0();_r.add(SM.group);var G0=f0(),Zs=S0(G0);_r.add(Zs.group);Xc();it.preload();var Ue=null,Sd=E0({onPinBounce:(n,e)=>it.playPinBounce(n,e),onCoinLand:(n,e,t,i)=>it.playCoinLand(n,e,t,i),onCoinBounce:(n,e)=>it.playCoinBounce(n,e),onCoinPileRustle:(n,e)=>it.playCoinPileRustle(n,e),onPitImpact:(n,e,t)=>it.playPitImpact(n,e,t),onPitChuteFlash:()=>Zs.flashPitChute(),onHitBonusCard:(n,e)=>Ue==null?void 0:Ue.onHitBonusCard(n,e),onPassChannel:n=>Ue==null?void 0:Ue.onPassChannel(n),onCoinScored:()=>Ue==null?void 0:Ue.onCoinScored(),onCoinGutterDrain:()=>Ue==null?void 0:Ue.onCoinGutterDrain(),onPitOverflow:()=>Ue==null?void 0:Ue.onPitOverflow()});_r.add(Sd.mesh);Ue=N0({rig:Zs,physics:Sd});var Ao=U0(),Co=new Dn(jn.fov,ri/ai,.1,60),O0=jn.pitchDeg*Math.PI/180;Co.position.set(...jn.camPos);Co.lookAt(0,jn.camPos[1]+Math.sin(O0)*10,jn.camPos[2]-Math.cos(O0)*10);Co.updateProjectionMatrix();var z0=new ds(0,ri,ai,0,-10,10),bn=Zu(),xi=Ku(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset);function Md(){bn=Zu(),xi=Ku(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset),Zt.setPixelRatio(bn.dpr),Zt.setSize(bn.width,bn.height,!0)}Md();window.addEventListener("resize",Md);var _d=!1,$c=!1;function Zc(){return _d||$c}Qp({onAdBegin(){$c=!0,Ue.onInsertUp(),it.setAdMuted(!0),Ue.flushSave(!0)},onAdEnd(){$c=!1,Ro=performance.now(),it.setAdMuted(!1)}});e0().then(()=>{n0(),Ue.loadCloudOnReady()});kp(H0,()=>xi,{onRightClick(){Zc()||(it.ensureContext(),it.startBgm(),Ue.onConfirmPress())},onDown(n){if(Zc())return;if(it.ensureContext(),it.startBgm(),Ue.state.splashTimer>0){Ue.dismissSplash();return}if(Ao.hitTestRankButton(n.clientX,n.clientY)){Ue.state.showRankModal?Ue.closeRankModal():Ue.openRankModal();return}if(Ao.hitTestMuteButton(n.clientX,n.clientY)){Ue.toggleMute();return}if(!n.inBounds)return;if(Ue.state.showRules){Ue.closeRulesModal();return}let e=n.u*ri,t=n.v*ai;if(Ue.state.showSettingsModal){Ue.handleSettingsModalTap(e,t);return}if(Ue.state.showRankModal){Ue.handleRankModalTap(e,t);return}if(Ue.state.showSupplyModal){Ue.handleSupplyModalTap(e,t);return}if(e>=Vs.x-8&&e<=Vs.x+Vs.w+8&&t>=Vs.y-8&&t<=Vs.y+Vs.h+8){Ue.openSettingsModal();return}if(t<=165){Ue.handleTopHudTap(n.u,n.v);return}if(e>=zn.x&&e<=zn.x+zn.w&&t>=zn.y&&t<=zn.y+zn.h){let i=(e-zn.x)/zn.w,s=(t-zn.y)/zn.h;if(Ue.handleScreenTap(i,s))return}if(Math.hypot(e-493,t-1291)<=60){Ue.onConfirmPress();return}if(Math.hypot(e-652,t-1291)<=60){Ue.onInsertDown();return}if(e>=396&&e<=574&&t>=1178&&t<=1224){Ue.openSupplyModal();return}if(e>=14&&e<=372&&t>=1178&&t<=1352){Ue.onPitTap();return}},onUp(){Ue.onInsertUp()}});window.addEventListener("keydown",n=>{if(Zc())return;let e=n.code||"";(e==="Space"||e==="ArrowDown"||e==="ArrowUp")&&n.preventDefault(),!n.repeat&&(it.ensureContext(),it.startBgm(),e==="Space"?Ue.onInsertDown():e==="KeyL"||e==="Enter"?Ue.onConfirmPress():e==="KeyM"?Ue.toggleMute():e==="Escape"?Ue.state.showRules?Ue.closeRulesModal():Ue.state.showSettingsModal?Ue.closeSettingsModal():Ue.state.showRankModal?Ue.closeRankModal():Ue.state.showSupplyModal&&Ue.closeSupplyModal():Ue.state.miniGame.mode==="hats"&&Ue.state.miniGame.hatsPhase==="pick"&&(e==="Digit1"?Ue.handleScreenTap(.12,.5):e==="Digit2"?Ue.handleScreenTap(.37,.5):e==="Digit3"&&Ue.handleScreenTap(.62,.5)))});window.addEventListener("keyup",n=>{(n.code||"")==="Space"&&Ue.onInsertUp()});Gp(()=>{_d=!0,Ue.onInsertUp(),yo(),it.setPaused(!0),Ue.flushSave(!0)},()=>{_d=!1,Ro=performance.now(),it.setPaused(!1),$c||xo()});var Ro=performance.now(),xd=0,yd=Ro,k0=60,Eo={calls:0,triangles:0,coins:0,pitCoins:0,fps:60,dpr:1.5},ca=null,W0=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("debug")==="1";if(W0){let n=document.createElement("div");n.id="global-debug-bar",n.style.cssText="position:fixed;top:64px;left:10px;z-index:50;display:flex;flex-direction:column;gap:6px;padding:7px 10px;border-radius:10px;background:rgba(12,14,20,0.88);border:1px solid rgba(226,196,120,0.4);color:#8ee7ff;font:12px monospace;",ca=document.createElement("div"),ca.id="global-debug-stats",ca.textContent="Loading stats...";let e=document.createElement("div");e.style.cssText="display:flex;flex-wrap:wrap;gap:4px;";let t=[{id:"btn-demo-spin",label:"Flip",kind:"spin"},{id:"btn-demo-mary",label:"Wheel",kind:"mary"},{id:"btn-demo-stack",label:"Stack",kind:"stack"},{id:"btn-demo-hats",label:"Hats",kind:"hats"},{id:"btn-demo-all",label:"Mega",kind:"allwin"}];for(let i of t){let s=document.createElement("button");s.id=i.id,s.textContent=i.label,s.style.cssText="padding:4px 7px;border-radius:6px;border:1px solid #80d8ff;background:#1a2b4c;color:#fff;cursor:pointer;font-size:11px;",s.addEventListener("click",()=>Ue.triggerMiniGame(i.kind)),e.appendChild(s)}n.appendChild(ca),n.appendChild(e),document.body.appendChild(n),window.__THREE_GAME_TEST_HOOKS__={getMetrics(){return{...Eo,platform:ts(),balance:Math.floor(Ue.state.balance),totalWon:Math.floor(Ue.state.totalWon),jp1:Math.floor(Ue.state.jp1),jp2:Math.floor(Ue.state.jp2),jp3:Math.floor(Ue.state.jp3),allPool:Math.floor(Ue.state.allPool),pendingSpins:Ue.state.pendingSpins,rewardRainQueue:Ue.state.rewardRainQueue,wiperLocked:Ue.state.wiperLocked,showSupplyModal:Ue.state.showSupplyModal,showRankModal:Ue.state.showRankModal,showSettingsModal:Ue.state.showSettingsModal,showRules:Ue.state.showRules,audioStatus:it.getStatus(),miniMode:Ue.state.miniGame.mode,viewport:{...xi,winW:bn.width,winH:bn.height}}},triggerInsert(){Ue.onInsertTap()},toggleMute(){Ue.toggleMute()},openSupplyModal(){Ue.openSupplyModal()},closeSupplyModal(){Ue.closeSupplyModal()},openRankModal(){Ue.openRankModal()},closeRankModal(){Ue.closeRankModal()},openSettingsModal(){Ue.openSettingsModal()},closeSettingsModal(){Ue.closeSettingsModal()},openRulesModal(){Ue.openRulesModal()},closeRulesModal(){Ue.closeRulesModal()},triggerMiniGame(i){Ue.triggerMiniGame(i)},claimRewardedAd(){return Ue.claimRewardedAd()}}}function V0(n){if(requestAnimationFrame(V0),Zc())return;(window.innerWidth!==bn.width||window.innerHeight!==bn.height)&&Md();let e=Math.min(.05,Math.max(.001,(n-Ro)/1e3));Ro=n,Ue.update(e);let t=Sd.step(e,Ue.state.bonusCardX,Ue.state.leftWiperAngle,Ue.state.rightWiperAngle);Zs.pusher.setOffset(t.pushOffset),Zs.syncPlayfield3D(Ue.state),G0.render(Ue.state);let i=xi.x,s=bn.height-xi.y-xi.height,a=xi.width,r=xi.height;if(Zt.info.reset(),Zt.setScissorTest(!1),Zt.setViewport(0,0,bn.width,bn.height),Zt.setClearColor(0,0),Zt.clear(!0,!0,!0),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render(Zs.bgScene,z0),Zs.updateMirrors(Zt,_r,Co),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.clearDepth(),Zt.toneMapping=Fs,Zt.toneMappingExposure=1.12,Zt.render(_r,Co),Zt.clearDepth(),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render(Zs.fgScene,z0),Ue.state.splashTimer<=0&&xi.y>2&&(Ao.update(xi,bn,Ue.state,n),Ao.render(Zt,xi,bn)),bn.height-xi.y-xi.height>1&&Ao.renderBottomPlinth(Zt,xi,bn),Zt.setScissorTest(!1),xd++,n-yd>=500&&(k0=Math.round(xd*1e3/(n-yd)),xd=0,yd=n,Eo={fps:k0,calls:Zt.info.render.calls,triangles:Zt.info.render.triangles,coins:t.activeCount,pitCoins:t.pitVisualCount,dpr:Zt.getPixelRatio()},W0&&ca)){let o=ts();ca.textContent=`[${o.label}] FPS ${Eo.fps} \xB7 DC ${Eo.calls} \xB7 Coins ${Eo.coins} \xB7 Bal ${Math.floor(Ue.state.balance)} \xB7 Aim ${Ue.state.wiperLocked?"LOCK":"SWING"}`}}requestAnimationFrame(V0)});MM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
