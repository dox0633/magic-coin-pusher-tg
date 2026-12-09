(()=>{var ni=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var tm=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function nm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function im(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=Da("canvas");return n.style.display="block",n}function wu(...n){let e="THREE."+n.shift();Hr?Hr("log",e,...n):console.log(e,...n)}function Zf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function wt(...n){n=Zf(n);let e="THREE."+n.shift();if(Hr)Hr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Rt(...n){n=Zf(n);let e="THREE."+n.shift();if(Hr)Hr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function sr(...n){let e=n.join(" ");e in Ud||(Ud[e]=!0,wt(...n))}function Kf(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}function mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function Eu(n,e){return(n%e+e)%e}function sm(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function rm(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function am(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function om(n,e=1){return e-Math.abs(Eu(n,e*2)-e)}function lm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function hm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function um(n,e){return n+Math.random()*(e-n)}function dm(n){return n*(.5-Math.random())}function fm(n){n!==void 0&&(Bd=n);let e=Bd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pm(n){return n*Aa}function mm(n){return n*Gr}function gm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Au(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ym(n,e,t,i,s){let a=Math.cos,r=Math.sin,o=a(t/2),l=r(t/2),c=a((e+i)/2),u=r((e+i)/2),d=a((e-i)/2),f=r((e-i)/2),g=a((i-e)/2),y=r((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*y,l*g,o*c);break;case"YXY":n.set(l*g,o*u,l*y,o*c);break;case"ZYZ":n.set(l*y,l*g,o*u,o*c);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ru(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jf(n,e){if(e.constructor===Float32Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qf(n,e){if(e.constructor===Float32Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function _m(){let n={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===cn&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===cn&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ar]:{primaries:e,whitePoint:i,transfer:La,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:i,transfer:cn,toXYZ:kd,fromXYZ:zd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),n}function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function bh(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Nh(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){tr.fromArray(n,a);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Fm(n,e,t,i,s,a,r,o){let l;if(e.side===si?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===Wi,o),l===null)return null;rl.copy(o),rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(rl);return c<t.near||c>t.far?null:{distance:c,point:rl.clone(),object:n}}function al(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,tl),n.getVertexPosition(l,nl),n.getVertexPosition(c,il);let u=Fm(n,e,t,i,tl,nl,il,Jd);if(u){let d=new Q;As.getBarycoord(Jd,tl,nl,il,d),s&&(u.uv=As.getInterpolatedAttribute(s,o,l,c,d,new Xe)),a&&(u.uv1=As.getInterpolatedAttribute(a,o,l,c,d,new Xe)),r&&(u.normal=As.getInterpolatedAttribute(r,o,l,c,d,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Q,materialIndex:0};As.getNormal(tl,nl,il,f.normal),u.face=f,u.barycoord=d}return u}function Cu(){let n=0,e=0,t=0,i=0;function s(a,r,o,l){n=a,e=o,t=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,c){s(r,o,c*(o-a),c*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,c,u,d){let f=(r-a)/c-(o-a)/(c+u)+(o-r)/u,g=(o-r)/u-(l-r)/(u+d)+(l-o)/d;f*=u,g*=u,s(r,o,f,g)},calc:function(a){let r=a*a,o=r*a;return n+e*a+t*r+i*o}}}function sf(n,e,t,i,s){let a=(i-e)*.5,r=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+r)*l+(-3*t+3*i-2*a-r)*o+a*n+t}function Om(n,e){let t=1-n;return t*t*e}function km(n,e){return 2*(1-n)*n*e}function zm(n,e){return n*n*e}function Ca(n,e,t,i){return Om(n,e)+km(n,t)+zm(n,i)}function Hm(n,e){let t=1-n;return t*t*t*e}function Gm(n,e){let t=1-n;return 3*t*t*n*e}function Wm(n,e){return 3*(1-n)*n*n*e}function Vm(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return Hm(n,e)+Gm(n,t)+Wm(n,i)+Vm(n,s)}function Xm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,a=tp(n,0,s,t,!0),r=[];if(!a||a.next===a.prev)return r;let o,l,c;if(i&&(a=Km(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<s;f+=t){let g=n[f],y=n[f+1];g<o&&(o=g),y<l&&(l=y),g>u&&(u=g),y>d&&(d=y)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return $a(a,r,t,o,l,c,0),r}function tp(n,e,t,i,s){let a;if(s===og(n,e,t,i)>0)for(let r=e;r<t;r+=i)a=rf(r/i|0,n[r],n[r+1],a);else for(let r=t-i;r>=e;r-=i)a=rf(r/i|0,n[r],n[r+1],a);return a&&Yr(a,a.next)&&(Za(a),a=a.next),a}function lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Yr(t,t.next)||vn(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function $a(n,e,t,i,s,a,r){if(!n)return;!r&&a&&tg(n,i,s,a);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(a?$m(n,i,s,a):Ym(n)){e.push(l.i,n.i,c.i),Za(n),n=c.next,o=c.next;continue}if(n=c,n===o){r?r===1?(n=qm(lr(n),e),$a(n,e,t,i,s,a,2)):r===2&&Zm(n,e,t,i,s,a):$a(lr(n),e,t,i,s,a,1);break}}}function Ym(n){let e=n.prev,t=n,i=n.next;if(vn(e,t,i)>=0)return!1;let s=e.x,a=t.x,r=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(s,a,r),d=Math.min(o,l,c),f=Math.max(s,a,r),g=Math.max(o,l,c),y=i.next;for(;y!==e;){if(y.x>=u&&y.x<=f&&y.y>=d&&y.y<=g&&Ea(s,o,a,l,r,c,y.x,y.y)&&vn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function $m(n,e,t,i){let s=n.prev,a=n,r=n.next;if(vn(s,a,r)>=0)return!1;let o=s.x,l=a.x,c=r.x,u=s.y,d=a.y,f=r.y,g=Math.min(o,l,c),y=Math.min(u,d,f),h=Math.max(o,l,c),m=Math.max(u,d,f),_=Zh(g,y,e,t,i),C=Zh(h,m,e,t,i),M=n.prevZ,A=n.nextZ;for(;M&&M.z>=_&&A&&A.z<=C;){if(M.x>=g&&M.x<=h&&M.y>=y&&M.y<=m&&M!==s&&M!==r&&Ea(o,u,l,d,c,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0||(M=M.prevZ,A.x>=g&&A.x<=h&&A.y>=y&&A.y<=m&&A!==s&&A!==r&&Ea(o,u,l,d,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;M&&M.z>=_;){if(M.x>=g&&M.x<=h&&M.y>=y&&M.y<=m&&M!==s&&M!==r&&Ea(o,u,l,d,c,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;A&&A.z<=C;){if(A.x>=g&&A.x<=h&&A.y>=y&&A.y<=m&&A!==s&&A!==r&&Ea(o,u,l,d,c,f,A.x,A.y)&&vn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function qm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Yr(i,s)&&ip(i,t,t.next,s)&&qa(i,s)&&qa(s,i)&&(e.push(i.i,t.i,s.i),Za(t),Za(t.next),t=n=s),t=t.next}while(t!==n);return lr(t)}function Zm(n,e,t,i,s,a){let r=n;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&sg(r,o)){let l=sp(r,o);r=lr(r,r.next),l=lr(l,l.next),$a(r,e,t,i,s,a,0),$a(l,e,t,i,s,a,0);return}o=o.next}r=r.next}while(r!==n)}function Km(n,e,t,i){let s=[];for(let a=0,r=e.length;a<r;a++){let o=e[a]*i,l=a<r-1?e[a+1]*i:n.length,c=tp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ig(c))}s.sort(Jm);for(let a=0;a<s.length;a++)t=jm(s[a],t);return t}function Jm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function jm(n,e){let t=Qm(n,e);if(!t)return e;let i=sp(t,n);return lr(i,i.next),lr(t,t.next)}function Qm(n,e){let t=e,i=n.x,s=n.y,a=-1/0,r;if(Yr(n,t))return t;do{if(Yr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,r=t.x<t.next.x?t:t.next,d===i))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0;t=r;do{if(i>=t.x&&t.x>=l&&i!==t.x&&np(s<c?i:a,s,l,c,s<c?a:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);qa(t,n)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&eg(r,t)))&&(r=t,u=d)}t=t.next}while(t!==o);return r}function eg(n,e){return vn(n.prev,n,e.prev)<0&&vn(e.next,n,n.next)<0}function tg(n,e,t,i){let s=n;do s.z===0&&(s.z=Zh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ng(s)}function ng(n){let e,t=1;do{let i=n,s;n=null;let a=null;for(e=0;i;){e++;let r=i,o=0;for(let c=0;c<t&&(o++,r=r.nextZ,!!r);c++);let l=t;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||i.z<=r.z)?(s=i,i=i.nextZ,o--):(s=r,r=r.nextZ,l--),a?a.nextZ=s:n=s,s.prevZ=a,a=s;i=r}a.nextZ=null,t*=2}while(e>1);return n}function Zh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ig(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function np(n,e,t,i,s,a,r,o){return(s-r)*(e-o)>=(n-r)*(a-o)&&(n-r)*(i-o)>=(t-r)*(e-o)&&(t-r)*(a-o)>=(s-r)*(i-o)}function Ea(n,e,t,i,s,a,r,o){return!(n===r&&e===o)&&np(n,e,t,i,s,a,r,o)}function sg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!rg(n,e)&&(qa(n,e)&&qa(e,n)&&ag(n,e)&&(vn(n.prev,n,e.prev)||vn(n,e.prev,e))||Yr(n,e)&&vn(n.prev,n,n.next)>0&&vn(e.prev,e,e.next)>0)}function vn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Yr(n,e){return n.x===e.x&&n.y===e.y}function ip(n,e,t,i){let s=hl(vn(n,e,t)),a=hl(vn(n,e,i)),r=hl(vn(t,i,n)),o=hl(vn(t,i,e));return!!(s!==a&&r!==o||s===0&&cl(n,t,e)||a===0&&cl(n,i,e)||r===0&&cl(t,n,i)||o===0&&cl(t,e,i))}function cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function hl(n){return n>0?1:n<0?-1:0}function rg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ip(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function qa(n,e){return vn(n.prev,n,n.next)<0?vn(n,e,n.next)>=0&&vn(n,n.prev,e)>=0:vn(n,e,n.prev)<0||vn(n,n.next,e)<0}function ag(n,e){let t=n,i=!1,s=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sp(n,e){let t=Kh(n.i,n.x,n.y),i=Kh(e.i,e.x,e.y),s=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function rf(n,e,t,i){let s=Kh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Za(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function og(n,e,t,i){let s=0;for(let a=e,r=t-i;a<t;a+=i)s+=(n[r]-n[a])*(n[a+1]+n[r+1]),r=a;return s}function af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function of(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function cg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function hg(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(lf(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Kn(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function lf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ug(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Jt.workingColorSpace}function Fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ul(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function ap(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function pg(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function mg(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=ap(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=pg(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function cf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Du(n,e,t,i){let s=Tg(i);switch(t){case _u:return n*e;case nc:return n*e/s.components*s.byteLength;case ic:return n*e/s.components*s.byteLength;case Us:return n*e*2/s.components*s.byteLength;case sc:return n*e*2/s.components*s.byteLength;case Su:return n*e*3/s.components*s.byteLength;case Zn:return n*e*4/s.components*s.byteLength;case rc:return n*e*4/s.components*s.byteLength;case so:case ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ao:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(e,8)/2;case hc:case uc:case fc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dc:case lo:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case co:case Fc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tg(n){switch(n){case pi:case mu:return{byteLength:1,components:1};case na:case gu:case Xi:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case Vi:case Ql:case mi:return{byteLength:4,components:1};case xu:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var mf,nu,gf,no,xf,jr,Wi,si,wi,ur,Qr,Ni,iu,su,yf,dr,_f,Sf,Mf,vf,bf,Tf,wf,Ef,ru,au,Af,Rf,Cf,Pf,If,Lf,Df,Nf,Ff,gl,xl,yl,kr,_l,Sl,Ml,vl,ou,Uf,Bf,Wn,lu,cu,hu,Fs,uu,du,fu,pu,fr,ea,ta,Jl,Mi,Nn,rr,On,Of,io,Et,jl,Ei,pi,mu,gu,na,Ql,Vi,mi,Xi,ec,tc,pr,xu,yu,_u,Su,Zn,hs,ps,nc,ic,Us,sc,rc,so,ro,ao,oo,ac,oc,lc,cc,hc,uc,dc,fc,pc,lo,mc,gc,xc,yc,_c,Sc,Mc,vc,bc,Tc,wc,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Dc,Nc,co,Fc,Ia,bl,pl,Vh,Xh,Yh,$h,kf,Uc,zf,gi,kt,ar,La,cn,ml,Hf,Gf,Wf,Vf,Mu,Xf,Yf,vu,bu,$f,Tu,Li,zr,Ud,Hr,Jf,Ji,Xn,Bd,Aa,Gr,Ai,Nu,Xe,Di,Fu,Q,Mh,Od,Uu,It,vh,kd,zd,Jt,Tr,Tl,Sm,Wr,Mm,Th,Hn,Bu,dn,wl,qn,Na,El,Kl,jt,wr,Oi,vm,bm,vs,Xo,_i,Hd,Gd,Hi,Fa,Tm,Wd,Er,ss,Yo,Sa,wm,Em,Vd,Xd,Yd,$d,Am,Ar,wh,An,mn,Rm,Vr,ep,bs,$o,mt,Yn,Gi,ki,rs,Ah,as,Rr,Cr,qd,Rh,Ch,Ph,Ih,Lh,Dh,As,ji,os,zi,qo,Pr,Ir,Lr,Ts,ws,er,Ma,Zo,Ko,tr,Pn,Jo,Cm,$n,Ua,Ba,hn,Pm,va,Fh,Rs,Im,Ii,Uh,Dr,Si,ba,Bn,Gn,Bh,Lm,Dm,fi,Nm,Cs,ls,Oh,jo,Qo,Al,un,Zd,nr,el,Kd,tl,nl,il,kh,sl,Jd,rl,je,or,Oa,Nr,jd,ol,Qd,Um,Ta,wa,Ps,ir,Bm,ll,Is,ef,Rl,ka,rn,us,za,Ha,en,ii,Cl,vi,Xr,Pl,tf,nf,zh,Hh,Gh,Il,Ga,Ll,Wa,Dl,Va,Nl,Xa,qh,Fl,Ya,ds,Jh,Ki,cr,lg,Ka,Wt,Ja,$r,rp,dg,fg,bi,Ul,gn,hr,Bl,Ol,Ls,kl,zl,Hl,Gl,Ti,Ds,Wl,Vl,Xl,ja,Ns,Yl,$l,op,ql,qr,Qa,Wh,uf,df,eo,dl,fl,Zi,to,Es,ff,pf,Dn,jh,Zr,fs,Qh,Kr,Ur,Br,Jr,Zl,Iu,gg,Lu,xg,yg,_g,Sg,Mg,vg,bg,eu,_n,CM,Ou,tu,ku=ni(()=>{mf=0,nu=1,gf=2,no=1,xf=2,jr=3,Wi=0,si=1,wi=2,ur=0,Qr=1,Ni=2,iu=3,su=4,yf=5,dr=100,_f=101,Sf=102,Mf=103,vf=104,bf=200,Tf=201,wf=202,Ef=203,ru=204,au=205,Af=206,Rf=207,Cf=208,Pf=209,If=210,Lf=211,Df=212,Nf=213,Ff=214,gl=0,xl=1,yl=2,kr=3,_l=4,Sl=5,Ml=6,vl=7,ou=0,Uf=1,Bf=2,Wn=0,lu=1,cu=2,hu=3,Fs=4,uu=5,du=6,fu=7,pu=300,fr=301,ea=302,ta=303,Jl=304,Mi=1e3,Nn=1001,rr=1002,On=1003,Of=1004,io=1005,Et=1006,jl=1007,Ei=1008,pi=1009,mu=1010,gu=1011,na=1012,Ql=1013,Vi=1014,mi=1015,Xi=1016,ec=1017,tc=1018,pr=1020,xu=35902,yu=35899,_u=1021,Su=1022,Zn=1023,hs=1026,ps=1027,nc=1028,ic=1029,Us=1030,sc=1031,rc=1033,so=33776,ro=33777,ao=33778,oo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,dc=37496,fc=37488,pc=37489,lo=37490,mc=37491,gc=37808,xc=37809,yc=37810,_c=37811,Sc=37812,Mc=37813,vc=37814,bc=37815,Tc=37816,wc=37817,Ec=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Nc=36284,co=36285,Fc=36286,Ia=2300,bl=2301,pl=2302,Vh=2303,Xh=2400,Yh=2401,$h=2402,kf=3200,Uc=0,zf=1,gi="",kt="srgb",ar="srgb-linear",La="linear",cn="srgb",ml=7680,Hf=519,Gf=512,Wf=513,Vf=514,Mu=515,Xf=516,Yf=517,vu=518,bu=519,$f=35044,Tu="300 es",Li=2e3,zr=2001;Ud={},Hr=null;Jf={[gl]:gl,[yl]:Ml,[_l]:_l,[kr]:Sl,[xl]:xl,[Ml]:yl,[vl]:vl,[Sl]:kr},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bd=1234567,Aa=Math.PI/180,Gr=180/Math.PI;Ai={DEG2RAD:Aa,RAD2DEG:Gr,generateUUID:mr,clamp:Yt,euclideanModulo:Eu,mapLinear:sm,inverseLerp:rm,lerp:Ra,damp:am,pingpong:om,smoothstep:lm,smootherstep:cm,randInt:hm,randFloat:um,randFloatSpread:dm,seededRandom:fm,degToRad:pm,radToDeg:mm,isPowerOfTwo:gm,ceilPowerOfTwo:xm,floorPowerOfTwo:Au,setQuaternionFromProperEuler:ym,normalize:Qf,denormalize:jf},Nu=class Nu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nu.prototype.isVector2=!0;Xe=Nu,Di=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=a[r+0],g=a[r+1],y=a[r+2],h=a[r+3];if(d!==h||l!==f||c!==g||u!==y){let m=l*f+c*g+u*y+d*h;m<0&&(f=-f,g=-g,y=-y,h=-h,m=-m);let _=1-o;if(m<.9995){let C=Math.acos(m),M=Math.sin(C);_=Math.sin(_*C)/M,o=Math.sin(o*C)/M,l=l*_+f*o,c=c*_+g*o,u=u*_+y*o,d=d*_+h*o}else{l=l*_+f*o,c=c*_+g*o,u=u*_+y*o,d=d*_+h*o;let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=a[r],f=a[r+1],g=a[r+2],y=a[r+3];return e[t]=o*y+u*d+l*g-c*f,e[t+1]=l*y+u*f+c*d-o*g,e[t+2]=c*y+u*g+o*f-l*d,e[t+3]=u*y-o*d-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(a/2),f=l(i/2),g=l(s/2),y=l(a/2);switch(r){case"XYZ":this._x=f*u*d+c*g*y,this._y=c*g*d-f*u*y,this._z=c*u*y+f*g*d,this._w=c*u*d-f*g*y;break;case"YXZ":this._x=f*u*d+c*g*y,this._y=c*g*d-f*u*y,this._z=c*u*y-f*g*d,this._w=c*u*d+f*g*y;break;case"ZXY":this._x=f*u*d-c*g*y,this._y=c*g*d+f*u*y,this._z=c*u*y+f*g*d,this._w=c*u*d-f*g*y;break;case"ZYX":this._x=f*u*d-c*g*y,this._y=c*g*d+f*u*y,this._z=c*u*y-f*g*d,this._w=c*u*d+f*g*y;break;case"YZX":this._x=f*u*d+c*g*y,this._y=c*g*d+f*u*y,this._z=c*u*y-f*g*d,this._w=c*u*d-f*g*y;break;case"XZY":this._x=f*u*d-c*g*y,this._y=c*g*d-f*u*y,this._z=c*u*y+f*g*d,this._w=c*u*d+f*g*y;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(a-c)*g,this._z=(r-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(u-l)/g,this._x=.25*g,this._y=(s+r)/g,this._z=(a+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(a-c)/g,this._x=(s+r)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(r-s)/g,this._x=(a+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Fu=class Fu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Od.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Od.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),d=2*(a*i-r*t);return this.x=t+l*c+r*d-o*u,this.y=i+l*u+o*c-a*d,this.z=s+l*d+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Fu.prototype.isVector3=!0;Q=Fu,Mh=new Q,Od=new Di,Uu=class Uu{constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],g=i[5],y=i[8],h=s[0],m=s[3],_=s[6],C=s[1],M=s[4],A=s[7],L=s[2],D=s[5],S=s[8];return a[0]=r*h+o*C+l*L,a[3]=r*m+o*M+l*D,a[6]=r*_+o*A+l*S,a[1]=c*h+u*C+d*L,a[4]=c*m+u*M+d*D,a[7]=c*_+u*A+d*S,a[2]=f*h+g*C+y*L,a[5]=f*m+g*M+y*D,a[8]=f*_+g*A+y*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*r-o*c,f=o*l-u*a,g=c*a-r*l,y=t*d+i*f+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/y;return e[0]=d*h,e[1]=(s*c-u*i)*h,e[2]=(o*i-s*r)*h,e[3]=f*h,e[4]=(u*t-s*l)*h,e[5]=(s*a-o*t)*h,e[6]=g*h,e[7]=(i*l-c*t)*h,e[8]=(r*t-i*a)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uu.prototype.isMatrix3=!0;It=Uu,vh=new It,kd=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zd=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt=_m();Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Da("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=cs(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(bh(s[r].image)):a.push(bh(s[r]))}else a=bh(s);i.url=a}return t||(e.images[this.uuid]=i),i}};Mm=0,Th=new Q,Hn=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Nn,s=Nn,a=Et,r=Ei,o=Zn,l=pi,c=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=mr(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Th).x}get height(){return this.source.getSize(Th).y}get depth(){return this.source.getSize(Th).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){wt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case rr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case rr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=pu;Hn.DEFAULT_ANISOTROPY=1;Bu=class Bu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],g=l[5],y=l[9],h=l[2],m=l[6],_=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-h)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+h)<.1&&Math.abs(y+m)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,A=(g+1)/2,L=(_+1)/2,D=(u+f)/4,S=(d+h)/4,E=(y+m)/4;return M>A&&M>L?M<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(M),s=D/i,a=S/i):A>L?A<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(A),i=D/s,a=E/s):L<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(L),i=S/a,s=E/a),this.set(i,s,a,t),this}let C=Math.sqrt((m-y)*(m-y)+(d-h)*(d-h)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(m-y)/C,this.y=(d-h)/C,this.z=(f-u)/C,this.w=Math.acos((c+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Yt(this.x,e.x,t.x),this.y=Yt(this.y,e.y,t.y),this.z=Yt(this.z,e.z,t.z),this.w=Yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Yt(this.x,e,t),this.y=Yt(this.y,e,t),this.z=Yt(this.z,e,t),this.w=Yt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bu.prototype.isVector4=!0;dn=Bu,wl=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Hn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Na=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},El=class extends Hn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Kl=class Kl{constructor(e,t,i,s,a,r,o,l,c,u,d,f,g,y,h,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,d,f,g,y,h,m)}set(e,t,i,s,a,r,o,l,c,u,d,f,g,y,h,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=a,_[5]=r,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=f,_[3]=g,_[7]=y,_[11]=h,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),a=1/wr.setFromMatrixColumn(e,1).length(),r=1/wr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let f=r*u,g=r*d,y=o*u,h=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=g+y*c,t[5]=f-h*c,t[9]=-o*l,t[2]=h-f*c,t[6]=y+g*c,t[10]=r*l}else if(e.order==="YXZ"){let f=l*u,g=l*d,y=c*u,h=c*d;t[0]=f+h*o,t[4]=y*o-g,t[8]=r*c,t[1]=r*d,t[5]=r*u,t[9]=-o,t[2]=g*o-y,t[6]=h+f*o,t[10]=r*l}else if(e.order==="ZXY"){let f=l*u,g=l*d,y=c*u,h=c*d;t[0]=f-h*o,t[4]=-r*d,t[8]=y+g*o,t[1]=g+y*o,t[5]=r*u,t[9]=h-f*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let f=r*u,g=r*d,y=o*u,h=o*d;t[0]=l*u,t[4]=y*c-g,t[8]=f*c+h,t[1]=l*d,t[5]=h*c+f,t[9]=g*c-y,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let f=r*l,g=r*c,y=o*l,h=o*c;t[0]=l*u,t[4]=h-f*d,t[8]=y*d+g,t[1]=d,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*d+y,t[10]=f-h*d}else if(e.order==="XZY"){let f=r*l,g=r*c,y=o*l,h=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+h,t[5]=r*u,t[9]=g*d-y,t[2]=y*d-g,t[6]=o*u,t[10]=h*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,bm)}lookAt(e,t,i){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),vs.crossVectors(i,_i),vs.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),vs.crossVectors(i,_i)),vs.normalize(),Xo.crossVectors(_i,vs),s[0]=vs.x,s[4]=Xo.x,s[8]=_i.x,s[1]=vs.y,s[5]=Xo.y,s[9]=_i.y,s[2]=vs.z,s[6]=Xo.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],g=i[13],y=i[2],h=i[6],m=i[10],_=i[14],C=i[3],M=i[7],A=i[11],L=i[15],D=s[0],S=s[4],E=s[8],k=s[12],O=s[1],B=s[5],U=s[9],V=s[13],N=s[2],Z=s[6],ee=s[10],q=s[14],xe=s[3],oe=s[7],ye=s[11],Me=s[15];return a[0]=r*D+o*O+l*N+c*xe,a[4]=r*S+o*B+l*Z+c*oe,a[8]=r*E+o*U+l*ee+c*ye,a[12]=r*k+o*V+l*q+c*Me,a[1]=u*D+d*O+f*N+g*xe,a[5]=u*S+d*B+f*Z+g*oe,a[9]=u*E+d*U+f*ee+g*ye,a[13]=u*k+d*V+f*q+g*Me,a[2]=y*D+h*O+m*N+_*xe,a[6]=y*S+h*B+m*Z+_*oe,a[10]=y*E+h*U+m*ee+_*ye,a[14]=y*k+h*V+m*q+_*Me,a[3]=C*D+M*O+A*N+L*xe,a[7]=C*S+M*B+A*Z+L*oe,a[11]=C*E+M*U+A*ee+L*ye,a[15]=C*k+M*V+A*q+L*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],g=e[14],y=e[3],h=e[7],m=e[11],_=e[15],C=l*g-c*f,M=o*g-c*d,A=o*f-l*d,L=r*g-c*u,D=r*f-l*u,S=r*d-o*u;return t*(h*C-m*M+_*A)-i*(y*C-m*L+_*D)+s*(y*M-h*L+_*S)-a*(y*A-h*D+m*S)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],g=e[11],y=e[12],h=e[13],m=e[14],_=e[15],C=t*o-i*r,M=t*l-s*r,A=t*c-a*r,L=i*l-s*o,D=i*c-a*o,S=s*c-a*l,E=u*h-d*y,k=u*m-f*y,O=u*_-g*y,B=d*m-f*h,U=d*_-g*h,V=f*_-g*m,N=C*V-M*U+A*B+L*O-D*k+S*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/N;return e[0]=(o*V-l*U+c*B)*Z,e[1]=(s*U-i*V-a*B)*Z,e[2]=(h*S-m*D+_*L)*Z,e[3]=(f*D-d*S-g*L)*Z,e[4]=(l*O-r*V-c*k)*Z,e[5]=(t*V-s*O+a*k)*Z,e[6]=(m*A-y*S-_*M)*Z,e[7]=(u*S-f*A+g*M)*Z,e[8]=(r*U-o*O+c*E)*Z,e[9]=(i*O-t*U-a*E)*Z,e[10]=(y*D-h*A+_*C)*Z,e[11]=(d*A-u*D-g*C)*Z,e[12]=(o*k-r*B-l*E)*Z,e[13]=(t*B-i*k+s*E)*Z,e[14]=(h*M-y*L-m*C)*Z,e[15]=(u*L-d*M+f*C)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,d=o+o,f=a*c,g=a*u,y=a*d,h=r*u,m=r*d,_=o*d,C=l*c,M=l*u,A=l*d,L=i.x,D=i.y,S=i.z;return s[0]=(1-(h+_))*L,s[1]=(g+A)*L,s[2]=(y-M)*L,s[3]=0,s[4]=(g-A)*D,s[5]=(1-(f+_))*D,s[6]=(m+C)*D,s[7]=0,s[8]=(y+M)*S,s[9]=(m-C)*S,s[10]=(1-(f+h))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Oi.copy(this);let c=1/r,u=1/o,d=1/l;return Oi.elements[0]*=c,Oi.elements[1]*=c,Oi.elements[2]*=c,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,t.setFromRotationMatrix(Oi),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=Li,l=!1){let c=this.elements,u=2*a/(t-e),d=2*a/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),y,h;if(l)y=a/(r-a),h=r*a/(r-a);else if(o===Li)y=-(r+a)/(r-a),h=-2*r*a/(r-a);else if(o===zr)y=-r/(r-a),h=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=Li,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),y,h;if(l)y=1/(r-a),h=r/(r-a);else if(o===Li)y=-2/(r-a),h=-(r+a)/(r-a);else if(o===zr)y=-1/(r-a),h=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=y,c[14]=h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Kl.prototype.isMatrix4=!0;jt=Kl,wr=new Q,Oi=new jt,vm=new Q(0,0,0),bm=new Q(1,1,1),vs=new Q,Xo=new Q,_i=new Q,Hd=new jt,Gd=new Di,Hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,g),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";Fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,Wd=new Q,Er=new Di,ss=new jt,Yo=new Q,Sa=new Q,wm=new Q,Em=new Di,Vd=new Q(1,0,0),Xd=new Q(0,1,0),Yd=new Q(0,0,1),$d={type:"added"},Am={type:"removed"},Ar={type:"childadded",child:null},wh={type:"childremoved",child:null},An=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new Hi,i=new Di,s=new Q(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new It}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Vd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(Yd,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(Yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yo.copy(e):Yo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Sa,Yo,this.up):ss.lookAt(Yo,Sa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(ss),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),g=r(e.animations),y=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=s,i;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new Q(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;mn=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let h of e.hand.values()){let m=t.getJointPose(h,i),_=this._getHandJoint(c,h);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,y=.005;c.inputState.pinching&&f>g+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},$o={h:0,s:0,l:0};mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Jt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Jt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Jt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Jt.workingColorSpace){if(e=Eu(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Eh(r,a,e+1/3),this.g=Eh(r,a,e),this.b=Eh(r,a,e-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function i(a){a!==void 0&&parseFloat(a)<1&&wt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:wt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);wt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):wt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return Jt.workingToColorSpace(Yn.copy(this),e),Math.round(Yt(Yn.r*255,0,255))*65536+Math.round(Yt(Yn.g*255,0,255))*256+Math.round(Yt(Yn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Jt.workingColorSpace){Jt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,a=Yn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let d=r-o;switch(c=u<=.5?d/(r+o):d/(2-r-o),r){case i:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-i)/d+2;break;case a:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Jt.workingColorSpace){return Jt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=kt){Jt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL($o);let i=Ra(bs.h,$o.h,t),s=Ra(bs.s,$o.s,t),a=Ra(bs.l,$o.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new mt;mt.NAMES=ep;Gi=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ki=new Q,rs=new Q,Ah=new Q,as=new Q,Rr=new Q,Cr=new Q,qd=new Q,Rh=new Q,Ch=new Q,Ph=new Q,Ih=new dn,Lh=new dn,Dh=new dn,As=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ki.subVectors(e,t),s.cross(ki);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ki.subVectors(s,t),rs.subVectors(i,t),Ah.subVectors(e,t);let r=ki.dot(ki),o=ki.dot(rs),l=ki.dot(Ah),c=rs.dot(rs),u=rs.dot(Ah),d=r*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,g=(c*l-o*u)*f,y=(r*u-o*l)*f;return a.set(1-g-y,y,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,as)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,as.x),l.addScaledVector(r,as.y),l.addScaledVector(o,as.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Ih.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ih.fromBufferAttribute(e,t),Lh.fromBufferAttribute(e,i),Dh.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ih,a.x),r.addScaledVector(Lh,a.y),r.addScaledVector(Dh,a.z),r}static isFrontFacing(e,t,i,s){return ki.subVectors(i,t),rs.subVectors(e,t),ki.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),ki.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;Rr.subVectors(s,i),Cr.subVectors(a,i),Rh.subVectors(e,i);let l=Rr.dot(Rh),c=Cr.dot(Rh);if(l<=0&&c<=0)return t.copy(i);Ch.subVectors(e,s);let u=Rr.dot(Ch),d=Cr.dot(Ch);if(u>=0&&d<=u)return t.copy(s);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(i).addScaledVector(Rr,r);Ph.subVectors(e,a);let g=Rr.dot(Ph),y=Cr.dot(Ph);if(y>=0&&g<=y)return t.copy(a);let h=g*c-l*y;if(h<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Cr,o);let m=u*y-g*d;if(m<=0&&d-u>=0&&g-y>=0)return qd.subVectors(a,s),o=(d-u)/(d-u+(g-y)),t.copy(s).addScaledVector(qd,o);let _=1/(m+h+f);return r=h*_,o=f*_,t.copy(i).addScaledVector(Rr,r).addScaledVector(Cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,zi):zi.fromBufferAttribute(a,r),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Zo.subVectors(this.max,Ma),Pr.subVectors(e.a,Ma),Ir.subVectors(e.b,Ma),Lr.subVectors(e.c,Ma),Ts.subVectors(Ir,Pr),ws.subVectors(Lr,Ir),er.subVectors(Pr,Lr);let t=[0,-Ts.z,Ts.y,0,-ws.z,ws.y,0,-er.z,er.y,Ts.z,0,-Ts.x,ws.z,0,-ws.x,er.z,0,-er.x,-Ts.y,Ts.x,0,-ws.y,ws.x,0,-er.y,er.x,0];return!Nh(t,Pr,Ir,Lr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Nh(t,Pr,Ir,Lr,Zo))?!1:(Ko.crossVectors(Ts,ws),t=[Ko.x,Ko.y,Ko.z],Nh(t,Pr,Ir,Lr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(os),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},os=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],zi=new Q,qo=new ji,Pr=new Q,Ir=new Q,Lr=new Q,Ts=new Q,ws=new Q,er=new Q,Ma=new Q,Zo=new Q,Ko=new Q,tr=new Q;Pn=new Q,Jo=new Xe,Cm=0,$n=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$f,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jo.fromBufferAttribute(this,t),Jo.applyMatrix3(e),this.setXY(t,Jo.x,Jo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):jf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}},Ua=class extends $n{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ba=class extends $n{constructor(e,t,i){super(new Uint32Array(e),t,i)}},hn=class extends $n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Pm=new ji,va=new Q,Fh=new Q,Rs=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Pm.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Fh)),this.expandByPoint(va.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Im=0,Ii=new jt,Uh=new An,Dr=new Q,Si=new ji,ba=new ji,Bn=new Q,Gn=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nm(e)?Ba:Ua)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new It().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Uh.lookAt(e),Uh.updateMatrix(),this.applyMatrix4(Uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new hn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];Si.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Bn.addVectors(Si.min,ba.min),Si.expandByPoint(Bn),Bn.addVectors(Si.max,ba.max),Si.expandByPoint(Bn)):(Si.expandByPoint(ba.min),Si.expandByPoint(ba.max))}Si.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)Bn.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(Bn));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),Bn.add(Dr)),s=Math.max(s,i.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new $n(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)o[k]=new Q,l[k]=new Q;let u=new Q,d=new Q,f=new Q,g=new Xe,y=new Xe,h=new Xe,m=new Q,_=new Q;function C(k,O,B){c[k]=c[O]=c[B]=1,u.fromBufferAttribute(i,k),d.fromBufferAttribute(i,O),f.fromBufferAttribute(i,B),g.fromBufferAttribute(a,k),y.fromBufferAttribute(a,O),h.fromBufferAttribute(a,B),d.sub(u),f.sub(u),y.sub(g),h.sub(g);let U=1/(y.x*h.y-h.x*y.y);isFinite(U)&&(m.copy(d).multiplyScalar(h.y).addScaledVector(f,-y.y).multiplyScalar(U),_.copy(f).multiplyScalar(y.x).addScaledVector(d,-h.x).multiplyScalar(U),o[k].add(m),o[O].add(m),o[B].add(m),l[k].add(_),l[O].add(_),l[B].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let k=0,O=M.length;k<O;++k){let B=M[k],U=B.start,V=B.count;for(let N=U,Z=U+V;N<Z;N+=3)C(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let A=new Q,L=new Q,D=new Q,S=new Q;function E(k){D.fromBufferAttribute(s,k),S.copy(D);let O=o[k];A.copy(O),A.sub(D.multiplyScalar(D.dot(O))).normalize(),L.crossVectors(S,O);let U=L.dot(l[k])<0?-1:1;r.setXYZW(k,A.x,A.y,A.z,U)}for(let k=0,O=i.count;k<O;++k)c[k]&&E(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new Q,a=new Q,r=new Q,o=new Q,l=new Q,c=new Q,u=new Q,d=new Q;if(e)for(let f=0,g=e.count;f<g;f+=3){let y=e.getX(f+0),h=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,h),r.fromBufferAttribute(t,m),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,h),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(h,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,a),d.subVectors(s,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u),g=0,y=0;for(let h=0,m=l.length;h<m;h++){o.isInterleavedBufferAttribute?g=l[h]*o.data.stride+o.offset:g=l[h]*u;for(let _=0;_<u;_++)f[y++]=c[g++]}return new $n(f,u,d)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],d=a[c];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bh=new Q,Lm=new Q,Dm=new It,fi=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bh.subVectors(i,t).cross(Lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bh),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Dm.getNormalMatrix(e),s=this.coplanarPoint(Bh).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nm=0,Cs=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Qr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=au,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){wt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){wt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ls=new Q,Oh=new Q,jo=new Q,Qo=new Q,Al=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Oh.copy(e).add(t).multiplyScalar(.5),jo.copy(t).sub(e).normalize(),Qo.copy(this.origin).sub(Oh);let a=e.distanceTo(t)*.5,r=-this.direction.dot(jo),o=Qo.dot(this.direction),l=-Qo.dot(jo),c=Qo.lengthSq(),u=Math.abs(1-r*r),d,f,g,y;if(u>0)if(d=r*l-o,f=r*o-l,y=a*u,d>=0)if(f>=-y)if(f<=y){let h=1/u;d*=h,f*=h,g=d*(d+r*f+2*o)+f*(r*d+f+2*l)+c}else f=a,d=Math.max(0,-(r*f+o)),g=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(r*f+o)),g=-d*d+f*(f+2*l)+c;else f<=-y?(d=Math.max(0,-(-r*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),g=-d*d+f*(f+2*l)+c):f<=y?(d=0,f=Math.min(Math.max(-a,-l),a),g=f*(f+2*l)+c):(d=Math.max(0,-(r*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),g=-d*d+f*(f+2*l)+c);else f=r>0?-a:a,d=Math.max(0,-(r*f+o)),g=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oh).addScaledVector(jo,f),g}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),s=ls.dot(ls)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-r.x,f=e.y-r.y,g=e.z-r.z,y=t.x-r.x,h=t.y-r.y,m=t.z-r.z,_=i.x-r.x,C=i.y-r.y,M=i.z-r.z,A=Math.abs(l),L=Math.abs(c),D=Math.abs(u),S,E,k,O,B,U,V,N,Z,ee,q,xe;if(A>=L&&A>=D?(k=l,U=d,Z=y,xe=_,l>=0?(S=c,E=u,O=f,B=g,V=h,N=m,ee=C,q=M):(S=u,E=c,O=g,B=f,V=m,N=h,ee=M,q=C)):L>=D?(k=c,U=f,Z=h,xe=C,c>=0?(S=u,E=l,O=g,B=d,V=m,N=y,ee=M,q=_):(S=l,E=u,O=d,B=g,V=y,N=m,ee=_,q=M)):(k=u,U=g,Z=m,xe=M,u>=0?(S=l,E=c,O=d,B=f,V=y,N=h,ee=_,q=C):(S=c,E=l,O=f,B=d,V=h,N=y,ee=C,q=_)),k===0)return null;let oe=S/k,ye=E/k,Me=1/k,Le=O-oe*U,it=B-ye*U,ge=V-oe*Z,Ce=N-ye*Z,Be=ee-oe*xe,He=q-ye*xe,Ee=Be*Ce-He*ge,Ye=Le*He-it*Be,Lt=ge*it-Ce*Le;if(s){if(Ee<0||Ye<0||Lt<0)return null}else if((Ee<0||Ye<0||Lt<0)&&(Ee>0||Ye>0||Lt>0))return null;let et=Ee+Ye+Lt;if(et===0)return null;let St=Me*(Ee*U+Ye*Z+Lt*xe);return(et>0?St<0:St>0)?null:this.at(St/et,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zd=new jt,nr=new Al,el=new Rs,Kd=new Q,tl=new Q,nl=new Q,il=new Q,kh=new Q,sl=new Q,Jd=new Q,rl=new Q,je=class extends An{constructor(e=new Gn,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(a&&o){sl.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=o[l],d=a[l];u!==0&&(kh.fromBufferAttribute(d,e),r?sl.addScaledVector(kh,u):sl.addScaledVector(kh.sub(t),u))}t.add(sl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(a),nr.copy(e.ray).recast(e.near),!(el.containsPoint(nr.origin)===!1&&(nr.intersectSphere(el,Kd)===null||nr.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Zd.copy(a).invert(),nr.copy(e.ray).applyMatrix4(Zd),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,g=a.drawRange;if(o!==null)if(Array.isArray(r))for(let y=0,h=f.length;y<h;y++){let m=f[y],_=r[m.materialIndex],C=Math.max(m.start,g.start),M=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let A=C,L=M;A<L;A+=3){let D=o.getX(A),S=o.getX(A+1),E=o.getX(A+2);s=al(this,_,e,i,c,u,d,D,S,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),h=Math.min(o.count,g.start+g.count);for(let m=y,_=h;m<_;m+=3){let C=o.getX(m),M=o.getX(m+1),A=o.getX(m+2);s=al(this,r,e,i,c,u,d,C,M,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let y=0,h=f.length;y<h;y++){let m=f[y],_=r[m.materialIndex],C=Math.max(m.start,g.start),M=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let A=C,L=M;A<L;A+=3){let D=A,S=A+1,E=A+2;s=al(this,_,e,i,c,u,d,D,S,E),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,g.start),h=Math.min(l.count,g.start+g.count);for(let m=y,_=h;m<_;m+=3){let C=m,M=m+1,A=m+2;s=al(this,r,e,i,c,u,d,C,M,A),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};or=class extends Hn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=On,u=On,d,f){super(null,r,o,l,c,u,s,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Oa=class extends $n{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new jt,jd=new jt,ol=[],Qd=new ji,Um=new jt,Ta=new je,wa=new Rs,Ps=class extends je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),Qd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Qd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Nr),wa.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Nr),jd.multiplyMatrices(i,Nr),Ta.matrixWorld=jd,Ta.raycast(e,ol);for(let r=0,o=ol.length;r<o;r++){let l=ol[r];l.instanceId=a,l.object=this,t.push(l)}ol.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,nc,mi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new Rs,Bm=new Xe(.5,.5),ll=new Q,Is=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,a=new fi,r=new fi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],g=a[7],y=a[8],h=a[9],m=a[10],_=a[11],C=a[12],M=a[13],A=a[14],L=a[15];if(s[0].setComponents(c-r,g-u,_-y,L-C).normalize(),s[1].setComponents(c+r,g+u,_+y,L+C).normalize(),s[2].setComponents(c+o,g+d,_+h,L+M).normalize(),s[3].setComponents(c-o,g-d,_-h,L-M).normalize(),i)s[4].setComponents(l,f,m,A).normalize(),s[5].setComponents(c-l,g-f,_-m,L-A).normalize();else if(s[4].setComponents(c-l,g-f,_-m,L-A).normalize(),t===Li)s[5].setComponents(c+l,g+f,_+m,L+A).normalize();else if(t===zr)s[5].setComponents(l,f,m,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=Bm.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ll.x=s.normal.x>0?e.max.x:e.min.x,ll.y=s.normal.y>0?e.max.y:e.min.y,ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new jt,Rl=class n{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];ef.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Is),i[s].setFromProjectionMatrix(ef,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Is),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},ka=class extends Hn{constructor(e=[],t=fr,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Hn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends Hn{constructor(e,t,i=Vi,s,a,r,o=On,l=On,c,u=hs,d=1){if(u!==hs&&u!==ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends us{constructor(e,t=Vi,i=fr,s,a,r=On,o=On,l,c=hs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ha=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},en=class n extends Gn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=0,g=0;y("z","y","x",-1,-1,i,t,e,r,a,0),y("z","y","x",1,-1,i,t,-e,r,a,1),y("x","z","y",1,1,e,i,t,s,r,2),y("x","z","y",1,-1,e,i,-t,s,r,3),y("x","y","z",1,-1,e,t,i,s,a,4),y("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new hn(c,3)),this.setAttribute("normal",new hn(u,3)),this.setAttribute("uv",new hn(d,2));function y(h,m,_,C,M,A,L,D,S,E,k){let O=A/S,B=L/E,U=A/2,V=L/2,N=D/2,Z=S+1,ee=E+1,q=0,xe=0,oe=new Q;for(let ye=0;ye<ee;ye++){let Me=ye*B-V;for(let Le=0;Le<Z;Le++){let it=Le*O-U;oe[h]=it*C,oe[m]=Me*M,oe[_]=N,c.push(oe.x,oe.y,oe.z),oe[h]=0,oe[m]=0,oe[_]=D>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(Le/S),d.push(1-ye/E),q+=1}}for(let ye=0;ye<E;ye++)for(let Me=0;Me<S;Me++){let Le=f+Me+Z*ye,it=f+Me+Z*(ye+1),ge=f+(Me+1)+Z*(ye+1),Ce=f+(Me+1)+Z*ye;l.push(Le,it,Ce),l.push(it,ge,Ce),xe+=6}o.addGroup(g,xe,k),g+=xe,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ii=class n extends Gn{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],d=[],f=[],g=[],y=0,h=[],m=i/2,_=0;C(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new hn(d,3)),this.setAttribute("normal",new hn(f,3)),this.setAttribute("uv",new hn(g,2));function C(){let A=new Q,L=new Q,D=0,S=(t-e)/i;for(let E=0;E<=a;E++){let k=[],O=E/a,B=O*(t-e)+e;for(let U=0;U<=s;U++){let V=U/s,N=V*l+o,Z=Math.sin(N),ee=Math.cos(N);L.x=B*Z,L.y=-O*i+m,L.z=B*ee,d.push(L.x,L.y,L.z),A.set(Z,S,ee).normalize(),f.push(A.x,A.y,A.z),g.push(V,1-O),k.push(y++)}h.push(k)}for(let E=0;E<s;E++)for(let k=0;k<a;k++){let O=h[k][E],B=h[k+1][E],U=h[k+1][E+1],V=h[k][E+1];(e>0||k!==0)&&(u.push(O,B,V),D+=3),(t>0||k!==a-1)&&(u.push(B,U,V),D+=3)}c.addGroup(_,D,0),_+=D}function M(A){let L=y,D=new Xe,S=new Q,E=0,k=A===!0?e:t,O=A===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*O,0),f.push(0,O,0),g.push(.5,.5),y++;let B=y;for(let U=0;U<=s;U++){let N=U/s*l+o,Z=Math.cos(N),ee=Math.sin(N);S.x=k*ee,S.y=m*O,S.z=k*Z,d.push(S.x,S.y,S.z),f.push(0,O,0),D.x=Z*.5+.5,D.y=ee*.5*O+.5,g.push(D.x,D.y),y++}for(let U=0;U<s;U++){let V=L+U,N=B+U;A===!0?u.push(N,N+1,V):u.push(N+1,N,V),E+=3}c.addGroup(_,E,A===!0?1:2),_+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class n extends Gn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let a=[],r=[];o(s),c(i),u(),this.setAttribute("position",new hn(a,3)),this.setAttribute("normal",new hn(a.slice(),3)),this.setAttribute("uv",new hn(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let M=new Q,A=new Q,L=new Q;for(let D=0;D<t.length;D+=3)g(t[D+0],M),g(t[D+1],A),g(t[D+2],L),l(M,A,L,C)}function l(C,M,A,L){let D=L+1,S=[];for(let E=0;E<=D;E++){S[E]=[];let k=C.clone().lerp(A,E/D),O=M.clone().lerp(A,E/D),B=D-E;for(let U=0;U<=B;U++)U===0&&E===D?S[E][U]=k:S[E][U]=k.clone().lerp(O,U/B)}for(let E=0;E<D;E++)for(let k=0;k<2*(D-E)-1;k++){let O=Math.floor(k/2);k%2===0?(f(S[E][O+1]),f(S[E+1][O]),f(S[E][O])):(f(S[E][O+1]),f(S[E+1][O+1]),f(S[E+1][O]))}}function c(C){let M=new Q;for(let A=0;A<a.length;A+=3)M.x=a[A+0],M.y=a[A+1],M.z=a[A+2],M.normalize().multiplyScalar(C),a[A+0]=M.x,a[A+1]=M.y,a[A+2]=M.z}function u(){let C=new Q;for(let M=0;M<a.length;M+=3){C.x=a[M+0],C.y=a[M+1],C.z=a[M+2];let A=m(C)/2/Math.PI+.5,L=_(C)/Math.PI+.5;r.push(A,1-L)}y(),d()}function d(){for(let C=0;C<r.length;C+=6){let M=r[C+0],A=r[C+2],L=r[C+4],D=Math.max(M,A,L),S=Math.min(M,A,L);D>.9&&S<.1&&(M<.2&&(r[C+0]+=1),A<.2&&(r[C+2]+=1),L<.2&&(r[C+4]+=1))}}function f(C){a.push(C.x,C.y,C.z)}function g(C,M){let A=C*3;M.x=e[A+0],M.y=e[A+1],M.z=e[A+2]}function y(){let C=new Q,M=new Q,A=new Q,L=new Q,D=new Xe,S=new Xe,E=new Xe;for(let k=0,O=0;k<a.length;k+=9,O+=6){C.set(a[k+0],a[k+1],a[k+2]),M.set(a[k+3],a[k+4],a[k+5]),A.set(a[k+6],a[k+7],a[k+8]),D.set(r[O+0],r[O+1]),S.set(r[O+2],r[O+3]),E.set(r[O+4],r[O+5]),L.copy(C).add(M).add(A).divideScalar(3);let B=m(L);h(D,O+0,C,B),h(S,O+2,M,B),h(E,O+4,A,B)}}function h(C,M,A,L){L<0&&C.x===1&&(r[M]=C.x-1),A.x===0&&A.z===0&&(r[M]=L/2/Math.PI+.5)}function m(C){return Math.atan2(C.z,-C.x)}function _(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){wt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),a=0;t.push(0);for(let r=1;r<=e;r++)i=this.getPoint(r/e),a+=i.distanceTo(s),t.push(a),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,a=i.length,r;t?r=t:r=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-r,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===r)return s/(a-1);let u=i[s],f=i[s+1]-u,g=(r-u)/f;return(s+g)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let r=this.getPoint(s),o=this.getPoint(a),l=t||(r.isVector2?new Xe:new Q);return l.copy(o).sub(r).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Q,s=[],a=[],r=[],o=new Q,l=new jt;for(let g=0;g<=e;g++){let y=g/e;s[g]=this.getTangentAt(y,new Q)}a[0]=new Q,r[0]=new Q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),a[0].crossVectors(s[0],o),r[0].crossVectors(s[0],a[0]);for(let g=1;g<=e;g++){if(a[g]=a[g-1].clone(),r[g]=r[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Yt(s[g-1].dot(s[g]),-1,1));a[g].applyMatrix4(l.makeRotationAxis(o,y))}r[g].crossVectors(s[g],a[g])}if(t===!0){let g=Math.acos(Yt(a[0].dot(a[e]),-1,1));g/=e,s[0].dot(o.crossVectors(a[0],a[e]))>0&&(g=-g);for(let y=1;y<=e;y++)a[y].applyMatrix4(l.makeRotationAxis(s[y],g*y)),r[y].crossVectors(s[y],a[y])}return{tangents:s,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends vi{constructor(e=0,t=0,i=1,s=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Xe){let i=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(r?a=0:a=s),this.aClockwise===!0&&!r&&(a===s?a=-s:a=a-s);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*u-g*d+this.aX,c=f*d+g*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pl=class extends Xr{constructor(e,t,i,s,a,r){super(e,t,i,i,s,a,r),this.isArcCurve=!0,this.type="ArcCurve"}};tf=new Q,nf=new Q,zh=new Cu,Hh=new Cu,Gh=new Cu,Il=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Q){let i=t,s=this.points,a=s.length,r=(a-(this.closed?0:1))*e,o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%a]:(nf.subVectors(s[0],s[1]).add(s[0]),c=nf);let d=s[o%a],f=s[(o+1)%a];if(this.closed||o+2<a?u=s[(o+2)%a]:(tf.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=tf),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),g),h=Math.pow(d.distanceToSquared(f),g),m=Math.pow(f.distanceToSquared(u),g);h<1e-4&&(h=1),y<1e-4&&(y=h),m<1e-4&&(m=h),zh.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,y,h,m),Hh.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,y,h,m),Gh.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,y,h,m)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Hh.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Gh.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(zh.calc(l),Hh.calc(l),Gh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ga=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe,s=new Xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Pa(e,s.x,a.x,r.x,o.x),Pa(e,s.y,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends vi{constructor(e=new Q,t=new Q,i=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Pa(e,s.x,a.x,r.x,o.x),Pa(e,s.y,a.y,r.y,o.y),Pa(e,s.z,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends vi{constructor(e=new Xe,t=new Xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Xe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends vi{constructor(e=new Q,t=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Va=class extends vi{constructor(e=new Xe,t=new Xe,i=new Xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Xe){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ca(e,s.x,a.x,r.x),Ca(e,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends vi{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,s=this.v0,a=this.v1,r=this.v2;return i.set(Ca(e,s.x,a.x,r.x),Ca(e,s.y,a.y,r.y),Ca(e,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Xe){let i=t,s=this.points,a=(s.length-1)*e,r=Math.floor(a),o=a-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return i.set(sf(o,l.x,c.x,u.x,d.x),sf(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Xe().fromArray(s))}return this}},qh=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Il,CubicBezierCurve:Ga,CubicBezierCurve3:Ll,EllipseCurve:Xr,LineCurve:Wa,LineCurve3:Dl,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Nl,SplineCurve:Xa}),Fl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=i){let r=s[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,a=this.curves;s<a.length;s++){let r=a[s],o=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new qh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ya=class extends Fl{constructor(e){super(),this.type="Path",this.currentPoint=new Xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new Xe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let a=new Va(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s));return this.curves.push(a),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,a,r){let o=new Ga(this.currentPoint.clone(),new Xe(e,t),new Xe(i,s),new Xe(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Xa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,a,r){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,a,r),this}absarc(e,t,i,s,a,r){return this.absellipse(e,t,i,i,s,a,r),this}ellipse(e,t,i,s,a,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,a,r,o,l),this}absellipse(e,t,i,s,a,r,o,l){let c=new Xr(e,t,i,s,a,r,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ds=class extends Ya{constructor(e){super(e),this.uuid=mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ya().fromJSON(s))}return this}};Jh=class{static triangulate(e,t,i=2){return Xm(e,t,i)}},Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,a=0;a<t;s=a++)i+=e[s].x*e[a].y-e[a].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],a=[];af(e),of(i,e);let r=e.length;t.forEach(af);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,of(i,t[l]);let o=Jh.triangulate(i,s);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};cr=class n extends Gn{constructor(e=new ds([new Xe(.5,.5),new Xe(-.5,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];r(c)}this.setAttribute("position",new hn(s,3)),this.setAttribute("uv",new hn(a,2)),this.computeVertexNormals();function r(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:g-.1,h=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:lg,M,A=!1,L,D,S,E;if(_){M=_.getSpacedPoints(u),A=!0,f=!1;let ve=_.isCatmullRomCurve3?_.closed:!1;L=_.computeFrenetFrames(u,ve),D=new Q,S=new Q,E=new Q}f||(m=0,g=0,y=0,h=0);let k=o.extractPoints(c),O=k.shape,B=k.holes;if(!Ki.isClockWise(O)){O=O.reverse();for(let ve=0,ke=B.length;ve<ke;ve++){let Ae=B[ve];Ki.isClockWise(Ae)&&(B[ve]=Ae.reverse())}}function V(ve){let Ae=10000000000000001e-36,We=ve[0];for(let Ge=1;Ge<=ve.length;Ge++){let Mt=Ge%ve.length,Qe=ve[Mt],yt=Qe.x-We.x,vt=Qe.y-We.y,Dt=yt*yt+vt*vt,$=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(We.x),Math.abs(We.y)),$t=Ae*$*$;if(Dt<=$t){ve.splice(Mt,1),Ge--;continue}We=Qe}}V(O),B.forEach(V);let N=B.length,Z=O;for(let ve=0;ve<N;ve++){let ke=B[ve];O=O.concat(ke)}function ee(ve,ke,Ae){return ke||Rt("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(ke,Ae)}let q=O.length;function xe(ve,ke,Ae){let We,Ge,Mt,Qe=ve.x-ke.x,yt=ve.y-ke.y,vt=Ae.x-ve.x,Dt=Ae.y-ve.y,$=Qe*Qe+yt*yt,$t=Qe*Dt-yt*vt;if(Math.abs($t)>Number.EPSILON){let gt=Math.sqrt($),Nt=Math.sqrt(vt*vt+Dt*Dt),p=ke.x-yt/gt,H=ke.y+Qe/gt,K=Ae.x-Dt/Nt,ce=Ae.y+vt/Nt,b=((K-p)*Dt-(ce-H)*vt)/(Qe*Dt-yt*vt);We=p+Qe*b-ve.x,Ge=H+yt*b-ve.y;let x=We*We+Ge*Ge;if(x<=2)return new Xe(We,Ge);Mt=Math.sqrt(x/2)}else{let gt=!1;Qe>Number.EPSILON?vt>Number.EPSILON&&(gt=!0):Qe<-Number.EPSILON?vt<-Number.EPSILON&&(gt=!0):Math.sign(yt)===Math.sign(Dt)&&(gt=!0),gt?(We=-yt,Ge=Qe,Mt=Math.sqrt($)):(We=Qe,Ge=yt,Mt=Math.sqrt($/2))}return new Xe(We/Mt,Ge/Mt)}let oe=[];for(let ve=0,ke=Z.length,Ae=ke-1,We=ve+1;ve<ke;ve++,Ae++,We++)Ae===ke&&(Ae=0),We===ke&&(We=0),oe[ve]=xe(Z[ve],Z[Ae],Z[We]);let ye=[],Me,Le=oe.concat();for(let ve=0,ke=N;ve<ke;ve++){let Ae=B[ve];Me=[];for(let We=0,Ge=Ae.length,Mt=Ge-1,Qe=We+1;We<Ge;We++,Mt++,Qe++)Mt===Ge&&(Mt=0),Qe===Ge&&(Qe=0),Me[We]=xe(Ae[We],Ae[Mt],Ae[Qe]);ye.push(Me),Le=Le.concat(Me)}let it;if(m===0)it=Ki.triangulateShape(Z,B);else{let ve=[],ke=[];for(let Ae=0;Ae<m;Ae++){let We=Ae/m,Ge=g*Math.cos(We*Math.PI/2),Mt=y*Math.sin(We*Math.PI/2)+h;for(let Qe=0,yt=Z.length;Qe<yt;Qe++){let vt=ee(Z[Qe],oe[Qe],Mt);Ye(vt.x,vt.y,-Ge),We===0&&ve.push(vt)}for(let Qe=0,yt=N;Qe<yt;Qe++){let vt=B[Qe];Me=ye[Qe];let Dt=[];for(let $=0,$t=vt.length;$<$t;$++){let gt=ee(vt[$],Me[$],Mt);Ye(gt.x,gt.y,-Ge),We===0&&Dt.push(gt)}We===0&&ke.push(Dt)}}it=Ki.triangulateShape(ve,ke)}let ge=it.length,Ce=y+h;for(let ve=0;ve<q;ve++){let ke=f?ee(O[ve],Le[ve],Ce):O[ve];A?(S.copy(L.normals[0]).multiplyScalar(ke.x),D.copy(L.binormals[0]).multiplyScalar(ke.y),E.copy(M[0]).add(S).add(D),Ye(E.x,E.y,E.z)):Ye(ke.x,ke.y,0)}for(let ve=1;ve<=u;ve++)for(let ke=0;ke<q;ke++){let Ae=f?ee(O[ke],Le[ke],Ce):O[ke];A?(S.copy(L.normals[ve]).multiplyScalar(Ae.x),D.copy(L.binormals[ve]).multiplyScalar(Ae.y),E.copy(M[ve]).add(S).add(D),Ye(E.x,E.y,E.z)):Ye(Ae.x,Ae.y,d/u*ve)}for(let ve=m-1;ve>=0;ve--){let ke=ve/m,Ae=g*Math.cos(ke*Math.PI/2),We=y*Math.sin(ke*Math.PI/2)+h;for(let Ge=0,Mt=Z.length;Ge<Mt;Ge++){let Qe=ee(Z[Ge],oe[Ge],We);Ye(Qe.x,Qe.y,d+Ae)}for(let Ge=0,Mt=B.length;Ge<Mt;Ge++){let Qe=B[Ge];Me=ye[Ge];for(let yt=0,vt=Qe.length;yt<vt;yt++){let Dt=ee(Qe[yt],Me[yt],We);A?Ye(Dt.x,Dt.y+M[u-1].y,M[u-1].x+Ae):Ye(Dt.x,Dt.y,d+Ae)}}}Be(),He();function Be(){let ve=s.length/3;if(f){let ke=0,Ae=q*ke;for(let We=0;We<ge;We++){let Ge=it[We];Lt(Ge[2]+Ae,Ge[1]+Ae,Ge[0]+Ae)}ke=u+m*2,Ae=q*ke;for(let We=0;We<ge;We++){let Ge=it[We];Lt(Ge[0]+Ae,Ge[1]+Ae,Ge[2]+Ae)}}else{for(let ke=0;ke<ge;ke++){let Ae=it[ke];Lt(Ae[2],Ae[1],Ae[0])}for(let ke=0;ke<ge;ke++){let Ae=it[ke];Lt(Ae[0]+q*u,Ae[1]+q*u,Ae[2]+q*u)}}i.addGroup(ve,s.length/3-ve,0)}function He(){let ve=s.length/3,ke=0;Ee(Z,ke),ke+=Z.length;for(let Ae=0,We=B.length;Ae<We;Ae++){let Ge=B[Ae];Ee(Ge,ke),ke+=Ge.length}i.addGroup(ve,s.length/3-ve,1)}function Ee(ve,ke){let Ae=ve.length;for(;--Ae>=0;){let We=Ae,Ge=Ae-1;Ge<0&&(Ge=ve.length-1);for(let Mt=0,Qe=u+m*2;Mt<Qe;Mt++){let yt=q*Mt,vt=q*(Mt+1),Dt=ke+We+yt,$=ke+Ge+yt,$t=ke+Ge+vt,gt=ke+We+vt;et(Dt,$,$t,gt)}}}function Ye(ve,ke,Ae){l.push(ve),l.push(ke),l.push(Ae)}function Lt(ve,ke,Ae){St(ve),St(ke),St(Ae);let We=s.length/3,Ge=C.generateTopUV(i,s,We-3,We-2,We-1);ct(Ge[0]),ct(Ge[1]),ct(Ge[2])}function et(ve,ke,Ae,We){St(ve),St(ke),St(We),St(ke),St(Ae),St(We);let Ge=s.length/3,Mt=C.generateSideWallUV(i,s,Ge-6,Ge-3,Ge-2,Ge-1);ct(Mt[0]),ct(Mt[1]),ct(Mt[3]),ct(Mt[1]),ct(Mt[2]),ct(Mt[3])}function St(ve){s.push(l[ve*3+0]),s.push(l[ve*3+1]),s.push(l[ve*3+2])}function ct(ve){a.push(ve.x),a.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return cg(t,i,e)}static fromJSON(e,t){let i=[];for(let a=0,r=e.shapes.length;a<r;a++){let o=t[e.shapes[a]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new qh[s.type]().fromJSON(s)),new n(i,e.options)}},lg={generateTopUV:function(n,e,t,i,s){let a=e[t*3],r=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Xe(a,r),new Xe(o,l),new Xe(c,u)]},generateSideWallUV:function(n,e,t,i,s,a){let r=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[s*3],g=e[s*3+1],y=e[s*3+2],h=e[a*3],m=e[a*3+1],_=e[a*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new Xe(r,1-l),new Xe(c,1-d),new Xe(f,1-y),new Xe(h,1-_)]:[new Xe(o,1-l),new Xe(u,1-d),new Xe(g,1-y),new Xe(m,1-_)]}};Ka=class n extends Cl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Wt=class n extends Gn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,f=t/l,g=[],y=[],h=[],m=[];for(let _=0;_<u;_++){let C=_*f-r;for(let M=0;M<c;M++){let A=M*d-a;y.push(A,-C,0),h.push(0,0,1),m.push(M/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let C=0;C<o;C++){let M=C+c*_,A=C+c*(_+1),L=C+1+c*(_+1),D=C+1+c*_;g.push(M,A,D),g.push(A,L,D)}this.setIndex(g),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(h,3)),this.setAttribute("uv",new hn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ja=class n extends Gn{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,f=(t-e)/s,g=new Q,y=new Xe;for(let h=0;h<=s;h++){for(let m=0;m<=i;m++){let _=a+m/i*r;g.x=d*Math.cos(_),g.y=d*Math.sin(_),l.push(g.x,g.y,g.z),c.push(0,0,1),y.x=(g.x/t+1)/2,y.y=(g.y/t+1)/2,u.push(y.x,y.y)}d+=f}for(let h=0;h<s;h++){let m=h*(i+1);for(let _=0;_<i;_++){let C=_+m,M=C,A=C+i+1,L=C+i+2,D=C+1;o.push(M,A,D),o.push(A,L,D)}}this.setIndex(o),this.setAttribute("position",new hn(l,3)),this.setAttribute("normal",new hn(c,3)),this.setAttribute("uv",new hn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$r=class n extends Gn{constructor(e=new ds([new Xe(0,.5),new Xe(-.5,-.5),new Xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],a=[],r=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new hn(s,3)),this.setAttribute("normal",new hn(a,3)),this.setAttribute("uv",new hn(r,2));function c(u){let d=s.length/3,f=u.extractPoints(t),g=f.shape,y=f.holes;Ki.isClockWise(g)===!1&&(g=g.reverse());for(let m=0,_=y.length;m<_;m++){let C=y[m];Ki.isClockWise(C)===!0&&(y[m]=C.reverse())}let h=Ki.triangulateShape(g,y);for(let m=0,_=y.length;m<_;m++){let C=y[m];g=g.concat(C)}for(let m=0,_=g.length;m<_;m++){let C=g[m];s.push(C.x,C.y,0),a.push(0,0,1),r.push(C.x,C.y)}for(let m=0,_=h.length;m<_;m++){let C=h[m],M=C[0]+d,A=C[1]+d,L=C[2]+d;i.push(M,A,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hg(t,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let r=t[e.shapes[s]];i.push(r)}return new n(i,e.curveSegments)}};rp={clone:gr,merge:Kn},dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=ug(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new mt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new It().fromArray(s.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ul=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends Cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hr=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bl=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ol=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Yh:a=e,o=2*t-i;break;case $h:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:r=e,l=2*i-t;break;case $h:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,y=(i-t)/(s-t),h=y*y,m=h*y,_=-f*m+2*f*h-f*y,C=(1+f)*m+(-1.5-2*f)*h+(-.5+f)*y+1,M=(-1-g)*m+(1.5+g)*h+.5*y,A=g*m-g*h;for(let L=0;L!==o;++L)a[L]=_*r[u+L]+C*r[c+L]+M*r[l+L]+A*r[d+L];return a}},zl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==o;++f)a[f]=r[c+f]*d+r[l+f]*u;return a}},Hl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Ls{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let y=(i-t)/(s-t),h=1-y;for(let m=0;m!==o;++m)a[m]=r[c+m]*h+r[l+m]*y;return a}let f=o*2,g=e-1;for(let y=0;y!==o;++y){let h=r[c+y],m=r[l+y],_=g*f+y*2,C=d[_],M=d[_+1],A=e*f+y*2,L=u[A],D=u[A+1],S=mg(i,t,C,L,s);a[y]=ap(S,h,M,D,m)}return a}};Ti=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),ul(e.settings)&&(i.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case bl:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case Vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;ul(this.settings)&&(cf(this.settings.inTangents,e),cf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;ul(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Rt("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Rt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){Rt("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&im(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Rt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pl,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,f=d-i,g=d+i;for(let y=0;y!==i;++y){let h=t[d+y];if(h!==t[f+y]||h!==t[g+y]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let d=o*i,f=r*i;for(let g=0;g!==i;++g)t[f+g]=t[d+g]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=bl;Ds=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ia;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;Wl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Wl.prototype.ValueTypeName="color";Vl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Vl.prototype.ValueTypeName="number";Xl=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Di.slerpFlat(a,0,r,c-o,r,c,l);return a}},ja=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;Ns=class extends Ti{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ia;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Yl=class extends Ti{constructor(e,t,i,s){super(e,t,i,s)}};Yl.prototype.ValueTypeName="vector";$l=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],y=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new $l,ql=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";qr=class extends An{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=class extends qr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wh=new jt,uf=new Q,df=new Q,eo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dl=new Q,fl=new Di,Zi=new Q,to=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,fl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(dl,fl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,fl,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new Q,ff=new Xe,pf=new Xe,Dn=class extends to{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,ff,pf),t.subVectors(pf,ff)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jh=class extends eo{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}},Zr=class extends qr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fs=class extends to{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qh=class extends eo{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new Qh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ur=-90,Br=1,Jr=class extends An{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Ur,Br,e,t);s.layers=this.layers,this.add(s);let a=new Dn(Ur,Br,e,t);a.layers=this.layers,this.add(a);let r=new Dn(Ur,Br,e,t);r.layers=this.layers,this.add(r);let o=new Dn(Ur,Br,e,t);o.layers=this.layers,this.add(o);let l=new Dn(Ur,Br,e,t);l.layers=this.layers,this.add(l);let c=new Dn(Ur,Br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let h=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=h,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,g),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Zl=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Iu="\\[\\]\\.:\\/",gg=new RegExp("["+Iu+"]","g"),Lu="[^"+Iu+"]",xg="[^"+Iu.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Lu),_g=/(WCOD+)?/.source.replace("WCOD",xg),Sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Mg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),vg=new RegExp("^"+yg+_g+Sg+Mg+"$"),bg=["material","materials","bones","map"],eu=class{constructor(e,t,i){let s=i||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_n=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gg,"")}static parseTrackName(e){let t=vg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);bg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;Rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=eu;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];CM=new Float32Array(1),Ou=class Ou{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Ou.prototype.isMatrix2=!0;tu=Ou;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Cp(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Eg(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((g,y)=>g.start-y.start);let f=0;for(let g=1;g<d.length;g++){let y=d[f],h=d[g];h.start<=y.start+y.count+1?y.count=Math.max(y.count,h.start+h.count-y.start):(++f,d[f]=h)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let h=d[g];n.bufferSubData(c,h.start*u.BYTES_PER_ELEMENT,u,h.start,h.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function o_(n,e,t,i,s,a){let r=new mt(0),o=s===!0?0:1,l,c,u=null,d=0,f=null;function g(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let A=C.backgroundBlurriness>0;M=e.get(M,A)}return M}function y(C){let M=!1,A=g(C);A===null?m(r,o):A&&A.isColor&&(m(A,1),M=!0);let L=n.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function h(C,M){let A=g(M);A&&A.isCubeTexture?(c===void 0&&(c=new je(new en(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:gr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,D,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Pp),c.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,(u!==A||d!==A.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new je(new Wt(2,2),new bi({name:"BackgroundMaterial",uniforms:gr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(A.colorSpace)!==cn,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function m(C,M){C.getRGB(Bc,Pu(n)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,M,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(C,M=1){r.set(C),o=M,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,m(r,o)},render:y,addToRenderList:h,dispose:_}}function l_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),a=s,r=!1;function o(B,U,V,N,Z){let ee=!1,q=d(B,N,V,U);a!==q&&(a=q,c(a.object)),ee=g(B,N,V,Z),ee&&y(B,N,V,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ee||r)&&(r=!1,A(B,U,V,N),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function d(B,U,V,N){let Z=N.wireframe===!0,ee=i[U.id];ee===void 0&&(ee={},i[U.id]=ee);let q=B.isInstancedMesh===!0?B.id:0,xe=ee[q];xe===void 0&&(xe={},ee[q]=xe);let oe=xe[V.id];oe===void 0&&(oe={},xe[V.id]=oe);let ye=oe[Z];return ye===void 0&&(ye=f(l()),oe[Z]=ye),ye}function f(B){let U=[],V=[],N=[];for(let Z=0;Z<t;Z++)U[Z]=0,V[Z]=0,N[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:N,object:B,attributes:{},index:null}}function g(B,U,V,N){let Z=a.attributes,ee=U.attributes,q=0,xe=V.getAttributes();for(let oe in xe)if(xe[oe].location>=0){let Me=Z[oe],Le=ee[oe];if(Le===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(Le=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(Le=B.instanceColor)),Me===void 0||Me.attribute!==Le||Le&&Me.data!==Le.data)return!0;q++}return a.attributesNum!==q||a.index!==N}function y(B,U,V,N){let Z={},ee=U.attributes,q=0,xe=V.getAttributes();for(let oe in xe)if(xe[oe].location>=0){let Me=ee[oe];Me===void 0&&(oe==="instanceMatrix"&&B.instanceMatrix&&(Me=B.instanceMatrix),oe==="instanceColor"&&B.instanceColor&&(Me=B.instanceColor));let Le={};Le.attribute=Me,Me&&Me.data&&(Le.data=Me.data),Z[oe]=Le,q++}a.attributes=Z,a.attributesNum=q,a.index=N}function h(){let B=a.newAttributes;for(let U=0,V=B.length;U<V;U++)B[U]=0}function m(B){_(B,0)}function _(B,U){let V=a.newAttributes,N=a.enabledAttributes,Z=a.attributeDivisors;V[B]=1,N[B]===0&&(n.enableVertexAttribArray(B),N[B]=1),Z[B]!==U&&(n.vertexAttribDivisor(B,U),Z[B]=U)}function C(){let B=a.newAttributes,U=a.enabledAttributes;for(let V=0,N=U.length;V<N;V++)U[V]!==B[V]&&(n.disableVertexAttribArray(V),U[V]=0)}function M(B,U,V,N,Z,ee,q){q===!0?n.vertexAttribIPointer(B,U,V,Z,ee):n.vertexAttribPointer(B,U,V,N,Z,ee)}function A(B,U,V,N){h();let Z=N.attributes,ee=V.getAttributes(),q=U.defaultAttributeValues;for(let xe in ee){let oe=ee[xe];if(oe.location>=0){let ye=Z[xe];if(ye===void 0&&(xe==="instanceMatrix"&&B.instanceMatrix&&(ye=B.instanceMatrix),xe==="instanceColor"&&B.instanceColor&&(ye=B.instanceColor)),ye!==void 0){let Me=ye.normalized,Le=ye.itemSize,it=e.get(ye);if(it===void 0)continue;let ge=it.buffer,Ce=it.type,Be=it.bytesPerElement,He=Ce===n.INT||Ce===n.UNSIGNED_INT||ye.gpuType===Ql;if(ye.isInterleavedBufferAttribute){let Ee=ye.data,Ye=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Lt=ye.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let et=0;et<oe.locationSize;et++)_(oe.location+et,Ee.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let et=0;et<oe.locationSize;et++)m(oe.location+et);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let et=0;et<oe.locationSize;et++)M(oe.location+et,Le/oe.locationSize,Ce,Me,Ye*Be,(Lt+Le/oe.locationSize*et)*Be,He)}else{if(ye.isInstancedBufferAttribute){for(let Ee=0;Ee<oe.locationSize;Ee++)_(oe.location+Ee,ye.meshPerAttribute);B.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ee=0;Ee<oe.locationSize;Ee++)m(oe.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,ge);for(let Ee=0;Ee<oe.locationSize;Ee++)M(oe.location+Ee,Le/oe.locationSize,Ce,Me,Le*Be,Le/oe.locationSize*Ee*Be,He)}}else if(q!==void 0){let Me=q[xe];if(Me!==void 0)switch(Me.length){case 2:n.vertexAttrib2fv(oe.location,Me);break;case 3:n.vertexAttrib3fv(oe.location,Me);break;case 4:n.vertexAttrib4fv(oe.location,Me);break;default:n.vertexAttrib1fv(oe.location,Me)}}}}C()}function L(){k();for(let B in i){let U=i[B];for(let V in U){let N=U[V];for(let Z in N){let ee=N[Z];for(let q in ee)u(ee[q].object),delete ee[q];delete N[Z]}}delete i[B]}}function D(B){if(i[B.id]===void 0)return;let U=i[B.id];for(let V in U){let N=U[V];for(let Z in N){let ee=N[Z];for(let q in ee)u(ee[q].object),delete ee[q];delete N[Z]}}delete i[B.id]}function S(B){for(let U in i){let V=i[U];for(let N in V){let Z=V[N];if(Z[B.id]===void 0)continue;let ee=Z[B.id];for(let q in ee)u(ee[q].object),delete ee[q];delete Z[B.id]}}}function E(B){for(let U in i){let V=i[U],N=B.isInstancedMesh===!0?B.id:0,Z=V[N];if(Z!==void 0){for(let ee in Z){let q=Z[ee];for(let xe in q)u(q[xe].object),delete q[xe];delete Z[ee]}delete V[N],Object.keys(V).length===0&&delete i[U]}}}function k(){O(),r=!0,a!==s&&(a=s,c(a.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:O,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:S,initAttributes:h,enableAttribute:m,disableUnusedAttributes:C}}function c_(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function h_(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(S){return!(S!==Zn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==pi&&S!==mi&&!E&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(wt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),D=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:y,maxTextureSize:h,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:A,maxSamples:L,samples:D}}function u_(n){let e=this,t=null,i=0,s=!1,a=!1,r=new fi,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||i!==0||s;return s=f,i=d.length,g},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,g){let y=d.clippingPlanes,h=d.clipIntersection,m=d.clipShadows,_=n.get(d);if(!s||y===null||y.length===0||a&&!m)a?u(null):c();else{let C=a?0:i,M=C*4,A=_.clippingState||null;l.value=A,A=u(y,f,M,g);for(let L=0;L!==M;++L)A[L]=t[L];_.clippingState=A,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,g,y){let h=d!==null?d.length:0,m=null;if(h!==0){if(m=l.value,y!==!0||m===null){let _=g+h*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<_)&&(m=new Float32Array(_));for(let M=0,A=g;M!==h;++M,A+=4)r.copy(d[M]).applyMatrix4(C,o),r.normal.toArray(m,A),m[A+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=h,e.numIntersection=0,m}}function cp(n,e,t){return new fo(n,{minFilter:Ei,generateMipmaps:e,type:Xi,colorSpace:ar,depthBuffer:t})}function po(n,e,t){return new bi({name:n,uniforms:e,vertexShader:Vt.cube_vert,fragmentShader:t,side:si,blending:ur,depthTest:!1,depthWrite:!1})}function x_(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function y_(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function __(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f_}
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
	`)}function hp(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function up(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function S_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?r(f):a(f)}function a(f){if(f&&f.isTexture){let g=f.mapping;if(g===ta||g===Jl)if(e.has(f)){let y=e.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let h=new fo(y.height);return h.fromEquirectangularTexture(n,f),e.set(f,h),f.addEventListener("dispose",c),o(h.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,y=g===ta||g===Jl,h=g===fr||g===ea;if(y||h){let m=t.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new sa(n)),m=y?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let C=f.image;return y&&C&&C.height>0||h&&C&&l(C)?(i===null&&(i=new sa(n)),m=y?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function o(f,g){return g===ta?f.mapping=fr:g===Jl&&(f.mapping=ea),f}function l(f){let g=0,y=6;for(let h=0;h<y;h++)f[h]!==void 0&&g++;return g===y}function c(f){let g=f.target;g.removeEventListener("dispose",c);let y=e.get(g);y!==void 0&&(e.delete(g),y.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function M_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&sr("WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],r.unregister(y);let h=a.get(y);h&&(e.remove(h),a.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,h){return s[h.id]!==void 0||(h.addEventListener("dispose",o),s[h.id]=new WeakRef(h),r.register(h,h.id,h),t.memory.geometries++),h}function u(y){let h=y.attributes;for(let m in h)e.update(h[m],n.ARRAY_BUFFER)}function d(y){let h=y.index,m=y.attributes.position,_=0;if(m===void 0)return;let C=h!==null?h.array.length:m.array.length/3-1,M=m.count>=65535?Ba:Ua,A=new M(Math.ceil(C/3)*6,1),L=A.array;if(h!==null){let S=h.array;_=h.version;for(let E=0,k=0;E<C;E+=3){let O=S[E+0],B=S[E+1],U=S[E+2];L[k++]=O,L[k++]=B,L[k++]=B,L[k++]=U,L[k++]=U,L[k++]=O}}else{_=m.version;for(let S=0,E=0;S<C;S+=3){let k=S+0,O=S+1,B=S+2;L[E++]=k,L[E++]=O,L[E++]=O,L[E++]=B,L[E++]=B,L[E++]=k}}A.version=_;let D=a.get(y);D&&e.remove(D),a.set(y,A)}function f(y){let h=a.get(y);if(h){let m=y.index;m!==null&&h.version<m.version&&d(y)}else d(y);return a.get(y)}function g(){for(let y in s){let h=s[y].deref();h!==void 0&&l(h)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function b_(n,e,t){let i;function s(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*r),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,a,d*r,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,g);let h=0;for(let m=0;m<g;m++)h+=f[m];t.update(h,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function T_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:Rt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w_(n,e,t){let i=new WeakMap,s=new dn;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let k=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,h=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],M=0;g===!0&&(M=1),y===!0&&(M=2),h===!0&&(M=3);let A=o.attributes.position.count*M,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let D=new Float32Array(A*L*4*d),S=new Na(D,A,L,d);S.type=mi,S.needsUpdate=!0;let E=M*4;for(let O=0;O<d;O++){let B=m[O],U=_[O],V=C[O],N=A*L*4*O;for(let Z=0;Z<B.count;Z++){let ee=Z*E;g===!0&&(s.fromBufferAttribute(B,Z),D[N+ee+0]=s.x,D[N+ee+1]=s.y,D[N+ee+2]=s.z,D[N+ee+3]=0),y===!0&&(s.fromBufferAttribute(U,Z),D[N+ee+4]=s.x,D[N+ee+5]=s.y,D[N+ee+6]=s.z,D[N+ee+7]=0),h===!0&&(s.fromBufferAttribute(V,Z),D[N+ee+8]=s.x,D[N+ee+9]=s.y,D[N+ee+10]=s.z,D[N+ee+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:S,size:new Xe(A,L)},i.set(o,f),o.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let g=0;for(let h=0;h<c.length;h++)g+=c[h];let y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function E_(n,e,t,i,s){let a=new WeakMap;function r(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;a.get(g)!==u&&(g.update(),a.set(g,u))}return f}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}function R_(n,e,t,i,s,a){let r=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Gn;u.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new hn([0,2,0,0,2,0],2));let d=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new je(u,d),g=new fs(-1,1,1,-1,0,1),y=null,h=null,m=!1,_,C=null,M=[],A=!1;this.setSize=function(L,D){r.setSize(L,D),o!==null&&o.setSize(L,D),l!==null&&l.setSize(L,D);for(let S=0;S<M.length;S++){let E=M[S];E.setSize&&E.setSize(L,D)}},this.setEffects=function(L){M=L,A=M.length>0&&M[0].isRenderPass===!0;let D=r.width,S=r.height;M.length>0&&o===null&&(o=new qn(D,S,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(D,S,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(k=>k.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new us(D,S),a===!0&&(c.format=ps,c.type=pr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let k=0;k<M.length;k++){let O=M[k];O.setSize&&O.setSize(D,S),E&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(L,D){if(m||L.toneMapping===Wn&&M.length===0)return!1;if(C=D,D!==null){let S=D.width,E=D.height;(r.width!==S||r.height!==E)&&this.setSize(S,E)}return A===!1&&L.setRenderTarget(r),_=L.toneMapping,L.toneMapping=Wn,!0},this.hasRenderPass=function(){return A},this.end=function(L,D){L.toneMapping=_,m=!0;let S=r,E=o;for(let k=0;k<M.length;k++){let O=M[k];O.enabled!==!1&&(O.render(L,E,S,D),O.needsSwap!==!1&&(S=E,E=E===o?l:o))}if(y!==L.outputColorSpace||h!==L.toneMapping){y=L.outputColorSpace,h=L.toneMapping,d.defines={},Jt.getTransfer(y)===cn&&(d.defines.SRGB_TRANSFER="");let k=A_[h];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=S.texture,L.setRenderTarget(C),L.render(f,g),C=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function ra(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=dp[s];if(a===void 0&&(a=new Float32Array(s),dp[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zc(n,e){let t=fp[e];t===void 0&&(t=new Int32Array(e),fp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function C_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;gp.set(i),n.uniformMatrix2fv(this.addr,!1,gp),Un(t,i)}}function N_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;mp.set(i),n.uniformMatrix3fv(this.addr,!1,mp),Un(t,i)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;pp.set(i),n.uniformMatrix4fv(this.addr,!1,pp),Un(t,i)}}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function Hc(n){return n.version===0&&(n.compareFunction=bu,n.needsUpdate=!0),n}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Hc(Np):a=Dp,t.setTexture2D(e||a,s)}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bp,s)}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hc(Fp):a=Op,t.setTextureCube(e||a,s)}function $_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Up,s)}function q_(n){switch(n){case 5126:return C_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return F_;case 5124:case 35670:return U_;case 35667:case 35671:return B_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return H_;case 36295:return G_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return $_}}function Z_(n,e){n.uniform1fv(this.addr,e)}function K_(n,e){let t=ra(e,this.size,2);n.uniform2fv(this.addr,t)}function J_(n,e){let t=ra(e,this.size,3);n.uniform3fv(this.addr,t)}function j_(n,e){let t=ra(e,this.size,4);n.uniform4fv(this.addr,t)}function Q_(n,e){let t=ra(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function eS(n,e){let t=ra(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tS(n,e){let t=ra(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nS(n,e){n.uniform1iv(this.addr,e)}function iS(n,e){n.uniform2iv(this.addr,e)}function sS(n,e){n.uniform3iv(this.addr,e)}function rS(n,e){n.uniform4iv(this.addr,e)}function aS(n,e){n.uniform1uiv(this.addr,e)}function oS(n,e){n.uniform2uiv(this.addr,e)}function lS(n,e){n.uniform3uiv(this.addr,e)}function cS(n,e){n.uniform4uiv(this.addr,e)}function hS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Hc(Np):r=Dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function uS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Bp,a[r])}function dS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hc(Fp):r=Op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function fS(n,e,t){let i=this.cache,s=e.length,a=zc(t,s);Fn(i,a)||(n.uniform1iv(this.addr,a),Un(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||Up,a[r])}function pS(n){switch(n){case 5126:return Z_;case 35664:return K_;case 35665:return J_;case 35666:return j_;case 35674:return Q_;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return sS;case 35669:case 35673:return rS;case 5125:return aS;case 36294:return oS;case 36295:return lS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return fS}}function xp(n,e){n.seq.push(e),n.map[e.id]=e}function mS(n,e,t){let i=n.name,s=i.length;for(zu.lastIndex=0;;){let a=zu.exec(i),r=zu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){xp(t,c===void 0?new Gu(o,n,e):new Wu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Vu(o),xp(t,d)),t=d}}}function yp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function yS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}function _S(n){Jt._getMatrix(_p,Jt.workingColorSpace,n);let e=`mat3( ${_p.elements.map(t=>t.toFixed(4))} )`;switch(Jt.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case cn:return[e,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+yS(n.getShaderSource(e),o)}else return a}function SS(n,e){let t=_S(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vS(n,e){let t=MS[e];return t===void 0?(wt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bS(){Jt.getLuminanceCoefficients(Oc);let n=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function wS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ES(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function uo(n){return n!==""}function Mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Xu(n){return n.replace(AS,RS)}function RS(n,e){let t=Vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xu(t)}function bp(n){return n.replace(CS,PS)}function PS(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Tp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function LS(n){return IS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function NS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":DS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function US(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":FS[n.combine]||"ENVMAP_BLENDING_NONE"}function BS(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=LS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=NS(t),d=US(t),f=TS(t),g=wS(a),y=s.createProgram(),h,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),h.length>0&&(h+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(h=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[Tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Vt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?vS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,SS("linearToOutputTexel",t.outputColorSpace),bS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),r=Xu(r),r=Mp(r,t),r=vp(r,t),o=Xu(o),o=Mp(o,t),o=vp(o,t),r=bp(r),o=bp(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,m=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let C=_+h+r,M=_+m+o,A=yp(s,s.VERTEX_SHADER,C),L=yp(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function D(O){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(y)||"",U=s.getShaderInfoLog(A)||"",V=s.getShaderInfoLog(L)||"",N=B.trim(),Z=U.trim(),ee=V.trim(),q=!0,xe=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,L);else{let oe=Sp(s,A,"vertex"),ye=Sp(s,L,"fragment");Rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+N+`
`+oe+`
`+ye)}else N!==""?wt("WebGLProgram: Program Info Log:",N):(Z===""||ee==="")&&(xe=!1);xe&&(O.diagnostics={runnable:q,programLog:N,vertexShader:{log:Z,prefix:h},fragmentShader:{log:ee,prefix:m}})}s.deleteShader(A),s.deleteShader(L),S=new ia(s,y),E=ES(s,y)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,gS)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xS++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=L,this}function kS(n){return n===Us||n===lo||n===co}function zS(n,e,t,i,s,a){let r=new Fa,o=new Yu,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function y(S,E,k,O,B,U){let V=O.fog,N=B.geometry,Z=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,ee=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,q=e.get(S.envMap||Z,ee),xe=f[S.type],oe=i.precision;S.precision!==null&&(oe=i.getMaxPrecision(S.precision),oe!==S.precision&&wt("WebGLProgram.getParameters:",S.precision,"not supported, using",oe,"instead."));let ye=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Me=ye!==void 0?ye.length:0,Le=0;N.morphAttributes.position!==void 0&&(Le=1),N.morphAttributes.normal!==void 0&&(Le=2),N.morphAttributes.color!==void 0&&(Le=3);let it,ge,Ce,Be;if(xe){let he=es[xe];it=he.vertexShader,ge=he.fragmentShader}else{it=S.vertexShader,ge=S.fragmentShader;let he=o.getVertexShaderStage(S),pe=o.getFragmentShaderStage(S);o.update(S,he,pe),Ce=he.id,Be=pe.id}let He=n.getRenderTarget(),Ee=n.state.buffers.depth.getReversed(),Ye=B.isInstancedMesh===!0,Lt=B.isBatchedMesh===!0,et=!!S.map,St=!!S.matcap,ct=!!q,ve=ct&&q.isPMREMTexture===!0,ke=!!S.aoMap,Ae=!!S.lightMap,We=!!S.bumpMap&&S.wireframe===!1,Ge=!!S.normalMap,Mt=!!S.displacementMap,Qe=!!S.emissiveMap,yt=!!S.metalnessMap,vt=!!S.roughnessMap,Dt=S.anisotropy>0,$=S.clearcoat>0,$t=S.diffuseRoughness>0,gt=S.dispersion>0,Nt=S.retroreflectivity>0,p=S.iridescence>0,H=S.sheen>0,K=S.transmission>0,ce=Dt&&!!S.anisotropyMap,b=$&&!!S.clearcoatMap,x=$&&!!S.clearcoatNormalMap,F=$&&!!S.clearcoatRoughnessMap,te=$t&&!!S.diffuseRoughnessMap,J=p&&!!S.iridescenceMap,ue=p&&!!S.iridescenceThicknessMap,w=H&&!!S.sheenColorMap,T=H&&!!S.sheenRoughnessMap,I=!!S.specularMap,z=!!S.specularColorMap,P=!!S.specularIntensityMap,G=K&&!!S.transmissionMap,W=K&&!!S.thicknessMap,se=!!S.gradientMap,Y=!!S.alphaMap,ie=S.alphaTest>0,le=!!S.alphaHash,Ne=!!S.extensions,de=Wn;S.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(de=n.toneMapping);let fe=ve?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Te={shaderID:xe,shaderType:S.type,shaderName:S.name,vertexShader:it,fragmentShader:ge,defines:S.defines,customVertexShaderID:Ce,customFragmentShaderID:Be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:oe,batching:Lt,batchingColor:Lt&&B._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&B.instanceColor!==null,instancingMorph:Ye&&B.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:St,envMap:ct,envMapMode:ct&&q.mapping,envMapPMREM:ve,envMapMaxLod:ve?fe.length-1:null,envMapSize:ve?fe[0].width:null,aoMap:ke,lightMap:Ae,bumpMap:We,normalMap:Ge,displacementMap:Mt,emissiveMap:Qe,normalMapObjectSpace:Ge&&S.normalMapType===zf,normalMapTangentSpace:Ge&&S.normalMapType===Uc,packedNormalMap:Ge&&S.normalMapType===Uc&&kS(S.normalMap.format),metalnessMap:yt,roughnessMap:vt,anisotropy:Dt,anisotropyMap:ce,clearcoat:$,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:$t,diffuseRoughnessMap:te,dispersion:gt,retroreflection:Nt,iridescence:p,iridescenceMap:J,iridescenceThicknessMap:ue,sheen:H,sheenColorMap:w,sheenRoughnessMap:T,specularMap:I,specularColorMap:z,specularIntensityMap:P,transmission:K,transmissionMap:G,thicknessMap:W,gradientMap:se,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:ie,alphaHash:le,combine:S.combine,mapUv:et&&g(S.map.channel),aoMapUv:ke&&g(S.aoMap.channel),lightMapUv:Ae&&g(S.lightMap.channel),bumpMapUv:We&&g(S.bumpMap.channel),normalMapUv:Ge&&g(S.normalMap.channel),displacementMapUv:Mt&&g(S.displacementMap.channel),emissiveMapUv:Qe&&g(S.emissiveMap.channel),metalnessMapUv:yt&&g(S.metalnessMap.channel),roughnessMapUv:vt&&g(S.roughnessMap.channel),anisotropyMapUv:ce&&g(S.anisotropyMap.channel),clearcoatMapUv:b&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&g(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(S.diffuseRoughnessMap.channel),iridescenceMapUv:J&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:w&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:T&&g(S.sheenRoughnessMap.channel),specularMapUv:I&&g(S.specularMap.channel),specularColorMapUv:z&&g(S.specularColorMap.channel),specularIntensityMapUv:P&&g(S.specularIntensityMap.channel),transmissionMapUv:G&&g(S.transmissionMap.channel),thicknessMapUv:W&&g(S.thicknessMap.channel),alphaMapUv:Y&&g(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ge||Dt),vertexNormals:!!N.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!N.attributes.uv&&(et||Y),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||N.attributes.normal===void 0&&Ge===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Le,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.filter(he=>he.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:de,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===cn,decodeVideoTextureEmissive:Qe&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===cn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wi,flipSided:S.side===si,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ne&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&S.extensions.multiDraw===!0||Lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function h(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)E.push(k),E.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(m(E,S),_(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function m(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapPMREM),S.push(E.envMapMaxLod),S.push(E.envMapSize),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.diffuseRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.numSunLights),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numSunLightShadows),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.numLightProbeGrids),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),S.push(r.mask)}function C(S){let E=f[S.type],k;if(E){let O=es[E];k=rp.clone(O.uniforms)}else k=S.uniforms;return k}function M(S,E){let k=u.get(E);return k!==void 0?++k.usedTimes:(k=new BS(n,E,S,s),c.push(k),u.set(E,k)),k}function A(S){if(--S.usedTimes===0){let E=c.indexOf(S);c[E]=c[c.length-1],c.pop(),u.delete(S.cacheKey),S.destroy()}}function L(S){o.remove(S)}function D(){o.dispose()}return{getParameters:y,getProgramCacheKey:h,getUniforms:C,acquireProgram:M,releaseProgram:A,releaseShaderCache:L,programs:c,dispose:D}}function HS(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function GS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ep(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,y,h,m,_){let C=n[e];return C===void 0?(C={id:f.id,object:f,geometry:g,material:y,materialVariant:r(f),groupOrder:h,renderOrder:f.renderOrder,z:m,group:_},n[e]=C):(C.id=f.id,C.object=f,C.geometry=g,C.material=y,C.materialVariant=r(f),C.groupOrder=h,C.renderOrder=f.renderOrder,C.z=m,C.group=_),e++,C}function l(f,g,y,h,m,_,C){C.reversedDepth===!0&&(m=-m);let M=o(f,g,y,h,m,_);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):t.push(M)}function c(f,g,y,h,m,_){let C=o(f,g,y,h,m,_);y.transmission>0?i.unshift(C):y.transparent===!0?s.unshift(C):t.unshift(C)}function u(f,g){t.length>1&&t.sort(f||GS),i.length>1&&i.sort(g||wp),s.length>1&&s.sort(g||wp)}function d(){for(let f=e,g=n.length;f<g;f++){let y=n[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:d,sort:u}}function WS(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new Ep,n.set(i,[r])):s>=a.length?(r=new Ep,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function VS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new mt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function XS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function $S(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qS(n){let e=new VS,t=XS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Q);let s=new Q,a=new jt,r=new jt;function o(c){let u=0,d=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let g=0,y=0,h=0,m=0,_=0,C=0,M=0,A=0,L=0,D=0,S=0,E=0,k=0,O=0;c.sort($S);for(let U=0,V=c.length;U<V;U++){let N=c[U],Z=N.color,ee=N.intensity,q=N.distance,xe=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Us?xe=N.shadow.map.texture:xe=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=Z.r*ee,d+=Z.g*ee,f+=Z.b*ee;else if(N.isLightProbe){for(let oe=0;oe<9;oe++)i.probe[oe].addScaledVector(N.sh.coefficients[oe],ee);O++}else if(N.isSunLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ye=N.shadow,Me=t.get(N);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize.copy(ye.mapSize).multiply(ye.getFrameExtents()),i.sunShadow[y]=Me,i.sunShadowMap[y]=xe;let Le=ye.getViewportCount();for(let it=0;it<Le;it++)i.sunShadowMatrix[h+it]=ye.getMatrix(it),i.sunShadowCascade[h+it]=ye._cascadeData[it];h+=Le,y++}i.sun[g]=oe,g++}else if(N.isDirectionalLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ye=N.shadow,Me=t.get(N);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,i.directionalShadow[m]=Me,i.directionalShadowMap[m]=xe,i.directionalShadowMatrix[m]=N.shadow.matrix,L++}i.directional[m]=oe,m++}else if(N.isSpotLight){let oe=e.get(N);oe.position.setFromMatrixPosition(N.matrixWorld),oe.color.copy(Z).multiplyScalar(ee),oe.distance=q,oe.coneCos=Math.cos(N.angle),oe.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),oe.decay=N.decay,i.spot[C]=oe;let ye=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,ye.updateMatrices(N),N.castShadow&&k++),i.spotLightMatrix[C]=ye.matrix,N.castShadow){let Me=t.get(N);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,i.spotShadow[C]=Me,i.spotShadowMap[C]=xe,S++}C++}else if(N.isRectAreaLight){let oe=e.get(N);oe.color.copy(Z).multiplyScalar(ee),oe.halfWidth.set(N.width*.5,0,0),oe.halfHeight.set(0,N.height*.5,0),i.rectArea[M]=oe,M++}else if(N.isPointLight){let oe=e.get(N);if(oe.color.copy(N.color).multiplyScalar(N.intensity),oe.distance=N.distance,oe.decay=N.decay,N.castShadow){let ye=N.shadow,Me=t.get(N);Me.shadowIntensity=ye.intensity,Me.shadowBias=ye.bias,Me.shadowNormalBias=ye.normalBias,Me.shadowRadius=ye.radius,Me.shadowMapSize=ye.mapSize,Me.shadowCameraNear=ye.camera.near,Me.shadowCameraFar=ye.camera.far,i.pointShadow[_]=Me,i.pointShadowMap[_]=xe,i.pointShadowMatrix[_]=N.shadow.matrix,D++}i.point[_]=oe,_++}else if(N.isHemisphereLight){let oe=e.get(N);oe.skyColor.copy(N.color).multiplyScalar(ee),oe.groundColor.copy(N.groundColor).multiplyScalar(ee),i.hemi[A]=oe,A++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tt.LTC_FLOAT_1,i.rectAreaLTC2=tt.LTC_FLOAT_2):(i.rectAreaLTC1=tt.LTC_HALF_1,i.rectAreaLTC2=tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let B=i.hash;(B.sunLength!==g||B.directionalLength!==m||B.pointLength!==_||B.spotLength!==C||B.rectAreaLength!==M||B.hemiLength!==A||B.numSunShadows!==y||B.numDirectionalShadows!==L||B.numPointShadows!==D||B.numSpotShadows!==S||B.numSpotMaps!==E||B.numLightProbes!==O)&&(i.sun.length=g,i.directional.length=m,i.spot.length=C,i.rectArea.length=M,i.point.length=_,i.hemi.length=A,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=h,i.sunShadowCascade.length=h,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=D,i.pointShadowMap.length=D,i.pointShadowMatrix.length=D,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+E-k,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=O,B.sunLength=g,B.directionalLength=m,B.pointLength=_,B.spotLength=C,B.rectAreaLength=M,B.hemiLength=A,B.numSunShadows=y,B.numDirectionalShadows=L,B.numPointShadows=D,B.numSpotShadows=S,B.numSpotMaps=E,B.numLightProbes=O,i.version=YS++)}function l(c,u){let d=0,f=0,g=0,y=0,h=0,m=0,_=u.matrixWorldInverse;for(let C=0,M=c.length;C<M;C++){let A=c[C];if(A.isSunLight){let L=i.sun[d];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),d++}else if(A.isDirectionalLight){let L=i.directional[f];L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),f++}else if(A.isSpotLight){let L=i.spot[y];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),L.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(_),y++}else if(A.isRectAreaLight){let L=i.rectArea[h];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),r.identity(),a.copy(A.matrixWorld),a.premultiply(_),r.extractRotation(a),L.halfWidth.set(A.width*.5,0,0),L.halfHeight.set(0,A.height*.5,0),L.halfWidth.applyMatrix4(r),L.halfHeight.applyMatrix4(r),h++}else if(A.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(A.matrixWorld),L.position.applyMatrix4(_),g++}else if(A.isHemisphereLight){let L=i.hemi[m];L.direction.setFromMatrixPosition(A.matrixWorld),L.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function Ap(n){let e=new qS(n),t=[],i=[],s=[];function a(d){u.camera=d,t.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ZS(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new Ap(n),e.set(s,[o])):a>=r.length?(o=new Ap(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function eM(n,e,t){let i=new Is,s=new Xe,a=new Xe,r=new dn,o=new Bl,l=new Ol,c={},u=t.maxTextureSize,d={[Wi]:si,[si]:Wi,[wi]:wi},f=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:KS,fragmentShader:JS}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new je(y,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let _=this.type;this.render=function(D,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===xf&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let k=n.getRenderTarget(),O=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),U=n.state;U.setBlending(ur),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=_!==this.type;V&&S.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(Z=>Z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,Z=D.length;N<Z;N++){let ee=D[N],q=ee.shadow;if(q===void 0){wt("WebGLShadowMap:",ee,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let xe=q.getFrameExtents();s.multiply(xe),a.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/xe.x),s.x=a.x*xe.x,q.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/xe.y),s.y=a.y*xe.y,q.mapSize.y=a.y));let oe=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=oe,q.map===null||V===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===jr){if(ee.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new qn(s.x,s.y,{format:Us,type:Xi,minFilter:Et,magFilter:Et,generateMipmaps:!1}),q.map.texture.name=ee.name+".shadowMap",q.map.depthTexture=new us(s.x,s.y,mi),q.map.depthTexture.name=ee.name+".shadowMapDepth",q.map.depthTexture.format=hs,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=On,q.map.depthTexture.magFilter=On}else ee.isPointLight?(q.map=new fo(s.x),q.map.depthTexture=new za(s.x,Vi)):(q.map=new qn(s.x,s.y),q.map.depthTexture=new us(s.x,s.y,Vi)),q.map.depthTexture.name=ee.name+".shadowMap",q.map.depthTexture.format=hs,this.type===no?(q.map.depthTexture.compareFunction=oe?vu:Mu,q.map.depthTexture.minFilter=Et,q.map.depthTexture.magFilter=Et):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=On,q.map.depthTexture.magFilter=On);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ye=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ee.isPointLight!==!0&&q.updateMatrices(ee,E);let Me=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:E.layers;for(let Le=0;Le<ye;Le++){let it=q.getCamera(Le);if(ee.isPointLight){let ge=q.camera,Ce=q.matrix,Be=ee.distance||ge.far;Be!==ge.far&&(ge.far=Be,ge.updateProjectionMatrix()),ho.setFromMatrixPosition(ee.matrixWorld),ge.position.copy(ho),Hu.copy(ge.position),Hu.add(jS[Le]),ge.up.copy(QS[Le]),ge.lookAt(Hu),ge.updateMatrixWorld(),Ce.makeTranslation(-ho.x,-ho.y,-ho.z),Rp.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Rp,ge.coordinateSystem,ge.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,Le),n.clear();else{Le===0&&(n.setRenderTarget(q.map),n.clear());let ge=q.getViewport(Le);r.set(a.x*ge.x,a.y*ge.y,a.x*ge.z,a.y*ge.w),U.viewport(r)}i=q.getFrustum(Le),A(S,E,it,ee,Me,this.type)}q.isPointLightShadow!==!0&&this.type===jr&&C(q,E),q.needsUpdate=!1}_=this.type,m.needsUpdate=!1,n.setRenderTarget(k,O,B)};function C(D,S){let E=e.update(h);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,g.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),D.mapPass===null?D.mapPass=new qn(s.x,s.y,{format:Us,type:Xi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(S,null,E,f,h,null),g.uniforms.shadow_pass.value=D.mapPass.texture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(S,null,E,g,h,null)}function M(D,S,E,k){let O=null,B=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(B!==void 0)O=B;else if(O=E.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let U=O.uuid,V=S.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let Z=N[V];Z===void 0&&(Z=O.clone(),N[V]=Z,S.addEventListener("dispose",L)),O=Z}if(O.visible=S.visible,O.wireframe=S.wireframe,k===jr?O.side=S.shadowSide!==null?S.shadowSide:S.side:O.side=S.shadowSide!==null?S.shadowSide:d[S.side],O.alphaMap=S.alphaMap,O.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,O.map=S.map,O.clipShadows=S.clipShadows,O.clippingPlanes=S.clippingPlanes,O.clipIntersection=S.clipIntersection,O.displacementMap=S.displacementMap,O.displacementScale=S.displacementScale,O.displacementBias=S.displacementBias,O.wireframeLinewidth=S.wireframeLinewidth,O.linewidth=S.linewidth,E.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let U=n.properties.get(O);U.light=E}return O}function A(D,S,E,k,O,B){if(D.visible===!1)return;if(D.layers.test(O)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&B===jr)&&(!D.frustumCulled||D.intersectsFrustum(i))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);let N=e.update(D),Z=D.material;if(Array.isArray(Z)){let ee=N.groups;for(let q=0,xe=ee.length;q<xe;q++){let oe=ee[q],ye=Z[oe.materialIndex];if(ye&&ye.visible){let Me=M(D,ye,k,B);D.onBeforeShadow(n,D,S,E,N,Me,oe),n.renderBufferDirect(E,null,N,Me,D,oe),D.onAfterShadow(n,D,S,E,N,Me,oe)}}}else if(Z.visible){let ee=M(D,Z,k,B);D.onBeforeShadow(n,D,S,E,N,ee,null),n.renderBufferDirect(E,null,N,ee,D,null),D.onAfterShadow(n,D,S,E,N,ee,null)}}let V=D.children;for(let N=0,Z=V.length;N<Z;N++)A(V[N],S,E,k,O,B)}function L(D){D.target.removeEventListener("dispose",L);for(let E in c){let k=c[E],O=D.target.uuid;O in k&&(k[O].dispose(),delete k[O])}}}function tM(n,e){function t(){let P=!1,G=new dn,W=null,se=new dn(0,0,0,0);return{setMask:function(Y){W!==Y&&!P&&(n.colorMask(Y,Y,Y,Y),W=Y)},setLocked:function(Y){P=Y},setClear:function(Y,ie,le,Ne,de){de===!0&&(Y*=Ne,ie*=Ne,le*=Ne),G.set(Y,ie,le,Ne),se.equals(G)===!1&&(n.clearColor(Y,ie,le,Ne),se.copy(G))},reset:function(){P=!1,W=null,se.set(-1,0,0,0)}}}function i(){let P=!1,G=!1,W=null,se=null,Y=null;return{setReversed:function(ie){if(G!==ie){let le=e.get("EXT_clip_control");ie?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),G=ie;let Ne=Y;Y=null,this.setClear(Ne)}},getReversed:function(){return G},setTest:function(ie){ie?Ee(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(ie){W!==ie&&!P&&(n.depthMask(ie),W=ie)},setFunc:function(ie){if(G&&(ie=Jf[ie]),se!==ie){switch(ie){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case yl:n.depthFunc(n.LESS);break;case kr:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case Ml:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}se=ie}},setLocked:function(ie){P=ie},setClear:function(ie){Y!==ie&&(Y=ie,G&&(ie=1-ie),n.clearDepth(ie))},reset:function(){P=!1,W=null,se=null,Y=null,G=!1}}}function s(){let P=!1,G=null,W=null,se=null,Y=null,ie=null,le=null,Ne=null,de=null;return{setTest:function(fe){P||(fe?Ee(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(fe){G!==fe&&!P&&(n.stencilMask(fe),G=fe)},setFunc:function(fe,Te,he){(W!==fe||se!==Te||Y!==he)&&(n.stencilFunc(fe,Te,he),W=fe,se=Te,Y=he)},setOp:function(fe,Te,he){(ie!==fe||le!==Te||Ne!==he)&&(n.stencilOp(fe,Te,he),ie=fe,le=Te,Ne=he)},setLocked:function(fe){P=fe},setClear:function(fe){de!==fe&&(n.clearStencil(fe),de=fe)},reset:function(){P=!1,G=null,W=null,se=null,Y=null,ie=null,le=null,Ne=null,de=null}}}let a=new t,r=new i,o=new s,l={},c=new WeakMap,u={},d={},f={},g=new WeakMap,y=[],h=null,m=!1,_=null,C=null,M=null,A=null,L=null,D=null,S=null,E=new mt(0,0,0),k=0,O=!1,B=null,U=null,V=null,N=null,Z=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,xe=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(xe=parseFloat(/^WebGL (\d)/.exec(oe)[1]),q=xe>=1):oe.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),q=xe>=2);let ye=null,Me={},Le=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),ge=new dn().fromArray(Le),Ce=new dn().fromArray(it);function Be(P,G,W,se){let Y=new Uint8Array(4),ie=n.createTexture();n.bindTexture(P,ie),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<W;le++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,se,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(G+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return ie}let He={};He[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ee(n.DEPTH_TEST),r.setFunc(kr),We(!1),Ge(nu),Ee(n.CULL_FACE),ke(ur);function Ee(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ye(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Lt(P,G){return f[P]!==G?(n.bindFramebuffer(P,G),f[P]=G,P===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=G),P===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=G),!0):!1}function et(P,G){let W=y,se=!1;if(P){W=g.get(G),W===void 0&&(W=[],g.set(G,W));let Y=P.textures;if(W.length!==Y.length||W[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,le=Y.length;ie<le;ie++)W[ie]=n.COLOR_ATTACHMENT0+ie;W.length=Y.length,se=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,se=!0);se&&n.drawBuffers(W)}function St(P){return h!==P?(n.useProgram(P),h=P,!0):!1}let ct={[dr]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[Sf]:n.FUNC_REVERSE_SUBTRACT};ct[Mf]=n.MIN,ct[vf]=n.MAX;let ve={[bf]:n.ZERO,[Tf]:n.ONE,[wf]:n.SRC_COLOR,[ru]:n.SRC_ALPHA,[If]:n.SRC_ALPHA_SATURATE,[Cf]:n.DST_COLOR,[Af]:n.DST_ALPHA,[Ef]:n.ONE_MINUS_SRC_COLOR,[au]:n.ONE_MINUS_SRC_ALPHA,[Pf]:n.ONE_MINUS_DST_COLOR,[Rf]:n.ONE_MINUS_DST_ALPHA,[Lf]:n.CONSTANT_COLOR,[Df]:n.ONE_MINUS_CONSTANT_COLOR,[Nf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(P,G,W,se,Y,ie,le,Ne,de,fe){if(P===ur){m===!0&&(Ye(n.BLEND),m=!1);return}if(m===!1&&(Ee(n.BLEND),m=!0),P!==yf){if(P!==_||fe!==O){if((C!==dr||L!==dr)&&(n.blendEquation(n.FUNC_ADD),C=dr,L=dr),fe)switch(P){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rt("WebGLState: Invalid blending: ",P);break}else switch(P){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ni:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",P);break}M=null,A=null,D=null,S=null,E.set(0,0,0),k=0,_=P,O=fe}return}Y=Y||G,ie=ie||W,le=le||se,(G!==C||Y!==L)&&(n.blendEquationSeparate(ct[G],ct[Y]),C=G,L=Y),(W!==M||se!==A||ie!==D||le!==S)&&(n.blendFuncSeparate(ve[W],ve[se],ve[ie],ve[le]),M=W,A=se,D=ie,S=le),(Ne.equals(E)===!1||de!==k)&&(n.blendColor(Ne.r,Ne.g,Ne.b,de),E.copy(Ne),k=de),_=P,O=!1}function Ae(P,G){P.side===wi?Ye(n.CULL_FACE):Ee(n.CULL_FACE);let W=P.side===si;G&&(W=!W),We(W),P.blending===Qr&&P.transparent===!1?ke(ur):ke(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),a.setMask(P.colorWrite);let se=P.stencilWrite;o.setTest(se),se&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(P){B!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),B=P)}function Ge(P){P!==mf?(Ee(n.CULL_FACE),P!==U&&(P===nu?n.cullFace(n.BACK):P===gf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),U=P}function Mt(P){P!==V&&(q&&n.lineWidth(P),V=P)}function Qe(P,G,W){P?(Ee(n.POLYGON_OFFSET_FILL),(N!==G||Z!==W)&&(N=G,Z=W,r.getReversed()&&(G=-G,W=-W),n.polygonOffset(G,W))):Ye(n.POLYGON_OFFSET_FILL)}function yt(P){P?Ee(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function vt(P){P===void 0&&(P=n.TEXTURE0+ee-1),ye!==P&&(n.activeTexture(P),ye=P)}function Dt(P,G,W){W===void 0&&(ye===null?W=n.TEXTURE0+ee-1:W=ye);let se=Me[W];se===void 0&&(se={type:void 0,texture:void 0},Me[W]=se),(se.type!==P||se.texture!==G)&&(ye!==W&&(n.activeTexture(W),ye=W),n.bindTexture(P,G||He[P]),se.type=P,se.texture=G)}function $(){let P=Me[ye];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function Nt(){try{n.texSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function p(){try{n.texSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function ce(){try{n.texStorage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function b(){try{n.texStorage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function x(){try{n.texImage2D(...arguments)}catch(P){Rt("WebGLState:",P)}}function F(){try{n.texImage3D(...arguments)}catch(P){Rt("WebGLState:",P)}}function te(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function J(P,G){d[P]!==G&&(n.pixelStorei(P,G),d[P]=G)}function ue(P){ge.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),ge.copy(P))}function w(P){Ce.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Ce.copy(P))}function T(P,G){let W=c.get(G);W===void 0&&(W=new WeakMap,c.set(G,W));let se=W.get(P);se===void 0&&(se=n.getUniformBlockIndex(G,P.name),n.uniformBlockBinding(G,se,se),W.set(P,se))}function I(P,G,W){let Y=c.get(G).get(P);l[Y]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,Y,W),l[Y]=W)}function z(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ye=null,Me={},f={},l={},g=new WeakMap,y=[],h=null,m=!1,_=null,C=null,M=null,A=null,L=null,D=null,S=null,E=new mt(0,0,0),k=0,O=!1,B=null,U=null,V=null,N=null,Z=null,ge.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:Ee,disable:Ye,bindFramebuffer:Lt,drawBuffers:et,useProgram:St,setBlending:ke,setMaterial:Ae,setFlipSided:We,setCullFace:Ge,setLineWidth:Mt,setPolygonOffset:Qe,setScissorTest:yt,activeTexture:vt,bindTexture:Dt,unbindTexture:$,compressedTexImage2D:$t,compressedTexImage3D:gt,texImage2D:x,texImage3D:F,pixelStorei:J,getParameter:te,updateUBOMapping:T,uniformBlockBinding:I,texStorage2D:ce,texStorage3D:b,texSubImage2D:Nt,texSubImage3D:p,compressedTexSubImage2D:H,compressedTexSubImage3D:K,scissor:ue,viewport:w,reset:z}}function nM(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,d=new Set,f,g=new WeakMap,y=new Set,h=new FinalizationRegistry(b=>y.delete(b)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(b){}function _(b,x){return m?new OffscreenCanvas(b,x):Da("canvas")}function C(b,x,F){let te=1,J=ce(b);if((J.width>F||J.height>F)&&(te=F/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let ue=Math.floor(te*J.width),w=Math.floor(te*J.height);f===void 0&&(f=_(ue,w));let T=x?_(ue,w):f;return T.width=ue,T.height=w,T.getContext("2d").drawImage(b,0,0,ue,w),wt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ue+"x"+w+")."),T}else return"data"in b&&wt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function M(b){return b.generateMipmaps}function A(b){n.generateMipmap(b)}function L(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function D(b,x,F,te,J,ue=!1){if(b!==null){if(n[b]!==void 0)return n[b];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let w;te&&(w=e.get("EXT_texture_norm16"),w||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let T=x;if(x===n.RED&&(F===n.FLOAT&&(T=n.R32F),F===n.HALF_FLOAT&&(T=n.R16F),F===n.UNSIGNED_BYTE&&(T=n.R8),F===n.UNSIGNED_SHORT&&w&&(T=w.R16_EXT),F===n.SHORT&&w&&(T=w.R16_SNORM_EXT)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(T=n.R8UI),F===n.UNSIGNED_SHORT&&(T=n.R16UI),F===n.UNSIGNED_INT&&(T=n.R32UI),F===n.BYTE&&(T=n.R8I),F===n.SHORT&&(T=n.R16I),F===n.INT&&(T=n.R32I)),x===n.RG&&(F===n.FLOAT&&(T=n.RG32F),F===n.HALF_FLOAT&&(T=n.RG16F),F===n.UNSIGNED_BYTE&&(T=n.RG8),F===n.UNSIGNED_SHORT&&w&&(T=w.RG16_EXT),F===n.SHORT&&w&&(T=w.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(T=n.RG8UI),F===n.UNSIGNED_SHORT&&(T=n.RG16UI),F===n.UNSIGNED_INT&&(T=n.RG32UI),F===n.BYTE&&(T=n.RG8I),F===n.SHORT&&(T=n.RG16I),F===n.INT&&(T=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(T=n.RGB8UI),F===n.UNSIGNED_SHORT&&(T=n.RGB16UI),F===n.UNSIGNED_INT&&(T=n.RGB32UI),F===n.BYTE&&(T=n.RGB8I),F===n.SHORT&&(T=n.RGB16I),F===n.INT&&(T=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(T=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(T=n.RGBA16UI),F===n.UNSIGNED_INT&&(T=n.RGBA32UI),F===n.BYTE&&(T=n.RGBA8I),F===n.SHORT&&(T=n.RGBA16I),F===n.INT&&(T=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_SHORT&&w&&(T=w.RGB16_EXT),F===n.SHORT&&w&&(T=w.RGB16_SNORM_EXT),F===n.UNSIGNED_INT_5_9_9_9_REV&&(T=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(T=n.R11F_G11F_B10F)),x===n.RGBA){let I=ue?La:Jt.getTransfer(J);F===n.FLOAT&&(T=n.RGBA32F),F===n.HALF_FLOAT&&(T=n.RGBA16F),F===n.UNSIGNED_BYTE&&(T=I===cn?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT&&w&&(T=w.RGBA16_EXT),F===n.SHORT&&w&&(T=w.RGBA16_SNORM_EXT),F===n.UNSIGNED_SHORT_4_4_4_4&&(T=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(T=n.RGB5_A1)}return(T===n.R16F||T===n.R32F||T===n.RG16F||T===n.RG32F||T===n.RGBA16F||T===n.RGBA32F)&&e.get("EXT_color_buffer_float"),T}function S(b,x){let F;return b?x===null||x===Vi||x===pr?F=n.DEPTH24_STENCIL8:x===mi?F=n.DEPTH32F_STENCIL8:x===na&&(F=n.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Vi||x===pr?F=n.DEPTH_COMPONENT24:x===mi?F=n.DEPTH_COMPONENT32F:x===na&&(F=n.DEPTH_COMPONENT16),F}function E(b,x){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==On&&b.minFilter!==Et?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function k(b){let x=new WeakRef(b);i.get(b).__ref=x,y.add(x),h.register(b,x,x)}function O(b){let x=i.get(b).__ref;x!==void 0&&(y.delete(x),h.unregister(x))}function B(b){V(b.target)}function U(b){N(b.target)}function V(b){b.removeEventListener("dispose",B),O(b),ee(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function N(b){b.removeEventListener("dispose",U),O(b),xe(b)}function Z(){for(let b of y){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?N(x):V(x))}y.clear(),d.clear()}function ee(b){let x=i.get(b);if(x.__webglInit===void 0)return;let F=b.source,te=g.get(F);if(te){let J=te[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&q(b),Object.keys(te).length===0&&g.delete(F)}i.remove(b)}function q(b){let x=i.get(b);n.deleteTexture(x.__webglTexture);let F=b.source,te=g.get(F);delete te[x.__cacheKey],r.memory.textures--}function xe(b){let x=i.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=b.depthTexture;if(F&&F.renderTarget===b&&V(F),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let ue=0;ue<x.__webglFramebuffer[J].length;ue++)n.deleteFramebuffer(x.__webglFramebuffer[J][ue]);else n.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)n.deleteFramebuffer(x.__webglFramebuffer[J]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=b.textures;for(let J=0,ue=te.length;J<ue;J++){let w=i.get(te[J]);w.__webglTexture&&(n.deleteTexture(w.__webglTexture),r.memory.textures--),i.remove(te[J])}i.remove(b)}let oe=0;function ye(){oe=0}function Me(){return oe}function Le(b){oe=b}function it(){let b=oe;return b>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,b}function ge(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Ce(b,x){let F=i.get(b);if(b.isVideoTexture&&H(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){let te=b.image;if(te===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(F,b,x);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function Be(b,x){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ae(F,b,x);return}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function He(b,x){let F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ae(F,b,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function Ee(b,x){let F=i.get(b);if(b.version>0&&F.__version!==b.version){We(F,b,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}let Ye={[Mi]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[rr]:n.MIRRORED_REPEAT},Lt={[On]:n.NEAREST,[Of]:n.NEAREST_MIPMAP_NEAREST,[io]:n.NEAREST_MIPMAP_LINEAR,[Et]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},et={[Gf]:n.NEVER,[bu]:n.ALWAYS,[Wf]:n.LESS,[Mu]:n.LEQUAL,[Vf]:n.EQUAL,[vu]:n.GEQUAL,[Xf]:n.GREATER,[Yf]:n.NOTEQUAL};function St(b,x){if(x.type===mi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Et||x.magFilter===jl||x.magFilter===io||x.magFilter===Ei||x.minFilter===Et||x.minFilter===jl||x.minFilter===io||x.minFilter===Ei)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,Ye[x.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Ye[x.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Ye[x.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Lt[x.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Lt[x.minFilter]),x.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,et[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===On||x.minFilter!==io&&x.minFilter!==Ei||x.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ct(b,x){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",B),k(x));let te=x.source,J=g.get(te);J===void 0&&(J={},g.set(te,J));let ue=ge(x);if(ue!==b.__cacheKey){J[ue]===void 0&&(J[ue]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,F=!0),J[ue].usedTimes++;let w=J[b.__cacheKey];w!==void 0&&(J[b.__cacheKey].usedTimes--,w.usedTimes===0&&q(x)),b.__cacheKey=ue,b.__webglTexture=J[ue].texture}return F}function ve(b,x,F){return Math.floor(Math.floor(b/F)/x)}function ke(b,x,F,te){let ue=b.updateRanges;if(ue.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,te,x.data);else{ue.sort((P,G)=>P.start-G.start);let w=0;for(let P=1;P<ue.length;P++){let G=ue[w],W=ue[P],se=G.start+G.count,Y=ve(W.start,x.width,4),ie=ve(G.start,x.width,4);W.start<=se+1&&Y===ie&&ve(W.start+W.count-1,x.width,4)===Y?G.count=Math.max(G.count,W.start+W.count-G.start):(++w,ue[w]=W)}ue.length=w+1;let T=t.getParameter(n.UNPACK_ROW_LENGTH),I=t.getParameter(n.UNPACK_SKIP_PIXELS),z=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let P=0,G=ue.length;P<G;P++){let W=ue[P],se=Math.floor(W.start/4),Y=Math.ceil(W.count/4),ie=se%x.width,le=Math.floor(se/x.width),Ne=Y,de=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,le),t.texSubImage2D(n.TEXTURE_2D,0,ie,le,Ne,de,F,te,x.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,T),t.pixelStorei(n.UNPACK_SKIP_PIXELS,I),t.pixelStorei(n.UNPACK_SKIP_ROWS,z)}}function Ae(b,x,F){let te=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=n.TEXTURE_3D);let J=ct(b,x),ue=x.source;t.bindTexture(te,b.__webglTexture,n.TEXTURE0+F);let w=i.get(ue);if(ue.version!==w.__version||J===!0){if(t.activeTexture(n.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&x.image instanceof ImageBitmap)===!1){let de=Jt.getPrimaries(Jt.workingColorSpace),fe=x.colorSpace===gi?null:Jt.getPrimaries(x.colorSpace),Te=x.colorSpace===gi||de===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let I=C(x.image,!1,s.maxTextureSize);I=K(x,I);let z=a.convert(x.format,x.colorSpace),P=a.convert(x.type),G=D(x.internalFormat,z,P,x.normalized,x.colorSpace,x.isVideoTexture);St(te,x);let W,se=x.mipmaps,Y=x.isVideoTexture!==!0,ie=w.__version===void 0||J===!0,le=ue.dataReady,Ne=E(x,I);if(x.isDepthTexture)G=S(x.format===ps,x.type),ie&&(Y?t.texStorage2D(n.TEXTURE_2D,1,G,I.width,I.height):t.texImage2D(n.TEXTURE_2D,0,G,I.width,I.height,0,z,P,null));else if(x.isDataTexture)if(se.length>0){Y&&ie&&t.texStorage2D(n.TEXTURE_2D,Ne,G,se[0].width,se[0].height);for(let de=0,fe=se.length;de<fe;de++)W=se[de],Y?le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,z,P,W.data):t.texImage2D(n.TEXTURE_2D,de,G,W.width,W.height,0,z,P,W.data);x.generateMipmaps=!1}else Y?(ie&&t.texStorage2D(n.TEXTURE_2D,Ne,G,I.width,I.height),le&&ke(x,I,z,P)):t.texImage2D(n.TEXTURE_2D,0,G,I.width,I.height,0,z,P,I.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Y&&ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,G,se[0].width,se[0].height,I.depth);for(let de=0,fe=se.length;de<fe;de++)if(W=se[de],x.format!==Zn)if(z!==null)if(Y){if(le)if(x.layerUpdates.size>0){let Te=Du(W.width,W.height,x.format,x.type);for(let he of x.layerUpdates){let pe=W.data.subarray(he*Te/W.data.BYTES_PER_ELEMENT,(he+1)*Te/W.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,he,W.width,W.height,1,z,pe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,I.depth,z,W.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,G,W.width,W.height,I.depth,0,W.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,W.width,W.height,I.depth,z,P,W.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,G,W.width,W.height,I.depth,0,z,P,W.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Y&&ie&&t.texStorage2D(n.TEXTURE_2D,Ne,G,se[0].width,se[0].height);for(let de=0,fe=se.length;de<fe;de++)W=se[de],x.format!==Zn?z!==null?Y?le&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,z,W.data):t.compressedTexImage2D(n.TEXTURE_2D,de,G,W.width,W.height,0,W.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,W.width,W.height,z,P,W.data):t.texImage2D(n.TEXTURE_2D,de,G,W.width,W.height,0,z,P,W.data)}else if(x.isDataArrayTexture)if(Y){if(ie&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,G,I.width,I.height,I.depth),le)if(x.layerUpdates.size>0){let de=Du(I.width,I.height,x.format,x.type);for(let fe of x.layerUpdates){let Te=I.data.subarray(fe*de/I.data.BYTES_PER_ELEMENT,(fe+1)*de/I.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,I.width,I.height,1,z,P,Te)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,z,P,I.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,I.width,I.height,I.depth,0,z,P,I.data);else if(x.isData3DTexture)Y?(ie&&t.texStorage3D(n.TEXTURE_3D,Ne,G,I.width,I.height,I.depth),le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,z,P,I.data)):t.texImage3D(n.TEXTURE_3D,0,G,I.width,I.height,I.depth,0,z,P,I.data);else if(x.isFramebufferTexture){if(ie)if(Y)t.texStorage2D(n.TEXTURE_2D,Ne,G,I.width,I.height);else{let de=I.width,fe=I.height;for(let Te=0;Te<Ne;Te++)t.texImage2D(n.TEXTURE_2D,Te,G,de,fe,0,z,P,null),de>>=1,fe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),I.parentNode!==de){de.appendChild(I),d.add(x),de.onpaint=fe=>{let Te=fe.changedElements;for(let he of d)Te.includes(he.image)&&(he.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,I);else{let Te=n.RGBA,he=n.RGBA,pe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Te,he,pe,I)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(Y&&ie){let de=ce(se[0]);t.texStorage2D(n.TEXTURE_2D,Ne,G,de.width,de.height)}for(let de=0,fe=se.length;de<fe;de++)W=se[de],Y?le&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,z,P,W):t.texImage2D(n.TEXTURE_2D,de,G,z,P,W);x.generateMipmaps=!1}else if(Y){if(ie){let de=ce(I);t.texStorage2D(n.TEXTURE_2D,Ne,G,de.width,de.height)}le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z,P,I)}else t.texImage2D(n.TEXTURE_2D,0,G,z,P,I);M(x)&&x.mipmapsAutoUpdate===!0&&A(te),w.__version=ue.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function We(b,x,F){if(x.image.length!==6)return;let te=ct(b,x),J=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+F);let ue=i.get(J);if(J.version!==ue.__version||te===!0){t.activeTexture(n.TEXTURE0+F);let w=Jt.getPrimaries(Jt.workingColorSpace),T=x.colorSpace===gi?null:Jt.getPrimaries(x.colorSpace),I=x.colorSpace===gi||w===T?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let z=x.isCompressedTexture||x.image[0].isCompressedTexture,P=x.image[0]&&x.image[0].isDataTexture,G=[];for(let he=0;he<6;he++)!z&&!P?G[he]=C(x.image[he],!0,s.maxCubemapSize):G[he]=P?x.image[he].image:x.image[he],G[he]=K(x,G[he]);let W=G[0],se=a.convert(x.format,x.colorSpace),Y=a.convert(x.type),ie=D(x.internalFormat,se,Y,x.normalized,x.colorSpace),le=x.isVideoTexture!==!0,Ne=ue.__version===void 0||te===!0,de=J.dataReady,fe=E(x,W);St(n.TEXTURE_CUBE_MAP,x);let Te;if(x.isDepthTexture){if(ie=S(x.format===ps,x.type),Ne)if(le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ie,W.width,W.height);else for(let he=0;he<6;he++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ie,W.width,W.height,0,se,Y,null)}else if(z){le&&Ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,ie,W.width,W.height);for(let he=0;he<6;he++){Te=G[he].mipmaps;for(let pe=0;pe<Te.length;pe++){let ne=Te[pe];x.format!==Zn?se!==null?le?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe,0,0,ne.width,ne.height,se,ne.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe,ie,ne.width,ne.height,0,ne.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe,0,0,ne.width,ne.height,se,Y,ne.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe,ie,ne.width,ne.height,0,se,Y,ne.data)}}}else{if(Te=x.mipmaps,le&&Ne){Te.length>0&&fe++;let he=ce(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,fe,ie,he.width,he.height)}for(let he=0;he<6;he++)if(P){le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,G[he].width,G[he].height,se,Y,G[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ie,G[he].width,G[he].height,0,se,Y,G[he].data);for(let pe=0;pe<Te.length;pe++){let Se=Te[pe].image[he].image;le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe+1,0,0,Se.width,Se.height,se,Y,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe+1,ie,Se.width,Se.height,0,se,Y,Se.data)}}else{le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,se,Y,G[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ie,se,Y,G[he]);for(let pe=0;pe<Te.length;pe++){let ne=Te[pe];le?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe+1,0,0,se,Y,ne.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe+1,ie,se,Y,ne.image[he])}}}M(x)&&x.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),ue.__version=J.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ge(b,x,F,te,J,ue){let w=a.convert(F.format,F.colorSpace),T=a.convert(F.type),I=D(F.internalFormat,w,T,F.normalized,F.colorSpace),z=i.get(x),P=i.get(F);if(P.__renderTarget=x,!z.__hasExternalTextures){let G=Math.max(1,x.width>>ue),W=Math.max(1,x.height>>ue);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,ue,I,G,W,x.depth,0,w,T,null):t.texImage2D(J,ue,I,G,W,0,w,T,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,J,P.__webglTexture,0,Nt(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,J,P.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(b,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,b),x.depthBuffer){let te=x.depthTexture,J=te&&te.isDepthTexture?te.type:null,ue=S(x.stencilBuffer,J),w=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;p(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(x),ue,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(x),ue,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ue,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,b)}else{let te=x.textures;for(let J=0;J<te.length;J++){let ue=te[J],w=a.convert(ue.format,ue.colorSpace),T=a.convert(ue.type),I=D(ue.internalFormat,w,T,ue.normalized,ue.colorSpace);p(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt(x),I,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt(x),I,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,I,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(b,x,F){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(x.depthTexture);J.__renderTarget=x;let ue=te?x.depthTexture.image[0]:x.depthTexture.image;(!J.__webglTexture||ue.width!==x.width||ue.height!==x.height)&&(ue.width=x.width,ue.height=x.height,x.depthTexture.needsUpdate=!0),te?Ee(x.depthTexture,0):Ce(x.depthTexture,0);let w=J.__webglTexture,T=Nt(x),I=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+F:n.TEXTURE_2D,z=x.depthTexture.format===ps?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===hs)p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,I,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,z,I,w,0);else if(x.depthTexture.format===ps)p(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,I,w,0,T):n.framebufferTexture2D(n.FRAMEBUFFER,z,I,w,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(b){let x=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let te=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=te}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)Qe(x.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Qe(x.__webglFramebuffer[0],b,0):Qe(x.__webglFramebuffer,b,0);else if(F){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=n.createRenderbuffer(),Mt(x.__webglDepthbuffer[te],b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ue)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Mt(x.__webglDepthbuffer,b,!1);else{let J=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(b,x,F){let te=i.get(b);x!==void 0&&Ge(te.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&yt(b)}function Dt(b){let x=b.texture,F=i.get(b),te=i.get(x);b.addEventListener("dispose",U),k(b);let J=b.textures,ue=b.isWebGLCubeRenderTarget===!0,w=J.length>1;if(w||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=x.version,r.memory.textures++),ue){F.__webglFramebuffer=[];for(let T=0;T<6;T++)if(x.mipmaps.length>0){F.__webglFramebuffer[T]=[];for(let I=0;I<x.mipmaps.length;I++)F.__webglFramebuffer[T][I]=n.createFramebuffer()}else F.__webglFramebuffer[T]=n.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let T=0;T<x.mipmaps.length;T++)F.__webglFramebuffer[T]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(w)for(let T=0,I=J.length;T<I;T++){let z=i.get(J[T]);z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture(),r.memory.textures++)}if(b.samples>0&&p(b)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let T=0;T<J.length;T++){let I=J[T];F.__webglColorRenderbuffer[T]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[T]);let z=a.convert(I.format,I.colorSpace),P=a.convert(I.type),G=D(I.internalFormat,z,P,I.normalized,I.colorSpace,b.isXRRenderTarget===!0),W=Nt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,W,G,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+T,n.RENDERBUFFER,F.__webglColorRenderbuffer[T])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(F.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),St(n.TEXTURE_CUBE_MAP,x);for(let T=0;T<6;T++)if(x.mipmaps.length>0)for(let I=0;I<x.mipmaps.length;I++)Ge(F.__webglFramebuffer[T][I],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,I);else Ge(F.__webglFramebuffer[T],b,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0);M(x)?A(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(w){for(let T=0,I=J.length;T<I;T++){let z=J[T],P=i.get(z),G=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(G=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,P.__webglTexture),St(G,z),Ge(F.__webglFramebuffer,b,z,n.COLOR_ATTACHMENT0+T,G,0),M(z)&&A(G)}t.unbindTexture()}else{let T=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(T=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(T,te.__webglTexture),St(T,x),x.mipmaps.length>0)for(let I=0;I<x.mipmaps.length;I++)Ge(F.__webglFramebuffer[I],b,x,n.COLOR_ATTACHMENT0,T,I);else Ge(F.__webglFramebuffer,b,x,n.COLOR_ATTACHMENT0,T,0);M(x)?A(T):x.mipmaps.length>0&&n.texParameteri(T,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&yt(b)}function $(b){let x=b.textures;for(let F=0,te=x.length;F<te;F++){let J=x[F];if(M(J)&&J.mipmapsAutoUpdate===!0){let ue=L(b),w=i.get(J).__webglTexture;t.bindTexture(ue,w),A(ue),t.unbindTexture()}}}let $t=[];function gt(b){if(b.samples>0){if(p(b)===!1){let x=b.textures,F=b.width,te=b.height,J=n.COLOR_BUFFER_BIT,ue=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(b),T=x.length>1;if(T)for(let z=0;z<x.length;z++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let z=0;z<x.length;z++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),T){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[z]);let P=i.get(x[z]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,P,0)}n.blitFramebuffer(0,0,F,te,0,0,F,te,J,n.NEAREST),l===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+z),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&$t.push(ue),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),T)for(let z=0;z<x.length;z++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.RENDERBUFFER,w.__webglColorRenderbuffer[z]);let P=i.get(x[z]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+z,n.TEXTURE_2D,P,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function Nt(b){return Math.min(s.maxSamples,b.samples)}function p(b){let x=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function H(b){let x=r.render.frame;u.get(b)!==x&&(u.set(b,x),b.update())}function K(b,x){let F=b.colorSpace,te=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==ar&&F!==gi&&(Jt.getTransfer(F)===cn?(te!==Zn||J!==pi)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",F)),x}function ce(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=it,this.resetTextureUnits=ye,this.getTextureUnits=Me,this.setTextureUnits=Le,this.setTexture2D=Ce,this.setTexture2DArray=Be,this.setTexture3D=He,this.setTextureCube=Ee,this.rebindTextures=vt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=p,this.dispose=Z}function iM(n,e){function t(i,s=gi){let a,r=Jt.getTransfer(s);if(i===pi)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===Vi)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Xi)return n.HALF_FLOAT;if(i===_u)return n.ALPHA;if(i===Su)return n.RGB;if(i===Zn)return n.RGBA;if(i===hs)return n.DEPTH_COMPONENT;if(i===ps)return n.DEPTH_STENCIL;if(i===nc)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===so||i===ro||i===ao||i===oo)if(r===cn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ac)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===dc||i===fc||i===pc||i===lo||i===mc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===hc||i===uc)return r===cn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===dc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return a.COMPRESSED_R11_EAC;if(i===pc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return a.COMPRESSED_RG11_EAC;if(i===mc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gc||i===xc||i===yc||i===_c||i===Sc||i===Mc||i===vc||i===bc||i===Tc||i===wc||i===Ec||i===Ac||i===Rc||i===Cc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return r===cn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Ic||i===Lc)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Pc)return r===cn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Nc||i===co||i===Fc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Dc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function oM(n,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Pu(n)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,C,M,A){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?a(m,_):_.isMeshLambertMaterial?(a(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(a(m,_),d(m,_)):_.isMeshPhongMaterial?(a(m,_),u(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(a(m,_),f(m,_),_.isMeshPhysicalMaterial&&g(m,_,A)):_.isMeshMatcapMaterial?(a(m,_),y(m,_)):_.isMeshDepthMaterial?a(m,_):_.isMeshDistanceMaterial?(a(m,_),h(m,_)):_.isMeshNormalMaterial?a(m,_):_.isLineBasicMaterial?(r(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,C,M):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function a(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===si&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===si&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let C=e.get(_),M=C.envMap,A=C.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(aM.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kp),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function r(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,C,M){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*C,m.scale.value=M*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function u(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function g(m,_,C){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===si&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,_){_.matcap&&(m.matcap.value=_.matcap)}function h(m,_){let C=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lM(n,e,t,i){let s={},a={};function r(C,M){let A=M.program;i.uniformBlockBinding(C,A,s[C.id])}function o(C,M){let A=s[C.id];A===void 0&&(y(C),A=l(C),s[C.id]=A,C.addEventListener("dispose",m));let L=M.program;i.updateUBOMapping(C,L);let D=e.render.frame;a[C.id]!==D&&(c(C),a[C.id]=D)}function l(C){let M=n.createBuffer(),A=C.__size,L=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,L),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(C){let M=s[C.id],A=C.uniforms,L=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let D=0,S=A.length;D<S;D++){let E=A[D];if(Array.isArray(E))for(let k=0,O=E.length;k<O;k++)u(E[k],D,k,L);else u(E,D,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(C,M,A,L){if(f(C,M,A,L)===!0){let D=C.__offset,S=C.value;if(Array.isArray(S)){let E=0;for(let k=0;k<S.length;k++){let O=S[k],B=h(O,!0);d(O,C.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(S,C.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}function d(C,M,A){typeof C=="number"||typeof C=="boolean"?M[A]=C:C.isMatrix3?(M[A]=C.elements[0],M[A+1]=C.elements[1],M[A+2]=C.elements[2],M[A+3]=0,M[A+4]=C.elements[3],M[A+5]=C.elements[4],M[A+6]=C.elements[5],M[A+7]=0,M[A+8]=C.elements[6],M[A+9]=C.elements[7],M[A+10]=C.elements[8],M[A+11]=0):ArrayBuffer.isView(C)?M.set(C.subarray(0,M.length-A),A):C.toArray(M,A)}function f(C,M,A,L){let D=C.value,S=M+"_"+A;if(Array.isArray(D)){L[S]===void 0&&(L[S]=[]);let E=L[S],k=!1;for(let O=0;O<D.length;O++)g(D[O],E,O)===!0&&(k=!0);return k}return g(D,L,S)}function g(C,M,A){if(M[A]===void 0)return typeof C=="number"||typeof C=="boolean"?M[A]=C:ArrayBuffer.isView(C)?M[A]=C.slice():M[A]=C.clone(),!0;{let L=M[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return M[A]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(L.equals(C)===!1)return L.copy(C),!0}}return!1}function y(C){let M=C.uniforms,A=0,L=16;for(let S=0,E=M.length;S<E;S++){let k=Array.isArray(M[S])?M[S]:[M[S]];for(let O=0,B=k.length;O<B;O++){let U=k[O],V=Array.isArray(U.value)?U.value:[U.value],N=Array.isArray(M[S])||Array.isArray(U.value),Z=A;for(let q=0,xe=V.length;q<xe;q++){let oe=V[q],ye=h(oe,N),Me=A%L,Le=Me%ye.boundary,it=Me+Le;A+=Le,it!==0&&L-it<ye.storage&&(A+=L-it),q===0&&(Z=A),A+=ye.storage}let ee=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ee((A-Z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Z}}let D=A%L;return D>0&&(A+=L-D),C.__size=A,C.__cache={},this}function h(C,M){let A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=16,A.storage=48):C.isMatrix4?(A.boundary=16,A.storage=64):C.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(A.boundary=16,A.storage=C.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",C),M===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function m(C){let M=C.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function _(){for(let C in s)n.deleteBuffer(s[C]);s={},a={}}return{bind:r,update:o,dispose:_}}function hM(){return Qi===null&&(Qi=new or(cM,16,16,Us,Xi),Qi.name="DFG_LUT",Qi.minFilter=Et,Qi.magFilter=Et,Qi.wrapS=Nn,Qi.wrapT=Nn,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Fg,Ug,Bg,Og,kg,zg,Hg,Gg,Wg,Vg,Xg,Yg,$g,qg,Zg,Kg,Jg,jg,Qg,ex,tx,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,yx,_x,Sx,Mx,vx,bx,Tx,wx,Ex,Ax,Rx,Cx,Px,Ix,Lx,Dx,Nx,Fx,Ux,Bx,Ox,kx,zx,Hx,Gx,Wx,Vx,Xx,Yx,$x,qx,Zx,Kx,Jx,jx,Qx,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,yy,_y,Sy,My,vy,by,Ty,wy,Ey,Ay,Ry,Cy,Py,Iy,Ly,Dy,Ny,Fy,Uy,By,Oy,ky,zy,Hy,Gy,Wy,Vy,Xy,Yy,$y,qy,Zy,Ky,Jy,jy,Qy,e_,t_,n_,i_,s_,r_,Vt,tt,es,Bc,a_,Pp,fo,lp,d_,f_,Ip,Lp,p_,m_,g_,sa,A_,Dp,Np,Fp,Up,Bp,Op,dp,fp,pp,mp,gp,Gu,Wu,Vu,zu,ia,gS,xS,_p,MS,Oc,AS,CS,IS,DS,FS,OS,Yu,$u,YS,KS,JS,jS,QS,Rp,ho,Hu,sM,rM,qu,Zu,aM,kp,cM,Qi,kc,ts=ni(()=>{ku();ku();Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kg=`#define PI 3.141592653589793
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
} // validated`,Jg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,px=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yx=`#ifdef USE_ENVMAP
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Tx=`uniform sampler2D dfgLUT;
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
}`,wx=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Kx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ay=`uniform sampler2D t2D;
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform float backgroundBlurriness;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,By=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Wy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Zy=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,Qy=`#define TOON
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
}`,e_=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Ag,alphahash_pars_fragment:Rg,alphamap_fragment:Cg,alphamap_pars_fragment:Pg,alphatest_fragment:Ig,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Ng,batching_pars_vertex:Fg,batching_vertex:Ug,begin_vertex:Bg,beginnormal_vertex:Og,bsdfs:kg,iridescence_fragment:zg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Wg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Xg,color_fragment:Yg,color_pars_fragment:$g,color_pars_vertex:qg,color_vertex:Zg,common:Kg,defaultnormal_vertex:Jg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:sx,envmap_common_pars_fragment:rx,envmap_pars_fragment:ax,envmap_pars_vertex:ox,envmap_physical_pars_fragment:yx,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:hx,fog_fragment:ux,fog_pars_fragment:dx,gradientmap_pars_fragment:fx,lightmap_pars_fragment:px,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:_x,lights_toon_pars_fragment:Sx,lights_phong_fragment:Mx,lights_phong_pars_fragment:vx,lights_physical_fragment:bx,lights_physical_pars_fragment:Tx,lights_fragment_begin:wx,lights_fragment_maps:Ex,lights_fragment_end:Ax,lightprobes_pars_fragment:Rx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Px,logdepthbuf_pars_vertex:Ix,logdepthbuf_vertex:Lx,map_fragment:Dx,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Bx,metalnessmap_pars_fragment:Ox,morphinstance_vertex:kx,morphcolor_vertex:zx,morphnormal_vertex:Hx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Wx,normal_fragment_begin:Vx,normal_fragment_maps:Xx,normal_pars_fragment:Yx,normal_pars_vertex:$x,normal_vertex:qx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Kx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Qx,opaque_fragment:ey,packing:ty,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:ay,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:cy,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:fy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:xy,tonemapping_fragment:yy,tonemapping_pars_fragment:_y,transmission_fragment:Sy,transmission_pars_fragment:My,uv_pars_fragment:vy,uv_pars_vertex:by,uv_vertex:Ty,worldpos_vertex:wy,background_vert:Ey,background_frag:Ay,backgroundCube_vert:Ry,backgroundCube_frag:Cy,cube_vert:Py,cube_frag:Iy,depth_vert:Ly,depth_frag:Dy,distance_vert:Ny,distance_frag:Fy,equirect_vert:Uy,equirect_frag:By,linedashed_vert:Oy,linedashed_frag:ky,meshbasic_vert:zy,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:Vy,meshmatcap_frag:Xy,meshnormal_vert:Yy,meshnormal_frag:$y,meshphong_vert:qy,meshphong_frag:Zy,meshphysical_vert:Ky,meshphysical_frag:Jy,meshtoon_vert:jy,meshtoon_frag:Qy,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},tt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},es={basic:{uniforms:Kn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Kn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Kn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Kn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Kn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new mt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Kn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Kn([tt.points,tt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Kn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Kn([tt.common,tt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Kn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Kn([tt.sprite,tt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Kn([tt.common,tt.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Kn([tt.lights,tt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};es.physical={uniforms:Kn([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};Bc={r:0,b:0,g:0},a_=new jt,Pp=new It;Pp.set(-1,0,0,0,1,0,0,0,1);fo=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ka(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),a=new bi({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:ur});a.uniforms.tEquirect.value=t;let r=new je(s,a),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Et),new Jr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},lp=256,d_=3,f_=20,Ip=256,Lp=16,p_=3,m_=new Q,g_=new mt,sa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new je(new en(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=m_}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,y=l.autoClearStencil,h=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,h===null&&(e.background=l.getClearColor(g_));let m=new Jr(i,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=y,e.background=h,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lp,Au(e))}_fromTexture(e,t){e.mapping===fr||e.mapping===ea?this._setSize(e.image.length===0?lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=cp(e,!1,!1),i=Math.log2(e)-d_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fr||e.mapping===ea?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=y_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Lp);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-p_)a.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=__());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};A_={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};Dp=new Hn,Np=new us(1,1),Fp=new za(1),Up=new Na,Bp=new El,Op=new ka,dp=[],fp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);Gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=q_(t.type)}},Wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pS(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;ia=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);mS(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};gS=37297,xS=0;_p=new It;MS={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[Fs]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};Oc=new Q;AS=/^[ \t]*#include +<([\w\d./]+)>/gm;CS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;IS={[no]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};DS={[ea]:"ENVMAP_MODE_REFRACTION"};FS={[ou]:"ENVMAP_BLENDING_MULTIPLY",[Uf]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};OS=0,Yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $u(e),t.set(e,i)),i}},$u=class{constructor(e){this.id=OS++,this.code=e,this.usedTimes=0}};YS=0;KS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JS=`uniform sampler2D shadow_pass;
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
}`,jS=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],QS=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Rp=new jt,ho=new Q,Hu=new Q;sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rM=`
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

}`,qu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:sM,fragmentShader:rM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Wt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zu=class extends Ji{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,g=null,y=null,h=typeof XRWebGLBinding!="undefined",m=new qu,_={},C=t.getContextAttributes(),M=null,A=null,L=[],D=[],S=new Xe,E=null,k=null,O=new Dn;O.viewport=new dn;let B=new Dn;B.viewport=new dn;let U=[O,B],V=new Zl,N=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ge){let Ce=L[ge];return Ce===void 0&&(Ce=new Vr,L[ge]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(ge){let Ce=L[ge];return Ce===void 0&&(Ce=new Vr,L[ge]=Ce),Ce.getGripSpace()},this.getHand=function(ge){let Ce=L[ge];return Ce===void 0&&(Ce=new Vr,L[ge]=Ce),Ce.getHandSpace()};function ee(ge){let Ce=D.indexOf(ge.inputSource);if(Ce===-1)return;let Be=L[Ce];Be!==void 0&&(Be.update(ge.inputSource,ge.frame,c||r),Be.dispatchEvent({type:ge.type,data:ge.inputSource}))}function q(){s.removeEventListener("select",ee),s.removeEventListener("selectstart",ee),s.removeEventListener("selectend",ee),s.removeEventListener("squeeze",ee),s.removeEventListener("squeezestart",ee),s.removeEventListener("squeezeend",ee),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",xe);for(let ge=0;ge<L.length;ge++){let Ce=D[ge];Ce!==null&&(D[ge]=null,L[ge].disconnect(Ce))}N=null,Z=null,m.reset();for(let ge in _)delete _[ge];if(e.setRenderTarget(M),g=null,f=null,d=null,s=null,A=null,it.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(S.width,S.height,!1),k!==null){let ge=k.camera;ge.fov=k.fov,ge.zoom=k.zoom,ge.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ge){a=ge,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ge){o=ge,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(ge){c=ge},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ge){if(s=ge,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ee),s.addEventListener("selectstart",ee),s.addEventListener("selectend",ee),s.addEventListener("squeeze",ee),s.addEventListener("squeezestart",ee),s.addEventListener("squeezeend",ee),s.addEventListener("end",q),s.addEventListener("inputsourceschange",xe),C.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(S),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,He=null,Ee=null;C.depth&&(Ee=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=C.stencil?ps:hs,He=C.stencil?pr:Vi);let Ye={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new qn(f.textureWidth,f.textureHeight,{format:Zn,type:pi,depthTexture:new us(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Be={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:a};g=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),A=new qn(g.framebufferWidth,g.framebufferHeight,{format:Zn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function xe(ge){for(let Ce=0;Ce<ge.removed.length;Ce++){let Be=ge.removed[Ce],He=D.indexOf(Be);He>=0&&(D[He]=null,L[He].disconnect(Be))}for(let Ce=0;Ce<ge.added.length;Ce++){let Be=ge.added[Ce],He=D.indexOf(Be);if(He===-1){for(let Ye=0;Ye<L.length;Ye++)if(Ye>=D.length){D.push(Be),He=Ye;break}else if(D[Ye]===null){D[Ye]=Be,He=Ye;break}if(He===-1)break}let Ee=L[He];Ee&&Ee.connect(Be)}}function oe(ge,Ce){Ce===null?ge.matrixWorld.copy(ge.matrix):ge.matrixWorld.multiplyMatrices(Ce.matrixWorld,ge.matrix),ge.matrixWorldInverse.copy(ge.matrixWorld).invert()}this.updateCamera=function(ge){if(s===null)return;let Ce=ge.near,Be=ge.far;m.texture!==null&&(m.depthNear>0&&(Ce=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),V.near=B.near=O.near=Ce,V.far=B.far=O.far=Be,(N!==V.near||Z!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),N=V.near,Z=V.far),V.layers.mask=ge.layers.mask|6,O.layers.mask=V.layers.mask&-5,B.layers.mask=V.layers.mask&-3;let He=ge.parent,Ee=V.cameras;oe(V,He);for(let Ye=0;Ye<Ee.length;Ye++)oe(Ee[Ye],He);V.projectionMatrix.copy(O.projectionMatrix),V.projectionMatrixInverse.copy(O.projectionMatrixInverse),k===null&&ge.isPerspectiveCamera&&(k={camera:ge,fov:ge.fov,zoom:ge.zoom}),ye(ge,V,He)};function ye(ge,Ce,Be){Be===null?ge.matrix.copy(Ce.matrixWorld):(ge.matrix.copy(Be.matrixWorld),ge.matrix.invert(),ge.matrix.multiply(Ce.matrixWorld)),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.updateMatrixWorld(!0),ge.projectionMatrix.copy(Ce.projectionMatrix),ge.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),ge.isPerspectiveCamera&&(ge.fov=Gr*2*Math.atan(1/ge.projectionMatrix.elements[5]),ge.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(ge){l=ge,f!==null&&(f.fixedFoveation=ge),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ge)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(ge){return _[ge]};let Me=null;function Le(ge,Ce){if(u=Ce.getViewerPose(c||r),y=Ce,u!==null){let Be=u.views;g!==null&&(e.setRenderTargetFramebuffer(A,g.framebuffer),e.setRenderTarget(A));let He=!1;Be.length!==V.cameras.length&&(V.cameras.length=0,He=!0);for(let et=0;et<Be.length;et++){let St=Be[et],ct=null;if(g!==null)ct=g.getViewport(St);else{let ke=d.getViewSubImage(f,St);ct=ke.viewport,et===0&&(e.setRenderTargetTextures(A,ke.colorTexture,ke.depthStencilTexture),e.setRenderTarget(A))}let ve=U[et];ve===void 0&&(ve=new Dn,ve.layers.enable(et),ve.viewport=new dn,U[et]=ve),ve.matrix.fromArray(St.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(St.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ct.x,ct.y,ct.width,ct.height),et===0&&(V.matrix.copy(ve.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),He===!0&&V.cameras.push(ve)}let Ee=s.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){d=i.getBinding();let et=d.getDepthInformation(Be[0]);et&&et.isValid&&et.texture&&m.init(et,s.renderState)}if(Ee&&Ee.includes("camera-access")&&h){e.state.unbindTexture(),d=i.getBinding();for(let et=0;et<Be.length;et++){let St=Be[et].camera;if(St){let ct=_[St];ct||(ct=new Ha,_[St]=ct);let ve=d.getCameraImage(St);ct.sourceTexture=ve}}}}for(let Be=0;Be<L.length;Be++){let He=D[Be],Ee=L[Be];He!==null&&Ee!==void 0&&Ee.update(He,Ce,c||r)}Me&&Me(ge,Ce),Ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ce}),y=null}let it=new Cp;it.setAnimationLoop(Le),this.setAnimationLoop=function(ge){Me=ge},this.dispose=function(){}}},aM=new jt,kp=new It;kp.set(-1,0,0,0,1,0,0,0,1);cM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;kc=class{constructor(e={}){let{canvas:t=qf(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=pi}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=r;let h=g,m=new Set([rc,sc,ic]),_=new Set([pi,Vi,na,pr,ec,tc]),C=new Uint32Array(4),M=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},L=null,D=null,S=[],E=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,B=!1,U=null,V=null,N=null,Z=null;this._outputColorSpace=kt;let ee=0,q=0,xe=null,oe=-1,ye=null,Me=new dn,Le=new dn,it=null,ge=new mt(0),Ce=0,Be=t.width,He=t.height,Ee=1,Ye=null,Lt=null,et=new dn(0,0,Be,He),St=new dn(0,0,Be,He),ct=!1,ve=new Is,ke=new Rl,Ae=!1,We=!1,Ge=new jt,Mt=new Q,Qe=new dn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Dt(){return xe===null?Ee:1}let $=i;function $t(R,X){return t.getContext(R,X)}let gt,Nt,p,H,K,ce,b,x,F,te,J,ue,w,T,I,z,P,G,W,se,Y,ie,le;try{let R={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",he,!1),$===null){let X="webgl2";if($=$t(X,R),$===null)throw $t(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(R){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Rt("WebGLRenderer: "+R.message),R}function Ne(){gt=new M_($),gt.init(),Y=new iM($,gt),Nt=new h_($,gt,e,Y),p=new tM($,gt),Nt.reversedDepthBuffer&&f&&p.buffers.depth.setReversed(!0),V=$.createFramebuffer(),N=$.createFramebuffer(),Z=$.createFramebuffer(),H=new T_($),K=new HS,ce=new nM($,gt,p,K,Nt,Y,H),b=new S_(O),x=new Eg($),ie=new l_($,x),F=new v_($,x,H,ie),te=new E_($,F,x,ie,H),G=new w_($,Nt,ce),I=new u_(K),J=new zS(O,b,gt,Nt,ie,I),ue=new oM(O,K),w=new WS,T=new ZS(gt),P=new o_(O,b,p,te,y,l),z=new eM(O,te,Nt),le=new lM($,H,Nt,p),W=new c_($,gt,H),se=new b_($,gt,H),H.programs=J.programs,O.capabilities=Nt,O.extensions=gt,O.properties=K,O.renderLists=w,O.shadowMap=z,O.state=p,O.info=H}h!==pi&&(k=new R_(h,t.width,t.height,o,s,a));let de=new Zu(O,$);this.xr=de,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=gt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=gt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(R){R!==void 0&&(Ee=R,this.setSize(Be,He,!1))},this.getSize=function(R){return R.set(Be,He)},this.setSize=function(R,X,ae=!0){if(de.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=R,He=X,t.width=Math.floor(R*Ee),t.height=Math.floor(X*Ee),ae===!0&&(t.style.width=R+"px",t.style.height=X+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,R,X)},this.getDrawingBufferSize=function(R){return R.set(Be*Ee,He*Ee).floor()},this.setDrawingBufferSize=function(R,X,ae){Be=R,He=X,Ee=ae,t.width=Math.floor(R*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,R,X)},this.setEffects=function(R){if(h===pi){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let X=0;X<R.length;X++)if(R[X].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Me)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,X,ae,j){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,X,ae,j),p.viewport(Me.copy(et).multiplyScalar(Dt()).round())},this.getScissor=function(R){return R.copy(St)},this.setScissor=function(R,X,ae,j){R.isVector4?St.set(R.x,R.y,R.z,R.w):St.set(R,X,ae,j),p.scissor(Le.copy(St).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(R){p.setScissorTest(ct=R)},this.setOpaqueSort=function(R){Ye=R},this.setTransparentSort=function(R){Lt=R},this.getClearColor=function(R){return R.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(R=!0,X=!0,ae=!0){let j=0;if(R){let re=!1;if(xe!==null){let Fe=xe.texture.format;re=m.has(Fe)}if(re){let Fe=xe.texture.type,$e=_.has(Fe),Ie=P.getClearColor(),ze=P.getClearAlpha(),st=Ie.r,ot=Ie.g,Ot=Ie.b;$e?(C[0]=st,C[1]=ot,C[2]=Ot,C[3]=ze,$.clearBufferuiv($.COLOR,0,C)):(M[0]=st,M[1]=ot,M[2]=Ot,M[3]=ze,$.clearBufferiv($.COLOR,0,M))}else j|=$.COLOR_BUFFER_BIT}X&&(j|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(j|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&$.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",he,!1),P.dispose(),w.dispose(),T.dispose(),ce.dispose(),K.dispose(),b.dispose(),te.dispose(),F.dispose(),ie.dispose(),le.dispose(),J.dispose(),de.dispose(),de.removeEventListener("sessionstart",v),de.removeEventListener("sessionend",De),Je.stop()};function fe(R){R.preventDefault(),wu("WebGLRenderer: Context Lost."),B=!0}function Te(){wu("WebGLRenderer: Context Restored."),B=!1;let R=H.autoReset,X=z.enabled,ae=z.autoUpdate,j=z.needsUpdate,re=z.type;Ne(),H.autoReset=R,z.enabled=X,z.autoUpdate=ae,z.needsUpdate=j,z.type=re}function he(R){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let X=R.target;X.removeEventListener("dispose",pe),ne(X)}function ne(R){Se(R),K.remove(R)}function Se(R){let X=K.get(R).programs;X!==void 0&&(X.forEach(function(ae){J.releaseProgram(ae)}),R.isShaderMaterial&&J.releaseShaderCache(R))}this.renderBufferDirect=function(R,X,ae,j,re,Fe){X===null&&(X=yt);let $e=re.isMesh&&re.matrixWorld.determinantAffine()<0,Ie=En(R,X,ae,j,re);p.setMaterial(j,$e);let ze=ae.index,st=1;if(j.wireframe===!0){if(ze=F.getWireframeAttribute(ae),ze===void 0)return;st=2}let ot=ae.drawRange,Ot=ae.attributes.position,lt=ot.start*st,Xt=(ot.start+ot.count)*st;Fe!==null&&(lt=Math.max(lt,Fe.start*st),Xt=Math.min(Xt,(Fe.start+Fe.count)*st)),ze!==null?(lt=Math.max(lt,0),Xt=Math.min(Xt,ze.count)):Ot!=null&&(lt=Math.max(lt,0),Xt=Math.min(Xt,Ot.count));let Tn=Xt-lt;if(Tn<0||Tn===1/0)return;ie.setup(re,j,Ie,ae,ze);let on,ln=W;if(ze!==null&&(on=x.get(ze),ln=se,ln.setIndex(on)),re.isMesh)j.wireframe===!0?(p.setLineWidth(j.wireframeLinewidth*Dt()),ln.setMode($.LINES)):ln.setMode($.TRIANGLES);else if(re.isLine){let Rn=j.linewidth;Rn===void 0&&(Rn=1),p.setLineWidth(Rn*Dt()),re.isLineSegments?ln.setMode($.LINES):re.isLineLoop?ln.setMode($.LINE_LOOP):ln.setMode($.LINE_STRIP)}else re.isPoints?ln.setMode($.POINTS):re.isSprite&&ln.setMode($.TRIANGLES);if(re.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ln.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Rn=re._multiDrawStarts,ht=re._multiDrawCounts,Cn=re._multiDrawCount,Qt=ze?x.get(ze).bytesPerElement:1,$i=K.get(j).currentProgram.getUniforms();for(let Ln=0;Ln<Cn;Ln++)$i.setValue($,"_gl_DrawID",Ln),ln.render(Rn[Ln]/Qt,ht[Ln])}else if(re.isInstancedMesh)ln.renderInstances(lt,Tn,re.count);else if(ae.isInstancedBufferGeometry){let Rn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ht=Math.min(ae.instanceCount,Rn);ln.renderInstances(lt,Tn,ht)}else ln.render(lt,Tn)};function me(R,X,ae,j){U!==null&&R.isNodeMaterial&&U.setObject(j,R),Ae===!0&&I.setState(R,ae,!1),R.transparent===!0&&R.side===wi&&R.forceSinglePass===!1?(R.side=si,R.needsUpdate=!0,dt(R,X,j),R.side=Wi,R.needsUpdate=!0,dt(R,X,j),R.side=wi):dt(R,X,j)}this.compile=function(R,X,ae=null){ae===null&&(ae=R),U!==null&&U.renderStart(R,X,ae),D=T.get(ae),D.init(X),E.push(D),ae.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),R!==ae&&R.traverseVisible(function(re){re.isLight&&re.layers.test(X.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),D.setupLights(),U!==null&&U.updateLights(D.state.lightsArray),We=this.localClippingEnabled,Ae=I.init(this.clippingPlanes,We),Ae===!0&&I.setGlobalState(this.clippingPlanes,X),U!==null&&z.render(D.state.shadowsArray,ae,X);let j=new Set;return R.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let $e=0;$e<Fe.length;$e++){let Ie=Fe[$e];me(Ie,ae,X,re),j.add(Ie)}else me(Fe,ae,X,re),j.add(Fe)}),D=E.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(R,X,ae=null){let j=this.compile(R,X,ae);return new Promise(re=>{function Fe(){if(j.forEach(function($e){let ze=K.get($e).currentProgram;(ze===void 0||ze.isReady())&&j.delete($e)}),j.size===0){re(R);return}setTimeout(Fe,10)}gt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Re=null;function be(R){Re&&Re(R)}function v(){Je.stop()}function De(){Je.start()}let Je=new Cp;Je.setAnimationLoop(be),typeof self!="undefined"&&Je.setContext(self),this.setAnimationLoop=function(R){Re=R,de.setAnimationLoop(R),R===null?Je.stop():Je.start()},de.addEventListener("sessionstart",v),de.addEventListener("sessionend",De),this.render=function(R,X){if(X!==void 0&&X.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(R,X);let ae=de.enabled===!0&&de.isPresenting===!0,j=k!==null&&(xe===null||ae)&&k.begin(O,xe);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(X),X=de.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,X,xe),D=T.get(R,E.length),D.init(X),D.state.textureUnits=ce.getTextureUnits(),E.push(D),Ge.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ke.setFromArrayCamera(X):ve.setFromProjectionMatrix(Ge,Li,X.reversedDepth),We=this.localClippingEnabled,Ae=I.init(this.clippingPlanes,We),L=w.get(R,S.length),L.init(),S.push(L),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let $e=O.xr.getDepthSensingMesh();$e!==null&&we($e,X,-1/0,O.sortObjects)}we(R,X,0,O.sortObjects),L.finish(),U!==null&&U.updateLights(D.state.lightsArray),O.sortObjects===!0&&L.sort(Ye,Lt),vt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,vt&&P.addToRenderList(L,R),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&I.beginShadows();let re=D.state.shadowsArray;if(z.render(re,R,X),Ae===!0&&I.endShadows(),(j&&k.hasRenderPass())===!1){let $e=L.opaque,Ie=L.transmissive;if(D.setupLights(),X.isArrayCamera){let ze=X.cameras;if(Ie.length>0)for(let st=0,ot=ze.length;st<ot;st++){let Ot=ze[st];pt($e,Ie,R,Ot)}vt&&P.render(R);for(let st=0,ot=ze.length;st<ot;st++){let Ot=ze[st];at(L,R,Ot,Ot.viewport)}}else Ie.length>0&&pt($e,Ie,R,X),vt&&P.render(R),at(L,R,X)}xe!==null&&q===0&&(ce.updateMultisampleRenderTarget(xe),ce.updateRenderTargetMipmap(xe)),j&&k.end(O),R.isScene===!0&&R.onAfterRender(O,R,X),ie.resetDefaultState(),oe=-1,ye=null,E.pop(),E.length>0?(D=E[E.length-1],ce.setTextureUnits(D.state.textureUnits),Ae===!0&&I.setGlobalState(O.clippingPlanes,D.state.camera)):D=null,S.pop(),S.length>0?L=S[S.length-1]:L=null,U!==null&&U.renderEnd()};function we(R,X,ae,j){if(R.visible===!1)return;if(R.layers.test(X.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(X);else if(R.isLight)D.pushLight(R),R.castShadow&&D.pushShadow(R);else if(R.isSprite){let $e=X.isArrayCamera?ke:ve;if(!R.frustumCulled||R.intersectsFrustum($e)){j&&Qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ge);let Ie=te.update(R),ze=R.material;ze.visible&&L.push(R,Ie,ze,ae,Qe.z,null,X)}}else if(R.isMesh||R.isLine||R.isPoints){let $e=X.isArrayCamera?ke:ve;if(!R.frustumCulled||R.intersectsFrustum($e)){let Ie=te.update(R),ze=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Qe.copy(R.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Qe.copy(Ie.boundingSphere.center)),Qe.applyMatrix4(R.matrixWorld).applyMatrix4(Ge)),Array.isArray(ze)){let st=Ie.groups;for(let ot=0,Ot=st.length;ot<Ot;ot++){let lt=st[ot],Xt=ze[lt.materialIndex];Xt&&Xt.visible&&L.push(R,Ie,Xt,ae,Qe.z,lt,X)}}else ze.visible&&L.push(R,Ie,ze,ae,Qe.z,null,X)}}}let Fe=R.children;for(let $e=0,Ie=Fe.length;$e<Ie;$e++)we(Fe[$e],X,ae,j)}function at(R,X,ae,j){let{opaque:re,transmissive:Fe,transparent:$e}=R;D.setupLightsView(ae),Ae===!0&&I.setGlobalState(O.clippingPlanes,ae),j&&p.viewport(Me.copy(j)),re.length>0&&zt(re,X,ae),Fe.length>0&&zt(Fe,X,ae),$e.length>0&&zt($e,X,ae),p.buffers.depth.setTest(!0),p.buffers.depth.setMask(!0),p.buffers.color.setMask(!0),p.setPolygonOffset(!1)}function pt(R,X,ae,j){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[j.id]===void 0){let lt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[j.id]=new qn(1,1,{generateMipmaps:!0,type:lt?Xi:pi,minFilter:Ei,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}let Fe=D.state.transmissionRenderTarget[j.id],$e=j.viewport||Me;Fe.setSize($e.z*O.transmissionResolutionScale,$e.w*O.transmissionResolutionScale);let Ie=O.getRenderTarget(),ze=O.getActiveCubeFace(),st=O.getActiveMipmapLevel();O.setRenderTarget(Fe),O.getClearColor(ge),Ce=O.getClearAlpha(),Ce<1&&O.setClearColor(16777215,.5),O.clear(),vt&&P.render(ae);let ot=O.toneMapping;O.toneMapping=Wn;let Ot=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),D.setupLightsView(j),Ae===!0&&I.setGlobalState(O.clippingPlanes,j),zt(R,ae,j),ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Xt=0,Tn=X.length;Xt<Tn;Xt++){let on=X[Xt],{object:ln,geometry:Rn,material:ht,group:Cn}=on;if(ht.side===wi&&ln.layers.test(j.layers)){let Qt=ht.side;ht.side=si,ht.needsUpdate=!0,Kt(ln,ae,j,Rn,ht,Cn),ht.side=Qt,ht.needsUpdate=!0,lt=!0}}lt===!0&&(ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe))}O.setRenderTarget(Ie,ze,st),O.setClearColor(ge,Ce),Ot!==void 0&&(j.viewport=Ot),O.toneMapping=ot}function zt(R,X,ae){let j=X.isScene===!0?X.overrideMaterial:null;for(let re=0,Fe=R.length;re<Fe;re++){let $e=R[re],{object:Ie,geometry:ze,group:st}=$e,ot=$e.material;ot.allowOverride===!0&&j!==null&&(ot=j),Ie.layers.test(ae.layers)&&Kt(Ie,X,ae,ze,ot,st)}}function Kt(R,X,ae,j,re,Fe){U!==null&&re.isNodeMaterial&&U.setObject(R,re),R.onBeforeRender(O,X,ae,j,re,Fe),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),re.onBeforeRender(O,X,ae,j,R,Fe),re.transparent===!0&&re.side===wi&&re.forceSinglePass===!1?(re.side=si,re.needsUpdate=!0,O.renderBufferDirect(ae,X,j,re,R,Fe),re.side=Wi,re.needsUpdate=!0,O.renderBufferDirect(ae,X,j,re,R,Fe),re.side=wi):O.renderBufferDirect(ae,X,j,re,R,Fe),R.onAfterRender(O,X,ae,j,re,Fe)}function Ze(R){let X=0;for(let ae of R)ae.texture!==null&&X++;return X}function dt(R,X,ae){X.isScene!==!0&&(X=yt);let j=K.get(R),re=D.state.lights,Fe=D.state.shadowsArray,$e=re.state.version,Ie=J.getParameters(R,re.state,Fe,X,ae,D.state.lightProbeGridArray),ze=J.getProgramCacheKey(Ie),st=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?X.environment:null,j.fog=X.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=b.get(R.envMap||j.environment,ot),j.envMapRotation=j.environment!==null&&R.envMap===null?X.environmentRotation:R.envMapRotation,st===void 0&&(R.addEventListener("dispose",pe),st=new Map,j.programs=st,j.programVariants=new Map);let Ot=st.get(ze);if(Ot!==void 0){if(j.currentProgram===Ot&&j.lightsStateVersion===$e)return pn(R,Ie),Ot}else Ie.uniforms=J.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,ae,Ie),R.onBeforeCompile(Ie,O),Ot=J.acquireProgram(Ie,ze),st.set(ze,Ot),j.uniforms=Ie.uniforms;let lt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(lt.clippingPlanes=I.uniform),pn(R,Ie),j.needsLights=ei(R),j.lightsStateVersion=$e,j.needsLights&&(lt.ambientLightColor.value=re.state.ambient,lt.lightProbe.value=re.state.probe,lt.sunLights.value=re.state.sun,lt.sunLightShadows.value=re.state.sunShadow,lt.directionalLights.value=re.state.directional,lt.directionalLightShadows.value=re.state.directionalShadow,lt.spotLights.value=re.state.spot,lt.spotLightShadows.value=re.state.spotShadow,lt.rectAreaLights.value=re.state.rectArea,lt.ltc_1.value=re.state.rectAreaLTC1,lt.ltc_2.value=re.state.rectAreaLTC2,lt.pointLights.value=re.state.point,lt.pointLightShadows.value=re.state.pointShadow,lt.hemisphereLights.value=re.state.hemi,lt.sunShadowMatrix.value=re.state.sunShadowMatrix,lt.sunShadowCascade.value=re.state.sunShadowCascade,lt.directionalShadowMatrix.value=re.state.directionalShadowMatrix,lt.spotLightMatrix.value=re.state.spotLightMatrix,lt.spotLightMap.value=re.state.spotLightMap,lt.pointShadowMatrix.value=re.state.pointShadowMatrix),j.numLightProbeGrids=Ze(D.state.lightProbeGridArray),j.currentProgram=Ot,j.uniformsList=null,Ot}function Ht(R,X,ae,j,re){let Fe=K.get(R),$e=Fe.currentProgram.id+","+j+","+re,Ie=Fe.programVariants.get($e);return Ie===void 0?(Ie=dt(R,X,ae),Fe.programVariants.set($e,Ie)):(Fe.currentProgram=Ie,Fe.uniformsList=null,Fe.outputColorSpace=j,Fe.toneMapping=re),Ie}function Bt(R){if(R.uniformsList===null){let X=R.currentProgram.getUniforms();R.uniformsList=ia.seqWithValue(X.seq,R.uniforms)}return R.uniformsList}function pn(R,X){let ae=K.get(R);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function En(R,X,ae,j,re){X.isScene!==!0&&(X=yt),ce.resetTextureUnits();let Fe=X.fog,$e=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?X.environment:null,Ie=xe===null?O.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Jt.workingColorSpace,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,st=b.get(j.envMap||$e,ze),ot=j.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ot=!!ae.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),lt=!!ae.morphAttributes.position,Xt=!!ae.morphAttributes.normal,Tn=!!ae.morphAttributes.color,on=Wn;j.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(on=O.toneMapping);let ln=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Rn=ln!==void 0?ln.length:0,ht=K.get(j),Cn=D.state.lights;if(Ae===!0&&(We===!0||R!==ye)){let nn=R===ye&&j.id===oe;I.setState(j,R,nn)}let Qt=!1,$i=!1;j.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==Cn.state.version||re.isBatchedMesh&&ht.batching===!1||!re.isBatchedMesh&&ht.batching===!0||re.isBatchedMesh&&ht.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&ht.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&ht.instancing===!1||!re.isInstancedMesh&&ht.instancing===!0||re.isSkinnedMesh&&ht.skinning===!1||!re.isSkinnedMesh&&ht.skinning===!0||re.isInstancedMesh&&ht.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ht.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ht.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ht.instancingMorph===!1&&re.morphTexture!==null||ht.envMap!==st||j.fog===!0&&ht.fog!==Fe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==I.numPlanes||ht.numIntersection!==I.numIntersection)||ht.vertexAlphas!==ot||ht.vertexTangents!==Ot||ht.morphTargets!==lt||ht.morphNormals!==Xt||ht.morphColors!==Tn||ht.morphTargetsCount!==Rn||ht.numLightProbeGrids!==Ze(D.state.lightProbeGridArray)?Qt=!0:(ht.outputColorSpace!==Ie||ht.toneMapping!==on)&&($i=!0):(Qt=!0,ht.__version=j.version);let Ln=ht.currentProgram;(Qt===!0||$i===!0)&&(Ln=$i===!0?Ht(j,X,re,Ie,on):dt(j,X,re),U&&j.isNodeMaterial&&U.onUpdateProgram(j,Ln,ht));let Fi=!1,li=!1,ci=!1,Gt=Ln.getUniforms(),Sn=ht.uniforms;if(p.useProgram(Ln.program)&&(Fi=!0,li=!0,ci=!0),j.id!==oe&&(oe=j.id,li=!0),Fi||ye!==R){p.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Gt.setValue($,"projectionMatrix",R.projectionMatrix),Gt.setValue($,"viewMatrix",R.matrixWorldInverse);let xn=Gt.map.cameraPosition;xn!==void 0&&xn.setValue($,Mt.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&Gt.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Gt.setValue($,"isOrthographic",R.isOrthographicCamera===!0),ye!==R&&(ye=R,li=!0,ci=!0)}if(ht.needsLights&&(Cn.state.sunShadowMap.length>0&&Gt.setValue($,"sunShadowMap",Cn.state.sunShadowMap,ce),Cn.state.directionalShadowMap.length>0&&Gt.setValue($,"directionalShadowMap",Cn.state.directionalShadowMap,ce),Cn.state.spotShadowMap.length>0&&Gt.setValue($,"spotShadowMap",Cn.state.spotShadowMap,ce),Cn.state.pointShadowMap.length>0&&Gt.setValue($,"pointShadowMap",Cn.state.pointShadowMap,ce)),re.isSkinnedMesh){Gt.setOptional($,re,"bindMatrix"),Gt.setOptional($,re,"bindMatrixInverse");let nn=re.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Gt.setValue($,"boneTexture",nn.boneTexture,ce))}re.isBatchedMesh&&(Gt.setOptional($,re,"batchingTexture"),Gt.setValue($,"batchingTexture",re._matricesTexture,ce),Gt.setOptional($,re,"batchingIdTexture"),Gt.setValue($,"batchingIdTexture",re._indirectTexture,ce),Gt.setOptional($,re,"batchingColorTexture"),re._colorsTexture!==null&&Gt.setValue($,"batchingColorTexture",re._colorsTexture,ce));let hi=ae.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&G.update(re,ae,Ln),(li||ht.receiveShadow!==re.receiveShadow)&&(ht.receiveShadow=re.receiveShadow,Gt.setValue($,"receiveShadow",re.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&X.environment!==null&&(Sn.envMapIntensity.value=X.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=hM()),li){if(Gt.setValue($,"toneMappingExposure",O.toneMappingExposure),ht.needsLights&&Qn(Sn,ci),Fe&&j.fog===!0&&ue.refreshFogUniforms(Sn,Fe),ue.refreshMaterialUniforms(Sn,j,Ee,He,D.state.transmissionRenderTarget[R.id]),ht.needsLights&&ht.numLightProbeGrids>0){let nn=A,xn=0;for(let Ci of D.state.lightProbeGridArray)Ci.texture!==null&&(nn.textures[xn]=Ci.texture,nn.min[xn]=Ci.boundingBox.min,nn.max[xn]=Ci.boundingBox.max,nn.resolution[xn]=Ci.resolution,xn++);for(let Ci in nn)nn[Ci].length=xn;Sn.probesSH.value=nn.textures,Sn.probesMin.value=nn.min,Sn.probesMax.value=nn.max,Sn.probesResolution.value=nn.resolution}ia.upload($,Bt(ht),Sn,ce)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ia.upload($,Bt(ht),Sn,ce),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Gt.setValue($,"center",re.center),Gt.setValue($,"modelViewMatrix",re.modelViewMatrix),Gt.setValue($,"normalMatrix",re.normalMatrix),Gt.setValue($,"modelMatrix",re.matrixWorld),j.uniformsGroups!==void 0){let nn=j.uniformsGroups;for(let xn=0,Ci=nn.length;xn<Ci;xn++){let ua=nn[xn];le.update(ua,Ln),le.bind(ua,Ln)}}return Ln}function Qn(R,X){R.ambientLightColor.needsUpdate=X,R.lightProbe.needsUpdate=X,R.sunLights.needsUpdate=X,R.sunLightShadows.needsUpdate=X,R.directionalLights.needsUpdate=X,R.directionalLightShadows.needsUpdate=X,R.pointLights.needsUpdate=X,R.pointLightShadows.needsUpdate=X,R.spotLights.needsUpdate=X,R.spotLightShadows.needsUpdate=X,R.rectAreaLights.needsUpdate=X,R.hemisphereLights.needsUpdate=X}function ei(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return xe},this.setRenderTargetTextures=function(R,X,ae){let j=K.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),K.get(R.texture).__webglTexture=X,K.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ae,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,X){let ae=K.get(R);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(R,X=0,ae=0){xe=R,ee=X,q=ae;let j=null,re=!1,Fe=!1;if(R){let Ie=K.get(R);if(Ie.__useDefaultFramebuffer!==void 0){p.bindFramebuffer($.FRAMEBUFFER,Ie.__webglFramebuffer),Me.copy(R.viewport),Le.copy(R.scissor),it=R.scissorTest,p.viewport(Me),p.scissor(Le),p.setScissorTest(it),oe=-1;return}else if(Ie.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Ie.__hasExternalTextures)ce.rebindTextures(R,K.get(R.texture).__webglTexture,K.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ot=R.depthTexture;if(Ie.__boundDepthTexture!==ot){if(ot!==null&&K.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Fe=!0);let st=K.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(st[X])?j=st[X][ae]:j=st[X],re=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?j=K.get(R).__webglMultisampledFramebuffer:Array.isArray(st)?j=st[ae]:j=st,Me.copy(R.viewport),Le.copy(R.scissor),it=R.scissorTest}else Me.copy(et).multiplyScalar(Ee).floor(),Le.copy(St).multiplyScalar(Ee).floor(),it=ct;if(ae!==0&&(j=V),p.bindFramebuffer($.FRAMEBUFFER,j)&&p.drawBuffers(R,j),p.viewport(Me),p.scissor(Le),p.setScissorTest(it),re){let Ie=K.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,ae)}else if(Fe){let Ie=X;for(let ze=0;ze<R.textures.length;ze++){let st=K.get(R.textures[ze]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ze,st.__webglTexture,ae,Ie)}}else if(R!==null&&ae!==0){let Ie=K.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ie.__webglTexture,ae)}oe=-1};function Vn(R){let X=K.get(R);return(X.__readFormat!==R.format||X.__readType!==R.type)&&(X.__readFormat=R.format,X.__readType=R.type,X.__formatReadable=Nt.textureFormatReadable(R.format),X.__typeReadable=Nt.textureTypeReadable(R.type)),X}this.readRenderTargetPixels=function(R,X,ae,j,re,Fe,$e,Ie=0){if(!(R&&R.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(ze=ze[$e],Array.isArray(ze)&&(ze=ze[0])),ze){p.bindFramebuffer($.FRAMEBUFFER,ze);try{let st=R.textures[Ie],ot=st.format,Ot=st.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ie);let lt=Vn(st);if(lt.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=R.width-j&&ae>=0&&ae<=R.height-re&&$.readPixels(X,ae,j,re,Y.convert(ot),Y.convert(Ot),Fe)}finally{let st=xe!==null?K.get(xe).__webglFramebuffer:null;p.bindFramebuffer($.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(R,X,ae,j,re,Fe,$e,Ie=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=K.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(ze=ze[$e],Array.isArray(ze)&&(ze=ze[0])),ze)if(X>=0&&X<=R.width-j&&ae>=0&&ae<=R.height-re){p.bindFramebuffer($.FRAMEBUFFER,ze);let st=R.textures[Ie],ot=st.format,Ot=st.type;R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ie);let lt=Vn(st);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Xt),$.bufferData($.PIXEL_PACK_BUFFER,Fe.byteLength,$.STREAM_READ),$.readPixels(X,ae,j,re,Y.convert(ot),Y.convert(Ot),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Tn=xe!==null?K.get(xe).__webglFramebuffer:null;p.bindFramebuffer($.FRAMEBUFFER,Tn);let on=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Kf($,on,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Xt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Fe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Xt),$.deleteSync(on),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,X=null,ae=0){let j=Math.pow(2,-ae),re=Math.floor(R.image.width*j),Fe=Math.floor(R.image.height*j),$e=X!==null?X.x:0,Ie=X!==null?X.y:0;ce.setTexture2D(R,0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,$e,Ie,re,Fe),p.unbindTexture()},this.copyTextureToTexture=function(R,X,ae=null,j=null,re=0,Fe=0){let $e,Ie,ze,st,ot,Ot,lt,Xt,Tn,on=R.isCompressedTexture?R.mipmaps[Fe]:R.image;if(ae!==null)$e=ae.max.x-ae.min.x,Ie=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,st=ae.min.x,ot=ae.min.y,Ot=ae.isBox3?ae.min.z:0;else{let Gt=Math.pow(2,-re);$e=Math.floor(on.width*Gt),Ie=Math.floor(on.height*Gt),R.isDataArrayTexture?ze=on.depth:R.isData3DTexture?ze=Math.floor(on.depth*Gt):ze=1,st=0,ot=0,Ot=0}j!==null?(lt=j.x,Xt=j.y,Tn=j.z):(lt=0,Xt=0,Tn=0);let ln=Y.convert(X.format),Rn=Y.convert(X.type),ht;X.isData3DTexture?(ce.setTexture3D(X,0),ht=$.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(ce.setTexture2DArray(X,0),ht=$.TEXTURE_2D_ARRAY):(ce.setTexture2D(X,0),ht=$.TEXTURE_2D),p.activeTexture($.TEXTURE0),p.pixelStorei($.UNPACK_FLIP_Y_WEBGL,X.flipY),p.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),p.pixelStorei($.UNPACK_ALIGNMENT,X.unpackAlignment);let Cn=p.getParameter($.UNPACK_ROW_LENGTH),Qt=p.getParameter($.UNPACK_IMAGE_HEIGHT),$i=p.getParameter($.UNPACK_SKIP_PIXELS),Ln=p.getParameter($.UNPACK_SKIP_ROWS),Fi=p.getParameter($.UNPACK_SKIP_IMAGES);p.pixelStorei($.UNPACK_ROW_LENGTH,on.width),p.pixelStorei($.UNPACK_IMAGE_HEIGHT,on.height),p.pixelStorei($.UNPACK_SKIP_PIXELS,st),p.pixelStorei($.UNPACK_SKIP_ROWS,ot),p.pixelStorei($.UNPACK_SKIP_IMAGES,Ot);let li=R.isDataArrayTexture||R.isData3DTexture,ci=X.isDataArrayTexture||X.isData3DTexture;if(R.isDepthTexture){let Gt=K.get(R),Sn=K.get(X),hi=K.get(Gt.__renderTarget),nn=K.get(Sn.__renderTarget);p.bindFramebuffer($.READ_FRAMEBUFFER,hi.__webglFramebuffer),p.bindFramebuffer($.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let xn=0;xn<ze;xn++)li&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,K.get(R).__webglTexture,re,Ot+xn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,K.get(X).__webglTexture,Fe,Tn+xn)),$.blitFramebuffer(st,ot,st+$e,ot+Ie,lt,Xt,lt+$e,Xt+Ie,$.DEPTH_BUFFER_BIT,$.NEAREST);p.bindFramebuffer($.READ_FRAMEBUFFER,null),p.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(re!==0||R.isRenderTargetTexture||K.has(R)){let Gt=K.get(R),Sn=K.get(X);p.bindFramebuffer($.READ_FRAMEBUFFER,N),p.bindFramebuffer($.DRAW_FRAMEBUFFER,Z);for(let hi=0;hi<ze;hi++)li?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Gt.__webglTexture,re,Ot+hi):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Gt.__webglTexture,re),ci?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Sn.__webglTexture,Fe,Tn+hi):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Sn.__webglTexture,Fe),re!==0?$.blitFramebuffer(st,ot,st+$e,ot+Ie,lt,Xt,lt+$e,Xt+Ie,$.COLOR_BUFFER_BIT,$.NEAREST):ci?$.copyTexSubImage3D(ht,Fe,lt,Xt,Tn+hi,st,ot,$e,Ie):$.copyTexSubImage2D(ht,Fe,lt,Xt,st,ot,$e,Ie);p.bindFramebuffer($.READ_FRAMEBUFFER,null),p.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else ci?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(ht,Fe,lt,Xt,Tn,$e,Ie,ze,ln,Rn,on.data):X.isCompressedArrayTexture?$.compressedTexSubImage3D(ht,Fe,lt,Xt,Tn,$e,Ie,ze,ln,on.data):$.texSubImage3D(ht,Fe,lt,Xt,Tn,$e,Ie,ze,ln,Rn,on):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Fe,lt,Xt,$e,Ie,ln,Rn,on.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Fe,lt,Xt,on.width,on.height,ln,on.data):$.texSubImage2D($.TEXTURE_2D,Fe,lt,Xt,$e,Ie,ln,Rn,on);p.pixelStorei($.UNPACK_ROW_LENGTH,Cn),p.pixelStorei($.UNPACK_IMAGE_HEIGHT,Qt),p.pixelStorei($.UNPACK_SKIP_PIXELS,$i),p.pixelStorei($.UNPACK_SKIP_ROWS,Ln),p.pixelStorei($.UNPACK_SKIP_IMAGES,Fi),Fe===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&$.generateMipmap(ht),p.unbindTexture()},this.initRenderTarget=function(R){K.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),p.unbindTexture()},this.resetState=function(){ee=0,q=0,xe=null,p.reset(),ie.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Jt._getUnpackColorSpace()}}});function zp(){return Bs||(Bs=document.getElementById("game-canvas"),Bs||(Bs=document.createElement("canvas"),Bs.id="game-canvas",document.body.appendChild(Bs)),Bs)}function an(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Ku(){let n=Math.max(300,window.innerWidth||907),e=Math.max(300,window.innerHeight||510),i=n/e>.72,s=i?Math.max(34,Math.min(50,Math.round(e*.068))):Math.max(44,Math.min(56,Math.round(e*.064))),a=Math.max(4,Math.round(s*.14));return{width:n,height:e,topSafeInset:s,bottomSafeInset:0,notchBottom:0,headerRowTop:a,headerRowBottom:Math.max(a+24,s-a-2),menuButton:null,isDevTools:!1,isDesktopFrame:i,dpr:Math.min(Math.max(window.devicePixelRatio||1.5,1),2)}}function Ju(n,e,t=9/16,i=0,s=0){let a=Math.max(1,n),r=Math.max(0,Math.min(Math.floor(e*.14),Math.floor(i||0))),o=Math.max(0,Math.min(Math.floor(e*.06),Math.floor(s||0))),l=Math.max(1,e-r-o),c=a/l;if(c>=.42&&c<=.72)return{x:0,y:r,width:a,height:l,topSafeInset:r,bottomSafeInset:o,aspect:c,isFullscreenPortrait:!0};let u=a,d=l;if(c>.72){let y=Math.max(t,.5625);d=l,u=Math.round(d*y)}else u=a,d=Math.round(u/.42);let f=Math.floor((a-u)*.5),g=r+Math.floor((l-d)*.5);return{x:f,y:g,width:u,height:d,topSafeInset:r,bottomSafeInset:o,aspect:u/Math.max(1,d),isFullscreenPortrait:!1}}function mo(n){return new Promise((e,t)=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.onerror=s=>t(s||new Error(`Image load failed: ${n}`)),i.src=n})}function Jn(n,{srgb:e=!0,mipmaps:t=!0,anisotropy:i=16}={}){let s=new Hn;s.colorSpace=e?kt:gi,s.generateMipmaps=t,s.minFilter=t?Ei:Et,s.magFilter=Et,s.anisotropy=i;let a=mo(n).then(r=>(s.image=r,s.needsUpdate=!0,s));return{texture:s,ready:a}}function Hp(n,e,t){let i=(s,a)=>{let r=e(),o=(s-r.x)/Math.max(1,r.width),l=(a-r.y)/Math.max(1,r.height);return{clientX:s,clientY:a,u:o,v:l,inBounds:o>=0&&o<=1&&l>=0&&l<=1,ndcX:o*2-1,ndcY:-(l*2-1)}};n.addEventListener("contextmenu",s=>{s.preventDefault()}),n.addEventListener("pointerdown",s=>{var r,o;if(s.button===2){s.preventDefault(),(r=t.onRightClick)==null||r.call(t);return}let a=n.getBoundingClientRect();(o=t.onDown)==null||o.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointermove",s=>{var r;let a=n.getBoundingClientRect();(r=t.onMove)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointerup",s=>{var r;let a=n.getBoundingClientRect();(r=t.onUp)==null||r.call(t,i(s.clientX-a.left,s.clientY-a.top),s.pointerId)}),window.addEventListener("pointercancel",()=>{var s;(s=t.onUp)==null||s.call(t,{u:-1,v:-1,inBounds:!1,ndcX:0,ndcY:0},-1)})}function Gp(n,e=null){try{let t=window.localStorage.getItem(n);return t?JSON.parse(t):e}catch(t){return e}}function Gc(n,e){try{window.localStorage.setItem(n,JSON.stringify(e))}catch(t){}}function Wp(n,e){document.addEventListener("visibilitychange",()=>{document.hidden?n==null||n():e==null||e()}),window.addEventListener("beforeunload",()=>n==null?void 0:n()),window.addEventListener("pagehide",()=>n==null?void 0:n())}function Vp(n=0,e="Apprentice"){let t=Math.max(0,Math.floor(n||0)),i=t>0?`I reached [${e}] with ${t.toLocaleString()} points in Magic Coin Pusher!`:"Playing Magic Coin Pusher \u2014 3D physics arcade pusher!";try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return navigator.clipboard.writeText(i).catch(()=>{}),!0}catch(s){}return!1}var Bs,Os=ni(()=>{ts();Bs=null});function Yi(){let n=typeof window!="undefined"&&typeof window.__OVERSEAS_TARGET__=="string"?window.__OVERSEAS_TARGET__.toLowerCase().trim():"";if(Xp.includes(n)&&n!=="web")return n;if(typeof window!="undefined"){if(window.CrazyGames&&window.CrazyGames.SDK)return"crazygames";if(window.bridge&&window.bridge.advertisement)return"playgama";if(window.Telegram&&window.Telegram.WebApp&&window.Adsgram)return"telegram";if(window.GamePix&&typeof window.GamePix.loaded=="function")return"gamepix";if(window.kongregateAPI&&typeof window.kongregateAPI.loadAPI=="function")return"kongregate";if(window.gdsdk&&typeof window.gdsdk.showAd=="function")return"gamedistribution";if(window.sdk&&typeof window.sdk.showBanner=="function")return"gamemonetize"}return Xp.includes(n)?n:"web"}function e0(){var e,t,i,s,a;if(Zp||typeof window=="undefined")return;let n=window.Telegram&&window.Telegram.WebApp;if(n){Zp=!0;try{(e=n.ready)==null||e.call(n)}catch(r){}try{(t=n.expand)==null||t.call(n)}catch(r){}try{(i=n.disableVerticalSwipes)==null||i.call(n)}catch(r){}try{(s=n.setHeaderColor)==null||s.call(n,"#120409"),(a=n.setBackgroundColor)==null||a.call(n,"#0b0306")}catch(r){}}}function td(){if(go||typeof window=="undefined")return go;let n=typeof window.__ADSGRAM_BLOCK_ID__=="string"?window.__ADSGRAM_BLOCK_ID__.trim():String(window.__ADSGRAM_BLOCK_ID__||"").trim();if(!n)return null;if(window.Adsgram&&typeof window.Adsgram.init=="function")try{go=window.Adsgram.init({blockId:n})}catch(e){go=null}return go}function xo(){if(!(qp||typeof window=="undefined")&&window.GamePix&&typeof window.GamePix.loaded=="function"){qp=!0;try{Promise.resolve(window.GamePix.loaded()).catch(()=>{})}catch(n){}}}function ns(){var n;if(!Hs){Hs=!0,_o();try{(n=xr.onAdBegin)==null||n.call(xr)}catch(e){}}}function Mn(){var n;if(Hs){Hs=!1;try{(n=xr.onAdEnd)==null||n.call(xr)}catch(e){}}}function jp(){ks=Date.now()}function uM(){typeof window!="undefined"&&(window.__ON_GD_EVENT__=n=>{var t,i,s,a;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")ns();else if(e==="SDK_REWARDED_WATCH_COMPLETE")In&&In.type==="rewarded"&&(In.rewardGranted=!0);else if((e==="SDK_GAME_START"||e==="AD_ERROR")&&(Mn(),In)){let r=In;In=null,e==="AD_ERROR"?(t=r.onError)==null||t.call(r,"No ad available right now. Please try again shortly."):r.type==="rewarded"?r.rewardGranted?(i=r.onComplete)==null||i.call(r):(s=r.onCancel)==null||s.call(r,"Watch the full video to claim your bonus coins."):(a=r.onComplete)==null||a.call(r)}},window.__ON_GM_EVENT__=n=>{var t;let e=n&&n.name?String(n.name):"";if(e==="SDK_GAME_PAUSE")ns();else if(e==="SDK_GAME_START"&&(Mn(),In)){let i=In;In=null,(t=i.onComplete)==null||t.call(i)}})}function t0({onAdBegin:n,onAdEnd:e}={}){xr={onAdBegin:n||null,onAdEnd:e||null}}function Ri(){let n=wn||Yi();return{target:n,label:{crazygames:"CrazyGames",playgama:"Playgama",gamemonetize:"GameMonetize",gamedistribution:"GameDistribution",gamepix:"GamePix",kongregate:"Kongregate",gameflare:"GameFlare",portal:"Web Portal",telegram:"Telegram Mini App",web:"Web Arcade"}[n]||"Web Arcade",ready:zs,hasRealAds:Yp.has(n),hasRewardedAd:Yp.has(n),isInstantBonusTarget:ed.has(n),hasReferral:n==="telegram"}}function n0(){return Wc||(uM(),wn=Yi(),Wc=(async()=>{var n,e,t,i,s,a,r,o,l;try{if(wn==="crazygames"&&((e=(n=window.CrazyGames)==null?void 0:n.SDK)!=null&&e.init)){if(await window.CrazyGames.SDK.init(),zs=!0,!aa&&!Qu&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.game)!=null&&s.loadingStart)){aa=!0;try{window.CrazyGames.SDK.game.loadingStart()}catch(c){}}return!0}if(wn==="playgama"&&((a=window.bridge)!=null&&a.initialize)){await window.bridge.initialize({configFilePath:"./playgama-bridge-config.json"});try{(o=(r=window.bridge.platform)==null?void 0:r.sendMessage)==null||o.call(r,"game_ready")}catch(c){}return zs=!0,!0}return wn==="kongregate"&&((l=window.kongregateAPI)!=null&&l.loadAPI)?(await new Promise(c=>{let u=!1,d=()=>{u||(u=!0,c())},f=setTimeout(d,2500);try{window.kongregateAPI.loadAPI(()=>{clearTimeout(f);try{ju=window.kongregateAPI.getAPI(),window.kongregate=ju}catch(g){}d()})}catch(g){clearTimeout(f),d()}}),zs=!0,!0):wn==="telegram"?(e0(),td(),zs=!0,!0):(zs=!0,!0)}catch(c){return zs=!1,!1}})(),Wc)}function i0(){var n,e,t;try{(wn||Yi())==="crazygames"&&zs&&!aa&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStart)&&(aa=!0,window.CrazyGames.SDK.game.loadingStart())}catch(i){}}function s0(){var n,e,t,i,s,a;try{let r=wn||Yi();r==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.loadingStop)?(!aa&&((a=(s=(i=window.CrazyGames)==null?void 0:i.SDK)==null?void 0:s.game)!=null&&a.loadingStart)&&(aa=!0,window.CrazyGames.SDK.game.loadingStart()),Qu||(Qu=!0,window.CrazyGames.SDK.game.loadingStop())):r==="gamepix"?xo():r==="telegram"&&(e0(),td())}catch(r){}}function yo(){var n,e,t,i,s;if(!(Vc||Hs)){Vc=!0;try{wn==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStart)?window.CrazyGames.SDK.game.gameplayStart():wn==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_started")}catch(a){}}}function _o(){var n,e,t,i,s;if(Vc){Vc=!1;try{wn==="crazygames"&&((t=(e=(n=window.CrazyGames)==null?void 0:n.SDK)==null?void 0:e.game)!=null&&t.gameplayStop)?window.CrazyGames.SDK.game.gameplayStop():wn==="playgama"&&((s=(i=window.bridge)==null?void 0:i.platform)!=null&&s.sendMessage)&&window.bridge.platform.sendMessage("gameplay_stopped")}catch(a){}}}function Gs(){var e,t,i,s,a,r,o,l;let n=Date.now();if(!(n-$p<8e3)){$p=n;try{wn==="crazygames"&&((i=(t=(e=window.CrazyGames)==null?void 0:e.SDK)==null?void 0:t.game)!=null&&i.happytime)?window.CrazyGames.SDK.game.happytime():wn==="gamepix"&&((s=window.GamePix)!=null&&s.happyMoment)?(xo(),window.GamePix.happyMoment()):wn==="telegram"&&((l=(o=(r=(a=window.Telegram)==null?void 0:a.WebApp)==null?void 0:r.HapticFeedback)==null?void 0:o.notificationOccurred)==null||l.call(o,"success"))}catch(c){}}}function r0(n){var s,a,r;let e=Math.max(0,Math.floor(Number(n)||0)),t=Date.now();if(e<=Kp||t-Jp<8e3)return;Kp=e,Jp=t;let i=wn||Yi();try{if(i==="gamepix"&&((s=window.GamePix)!=null&&s.updateScore))xo(),window.GamePix.updateScore(e);else if(i==="kongregate"){let o=ju||window.kongregate;(r=(a=o==null?void 0:o.stats)==null?void 0:a.submit)==null||r.call(a,"Score",e)}}catch(o){}}function a0({onSimProgress:n,onComplete:e,onCancel:t,onError:i}={}){var c,u,d,f,g,y,h,m,_,C;if(Hs){i==null||i("An ad is already in progress.");return}let s=wn||Yi();if(s==="crazygames"&&((d=(u=(c=window.CrazyGames)==null?void 0:c.SDK)==null?void 0:u.ad)!=null&&d.requestAd))try{window.CrazyGames.SDK.ad.requestAd("rewarded",{adStarted:()=>{ns()},adFinished:()=>{Mn(),jp(),e==null||e()},adError:M=>{Mn();let A=M&&typeof M=="object"?M.code||M.message:String(M||""),L=String(A).toLowerCase().includes("adblock")?"Ad blocker detected. Disable it to earn free coins.":"No rewarded video available right now. Try again shortly.";i==null||i(L)}});return}catch(M){Mn(),i==null||i("Failed to start rewarded video.");return}if(s==="playgama"&&((g=(f=window.bridge)==null?void 0:f.advertisement)!=null&&g.showRewarded))try{let M=!1,A=!1,L=()=>{var S,E;if(!A){A=!0;try{(E=(S=window.bridge.advertisement).off)==null||E.call(S,"rewarded_state_changed",D)}catch(k){}}},D=S=>{let E=String(S||"").toLowerCase();E==="opened"?ns():E==="rewarded"?M=!0:E==="closed"?(L(),Mn(),M?(jp(),e==null||e()):t==null||t("Watch the full video to claim your bonus coins.")):E==="failed"&&(L(),Mn(),i==null||i("No rewarded video available right now. Try again shortly."))};(h=(y=window.bridge.advertisement).on)==null||h.call(y,"rewarded_state_changed",D),window.bridge.advertisement.showRewarded();return}catch(M){Mn(),i==null||i("Failed to start rewarded video.");return}if(s==="gamedistribution"&&((m=window.gdsdk)!=null&&m.showAd)){In={type:"rewarded",rewardGranted:!1,onComplete:e,onCancel:t,onError:i};try{let M=window.gdsdk.showAd("rewarded");M&&typeof M.catch=="function"&&M.catch(()=>{In&&(In=null,Mn(),i==null||i("No rewarded video available right now."))});return}catch(M){In=null,Mn(),i==null||i("Failed to start rewarded video.");return}}if(s==="gamemonetize"&&((_=window.sdk)!=null&&_.showBanner)){In={type:"rewarded",rewardGranted:!0,onComplete:e,onCancel:t,onError:i};try{window.sdk.showBanner(),setTimeout(()=>{var M;if(In&&!Hs){let A=In;In=null,(M=A.onComplete)==null||M.call(A)}},2200);return}catch(M){In=null,Mn(),i==null||i("Failed to start video ad.");return}}if(s==="gamepix"&&((C=window.GamePix)!=null&&C.rewardAd)){xo(),ns();try{Promise.resolve(window.GamePix.rewardAd()).then(M=>{Mn(),M&&M.success?e==null||e():t==null||t("Watch the full video to claim your bonus coins.")}).catch(()=>{Mn(),i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(M){Mn(),i==null||i("Failed to start rewarded video.");return}}if(s==="telegram"){let M=td();if(!M||typeof M.show!="function"){i==null||i("Rewarded video is unavailable right now. Open inside Telegram and try again.");return}ns();try{Promise.resolve(M.show()).then(()=>{Mn(),e==null||e()}).catch(A=>{Mn(),A&&A.done===!1&&A.error===!1?t==null||t("Watch the full video to claim your bonus coins."):i==null||i("No rewarded video available right now. Try again shortly.")});return}catch(A){Mn(),i==null||i("Failed to start rewarded video.");return}}let a=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("sim_ad")==="1";if(ed.has(s)&&!a){setTimeout(()=>{e==null||e()},180);return}if(!(s==="web"||a)){i==null||i("Rewarded video is unavailable right now. Please try again shortly.");return}ns();let o=3;n==null||n(o);let l=setInterval(()=>{o-=1,o>0?n==null||n(o):(clearInterval(l),n==null||n(0),Mn(),e==null||e())},1e3)}function o0({minCooldownMs:n=9e4}={}){var s,a,r,o,l,c,u,d,f,g;if(Hs)return!1;let e=wn||Yi();if(e==="web"||e==="telegram"||ed.has(e))return!1;let t=Date.now(),i=e==="playgama"?Math.min(n,15e3):n;if(ks>0&&t-ks<i)return!1;try{if(e==="crazygames"&&((r=(a=(s=window.CrazyGames)==null?void 0:s.SDK)==null?void 0:a.ad)!=null&&r.requestAd))return ks=t,window.CrazyGames.SDK.ad.requestAd("midgame",{adStarted:()=>ns(),adFinished:()=>Mn(),adError:()=>Mn()}),!0;if(e==="playgama"&&((l=(o=window.bridge)==null?void 0:o.advertisement)!=null&&l.showInterstitial)){if(window.bridge.advertisement.isInterstitialSupported===!1)return!1;ks=t;let y=!1,h=()=>{var _,C;if(!y){y=!0;try{(C=(_=window.bridge.advertisement).off)==null||C.call(_,"interstitial_state_changed",m)}catch(M){}}},m=_=>{let C=String(_||"").toLowerCase();C==="opened"?ns():(C==="closed"||C==="failed")&&(h(),Mn())};return(u=(c=window.bridge.advertisement).on)==null||u.call(c,"interstitial_state_changed",m),window.bridge.advertisement.showInterstitial(),!0}if(e==="gamedistribution"&&((d=window.gdsdk)!=null&&d.showAd))return ks=t,In={type:"midgame",rewardGranted:!1},window.gdsdk.showAd("interstitial"),!0;if(e==="gamemonetize"&&((f=window.sdk)!=null&&f.showBanner))return ks=t,In={type:"midgame",rewardGranted:!1},window.sdk.showBanner(),!0;if(e==="gamepix"&&((g=window.GamePix)!=null&&g.interstitialAd))return ks=t,xo(),ns(),Promise.resolve(window.GamePix.interstitialAd()).then(()=>Mn()).catch(()=>Mn()),!0}catch(y){Mn()}return!1}async function l0(n){var t,i,s,a,r,o,l,c,u,d;let e=wn||Yi();try{if(e==="crazygames"&&((s=(i=(t=window.CrazyGames)==null?void 0:t.SDK)==null?void 0:i.data)!=null&&s.getItem)){let f=window.CrazyGames.SDK.data.getItem(n);if(f&&typeof f=="string")return JSON.parse(f)}if(e==="playgama"&&((r=(a=window.bridge)==null?void 0:a.storage)!=null&&r.get)){let f=await window.bridge.storage.get(n);if(typeof f=="string"&&f)return JSON.parse(f);if(f&&typeof f=="object")return f}if(e==="telegram"&&((l=(o=window.Telegram)==null?void 0:o.WebApp)!=null&&l.initData)&&((d=(u=(c=window.Telegram)==null?void 0:c.WebApp)==null?void 0:u.CloudStorage)!=null&&d.getItem)){let f=await new Promise(g=>{let y=!1,h=_=>{y||(y=!0,clearTimeout(m),g(_))},m=setTimeout(()=>h(null),2500);try{window.Telegram.WebApp.CloudStorage.getItem(n,(_,C)=>h(_?null:C))}catch(_){h(null)}});if(typeof f=="string"&&f)return JSON.parse(f)}}catch(f){}return null}async function c0(n,e){var s,a,r,o,l,c,u,d,f,g;let t=wn||Yi(),i=JSON.stringify(e);try{if(t==="crazygames"&&((r=(a=(s=window.CrazyGames)==null?void 0:s.SDK)==null?void 0:a.data)!=null&&r.setItem))return window.CrazyGames.SDK.data.setItem(n,i),!0;if(t==="playgama"&&((l=(o=window.bridge)==null?void 0:o.storage)!=null&&l.set))return await window.bridge.storage.set(n,i),!0;if(t==="telegram"&&((u=(c=window.Telegram)==null?void 0:c.WebApp)!=null&&u.initData)&&((g=(f=(d=window.Telegram)==null?void 0:d.WebApp)==null?void 0:f.CloudStorage)!=null&&g.setItem))return await new Promise(y=>{try{window.Telegram.WebApp.CloudStorage.setItem(n,i,(h,m)=>y(!h&&m!==!1))}catch(h){y(!1)}})}catch(y){}return!1}async function h0(n){var t,i;if((wn||Yi())!=="telegram")return null;try{let s=(t=window.Telegram)==null?void 0:t.WebApp,a=(s==null?void 0:s.initData)||"";if(!a)return null;let r=((i=s==null?void 0:s.initDataUnsafe)==null?void 0:i.start_param)||"",o=await fetch(`${dM}/api/referral`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({initData:a,startParam:r})});if(!o.ok)return null;let l=await o.json();if(!l||!l.ok)return null;let c=Math.max(0,Math.floor(Number(l.coins)||0)),u=0;try{u=Math.max(0,Math.floor(Number(localStorage.getItem(Qp)||0)||0))}catch(f){}let d=c-u;if(d>0){try{localStorage.setItem(Qp,String(c))}catch(f){}typeof n=="function"&&n(d,l)}return{ok:!0,delta:Math.max(0,d),total:c,rewarded:!!l.rewarded,inviteeReward:Math.max(0,Math.floor(Number(l.inviteeReward)||0))}}catch(s){return null}}async function u0(){var a,r,o,l;if((wn||Yi())!=="telegram")return{ok:!1,reason:"unsupported"};let e=(a=window.Telegram)==null?void 0:a.WebApp,t=(o=(r=e==null?void 0:e.initDataUnsafe)==null?void 0:r.user)==null?void 0:o.id;if(!t)return{ok:!1,reason:"no_user"};let i=`${fM}?startapp=ref_${t}`,s="Come play Magic Coin Pusher with me! Join via my link and get +40 Bonus Coins!";if(typeof(e==null?void 0:e.openTelegramLink)=="function")return e.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(i)}&text=${encodeURIComponent(s)}`),{ok:!0,mode:"share",link:i};try{if((l=navigator.clipboard)!=null&&l.writeText)return await navigator.clipboard.writeText(i),{ok:!0,mode:"copy",link:i}}catch(c){}return{ok:!1,reason:"no_share",link:i}}var Xp,Yp,ed,wn,zs,Wc,Vc,Hs,ks,$p,qp,ju,go,Zp,Kp,Jp,aa,Qu,xr,In,dM,fM,Qp,So=ni(()=>{Xp=["crazygames","playgama","gamemonetize","gamedistribution","gamepix","kongregate","gameflare","portal","telegram","web"],Yp=new Set(["crazygames","playgama","gamemonetize","gamedistribution","gamepix","telegram"]),ed=new Set(["kongregate","gameflare","portal"]),wn="",zs=!1,Wc=null,Vc=!1,Hs=!1,ks=0,$p=0,qp=!1,ju=null,go=null,Zp=!1,Kp=-1,Jp=0,aa=!1,Qu=!1,xr={onAdBegin:null,onAdEnd:null},In=null;dM="https://referral.doxob.dpdns.org",fM="https://t.me/MagicCoinPusherBot/magiccoinpusher",Qp="mcp_ref_claimed"});var fn,Mo,pM,nd,nt,id=ni(()=>{fn="assets/audio/",Mo={normal:`${fn}bgm_normal.mp3`,minigame:`${fn}bgm_minigame.mp3`,jackpot:`${fn}bgm_jackpot.mp3`},pM={button:`${fn}button.mp3`,insert_0:`${fn}insert_0.mp3`,insert_1:`${fn}insert_1.mp3`,pin_0:`${fn}pin_0.mp3`,pin_1:`${fn}pin_1.mp3`,pin_2:`${fn}pin_2.mp3`,landSteel_0:`${fn}land_steel_0.mp3`,landSteel_1:`${fn}land_steel_1.mp3`,landPile_0:`${fn}land_pile_0.mp3`,landPile_1:`${fn}land_pile_1.mp3`,bounce:`${fn}bounce.mp3`,rustle:`${fn}rustle.mp3`,pitEmpty:`${fn}pit_empty.mp3`,pitPile:`${fn}pit_pile.mp3`,sweep:`${fn}sweep.mp3`,cursorHit:`${fn}cursor_hit.mp3`,bonusTrigger:`${fn}bonus_trigger.mp3`,reelStop:`${fn}reel_stop.mp3`,winSmall:`${fn}win_small.mp3`,winJackpot:`${fn}win_jackpot.mp3`,maryTick:`${fn}mary_tick.mp3`,maryOut:`${fn}mary_out.mp3`,stackStep:`${fn}stack_step.mp3`,hatBig:`${fn}hat_big.mp3`,rankUp:`${fn}rank_up.mp3`},nd=class{constructor(){this.muted=!1,this.adMuted=!1,this.bgmEnabled=!0,this.sfxEnabled=!0,this.paused=!1,this.initialized=!1,this.unlocked=!1,this.bgmMood="normal",this.bgmDucked=!1,this.bgmWanted=!1,this.activeBgmSrc="",this.bgmPlaying=!1,this.bgmPlayer=null,this.sfxPool=[],this.sfxCursor=0,this.lastVariant=new Map,this.lastError="",this.lastPinTs=0,this.lastLandTs=0,this.lastBounceTs=0,this.lastPitTs=0,this.lastRustleTs=0,this.lastTickTs=0}createAudioEl(e=!1){if(typeof Audio!="function")return null;let t=new Audio;return t.loop=e,t.preload="auto",t}preload(){if(!this.initialized){this.initialized=!0;try{this.bgmPlayer=this.createAudioEl(!0),this.bgmPlayer&&(this.bgmPlayer.src=Mo.normal,this.activeBgmSrc=Mo.normal,this.bgmPlayer.volume=this.getTargetBgmVolume());for(let e=0;e<12;e++){let t=this.createAudioEl(!1);t&&this.sfxPool.push(t)}}catch(e){this.lastError=String(e||"init_err")}}}ensureContext(){return this.initialized||this.preload(),this.unlocked=!0,this.bgmPlayer}isSilenced(){return this.muted||this.adMuted||this.paused}getTargetBgmVolume(){return this.isSilenced()||!this.bgmEnabled?0:this.bgmDucked?.14:this.bgmMood==="jackpot"?.38:this.bgmMood==="minigame"?.32:.26}syncBgmVolume(){if(this.bgmPlayer)try{this.bgmPlayer.volume=this.getTargetBgmVolume()}catch(e){}}stopAllSfx(){for(let e of this.sfxPool)try{e.pause(),e.currentTime=0}catch(t){}}startBgm(){if(this.bgmWanted=!0,this.initialized||this.preload(),this.isSilenced()||!this.bgmEnabled||!this.bgmPlayer)return;let e=Mo[this.bgmMood]||Mo.normal;try{this.activeBgmSrc!==e&&(this.bgmPlayer.pause(),this.bgmPlayer.src=e,this.activeBgmSrc=e,this.bgmPlaying=!1),this.bgmPlayer.volume=this.getTargetBgmVolume();let t=this.bgmPlayer.play();t&&typeof t.then=="function"?t.then(()=>{this.bgmPlaying=!0}).catch(()=>{}):this.bgmPlaying=!0}catch(t){}}stopBgm(){this.bgmWanted=!1,this.pauseBgmOnly()}pauseBgmOnly(){if(this.bgmPlaying=!1,!!this.bgmPlayer)try{this.bgmPlayer.pause()}catch(e){}}setBgmMood(e="normal"){let t=Mo[e]?e:"normal";this.bgmMood!==t&&(this.bgmMood=t,this.bgmWanted&&!this.isSilenced()&&this.bgmEnabled&&this.startBgm())}setBgmDucking(e){let t=!!e;this.bgmDucked!==t&&(this.bgmDucked=t,this.syncBgmVolume())}setBgmEnabled(e){this.bgmEnabled=!!e,this.bgmEnabled&&!this.isSilenced()?this.startBgm():this.pauseBgmOnly(),this.syncBgmVolume()}setSfxEnabled(e){this.sfxEnabled=!!e,this.sfxEnabled||this.stopAllSfx()}setAdMuted(e){this.adMuted=!!e,this.adMuted?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm(),this.syncBgmVolume()}setPaused(e){this.paused=!!e,this.paused?(this.pauseBgmOnly(),this.stopAllSfx()):!this.isSilenced()&&this.bgmEnabled&&this.bgmWanted&&this.unlocked&&this.startBgm()}setMuted(e){this.muted=!!e,this.bgmEnabled=!this.muted,this.sfxEnabled=!this.muted,this.muted?(this.pauseBgmOnly(),this.stopAllSfx()):this.isSilenced()||this.startBgm(),this.syncBgmVolume()}isMuted(){return this.muted||!this.bgmEnabled&&!this.sfxEnabled}getStatus(){return{mode:"web_audio_mp3",muted:this.muted,adMuted:this.adMuted,bgmEnabled:this.bgmEnabled,sfxEnabled:this.sfxEnabled,poolSize:this.sfxPool.length,bgmPlaying:this.bgmPlaying,lastError:this.lastError}}pickVariant(e){var a;if(!Array.isArray(e)||e.length===0)return null;if(e.length===1)return e[0];let t=e[0],i=(a=this.lastVariant.get(t))!=null?a:-1,s=Math.floor(Math.random()*e.length);return s===i&&(s=(s+1)%e.length),this.lastVariant.set(t,s),e[s]}playSfx(e,t=.78){if(this.isSilenced()||!this.sfxEnabled)return!1;this.initialized||this.preload();let i=pM[e];if(!i||!this.sfxPool.length)return!1;let s=this.sfxPool[this.sfxCursor%this.sfxPool.length];this.sfxCursor=(this.sfxCursor+1)%this.sfxPool.length;let a=Math.max(.08,Math.min(1,t));try{s.pause(),s.src=i,s.currentTime=0,s.volume=a;let r=s.play();return r&&typeof r.catch=="function"&&r.catch(()=>{}),!0}catch(r){return this.lastError=String(r||"play_err"),!1}}testAudioNow(){return this.ensureContext(),this.sfxEnabled||(this.sfxEnabled=!0),this.muted&&(this.muted=!1),this.playSfx("winSmall",.92),this.bgmEnabled&&this.startBgm(),this.getStatus()}playButtonClick(){this.playSfx("button",.65)}playCoinInsert(){this.playSfx(this.pickVariant(["insert_0","insert_1"]),.88)}playPinBounce(e=0,t=2.4){let i=performance.now();if(i-this.lastPinTs<42)return;this.lastPinTs=i;let s=Math.min(.88,.42+t*.12);this.playSfx(this.pickVariant(["pin_0","pin_1","pin_2"]),s)}playCoinLand(e=0,t=3,i="upper",s=1){let a=performance.now();if(a-this.lastLandTs<45)return;this.lastLandTs=a;let r=s>=2?this.pickVariant(["landPile_0","landPile_1"]):this.pickVariant(["landSteel_0","landSteel_1"]);this.playSfx(r,Math.min(.96,.52+t*.11))}playCoinBounce(e=0,t=1){let i=performance.now();i-this.lastBounceTs<62||(this.lastBounceTs=i,this.playSfx(t>=3?"landPile_0":"bounce",.56))}playCoinPileRustle(e=0,t=.6){let i=performance.now();i-this.lastRustleTs<120||(this.lastRustleTs=i,this.playSfx("rustle",Math.min(.72,.34+t*.34)))}playPitImpact(e=-.45,t=0,i=2.4){let s=performance.now();s-this.lastPitTs<48||(this.lastPitTs=s,this.playSfx(t>=3?"pitPile":"pitEmpty",Math.min(.98,.62+i*.12)))}playCoinCollect(){this.playSfx("pitPile",.72)}playPitSweep(){this.playSfx("sweep",.9)}playCursorHit(){this.playSfx("cursorHit",.88)}playBonusTrigger(){this.playSfx("bonusTrigger",.86)}playReelStop(){this.playSfx("reelStop",.78)}playWinFanfare(e=!1){this.playSfx(e?"winJackpot":"winSmall",e?.96:.86)}playMaryTick(e=0,t=!1){let i=performance.now();!t&&i-this.lastTickTs<52||(this.lastTickTs=i,this.playSfx(t?"maryOut":"maryTick",t?.8:.6))}playStackStep(){this.playSfx("stackStep",.82)}playHatReveal(e=!1){this.playSfx(e?"hatBig":"bonusTrigger",e?.9:.76)}playRankUp(){this.playSfx("rankUp",.96)}},nt=new nd});function mM(n=64){let i=an(512,64),s=i.getContext("2d"),a=an(512,64),r=a.getContext("2d"),o=an(512,64),l=o.getContext("2d"),c=s.createImageData(512,64),u=r.createImageData(512,64),d=l.createImageData(512,64);for(let h=0;h<512;h++){let m=h/512*n*Math.PI*2,_=Math.sin(m),C=Math.cos(m),M=.5+.5*_,A=202+M*48,L=200+M*48,D=196+M*46,S=-C*.42,E=Math.sqrt(Math.max(.15,1-S*S)),k=Math.round((S*.5+.5)*255),O=Math.round((E*.5+.5)*255);for(let B=0;B<64;B++){let U=(B*512+h)*4,V=B/63,N=Math.min(V,1-V),Z=N<.14?.46+.54*(N/.14):1,ee=.92+.1*Math.sin(V*Math.PI);c.data[U]=Math.min(255,Math.round(A*Z*ee)),c.data[U+1]=Math.min(255,Math.round(L*Z*ee)),c.data[U+2]=Math.min(255,Math.round(D*Z*ee)),c.data[U+3]=255;let q=(V-.5)*.52;u.data[U]=k,u.data[U+1]=Math.round((q*.5+.5)*255),u.data[U+2]=O,u.data[U+3]=255;let xe=Math.round((.22-M*.08+(1-Z)*.18)*255);d.data[U]=xe,d.data[U+1]=xe,d.data[U+2]=xe,d.data[U+3]=255}}s.putImageData(c,0,0),r.putImageData(u,0,0),l.putImageData(d,0,0);let f=new rn(i);f.colorSpace=kt,f.wrapS=Mi,f.wrapT=Nn,f.anisotropy=16;let g=new rn(a);g.wrapS=Mi,g.wrapT=Nn,g.anisotropy=16;let y=new rn(o);return y.wrapS=Mi,y.wrapT=Nn,y.anisotropy=16,{map:f,normalMap:g,roughnessMap:y}}function Yc(){if(Xc)return Xc;let n=Jn("assets/coin-steel-albedo.jpg",{srgb:!0,anisotropy:16}),e=Jn("assets/coin-normal.png",{srgb:!1,anisotropy:16}),t=Jn("assets/coin-rough.jpg",{srgb:!1,anisotropy:16}),i=Jn("assets/coin-matcap.jpg",{srgb:!0,mipmaps:!1,anisotropy:8});return Xc={face:{map:n.texture,normalMap:e.texture,roughnessMap:t.texture},edge:mM(128),matcap:i.texture,ready:Promise.all([n.ready,e.ready,t.ready,i.ready])},Xc}var Xc,sd=ni(()=>{ts();Os();Xc=null});function d0(n=Math.random){let e=n(),t=0;for(let i=0;i<rd.length;i++)if(t+=rd[i].prob,e<t)return rd[i].id;return"miss"}function f0(){return["LV 1","LV 2","LV 3","MEGA POOL","SPINS"]}function Ws(n){return{jp1:"LV 1",jp2:"LV 2",jp3:"LV 3",all_bonus:"MEGA POOL"}[n]||"MAGIC LINE"}function _r(n=Date.now()){let e=new Date(n),t=e.getFullYear(),i=String(e.getMonth()+1).padStart(2,"0"),s=String(e.getDate()).padStart(2,"0");return`${t}-${i}-${s}`}var yr,ut,rd,vo=ni(()=>{yr={GAME_TITLE:"MAGIC COIN PUSHER",SHORT_TITLE:"MAGIC PUSHER",CLOUD_SYNC_INTERVAL_SEC:20,MIDGAME_AD_COOLDOWN_MS:9e4},ut={WELCOME_COINS:99,ENERGY_CAP:20,ENERGY_INTERVAL_SEC:600,AD_REWARD_COINS:40,AD_DAILY_LIMIT:12,AD_COOLDOWN_SEC:25,RELIEF_COINS:20,RELIEF_DAILY_LIMIT:1,SIGN_IN_REWARDS:[25,30,40,50,60,80,100],INSERT_MANUAL_COOLDOWN:.16,INSERT_HOLD_COOLDOWN:.22,FRUIT_INIT_SCORES:[12,14,16,18,14,16,12,15],FRUIT_MAX_SCORE:32,FRUIT_RESET_MIN:10,FRUIT_RESET_MAX:13,FRUIT_PASS_GAIN:1,FRUIT_OUT_PENALTY:2,FRUIT_LINE_RAIN_RATIO:.3,FRUIT_ALL_RAIN_COINS:30,COMBO_MULTIPLIERS:[1,1,1.18,1.35],JACKPOTS:{jp1:{init:80,min:80,max:160,step:.04,rainCoins:30},jp2:{init:180,min:180,max:360,step:.05,rainCoins:40},jp3:{init:380,min:380,max:700,step:.06,rainCoins:45},allPool:{init:800,min:800,max:2e3,step:.1,rainCoins:50}},HAT_PRIZES:[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],MARY_MAX_ROUNDS:5,MARY_FIXED_DECEL_STEPS:4,MARY_ITEM_RAIN_RATIO:.44,MARY_JACKPOT_BASE:14,STACK_DURATION_SEC:15,STACK_FREE_COINS:5,STACK_MULTIPLIERS:[1,2,4,8,15,30],STACK_BASE_PER_MULT:1.5,STACK_MAX_RAIN:45},rd=[{id:"all_bonus",tier:"Grand",label:"Mega Full Board",prob:4e-4},{id:"jp3",tier:"Grand",label:"LV 3 Bottom Row",prob:35e-5},{id:"jp2",tier:"Grand",label:"LV 2 Top Row",prob:7e-4},{id:"jp1",tier:"Grand",label:"LV 1 Mid Row",prob:.0016},{id:"fruit_all",tier:"Bonus",label:"Full Fruit Sweep",prob:.0042},{id:"mini_stack",tier:"Bonus",label:"Coin Stack (Diag x2)",prob:.013},{id:"mini_mary",tier:"Bonus",label:"Magic Wheel (Diag x2)",prob:.019},{id:"mini_hats",tier:"Bonus",label:"Magic Hats (2 Magicians)",prob:.026},{id:"double_line",tier:"Base",label:"Double Fruit Line",prob:.03},{id:"single_line",tier:"Base",label:"Single Fruit Line",prob:.195},{id:"miss",tier:"Normal",label:"Standard Push (Tease)",prob:.70975}]});function cd(){let s={cx:682,cy:252,r:34},a=100,r=568,o=90,l=15,c=356,u=[{key:"bgm",title:"Music",sub:"Original upbeat arcade soundtrack",x:a,y:c,w:r,h:o},{key:"sfx",title:"Sound FX",sub:"Metallic 3D coin drops & chime effects",x:a,y:c+(o+l),w:r,h:o},{key:"lock",title:"Lock Aim",sub:"Hold aim angle / Auto-swing chute",x:a,y:c+2*(o+l),w:r,h:o}],d=c+3*(o+l)+18,f=72,g=14,y=[{key:"testAudio",label:"Test Arcade Audio",x:a,y:d,w:r,h:f},{key:"rules",label:"How to Play & Odds",x:a,y:d+(f+g),w:r,h:f},{key:"supply",label:"Free Coins / Daily Bonus",x:a,y:d+2*(f+g),w:r,h:f}];return{px:64,py:230,pw:640,ph:868,closeCircle:s,toggles:u,actions:y,closeBtn:{x:244,y:1004,w:280,h:66}}}function hd(){return{px:42,py:136,pw:684,ph:1078,closeCircle:{cx:704,cy:158,r:34},listRect:{x:64,y:260,w:640,h:728},footerRect:{x:70,y:1038,w:628,h:64},shareBtn:{x:166,y:1118,w:436,h:70}}}function ud(n){let e=Math.max(0,Math.floor(n||0)),t=0,i=null,s=null;for(let a=la.length-1;a>=0;a--){let r=la[a];e>=r.score?(t++,i=r):s||(s=r)}return{title:i?i.unlockTitle:"Apprentice",color:i?i.titleColor:"#ffe29c",nextTarget:s?s.score:0,nextMaster:s,defeatedCount:t}}function dd(){let e=!!Ri().hasReferral,t=e?["ad","signin","relief","invite"]:["ad","signin","relief"],i=620,s=(768-i)*.5,a=e?80:88,r=e?14:18,o=e?504:514,l=t.map((g,y)=>({action:g,x:s+44,y:o+y*(a+r),w:i-88,h:a})),c=l[l.length-1].y+a,u=e?{x:254,y:c+54,w:260,h:70}:{x:254,y:c+56,w:260,h:72},d=e?316:326,f=u.y+u.h+(e?32:34)-d;return{showAdBtn:!0,px:s,py:d,pw:i,ph:f,btnRects:l,closeBtn:u,statusY:c+28}}function g0(n,e){if(e.length){n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let t=1;t<e.length;t++)n.lineTo(e[t][0],e[t][1]);n.closePath()}}function Pt(n,e,t,i,s,a){n.beginPath(),n.roundRect?n.roundRect(e,t,i,s,a):n.rect(e,t,i,s)}function oa(n,e,t,i,s,a){n.save(),n.beginPath();for(let r=0;r<10;r++){let o=-Math.PI*.5+r*Math.PI/5,l=r%2===0?i:s,c=e+Math.cos(o)*l,u=t+Math.sin(o)*l;r===0?n.moveTo(c,u):n.lineTo(c,u)}n.closePath(),n.fillStyle=a,n.fill(),n.restore()}function vM(n,e,t,i,s=1){let a=i*2.55,r=n.createRadialGradient(e,t,i*.25,e,t,a);r.addColorStop(0,`rgba(255, 246, 200, ${(.88*s).toFixed(3)})`),r.addColorStop(.38,`rgba(255, 198, 72, ${(.56*s).toFixed(3)})`),r.addColorStop(.72,`rgba(255, 148, 36, ${(.18*s).toFixed(3)})`),r.addColorStop(1,"rgba(255, 140, 20, 0)"),n.fillStyle=r,n.beginPath(),n.arc(e,t,a,0,Math.PI*2),n.fill(),n.fillStyle="#4c2c0e",n.beginPath(),n.arc(e,t,i*1.12,0,Math.PI*2),n.fill();let o=n.createRadialGradient(e-i*.22,t-i*.22,i*.1,e,t,i);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,s>.8?"#fff2b0":"#ffdc80"),o.addColorStop(.85,"#e89624"),o.addColorStop(1,"#9c520c"),n.fillStyle=o,n.beginPath(),n.arc(e,t,i,0,Math.PI*2),n.fill(),n.fillStyle="rgba(255, 255, 255, 0.85)",n.beginPath(),n.ellipse(e-i*.32,t-i*.34,i*.3,i*.18,-.5,0,Math.PI*2),n.fill()}function ad(n,e,t,i,s=1){if(n.save(),n.translate(t,i),n.scale(s,s),e==="FAN"){let l=-Math.PI*.97,c=-Math.PI*.36,u=["#f22626","#ff8c18","#ffe42c","#28d840","#20c4f6","#ffffff"],d=(c-l)/u.length;n.fillStyle="rgba(20, 26, 40, 0.25)",n.beginPath(),n.moveTo(10,24),n.arc(10,24,40,l,c),n.closePath(),n.fill(),u.forEach((f,g)=>{let y=l+g*d,h=y+d+.015;n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,y,h),n.closePath(),n.fillStyle=f,n.fill()}),n.beginPath(),n.moveTo(8,21),n.arc(8,21,39*.56,l,c),n.closePath(),n.fillStyle="#f8fbff",n.fill(),n.strokeStyle="#30445e",n.lineWidth=1.6;for(let f=0;f<=7;f++){let g=l+f*(c-l)/7;n.beginPath(),n.moveTo(8,21),n.lineTo(8+Math.cos(g)*39,21+Math.sin(g)*39),n.stroke()}n.strokeStyle="#20324a",n.lineWidth=2.6,n.beginPath(),n.moveTo(8,21),n.arc(8,21,39,l,c),n.closePath(),n.stroke(),n.fillStyle="#e0e8f4",n.beginPath(),n.arc(8,21,3.6,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="HAT"){for(let[o,l]of[[-7,-.22],[8,.24]])n.save(),n.translate(o,-10),n.rotate(l),n.fillStyle="#ffffff",n.strokeStyle="#261c42",n.lineWidth=2.2,n.beginPath(),n.ellipse(0,-6,6.2,13.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#ff88b2",n.beginPath(),n.ellipse(0,-5,3.1,8.5,0,0,Math.PI*2),n.fill(),n.restore();n.save(),n.translate(-14,-10),n.rotate(-.65),n.fillStyle="#202636",n.fillRect(-2.4,-14,4.8,22),n.fillStyle="#ffffff",n.fillRect(-2.4,-14,4.8,6),n.restore();let a=n.createLinearGradient(-18,-4,18,22);a.addColorStop(0,"#6a7cff"),a.addColorStop(.45,"#3b3ea8"),a.addColorStop(1,"#1e1c5c"),n.fillStyle=a,n.strokeStyle="#18143c",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-2),n.lineTo(18,-2),n.lineTo(14,21),n.quadraticCurveTo(0,26,-14,21),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#ff4468",n.fillRect(-16,4,32,6.5);let r=n.createLinearGradient(-25,-4,25,2);r.addColorStop(0,"#7898ff"),r.addColorStop(.5,"#3c4ec8"),r.addColorStop(1,"#202870"),n.fillStyle=r,n.beginPath(),n.ellipse(0,-2,24.5,7.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#12102a",n.beginPath(),n.ellipse(0,-2.5,16,4.2,0,0,Math.PI*2),n.fill(),oa(n,19,-17,6.2,2.8,"#ffe868")}else if(e==="BOX")n.fillStyle="#22b2f2",n.strokeStyle="#18507c",n.lineWidth=2.2,n.beginPath(),n.moveTo(-21,-7),n.lineTo(2,2),n.lineTo(2,24),n.lineTo(-21,13),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#1484c8",n.beginPath(),n.moveTo(2,2),n.lineTo(22,-8),n.lineTo(22,13),n.lineTo(2,24),n.closePath(),n.fill(),n.stroke(),oa(n,-10,9,6.4,2.8,"#ffe458"),oa(n,12,8,6.2,2.6,"#ffcf38"),n.fillStyle="#ffdf38",n.strokeStyle="#9c6404",n.lineWidth=2.2,n.beginPath(),n.moveTo(-23,-13),n.lineTo(0,-22),n.lineTo(24,-14),n.lineTo(2,-4),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#f2b814",n.beginPath(),n.moveTo(-23,-13),n.lineTo(2,-4),n.lineTo(2,3),n.lineTo(-23,-6),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#d69408",n.beginPath(),n.moveTo(2,-4),n.lineTo(24,-14),n.lineTo(24,-7),n.lineTo(2,3),n.closePath(),n.fill(),n.stroke();else if(e==="ORB"){n.fillStyle="rgba(20, 20, 28, 0.25)",n.beginPath(),n.ellipse(0,23,17,5,0,0,Math.PI*2),n.fill();let a=n.createLinearGradient(-16,10,16,22);a.addColorStop(0,"#ffae42"),a.addColorStop(.5,"#f05a1c"),a.addColorStop(1,"#9c2208"),n.fillStyle=a,n.strokeStyle="#5c1808",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,11),n.lineTo(14,11),n.lineTo(18,21),n.quadraticCurveTo(0,27,-18,21),n.closePath(),n.fill(),n.stroke(),n.strokeStyle="#ffe878",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,16),n.quadraticCurveTo(0,20,14,16),n.stroke();let r=n.createRadialGradient(-7,-10,3,0,-2,22);r.addColorStop(0,"#eaff88"),r.addColorStop(.32,"#86f628"),r.addColorStop(.76,"#1eb824"),r.addColorStop(1,"#0a6416"),n.fillStyle=r,n.strokeStyle="#12541a",n.lineWidth=2.4,n.beginPath(),n.arc(0,-3,20,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 255, 240, 0.72)",n.beginPath(),n.ellipse(-7,-11,6.2,4,-.5,0,Math.PI*2),n.fill()}else if(e==="GEM"){n.save(),n.rotate(.11);let a=n.createLinearGradient(-20,-20,20,20);a.addColorStop(0,"#5eff78"),a.addColorStop(.5,"#26d658"),a.addColorStop(1,"#129c3a"),n.fillStyle=a,n.strokeStyle="#0c5c24",n.lineWidth=2.4,Pt(n,-21,-21,42,42,5),n.fill(),n.stroke(),n.strokeStyle="rgba(220, 255, 228, 0.6)",n.lineWidth=1.5,Pt(n,-17,-17,34,34,3),n.stroke();let r=[],o=[];for(let c=0;c<5;c++){let u=-Math.PI*.5+c*Math.PI*2/5;r.push([Math.cos(u)*16.5,Math.sin(u)*16.5]),o.push([Math.cos(u)*9.2,Math.sin(u)*9.2])}let l=n.createRadialGradient(-4,-5,2,0,0,17);l.addColorStop(0,"#ffc4ff"),l.addColorStop(.42,"#f24cf2"),l.addColorStop(1,"#9c10b8"),g0(n,r),n.fillStyle=l,n.fill(),n.strokeStyle="#620878",n.lineWidth=2,n.stroke(),n.strokeStyle="rgba(255, 224, 255, 0.72)",n.lineWidth=1.4,g0(n,o),n.stroke();for(let c=0;c<5;c++)n.beginPath(),n.moveTo(r[c][0],r[c][1]),n.lineTo(o[c][0],o[c][1]),n.stroke();n.restore()}else if(e==="UMBRELLA")n.save(),n.rotate(.48),n.strokeStyle="#d82058",n.lineWidth=4.2,n.lineCap="round",n.beginPath(),n.moveTo(0,-24),n.lineTo(0,18),n.arc(-5,18,5,0,Math.PI),n.stroke(),n.beginPath(),n.arc(0,4,23,Math.PI,0),n.quadraticCurveTo(15,0,8,4),n.quadraticCurveTo(0,0,-8,4),n.quadraticCurveTo(-15,0,-23,4),n.closePath(),n.fillStyle="#5eb6ff",n.fill(),n.save(),n.clip(),n.fillStyle="#f262a8",n.fillRect(-25,-22,12,30),n.fillRect(-5,-22,10,30),n.fillRect(13,-22,12,30),n.restore(),n.strokeStyle="#36245e",n.lineWidth=2.3,n.stroke(),n.strokeStyle="rgba(54, 36, 94, 0.65)",n.lineWidth=1.6,n.beginPath(),n.moveTo(0,-19),n.quadraticCurveTo(-10,-8,-8,4),n.moveTo(0,-19),n.quadraticCurveTo(10,-8,8,4),n.stroke(),n.fillStyle="#fff4c4",n.beginPath(),n.arc(0,-23,3.2,0,Math.PI*2),n.fill(),n.stroke(),n.restore();else if(e==="POT"){n.strokeStyle="#20748e",n.lineWidth=4.6,n.beginPath(),n.arc(14,3,9.5,-Math.PI*.45,Math.PI*.55),n.stroke(),n.fillStyle="#68d4e6",n.strokeStyle="#185468",n.lineWidth=2.2,n.beginPath(),n.moveTo(-14,2),n.quadraticCurveTo(-24,-4,-22,-14),n.lineTo(-16,-11),n.quadraticCurveTo(-16,-4,-10,-4),n.closePath(),n.fill(),n.stroke();let a=n.createRadialGradient(-5,-2,3,0,5,20);a.addColorStop(0,"#d6fbff"),a.addColorStop(.45,"#5ad0e6"),a.addColorStop(1,"#1e7894"),n.fillStyle=a,n.beginPath(),n.ellipse(0,6,17,15.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.strokeStyle="#ffe474",n.lineWidth=2.6,n.beginPath(),n.moveTo(-15,7),n.quadraticCurveTo(0,13,15,7),n.stroke(),n.fillStyle="#ffd848",n.strokeStyle="#6e4604",n.lineWidth=2,n.beginPath(),n.ellipse(0,-10,12,4.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.arc(0,-15,4.2,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="CUPS"){let a=(r,o,l,c,u,d=1)=>{n.save(),n.translate(r,o),n.scale(d,d);let f=n.createLinearGradient(-10,-12,10,12);f.addColorStop(0,l),f.addColorStop(.55,c),f.addColorStop(1,u),n.fillStyle=f,n.strokeStyle="#182430",n.lineWidth=2,n.beginPath(),n.moveTo(-8,-12),n.lineTo(8,-12),n.lineTo(12,12),n.quadraticCurveTo(0,16,-12,12),n.closePath(),n.fill(),n.stroke(),n.fillStyle=l,n.beginPath(),n.ellipse(0,-12,8,3.2,0,0,Math.PI*2),n.fill(),n.stroke(),n.restore()};a(0,-5,"#ffe878","#f6a824","#b45c04",.96),a(-12,7,"#78e6ff","#1ca8ec","#0c5c94",.98),a(12,9,"#88ff78","#22cc3c","#0e7420",.98),n.fillStyle="#ff384c",n.strokeStyle="#680814",n.lineWidth=1.6,n.beginPath(),n.arc(0,19,4.8,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="MAGICIAN"){n.fillStyle="#f29a58",n.strokeStyle="#5a220c",n.lineWidth=2,n.beginPath(),n.arc(-15,9,4.8,0,Math.PI*2),n.arc(15,9,4.8,0,Math.PI*2),n.fill(),n.stroke();let a=n.createRadialGradient(-4,5,2,0,9,17);a.addColorStop(0,"#ffd8a8"),a.addColorStop(.65,"#f29c56"),a.addColorStop(1,"#c65c20"),n.fillStyle=a,n.strokeStyle="#521e0a",n.lineWidth=2.4,n.beginPath(),n.arc(0,9,15.5,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="rgba(255, 84, 92, 0.42)",n.beginPath(),n.arc(-8.5,11.5,3.8,0,Math.PI*2),n.arc(8.5,11.5,3.8,0,Math.PI*2),n.fill();for(let o of[-5.5,5.5])n.fillStyle="#ffffff",n.beginPath(),n.ellipse(o,5.5,3.4,4.2,0,0,Math.PI*2),n.fill(),n.fillStyle="#181024",n.beginPath(),n.arc(o,6,2,0,Math.PI*2),n.fill();n.fillStyle="#ff4438",n.beginPath(),n.arc(0,10.2,3.6,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#a83c10",n.strokeStyle="#481404",n.lineWidth=1.8,n.beginPath(),n.moveTo(0,13.5),n.quadraticCurveTo(-7,11,-13,15.5),n.quadraticCurveTo(-7,19.5,0,16),n.quadraticCurveTo(7,19.5,13,15.5),n.quadraticCurveTo(7,11,0,13.5),n.closePath(),n.fill(),n.stroke();let r=n.createLinearGradient(-18,-24,18,-2);r.addColorStop(0,"#ff80f6"),r.addColorStop(.48,"#c636e6"),r.addColorStop(1,"#6a129c"),n.fillStyle=r,n.strokeStyle="#3a0858",n.lineWidth=2.4,n.beginPath(),n.moveTo(-18,-22),n.quadraticCurveTo(0,-26,18,-22),n.lineTo(14,-4),n.lineTo(-14,-4),n.closePath(),n.fill(),n.stroke(),oa(n,-6,-15,4.2,1.9,"#fff078"),oa(n,7,-12,3.6,1.6,"#fff078"),n.fillStyle="#9a24c4",n.beginPath(),n.ellipse(0,-4,24,5.2,0,0,Math.PI*2),n.fill(),n.stroke()}else if(e==="OUT"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#f43e48"),a.addColorStop(.7,"#980a14"),a.addColorStop(1,"#3c0206"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#ffa0a8",n.lineWidth=2.6,n.stroke(),n.font='900 16px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("OUT",0,1)}else if(e==="X2"){let a=n.createRadialGradient(0,-4,3,0,0,22);a.addColorStop(0,"#ffe868"),a.addColorStop(.65,"#f29210"),a.addColorStop(1,"#984204"),n.fillStyle=a,n.beginPath(),n.arc(0,0,21,0,Math.PI*2),n.fill(),n.strokeStyle="#fff6b4",n.lineWidth=2.6,n.stroke(),n.font='900 20px Impact, "Arial Black", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillStyle="#ffffff",n.fillText("x2",0,1)}n.restore()}function od(n="idleA"){let e=n==="flash",t=n==="idleB"?1:0,i=512,s=280,a=an(i,s),r=a.getContext("2d"),o=i*.5,l=s*.56,c=(h,m=1)=>{h.beginPath(),h.moveTo(o-194*m,l-34*m),h.quadraticCurveTo(o-166*m,l-82*m,o-102*m,l-58*m),h.quadraticCurveTo(o-60*m,l-46*m,o-44*m,l-78*m),h.quadraticCurveTo(o,l-134*m,o+44*m,l-78*m),h.quadraticCurveTo(o+60*m,l-46*m,o+102*m,l-58*m),h.quadraticCurveTo(o+166*m,l-82*m,o+194*m,l-34*m),h.lineTo(o+160*m,l+56*m),h.quadraticCurveTo(o+144*m,l+88*m,o+102*m,l+90*m),h.lineTo(o-102*m,l+90*m),h.quadraticCurveTo(o-144*m,l+88*m,o-160*m,l+56*m),h.closePath()};if(r.save(),e){let h=r.createRadialGradient(o,l,24,o,l,i*.46);h.addColorStop(0,"rgba(255, 250, 195, 0.96)"),h.addColorStop(.55,"rgba(255, 196, 62, 0.58)"),h.addColorStop(1,"rgba(255, 160, 40, 0)"),r.fillStyle=h,r.fillRect(0,0,i,s)}r.shadowColor="rgba(0, 0, 0, 0.72)",r.shadowBlur=16,r.shadowOffsetY=6,c(r,1);let u=r.createLinearGradient(o,l-120,o,l+94);u.addColorStop(0,"#fff4be"),u.addColorStop(.48,"#e6b856"),u.addColorStop(1,"#9a681c"),r.fillStyle=u,r.fill(),r.shadowColor="transparent",c(r,.87);let d=r.createLinearGradient(o,l-105,o,l+84);d.addColorStop(0,e?"#b22430":"#640c16"),d.addColorStop(.55,e?"#88141e":"#3a060c"),d.addColorStop(1,e?"#9c1c26":"#4e0912"),r.fillStyle=d,r.fill(),r.strokeStyle=e?"#ffffff":"#ffe8a4",r.lineWidth=3,r.stroke(),[[-182,-32],[-156,-58],[-118,-62],[-78,-54],[-42,-74],[0,-104],[42,-74],[78,-54],[118,-62],[156,-58],[182,-32],[172,6],[156,44],[134,72],[98,82],[60,82],[20,82],[-20,82],[-60,82],[-98,82],[-134,72],[-156,44],[-172,6]].forEach(([h,m],_)=>{let C=e?1.25:(_+t)%2===0?1.12:.78;vM(r,o+h,l+m,e?8.2:7,C)}),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 44px Georgia, "Times New Roman", serif',r.strokeStyle="#1e0406",r.lineWidth=7,r.strokeText("BONUS",o,l-18),r.fillStyle=e?"#ffffff":"#fff0b4",r.fillText("BONUS",o,l-18),r.font='900 56px Georgia, "Times New Roman", serif',r.strokeStyle="#1c0406",r.lineWidth=8,r.strokeText("SPIN",o,l+36);let g=r.createLinearGradient(o,l+6,o,l+64);g.addColorStop(0,"#ffffff"),g.addColorStop(.55,e?"#fff8c8":"#ffe896"),g.addColorStop(1,"#d89a2c"),r.fillStyle=g,r.fillText("SPIN",o,l+36),r.restore();let y=new rn(a);return y.colorSpace=kt,y.minFilter=Et,y.magFilter=Et,y.generateMipmaps=!1,y}function ld(n,e,t){let a=an(512,160),r=a.getContext("2d");r.clearRect(0,0,512,160),r.save(),r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.font='900 66px Impact, "Arial Black", sans-serif',r.shadowColor=t,r.shadowBlur=22,r.strokeStyle="#180c04",r.lineWidth=12,r.strokeText(n,512*.5,68);let o=r.createLinearGradient(0,26,0,102);o.addColorStop(0,"#ffffff"),o.addColorStop(.5,"#fff6c4"),o.addColorStop(1,t),r.fillStyle=o,r.fillText(n,512*.5,68),e&&(r.font='800 30px "Arial Black", "Microsoft YaHei", sans-serif',r.shadowBlur=10,r.strokeStyle="#120c14",r.lineWidth=7,r.strokeText(e,512*.5,128),r.fillStyle="#fff4cc",r.fillText(e,512*.5,128)),r.restore();let l=new rn(a);return l.colorSpace=kt,l.minFilter=Et,l.magFilter=Et,l.generateMipmaps=!1,l}function bM(n,e){let t=an(n,e),i=t.getContext("2d"),s=n*.5,a=e*.5;i.fillStyle="#dde6f4",i.fillRect(0,0,n,e);let r=32;for(let l=0;l<r;l++){let c=l*Math.PI*2/r,u=(l+.5)*Math.PI*2/r;i.beginPath(),i.moveTo(s,a),i.arc(s,a,Math.hypot(n,e),c,u),i.closePath(),i.fillStyle=l%2===0?"#ffffff":"#bcc7da",i.fill()}let o=i.createRadialGradient(s,a,18,s,a,Math.max(n,e)*.68);return o.addColorStop(0,"rgba(255, 255, 255, 0.45)"),o.addColorStop(.72,"rgba(210, 224, 242, 0.08)"),o.addColorStop(1,"rgba(110, 126, 152, 0.28)"),i.fillStyle=o,i.fillRect(0,0,n,e),t}function x0(){let n=gM,e=xM,t=an(n,e),i=t.getContext("2d"),s=new rn(t);s.colorSpace=kt,s.minFilter=Et,s.magFilter=Et,s.generateMipmaps=!1,s.anisotropy=4;let a=s,r=s,o=an(p0,m0),l=o.getContext("2d"),c=new rn(o);c.colorSpace=kt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=an(768,1020),d=u.getContext("2d"),f=new rn(u);f.colorSpace=kt,f.minFilter=Et,f.magFilter=Et,f.generateMipmaps=!1,g();function g(){d.clearRect(0,0,768,1020),d.save(),d.fillStyle="rgba(22, 8, 13, 0.97)",d.strokeStyle="#f0c86c",d.lineWidth=4;let p=28,H=24,K=712,ce=972;Pt(d,p,H,K,ce,18),d.fill(),d.stroke();let b='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';d.textAlign="center",d.font=`900 30px ${b}`,d.fillStyle="#ffe69a",d.fillText("MAGIC COIN PUSHER \xB7 HOW TO PLAY",384,H+48),d.textAlign="left";let x=[{head:!0,txt:"1. Four Physics Skills (Master Timing for Higher Scores)"},{head:!1,txt:"\xB7 Center Drop: Drop when the upper pusher pulls back to avoid side drains."},{head:!1,txt:"\xB7 Lock & Aim: Press LOCK (or L / Right-Click) to hit the Crown for x1.35 combo."},{head:!1,txt:"\xB7 Power Up Fruits: Lit channels add +1 Fruit value (max 32); OUT lanes -2."},{head:!1,txt:"\xB7 3 Mini-Games: Magic Hats (+24), Magic Wheel (4-step stop), Coin Stack (x30)."},{head:!0,txt:"2. 3x3 Card Flip Odds Table (Strictly Sums to 100.00%)"},{head:!1,txt:"\xB7 Standard Push (70.98%): Regular coin push & near-miss suspense."},{head:!1,txt:"\xB7 Fruit Lines (22.50%): Single Row 19.50% | Double Row 3.00% (30% coin rain)."},{head:!1,txt:"\xB7 Bonus Events (6.22%): Hats 2.60% | Wheel 1.90% | Stack 1.30% | Sweep 0.42%."},{head:!1,txt:"\xB7 Grand Pools (0.305% \u2014 Paid in full via coin rain + instant credit):"},{head:!1,txt:`  ${Ws("jp1")} (Mid) 0.160% (80-160) | ${Ws("jp2")} (Top) 0.070% (180-360)`},{head:!1,txt:`  ${Ws("jp3")} (Bot) 0.035% (380-700) | ${Ws("all_bonus")} (All 9) 0.040% (800-2000)`},{head:!0,txt:"3. Free Coins, Controls & Pure Arcade Play"},{head:!1,txt:"\xB7 Start with 99 Coins; auto-recovers +1 every 10 min below 20 + Daily Bonus."},{head:!1,txt:"\xB7 Desktop Keys: Space = Drop \xB7 L / Right-Click = Lock Aim \xB7 M = Mute Audio."},{head:!1,txt:"\xB7 100% Free-to-Play physics arcade entertainment. Virtual coins have no cash value."}],F=H+96;x.forEach(te=>{d.font=te.head?`800 22px ${b}`:`500 18.5px ${b}`,d.fillStyle=te.head?"#ffd86b":"#f4eae6",d.fillText(te.txt,p+22,F,K-44),F+=te.head?40:36}),d.textAlign="center",d.font=`800 22px ${b}`,d.fillStyle="#ffe896",d.fillText("\u2014 Tap Anywhere to Close \u2014",384,H+ce-32),d.restore(),f.needsUpdate=!0}let y=an(768,1376),h=y.getContext("2d"),m=new rn(y);m.colorSpace=kt,m.minFilter=Et,m.magFilter=Et,m.generateMipmaps=!1;function _(p){h.clearRect(0,0,768,1376);let H='"Segoe UI", "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';if(!p.showSupplyModal&&!p.showRules&&!p.showRankModal&&!p.showSettingsModal){let ne=Vs;h.save(),Pt(h,ne.x,ne.y,ne.w,ne.h,14);let Se=h.createLinearGradient(ne.x,ne.y,ne.x,ne.y+ne.h);Se.addColorStop(0,"#6e1928"),Se.addColorStop(1,"#360912"),h.fillStyle=Se,h.fill(),h.lineWidth=2.6,h.strokeStyle="#f4ca6c",h.stroke();let me=ne.x+24,Re=ne.y+ne.h*.5;h.save(),h.translate(me,Re),h.fillStyle="#ffe182";for(let be=0;be<8;be++)h.save(),h.rotate(be*Math.PI/4),h.fillRect(-2.4,-12.5,4.8,5),h.restore();if(h.beginPath(),h.arc(0,0,8.8,0,Math.PI*2),h.fill(),h.beginPath(),h.arc(0,0,4,0,Math.PI*2),h.fillStyle="#4a0d19",h.fill(),h.restore(),h.textAlign="left",h.textBaseline="middle",h.font=`900 18px ${H}`,h.fillStyle="#fff2c2",h.fillText("SETTINGS",ne.x+42,ne.y+ne.h*.5+1,ne.w-48),h.restore(),Ri().hasReferral){let be=Xs;h.save(),Pt(h,be.x,be.y,be.w,be.h,14);let v=h.createLinearGradient(be.x,be.y,be.x,be.y+be.h);v.addColorStop(0,"#199375"),v.addColorStop(1,"#0b4c3d"),h.fillStyle=v,h.fill(),h.lineWidth=2.6,h.strokeStyle="#6ef5c8",h.stroke();let De=be.x+25,Je=be.y+be.h*.5+1;h.save(),h.translate(De,Je),h.fillStyle="#ffe58f",h.fillRect(-10,-4,20,13),h.fillRect(-11.5,-9,23,5),h.fillStyle="#0d5947",h.fillRect(-1.8,-9,3.6,18),h.strokeStyle="#ffe58f",h.lineWidth=2,h.beginPath(),h.arc(-3.6,-11.5,3.2,0,Math.PI*2),h.arc(3.6,-11.5,3.2,0,Math.PI*2),h.stroke(),h.restore(),h.textAlign="left",h.textBaseline="middle",h.font=`900 17px ${H}`,h.fillStyle="#eafff6",h.fillText("INVITE +100",be.x+44,be.y+be.h*.5+1,be.w-52),h.restore()}}if(p.showSettingsModal){let ne=cd(),{px:Se,py:me,pw:Re,ph:be,closeCircle:v,toggles:De,actions:Je,closeBtn:we}=ne;h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),Pt(h,Se-5,me-5,Re+10,be+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),Pt(h,Se,me,Re,be,28);let at=h.createLinearGradient(Se,me,Se,me+be);at.addColorStop(0,"#440c1a"),at.addColorStop(.55,"#2b0711"),at.addColorStop(1,"#1a040a"),h.fillStyle=at,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),Pt(h,Se+26,me+22,Re-52,82,18);let pt=h.createLinearGradient(Se,me+22,Se,me+104);pt.addColorStop(0,"#6e1424"),pt.addColorStop(1,"#3b0812"),h.fillStyle=pt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${H}`,h.fillStyle="#ffe99e",h.fillText("SETTINGS",384,me+64),h.beginPath(),h.arc(v.cx,v.cy,v.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${H}`,h.fillStyle="#fff0be",h.fillText("\xD7",v.cx,v.cy+1);let zt={bgm:p.bgmEnabled!==!1&&!p.muted,sfx:p.sfxEnabled!==!1&&!p.muted,lock:!!p.wiperLocked};De.forEach(Ze=>{let dt=!!zt[Ze.key];Pt(h,Ze.x,Ze.y,Ze.w,Ze.h,18),h.fillStyle="rgba(64, 16, 28, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=dt?"rgba(246, 206, 112, 0.78)":"rgba(176, 120, 62, 0.42)",h.stroke(),h.textAlign="left",h.font=`800 27px ${H}`,h.fillStyle="#fff5da",h.fillText(Ze.title,Ze.x+26,Ze.y+34,Ze.w-190),h.font=`500 18px ${H}`,h.fillStyle="rgba(232, 204, 168, 0.82)",h.fillText(Ze.sub,Ze.x+26,Ze.y+68,Ze.w-190);let Ht=128,Bt=50,pn=Ze.x+Ze.w-Ht-22,En=Ze.y+(Ze.h-Bt)*.5;Pt(h,pn,En,Ht,Bt,25),h.fillStyle=dt?"#24a858":"#4a353c",h.fill(),h.lineWidth=2.4,h.strokeStyle=dt?"#a6ffc4":"rgba(205, 178, 170, 0.55)",h.stroke();let Qn=dt?pn+Ht-25:pn+25;h.beginPath(),h.arc(Qn,En+Bt*.5,19,0,Math.PI*2),h.fillStyle="#fffdf5",h.fill(),h.textAlign="center",h.font=`800 19px ${H}`,h.fillStyle="#ffffff",h.fillText(dt?"ON":"OFF",dt?pn+42:pn+Ht-42,En+Bt*.5+1)}),Je.forEach(Ze=>{Pt(h,Ze.x,Ze.y,Ze.w,Ze.h,16);let dt=h.createLinearGradient(Ze.x,Ze.y,Ze.x,Ze.y+Ze.h);dt.addColorStop(0,"#781d2d"),dt.addColorStop(1,"#4c0f1b"),h.fillStyle=dt,h.fill(),h.lineWidth=2.2,h.strokeStyle="#e5b85c",h.stroke(),h.textAlign="center",h.font=`800 25px ${H}`,h.fillStyle="#ffefbe",h.fillText(Ze.label,Ze.x+Ze.w*.5,Ze.y+Ze.h*.5+1)}),Pt(h,we.x,we.y,we.w,we.h,22);let Kt=h.createLinearGradient(we.x,we.y,we.x,we.y+we.h);Kt.addColorStop(0,"#f3c556"),Kt.addColorStop(1,"#c5821c"),h.fillStyle=Kt,h.fill(),h.lineWidth=3,h.strokeStyle="#fff2be",h.stroke(),h.font=`900 28px ${H}`,h.fillStyle="#361006",h.fillText("DONE",384,we.y+we.h*.5+1),h.restore(),m.needsUpdate=!0;return}if(p.showRankModal){let ne=hd(),{px:Se,py:me,pw:Re,ph:be,closeCircle:v,listRect:De,footerRect:Je,shareBtn:we}=ne,at=Math.max(0,Math.floor(p.totalWon||0)),pt=ud(at);h.save(),h.fillStyle="rgba(8, 3, 6, 0.78)",h.fillRect(0,0,768,1376),Pt(h,Se-5,me-5,Re+10,be+10,32),h.fillStyle="rgba(182, 126, 42, 0.88)",h.fill(),Pt(h,Se,me,Re,be,28);let zt=h.createLinearGradient(Se,me,Se,me+be);zt.addColorStop(0,"#440c1a"),zt.addColorStop(.55,"#2b0711"),zt.addColorStop(1,"#1a040a"),h.fillStyle=zt,h.fill(),h.lineWidth=4,h.strokeStyle="#f6cf74",h.stroke(),Pt(h,Se+26,me+22,Re-52,84,18);let Kt=h.createLinearGradient(Se,me+22,Se,me+106);Kt.addColorStop(0,"#6e1424"),Kt.addColorStop(1,"#3b0812"),h.fillStyle=Kt,h.fill(),h.lineWidth=2.5,h.strokeStyle="#eac065",h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 36px ${H}`,h.fillStyle="#ffe99e",h.fillText("HALL OF FAME",384,me+65),h.beginPath(),h.arc(v.cx,v.cy,v.r,0,Math.PI*2),h.fillStyle="#681220",h.fill(),h.lineWidth=3.5,h.strokeStyle="#f6cf74",h.stroke(),h.font=`900 36px ${H}`,h.fillStyle="#fff0be",h.fillText("\xD7",v.cx,v.cy+1);let Ze=[...la.map(R=>({...R,isSelf:!1})),{name:"YOU (Live Score)",tier:pt.title,score:at,badge:"YOU",color:"#2eb86d",isSelf:!0}].sort((R,X)=>X.score!==R.score?X.score-R.score:R.isSelf?-1:1),dt=Ze.findIndex(R=>R.isSelf),Ht=6,Bt=[];if(dt<Ht)Bt=Ze.slice(0,Ht).map((R,X)=>({...R,rank:X+1}));else{Bt.push({...Ze[0],rank:1});let R=Math.max(1,Math.min(Ze.length-(Ht-1),dt-3));for(let X=R;X<R+(Ht-1)&&X<Ze.length;X++)Bt.push({...Ze[X],rank:X+1})}let pn=104,En=11;Bt.forEach((R,X)=>{let ae=De.y+4+X*(pn+En);Pt(h,De.x+2,ae,De.w-4,pn,16),h.fillStyle=R.isSelf?"rgba(116, 34, 44, 0.96)":"rgba(58, 15, 25, 0.88)",h.fill(),h.lineWidth=R.isSelf?3.2:1.5,h.strokeStyle=R.isSelf?"#ffdc75":"rgba(176, 120, 56, 0.48)",h.stroke();let j=De.x+48,re=ae+pn*.5;if(R.rank<=3){let ze=["#ffd648","#dfe7f5","#e8a262"];h.beginPath(),h.arc(j,re,25,0,Math.PI*2),h.fillStyle=ze[R.rank-1],h.fill(),h.lineWidth=2.5,h.strokeStyle="#481808",h.stroke(),h.textAlign="center",h.font=`900 28px ${H}`,h.fillStyle="#361206",h.fillText(String(R.rank),j,re+1)}else h.textAlign="center",h.font=`800 28px ${H}`,h.fillStyle="#d8c2a0",h.fillText(String(R.rank),j,re+1);let Fe=De.x+90,$e=ae+19;Pt(h,Fe,$e,66,66,15),h.fillStyle=R.color,h.fill(),h.lineWidth=2,h.strokeStyle="rgba(255, 232, 168, 0.8)",h.stroke(),h.textAlign="center",h.font=R.badge.length>2?`900 20px ${H}`:`900 28px ${H}`,h.fillStyle="#ffffff",h.fillText(R.badge,Fe+33,$e+34);let Ie=Fe+82;if(h.textAlign="left",h.font=`800 24px ${H}`,h.fillStyle=R.isSelf?"#fff8df":"#f8ead2",h.fillText(R.name,Ie,ae+32,290),R.isSelf)Pt(h,Ie,ae+54,240,34,10),h.fillStyle="rgba(34, 8, 14, 0.92)",h.fill(),h.lineWidth=1.8,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 18px ${H}`,h.fillStyle=pt.color,h.fillText(`Title: ${pt.title}`,Ie+120,ae+72,224);else{let ze=at>=R.score,st=294;Pt(h,Ie,ae+54,st,34,10),h.fillStyle=ze?"rgba(20, 74, 42, 0.92)":"rgba(54, 16, 22, 0.92)",h.fill(),h.lineWidth=1.6,h.strokeStyle=ze?"#72f5a8":R.titleColor,h.stroke(),h.textAlign="center",h.font=`800 17.5px ${H}`,h.fillStyle=ze?"#b6ffd4":"#ffe8a8";let ot=ze?`\u2713 Cleared \xB7 +${R.rewardCoins} Coins Claimed`:`Reward +${R.rewardCoins} Coins \xB7 ${R.unlockTitle}`;h.fillText(ot,Ie+st*.5,ae+72,st-12)}h.textAlign="right",h.font=`900 32px ${H}`,h.fillStyle="#ffdf74",h.fillText(Math.floor(R.score).toLocaleString(),De.x+De.w-20,ae+38),h.font=`700 17px ${H}`,h.fillStyle="rgba(235, 212, 180, 0.92)",h.fillText("SCORE",De.x+De.w-20,ae+74)});let Qn=dt>0?Ze[dt-1]:null,ei=Qn?`Earn ${Math.max(1,Qn.score-at).toLocaleString()} more pts to pass ${Qn.shortName} (+${Qn.rewardCoins} Coins)!`:"All 8 Masters Defeated! You are the Grand Magician!";h.textAlign="center",h.font=`700 19.5px ${H}`,h.fillStyle="#ffe59c",h.fillText(ei,384,De.y+De.h-14,Re-44),Pt(h,Je.x,Je.y,Je.w,Je.h,14),h.fillStyle="rgba(78, 20, 32, 0.90)",h.fill(),h.lineWidth=2,h.strokeStyle=pt.color,h.stroke(),h.textAlign="center",h.font=`800 22px ${H}`,h.fillStyle="#fff0bf",h.fillText(`Title: ${pt.title} \xB7 Defeated ${pt.defeatedCount}/8 \xB7 Score ${at.toLocaleString()}`,384,Je.y+Je.h*.5+1,Je.w-24),Pt(h,we.x,we.y,we.w,we.h,24);let Vn=h.createLinearGradient(we.x,we.y,we.x,we.y+we.h);Vn.addColorStop(0,"#32ba66"),Vn.addColorStop(1,"#1d8a46"),h.fillStyle=Vn,h.fill(),h.lineWidth=3,h.strokeStyle="#b4ffca",h.stroke(),h.font=`900 27px ${H}`,h.fillStyle="#ffffff",h.fillText("COPY MY SCORE",384,we.y+we.h*.5+1),h.restore(),m.needsUpdate=!0;return}if(p.toastMsg&&!p.showSupplyModal){h.save();let ne=660,Se=62,me=(768-ne)*.5,Re=232;Pt(h,me,Re,ne,Se,31),h.fillStyle="rgba(28, 10, 16, 0.92)",h.fill(),h.strokeStyle="#ffd974",h.lineWidth=3,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`800 22px ${H}`,h.fillStyle="#fff3be",h.fillText(p.toastMsg,384,Re+Se*.5+1,ne-36),h.restore()}if(!p.showSupplyModal){m.needsUpdate=!0;return}let K=p.supply||{},ce=_r(),b=K.lastSignInDate===ce,x=ut.SIGN_IN_REWARDS[(K.signInDays||0)%ut.SIGN_IN_REWARDS.length],F=Math.max(0,ut.AD_DAILY_LIMIT-(K.dailyAdCount||0)),te=Math.max(0,ut.RELIEF_DAILY_LIMIT-(K.dailyReliefCount||0)),J=Math.max(0,Math.floor(K.energyNextSec||0)),ue=String(Math.floor(J/60)).padStart(2,"0"),w=String(J%60).padStart(2,"0"),T=dd(),{px:I,py:z,pw:P,ph:G,btnRects:W,closeBtn:se,statusY:Y}=T;h.save(),h.fillStyle="rgba(10, 4, 8, 0.72)",h.fillRect(0,0,768,1376),Pt(h,I,z,P,G,24);let ie=h.createLinearGradient(I,z,I,z+G);ie.addColorStop(0,"#3e0c16"),ie.addColorStop(.55,"#24070e"),ie.addColorStop(1,"#18050a"),h.fillStyle=ie,h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=4,h.stroke(),h.textAlign="center",h.textBaseline="middle",h.font=`900 34px ${H}`,h.fillStyle="#ffe896",h.fillText("FREE COINS & BONUS",384,z+58);let le=P-88,Ne=I+44,de=z+102;Pt(h,Ne,de,le,56,14),h.fillStyle="rgba(0, 0, 0, 0.38)",h.fill(),h.strokeStyle="rgba(244, 203, 110, 0.40)",h.lineWidth=1.8,h.stroke();let fe=Math.floor(p.balance),Te=fe<ut.ENERGY_CAP?`Coins: ${fe}  \xB7  Next Free Coin in ${ue}:${w}`:`Coins: ${fe}  \xB7  Auto-Refills Below ${ut.ENERGY_CAP}`;h.font=`700 22px ${H}`,h.fillStyle=fe<=0?"#ffd28a":"#d8f6ff",h.fillText(Te,384,de+29,le-28);let he=Ri(),pe={ad:{title:K.adSimRemain>0?`Playing Ad (${K.adSimRemain}s)...`:he.isInstantBonusTarget?`Magic Refill  +${ut.AD_REWARD_COINS} Coins`:`Watch Ad  +${ut.AD_REWARD_COINS} Coins`,tag:F>0?`${F}/${ut.AD_DAILY_LIMIT} Left`:"Limit Hit",enabled:F>0&&K.adSimRemain<=0&&!K.busy,c0:"#ff9e2c",c1:"#c8500c"},signin:{title:b?"Daily Bonus Claimed":`Daily Bonus  +${x} Coins`,tag:b?"Claimed":`Day ${K.signInDays%7+1}`,enabled:!b,c0:"#e22a3c",c1:"#8e101c"},relief:{title:`Free Rescue  +${ut.RELIEF_COINS} Coins`,tag:te<=0?"Used":fe>0?"At 0 Coins":"Claim",enabled:fe<=0&&te>0,c0:"#26a868",c1:"#12643a"},invite:{title:"Invite Friends  +100 Coins",tag:"+40 Friend",enabled:!0,c0:"#1aa682",c1:"#0e5d48"}};W.forEach(ne=>{let Se=pe[ne.action];if(!Se)return;if(Pt(h,ne.x,ne.y,ne.w,ne.h,16),Se.enabled){let De=h.createLinearGradient(ne.x,ne.y,ne.x,ne.y+ne.h);De.addColorStop(0,Se.c0),De.addColorStop(1,Se.c1),h.fillStyle=De}else h.fillStyle="#3a3438";h.fill(),h.strokeStyle=Se.enabled?"#ffe68a":"#6e646a",h.lineWidth=2.6,h.stroke(),h.textAlign="left",h.textBaseline="middle",h.font=`900 25px ${H}`,h.fillStyle=Se.enabled?"#ffffff":"#a8a0a6",h.fillText(Se.title,ne.x+24,ne.y+ne.h*.5+1,ne.w-168);let me=122,Re=38,be=ne.x+ne.w-me-18,v=ne.y+(ne.h-Re)*.5;Pt(h,be,v,me,Re,19),h.fillStyle=Se.enabled?"rgba(0, 0, 0, 0.28)":"rgba(0, 0, 0, 0.22)",h.fill(),h.textAlign="center",h.font=`700 17.5px ${H}`,h.fillStyle=Se.enabled?"#fff2be":"#90888e",h.fillText(Se.tag,be+me*.5,v+Re*.5+1,me-12)}),K.statusMsg&&(h.textAlign="center",h.font=`700 20px ${H}`,h.fillStyle="#ffec80",h.fillText(K.statusMsg,384,Y,P-80)),Pt(h,se.x,se.y,se.w,se.h,36),h.fillStyle=K.adSimRemain>0||K.busy?"#3a3438":"#5c1824",h.fill(),h.strokeStyle="#f4cb6e",h.lineWidth=2.8,h.stroke(),h.textAlign="center",h.font=`800 26px ${H}`,h.fillStyle="#ffe89c",h.fillText(K.adSimRemain>0||K.busy?"PLEASE WAIT...":"RESUME",384,se.y+se.h*.5+1),h.restore(),m.needsUpdate=!0}let C=an(1024,188),M=C.getContext("2d"),A=new rn(C);A.colorSpace=kt,A.minFilter=Ei,A.magFilter=Et,A.generateMipmaps=!0,A.anisotropy=8;function L(p){M.clearRect(0,0,1024,188),M.save();let ce='"Microsoft YaHei", "PingFang SC", "Helvetica Neue", sans-serif',b='"Bahnschrift", "DIN Alternate", "Arial Narrow", "Arial Black", sans-serif',x=Math.max(0,Math.floor(p.balance||0)),F=Math.max(0,Math.floor(p.totalWon||0)),te=M.createLinearGradient(0,0,0,188);te.addColorStop(0,"#04060a"),te.addColorStop(.22,"#0a0e16"),te.addColorStop(.76,"#0d121c"),te.addColorStop(1,"#06090f"),M.fillStyle=te,M.fillRect(0,0,1024,188),M.fillStyle="rgba(255, 255, 255, 0.022)";for(let z=6;z<188;z+=6)M.fillRect(0,z,1024,1);let J=M.createLinearGradient(0,0,0,38);J.addColorStop(0,"rgba(0, 0, 0, 0.88)"),J.addColorStop(1,"rgba(0, 0, 0, 0.0)"),M.fillStyle=J,M.fillRect(0,0,1024,38);let ue=M.createLinearGradient(0,22,0,166);ue.addColorStop(0,"rgba(130, 148, 174, 0.08)"),ue.addColorStop(.5,"rgba(155, 174, 202, 0.56)"),ue.addColorStop(1,"rgba(130, 148, 174, 0.08)"),M.fillStyle=ue,M.fillRect(1024*.5-1.5,22,3,144);let w=188*.54;if(M.textBaseline="middle",M.save(),M.translate(22,w),M.scale(.68,1.08),M.textAlign="left",M.font=`800 66px ${ce}`,M.fillStyle=x<=0?"#ff7c84":"#e4bc72",M.shadowColor=x<=0?"rgba(255, 80, 92, 0.45)":"rgba(240, 188, 86, 0.35)",M.shadowBlur=12,M.fillText("COINS",0,0),Ri().hasRewardedAd){Pt(M,226,-62*.5,148,62,31);let W=M.createLinearGradient(226,-62*.5,226,62*.5);W.addColorStop(0,"#ffae38"),W.addColorStop(1,"#c8500c"),M.fillStyle=W,M.fill(),M.lineWidth=3.5,M.strokeStyle="#ffe896",M.stroke(),M.textAlign="center",M.font=`900 40px ${ce}`,M.fillStyle="#fff9e6",M.shadowColor="rgba(0, 0, 0, 0.65)",M.shadowBlur=6,M.fillText("+AD",226+148*.5,2,134)}else M.beginPath(),M.arc(258,0,26,0,Math.PI*2),M.fillStyle=x<=0?"rgba(255, 92, 102, 0.28)":"rgba(228, 188, 114, 0.16)",M.fill(),M.lineWidth=4.2,M.strokeStyle=x<=0?"#ff7c84":"rgba(232, 194, 118, 0.78)",M.stroke(),M.beginPath(),M.moveTo(246,0),M.lineTo(270,0),M.moveTo(258,-12),M.lineTo(258,12),M.stroke();M.restore(),M.save(),M.translate(1024*.5-24,w+4),M.scale(.68,1.12),M.textAlign="right",M.font=`900 116px ${b}`,M.fillStyle=x<=0?"#ff6a74":"#fff6da",M.shadowColor=x<=0?"rgba(255, 68, 84, 0.72)":"rgba(255, 206, 92, 0.65)",M.shadowBlur=16,M.fillText(String(x),0,0,340),M.restore(),M.save(),M.translate(1024*.5+24,w),M.scale(.68,1.08),M.textAlign="left",M.font=`800 66px ${ce}`,M.fillStyle="#8ad6f2",M.shadowColor="rgba(92, 208, 250, 0.38)",M.shadowBlur=12,M.fillText("SCORE",0,0),M.restore(),M.save(),M.translate(1e3,w+4),M.scale(.68,1.12),M.textAlign="right",M.font=`900 116px ${b}`,M.fillStyle="#e6fbff",M.shadowColor="rgba(78, 212, 255, 0.62)",M.shadowBlur=16,M.fillText(String(F),0,0,360),M.restore(),M.shadowBlur=0;let I=M.createLinearGradient(0,0,1024*.65,188);I.addColorStop(0,"rgba(255, 255, 255, 0.0)"),I.addColorStop(.42,"rgba(220, 238, 255, 0.045)"),I.addColorStop(.5,"rgba(255, 255, 255, 0.095)"),I.addColorStop(.58,"rgba(220, 238, 255, 0.03)"),I.addColorStop(1,"rgba(255, 255, 255, 0.0)"),M.fillStyle=I,M.fillRect(0,0,1024,188),M.restore(),A.needsUpdate=!0}let D=od("idleA"),S=od("idleB"),E=od("flash"),k={single:ld("BONUS SPIN!","+1 CARD FLIP","#ffd858"),combo:ld("COMBO HIT!","COMBO x1.35!","#ffae38"),fever:ld("MAGIC FEVER!","MINI BOOST!","#ff5e88")},O={},B=148,U=148;for(let p of[...bo,"OUT","X2"]){let H=an(B,U);ad(H.getContext("2d"),p,B*.5,U*.5,2.22),O[p]=H}let V={};for(let p of gs){let H=an(112,112);ad(H.getContext("2d"),p.id,56,56,1.72),V[p.id]=H}let N=an(76,76);ad(N.getContext("2d"),"OUT",38,38,1.44);let Z=0,ee={FAN:"assets/fruit-0.png",HAT:"assets/fruit-1.png",BOX:"assets/fruit-2.png",ORB:"assets/fruit-3.png",GEM:"assets/fruit-4.png",UMBRELLA:"assets/fruit-5.png",POT:"assets/fruit-6.png",CUPS:"assets/fruit-7.png",MAGICIAN:"assets/icon-magician.png"};for(let[p,H]of Object.entries(ee))mo(H).then(K=>{O[p]=K,V[p]&&(V[p]=K),Z++}).catch(()=>{});let q={x:0,y:0,w:n,h:e},xe=166,oe=4,ye=q.h-xe-6,Me=758,Le=Me+4,it=q.w-Me-10,ge=28,Ce=6,Be=ge,He=oe+Ce,Ee=Me-ge*2,Ye=ye-Ce*2,Lt=Ee/3,et=Ye/3,St=bM(Math.ceil(Ee),Math.ceil(Ye));function ct(p,H,K,ce,b,x,F){p.save(),p.beginPath(),p.moveTo(H,K-ce),p.lineTo(H+ce*.85,K),p.lineTo(H,K+ce),p.lineTo(H-ce*.85,K),p.closePath(),b?(p.shadowColor=x?"#58ff7a":"#58e2ff",p.shadowBlur=14,p.fillStyle="#ffffff",p.fill(),p.strokeStyle=x?"#48ff70":"#40d8ff",p.lineWidth=2.8,p.stroke()):F?(p.fillStyle=x?"rgba(42, 168, 74, 0.36)":"rgba(54, 168, 224, 0.36)",p.fill()):(p.fillStyle=x?"#1f9c42":"#2694d4",p.fill(),p.strokeStyle=x?"#98ffb0":"#96e6ff",p.lineWidth=1.8,p.stroke()),p.restore()}function ve(p,H){let K=p0;l.clearRect(0,0,K,m0),l.save();let ce=p.miniGame||{mode:"none"},b=!!p.wiperLocked,x=fe=>String(Math.max(0,Math.min(999999,Math.floor(fe)))),F=ce.mode==="stack"?`x${Math.max(0,ce.stackFreeCoins||0)}`:ce.mode==="mary"?`+${Math.min(999,Math.floor(ce.maryTotalWin||0))}`:ce.mode==="hats"?"PICK":`x${Math.max(0,Math.min(99,p.pendingSpins||0))}`,te=(p.bonusCardFlash||0)>.1,J=Ri().hasRewardedAd,ue=[{txt:p.muted?"MUTE":"SFX",active:!!p.muted,activeCol:"#ff7a7a"},{txt:"INFO",active:!!p.showRules,activeCol:"#ffe680"},{txt:J?"AD +40":"FREE",active:!!p.showSupplyModal||J,activeCol:J?"#ffae38":"#ffd86b"},{txt:"DAILY",active:!!p.showSupplyModal,activeCol:"#ffd86b"},{txt:b?"HELD":"LOCK",active:b,activeCol:"#74ffaa"}],w=f0(),T=[{cx:76,x1:141,title:w[0],titleCol:"#fff3c4",val:x(p.jp1),core:"#ffd86a",glow:"rgba(255,196,72,0.42)"},{cx:229,x1:293,title:w[1],titleCol:"#ffe6a8",val:x(p.jp2),core:"#ffd262",glow:"rgba(255,180,68,0.42)"},{cx:384,x1:449,title:w[2],titleCol:"#ffdca0",val:x(p.jp3),core:"#ffca5a",glow:"rgba(255,156,78,0.44)"},{cx:539,x1:603,title:w[3],titleCol:"#fff2a0",val:x(p.allPool),core:"#ffe278",glow:"rgba(255,218,86,0.55)"},{cx:693,x1:757,title:w[4],titleCol:"#a6f4ff",val:F,core:te?"#ffffff":"#ffd86a",glow:te?"rgba(255,244,160,0.92)":"rgba(255,196,86,0.44)"}],I='"Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif';T.forEach((fe,Te)=>{let he=ue[Te];if(he&&he.txt){l.save();let me=he.txt.length>5?48:40,Re=15,be=fe.x1-me-4,v=42;Pt(l,be,v,me,Re,4.5),l.fillStyle=he.active?"rgba(42, 16, 18, 0.92)":"rgba(26, 12, 14, 0.72)",l.fill(),l.lineWidth=1,l.strokeStyle=he.active?he.activeCol:"rgba(240, 200, 118, 0.45)",l.stroke(),l.textAlign="center",l.textBaseline="middle",l.font='800 9.5px "Segoe UI", Arial, sans-serif',l.fillStyle=he.active?he.activeCol:"rgba(255, 232, 178, 0.88)",l.fillText(he.txt,be+me*.5,v+Re*.5+.5,me-4),l.restore()}l.save(),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round";let pe=fe.title.length>5?20:24;l.font=`900 ${pe}px ${I}`,l.shadowColor="rgba(0, 0, 0, 0.72)",l.shadowBlur=4,l.strokeStyle="#240508",l.lineWidth=5.5,l.strokeText(fe.title,fe.cx,69,122);let ne=l.createLinearGradient(0,56,0,80);ne.addColorStop(0,"#ffffff"),ne.addColorStop(.55,fe.titleCol),ne.addColorStop(1,"#d89632"),l.fillStyle=ne,l.fillText(fe.title,fe.cx,69,122),l.restore(),l.save(),l.translate(fe.cx,114),l.textAlign="center",l.textBaseline="middle",l.lineJoin="round",l.lineCap="round",l.font=`900 50px ${I}`,l.shadowColor=fe.glow,l.shadowBlur=9,l.strokeStyle="#1c0406",l.lineWidth=6.2,l.strokeText(fe.val,0,0,122);let Se=l.createLinearGradient(0,-24,0,24);Se.addColorStop(0,"#fffbe0"),Se.addColorStop(.45,fe.core),Se.addColorStop(1,"#b27418"),l.fillStyle=Se,l.fillText(fe.val,0,0,122),l.restore()});let z=p.ambientTier||"idle",P=p.ambientColorHex||16762980,G=P>>16&255,W=P>>8&255,se=P&255,Y=fe=>{if(z==="all"){let Te=[[255,68,96],[255,198,48],[64,255,128],[48,224,255],[196,88,255],[255,92,198]];return Te[(fe+H)%Te.length]}return z==="jp3"?[[255,56,72],[255,220,72],[56,232,255]][(fe+H)%3]:z==="jp2"?(fe+H)%2===0?[208,84,255]:[255,224,88]:z==="jp1"?[255,226,92]:z==="medium"?[[56,228,255],[255,86,188],[76,255,126],[255,218,72]][(fe+H)%4]:z==="small"?(fe+H)%2===0?[G,W,se]:[255,234,148]:[255,214,108]},ie=(fe,Te,he,pe,ne)=>{let[Se,me,Re]=ne,be=l.createRadialGradient(fe,Te,2,fe,Te,he);be.addColorStop(0,`rgba(255, 254, 240, ${pe.toFixed(3)})`),be.addColorStop(.45,`rgba(${Se}, ${me}, ${Re}, ${(pe*.65).toFixed(3)})`),be.addColorStop(1,`rgba(${Se}, ${me}, ${Re}, 0)`),l.fillStyle=be,l.beginPath(),l.arc(fe,Te,he,0,Math.PI*2),l.fill()},le=z!=="idle";[19,71,124,176,228,281,333,384,435,488,540,592,645,697,749].forEach((fe,Te)=>{if(le||(Te+H)%2===0){let he=le?(Te+H)%2===0?.82:.34:.42;ie(fe,15,le?28:22,he,Y(Te))}}),[[38,224],[91,234],[139,216],[190,234],[242,222],[292,240],[344,220],[384,190],[426,220],[476,240],[526,222],[578,234],[629,216],[677,234],[730,224]].forEach(([fe,Te],he)=>{if(le||(he+H)%2===1){let pe=le?(he+H)%2===1?.78:.3:.36;ie(fe,Te,le?30:24,pe,Y(he+2))}}),l.restore(),c.needsUpdate=!0}function ke(p,H,K,ce){let b=K.miniGame||{mode:"none"};p.save(),Pt(p,q.x,q.y,q.w,q.h,8),p.clip();let x=p.createLinearGradient(q.x,q.y,q.x,q.y+q.h);H?(x.addColorStop(0,"#140810"),x.addColorStop(.6,"#18080c"),x.addColorStop(1,"#160c04")):(x.addColorStop(0,"#6a1220"),x.addColorStop(.45,"#861420"),x.addColorStop(.76,"#6e1018"),x.addColorStop(1,"#964e10")),p.fillStyle=x,p.fillRect(q.x,q.y,q.w,q.h),b.mode==="mary"?We(p,H,K,ce):b.mode==="stack"?Ge(p,H,K,ce):b.mode==="hats"?Mt(p,H,K,ce):Ae(p,H,K,ce),Qe(p,H,K,ce),yt(p,H,K),H||(p.fillStyle="rgba(255, 255, 255, 0.04)",p.beginPath(),p.moveTo(q.x+64,q.y),p.lineTo(q.x+168,q.y),p.lineTo(q.x-16,q.y+q.h),p.lineTo(q.x-108,q.y+q.h),p.closePath(),p.fill()),p.restore()}function Ae(p,H,K,ce){let b=K.slot,x=b.winLines||[],F=new Set(x.map(Y=>Y.lineId)),te=.55+.45*Math.sin(ce*.018);p.save(),Pt(p,Be,He,Ee,Ye,6),p.clip(),H?(p.fillStyle="#1b1d22",p.fillRect(Be,He,Ee,Ye)):p.drawImage(St,Be,He,Ee,Ye);let J=bo.length,ue=6,w=5,T=Lt-ue*2,I=et-w*2,z=Math.min(T,I)*.9;for(let Y=0;Y<3;Y++){let ie=Be+Y*Lt,le=!!b.reelStopped[Y],Ne=b.reelPos[Y],de=Math.floor(Ne);for(let fe=0;fe<3;fe++){let Te=ie+ue,he=He+fe*et+w,pe=le&&b.targetGrid?(b.targetGrid[fe][Y]%J+J)%J:((de+fe*3+Y)%J+J)%J,ne=O[bo[pe]],Se=le?1:Math.max(.24,Math.abs(Math.cos(ce*.011+Y*1.15+fe*.65)));if(p.save(),p.translate(Te+T*.5,he+I*.5),p.scale(Se,1),Pt(p,-T*.5,-I*.5,T,I,10),H)p.fillStyle=le?"rgba(54, 24, 34, 0.35)":"rgba(92, 46, 20, 0.45)",p.fill(),p.strokeStyle=le?"rgba(244, 200, 100, 0.25)":"rgba(255, 224, 120, 0.65)",p.lineWidth=2,p.stroke();else{let me=p.createLinearGradient(0,-I*.5,0,I*.5);le?(me.addColorStop(0,"rgba(255, 252, 244, 0.96)"),me.addColorStop(1,"rgba(242, 232, 224, 0.94)")):(me.addColorStop(0,"rgba(255, 238, 198, 0.95)"),me.addColorStop(1,"rgba(246, 204, 134, 0.92)")),p.fillStyle=me,p.fill(),p.strokeStyle=le?"rgba(220, 174, 88, 0.85)":"#ffe47a",p.lineWidth=le?2.2:3,p.stroke()}ne&&(p.globalAlpha=H?.28:1,p.drawImage(ne,-z*.5,-z*.5,z,z),p.globalAlpha=1),p.restore()}}if(b.winFlash>.05&&x.length>0){let Y=(ie,le)=>[Be+(le+.5)*Lt,He+(ie+.5)*et];for(let ie of x){let le=ie.lineId==="diag1"||ie.lineId==="diag2",Ne=le?"#48ff78":"#ffe248";for(let[Te,he]of ie.cells)p.save(),p.fillStyle=le?`rgba(72, 255, 120, ${(.22*te).toFixed(3)})`:`rgba(255, 224, 72, ${(.24*te).toFixed(3)})`,p.fillRect(Be+he*Lt+3,He+Te*et+3,Lt-6,et-6),p.strokeStyle=Ne,p.lineWidth=4,p.strokeRect(Be+he*Lt+4,He+Te*et+4,Lt-8,et-8),p.restore();let de=Y(ie.cells[0][0],ie.cells[0][1]),fe=Y(ie.cells[2][0],ie.cells[2][1]);p.save(),p.shadowColor=Ne,p.shadowBlur=14,p.strokeStyle=Ne,p.lineWidth=7,p.lineCap="round",p.beginPath(),p.moveTo(de[0],de[1]),p.lineTo(fe[0],fe[1]),p.stroke(),p.strokeStyle="#ffffff",p.lineWidth=2.6,p.stroke(),p.restore()}b.isAllWin&&(p.save(),p.fillStyle="rgba(20, 8, 24, 0.82)",Pt(p,Be+46,He+Ye*.5-38,Ee-92,76,12),p.fill(),p.strokeStyle="#ffe868",p.lineWidth=4.5,p.stroke(),p.font='900 36px "Arial Black", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#fff07c",p.fillText("MEGA FULL BOARD!",Be+Ee*.5,He+Ye*.5+1,Ee-110),p.restore())}p.restore(),p.strokeStyle=H?"rgba(255, 210, 100, 0.35)":"#f2c864",p.lineWidth=3.2,Pt(p,Be,He,Ee,Ye,6),p.stroke();let P=q.x+13,G=q.x+Me-13;for(let Y=0;Y<3;Y++){let ie=He+(Y+.5)*et,le=F.has(`row${Y}`);ct(p,P,ie,10.5,le,!1,H),ct(p,G,ie,10.5,le,!1,H)}let W=F.has("diag1"),se=F.has("diag2");ct(p,P,He+7,10,W,!0,H),ct(p,G,He+Ye-7,10,W,!0,H),ct(p,G,He+7,10,se,!0,H),ct(p,P,He+Ye-7,10,se,!0,H)}function We(p,H,K,ce){let b=K.miniGame,x=q.x+10,F=oe+6,te=Me-16,J=ye-12,ue=te/4,w=J/4,T=((b.maryIndex||0)%12+12)%12,I=(T+11)%12;p.fillStyle=H?"#0e0a1a":"#1b1036",Pt(p,x,F,te,J,8),p.fill(),To.forEach((ie,le)=>{let Ne=x+ie.col*ue+3,de=F+ie.row*w+3,fe=ue-6,Te=w-6,he=le===T,pe=le===I&&b.maryPhase==="running",ne=ie.type==="out";p.save(),Pt(p,Ne,de,fe,Te,7),he?(p.shadowColor=ne?"#ff384c":"#ffe858",p.shadowBlur=18,p.fillStyle=ne?"#d81e30":"#ffd838"):pe?p.fillStyle=H?"rgba(255, 206, 80, 0.35)":"#5c3c14":p.fillStyle=H?ne?"#2c0a12":"#141428":ne?"#64101c":ie.type==="jackpot"?"#4a186e":"#282452",p.fill(),p.strokeStyle=he?"#ffffff":ne?"#ff5c6c":"#e2b858",p.lineWidth=he?3.5:1.6,p.stroke();let Se=O[ie.id];if(Se){let Re=Math.min(fe,Te)*.68;p.globalAlpha=H?he?.95:.38:1,p.drawImage(Se,Ne+(fe-Re)*.5,de+2,Re,Re),p.globalAlpha=1}let me=ie.type==="item"?`${Math.floor(K.fruitScores[ie.itemIdx]||20)}`:ie.title;p.font='900 15px "Arial Black", "Microsoft YaHei", sans-serif',p.textAlign="center",p.textBaseline="bottom",p.fillStyle=he?"#1e0e04":ne?"#ff98a4":"#ffe892",p.fillText(me,Ne+fe*.5,de+Te-2),p.restore()});let z=x+ue+8,P=F+w+8,G=ue*2-16,W=w*2-16;p.save(),Pt(p,z,P,G,W,10),p.fillStyle=H?"#160c24":"#2a1242",p.fill(),p.strokeStyle="#ffd85c",p.lineWidth=3,p.stroke(),p.textAlign="center",p.textBaseline="middle",p.font='900 24px "Arial Black", "Segoe UI", Arial, sans-serif',p.fillStyle="#ffe878",p.fillText("MAGIC WHEEL",z+G*.5,P+28,G-16),p.font='900 38px "Arial Black", Impact, sans-serif',p.fillStyle="#ffffff",p.fillText(`+${Math.floor(b.maryTotalWin||0)}`,z+G*.5,P+W*.53);let se=Math.sin(ce*.014)>0;p.font='700 16px "Segoe UI", Arial, sans-serif',p.fillStyle=b.maryPhase==="running"?se?"#78f4ff":"#ffd878":"#98ff9c";let Y=b.maryPhase==="running"?"Tap Screen / LOCK to Stop!":b.maryLastMsg||"Settling Coins...";p.fillText(Y,z+G*.5,P+W-20,G-14),p.restore()}function Ge(p,H,K,ce){let b=K.miniGame,x=b.stackCounts||[0,0,0,0,0,0,0,0],F=q.x+10,te=oe+6,J=Me-16,ue=ye-12;p.save(),Pt(p,F,te,J,ue,8),p.fillStyle=H?"#0a141c":"#102436",p.fill(),p.strokeStyle="#52e4ff",p.lineWidth=2.6,p.stroke(),p.fillStyle=H?"#102030":"#183854",p.fillRect(F+2,te+2,J-4,38),p.textBaseline="middle",p.font='800 18px "Segoe UI", Arial, sans-serif',p.textAlign="left",p.fillStyle="#ffe878",p.fillText(`COIN STACK \xB7 ${Math.ceil(b.stackTimer||0)}s`,F+14,te+21),p.textAlign="center",p.fillStyle="#78f4ff",p.fillText(`FREE: ${b.stackFreeCoins||0}`,F+J*.54,te+21),p.textAlign="right",p.fillStyle="#88ff92",p.fillText(`EST +${Math.floor(b.stackPreviewWin||0)}`,F+J-14,te+21);let w=54,T=F+w,I=te+46,z=J-w-12,P=ue-84,G=z/8,W=P/6,se=["#40d8ff","#48f088","#d2f648","#ffbe38","#ff6448","#ff48d8"];for(let le=0;le<6;le++){let Ne=I+(5-le)*W;p.font='900 15px "Arial Black", sans-serif',p.textAlign="right",p.textBaseline="middle",p.fillStyle=se[le],p.fillText(`\xD7${fd[le]}`,T-6,Ne+W*.5),p.strokeStyle="rgba(140, 210, 255, 0.14)",p.lineWidth=1,p.beginPath(),p.moveTo(T,Ne+W),p.lineTo(T+z,Ne+W),p.stroke()}let Y=Math.max(0,...x),ie=.65+.35*Math.sin(ce*.015);for(let le=0;le<8;le++){let Ne=T+le*G+4,de=G-8,fe=Math.min(6,x[le]||0),Te=fe>0&&fe===Y;for(let pe=0;pe<6;pe++){let ne=I+(5-pe)*W+3,Se=W-6,me=pe<fe;Pt(p,Ne,ne,de,Se,4),me?(p.save(),Te&&pe===fe-1&&(p.shadowColor=se[pe],p.shadowBlur=12*ie),p.fillStyle=se[pe],p.globalAlpha=H?.72:1,p.fill(),p.strokeStyle="#ffffff",p.lineWidth=Te?1.8:1,p.stroke(),p.restore()):H||(p.fillStyle="rgba(255, 255, 255, 0.06)",p.fill())}let he=V[gs[le].id];he&&(p.globalAlpha=H?.45:1,p.drawImage(he,T+le*G+(G-30)*.5,I+P+4,30,30),p.globalAlpha=1)}p.restore()}function Mt(p,H,K,ce){let b=K.miniGame,x=q.x+10,F=oe+6,te=Me-16,J=ye-12;p.save(),Pt(p,x,F,te,J,8);let ue=p.createLinearGradient(x,F,x,F+J);if(H?(ue.addColorStop(0,"#160824"),ue.addColorStop(1,"#200a14")):(ue.addColorStop(0,"#2a0e4e"),ue.addColorStop(.65,"#4c1456"),ue.addColorStop(1,"#681624")),p.fillStyle=ue,p.fill(),p.strokeStyle="#f6c858",p.lineWidth=2.8,p.stroke(),!H)for(let W=0;W<3;W++){let se=x+te*(.2+W*.3),Y=p.createRadialGradient(se,F+J*.72,10,se,F+J*.72,82);Y.addColorStop(0,"rgba(255, 236, 150, 0.36)"),Y.addColorStop(1,"rgba(255, 236, 150, 0)"),p.fillStyle=Y,p.beginPath(),p.arc(se,F+J*.72,82,0,Math.PI*2),p.fill()}let w=b.hatsPhase==="preview"?"Watch the Top Prize Hat!":b.hatsPhase==="shuffle"?"Shuffling... Keep Your Eyes on It!":b.hatsPhase==="pick"?"Tap a Hat (1/2/3) or Press LOCK!":b.hatsResultText||"Prize Revealed!";p.font='900 22px "Arial Black", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#fff098",p.fillText(w,x+te*.5,F+28,te-24);let T=[x+te*.2,x+te*.5,x+te*.8],I=F+J*.66,z=b.hatVisualX||[0,1,2],P=b.hatPrizes||[{label:"+6 COINS",coins:6,big:!1},{label:"+12 COINS",coins:12,big:!1},{label:"+24 MEGA",coins:24,big:!0}],G=.5+.5*Math.sin(ce*.012);for(let W=0;W<3;W++){let se=z[W],Y=T[0]+se*(T[1]-T[0]),ie=b.hatsPicked===W,le=b.hatsPhase==="preview"||b.hatsPhase==="reveal"&&(ie||b.hatsRevealAll),Ne=le?ie?-64:-48:b.hatsPhase==="pick"?-5*G:0,de=b.hatsPhase==="shuffle"?-Math.abs(Math.sin(se*Math.PI))*20:0;if(p.fillStyle=H?"rgba(255, 200, 80, 0.22)":"rgba(20, 6, 26, 0.55)",p.beginPath(),p.ellipse(Y,I+28,56,14,0,0,Math.PI*2),p.fill(),le){let Te=P[W];p.save(),Pt(p,Y-52,I-14,104,42,8),p.fillStyle=Te.big?"#ff4080":"#1c5488",p.fill(),p.strokeStyle=Te.big?"#fff068":"#78e8ff",p.lineWidth=3,p.stroke(),p.font='900 22px "Arial Black", "Microsoft YaHei", sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#ffffff",p.fillText(Te.label,Y,I+8),p.restore()}p.save(),p.translate(Y,I+Ne+de),ie&&b.hatsPhase==="reveal"&&p.rotate(-.18),b.hatsPhase==="pick"&&(p.shadowColor="#ffd864",p.shadowBlur=10+10*G);let fe=p.createLinearGradient(-38,-48,38,16);fe.addColorStop(0,"#c848f8"),fe.addColorStop(.45,"#7e1eb8"),fe.addColorStop(1,"#360a5c"),p.fillStyle=H?"#3a145c":fe,p.strokeStyle="#ffe278",p.lineWidth=3,p.beginPath(),p.moveTo(-30,-46),p.quadraticCurveTo(0,-52,30,-46),p.lineTo(36,14),p.lineTo(-36,14),p.closePath(),p.fill(),p.stroke(),p.fillStyle="#f2b824",p.fillRect(-34,-4,68,12),oa(p,0,-26,12,5.5,"#fff078"),p.fillStyle=H?"#4a1c74":"#9628d4",p.beginPath(),p.ellipse(0,14,52,12,0,0,Math.PI*2),p.fill(),p.stroke(),p.restore(),b.hatsPhase==="pick"&&(p.font='900 22px "Arial Black", sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillStyle="#ffe878",p.fillText(`${W+1}`,T[W],I+56))}p.restore()}function Qe(p,H,K,ce){var Te,he,pe;let b=Le,x=oe+6,F=it,te=ye-12,J=ne=>String(Math.max(0,Math.min(999999,Math.floor(ne)))),ue=[{label:"COINS",val:J(K.balance),glow:(K.balance||0)<=10},{label:"SCORE",val:J(K.totalWon),glow:K.slot.winFlash>.1},{label:"WIN",val:J(K.lastWinCoins||0),glow:(K.lastWinCoins||0)>0&&K.slot.winFlash>.1}],w=Math.round(te*.182),T=Math.round(te*.022);ue.forEach((ne,Se)=>{let me=x+Se*(w+T);p.save(),Pt(p,b,me,F,w,10);let Re=p.createLinearGradient(b,me,b,me+w);H?(Re.addColorStop(0,"#0c2838"),Re.addColorStop(1,"#081826")):(Re.addColorStop(0,"#72f0ff"),Re.addColorStop(.45,"#3ec8ec"),Re.addColorStop(1,"#1e90c0")),p.fillStyle=Re,p.fill(),p.strokeStyle=ne.glow?"#fff278":"#ffe074",p.lineWidth=3,p.stroke(),p.textAlign="center",p.textBaseline="middle",p.lineJoin="round",p.lineCap="round",p.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.strokeStyle="#062038",p.lineWidth=5.6,p.strokeText(ne.label,b+F*.5,me+w*.27,F-12),p.fillStyle=H?"#b8f4ff":"#fffad4",p.fillText(ne.label,b+F*.5,me+w*.27,F-12),p.font='900 40px "Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif',p.strokeStyle="#0a1c2c",p.lineWidth=7.4,p.strokeText(ne.val,b+F*.5,me+w*.72,F-10),p.fillStyle=ne.glow?"#fff480":"#ffffff",p.fillText(ne.val,b+F*.5,me+w*.72,F-10),p.restore()});let I=x+3*(w+T)+8,z=(K.mysteryFlash||0)>.05||K.miniGame&&K.miniGame.mode!=="none";p.save(),p.lineJoin="round",p.lineCap="round",p.font='900 23px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#240808",p.lineWidth=5.4,p.strokeText(z?"BONUS":"MYSTERY",b+F*.5,I+13,F-8),p.fillStyle=z?"#ffe868":"#ff8c78",p.fillText(z?"BONUS":"MYSTERY",b+F*.5,I+13,F-8);let P=Math.round(F*.8),G=Math.round(te*.175),W=b+(F-P)*.5,se=I+29;if(Pt(p,W,se,P,G,9),p.fillStyle=H?z?"#342408":"#181410":"#fcf8ec",p.fill(),p.strokeStyle=z?"#fff278":"#e4a628",p.lineWidth=3.8,p.stroke(),!H){p.fillStyle="rgba(40, 32, 24, 0.28)";for(let ne=se+8;ne<se+G-5;ne+=8)p.fillRect(W+5,ne,P-10,2.2)}let Y=((Te=K.miniGame)==null?void 0:Te.mode)==="mary"?"WHEEL":((he=K.miniGame)==null?void 0:he.mode)==="stack"?"STACK":((pe=K.miniGame)==null?void 0:pe.mode)==="hats"?"HATS":"?";p.font=Y==="?"?'900 70px "Arial Rounded MT Bold", Arial, sans-serif':'900 28px "Arial Black", Arial, sans-serif',p.strokeStyle="#3a1a04",p.lineWidth=7.4,p.strokeText(Y,W+P*.5,se+G*.54,P-10),p.fillStyle=z?"#fff468":"#ffa814",p.fillText(Y,W+P*.5,se+G*.54,P-10),p.restore();let ie=x+te-62;p.save(),p.lineJoin="round",p.lineCap="round",p.font='900 24px "Arial Rounded MT Bold", "Segoe UI", Arial, sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#2a1004",p.lineWidth=5.4;let le=K.pendingSpins||0,Ne=le>4?`SPINS x${le}`:"SPINS";p.strokeText(Ne,b+F*.5,ie+11,F-8),p.fillStyle="#ffe878",p.fillText(Ne,b+F*.5,ie+11,F-8),Pt(p,b+4,ie+28,F-8,34,16),p.fillStyle=H?"#0e283c":"#2ea6dc",p.fill(),p.strokeStyle="#ffde74",p.lineWidth=2.6,p.stroke();let de=Math.min(4,le),fe=.72+.28*Math.sin(ce*.015);for(let ne=0;ne<4;ne++){let Se=b+26+ne*((F-52)/3),me=ie+45,Re=ne<de||le===0&&ne<2;p.beginPath(),p.arc(Se,me,11,0,Math.PI*2),ne<de?(p.shadowColor="#ff50c8",p.shadowBlur=12*fe,p.fillStyle="#ff6ae0",p.fill(),p.strokeStyle="#ffffff",p.lineWidth=2.2,p.stroke()):H||(p.fillStyle=Re?"#d854b8":"#24669c",p.fill(),p.strokeStyle="#d4eaff",p.lineWidth=1.8,p.stroke())}p.restore()}function yt(p,H,K){let ce=q.y+q.h-xe+2,b=xe-6,x=(q.w-14)/8;for(let F=0;F<8;F++){let te=q.x+7+F*x,J=x-4,ue=Math.floor(K.fruitScores[F]||0),w=K.fruitScoreFlash[F]||0,T=gs[F];p.save(),Pt(p,te,ce,J,b,8);let I=p.createLinearGradient(te,ce,te,ce+b);H?(I.addColorStop(0,w>.1?"#3a4e18":"#241408"),I.addColorStop(1,"#140a04")):w>.1?(I.addColorStop(0,"#fff280"),I.addColorStop(1,"#e69818")):(I.addColorStop(0,"#f2981c"),I.addColorStop(.55,"#c25216"),I.addColorStop(1,"#842410")),p.fillStyle=I,p.fill(),p.strokeStyle=w>.1?"#ffffff":"#ffe478",p.lineWidth=w>.1?3.5:2.6,p.stroke();let z=V[T.id];if(z){p.save(),Pt(p,te+2,ce+2,J-4,b-4,6),p.clip();let G=Math.min(J*.94,b*.72);p.globalAlpha=H?.36:1,p.drawImage(z,te+(J-G)*.5,ce+b-G*.88,G,G),p.globalAlpha=1,p.restore()}let P=Math.round(b*.42);Pt(p,te+4,ce+4,J-8,P,6),p.fillStyle=H?"#281608":"#e87c14",p.fill(),p.strokeStyle="#ffdc70",p.lineWidth=1.8,p.stroke(),p.lineJoin="round",p.lineCap="round",p.font='900 46px "Arial Rounded MT Bold", "YouYuan", "Trebuchet MS", sans-serif',p.textAlign="center",p.textBaseline="middle",p.strokeStyle="#140a04",p.lineWidth=8.2,p.strokeText(String(ue),te+J*.5,ce+4+P*.53),p.fillStyle=w>.1?"#ffffff":ue>=85?"#ffe858":"#8ef4ff",p.fillText(String(ue),te+J*.5,ce+4+P*.53),p.restore()}}let vt="",Dt="",$="",$t="",gt=0;function Nt(p){let H=p.slot,K=p.miniGame||{mode:"none"},ce=H.phase!=="idle"||K.mode&&K.mode!=="none"||(p.mysteryFlash||0)>.05,b=performance.now(),x=(p.bonusCardFlash||0)>.08,F=p.ambientTier||"idle",J=Math.floor(b/(F==="all"||F==="jp3"?85:F!=="idle"||x?120:360))%6,ue=`${J}|${F}|${p.ambientColorHex||0}|${x?1:0}|${p.muted?1:0}|${p.showRules?1:0}|${p.showSupplyModal?1:0}|${p.wiperLocked?1:0}|${K.mode}|${Math.ceil(K.stackTimer||0)}|${K.stackFreeCoins||0}|${Math.floor(K.maryTotalWin||0)}|${K.maryRound||0}|${Math.floor(p.jp1)}|${Math.floor(p.jp2)}|${Math.floor(p.jp3)}|${Math.floor(p.allPool)}|${p.pendingSpins}`;ue!==Dt&&(Dt=ue,ve(p,J));let w=p.supply||{},T=`${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${p.balance<ut.ENERGY_CAP?w.energyNextSec||0:-1}`;T!==$t&&($t=T,L(p));let I=p.showRankModal&&p.rankTab==="friends"&&isWeChat?Math.floor(b/220):0,z=`${(p.splashTimer||0)>0?1:0}|${p.showAgeModal?1:0}|${p.showSettingsModal?1:0}|${p.bgmEnabled?1:0}|${p.sfxEnabled?1:0}|${p.muted?1:0}|${p.wiperLocked?1:0}|${p.showRankModal?1:0}|${p.rankTab||""}|${p.rankOpenCount||0}|${I}|${p.showRules?1:0}|${p.showSupplyModal?1:0}|${p.toastMsg||""}|${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${Math.floor(p.bigWinCount||0)}|${w.energyNextSec||0}|${w.adSimRemain||0}|${w.dailyAdCount||0}|${w.dailyReliefCount||0}|${w.lastSignInDate||""}|${w.statusMsg||""}`;if(z!==$&&($=z,_(p)),ce&&b-gt<32)return;let P=p.fruitScores.map((W,se)=>`${Math.floor(W)}${p.fruitScoreFlash[se]>.1?"!":""}`).join(","),G=ce?`LIVE_${Math.floor(b/32)}_${Z}`:`${Z}|${Math.floor(p.balance)}|${Math.floor(p.totalWon)}|${Math.floor(p.lastWinCoins||0)}|${p.pendingSpins}|${P}`;G!==vt&&(vt=G,ce&&(gt=b),i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,e),ke(i,!1,p,b),s.needsUpdate=!0)}return{screenTexture:s,backboardTexture:a,backboardEmissiveTex:r,topHudTexture:c,rulesTexture:f,supplyTexture:m,balanceBadgeTexture:A,cursorIdleTexA:D,cursorIdleTexB:S,cursorFlashTex:E,popupTextures:k,render:Nt}}var Vs,Xs,la,gM,xM,p0,m0,kn,bo,gs,To,fd,yM,_M,SM,MM,tn,pd,wo=ni(()=>{ts();Os();vo();So();Vs={x:618,y:174,w:136,h:50},Xs={x:14,y:174,w:178,h:50};la=[{id:"m8",name:"Master \xB7 Grand Magician",shortName:"Grand Magician",unlockTitle:"Grand Magician",titleColor:"#ff7ae2",rewardCoins:3880,score:88e3,badge:"S+",color:"#e63c6e"},{id:"m7",name:"Master \xB7 Legend Pusher",shortName:"Legend Pusher",unlockTitle:"Legend Pusher",titleColor:"#ffa74a",rewardCoins:2200,score:38e3,badge:"S",color:"#ea8622"},{id:"m6",name:"Master \xB7 Diamond Ace",shortName:"Diamond Ace",unlockTitle:"Diamond Ace",titleColor:"#6ad8ff",rewardCoins:1500,score:18e3,badge:"A+",color:"#2ca2e8"},{id:"m5",name:"Master \xB7 Gold Striker",shortName:"Gold Striker",unlockTitle:"Gold Striker",titleColor:"#ffe066",rewardCoins:1e3,score:8e3,badge:"A",color:"#d6a428"},{id:"m4",name:"Master \xB7 Emerald Pro",shortName:"Emerald Pro",unlockTitle:"Emerald Pro",titleColor:"#62f2a2",rewardCoins:600,score:3500,badge:"B+",color:"#2db86c"},{id:"m3",name:"Master \xB7 Silver Ace",shortName:"Silver Ace",unlockTitle:"Silver Ace",titleColor:"#dce8fa",rewardCoins:400,score:1500,badge:"B",color:"#7e94b8"},{id:"m2",name:"Master \xB7 Bronze Star",shortName:"Bronze Star",unlockTitle:"Bronze Star",titleColor:"#eba56c",rewardCoins:250,score:500,badge:"C",color:"#b8703b"},{id:"m1",name:"Trial \xB7 Rising Spark",shortName:"Rising Spark",unlockTitle:"Rising Spark",titleColor:"#8cd8ff",rewardCoins:150,score:150,badge:"D",color:"#5889ab"}];gM=960,xM=662,p0=768,m0=260,kn={x:144,y:350,w:480,h:331},bo=["FAN","HAT","BOX","ORB","GEM","UMBRELLA","POT","CUPS","MAGICIAN"],gs=[{id:"FAN",label:"Orange",scoreIdx:0,glow:"#ff9638",rgb:[255,150,56]},{id:"HAT",label:"Apple",scoreIdx:1,glow:"#ff4858",rgb:[255,72,88]},{id:"BOX",label:"Blueberry",scoreIdx:2,glow:"#3ec4ff",rgb:[62,196,255]},{id:"ORB",label:"Watermelon",scoreIdx:3,glow:"#44ee72",rgb:[68,238,114]},{id:"GEM",label:"Grape",scoreIdx:4,glow:"#be64ff",rgb:[190,100,255]},{id:"UMBRELLA",label:"Peach",scoreIdx:5,glow:"#ff5eb8",rgb:[255,94,184]},{id:"POT",label:"Cherry",scoreIdx:6,glow:"#ff5260",rgb:[255,82,96]},{id:"CUPS",label:"Lemon",scoreIdx:7,glow:"#ffdc48",rgb:[255,220,72]}],To=[{type:"item",itemIdx:0,id:"FAN",title:"Orange",col:0,row:0},{type:"item",itemIdx:1,id:"HAT",title:"Apple",col:1,row:0},{type:"item",itemIdx:2,id:"BOX",title:"Blueberry",col:2,row:0},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:3,row:0},{type:"item",itemIdx:3,id:"ORB",title:"Watermelon",col:3,row:1},{type:"bonus",itemIdx:-1,id:"X2",title:"x2",col:3,row:2},{type:"item",itemIdx:4,id:"GEM",title:"Grape",col:3,row:3},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:2,row:3},{type:"item",itemIdx:5,id:"UMBRELLA",title:"Peach",col:1,row:3},{type:"item",itemIdx:6,id:"POT",title:"Cherry",col:0,row:3},{type:"jackpot",itemIdx:-1,id:"MAGICIAN",title:"MAGIC",col:0,row:2},{type:"out",itemIdx:-1,id:"OUT",title:"OUT",col:0,row:1}],fd=[1,2,4,8,15,30],yM=[-1.0349,-.7393,-.4436,-.1479,.1479,.4436,.7393,1.0396],_M=.104,SM=.296,MM=2.28,tn={width:2.64,height:3.4,bottomY:.22,topY:3.62,z:0,coinPlaneZ:.06,chutes:{left:{x:-.4529,y:3.62},right:{x:.4529,y:3.62}},wipers:{leftPivot:{x:-.5456,y:3.2731},rightPivot:{x:.5456,y:3.2731},armLen:.36},wheel:{centerY:2.2385,width:2.192,height:1.507},bonusRail:{y:1.216,xMin:-.74,xMax:.74,halfW:.17},channels:{y:.7373,radius:_M,totalWidth:MM,xs:yM,halfSpacing:SM*.5}},pd={topHudHeightNorm:204/1376,topButtons:{mute:{u0:.01,u1:.19,v0:0,v1:.11},rules:{u0:.2,u1:.39,v0:0,v1:.11},reset:{u0:.4,u1:.59,v0:0,v1:.11},swing:{u0:.8,u1:.99,v0:0,v1:.11}},chutes:tn.chutes,wipers:tn.wipers,bonusRail:tn.bonusRail,channels:tn.channels}});function md(n,e={}){var B,U,V,N,Z,ee,q;let t=e.textureWidth||256,i=e.textureHeight||128,s=(B=e.clipBias)!=null?B:.002,a=new mt((U=e.steelTint)!=null?U:14081768),r=new mt((V=e.baseSteelCol)!=null?V:3883596),o=(N=e.reflectivity)!=null?N:.84,l=(Z=e.brushedStrength)!=null?Z:.0025,c=(ee=e.topShadowStrength)!=null?ee:.42,u=(q=e.sideBias)!=null?q:0,d=new qn(t,i,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),f=new jt,g=new bi({uniforms:{tDiffuse:{value:d.texture},textureMatrix:{value:f},uSteelTint:{value:a},uBaseSteel:{value:r},uReflectivity:{value:o},uBrushed:{value:l},uTopShadow:{value:c},uSideBias:{value:u}},vertexShader:`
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
    `,side:Wi}),y=new je(n,g),h=new fi,m=new Q,_=new Q,C=new Q,M=new jt,A=new Q(0,0,-1),L=new dn,D=new Q,S=new Q,E=new dn,k=new Dn;function O(xe,oe,ye,Me=[]){if(y.updateMatrixWorld(!0),_.setFromMatrixPosition(y.matrixWorld),C.setFromMatrixPosition(ye.matrixWorld),M.extractRotation(y.matrixWorld),m.set(0,0,1).applyMatrix4(M).normalize(),D.subVectors(_,C),D.dot(m)>0)return;D.reflect(m).negate(),D.add(_),M.extractRotation(ye.matrixWorld),A.set(0,0,-1).applyMatrix4(M).add(C),S.subVectors(_,A),S.reflect(m).negate(),S.add(_),k.position.copy(D),k.up.set(0,1,0).applyMatrix4(M).reflect(m),k.lookAt(S),k.far=ye.far,k.near=ye.near,k.fov=ye.fov,k.aspect=ye.aspect,k.updateMatrixWorld(),k.projectionMatrix.copy(ye.projectionMatrix),f.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),f.multiply(k.projectionMatrix),f.multiply(k.matrixWorldInverse),f.multiply(y.matrixWorld),h.setFromNormalAndCoplanarPoint(m,_),h.applyMatrix4(k.matrixWorldInverse),L.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let Le=k.projectionMatrix;E.x=(Math.sign(L.x)+Le.elements[8])/Le.elements[0],E.y=(Math.sign(L.y)+Le.elements[9])/Le.elements[5],E.z=-1,E.w=(1+Le.elements[10])/Le.elements[14],L.multiplyScalar(2/L.dot(E)),Le.elements[2]=L.x,Le.elements[6]=L.y,Le.elements[10]=L.z+1-s,Le.elements[14]=L.w;let it=xe.getRenderTarget(),ge=xe.getScissorTest(),Ce=xe.toneMapping,Be=xe.toneMappingExposure,He=[];y.visible=!1;for(let Ee=0;Ee<Me.length;Ee++){let Ye=Me[Ee];Ye&&(He.push([Ye,Ye.visible]),Ye.visible=!1)}xe.setScissorTest(!1),xe.setRenderTarget(d),xe.setViewport(0,0,t,i),xe.toneMapping=Fs,xe.toneMappingExposure=1.18,xe.setClearColor(0,0),xe.clear(!0,!0,!1),xe.render(oe,k),y.visible=!0;for(let Ee=0;Ee<He.length;Ee++)He[Ee][0].visible=He[Ee][1];xe.toneMapping=Ce,xe.toneMappingExposure=Be,xe.setRenderTarget(it),xe.setScissorTest(ge)}return{mesh:y,updateMirror:O,renderTarget:d}}function y0(n,e,t,i={}){var B;let s=i.textureWidth||256,a=i.textureHeight||128,r=(B=i.clipBias)!=null?B:.002,o=new qn(s,a,{minFilter:Et,magFilter:Et,format:Zn,depthBuffer:!0,stencilBuffer:!1}),l=new jt,c=new mt(16762980),u=new bi({uniforms:{tDiffuse:{value:o.texture},worldTextureMatrix:{value:l},uAmbientColor:{value:c},uAmbientBoost:{value:0}},vertexShader:`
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
    `,side:Wi}),d=new je(n,u),f=new je(e,u),g=new mn;g.name="redAcrylicMirrorTops3D",g.add(d,f);let y=new fi,h=new Q(0,1,0),m=new Q(0,t,.72),_=new Q,C=new jt,M=new Q(0,0,-1),A=new dn,L=new Q,D=new Q,S=new dn,E=new Dn;function k(U,V=0){c.setHex(U||16762980),u.uniforms.uAmbientBoost.value=V}function O(U,V,N,Z=[]){if(_.setFromMatrixPosition(N.matrixWorld),m.set(0,t,.72),L.subVectors(m,_),L.dot(h)>0)return;L.reflect(h).negate(),L.add(m),C.extractRotation(N.matrixWorld),M.set(0,0,-1).applyMatrix4(C).add(_),D.subVectors(m,M),D.reflect(h).negate(),D.add(m),E.position.copy(L),E.up.set(0,1,0).applyMatrix4(C).reflect(h),E.lookAt(D),E.far=N.far,E.near=N.near,E.fov=N.fov,E.aspect=N.aspect,E.updateMatrixWorld(),E.projectionMatrix.copy(N.projectionMatrix),l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(E.projectionMatrix),l.multiply(E.matrixWorldInverse),y.setFromNormalAndCoplanarPoint(h,m),y.applyMatrix4(E.matrixWorldInverse),A.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let ee=E.projectionMatrix;S.x=(Math.sign(A.x)+ee.elements[8])/ee.elements[0],S.y=(Math.sign(A.y)+ee.elements[9])/ee.elements[5],S.z=-1,S.w=(1+ee.elements[10])/ee.elements[14],A.multiplyScalar(2/A.dot(S)),ee.elements[2]=A.x,ee.elements[6]=A.y,ee.elements[10]=A.z+1-r,ee.elements[14]=A.w;let q=U.getRenderTarget(),xe=U.getScissorTest(),oe=U.toneMapping,ye=U.toneMappingExposure,Me=[];g.visible=!1;for(let Le=0;Le<Z.length;Le++){let it=Z[Le];it&&(Me.push([it,it.visible]),it.visible=!1)}U.setScissorTest(!1),U.setRenderTarget(o),U.setViewport(0,0,s,a),U.toneMapping=Fs,U.toneMappingExposure=1.15,U.setClearColor(0,0),U.clear(!0,!0,!1),U.render(V,E),g.visible=!0;for(let Le=0;Le<Me.length;Le++)Me[Le][0].visible=Me[Le][1];U.toneMapping=oe,U.toneMappingExposure=ye,U.setRenderTarget(q),U.setScissorTest(xe)}return{group:g,leftMesh:d,rightMesh:f,updateMirror:O,setAmbient:k,renderTarget:o}}var _0=ni(()=>{ts()});function M0(n){let{flareStartZ:e,flareEndZ:t,halfWBack:i,halfWFront:s}=jn.lowerDeck;if(n<=e)return i;if(n>=t)return s;let a=(n-e)/Math.max(.01,t-e);return i+(s-i)*a}function $s(n){let{topY:e,lipStartZ:t,maxZ:i,lipRiseY:s}=jn.lowerDeck;if(n<=t)return{y:e,tiltRx:0};let a=Math.max(.01,i-t),r=Math.max(0,Math.min(1,(n-t)/a)),o=s*(.25*r*r+.75*r),l=s/a*(.5*r+.75);return{y:e+o,tiltRx:-Math.atan(l)}}function v0(n){let i=new Float32Array(524288),s=(l,c,u,d,f,g,y)=>{let h=Math.max(0,Math.floor((l-u*2.6)*512)),m=Math.min(511,Math.ceil((l+u*2.6)*512)),_=Math.max(0,Math.floor((c-d*2.6)*256)),C=Math.min(255,Math.ceil((c+d*2.6)*256));for(let M=_;M<=C;M++){let A=((M+.5)/256-c)/d,L=A*A;for(let D=h;D<=m;D++){let S=((D+.5)/512-l)/u,E=Math.exp(-(S*S+L));if(E<.002)continue;let k=(M*512+D)*4;i[k]+=f*E,i[k+1]+=g*E,i[k+2]+=y*E}}};for(let l=0;l<256;l++){let c=(l+.5)/256,u=.022;u+=.44*Math.exp(-(((c-.14)/.055)**2)),u+=.34*Math.exp(-(((c-.32)/.052)**2)),u+=1.05*Math.exp(-(((c-.47)/.028)**2)),u+=.18*Math.exp(-(((c-.62)/.09)**2));for(let d=0;d<512;d++){let f=(d+.5)/512,g=.38+.62*(.5+.5*Math.cos((f-.5)*Math.PI*6)),y=u*(c>.36&&c<.56?g:.68+.32*g),h=(l*512+d)*4;i[h]=y*1.02,i[h+1]=y*1,i[h+2]=y*.98,i[h+3]=1}}s(.5,.25,.15,.055,1.85,1.92,2.08);for(let l=0;l<12;l++){let c=.12+l/11*.76;s(c,.13,.011,.013,5.4,4.7,3.3)}s(.28,.055,.022,.016,3.6,3.6,3.5),s(.72,.062,.022,.016,4,3.6,2.9),s(.5,.038,.018,.014,3.1,3.2,3.4);for(let l=0;l<6;l++){let c=.22+l*.052;s(.14,c,.022,.018,5.2,3.9,1.9),s(.86,c,.022,.018,5.2,3.9,1.9)}for(let l=0;l<6;l++){let c=.24+l/5*.52;s(c,.38,.028,.02,2.8,2.85,2.95)}s(.22,.46,.02,.08,3.6,3.9,4.3),s(.78,.46,.02,.08,3.6,3.9,4.3);let a=new or(i,512,256,Zn,mi);a.mapping=ta,a.colorSpace=ar,a.magFilter=Et,a.minFilter=Et,a.needsUpdate=!0;let r=new sa(n);r.compileEquirectangularShader();let o=r.fromEquirectangular(a);return a.dispose(),r.dispose(),o.texture}function b0(){let n=new mn;n.add(new Qa(15922943,658450,.2));let e=new Kr(16774630,1.45);e.position.set(-1.35,4.8,3.6),n.add(e);let t=new Kr(16766617,.85);t.position.set(3.4,3.1,2.4),n.add(t);let i=new Zr(16776437,5.4,4.2,1.15);i.position.set(-.76,.06,1.98),n.add(i);let s=new Zr(16768160,6.4,4,1.15);return s.position.set(-.34,-.02,2.62),n.add(s),{group:n}}function S0(n,e,t){let s=an(128,128),a=s.getContext("2d"),r=a.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,n),r.addColorStop(.42,e),r.addColorStop(1,t),a.fillStyle=r,a.fillRect(0,0,128,128);let o=new rn(s);return o.colorSpace=kt,o}function Ys(n,e){return[n,ai-e]}function T0(n){let e=new mn;e.name="photorealMachine3DLayer";let t=new Gi,i=new Gi,s=Jn("assets/cabinet-bg.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,a=Jn("assets/cabinet-fg-rgb.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,r=Jn("assets/cabinet-fg-alpha.png",{srgb:!1,mipmaps:!1,anisotropy:4}).texture,o=Jn("assets/sprite-crown-cursor.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,l=Jn("assets/sprite-wiper-arm.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,c=Jn("assets/sprite-btn-stop.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,u=Jn("assets/sprite-btn-coin.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,d=Jn("assets/sprite-blue-pusher.png",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,f=Jn("assets/sprite-coin-stack.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture,g=Jn("assets/pusher-mirror-front.jpg",{srgb:!0,mipmaps:!1,anisotropy:4}).texture;f.wrapS=Nn,f.wrapT=Nn;let y=S0("rgba(255,250,210,0.92)","rgba(255,196,74,0.45)","rgba(255,140,20,0)"),h=S0("rgba(255,255,255,0.95)","rgba(255,255,255,0.42)","rgba(255,255,255,0)"),m=new je(new Wt(ri,ai),new un({map:s,depthTest:!1,depthWrite:!1,toneMapped:!1}));m.position.set(ri*.5,ai*.5,0),m.renderOrder=0,t.add(m);let _=new je(new Wt(kn.w,kn.h),new un({map:n.screenTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),[C,M]=Ys(kn.x+kn.w*.5,kn.y+kn.h*.5);_.position.set(C,M,.5),_.renderOrder=10,t.add(_);let A=[];[350,417,484,551,618,685,752,819,886].forEach((Pe,bt)=>{A.push({x:63,y:Pe,phaseIdx:bt,side:-1}),A.push({x:705,y:Pe,phaseIdx:bt,side:1})});let D=new Wt(66,66),S=new un({map:h,transparent:!0,opacity:.76,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),E=new Ps(D,S,A.length);E.renderOrder=20;let k=new An,O=new mt;A.forEach((Pe,bt)=>{let[_t,Oe]=Ys(Pe.x,Pe.y);k.position.set(_t,Oe,.8),k.scale.setScalar(1),k.updateMatrix(),E.setMatrixAt(bt,k.matrix),E.setColorAt(bt,O.setHex(16765042))}),E.instanceMatrix.needsUpdate=!0,E.instanceColor&&(E.instanceColor.needsUpdate=!0),t.add(E);let B=new un({map:h,color:16762980,transparent:!0,opacity:0,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),U=B.clone(),V=new je(new Wt(168,640),B),[N,Z]=Ys(64,614);V.position.set(N,Z,.72),V.renderOrder=18,t.add(V);let ee=new je(new Wt(168,640),U),[q,xe]=Ys(704,614);ee.position.set(q,xe,.72),ee.renderOrder=18,t.add(ee);function oe(Pe,bt){let Oe=an(128,128),_e=Oe.getContext("2d"),Ve=new rn(Oe);Ve.colorSpace=kt,Ve.minFilter=Et,Ve.magFilter=Et,Ve.generateMipmaps=!1;let[qe,xt,Ke]=bt.rgb||[255,190,90];function Ft(At){_e.clearRect(0,0,128,128);let rt=128*.5,Ut=128*.5,Tt=_e.createLinearGradient(0,4,0,124);Tt.addColorStop(0,"#727a86"),Tt.addColorStop(.35,"#e8eef5"),Tt.addColorStop(.7,"#9aa4b2"),Tt.addColorStop(1,"#4a525e"),_e.beginPath(),_e.arc(rt,Ut,61,0,Math.PI*2),_e.fillStyle=Tt,_e.fill(),_e.beginPath(),_e.arc(rt,Ut,55,0,Math.PI*2),_e.fillStyle="#18141c",_e.fill(),_e.save(),_e.beginPath(),_e.arc(rt,Ut,52,0,Math.PI*2),_e.clip();let Ct=_e.createRadialGradient(rt,Ut-8,4,rt,Ut,54);if(Ct.addColorStop(0,`rgba(${Math.min(255,qe+85)}, ${Math.min(255,xt+85)}, ${Math.min(255,Ke+85)}, 0.96)`),Ct.addColorStop(.52,`rgba(${qe}, ${xt}, ${Ke}, 0.95)`),Ct.addColorStop(.86,`rgba(${Math.round(qe*.52)}, ${Math.round(xt*.52)}, ${Math.round(Ke*.52)}, 0.98)`),Ct.addColorStop(1,`rgba(${Math.round(qe*.24)}, ${Math.round(xt*.24)}, ${Math.round(Ke*.24)}, 1.0)`),_e.fillStyle=Ct,_e.fillRect(0,0,128,128),At){_e.save(),_e.beginPath(),_e.arc(rt,Ut,45,0,Math.PI*2),_e.clip(),_e.globalAlpha=.88,_e.shadowColor="rgba(255, 255, 255, 0.45)",_e.shadowBlur=8;let qt=68;_e.drawImage(At,rt-qt*.5,Ut-qt*.5+2,qt,qt),_e.restore();let yn=_e.createRadialGradient(rt,Ut,10,rt,Ut,52);yn.addColorStop(0,"rgba(255, 255, 255, 0.04)"),yn.addColorStop(.75,`rgba(${qe}, ${xt}, ${Ke}, 0.16)`),yn.addColorStop(1,`rgba(${Math.round(qe*.3)}, ${Math.round(xt*.3)}, ${Math.round(Ke*.3)}, 0.46)`),_e.fillStyle=yn,_e.fillRect(0,0,128,128)}let ft=_e.createLinearGradient(rt,Ut-52,rt,Ut-4);ft.addColorStop(0,"rgba(255, 255, 255, 0.82)"),ft.addColorStop(.55,"rgba(255, 255, 255, 0.24)"),ft.addColorStop(1,"rgba(255, 255, 255, 0.0)"),_e.beginPath(),_e.ellipse(rt,Ut-26,36,20,0,0,Math.PI*2),_e.fillStyle=ft,_e.fill(),_e.beginPath(),_e.ellipse(rt-15,Ut-30,10,5.5,-.35,0,Math.PI*2),_e.fillStyle="rgba(255, 255, 255, 0.88)",_e.fill();let sn=_e.createRadialGradient(rt,Ut+44,4,rt,Ut+44,34);sn.addColorStop(0,"rgba(255, 255, 255, 0.56)"),sn.addColorStop(.6,`rgba(${Math.min(255,qe+70)}, ${Math.min(255,xt+70)}, ${Math.min(255,Ke+70)}, 0.22)`),sn.addColorStop(1,"rgba(255, 255, 255, 0.0)"),_e.fillStyle=sn,_e.fillRect(0,Ut+12,128,48),_e.strokeStyle="rgba(12, 8, 18, 0.52)",_e.lineWidth=5,_e.beginPath(),_e.arc(rt,Ut,51,0,Math.PI*2),_e.stroke(),_e.restore(),Ve.needsUpdate=!0}return Ft(null),mo(`assets/fruit-${Pe}.png`).then(At=>Ft(At)).catch(()=>{}),Ve}let ye=[164,227,290,353,416,479,542,605],Me=new Wt(72,72),Le=new Wt(52,52),it=[],ge=gs.map((Pe,bt)=>{let _t=oe(bt,Pe),Oe=new un({map:_t,transparent:!0,opacity:.98,depthTest:!1,depthWrite:!1,toneMapped:!1}),_e=new je(Le,Oe),[Ve,qe]=Ys(ye[bt],838);_e.position.set(Ve,qe,.95),_e.renderOrder=26,t.add(_e),it.push({mesh:_e,mat:Oe});let xt=new un({map:h,color:new mt(Pe.glow),transparent:!0,opacity:.16,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ke=new je(Me,xt);return Ke.position.set(Ve,qe,1.05),Ke.renderOrder=30,t.add(Ke),xt}),Ce=new mn;Ce.name="metalWipers3D";let Be=new gn({color:12766424,metalness:.96,roughness:.16,envMapIntensity:1.55}),He=new gn({color:3554632,metalness:.94,roughness:.28,envMapIntensity:1.35}),Ee=new gn({color:14458928,metalness:.94,roughness:.18,envMapIntensity:1.65});function Ye(Pe,bt){let _t=new mn;_t.position.set(Pe.x,Pe.y,tn.coinPlaneZ+.015);let Oe=tn.wipers.armLen,_e=bt?-1:1,Ve=new je(new ii(.082,.086,.046,24),Be);Ve.rotation.x=Math.PI*.5,_t.add(Ve);let qe=new je(new ii(.056,.056,.054,20),He);qe.rotation.x=Math.PI*.5,_t.add(qe);let xt=new je(new ii(.028,.028,.064,6),Be);xt.rotation.x=Math.PI*.5,_t.add(xt);let Ke=new je(new en(Oe,.044,.026),Be);Ke.position.set(_e*Oe*.5,0,.008),_t.add(Ke);let Ft=new je(new en(Oe*.72,.016,.03),He);Ft.position.set(_e*Oe*.48,0,.009),_t.add(Ft);let At=new je(new ii(.038,.038,.044,20),Ee);At.rotation.x=Math.PI*.5,At.position.set(_e*Oe,0,.006),_t.add(At);let rt=new je(new ii(.016,.016,.052,12),Be);return rt.rotation.x=Math.PI*.5,rt.position.set(_e*Oe,0,.006),_t.add(rt),Ce.add(_t),{pivot:_t,accentMat:Ee}}let Lt=Ye(tn.wipers.leftPivot,!1),et=Ye(tn.wipers.rightPivot,!0);e.add(Ce);function St(Pe=!1,bt=!1){let _e=an(256,256),Ve=_e.getContext("2d"),qe=Pe?Ve.createLinearGradient(0,0,256,0):Ve.createLinearGradient(0,0,0,256);qe.addColorStop(0,"#adb0b4"),qe.addColorStop(.32,"#cfd2d6"),qe.addColorStop(.62,"#b8bbc0"),qe.addColorStop(1,"#9a9da2"),Ve.fillStyle=qe,Ve.fillRect(0,0,256,256);for(let Ke=0;Ke<640;Ke++){let Ft=(Math.sin(Ke*12.9898+1.3)*43758.5453%1+1)%1,At=(Math.sin(Ke*78.233+4.7)*29451.1357%1+1)%1,rt=Math.floor(155+Ft*88);Ve.fillStyle=`rgba(${rt},${rt},${rt},${(.06+At*.08).toFixed(3)})`,Pe?Ve.fillRect(Math.floor(At*256),0,1,256):Ve.fillRect(0,Math.floor(At*256),256,1)}if(bt){let Ke=Ve.createLinearGradient(0,0,0,256);Ke.addColorStop(0,"rgba(10, 10, 12, 0.84)"),Ke.addColorStop(.24,"rgba(18, 19, 22, 0.36)"),Ke.addColorStop(.68,"rgba(0, 0, 0, 0.02)"),Ke.addColorStop(1,"rgba(10, 10, 12, 0.48)"),Ve.fillStyle=Ke,Ve.fillRect(0,0,256,256)}let xt=new rn(_e);return xt.colorSpace=kt,xt.wrapS=Mi,xt.wrapT=bt?Nn:Mi,bt||xt.repeat.set(2,2),xt}let ct=St(!1,!1),ve=St(!1,!0),ke=St(!1,!0),Ae=new gn({map:ct,color:13686752,metalness:.96,roughness:.16,envMapIntensity:1.35}),We=new gn({map:ct,color:7239040,metalness:.94,roughness:.22,envMapIntensity:1.38});function Ge(Pe=!1){let Oe=an(256,256),_e=Oe.getContext("2d"),Ve=_e.createImageData(256,256),qe=Ve.data;for(let Ke=0;Ke<256;Ke++){let Ft=Ke/255,At=Pe?148+Math.sin(Ft*Math.PI)*32-(1-Ft)*28:164+Math.sin(Ft*Math.PI)*18;for(let rt=0;rt<256;rt++){let Ut=Math.sin(rt*12.9898+Ke*78.233)*43758.5453,Tt=Math.sin(rt*39.3468+Ke*11.135)*24634.6345,Ct=(Ut-Math.floor(Ut)+(Tt-Math.floor(Tt))-1)*18,ft=Math.max(40,Math.min(238,Math.round(At+Ct))),sn=(Ke*256+rt)*4;qe[sn]=ft,qe[sn+1]=ft,qe[sn+2]=Math.min(242,ft+2),qe[sn+3]=255}}if(_e.putImageData(Ve,0,0),Pe){let Ke=_e.createLinearGradient(0,0,0,256);Ke.addColorStop(0,"rgba(12, 13, 16, 0.80)"),Ke.addColorStop(.22,"rgba(18, 20, 24, 0.32)"),Ke.addColorStop(.74,"rgba(0, 0, 0, 0.0)"),Ke.addColorStop(1,"rgba(10, 11, 14, 0.44)"),_e.fillStyle=Ke,_e.fillRect(0,0,256,256)}let xt=new rn(Oe);return xt.colorSpace=kt,xt.wrapS=Mi,xt.wrapT=Pe?Nn:Mi,Pe||xt.repeat.set(2,2),xt}function Mt(){let _t=an(256,128),Oe=_t.getContext("2d"),_e=Oe.createLinearGradient(0,0,0,128);_e.addColorStop(0,"#c8d2de"),_e.addColorStop(.16,"#6e7886"),_e.addColorStop(.42,"#aeb8c6"),_e.addColorStop(.66,"#76808e"),_e.addColorStop(.88,"#9aa4b2"),_e.addColorStop(1,"#4c5460"),Oe.fillStyle=_e,Oe.fillRect(0,0,256,128);let Ve=Oe.createLinearGradient(0,0,256,128);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.24,"rgba(244,248,255,0.48)"),Ve.addColorStop(.36,"rgba(200,214,232,0.06)"),Ve.addColorStop(.64,"rgba(255,244,226,0.38)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Oe.fillStyle=Ve,Oe.fillRect(0,0,256,128);for(let Ke=0;Ke<12;Ke++){let Ft=12+Ke*21,At=128*.78+(Ke%2*8-4),rt=Oe.createRadialGradient(Ft,At,2,Ft,At,21),Ut=Ke>=7;rt.addColorStop(0,Ut?"rgba(255, 232, 182, 0.62)":"rgba(232, 240, 250, 0.58)"),rt.addColorStop(.55,Ut?"rgba(210, 178, 126, 0.28)":"rgba(176, 190, 208, 0.25)"),rt.addColorStop(1,"rgba(180, 190, 204, 0)"),Oe.fillStyle=rt,Oe.fillRect(Ft-22,At-20,44,40)}let qe=Oe.createLinearGradient(0,0,0,16);qe.addColorStop(0,"rgba(16, 20, 26, 0.58)"),qe.addColorStop(1,"rgba(16, 20, 26, 0)"),Oe.fillStyle=qe,Oe.fillRect(0,0,256,16),Oe.fillStyle="rgba(255, 255, 255, 0.08)";for(let Ke=4;Ke<128;Ke+=5)Oe.fillRect(0,Ke,256,1);let xt=new rn(_t);return xt.colorSpace=kt,xt}let Qe=Ge(!1),yt=Ge(!0),vt=Mt(),Dt=new gn({map:vt,emissiveMap:vt,emissive:5660266,emissiveIntensity:.42,color:13687012,metalness:.84,roughness:.16,envMapIntensity:1.15,side:wi});function $(){let _t=an(256,256),Oe=_t.getContext("2d"),_e=Oe.createLinearGradient(0,0,256,256);_e.addColorStop(0,"#4e0512"),_e.addColorStop(.32,"#860b20"),_e.addColorStop(.62,"#a20f28"),_e.addColorStop(.88,"#72081a"),_e.addColorStop(1,"#3e040e"),Oe.fillStyle=_e,Oe.fillRect(0,0,256,256);let Ve=Oe.createLinearGradient(0,0,256,256*.78);Ve.addColorStop(0,"rgba(255, 224, 212, 0.0)"),Ve.addColorStop(.4,"rgba(255, 200, 196, 0.10)"),Ve.addColorStop(.48,"rgba(255, 232, 224, 0.22)"),Ve.addColorStop(.56,"rgba(255, 192, 186, 0.06)"),Ve.addColorStop(1,"rgba(255, 224, 212, 0.0)"),Oe.fillStyle=Ve,Oe.fillRect(0,0,256,256);let qe=new rn(_t);return qe.colorSpace=kt,qe.wrapS=rr,qe.wrapT=rr,qe.repeat.set(.85,.85),qe}let $t=$(),gt=new hr({map:$t,color:16777215,emissive:3539981,emissiveIntensity:.36,metalness:.04,roughness:.14,clearcoat:.42,clearcoatRoughness:.08,reflectivity:.65,envMapIntensity:.92}),Nt=new hr({color:6424342,emissive:2097672,emissiveIntensity:.28,metalness:.06,roughness:.16,clearcoat:.35,clearcoatRoughness:.1,envMapIntensity:.85}),p=new gn({color:1835784,emissive:524547,emissiveIntensity:.18,metalness:.22,roughness:.42,envMapIntensity:.85}),H=new gn({color:16054267,metalness:.98,roughness:.08,envMapIntensity:1.65}),K=new gn({color:15134196,metalness:.96,roughness:.13,envMapIntensity:1.72}),ce=new un({color:721926}),{upperDeck:b,lowerDeck:x}=jn,F=new ds;F.moveTo(-.84,-.3),F.lineTo(.84,-.3),F.lineTo(.84,x.flareStartZ),F.lineTo(1.38,x.flareEndZ),F.lineTo(1.38,x.lipStartZ),F.lineTo(-1.38,x.lipStartZ),F.lineTo(-1.38,x.flareEndZ),F.lineTo(-.84,x.flareStartZ),F.closePath();let te=new je(new $r(F),We.clone());te.rotation.x=-Math.PI*.5,te.scale.y=-1,te.position.y=-.003,te.material.side=wi,e.add(te);let J=new mn;J.name="true3DFrontLip304";let ue=Math.hypot(x.maxZ-x.lipStartZ,x.lipRiseY),w=Math.atan2(x.lipRiseY,x.maxZ-x.lipStartZ),T=new je(new en(2.7,.014,ue),We);T.position.set(0,x.lipRiseY*.5-.007,(x.lipStartZ+x.maxZ)*.5),T.rotation.x=-w,J.add(T);let I=new je(new ii(.011,.011,2.72,12),K);I.rotation.z=Math.PI*.5,I.position.set(0,x.lipRiseY-.006,x.maxZ+.003),J.add(I);let z=new je(new en(2.72,.042,.014),new gn({color:2237998,metalness:.85,roughness:.42,envMapIntensity:.75}));z.position.set(0,x.lipRiseY-.032,x.maxZ-.002),J.add(z),e.add(J);let P=[],G=new mn;G.name="sideBaffleMirrors3D",e.add(G);let W=new mn;W.name="redAcrylicSidePlatforms3D",e.add(W);let se=new mn;se.name="baffleTrimHardware3D",e.add(se);let Y=new mn;Y.name="mechanicalWingDeflectors3D",e.add(Y);function ie(){let _t=an(512,256),Oe=_t.getContext("2d"),_e=an(512,256),Ve=_e.getContext("2d"),qe=an(512,256),xt=qe.getContext("2d"),Ke=Oe.createLinearGradient(0,0,512,256);Ke.addColorStop(0,"#6e7684"),Ke.addColorStop(.2,"#cfd8e4"),Ke.addColorStop(.38,"#5a6270"),Ke.addColorStop(.58,"#d8d4cc"),Ke.addColorStop(.78,"#6c7482"),Ke.addColorStop(1,"#a8b2c0"),Oe.fillStyle=Ke,Oe.fillRect(0,0,512,256);let Ft=Oe.createLinearGradient(0,0,512,0);Ft.addColorStop(0,"rgba(255, 198, 132, 0.28)"),Ft.addColorStop(.35,"rgba(255, 246, 232, 0.30)"),Ft.addColorStop(.72,"rgba(182, 202, 224, 0.16)"),Ft.addColorStop(1,"rgba(210, 96, 112, 0.22)"),Oe.fillStyle=Ft,Oe.fillRect(0,22,512,212),Ve.fillStyle="#383838",Ve.fillRect(0,0,512,256),xt.fillStyle="#808080",xt.fillRect(0,0,512,256);let At=4207,rt=()=>(At=At*16807%2147483647,(At-1)/2147483646);for(let ft=0;ft<420;ft++){let sn=rt()*256,qt=512*(.28+rt()*.72),yn=rt()*(512-qt*.5),ui=rt()>.45;Oe.fillStyle=ui?`rgba(255,255,255,${(.05+rt()*.11).toFixed(3)})`:`rgba(28,36,48,${(.05+rt()*.1).toFixed(3)})`,Oe.fillRect(yn,sn,qt,1+rt()*1.1);let zn=ui?42+Math.floor(rt()*28):68+Math.floor(rt()*40);Ve.fillStyle=`rgb(${zn},${zn},${zn})`,Ve.fillRect(yn,sn,qt,1.3);let Qs=ui?148+Math.floor(rt()*42):96-Math.floor(rt()*34);xt.fillStyle=`rgb(${Qs},${Qs},${Qs})`,xt.fillRect(yn,sn,qt,1.2)}for(let ft of[256*.3,256*.7]){let sn=Oe.createLinearGradient(0,ft-10,0,ft+10);sn.addColorStop(0,"rgba(30, 36, 46, 0.34)"),sn.addColorStop(.32,"rgba(246, 250, 255, 0.52)"),sn.addColorStop(.65,"rgba(130, 142, 158, 0.20)"),sn.addColorStop(1,"rgba(20, 26, 36, 0.38)"),Oe.fillStyle=sn,Oe.fillRect(18,ft-9,476,18);let qt=xt.createLinearGradient(0,ft-10,0,ft+10);qt.addColorStop(0,"#404040"),qt.addColorStop(.45,"#e8e8e8"),qt.addColorStop(1,"#383838"),xt.fillStyle=qt,xt.fillRect(18,ft-9,476,18),Ve.fillStyle="#242424",Ve.fillRect(18,ft-7,476,14)}Oe.strokeStyle="rgba(245, 250, 255, 0.72)",Oe.lineWidth=6,Oe.strokeRect(3,3,506,250),Oe.strokeStyle="rgba(24, 30, 40, 0.55)",Oe.lineWidth=3,Oe.strokeRect(8,8,496,240);let Ut=new rn(_t);Ut.colorSpace=kt,Ut.anisotropy=8;let Tt=new rn(_e);Tt.colorSpace=gi;let Ct=new rn(qe);return Ct.colorSpace=gi,{map:Ut,roughnessMap:Tt,bumpMap:Ct}}function le(){let _t=an(256,192),Oe=_t.getContext("2d"),_e=Oe.createLinearGradient(0,0,0,192);_e.addColorStop(0,"#181c24"),_e.addColorStop(.28,"#363d48"),_e.addColorStop(.62,"#282d38"),_e.addColorStop(.86,"#481a24"),_e.addColorStop(1,"#2a0c14"),Oe.fillStyle=_e,Oe.fillRect(0,0,256,192);for(let qe=0;qe<192;qe+=2)Oe.fillStyle=qe%4===0?"rgba(255,255,255,0.065)":"rgba(0,0,0,0.08)",Oe.fillRect(0,qe,256,1);Oe.strokeStyle="rgba(185, 198, 214, 0.36)",Oe.lineWidth=3,Oe.strokeRect(24,34,208,124),Oe.strokeStyle="rgba(10, 12, 16, 0.65)",Oe.lineWidth=2,Oe.strokeRect(27,37,202,118);let Ve=new rn(_t);return Ve.colorSpace=kt,Ve}let Ne=ie(),de=le();function fe(){let _t=an(256,64),Oe=_t.getContext("2d"),_e=Oe.createLinearGradient(0,0,0,64);_e.addColorStop(0,"rgba(220, 244, 255, 0.62)"),_e.addColorStop(.14,"rgba(180, 220, 242, 0.16)"),_e.addColorStop(.84,"rgba(165, 208, 232, 0.12)"),_e.addColorStop(1,"rgba(210, 238, 252, 0.42)"),Oe.fillStyle=_e,Oe.fillRect(0,0,256,64);let Ve=Oe.createLinearGradient(0,0,256,64);Ve.addColorStop(0,"rgba(255,255,255,0)"),Ve.addColorStop(.26,"rgba(255,252,244,0.34)"),Ve.addColorStop(.35,"rgba(255,255,255,0)"),Ve.addColorStop(.68,"rgba(235,248,255,0.26)"),Ve.addColorStop(.78,"rgba(255,255,255,0)"),Oe.fillStyle=Ve,Oe.fillRect(0,0,256,64);let qe=new rn(_t);return qe.colorSpace=kt,qe}let Te=fe(),he=new gn({map:Ne.map,roughnessMap:Ne.roughnessMap,bumpMap:Ne.bumpMap,bumpScale:.011,color:14213096,metalness:.95,roughness:.24,envMapIntensity:1.65}),pe=new gn({map:de,bumpMap:Ne.bumpMap,bumpScale:.005,color:10134706,metalness:.9,roughness:.32,envMapIntensity:1.25}),ne=new hr({map:Te,color:15136511,transparent:!0,opacity:.56,metalness:.05,roughness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:.96,envMapIntensity:1.85,depthWrite:!1}),Se=new gn({map:ct,color:11450566,metalness:.95,roughness:.22,envMapIntensity:1.48});function me(Pe,bt){let _t=[],Oe=0;for(let Ft=0;Ft<Pe.length;Ft++){let{geo:At,pos:rt,rot:Ut}=Pe[Ft],Tt=At.index?At.toNonIndexed():At.clone(),Ct=new jt,ft=new Di;Ut&&ft.setFromEuler(new Hi(Ut[0]||0,Ut[1]||0,Ut[2]||0)),Ct.compose(new Q(rt?rt[0]:0,rt?rt[1]:0,rt?rt[2]:0),ft,new Q(1,1,1)),Tt.applyMatrix4(Ct),Tt.attributes.normal||Tt.computeVertexNormals(),Tt.attributes.uv||Tt.setAttribute("uv",new $n(new Float32Array(Tt.attributes.position.count*2),2)),Oe+=Tt.attributes.position.count,_t.push(Tt)}let _e=new Float32Array(Oe*3),Ve=new Float32Array(Oe*3),qe=new Float32Array(Oe*2),xt=0;for(let Ft=0;Ft<_t.length;Ft++){let At=_t[Ft],rt=At.attributes.position.count;_e.set(At.attributes.position.array,xt*3),Ve.set(At.attributes.normal.array,xt*3),qe.set(At.attributes.uv.array,xt*2),xt+=rt,At.dispose()}let Ke=new Gn;return Ke.setAttribute("position",new $n(_e,3)),Ke.setAttribute("normal",new $n(Ve,3)),Ke.setAttribute("uv",new $n(qe,2)),new je(Ke,bt)}let Re=[],be=[],v=[],De=[],Je=[],we=jn.wingDeflector,at=we.maxZ-we.minZ,pt=Math.tan(we.angleRad),zt=Math.cos(we.angleRad),Kt=Math.sin(we.angleRad),Ze=[];for(let Pe of[-1,1]){let bt=new Q(Pe*.806,0,.584),_t=new Q(Pe*1.282,0,1.356),Oe=new Q().subVectors(_t,bt),_e=Oe.length(),Ve=new Q().addVectors(bt,_t).multiplyScalar(.5),qe=Math.atan2(Oe.x,Oe.z),xt=new mn;xt.position.set(Ve.x,0,Ve.z),xt.rotation.y=qe;let Ke=.29,Ft=md(new Wt(_e,Ke),{textureWidth:256,textureHeight:128,steelTint:14739698,baseSteelCol:6055540,reflectivity:.88,brushedStrength:.0022,topShadowStrength:.32,sideBias:Pe});Ft.mesh.rotation.y=Pe<0?Math.PI*.5:-Math.PI*.5,Ft.mesh.position.set(0,Ke*.5+.004,0),xt.add(Ft.mesh),P.push(Ft),G.add(xt);let At=new mn;At.position.set(Ve.x,0,Ve.z),At.rotation.y=qe;let rt=.048,Ut=me([{geo:new en(.014,Ke+.004,_e+.01),pos:[Pe*.008,Ke*.5+.004,0]},{geo:new en(rt,.011,_e+.016),pos:[Pe*(rt*.5-.002),.2915,0]},{geo:new en(rt+.008,Ke+.008,.016),pos:[Pe*((rt+.008)*.5-.003),Ke*.5+.004,_e*.5+.004]}],K);At.add(Ut);let Tt=new je(new en(.02,.012,_e+.008),Ae);Tt.position.set(Pe*.004,.006,0),At.add(Tt);let Ct=me([-_e*.22,_e*.22].map(ti=>({geo:new ii(.016,.016,.01,12),pos:[-Pe*.003,.135,ti],rot:[0,0,Math.PI*.5]})),H);At.add(Ct),se.add(At);let ft=.64,sn=new je(new en(rt,.011,ft),K);sn.position.set(Pe*(.806+rt*.5-.002),.2915,.584-ft*.5),se.add(sn);let qt=new je(new en(.014,Ke,ft),Ae);qt.position.set(Pe*.808,Ke*.5+.004,.584-ft*.5),se.add(qt);let yn=.297,ui=we.outerX-we.innerX,zn=yn+ui*pt,Qs=ui/zt,Ho=.02,hh=Pe*(we.innerX+we.outerX)*.5,uh=(yn+zn)*.5,Go=we.minZ+at*.5,dh=Pe*we.angleRad;Re.push({geo:new en(Qs,Ho,at),pos:[hh,uh-Ho*.5*zt,Go],rot:[0,0,dh]}),be.push({geo:new en(Qs+.008,.011,.014),pos:[hh,uh+.003,we.maxZ-.005],rot:[0,0,dh]}),be.push({geo:new en(.036,.012,at+.006),pos:[Pe*(we.innerX+.008),yn-.002,Go]});let fh=.056;Je.push({geo:new en(Qs-.012,fh,.011),pos:[hh-Pe*Math.sin(we.angleRad)*(fh*.5),uh+Math.cos(we.angleRad)*(fh*.5),we.maxZ-.006],rot:[0,0,dh]});for(let ti of[.18,.5,.82]){let ya=Pe*(we.innerX+ui*ti),_a=yn+ui*ti*pt+.006;De.push({geo:new ii(.012,.014,.01,14),pos:[ya,_a,we.maxZ+.002],rot:[Math.PI*.5,0,0]})}let Wo=zn+.056-.288;v.push({geo:new en(.02,Wo,at+.014),pos:[Pe*(we.outerX+.009),.288+Wo*.5,Go]}),be.push({geo:new en(.012,Wo+.004,.008),pos:[Pe*(we.outerX+.008),.288+Wo*.5,we.maxZ+.006]});for(let ti of[zn+.032,zn-.045,.338])De.push({geo:new ii(.015,.015,.014,6),pos:[Pe*(we.outerX-.002),ti,we.maxZ-.035],rot:[0,0,Math.PI*.5]});let ph=Ho/zt,mh=Ho/Kt,Ms=new ds;Pe<0?(Ms.moveTo(-we.outerX,zn-ph),Ms.lineTo(-we.outerX,.287),Ms.lineTo(-(we.innerX+mh),yn)):(Ms.moveTo(we.innerX+mh,yn),Ms.lineTo(we.outerX,.287),Ms.lineTo(we.outerX,zn-ph)),Ms.closePath();let gh=new cr(Ms,{depth:at*.72,bevelEnabled:!1}),xh=gh.attributes.position,Ld=gh.attributes.uv;for(let ti=0;ti<xh.count;ti++){let ya=Math.abs(xh.getX(ti)),_a=xh.getY(ti);Ld.setXY(ti,Ai.clamp((ya-we.innerX)/Math.max(.01,ui),0,1),Ai.clamp((zn-_a)/Math.max(.01,zn-.287),0,1))}Ld.needsUpdate=!0,v.push({geo:gh,pos:[0,0,we.minZ+at*.16]});let Dd=(we.outerX-(we.innerX+mh))*.88;be.push({geo:new en(Dd,.012,at*.78),pos:[Pe*(we.outerX-Dd*.5),.292,Go]});for(let ti of[.58,.84]){let ya=Pe*(we.innerX+ui*ti),_a=.287+(zn-ph-.287)*(ti*.48);De.push({geo:new ii(.013,.013,.012,12),pos:[ya,_a,we.minZ+at*.88+.004],rot:[Math.PI*.5,0,0]})}let Vo=new mn,di=new ds;Pe<0?(di.moveTo(-.812,.05),di.lineTo(-1.61,.05),di.lineTo(-1.415,-1.356),di.lineTo(-1.288,-1.356),di.lineTo(-.812,-.584)):(di.moveTo(.812,-.584),di.lineTo(1.288,-1.356),di.lineTo(1.415,-1.356),di.lineTo(1.61,.05),di.lineTo(.812,.05)),di.closePath();let yh=new je(new cr(di,{depth:.28,bevelEnabled:!1}),p);yh.rotation.x=-Math.PI*.5,yh.position.y=-.02,Vo.add(yh);let _h=new je(new cr(di,{depth:.025,bevelEnabled:!1}),[gt,Nt]);_h.rotation.x=-Math.PI*.5,_h.position.y=.26,Vo.add(_h);let Nd=1.415-1.288,Fd=new je(new en(Nd+.01,.032,.012),p);Fd.position.set(Pe*(1.288+Nd*.5),.274,1.358),Vo.add(Fd),W.add(Vo);let Sh=new $r(di);Sh.rotateX(-Math.PI*.5),Sh.translate(0,.287,0),Ze.push(Sh)}let dt=me(Je,ne);dt.renderOrder=14,Y.add(me(Re,he),me(be,Se),me(v,pe),me(De,H),dt);let Ht=y0(Ze[0],Ze[1],.287,{textureWidth:256,textureHeight:128});e.add(Ht.group);let Bt=new mn;Bt.name="dynamicUpperPusher304";let pn=b.halfWFront*2,En=b.topY-b.bottomY,Qn=(b.topY+b.bottomY)*.5,ei=new gn({map:ct,color:6054506,metalness:.94,roughness:.18,envMapIntensity:1.75}),Vn=new je(new Wt(pn,b.baseMaxZ-b.minZ),ei);Vn.rotation.x=-Math.PI*.5,Vn.position.set(0,b.topY,(b.minZ+b.baseMaxZ)*.5),Bt.add(Vn);let R=md(new Wt(pn,En),{textureWidth:256,textureHeight:128,steelTint:13950182,baseSteelCol:4344406,reflectivity:.9,brushedStrength:.0028,topShadowStrength:.34,sideBias:0});R.mesh.position.set(0,Qn,b.baseMaxZ),Bt.add(R.mesh),P.push(R);let X=new je(new en(pn,.011,.016),Ae);X.position.set(0,b.topY-.004,b.baseMaxZ+.002),Bt.add(X),e.add(Bt);let ae={group:Bt,setOffset(Pe){Bt.position.z=Pe}},j=jn.console.pit,re=j.openMaxX-j.openMinX,Fe=j.openMaxZ-j.openMinZ,$e=j.topY-j.floorY,Ie=(j.openMinX+j.openMaxX)*.5,ze=(j.openMinZ+j.openMaxZ)*.5,st=(j.topY+j.floorY)*.5,ot=new mn;ot.name="true3DRectangularPit304";let Ot=new gn({map:Qe,color:6448490,metalness:.84,roughness:.52,envMapIntensity:.82}),lt=new gn({map:yt,color:7764350,metalness:.84,roughness:.48,envMapIntensity:.88}),Xt=new gn({map:yt,color:8817296,metalness:.85,roughness:.44,envMapIntensity:.94}),Tn=new un({color:460810}),on=new je(new Wt(re,Fe),Ot);on.rotation.x=-Math.PI*.5,on.position.set(Ie,j.floorY,ze),ot.add(on);let ln=new je(new Wt(re,$e),lt);ln.position.set(Ie,st,j.openMinZ),ot.add(ln);let Rn=new je(new Wt(Fe,$e),Xt);Rn.rotation.y=Math.PI*.5,Rn.position.set(j.openMinX,st,ze),ot.add(Rn);let ht=new je(new Wt(Fe,$e),Xt);ht.rotation.y=-Math.PI*.5,ht.position.set(j.openMaxX,st,ze),ot.add(ht);let Cn=new un({color:1711136}),Qt=new je(new en(re,.01,.01),Cn);Qt.position.set(Ie,j.floorY+.005,j.openMinZ+.005),ot.add(Qt);let $i=new je(new en(.01,.01,Fe),Cn);$i.position.set(j.openMinX+.005,j.floorY+.005,ze),ot.add($i);let Ln=new je(new en(.01,.01,Fe),Cn);Ln.position.set(j.openMaxX-.005,j.floorY+.005,ze),ot.add(Ln);for(let Pe of[j.openMinX+.005,j.openMaxX-.005]){let bt=new je(new en(.01,$e,.01),Cn);bt.position.set(Pe,st,j.openMinZ+.005),ot.add(bt)}let Fi=.78,li=.052,ci=Ie,Gt=j.rampTopY,Sn=j.openMinZ+.004,hi=new je(new Wt(Fi,li),Tn);hi.position.set(ci,Gt,Sn+.004),ot.add(hi);let nn=.013,xn=.02,Ci=new je(new en(Fi+nn*2,nn,xn+.012),Ae);Ci.position.set(ci,Gt+li*.5+nn*.5,Sn+(xn+.012)*.5),ot.add(Ci);let ua=new je(new en(nn,li+nn*2,xn),Ae);ua.position.set(ci-Fi*.5-nn*.5,Gt,Sn+xn*.5),ot.add(ua);let bd=new je(new en(nn,li+nn*2,xn),Ae);bd.position.set(ci+Fi*.5+nn*.5,Gt,Sn+xn*.5),ot.add(bd);for(let Pe of[-1,1]){let bt=new je(new ii(.014,.014,.012,14),H);bt.rotation.x=Math.PI*.5,bt.position.set(ci+Pe*(Fi*.5+.062),Gt,Sn+.006),ot.add(bt)}let Jc=.135,jc=.56,Qc=new je(new en(Fi+.024,.01,Jc),Ae);Qc.position.set(ci,Gt-li*.5-Math.sin(jc)*Jc*.5+.002,Sn+Math.cos(jc)*Jc*.5),Qc.rotation.x=jc,ot.add(Qc),e.add(ot);let Js=jn.console.display,Mr=Js.width,vr=Js.slopeDepth,ys=Js.recessDepth,Pi=new mn;Pi.name="true3DInsetConsoleDisplay",Pi.position.set(Js.cx,Js.cy,Js.cz),Pi.rotation.x=Js.slopeAngleRad;let Io=new gn({map:yt,color:2895928,metalness:.88,roughness:.38,envMapIntensity:.95}),Td=new je(new Wt(Mr,ys),Io);Td.position.set(0,-ys*.5,-vr*.5),Pi.add(Td);let eh=new je(new Wt(Mr,ys),Io);eh.rotation.y=Math.PI,eh.position.set(0,-ys*.5,vr*.5),Pi.add(eh);let th=new je(new Wt(vr,ys),Io);th.rotation.y=Math.PI*.5,th.position.set(-Mr*.5,-ys*.5,0),Pi.add(th);let nh=new je(new Wt(vr,ys),Io);nh.rotation.y=-Math.PI*.5,nh.position.set(Mr*.5,-ys*.5,0),Pi.add(nh);let Z0=new un({map:n.balanceBadgeTexture,toneMapped:!1}),ih=new je(new Wt(Mr-.01,vr-.008),Z0);ih.rotation.x=-Math.PI*.5,ih.position.set(0,-.013,0),Pi.add(ih);let da=new gn({color:725016,transparent:!0,opacity:.16,metalness:.28,roughness:.05,envMapIntensity:1.75,depthWrite:!1}),Lo=new je(new Wt(Mr-.004,vr-.004),da);Lo.rotation.x=-Math.PI*.5,Lo.position.set(0,-.004,0),Lo.renderOrder=12,Pi.add(Lo),e.add(Pi);let sh=new un({color:16770168,transparent:!0,opacity:0,blending:Ni,depthWrite:!1,toneMapped:!1}),qi=new je(new Ja(.18,.25,32),sh);qi.position.set(0,tn.bonusRail.y,tn.coinPlaneZ+.14),qi.visible=!1,e.add(qi);let Do=new un({map:n.popupTextures.single,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),Ui=new je(new Wt(1.12,.35),Do);Ui.position.set(0,tn.bonusRail.y+.34,tn.coinPlaneZ+.18),Ui.visible=!1,e.add(Ui);let fa=14,yi=new Ps(new Ka(.032,0),new un({color:16777215,transparent:!0,opacity:.95,blending:Ni,depthWrite:!1,toneMapped:!1}),fa);yi.visible=!1;let _s=new An,wd=new mt,Bi=Array.from({length:fa},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.6,hex:16770168}));e.add(yi);let rh=new je(new Wt(ri,ai),new un({map:a,alphaMap:r,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));rh.position.set(ri*.5,ai*.5,0),rh.renderOrder=0,i.add(rh);let ah=new je(new Wt(ri,260),new un({map:n.topHudTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));ah.position.set(ri*.5,ai-130,1),ah.renderOrder=10,i.add(ah);let Ss=new mn,[K0,J0]=Ys(384,738);Ss.position.set(K0,J0,1.4);let Ed=new un({map:y,transparent:!0,opacity:.25,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),oh=new je(new Wt(188,112),Ed);oh.position.z=-.1,oh.renderOrder=18,Ss.add(oh);let No=!!(n!=null&&n.cursorIdleTexA),Fo=new un({map:No?n.cursorIdleTexA:o,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ad=new je(new Wt(No?148:136,No?82:78),Fo);Ad.renderOrder=20,Ss.add(Ad),i.add(Ss);function Rd(Pe,bt,_t,Oe){let _e=new mn,[Ve,qe]=Ys(bt,_t);_e.position.set(Ve,qe,2);let xt=new je(new Wt(102,102),new un({map:Pe,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));xt.renderOrder=50,_e.add(xt);let Ke=new un({map:h,color:Oe,transparent:!0,opacity:0,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ft=new je(new Wt(118,118),Ke);return Ft.position.z=.1,Ft.renderOrder=52,_e.add(Ft),i.add(_e),{group:_e,baseX:Ve,baseY:qe,glowMat:Ke,pressAmount:0,targetPress:0,pulseBoost:0}}let Uo=Rd(c,493,1291,16770152),Bo=Rd(u,652,1291,16734810),Cd=new un({map:y,transparent:!0,opacity:0,blending:Ni,depthTest:!1,depthWrite:!1,toneMapped:!1}),lh=new je(new Wt(348,172),Cd),[j0,Q0]=Ys(196,1264);lh.position.set(j0,Q0,1.5),lh.renderOrder=60,i.add(lh);let br=new je(new Wt(736,976),new un({map:n.rulesTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));br.position.set(ri*.5,ai*.5,5),br.renderOrder=100,br.visible=!1,i.add(br);let pa=new je(new Wt(ri,ai),new un({map:n.supplyTexture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));pa.position.set(ri*.5,ai*.5,6),pa.renderOrder=110,pa.visible=!1,i.add(pa);let Oo=99,ko=99,zo=99,Pd=0,js=0,ma=0,ga=0,xa=0,Id="idle",ch=16762980;function em(Pe=0,bt=1,_t=!1){Oo=0,ko=0,zo=0,Pd=Ai.clamp(Pe,-.58,.58),js=1,qi.position.x=Pe,qi.visible=!0,sh.color.setHex(_t?16734872:bt>=2?16768086:7137535),Do.map=_t?n.popupTextures.fever:bt>=2?n.popupTextures.combo:n.popupTextures.single,Do.needsUpdate=!0,Ui.visible=!0;let Oe=_t?[16734872,16770150,16777215]:[16770150,6482175,16777215];for(let _e=0;_e<fa;_e++){let Ve=_e/fa*Math.PI*2+(Math.random()-.5)*.35,qe=1.2+Math.random()*1.9;Bi[_e].x=Pe,Bi[_e].y=tn.bonusRail.y,Bi[_e].z=tn.coinPlaneZ+.14,Bi[_e].vx=Math.cos(Ve)*qe,Bi[_e].vy=Math.sin(Ve)*qe+.65,Bi[_e].vz=.18+Math.random()*.35,Bi[_e].life=.45+Math.random()*.35,Bi[_e].maxLife=Bi[_e].life,Bi[_e].hex=Oe[_e%Oe.length]}yi.visible=!0}return{group:e,bgScene:t,fgScene:i,rulesQuad:br,pusher:ae,buttons:{confirm:Uo,insert:Bo},hitMeshes:[],backboardMesh:null,triggerCursorHitFX:em,setBalance(){},setButtonHeld(Pe,bt){let _t=Pe==="confirm"?Uo:Pe==="insert"?Bo:null;_t&&(_t.targetPress=bt?1:0)},pulseButton(Pe){let bt=Pe==="confirm"?Uo:Pe==="insert"?Bo:null;bt&&(bt.targetPress=1,bt.pulseBoost=1,setTimeout(()=>{bt.targetPress=0},130))},flashCoinSlot(){ma=1},flashPitChute(){xa=1},flashPitOverflow(){ga=1},syncPlayfield3D(Pe){Lt.pivot.rotation.z=-Pe.leftWiperAngle,et.pivot.rotation.z=Pe.rightWiperAngle,Ee.color.setHex(Pe.wiperLocked?16731224:15116344);let bt=Ai.clamp(Pe.bonusCardX/tn.bonusRail.xMax,-1,1);Ss.position.x=384+bt*176;let _t=(Pe.bonusCardFlash||0)>.08;if(Ed.opacity=_t?.92:.22+.12*Math.sin(performance.now()*.006),No){let _e=_t?n.cursorFlashTex:Math.floor(performance.now()/360)%2===0?n.cursorIdleTexA:n.cursorIdleTexB;Fo.map!==_e&&(Fo.map=_e,Fo.needsUpdate=!0)}let Oe=Pe.miniGame&&Pe.miniGame.mode==="stack";for(let _e=0;_e<ge.length;_e++){let Ve=Pe.channelPulse[_e]||0,qe=Oe?!0:Pe.channelsLit[_e];ge[_e].opacity=Math.min(.95,(qe?.18:.05)+Ve*.78);let xt=it[_e];if(xt){let Ke=1+Ve*.24;xt.mesh.scale.set(Ke,Ke,1),xt.mat.opacity=qe||Ve>.08?1:.76}}br.visible=!!Pe.showRules,pa.visible=!Pe.showRules||!!Pe.showAgeModal||(Pe.splashTimer||0)>0||!!Pe.showSupplyModal,Id=Pe.ambientTier||"idle",ch=Pe.ambientColorHex||16762980},updateMirrors(Pe,bt,_t){let Oe=[ot,Pi,W,Ht.group,se,Y,J,Ce,qi,Ui,yi];for(let Ve=0;Ve<P.length;Ve++)P[Ve].updateMirror(Pe,bt,_t,Oe);let _e=[ot,Pi,W,G,se,Bt,te,J,Ce,qi,Ui,yi];Ht.updateMirror(Pe,bt,_t,_e)},update(Pe,bt=!1){let _t=Math.min(1,Pe*24),Oe=performance.now(),_e=bt?.28+.28*Math.sin(Oe*.008):0;for(let[Tt,Ct]of Object.entries({confirm:Uo,insert:Bo})){Ct.pressAmount+=(Ct.targetPress-Ct.pressAmount)*_t,Ct.pulseBoost=Math.max(0,Ct.pulseBoost-Pe*4.5),Ct.group.position.y=Ct.baseY-Ct.pressAmount*3.8;let ft=1-Ct.pressAmount*.032;Ct.group.scale.set(ft,ft,1);let sn=Tt==="confirm"?_e:0;Ct.glowMat.opacity=Math.min(.75,Ct.pressAmount*.55+Ct.pulseBoost*.3+sn)}if(Oo<.55){Oo+=Pe;let Tt=Oo/.55,Ct=1+Math.sin(Tt*Math.PI*2.5)*Math.exp(-Tt*4.2)*.18;Ss.scale.set(Ct,Ct,1)}else Ss.scale.x!==1&&Ss.scale.set(1,1,1);if(ko<.48){ko+=Pe;let Tt=ko/.48,Ct=.65+Tt*3.1;qi.scale.set(Ct,Ct,1),sh.opacity=Math.max(0,(1-Tt)*(1-Tt)*.92)}else qi.visible&&(qi.visible=!1);if(zo<1.15){zo+=Pe;let Tt=zo/1.15,Ct=1-(1-Math.min(1,Tt*3.5))**3;Ui.position.x=Pd,Ui.position.y=tn.bonusRail.y+.3+Tt*.4;let ft=.72+Ct*.32;Ui.scale.set(ft,ft,1),Do.opacity=Tt<.18?Tt/.18:Math.max(0,1-(Tt-.18)/.82)}else Ui.visible&&(Ui.visible=!1);if(yi.visible){let Tt=0;for(let Ct=0;Ct<fa;Ct++){let ft=Bi[Ct];if(ft.life>0){ft.life-=Pe,ft.vy-=4.8*Pe,ft.x+=ft.vx*Pe,ft.y+=ft.vy*Pe,ft.z+=ft.vz*Pe;let sn=Math.max(0,ft.life/ft.maxLife);_s.position.set(ft.x,ft.y,ft.z),_s.rotation.set(ft.life*9,ft.life*7,0),_s.scale.setScalar(sn*1.15),_s.updateMatrix(),yi.setMatrixAt(Ct,_s.matrix),wd.setHex(ft.hex).multiplyScalar(sn),yi.setColorAt(Ct,wd),Tt++}else _s.scale.setScalar(1e-4),_s.updateMatrix(),yi.setMatrixAt(Ct,_s.matrix)}yi.instanceMatrix.needsUpdate=!0,yi.instanceColor&&(yi.instanceColor.needsUpdate=!0),Tt===0&&(yi.visible=!1)}js>0&&(js=Math.max(0,js-Pe*2.1));let Ve=Id,qe=Oe*.001,xt=new mt(ch),Ke=new mt(16765544),Ft=[3728639,16730296,4521848,16767048],At=0,rt=new mt(16762980),Ut=new mt(16762980);for(let Tt=0;Tt<A.length;Tt++){let Ct=A[Tt],ft=Ct.phaseIdx,sn=Ct.side>0;if(Ve==="all"){let qt=((qe*2.2-ft*.11+(sn?.5:0))%1+1)%1,yn=.65+.6*Math.sin(qe*24+ft*.9);O.setHSL(qt,.96,.58).multiplyScalar(yn),Tt===0&&(rt.setHSL(qe*1.4%1,.95,.55),Ut.setHSL((qe*1.4+.5)%1,.95,.55),At=.42+.16*Math.sin(qe*16))}else if(Ve==="jp3"){let qt=[16723524,16769096,2943231],yn=(Math.floor(qe*12)+ft+(sn?1:0))%3,ui=.65+.55*(Math.sin(qe*22+ft)>0?1:.35);O.setHex(qt[yn]).multiplyScalar(ui),Tt===0&&(rt.setHex(qt[Math.floor(qe*8)%3]),Ut.setHex(qt[(Math.floor(qe*8)+2)%3]),At=.36)}else if(Ve==="jp2"){let qt=(Math.floor(qe*10)+ft+(sn?1:0))%2===0,yn=.62+.52*Math.sin(qe*18-ft*.7);O.setHex(qt?13126911:16769108).multiplyScalar(Math.max(.35,yn)),Tt===0&&(rt.setHex(qt?12077311:16765516),Ut.setHex(qt?16765516:12077311),At=.32)}else if(Ve==="jp1"){let qt=.55+.7*Math.abs(Math.sin(qe*14-ft*.55));O.setRGB(1.15*qt,.9*qt,.38*qt),Tt===0&&(rt.setHex(16765522),Ut.setHex(16765522),At=.28+.12*Math.sin(qe*14))}else if(Ve==="medium"){let qt=(Math.floor(qe*6.5)+ft)%4,yn=.55+.55*(.5+.5*Math.sin(qe*10-ft*.85));O.setHex(Ft[qt]).multiplyScalar(yn),Tt===0&&(rt.setHex(Ft[Math.floor(qe*3.5)%4]),Ut.setHex(Ft[(Math.floor(qe*3.5)+2)%4]),At=.24)}else if(Ve==="small"){let qt=.5+.5*Math.sin(qe*11-(sn?8-ft:ft)*.85);O.copy(Ke).lerp(xt,qt).multiplyScalar(.58+.55*qt),Tt===0&&(rt.copy(xt),Ut.copy(xt),At=.16)}else{let qt=qe*(js>.1?14:4.2),yn=.26+.56*(.5+.5*Math.sin(qt-ft*.72-(sn?.6:0))),ui=js>.05?.55*js:0,zn=Math.min(1.15,yn+ui);O.setRGB(zn*1.05,zn*.82,zn*.42)}E.setColorAt(Tt,O)}E.instanceColor&&(E.instanceColor.needsUpdate=!0),B.color.copy(rt),U.color.copy(Ut),B.opacity=At,U.opacity=At,Ht.setAmbient(ch,Ve==="idle"?0:Ve==="small"?.45:.85),ma>0?(ma=Math.max(0,ma-Pe*5),da.emissive.setHex(16769170),da.emissiveIntensity=ma*.22):da.emissiveIntensity!==0&&(da.emissiveIntensity=0),xa>0&&(xa=Math.max(0,xa-Pe*4.5)),ga>0&&(ga=Math.max(0,ga-Pe*2.8)),Cd.opacity=Math.min(.24,xa*.14+ga*.22)}}}var ri,ai,jn,gd,xd=ni(()=>{ts();Os();wo();_0();ri=768,ai=1376,jn={imageWidth:ri,imageHeight:ai,aspect:ri/ai,fov:34.5,pitchDeg:-11.6,camPos:[0,3.5027,9.9899],lookAt:[0,1.491,.196],targetFullHalfWAtConsole:1.52,coinRadius:.092,coinThickness:.0165,upperDeck:{bottomY:.01,topY:.175,minZ:-.32,baseMaxZ:.56,maxStroke:.18,halfWBack:.82,halfWFront:.82},lowerDeck:{topY:0,minZ:.54,flareStartZ:.6,flareEndZ:1.35,lipStartZ:1.47,maxZ:1.645,lipRiseY:.03,halfWBack:.86,halfWFront:1.36},wingDeflector:{innerX:.806,outerX:1.24,innerY:.296,angleRad:31*Math.PI/180,minZ:.04,maxZ:.24},console:{zBack:1.88,zFront:2.38,yBack:-.1,yFront:-.74,yBase:-.82,tiltX:.96,slopeLen:.78,opHalfW:1.52,zBend:1.5954,slopeAngleRad:14*Math.PI/180,pit:{topY:-.219,openMinX:-1.43,openMaxX:-.068,openMinZ:1.668,openMaxZ:2.38,botMinX:-1.39,botMaxX:-.1,botMinZ:1.72,botMaxZ:2.3,floorY:-.815,chuteMinX:-1.08,chuteMaxX:-.42,rampTopY:-.437,rampTopZ:1.68},display:{cx:.7294,cy:-.2504,cz:1.7943,width:1.376,slopeDepth:.254,recessDepth:.028,slopeAngleRad:14*Math.PI/180}}};gd=[{x:-1.1172,y:3.3167,r:.025},{x:0,y:3.3167,r:.025},{x:1.1172,y:3.3167,r:.025},{x:-1.1303,y:3.1329,r:.025},{x:1.1303,y:3.1329,r:.025},{x:-1.1622,y:2.9123,r:.025},{x:1.1622,y:2.9123,r:.025},{x:-1.1685,y:2.645,r:.025},{x:1.1685,y:2.645,r:.025},{x:-1.1749,y:2.3747,r:.025},{x:1.1749,y:2.3747,r:.025},{x:-1.1814,y:2.1015,r:.025},{x:1.1814,y:2.1015,r:.025},{x:-1.1879,y:1.8252,r:.025},{x:1.1879,y:1.8252,r:.025},{x:-1.1945,y:1.5459,r:.025},{x:1.1945,y:1.5459,r:.025},{x:-1.0872,y:1.405,r:.025},{x:-.7279,y:1.405,r:.025},{x:-.3686,y:1.405,r:.025},{x:0,y:1.405,r:.025},{x:.3686,y:1.405,r:.025},{x:.7279,y:1.405,r:.025},{x:1.0872,y:1.405,r:.025},{x:-1.1621,y:.9491,r:.025},{x:-.8553,y:.9491,r:.025},{x:-.5392,y:.9491,r:.025},{x:-.2324,y:.9491,r:.025},{x:.2324,y:.9491,r:.025},{x:.5392,y:.9491,r:.025},{x:.8553,y:.9491,r:.025},{x:1.1621,y:.9491,r:.025},{x:-.8822,y:.7373,r:.025},{x:-.5881,y:.7373,r:.025},{x:-.2941,y:.7373,r:.025},{x:0,y:.7373,r:.025},{x:.2941,y:.7373,r:.025},{x:.5881,y:.7373,r:.025},{x:.8822,y:.7373,r:.025},{x:-1.0305,y:.5531,r:.025},{x:-.6558,y:.5531,r:.025},{x:-.2623,y:.5531,r:.025},{x:.2623,y:.5531,r:.025},{x:.6558,y:.5531,r:.025},{x:1.0305,y:.5531,r:.025}]});function E0(n=.084,e=.022,t=20){let i=e*.5,s=n*.042,a=e*.12,r=n-s,o=i-a,l=-i+a,c=[],u=[],d=[],f=[],g=[],y=0,h=(V,N,Z,ee,q,xe,oe,ye)=>(c.push(V,N,Z),u.push(ee,q,xe),d.push(oe,ye),y++),m=y;for(let V=0;V<=t;V++){let N=V/t,Z=N*Math.PI*2,ee=Math.cos(Z),q=Math.sin(Z);h(ee*n,o,q*n,ee,0,q,N,1),h(ee*n,l,q*n,ee,0,q,N,0)}for(let V=0;V<t;V++){let N=m+V*2;f.push(N,N+2,N+1,N+1,N+2,N+3)}let _=Math.hypot(a,s),C=a/_,M=s/_,A=.49,L=.466,D=y;for(let V=0;V<=t;V++){let N=V/t*Math.PI*2,Z=Math.cos(N),ee=Math.sin(N);h(Z*n,o,ee*n,Z*C,M,ee*C,.5+Z*A,.5-ee*A),h(Z*r,i,ee*r,Z*C*.42,Math.sqrt(1-(C*.42)**2),ee*C*.42,.5+Z*L,.5-ee*L)}for(let V=0;V<t;V++){let N=D+V*2;g.push(N,N+1,N+2,N+1,N+3,N+2)}let S=h(0,i,0,0,1,0,.5,.5),E=y;for(let V=0;V<=t;V++){let N=V/t*Math.PI*2,Z=Math.cos(N),ee=Math.sin(N);h(Z*r,i,ee*r,0,1,0,.5+Z*L,.5-ee*L)}for(let V=0;V<t;V++)g.push(S,E+V+1,E+V);let k=y;for(let V=0;V<=t;V++){let N=V/t*Math.PI*2,Z=Math.cos(N),ee=Math.sin(N);h(Z*n,l,ee*n,Z*C,-M,ee*C,.5-Z*A,.5-ee*A),h(Z*r,-i,ee*r,Z*C*.42,-Math.sqrt(1-(C*.42)**2),ee*C*.42,.5-Z*L,.5-ee*L)}for(let V=0;V<t;V++){let N=k+V*2;g.push(N,N+2,N+1,N+1,N+2,N+3)}let O=h(0,-i,0,0,-1,0,.5,.5),B=y;for(let V=0;V<=t;V++){let N=V/t*Math.PI*2,Z=Math.cos(N),ee=Math.sin(N);h(Z*r,-i,ee*r,0,-1,0,.5-Z*L,.5-ee*L)}for(let V=0;V<t;V++)g.push(O,B+V,B+V+1);let U=new Gn;return U.setAttribute("position",new hn(c,3)),U.setAttribute("normal",new hn(u,3)),U.setAttribute("uv",new hn(d,2)),U.setIndex(f.concat(g)),U.addGroup(0,f.length,0),U.addGroup(f.length,g.length,1),U}function w0(n,e){return n.customProgramCacheKey=()=>e?"v29_photoreal_coin_face_v2":"v29_photoreal_coin_edge_v2",n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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

        #include <opaque_fragment>`)},n}function A0(n={}){var o,l;let{face:e,edge:t}=Yc(),i=(o=n.faceNormalScale)!=null?o:.88,s=(l=n.edgeNormalScale)!=null?l:.62,a=w0(new gn({map:t.map,normalMap:t.normalMap,normalScale:new Xe(s,s),roughnessMap:t.roughnessMap,color:14475752,metalness:.97,roughness:.76,envMapIntensity:1.32}),!1),r=w0(new gn({map:e.map,normalMap:e.normalMap,normalScale:new Xe(i,i),roughnessMap:e.roughnessMap,color:14737114,metalness:.97,roughness:.72,envMapIntensity:1.34}),!0);return[a,r]}var R0=ni(()=>{ts();sd()});function C0(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function P0(n={}){let{coinRadius:e,coinThickness:t,upperDeck:i,lowerDeck:s,console:a,wingDeflector:r}=jn,o=Math.tan(r.angleRad),l=Math.sin(r.angleRad),c=a.pit,u=980,d=.94,f=88,g=3.2,y=4.4,h=tn.coinPlaneZ,m=-(tn.width*.5-e-.04),_=tn.width*.5-e-.04,C=tn.bonusRail.y,M=tn.bonusRail.halfW,A=tn.channels.y,L=tn.channels.xs,D=tn.channels.halfSpacing,S=E0(e,t,24),E=A0({faceNormalScale:.88,edgeNormalScale:.62}),k=new Ps(S,E,u);k.name="stainlessCoinOceanRealistic",k.castShadow=!1,k.receiveShadow=!1,k.frustumCulled=!1;let O=[new mt(16777215),new mt(16052716),new mt(15263200),new mt(16709096),new mt(14473942)],B=[],U=C0(20261228),V=0,N=0,Z=0,ee=0,q=.806,xe=1.282,oe=.584,ye=1.356,Me=Math.cos(Math.atan2(xe-q,ye-oe)),Le=q-e-.008,it=e/Me+.008,ge=xe-e-.006;function Ce(H,K){if(H===s){if(K<=oe)return[-Le,Le];if(K<=ye){let ce=(K-oe)/(ye-oe),x=q+(xe-q)*ce-it;return[-x,x]}return[-ge,ge]}return[-Le,Le]}function Be(H,K){return H===s?$s(K).y:H.topY}function He(H,K,ce,b,x,F=null){let te=b,J=0,ue=null,w=(e*1.18)**2,T=(e*2.25)**2,I=b+t*x;for(let z=0;z<B.length;z++){let P=B[z];if(P===F||P.state!==H)continue;let G=P.x-K,W=P.z-ce,se=G*G+W*W;if(se<T&&J++,se<w){let Y=P.y+t*.5;Y>te&&(te=Y,ue=P)}}return{topY:Math.min(I,te),rawTopY:te,tooHigh:te>=b+t*(x-.6),nearbyCount:J,highestCoin:ue}}function Ee(){B.length=0,V=0,N=0,Z=0;let H=C0(280952);function K({state:x,deck:F,minZ:te,maxZ:J,maxLayers:ue,targetCount:w,clusters:T=[],overhangs:I=[]}){var he,pe;let z=[],P=ne=>Ce(F,ne),G=ne=>Be(F,ne),W=(ne,Se,me)=>{let Re=e*2.01,be=t*.88;for(let v=0;v<z.length;v++){let De=z[v];if(Math.abs(Se-De.y)<be){let Je=ne-De.x,we=me-De.z;if(Je*Je+we*we<Re*Re)return!0}}return!1},se=(ne,Se)=>{let me=G(Se),Re=me,be=e*1.45,v=0,De=0,Je=0,we=0,at=!1;for(let Ze=0;Ze<z.length;Ze++){let dt=z[Ze];if((ne-dt.x)**2+(Se-dt.z)**2<be*be){let Bt=dt.y+t*.5;Bt>Re&&(Re=Bt)}}if(Re>me+t*.25){for(let Ze=0;Ze<z.length;Ze++){let dt=z[Ze],Ht=(ne-dt.x)**2+(Se-dt.z)**2,Bt=dt.y+t*.5;if(Ht<be*be&&Bt>=Re-t*1.05){let pn=Math.sqrt(Ht);if(pn<e*.78&&(at=!0),pn<e*1.28){we++;let En=1/(pn+.02);v+=dt.x*En,De+=dt.z*En,Je+=En}}}if(!at&&we<2)return null}let zt=(F===s?$s(Se).tiltRx:0)+(H()-.5)*.018,Kt=(H()-.5)*.018;if(Je>0&&Re>me+t*.25){let Ze=ne-v/Je,dt=Se-De/Je;zt+=Ai.clamp(dt/e*.11,-.13,.13),Kt+=Ai.clamp(-Ze/e*.11,-.13,.13)}return{y:Re+t*.494,rx:zt,rz:Kt}},Y=(ne,Se,me,Re,be,v,De=!1)=>{z.push({state:x,x:ne,y:Se,z:me,vx:0,vy:0,vz:0,rx:Re,ry:v,rz:be,vrx:0,vry:0,vrz:0,scale:1,tint:H(),ao:1,glintBoost:De,bonusChecked:!1,channelChecked:!1,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0})},ie=e*2.03,le=e*1.76,Ne=[],de=0;for(let ne=te+e*.45;ne<=J-e*.25;ne+=le){let[Se,me]=P(ne),Re=de%2*(ie*.5);de++;for(let be=Se+e*.18+Re;be<=me-e*.18;be+=ie){let v=be+(H()-.5)*e*.08,De=ne+(H()-.5)*e*.08,[Je,we]=P(De);if(v<Je||v>we||De<te+e*.35||De>J-e*.18)continue;let at=F===s?$s(De):{y:F.topY,tiltRx:0},pt=at.y+t*.494;W(v,pt,De)||(Y(v,pt,De,at.tiltRx+(H()-.5)*.022,(H()-.5)*.022,H()*Math.PI*2),Ne.push({x:v,z:De}))}}for(let ne=0;ne<Ne.length&&!(z.length>=w);ne++){let Se=Ne[ne],me=Se.x+(ne%2===0?1:-1)*e*.96+(H()-.5)*e*.18,Re=Se.z+e*.62+(H()-.5)*e*.18,[be,v]=P(Re);if(me<be||me>v||Re<te+e*.55||Re>J-e*.25)continue;let De=se(me,Re);De&&De.y<=G(Re)+t*2.1&&!W(me,De.y,Re)&&Y(me,De.y,Re,De.rx,De.rz,H()*Math.PI*2,H()<.28)}for(let ne of T){let Se=ne.x,me=ne.z,Re=G(me),be=F===s?$s(me).tiltRx:0;for(let v=0;v<ne.count;v++){v>0&&(Se+=(H()-.5)*e*.11,me+=(H()-.5)*e*.11);let De=Re+t*.494+v*t*.988;W(Se,De,me)||Y(Se,De,me,be+(H()-.5)*.016,(H()-.5)*.016,H()*Math.PI*2,v>=ne.count-1)}}let fe=0,Te=w*64;for(;z.length<w&&fe++<Te;){let ne,Se;if(z.length>16&&H()<.62){let Re=z[Math.floor(H()*z.length)];if(ne=Re.x+(H()-.5)*e*1.15,Se=Re.z+(H()-.5)*e*1.15,Se<te+e*.6||Se>J-e*.35)continue;let[be,v]=P(Se);if(ne<be||ne>v)continue}else{Se=te+e*.65+H()*Math.max(.05,J-te-e*1);let[Re,be]=P(Se);if(be<=Re)continue;ne=Re+H()*(be-Re)}let me=se(ne,Se);!me||me.y>G(Se)+t*ue||W(ne,me.y,Se)||Y(ne,me.y,Se,me.rx,me.rz,H()*Math.PI*2,me.y>G(Se)+t*1.35&&H()<.32)}for(let ne of I){let Se=F===s?$s(ne.z):{y:F.topY,tiltRx:0},me=ne.count||1;for(let Re=0;Re<me;Re++){let be=Se.y+t*.494+Re*t*.988;W(ne.x,be,ne.z)||Y(ne.x+Re*.004,be,ne.z,Se.tiltRx-(F===s?.012:0),(he=ne.rz)!=null?he:0,((pe=ne.yaw)!=null?pe:.6)+Re*.9,!0)}}for(let ne=0;ne<z.length;ne++){let Se=z[ne],me=0;for(let Re=0;Re<z.length;Re++){if(ne===Re)continue;let be=z[Re],v=be.y-Se.y;if(v<=t*.12)continue;let De=Math.hypot(be.x-Se.x,be.z-Se.z);De<e*2.5&&(me+=(1-De/(e*2.5))**1.8*(.65+.45*Math.min(1,v/(t*1.8))))}Se.ao=Math.max(.36,1-Math.min(.64,me*.44)),B.push(Se)}}let ce=-.2+e*.96;K({state:"upper",deck:i,minZ:ce+.008,maxZ:i.baseMaxZ-.005,maxLayers:3.3,targetCount:260,clusters:[{x:-.6,z:.06,count:3},{x:-.2,z:.04,count:3},{x:.22,z:.06,count:3},{x:.6,z:.04,count:3},{x:-.6,z:.24,count:3},{x:-.22,z:.34,count:4},{x:.22,z:.26,count:4},{x:.6,z:.36,count:3},{x:0,z:.16,count:3},{x:-.44,z:.45,count:3},{x:.02,z:.46,count:4},{x:.44,z:.45,count:3}],overhangs:[{x:-.62,z:i.baseMaxZ-.022,yaw:.4,count:3},{x:-.4,z:i.baseMaxZ-.012,yaw:1.3,count:2},{x:-.18,z:i.baseMaxZ-.022,yaw:2.1,count:3},{x:.04,z:i.baseMaxZ-.012,yaw:.9,count:2},{x:.26,z:i.baseMaxZ-.022,yaw:1.8,count:3},{x:.48,z:i.baseMaxZ-.014,yaw:2.6,count:2},{x:.64,z:i.baseMaxZ-.024,yaw:1.5,count:2}]});let b=i.baseMaxZ+i.maxStroke+e*.96;K({state:"lower",deck:s,minZ:b,maxZ:s.lipStartZ+.05,maxLayers:4.4,targetCount:640,clusters:[{x:-.94,z:.96,count:3},{x:.94,z:.96,count:3},{x:-1.08,z:1.14,count:3},{x:1.08,z:1.14,count:3},{x:-1.2,z:1.32,count:3},{x:1.2,z:1.32,count:3},{x:-1.16,z:1.44,count:3},{x:-.74,z:1.46,count:4},{x:-.34,z:1.42,count:4},{x:.04,z:1.45,count:4},{x:.42,z:1.42,count:4},{x:.78,z:1.46,count:4},{x:1.16,z:1.44,count:3},{x:-.7,z:1.18,count:4},{x:-.34,z:1.2,count:4},{x:.02,z:1.16,count:4},{x:.38,z:1.2,count:4},{x:.72,z:1.18,count:4},{x:-.52,z:.98,count:3},{x:0,z:.96,count:3},{x:.52,z:.98,count:3}],overhangs:[{x:-1.2,z:s.maxZ-.036,rz:-.02,yaw:.3,count:2},{x:-.98,z:s.maxZ-.028,rz:.01,yaw:1.1,count:2},{x:-.76,z:s.maxZ-.036,rz:-.01,yaw:2,count:2},{x:-.54,z:s.maxZ-.028,rz:.02,yaw:.7,count:2},{x:-.32,z:s.maxZ-.034,rz:-.01,yaw:1.6,count:2},{x:-.1,z:s.maxZ-.028,rz:.01,yaw:2.5,count:2},{x:.12,z:s.maxZ-.034,rz:-.01,yaw:.4,count:2},{x:.34,z:s.maxZ-.028,rz:.02,yaw:1.9,count:2},{x:.56,z:s.maxZ-.034,rz:-.01,yaw:2.8,count:2},{x:.78,z:s.maxZ-.028,rz:.01,yaw:1.2,count:2},{x:1,z:s.maxZ-.036,rz:-.01,yaw:2.1,count:2},{x:1.2,z:s.maxZ-.034,rz:.01,yaw:.9,count:2}]})}function Ye(){return B.length<u}function Lt(H=0,K=!1,ce={}){if(!Ye())return!1;let b=H===0?tn.chutes.left:tn.chutes.right,x=typeof ce.timingQuality=="number"?ce.timingQuality:Math.max(0,Math.min(1,1-ee*1.15));return B.push({state:"air_upper",x:b.x+(U()-.5)*.04,y:b.y-.05,z:h,vx:(U()-.5)*.18,vy:K?-1.45-U()*.45:-1.08,vz:0,rx:Math.PI*.5,ry:(U()-.5)*.24,rz:U()*Math.PI*2,vrx:0,vry:0,vrz:(U()-.5)*9,scale:.96,tint:U()*.45,ao:1,glintBoost:!0,bonusChecked:K,channelChecked:K,isRewardRain:K,isAutoHold:!!ce.isAutoHold,timingQuality:x,wiperHitCooldown:0,chuteDelay:0,justLanded:0,bounces:0,stateAge:0,age:0}),!0}function et(H){var x,F,te,J,ue;let K=(((x=c.chuteMinX)!=null?x:-1.08)+((F=c.chuteMaxX)!=null?F:-.42))*.5,ce=Math.abs(((te=c.chuteMaxX)!=null?te:-.42)-((J=c.chuteMinX)!=null?J:-1.08))*.46;H.state="pit_slide",H.x=K+(U()-.5)*ce*1.85,H.y=c.rampTopY-.012,H.z=c.rampTopZ+.015;let b=(U()-.5)*1.35;H.vx=b,H.vy=-.52-U()*.24,H.vz=.88+U()*.55,H.rx=.5,H.ry=U()*Math.PI*2,H.rz=(U()-.5)*.18,H.vrx=-1.6+(U()-.5)*1.6,H.vrz=(U()-.5)*1.8,H.scale=d,H.ao=.96,H.bounces=0,H.stateAge=0,(ue=n.onPitChuteFlash)==null||ue.call(n)}function St(H,K){if(!H.length)return;let ce=e*d,b=t*d,x=ce*1.94,F=x*x,te=c.botMinX+ce*.92,J=c.botMaxX-ce*.92,ue=c.botMinZ+ce*.45,w=c.botMaxZ-ce*.65;for(let z=0;z<3;z++)for(let P=0;P<H.length;P++){let G=H[P];for(let W=P+1;W<H.length;W++){let se=H[W];if(Math.abs(G.y-se.y)>=b*.85)continue;let Y=se.x-G.x,ie=se.z-G.z,le=Y*Y+ie*ie;if(le<F){let Ne=1,de=0,fe=.001;if(le>1e-7)fe=Math.sqrt(le),Ne=Y/fe,de=ie/fe;else{let he=(P*1.7+W*2.3)%(Math.PI*2);Ne=Math.cos(he),de=Math.sin(he)}let Te=(x-fe)*.48;G.x-=Ne*Te,G.z-=de*Te,se.x+=Ne*Te,se.z+=de*Te}}G.x<te?G.x=te:G.x>J&&(G.x=J),G.z<ue?G.z=ue:G.z>w&&(G.z=w)}let T=(ce*1.24)**2,I=Math.min(1,K*14);for(let z=0;z<H.length;z++){let P=H[z],G=c.floorY,W=0,se=0,Y=0,ie=0;for(let fe=0;fe<H.length;fe++){if(z===fe)continue;let Te=H[fe],he=(P.x-Te.x)**2+(P.z-Te.z)**2;if(Te.y<P.y-b*.32&&he<T){G=Math.max(G,Te.y+b*.494);let pe=1/(Math.sqrt(he)+.03);W+=Te.x*pe,se+=Te.z*pe,Y+=pe}else Te.y>P.y+b*.3&&he<T&&ie++}let le=Math.min(c.floorY+b*4.8,G+b*.494);P.y+=(le-P.y)*I;let Ne=.08,de=0;if(Y>0&&G>c.floorY+b*.25){let fe=P.x-W/Y,Te=P.z-se/Y;Ne=Ai.clamp(.1+Te/ce*.32,-.22,.48),de=Ai.clamp(-fe/ce*.32,-.34,.34)}P.rx+=(Ne-P.rx)*I,P.rz+=(de-P.rz)*I,P.ao+=(Math.max(.72,1-ie*.11)-P.ao)*I}}function ct(){let H=0;for(let K=B.length-1;K>=0;K--){let ce=B[K].state;(ce==="pit"||ce==="pit_slide"||ce==="pit_chute_delay")&&(B.splice(K,1),H++)}return V=0,H}function ve(H,K){let{leftPivot:ce,rightPivot:b,armLen:x}=tn.wipers,F=H===0?ce:b,te=H===0?Math.cos(K):-Math.cos(K),J=-Math.sin(K);return{ax:F.x,ay:F.y,bx:F.x+te*x,by:F.y+J*x,side:H}}function ke(H,K,ce){var P;if(H.wiperHitCooldown>0)return;let b=K.bx-K.ax,x=K.by-K.ay,F=b*b+x*x;if(F<1e-6)return;let te=Math.max(.05,Math.min(1.06,((H.x-K.ax)*b+(H.y-K.ay)*x)/F)),J=K.ax+b*te,ue=K.ay+x*te,w=H.x-J,T=H.y-ue,I=e*.86+.044,z=w*w+T*T;if(z<I*I&&z>1e-7){let G=Math.sqrt(z),W=w/G,se=T/G;se<0&&H.vy<0&&(W=-W,se=Math.abs(se)),H.x=J+W*(I+.01),H.y=ue+se*(I+.01);let Y=H.vx*W+H.vy*se;if(Y<0){H.vx-=(1+.44)*Y*W,H.vy=Math.min(.32,H.vy-(1+.44)*Y*se);let le=K.side===0?1:-1,Ne=(.95+Math.abs(W)*1.25)*le;H.vx=H.vx*.55+Ne+ce*(K.side===0?-.48:.48),Math.abs(H.vx)<.62&&(H.vx=(H.vx>=0?1:-1)*.68),H.vrz=(U()-.5)*15,H.wiperHitCooldown=.14,(P=n.onPinBounce)==null||P.call(n,H.x,Math.abs(Y)+1.2)}}}let Ae=new Map;function We(H,K,ce,b,x){var de,fe,Te;let F=e*2.22,te=e*2,J=te*te,ue=K===i,w=ue?g:y;for(let he=0;he<H.length;he++){let pe=H[he];pe._prevX=pe.x,pe._prevZ=pe.z,pe._driven=pe.justLanded>0,pe.justLanded>0&&(pe.justLanded=Math.max(0,pe.justLanded-x))}let T=!ue&&b>5e-5,I=ue&&b<-5e-5,z=0,P=0,G=-.2+e*.96;for(let he=0;he<H.length;he++){let pe=H[he];if(ue)pe.z<G&&(pe.z=G,(I||pe.justLanded>0)&&(pe._driven=!0));else{let ne=ce+e*.96;pe.z<ne&&(pe.z=ne,T&&(pe._driven=!0))}}let W=()=>{Ae.clear();for(let he=0;he<H.length;he++){let pe=H[he],ne=Be(K,pe.z),Se=Math.max(0,Math.round((pe.y-ne)/t)),me=Math.floor(pe.x/F),Re=Math.floor(pe.z/F),be=Se<<16^me+128<<8^Re+128,v=Ae.get(be);v||(v=[],Ae.set(be,v)),v.push(pe)}},se=!1;for(let he=0;he<H.length;he++)if(H[he]._driven){se=!0;break}if(se){for(let ne=0;ne<6;ne++){W();for(let Se=0;Se<H.length;Se++){let me=H[Se];if(!me._driven)continue;let Re=Be(K,me.z),be=Math.max(0,Math.round((me.y-Re)/t)),v=Math.floor(me.x/F),De=Math.floor(me.z/F);for(let at=-1;at<=1;at++)for(let pt=-1;pt<=1;pt++){let zt=be<<16^v+at+128<<8^De+pt+128,Kt=Ae.get(zt);if(Kt)for(let Ze=0;Ze<Kt.length;Ze++){let dt=Kt[Ze];if(dt===me||Math.abs(me.y-dt.y)>=t*.72)continue;let Ht=dt.x-me.x,Bt=dt.z-me.z,pn=Ht*Ht+Bt*Bt;if(pn<J&&pn>1e-7){let En=Math.sqrt(pn),Qn=!ue&&dt.z>s.lipStartZ?.54:1,ei=(te-En)*.78*Qn,Vn=Ht/En,R=Bt/En;dt.x+=Vn*ei,dt.z+=R*ei,me.x-=Vn*ei*.16,me.z-=R*ei*.16;let[X,ae]=Ce(K,dt.z);if(dt.x<X){let j=X-dt.x;dt.x=X,me.x+=j*.85}else if(dt.x>ae){let j=dt.x-ae;dt.x=ae,me.x-=j*.85}dt._driven=!0,z++,P+=dt.x}}}let[Je,we]=Ce(K,me.z);if(me.x<Je?me.x=Je:me.x>we&&(me.x=we),ue)me.z<G&&(me.z=G);else{let at=ce+e*.96;me.z<at&&(me.z=at)}}}if(ue&&I){let ne=0,Se=0,me=0;for(let Re=0;Re<H.length;Re++){let be=H[Re],v=be.z-be._prevZ;be._driven&&v>3e-4&&(ne+=v,Se+=be.x,me++)}if(me>0){let Re=Se/me,be=Math.min(Math.abs(b)*.38,ne/me*.26);for(let v=0;v<H.length;v++){let De=H[v],Je=Math.abs(De.x-Re);Je<.36&&(De.z+=be*(1-Je/.36*.62),De._driven=!0)}}}else if(!ue&&T){let ne=0,Se=0,me=0,Re=0;for(let be=0;be<H.length;be++){let v=H[be],De=v.z-v._prevZ;v._driven&&De>3e-4&&v.z<s.lipStartZ-.05&&(ne+=De,Se+=v.x,Re+=(de=v.timingQuality)!=null?de:.55,me++)}if(me>0){let be=Se/me,v=Re/me,De=Math.max(.7,1-Math.abs(be)*.38),Je=.74+v*.38,we=Math.min(b*.21,ne/me*.16)*De*Je;if(we>6e-5)for(let at=0;at<H.length;at++){let pt=H[at];if(pt.z>ce+e*1.1){let zt=Math.abs(pt.x-be);if(zt<.4){let Kt=1-zt/.4*.58,Ze=pt.z>s.lipStartZ?.48:1;if(pt.z+=we*Kt*Ze,Math.abs(pt.x)>.52){let dt=pt.x>=0?1:-1;pt.x+=dt*we*Kt*.24;let[Ht,Bt]=Ce(K,pt.z);pt.x<Ht?pt.x=Ht:pt.x>Bt&&(pt.x=Bt)}pt._driven=!0,z++,P+=pt.x}}}}}W();let he=H.slice().sort((ne,Se)=>ne.y-Se.y),pe=(e*1.15)**2;for(let ne=0;ne<he.length;ne++){let Se=he[ne],me=Be(K,Se.z),Re=Math.max(0,Math.round((Se.y-me)/t));if(Re===0)continue;let be=Math.floor(Se.x/F),v=Math.floor(Se.z/F),De=0,Je=0,we=0,at=Re-1;for(let pt=-1;pt<=1;pt++)for(let zt=-1;zt<=1;zt++){let Kt=at<<16^be+pt+128<<8^v+zt+128,Ze=Ae.get(Kt);if(Ze)for(let dt=0;dt<Ze.length;dt++){let Ht=Ze[dt];(Se.x-Ht._prevX)**2+(Se.z-Ht._prevZ)**2<pe&&(De+=Ht.x-Ht._prevX,Je+=Ht.z-Ht._prevZ,we++)}}if(we>0){let pt=De/we*.94,zt=Je/we*.94;if(Math.abs(pt)>1e-6||Math.abs(zt)>1e-6){Se.x+=pt,Se.z+=zt;let[Kt,Ze]=Ce(K,Se.z);Se.x<Kt?Se.x=Kt:Se.x>Ze&&(Se.x=Ze)}}}z>=8&&((fe=n.onCoinPileRustle)==null||fe.call(n,P/z,Math.min(1,z/28)))}W();let Y=(e*1.18)**2,ie=(e*2.2)**2,le=0,Ne=0;for(let he=0;he<H.length;he++){let pe=H[he];pe.vx=0,pe.vz=0;let ne=ue?{y:i.topY,tiltRx:0}:$s(pe.z),Se=ne.y,me=Se,Re=0,be=0,v=0,De=0,Je=1/0,we=0,at=Math.max(0,Math.round((pe.y-Se)/t)),pt=Math.floor(pe.x/F),zt=Math.floor(pe.z/F);if(at>0)for(let X=1;X<=2;X++){let ae=at-X;if(ae<0)break;for(let j=-1;j<=1;j++)for(let re=-1;re<=1;re++){let Fe=ae<<16^pt+j+128<<8^zt+re+128,$e=Ae.get(Fe);if($e)for(let Ie=0;Ie<$e.length;Ie++){let ze=$e[Ie];if(ze===pe||ze.y>=pe.y-t*.35)continue;let st=(pe.x-ze.x)**2+(pe.z-ze.z)**2;if(st<Y){let ot=Math.sqrt(st),Ot=ze.y+t*.5;Ot>me&&(me=Ot),ot<Je&&(Je=ot),De++;let lt=1/(ot+.02);Re+=ze.x*lt,be+=ze.z*lt,v+=lt}}}}let Kt=Se+t*w,Ze=pe.y>Kt+t*.15,dt=Je<e*.78||De>=2,Ht=at>=1&&v>0&&!dt&&(pe._driven||pe.justLanded>0);if(Ze||Ht){let X=v>0?pe.x-Re/v:U()-.5,ae=v>0?pe.z-be/v:.65,j=Math.hypot(X,ae);if(j<.008){let Ie=(U()-.5)*Math.PI*1.1;X=Math.sin(Ie),ae=Math.max(.25,Math.cos(Ie)),j=Math.hypot(X,ae)}let re=(Ze?2.4:1.45)*e*x*6.5;pe.x+=X/j*re,pe.z+=ae/j*re;let[Fe,$e]=Ce(K,pe.z);pe.x=Math.max(Fe,Math.min($e,pe.x)),ue&&pe.z<G&&(pe.z=G),pe.justLanded=Math.max(pe.justLanded,.12),le++,Ne+=pe.x}let Bt=at+1;for(let X=-1;X<=1;X++)for(let ae=-1;ae<=1;ae++){let j=Bt<<16^pt+X+128<<8^zt+ae+128,re=Ae.get(j);if(re)for(let Fe=0;Fe<re.length;Fe++){let $e=re[Fe];if($e.y<=pe.y+t*.25)continue;let Ie=(pe.x-$e.x)**2+(pe.z-$e.z)**2;Ie<ie&&(we+=1-Math.sqrt(Ie)/(e*2.2))}}let pn=Math.max(.36,1-Math.min(.64,we*.46));pe.ao+=(pn-pe.ao)*Math.min(1,x*8);let En=ne.tiltRx,Qn=0;if(v>0&&me>Se+t*.2){let X=pe.x-Re/v,ae=pe.z-be/v;En+=Ai.clamp(ae/e*.13,-.16,.16),Qn+=Ai.clamp(-X/e*.13,-.16,.16)}if(!ue&&pe.z>s.maxZ-e*.16){let X=pe.z-(s.maxZ-e*.16);En=Math.min(.36,ne.tiltRx+X*2.8)}let ei=Math.min(Kt,me+t*.494);pe.y>ei?pe.y=Math.max(ei,pe.y-7.5*x):pe.y<ei&&(pe.y=Math.min(ei,pe.y+6.5*x)),pe.rx+=(En-pe.rx)*Math.min(1,x*12),pe.rz+=(Qn-pe.rz)*Math.min(1,x*12);let[Vn,R]=Ce(K,pe.z);pe.x<Vn?pe.x=Vn:pe.x>R&&(pe.x=R)}le>=2&&((Te=n.onCoinPileRustle)==null||Te.call(n,Ne/le,Math.min(.85,le*.25)))}let Ge=0,Mt=0,Qe=.48,yt=.48,vt=new An,Dt=new mt;function $(H,K,ce=.48,b=.48){var Y,ie,le,Ne,de,fe,Te,he,pe,ne,Se,me,Re;let x=Math.min(.033,Math.max(.001,H));Ge+=x*2.25;let F=i.maxStroke*.5*(1-Math.cos(Ge));ee=i.maxStroke>0?F/i.maxStroke:0;let te=F-Mt;Mt=F;let J=i.baseMaxZ+F,ue=(ce-Qe)/x,w=(b-yt)/x;Qe=ce,yt=b;let T=ve(0,ce),I=ve(1,b),z=[],P=[],G=[];for(let be=B.length-1;be>=0;be--){let v=B[be];if(v.age+=x,v.stateAge=(v.stateAge||0)+x,v.wiperHitCooldown>0&&(v.wiperHitCooldown=Math.max(0,v.wiperHitCooldown-x)),v.state==="air_upper"){if(v.vy-=14*x,v.vy=Math.max(v.vy,-6.2),v.x+=v.vx*x,v.y+=v.vy*x,v.rz+=v.vrz*x,v.x<m?(v.x=m,v.vx=Math.abs(v.vx)*.55):v.x>_&&(v.x=_,v.vx=-Math.abs(v.vx)*.55),v.y>2.82&&(v.wiperZoneTime=(v.wiperZoneTime||0)+x,v.wiperZoneTime<.52?(ke(v,T,ue),ke(v,I,w)):(v.vy=Math.min(v.vy,-1.85),Math.abs(v.vx)<.45&&(v.vx=(v.x>=0?1:-1)*.55))),v.stateAge<2.2)for(let Je=0;Je<gd.length;Je++){let we=gd[Je],at=v.x-we.x,pt=v.y-we.y,zt=e*.86+we.r,Kt=at*at+pt*pt;if(Kt<zt*zt&&Kt>1e-6){let Ze=Math.sqrt(Kt),dt=at/Ze,Ht=pt/Ze;v.x=we.x+dt*(zt+.006),v.y=we.y+Ht*(zt+.006);let Bt=v.vx*dt+v.vy*Ht;Bt<0&&(v.vx-=(1+.44)*Bt*dt,v.vy=Math.min(.8,v.vy-(1+.44)*Bt*Ht),Math.abs(dt)<.25&&(v.vx=(at>=0?1:-1)*(.9+U()*.38)),v.vrz=(U()-.5)*14,(Y=n.onPinBounce)==null||Y.call(n,v.x,Math.abs(Bt)))}}if(!v.bonusChecked&&v.y<=C&&(v.bonusChecked=!0,Math.abs(v.x-K)<=M&&((ie=n.onHitBonusCard)==null||ie.call(n,v.x,!v.isAutoHold))),!v.channelChecked&&v.y<=A){v.channelChecked=!0;let Je=-1,we=D;for(let at=0;at<L.length;at++){let pt=Math.abs(v.x-L[at]);pt<we&&(we=pt,Je=at)}Je>=0&&((le=n.onPassChannel)==null||le.call(n,Je))}if(Math.abs(v.x)>r.innerX-e*.25){let Je=r.innerY+Math.max(0,Math.abs(v.x)-r.innerX)*o+e*.72;if(v.y<=Je){let we=v.x<0?-1:1,at=Math.abs(v.vy);v.state="wing_slide",v.stateAge=0,v.wingSide=we,v.y=Je,v.z=Math.max(r.minZ+e*.7,Math.min(r.maxZ-e*.7,v.z+.09)),v.vx=-we*Math.min(2.2,Math.max(.88,at*.22+.55)),v.vy=-Math.abs(v.vx)*o,v.vz=.26+U()*.16,v.vrz=we*16,v.scale=1,(Ne=n.onPinBounce)==null||Ne.call(n,v.x,Math.min(3.5,at*.65));continue}}let De=He("upper",v.x,v.z+.08,i.topY,g,v);if(v.y<=De.topY+e*.88||v.stateAge>2.8){let Je=Math.abs(v.vy);v.state="land_bounce",v.stateAge=0,v.y=De.topY+e*.88,v.vy=Math.min(1.65,Math.max(.65,Je*.25));let we=v.isAutoHold||((de=v.timingQuality)!=null?de:.5)<.35?1.38:1,at=(De.tooHigh?1.05:De.nearbyCount>0?.52:.2)*we;v.vx=v.vx*.35+(U()-.5)*at,v.vz=.4+U()*(De.tooHigh?.56:.28),v.vrx=-8.8,v.scale=1,v.bounces=1,(fe=n.onCoinLand)==null||fe.call(n,v.x,Je,"upper",De.nearbyCount)}}else if(v.state==="wing_slide"){let De=v.wingSide||(v.x<0?-1:1);v.vx+=-De*(11.5*l)*x,v.x+=v.vx*x,v.z=Math.min(r.maxZ-e*.6,v.z+v.vz*x);let Je=Math.abs(v.x);v.y=r.innerY+Math.max(0,Je-r.innerX)*o+e*.72,v.rz+=v.vrz*x,v.rx=Math.max(.35,v.rx-2.6*x),(Je<=r.innerX-e*.16||v.stateAge>.75)&&(v.state="land_bounce",v.stateAge=0,v.x=De*Math.min(Je,r.innerX-e*.35),v.vx=-De*Math.min(1.15,Math.max(.45,Math.abs(v.vx)*.58)),v.vy=-.35,v.vz=.36+U()*.18,v.vrx=-8.2,v.bounces=0)}else if(v.state==="land_bounce"){v.vy-=15.2*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x,v.vx*=.92,v.vz*=.91;let[De,Je]=Ce(i,v.z);v.x<De?(v.x=De,v.vx=Math.abs(v.vx)*.38):v.x>Je&&(v.x=Je,v.vx=-Math.abs(v.vx)*.38);let we=tn.z+e*.96;v.z<we&&(v.z=we),v.z>J-e*.4&&(v.z=J-e*.4,v.vz*=-.25),v.rx=Math.max(0,v.rx+v.vrx*x),v.rz*=.86;let at=He("upper",v.x,v.z,i.topY,g,v),pt=Math.sin(v.rx)*e+Math.cos(v.rx)*t*.502;(v.y<=at.topY+pt||v.stateAge>.65)&&(v.y=at.topY+pt,v.bounces<2&&Math.abs(v.vy)>.52&&v.stateAge<.5?(v.vy=Math.abs(v.vy)*.25,v.bounces++,(Te=n.onCoinBounce)==null||Te.call(n,v.x,at.nearbyCount)):(v.state="upper",v.stateAge=0,v.y=Math.min(i.topY+t*g,at.topY+t*.502),v.vx=0,v.vy=0,v.vz=0,v.rx=0,v.rz=0,v.ao=1,v.justLanded=.32))}else if(v.state==="upper")v.z+=te,v.z>J+e*.38?(v.state="fall_step",v.stateAge=0,v.vy=-.18,v.vz=.38+U()*.16,v.vx=(U()-.5)*.26,v.vrx=6.2+U()*4.2,v.vrz=(U()-.5)*4):z.push(v);else if(v.state==="fall_step"){v.vy-=12.2*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x,v.rx+=v.vrx*x,v.rz+=v.vrz*x;let[De,Je]=Ce(s,v.z);v.x<De?(v.x=De,v.vx=Math.abs(v.vx)*.35):v.x>Je&&(v.x=Je,v.vx=-Math.abs(v.vx)*.35);let we=$s(v.z).y,at=He("lower",v.x,v.z,we,y,v);if(v.y<=at.topY+t*.55||v.stateAge>1.2){let pt=Math.abs(v.vy);v.state="lower",v.stateAge=0,v.y=Math.min(we+t*y,at.topY+t*.52);let zt=i.baseMaxZ+i.maxStroke+e*.45;v.z=Math.max(J+e*.62,Math.min(zt,v.z));let[Kt,Ze]=Ce(s,v.z);v.x=Math.max(Kt,Math.min(Ze,v.x)),v.vx=0,v.vy=0,v.vz=0,v.rx=(U()-.5)*.03,v.rz=(U()-.5)*.03,v.justLanded=.42,(he=n.onCoinLand)==null||he.call(n,v.x,pt,"lower",at.nearbyCount)}}else if(v.state==="lower"){let De=M0(v.z)-e*.45;v.z>s.maxZ+e*.08?Math.abs(v.x)>.68?(v.state="fall_gutter",v.stateAge=0,v.vy=-.32,v.vx=(v.x>=0?1:-1)*(.28+U()*.14),v.vz=.24,v.vrz=(v.x>=0?-1:1)*7):(v.state="fall_collect",v.stateAge=0,v.vy=-.26,v.vz=.38+U()*.18,v.vrx=8.8+U()*5,v.vrz=(U()-.5)*5):v._driven&&v.z>1.26&&Math.abs(v.x)>=De-.008?(v.state="fall_gutter",v.stateAge=0,v.vy=-.3,v.vx=(v.x>=0?1:-1)*(.34+U()*.12),v.vz=.18,v.vrz=(v.x>=0?-1:1)*8.2):P.push(v)}else if(v.state==="fall_gutter")v.vy-=14.2*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x*.35,v.rz+=v.vrz*x,v.y<-.14&&(Z++,(pe=n.onCoinGutterDrain)==null||pe.call(n,v.x),B.splice(be,1));else if(v.state==="fall_collect")v.vy-=14*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z=Math.min(s.maxZ+.025,v.z+v.vz*x*.35),v.rx+=v.vrx*x,v.rz+=v.vrz*x,v.y<-.1&&(N++,(ne=n.onCoinScored)==null||ne.call(n),v.state="pit_chute_delay",v.chuteDelay=.08+U()*.06,v.scale=1e-4);else if(v.state==="pit_chute_delay")v.chuteDelay-=x,v.chuteDelay<=0&&et(v);else if(v.state==="pit_slide"){v.vy-=11.4*x,v.x+=v.vx*x,v.y+=v.vy*x,v.z+=v.vz*x,v.rx=Math.max(0,v.rx+v.vrx*x),v.rz+=v.vrz*x;let De=e*d*.92;v.x<c.botMinX+De?(v.x=c.botMinX+De,v.vx=Math.abs(v.vx)*.42):v.x>c.botMaxX-De&&(v.x=c.botMaxX-De,v.vx=-Math.abs(v.vx)*.42),v.z>c.botMaxZ-e*d*.65&&(v.z=c.botMaxZ-e*d*.65,v.vz=-Math.abs(v.vz)*.32);let Je=He("pit",v.x,v.z,c.floorY,4.8,v);if(v.y<=Je.topY+t*d*.55||v.stateAge>.85){let we=Math.abs(v.vy);v.bounces===0&&((Se=n.onPitImpact)==null||Se.call(n,v.x,V,we)),V>=f?((me=n.onPitOverflow)==null||me.call(n),B.splice(be,1)):v.bounces<1&&we>.58&&v.stateAge<.52?(v.y=Je.topY+t*d*.55,v.vy=Math.min(.36,we*.24),v.vx*=.65,v.vz*=.68,v.vrx*=.4,v.bounces++):(v.state="pit",v.stateAge=0,v.y=Math.min(c.floorY+t*d*4.8,Je.topY+t*d*.494),v.rx=.06+(U()-.5)*.08,v.rz=(U()-.5)*.08,v.vy=0,V++,G.push(v))}}else v.state==="pit"&&G.push(v)}We(z,i,J,te,x),We(P,s,J,te,x),St(G,x);let W=Math.min(B.length,u);k.count=W;let se=new mt;for(let be=0;be<W;be++){let v=B[be];vt.position.set(v.x,v.y,v.z),vt.rotation.set(v.rx,v.ry,v.rz),vt.scale.setScalar(v.scale),vt.updateMatrix(),k.setMatrixAt(be,vt.matrix);let De=Math.min(O.length-1,Math.floor(v.tint*O.length));Dt.copy(O[De]);let Je=v.glintBoost?1.07:1;Dt.multiplyScalar(((Re=v.ao)!=null?Re:1)*Je),k.setColorAt(be,Dt)}return k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),{pushOffset:F,activeCount:W,pitVisualCount:V}}function $t(){let H=[];for(let K=0;K<B.length;K++)B[K].state==="lower"&&H.push({idx:K,x:B[K].x,z:B[K].z});return H}function gt(){let H=i.topY,K=s.topY;for(let ce=0;ce<B.length;ce++){let b=B[ce];b.state==="upper"&&b.y>H&&(H=b.y),b.state==="lower"&&b.y>K&&(K=b.y)}return{maxUpperY:Number(H.toFixed(4)),maxLowerY:Number(K.toFixed(4)),upperLayers:Number(((H-i.topY)/t).toFixed(2)),lowerLayers:Number(((K-s.topY)/t).toFixed(2))}}function Nt(){let H=0;for(let K=0;K<B.length;K++){let ce=B[K].state;(ce==="air_upper"||ce==="wing_slide"||ce==="land_bounce"||ce==="fall_step"||ce==="fall_collect"||ce==="pit_chute_delay"||ce==="pit_slide")&&H++}return H}function p(){let H=0;for(let K=0;K<B.length;K++){let ce=B[K];ce.state==="air_upper"&&ce.y>2.8&&ce.stateAge>1.2&&H++}return H}return Ee(),{mesh:k,step:$,spawnCoinFromChute:Lt,collectPitCoins:ct,reset:Ee,getCount:()=>B.length,getPitCount:()=>V,getPushPhaseRatio:()=>ee,getActiveFlyingCount:Nt,getStuckWiperCoinCount:p,getDrainStats:()=>({scoredCount:N,gutterDrainCount:Z}),getLowerCoinsSnapshot:$t,getMaxDeckCoinHeights:gt}}var I0=ni(()=>{ts();R0();xd();wo()});function L0(n=Date.now()){let e=_r(n);return{schemaVersion:31,claimedWelcome99:!0,balance:ut.WELCOME_COINS,totalWon:0,totalInserted:0,jp1:ut.JACKPOTS.jp1.init,jp2:ut.JACKPOTS.jp2.init,jp3:ut.JACKPOTS.jp3.init,allPool:ut.JACKPOTS.allPool.init,fruitScores:ut.FRUIT_INIT_SCORES.slice(),pendingSpins:0,rewardRainQueue:0,lastEnergyTs:n,lastSaveTs:n,signInDays:0,lastSignInDate:"",dailyDate:e,dailyAdCount:0,lastAdTs:0,dailyReliefCount:0,bigWinCount:0,claimedChallengeIds:[],bgmEnabled:!0,sfxEnabled:!0}}function $c(n,e=Date.now()){let t=ut.ENERGY_CAP,i=ut.ENERGY_INTERVAL_SEC*1e3;if(n.balance>=t)return n.lastEnergyTs=e,{gained:0,nextSec:ut.ENERGY_INTERVAL_SEC};let s=typeof n.lastEnergyTs=="number"&&n.lastEnergyTs>0?n.lastEnergyTs:e,a=Math.max(0,e-s),r=Math.floor(a/i),o=0;r>0&&(o=Math.min(t-Math.floor(n.balance),r),n.balance+=o,n.balance>=t?n.lastEnergyTs=e:n.lastEnergyTs=s+r*i);let l=n.balance>=t?i:Math.max(0,i-(e-n.lastEnergyTs));return{gained:o,nextSec:Math.ceil(l/1e3)}}function qs(n,e=Date.now()){let t=_r(e);return n.dailyDate!==t&&(n.dailyDate=t,n.dailyAdCount=0,n.dailyReliefCount=0),t}function D0(){let n=Date.now(),e=Gp(ca,null);if(!e||typeof e!="object"||e.schemaVersion!==31){let s=L0(n);return Gc(ca,s),{profile:s,isNewUser:!0,offlineRecovered:0}}let t={...L0(n),...e,claimedChallengeIds:Array.isArray(e.claimedChallengeIds)?e.claimedChallengeIds.slice(0,16):[],bgmEnabled:e.bgmEnabled!==!1,sfxEnabled:e.sfxEnabled!==!1,fruitScores:Array.isArray(e.fruitScores)&&e.fruitScores.length===8?e.fruitScores.map(s=>Math.max(8,Math.min(ut.FRUIT_MAX_SCORE,Math.floor(s)))):ut.FRUIT_INIT_SCORES.slice()};qs(t,n);let{gained:i}=$c(t,n);return Gc(ca,t),{profile:t,isNewUser:!1,offlineRecovered:i}}function Zs(n){n.lastSaveTs=Date.now(),Gc(ca,n)}async function N0(){let n=await l0(ca);if(!n||typeof n!="object"||n.schemaVersion!==31)return null;let e=Date.now();qs(n,e);let{gained:t}=$c(n,e);return{profile:n,offlineRecovered:t}}async function F0(n){return c0(ca,n)}function U0(n){a0(n)}var ca,B0=ni(()=>{Os();vo();So();ca="magic_coin_pusher_global_v1_profile"});function Eo(n,e){return n+Math.floor(Math.random()*(e-n+1))}function is(n=[]){let e=[];for(let t=0;t<8;t++)n.includes(t)||e.push(t);return e[Math.floor(Math.random()*e.length)]}function wM(n){let e=[[0,1,2],[3,4,5],[6,7,0]],t=(s,a,r=9)=>{let o=0;for(let l=0;l<3;l++)for(let c=0;c<3;c++)s[l][c]===oi&&o++;if(o>r)return!0;for(let l of xs){let[c,u,d]=l.cells,f=s[c[0]][c[1]],g=s[u[0]][u[1]],y=s[d[0]][d[1]];if(f===g&&g===y&&!a.includes(l.lineId))return!0}return!1},i=(s,a,r=1)=>{let o=new Set(s.map(([u,d])=>`${u},${d}`));for(let u=0;u<40;u++){for(let d=0;d<3;d++)for(let f=0;f<3;f++)o.has(`${d},${f}`)||(e[d][f]=Math.floor(Math.random()*8));if(!t(e,a,r))return e}let l=[0,1,2,3,4,5,6,7],c=0;for(let u=0;u<3;u++)for(let d=0;d<3;d++)o.has(`${u},${d}`)||(e[u][d]=l[c++%8]);return e};if(n==="all_bonus"){for(let s=0;s<3;s++)for(let a=0;a<3;a++)e[s][a]=oi;return e}if(n==="jp1")return e[1][0]=e[1][1]=e[1][2]=oi,i([[1,0],[1,1],[1,2]],["row1"],3);if(n==="jp2")return e[0][0]=e[0][1]=e[0][2]=oi,i([[0,0],[0,1],[0,2]],["row0"],3);if(n==="jp3")return e[2][0]=e[2][1]=e[2][2]=oi,i([[2,0],[2,1],[2,2]],["row2"],3);if(n==="fruit_all"){let s=is(),a=is([s]),r=is([s,a]);return e[0]=[s,s,s],e[1]=[a,a,a],e[2]=[r,r,r],e}if(n==="mini_mary"){let s=Math.random()<.35?oi:is();return e[0][0]=e[1][1]=e[2][2]=s,i([[0,0],[1,1],[2,2]],["diag1"],s===oi?3:1)}if(n==="mini_stack"){let s=Math.random()<.35?oi:is();return e[2][0]=e[1][1]=e[0][2]=s,i([[2,0],[1,1],[0,2]],["diag2"],s===oi?3:1)}if(n==="mini_hats"){let s=[Eo(0,2),0],a=[Eo(0,2),2];return e[s[0]][s[1]]=oi,e[a[0]][a[1]]=oi,i([s,a],[],2)}if(n==="double_line"){let s=[0,1,2],a=s[Math.floor(Math.random()*3)],r=s.filter(u=>u!==a),o=is(),l=is([o]);e[r[0]]=[o,o,o],e[r[1]]=[l,l,l];let c=[];for(let u of r)for(let d=0;d<3;d++)c.push([u,d]);return i(c,r.map(u=>`row${u}`),1)}if(n==="single_line"){let s=Eo(0,2),a=is();return e[s]=[a,a,a],i([[s,0],[s,1],[s,2]],[`row${s}`],1)}if(Math.random()<.38){let s=is(),a=is([s]);return e[1][0]=s,e[1][1]=s,e[1][2]=a,i([[1,0],[1,1],[1,2]],[],1)}return i([],[],1)}function O0({rig:n,physics:e}){let{profile:t,isNewUser:i,offlineRecovered:s}=D0(),a=[[0,3,5],[1,4,6],[2,7,0]],r={balance:t.balance,totalWon:t.totalWon,totalInserted:t.totalInserted||0,bigWinCount:t.bigWinCount||0,lastWinCoins:0,jp1:t.jp1,jp2:t.jp2,jp3:t.jp3,allPool:t.allPool,pendingSpins:t.pendingSpins||0,insertCooldown:0,insertHeld:!1,insertHoldTimer:0,nextChuteSide:0,leftChuteFlash:0,rightChuteFlash:0,wiperClock:0,wiperLocked:!1,leftWiperAngle:.42,rightWiperAngle:.42,ambientTier:"idle",ambientTimer:0,ambientColorHex:16762980,bonusRailClock:.65,bonusCardX:.16,bonusCardFlash:0,bonusHitStopTimer:0,cursorCombo:0,cursorComboTimer:0,mysteryFlash:0,fruitScores:t.fruitScores.slice(),fruitScoreFlash:[0,0,0,0,0,0,0,0],channelsLit:[!0,!1,!0,!0,!0,!0,!1,!0],outChannels:[!1,!0,!1,!1,!1,!1,!0,!1],channelPulse:new Array(qc).fill(0),lampShiftClock:0,rewardRainQueue:t.rewardRainQueue||0,rewardRainCooldown:0,muted:t.bgmEnabled===!1&&t.sfxEnabled===!1,bgmEnabled:t.bgmEnabled!==!1,sfxEnabled:t.sfxEnabled!==!1,claimedChallengeIds:Array.isArray(t.claimedChallengeIds)?t.claimedChallengeIds.slice():[],showRules:!1,showSupplyModal:!1,showRankModal:!1,showSettingsModal:!1,rankTab:"challenge",rankOpenCount:0,splashTimer:0,supply:{lastEnergyTs:t.lastEnergyTs,energyNextSec:ut.ENERGY_INTERVAL_SEC,signInDays:t.signInDays||0,lastSignInDate:t.lastSignInDate||"",dailyDate:t.dailyDate||_r(),dailyAdCount:t.dailyAdCount||0,lastAdTs:t.lastAdTs||0,dailyReliefCount:t.dailyReliefCount||0,adSimRemain:0,busy:!1,statusMsg:""},toastMsg:i?Ri().hasRewardedAd?"Welcome! 99 Free Coins \u2014 Tap +AD or AD +40 anytime for +40!":"Welcome! 99 Free Coins granted \u2014 aim for the Crown!":s>0?`Welcome back! +${s} Coins recovered offline!`:"",toastTimer:i||s>0?4.2:0,zeroCoinIdleTimer:0,slot:{hasSpunOnce:!1,phase:"idle",reelPos:[1,4,6],reelSpeed:[0,0,0],reelStopped:[!0,!0,!0],targetCenters:[1,4,6],targetGrid:a,plannedOutcome:"miss",spinComboMult:1,stopTimers:[0,0,0],winFlash:0,winLines:[],isAllWin:!1,celebrateTimer:0,queuedMiniGame:null,bannerText:"\u2605 99 FREE COINS \xB7 AIM CROWN FOR x1.35 COMBO \xB7 AVOID OUT \u2605"},miniGame:{mode:"none",maryPhase:"running",maryIndex:0,maryStepTimer:0,maryInterval:.068,maryRunElapsed:0,maryStopping:!1,maryDecelSteps:0,maryResultTimer:0,maryRound:1,maryMul:1,maryTotalWin:0,maryLastMsg:"",stackTimer:0,stackFreeCoins:0,stackCounts:[0,0,0,0,0,0,0,0],stackPreviewWin:0,stackSettling:!1,stackSettleTimer:0,hatsPhase:"preview",hatsTimer:0,hatPrizes:ut.HAT_PRIZES.map(w=>({...w})),hatSlots:[0,1,2],hatVisualX:[0,1,2],hatSwaps:[],hatSwapIdx:0,hatSwapT:0,hatsPicked:-1,hatsRevealAll:!1,hatsResultText:""}},o=0,l=yr.CLOUD_SYNC_INTERVAL_SEC,c=!1,u=0,d=0,f=!1,g=0,y=Date.now(),h=!1;function m(){return!!(r.showRules||r.showSupplyModal||r.showRankModal||r.showSettingsModal)}function _(){m()?_o():yo()}function C(w=!1){if(m()||!w&&(r.miniGame.mode!=="none"||r.slot.phase!=="idle"||r.rewardRainQueue>0))return!1;let T=o0({minCooldownMs:yr.MIDGAME_AD_COOLDOWN_MS});return T&&(r.insertHeld=!1,n.setButtonHeld("insert",!1),d=0,f=!1,g=0,y=Date.now()),T}function M(w,T=3.2){r.toastMsg=w,r.toastTimer=T}function A(w="idle",T=2.4,I=16762980){r.ambientTier=w,r.ambientTimer=T,I&&(r.ambientColorHex=I)}function L(){let w=r.supply;return{schemaVersion:31,claimedWelcome99:!0,balance:Math.max(0,Math.floor(r.balance)),totalWon:Math.max(0,Math.floor(r.totalWon)),totalInserted:Math.max(0,Math.floor(r.totalInserted)),bigWinCount:Math.max(0,Math.floor(r.bigWinCount)),jp1:Math.floor(r.jp1),jp2:Math.floor(r.jp2),jp3:Math.floor(r.jp3),allPool:Math.floor(r.allPool),fruitScores:r.fruitScores.map(T=>Math.floor(T)),pendingSpins:Math.max(0,Math.floor(r.pendingSpins)),rewardRainQueue:Math.max(0,Math.floor(r.rewardRainQueue)),lastEnergyTs:w.lastEnergyTs,lastSaveTs:Date.now(),signInDays:w.signInDays,lastSignInDate:w.lastSignInDate,dailyDate:w.dailyDate,dailyAdCount:w.dailyAdCount,lastAdTs:w.lastAdTs,dailyReliefCount:w.dailyReliefCount,claimedChallengeIds:r.claimedChallengeIds.slice(0,16),bgmEnabled:r.bgmEnabled,sfxEnabled:r.sfxEnabled}}function D(w,T=0){var z,P,G,W,se,Y,ie,le,Ne,de,fe,Te,he;if(!w||(w.totalWon||0)<(r.totalWon||0))return;r.balance=Math.max(0,Math.floor((z=w.balance)!=null?z:r.balance)),r.totalWon=Math.max(0,Math.floor((P=w.totalWon)!=null?P:r.totalWon)),r.totalInserted=Math.max(0,Math.floor((G=w.totalInserted)!=null?G:r.totalInserted)),r.bigWinCount=Math.max(0,Math.floor((W=w.bigWinCount)!=null?W:r.bigWinCount)),r.jp1=(se=w.jp1)!=null?se:r.jp1,r.jp2=(Y=w.jp2)!=null?Y:r.jp2,r.jp3=(ie=w.jp3)!=null?ie:r.jp3,r.allPool=(le=w.allPool)!=null?le:r.allPool,Array.isArray(w.fruitScores)&&w.fruitScores.length===8&&(r.fruitScores=w.fruitScores.slice()),r.pendingSpins=Math.max(r.pendingSpins,w.pendingSpins||0),r.rewardRainQueue=Math.max(r.rewardRainQueue,w.rewardRainQueue||0);let I=r.supply;I.lastEnergyTs=w.lastEnergyTs||I.lastEnergyTs,I.signInDays=(Ne=w.signInDays)!=null?Ne:I.signInDays,I.lastSignInDate=(de=w.lastSignInDate)!=null?de:I.lastSignInDate,I.dailyDate=w.dailyDate||I.dailyDate,I.dailyAdCount=(fe=w.dailyAdCount)!=null?fe:I.dailyAdCount,I.lastAdTs=(Te=w.lastAdTs)!=null?Te:I.lastAdTs,I.dailyReliefCount=(he=w.dailyReliefCount)!=null?he:I.dailyReliefCount,n.setBalance(r.balance,!1),Zs(L()),T>0&&M(`Cloud sync restored +${T} offline Coins!`,3.6)}let S=!1;function E(){return S?Promise.resolve(null):(S=!0,h0((w,T)=>{Z(w,!1),nt.playRankUp();let I=T!=null&&T.rewarded?`Friend invite bonus +${w} Coins!`:`Referral reward +${w} Coins!`;M(I,4.2)}))}async function k(){nt.playButtonClick();let w=await u0();w!=null&&w.ok&&w.mode==="copy"?M("Invite link copied! Share to earn +100 Coins",3):!(w!=null&&w.ok)&&(w==null?void 0:w.reason)==="no_user"&&M("Open inside Telegram to share your invite link",3.2)}function O(){N0().then(w=>{w&&w.profile&&D(w.profile,w.offlineRecovered||0)}).catch(()=>{}).finally(()=>{E()})}function B(w=!1){o=0;let T=L();Zs(T),(w||c)&&(c=!1,l=yr.CLOUD_SYNC_INTERVAL_SEC,F0(T))}function U(w=!1){c=!0,w?B(!0):o=Math.min(o>0?o:1,1)}function V(w){let T=Math.max(0,Math.round(w));if(T<=0)return;r.lastWinCoins=T;let I=180,z=r.rewardRainQueue+T;z>I?(r.rewardRainQueue=I,Z(z-I,!0)):(r.rewardRainQueue=z,U(!1))}function N(){let w=Math.floor(r.totalWon||0);w>0&&r0(w);let T=0,I=null;for(let z=la.length-1;z>=0;z--){let P=la[z];w>=P.score&&!r.claimedChallengeIds.includes(P.id)&&(r.claimedChallengeIds.push(P.id),T+=P.rewardCoins,I=P)}T>0&&I&&(r.balance+=T,r.balance>=ut.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),A("jp1",3.2,16767066),nt.playRankUp(),Gs(),M(`Passed ${I.shortName}! Unlocked [${I.unlockTitle}] +${T} Coins!`,4.6),B(!0))}function Z(w,T=!0){let I=Math.max(0,Math.round(w));I<=0||(r.balance+=I,T&&(r.totalWon+=I,r.lastWinCoins=Math.max(r.lastWinCoins,I)),r.balance>=ut.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),U(!0),T&&N())}function ee(){let w=r.miniGame;w.mode="mary",w.maryPhase="running",w.maryIndex=0,w.maryStepTimer=.068,w.maryInterval=.068,w.maryRunElapsed=0,w.maryStopping=!1,w.maryDecelSteps=0,w.maryResultTimer=0,w.maryRound=1,w.maryMul=1,w.maryTotalWin=0,w.maryLastMsg="",r.mysteryFlash=1,nt.playWinFanfare(!1)}function q(){let w=r.miniGame;return w.mode!=="mary"||w.maryPhase!=="running"||w.maryStopping?!1:(w.maryStopping=!0,w.maryDecelSteps=ut.MARY_FIXED_DECEL_STEPS,nt.playButtonClick(),!0)}function xe(){let w=r.miniGame,T=To[w.maryIndex%12];if(w.maryPhase="result",w.maryResultTimer=1.35,T.type==="out"){w.maryLastMsg=`Landed OUT! Round total +${w.maryTotalWin} Coins`,nt.playReelStop(0);return}let I=0;if(T.type==="item"){let z=T.itemIdx,P=Math.floor(r.fruitScores[z]||14);I=Math.max(5,Math.min(18,Math.round(P*ut.MARY_ITEM_RAIN_RATIO*w.maryMul))),r.fruitScores[z]=Eo(ut.FRUIT_RESET_MIN,ut.FRUIT_RESET_MAX),r.fruitScoreFlash[z]=1,w.maryLastMsg=`Hit ${T.title}! +${I} Coins \xB7 Keep rolling!`,nt.playWinFanfare(!1)}else T.type==="bonus"?(w.maryMul=Math.min(3,w.maryMul*2),I=5,w.maryLastMsg=`x${w.maryMul} Boost! +5 Coins!`,nt.playWinFanfare(!0)):T.type==="jackpot"&&(I=Math.min(30,ut.MARY_JACKPOT_BASE*w.maryMul),w.maryLastMsg=`Magician Hit! +${I} Coins!`,nt.playWinFanfare(!0),Gs());w.maryTotalWin+=I,V(I),B(!1)}function oe(){let w=r.miniGame;w.mode="stack",w.stackTimer=ut.STACK_DURATION_SEC,w.stackFreeCoins=ut.STACK_FREE_COINS,w.stackCounts=[0,0,0,0,0,0,0,0],w.stackPreviewWin=0,w.stackSettling=!1,w.stackSettleTimer=0,r.mysteryFlash=1;for(let T=0;T<qc;T++)r.outChannels[T]=!1,r.channelsLit[T]=!0;nt.playWinFanfare(!1)}function ye(){let w=r.miniGame,T=0;for(let I=0;I<8;I++){let z=w.stackCounts[I];if(z<=0)continue;let P=fd[Math.min(5,z-1)],G=Math.min(ut.STACK_MAX_RAIN,Math.round(ut.STACK_BASE_PER_MULT*P));G>T&&(T=G)}w.stackPreviewWin=T}function Me(){let w=r.miniGame;if(w.stackSettling)return;w.stackSettling=!0,w.stackSettleTimer=1.6,ye();let T=Math.max(6,w.stackPreviewWin);V(T),r.slot.bannerText=`\u2605 COIN STACK COMPLETE! +${T} COIN RAIN! \u2605`,nt.playWinFanfare(T>=24),T>=24&&Gs(),B(!0)}function Le(){let w=r.miniGame;w.mode="hats",w.hatsPhase="preview",w.hatsTimer=1.35,w.hatsPicked=-1,w.hatsRevealAll=!1,w.hatsResultText="";let T=ut.HAT_PRIZES.map(P=>({...P}));for(let P=T.length-1;P>0;P--){let G=Math.floor(Math.random()*(P+1));[T[P],T[G]]=[T[G],T[P]]}w.hatPrizes=T,w.hatSlots=[0,1,2],w.hatVisualX=[0,1,2];let I=[[0,1],[1,2],[0,2]];w.hatSwaps=[];let z=-1;for(let P=0;P<5;P++){let G=Math.floor(Math.random()*3);G===z&&(G=(G+1)%3),z=G,w.hatSwaps.push(I[G])}w.hatSwapIdx=0,w.hatSwapT=0,r.mysteryFlash=1,nt.playWinFanfare(!1)}function it(w){let T=r.miniGame;if(T.mode!=="hats"||T.hatsPhase!=="pick")return!1;let I=Math.max(0,Math.min(2,w)),z=T.hatSlots.findIndex(G=>G===I);z<0&&(z=I),T.hatsPicked=z,T.hatsPhase="reveal",T.hatsTimer=2.2,T.hatsRevealAll=!1;let P=T.hatPrizes[z];return T.hatsResultText=P.big?`Eagle Eye! Won ${P.label}!`:`Magic Hat Won ${P.label}!`,V(P.coins),nt.playHatReveal(P.big),P.big&&Gs(),B(!0),!0}function ge(){r.showRules=!1,r.showSupplyModal=!1,r.showSettingsModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.rankTab="challenge",r.showRankModal=!0,r.rankOpenCount+=1,nt.playButtonClick(),N(),_()}function Ce(){r.showRankModal=!1,nt.playButtonClick(),C(!0),_()}function Be(w,T){if(!r.showRankModal)return!1;let I=hd(),z=W=>w>=W.x&&w<=W.x+W.w&&T>=W.y&&T<=W.y+W.h,P=Math.hypot(w-I.closeCircle.cx,T-I.closeCircle.cy)<=I.closeCircle.r+10,G=w<I.px||w>I.px+I.pw||T<I.py||T>I.py+I.ph;if(P||G)return Ce(),!0;if(z(I.shareBtn)){nt.playButtonClick();let W=ud(r.totalWon).title,se=Vp(r.totalWon,W);return M(se?`Score copied! Rank [${W}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts`:`Rank [${W}] \xB7 ${Math.floor(r.totalWon).toLocaleString()} pts!`,2.6),!0}return!0}function He(){let w=!nt.isMuted();r.muted=w,r.bgmEnabled=!w,r.sfxEnabled=!w,nt.setMuted(w),Zs(L()),M(w?"Audio muted":"Audio enabled",1.6)}function Ee(){r.showRules=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),r.showSettingsModal=!0,nt.ensureContext(),nt.playButtonClick(),_()}function Ye(){r.showSettingsModal=!1,nt.playButtonClick(),C(!0),_()}function Lt(){r.showSettingsModal=!1,r.showSupplyModal=!1,r.showRankModal=!1,r.showRules=!0,nt.playButtonClick(),_()}function et(){r.showRules=!1,nt.playButtonClick(),C(!0),_()}function St(w,T){if(!r.showSettingsModal)return!1;let I=cd(),z=se=>w>=se.x&&w<=se.x+se.w&&T>=se.y&&T<=se.y+se.h,P=Math.hypot(w-I.closeCircle.cx,T-I.closeCircle.cy)<=I.closeCircle.r+10,G=z(I.closeBtn),W=w<I.px||w>I.px+I.pw||T<I.py||T>I.py+I.ph;if(P||G||W)return Ye(),!0;for(let se of I.toggles)if(z(se))return se.key==="bgm"?(r.bgmEnabled=!r.bgmEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,nt.muted=r.muted,nt.setBgmEnabled(r.bgmEnabled),nt.playButtonClick(),Zs(L()),M(r.bgmEnabled?"Music ON":"Music OFF",1.6)):se.key==="sfx"?(r.sfxEnabled=!r.sfxEnabled,r.muted=!r.bgmEnabled&&!r.sfxEnabled,nt.muted=r.muted,nt.setSfxEnabled(r.sfxEnabled),r.sfxEnabled&&nt.playCoinInsert(),Zs(L()),M(r.sfxEnabled?"Sound FX ON":"Sound FX OFF",1.6)):se.key==="lock"&&(r.wiperLocked=!r.wiperLocked,nt.playButtonClick(),M(r.wiperLocked?"Aim Locked":"Aim Unlocked",1.6)),!0;for(let se of I.actions)if(z(se))return se.key==="testAudio"?(r.sfxEnabled=!0,r.muted=!1,nt.testAudioNow(),Zs(L()),M("Arcade audio test played!",2.2),!0):(r.showSettingsModal=!1,nt.playButtonClick(),se.key==="rules"?Lt():se.key==="supply"&&ct(),!0);return!0}function ct(w=""){qs(r.supply),r.showRules=!1,r.showRankModal=!1,r.showSettingsModal=!1,r.showSupplyModal=!0,h=!1,r.insertHeld=!1,n.setButtonHeld("insert",!1),w&&(r.supply.statusMsg=w),nt.playButtonClick(),_()}function ve(){r.supply.adSimRemain>0||r.supply.busy||(r.showSupplyModal=!1,r.supply.statusMsg="",nt.playButtonClick(),h||C(!0),h=!1,_())}async function ke(){let w=r.supply;if(w.busy)return!1;let T=qs(w);if(w.lastSignInDate===T)return w.statusMsg="Daily bonus claimed! Come back tomorrow.",!1;let I=w.signInDays%ut.SIGN_IN_REWARDS.length,z=ut.SIGN_IN_REWARDS[I];return w.signInDays+=1,w.lastSignInDate=T,Z(z,!1),w.statusMsg=`Day ${I+1} Bonus Claimed! +${z} Coins!`,M(w.statusMsg,3.2),nt.playWinFanfare(!1),!0}function Ae(){let w=r.supply;if(w.busy||w.adSimRemain>0)return!1;if(qs(w),w.dailyAdCount>=ut.AD_DAILY_LIMIT)return w.statusMsg=`Daily limit (${ut.AD_DAILY_LIMIT}) reached. Try tomorrow!`,!1;let T=Ri(),I=Math.ceil((ut.AD_COOLDOWN_SEC*1e3-(Date.now()-(w.lastAdTs||0)))/1e3);return w.lastAdTs>0&&I>0?(w.statusMsg=T.isInstantBonusTarget?`Next magic refill ready in ${I}s`:`Next video ready in ${I}s`,!1):(w.busy=!0,w.statusMsg=T.isInstantBonusTarget?"Channeling magic coins...":"Loading rewarded video...",U0({onSimProgress(z){w.adSimRemain=z,w.statusMsg=z>0?`Preview Rewarded Ad (${z}s)...`:"Granting coins..."},onComplete(){w.busy=!1,w.adSimRemain=0,w.dailyAdCount+=1,w.lastAdTs=Date.now(),h=!0,d=0,f=!1,Z(ut.AD_REWARD_COINS,!1),w.statusMsg=T.isInstantBonusTarget?`Magic refill claimed! +${ut.AD_REWARD_COINS} Coins!`:`Reward claimed! +${ut.AD_REWARD_COINS} Coins!`,M(w.statusMsg,3.2),nt.playWinFanfare(!1)},onCancel(z){w.busy=!1,w.adSimRemain=0,w.statusMsg=z||"Watch the full video to earn coins."},onError(z){w.busy=!1,w.adSimRemain=0,w.statusMsg=z||"No video available right now."}}),!0)}async function We(){let w=r.supply;return w.busy?!1:(qs(w),r.balance>0?(w.statusMsg="Available when your coins reach 0.",!1):w.dailyReliefCount>=ut.RELIEF_DAILY_LIMIT?(w.statusMsg="Daily rescue already claimed.",!1):(w.dailyReliefCount+=1,Z(ut.RELIEF_COINS,!1),w.statusMsg=`Free rescue granted! +${ut.RELIEF_COINS} Coins!`,M(w.statusMsg,3),nt.playBonusTrigger(1),!0))}function Ge(){r.splashTimer=0}function Mt(w,T){if(!r.showSupplyModal)return!1;if(r.supply.adSimRemain>0||r.supply.busy)return!0;let I=dd();for(let W of I.btnRects)if(w>=W.x&&w<=W.x+W.w&&T>=W.y&&T<=W.y+W.h)return W.action==="ad"?Ae():W.action==="signin"?ke():W.action==="relief"?We():W.action==="invite"&&k(),!0;let z=I.closeBtn,P=w>=z.x&&w<=z.x+z.w&&T>=z.y&&T<=z.y+z.h,G=w<I.px||w>I.px+I.pw||T<I.py||T>I.py+I.ph;return(P||G)&&ve(),!0}function Qe(w=!1){if(r.insertCooldown>0||m())return!1;let T=r.miniGame,I=T.mode==="stack"&&!T.stackSettling&&T.stackFreeCoins>0;if(!I&&r.balance<=0)return e.getActiveFlyingCount()>0||r.rewardRainQueue>0?M("Settling coins, please wait...",1.8):ct(),!1;if(yo(),r.insertCooldown=w?ut.INSERT_HOLD_COOLDOWN:ut.INSERT_MANUAL_COOLDOWN,n.pulseButton("insert"),nt.playButtonClick(),I)T.stackFreeCoins-=1;else{let W=r.balance>=ut.ENERGY_CAP;r.balance-=1,r.totalInserted+=1,d+=1,g=Date.now(),d>=10&&(f=!0),W&&r.balance<ut.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now())}let z=ut.JACKPOTS;r.jp1=Math.min(z.jp1.max,r.jp1+z.jp1.step),r.jp2=Math.min(z.jp2.max,r.jp2+z.jp2.step),r.jp3=Math.min(z.jp3.max,r.jp3+z.jp3.step),r.allPool=Math.min(z.allPool.max,r.allPool+z.allPool.step);let P=r.nextChuteSide;r.nextChuteSide=1-P,P===0?r.leftChuteFlash=1:r.rightChuteFlash=1,e.spawnCoinFromChute(P,I,{isAutoHold:w}),n.setBalance(r.balance,!1),n.flashCoinSlot();let G=P===0?tn.chutes.left.x:tn.chutes.right.x;return nt.playCoinInsert(G),U(!1),!0}function yt(){m()||(r.insertHeld=!0,r.insertHoldTimer=0,n.setButtonHeld("insert",!0),Qe(!1))}function vt(){r.insertHeld=!1,r.insertHoldTimer=0,n.setButtonHeld("insert",!1)}function Dt(){Qe(!1)}function $(w=null){if(r.slot.phase!=="idle"||r.miniGame.mode!=="none")return;if(!w){if(r.pendingSpins<=0)return;r.pendingSpins-=1}let T=w||d0(),I=wM(T),z=Math.min(ut.COMBO_MULTIPLIERS.length-1,Math.max(0,r.cursorCombo)),P=ut.COMBO_MULTIPLIERS[z],G=r.slot;G.hasSpunOnce=!0,G.phase="spinning",G.plannedOutcome=T,G.targetGrid=I,G.targetCenters=[I[1][0],I[1][1],I[1][2]],G.spinComboMult=P,G.reelStopped=[!1,!1,!1],G.reelSpeed=[15.5,17.8,20.4];let W=I[1][0]===I[1][1]||T!=="miss";G.stopTimers=[.82,1.32,W?2.18:1.82],G.winFlash=0,G.winLines=[],G.isAllWin=!1,G.queuedMiniGame=null,G.bannerText=P>1?`\u2605 COMBO x${P.toFixed(2)} ACTIVE! SPINS LEFT: ${r.pendingSpins} \u2605`:`\u2605 FLIPPING MAGIC CARDS \xB7 SPINS LEFT: ${r.pendingSpins} \u2605`,U(!1)}function $t(){var Ne;let w=r.slot,T=w.targetGrid,I=w.plannedOutcome,z=w.spinComboMult||1,P=[],G=0,W=0,se=!1,Y=null,ie=[],le=ut.JACKPOTS;if(I==="all_bonus"){se=!0,w.isAllWin=!0,P.push({...xs[0],symbolIdx:oi},{...xs[1],symbolIdx:oi},{...xs[2],symbolIdx:oi});let de=Math.floor(r.allPool);G=le.allPool.rainCoins,W=Math.max(0,de-G),r.allPool=le.allPool.init,r.bigWinCount+=1,A("all",6.5,16767048),Gs(),ie.push(`${Ws("all_bonus")} FULL BOARD! +${de} COINS`)}else if(I==="jp1"||I==="jp2"||I==="jp3"){se=!0;let de=I==="jp2"?0:I==="jp1"?1:2;P.push({...xs[de],symbolIdx:oi});let fe=le[I],Te=Math.floor(r[I]);G=fe.rainCoins,W=Math.max(0,Te-G),r[I]=fe.init,r.bigWinCount+=1,A(I,I==="jp3"?5.5:I==="jp2"?5:4.5,16767048),Gs(),ie.push(`${Ws(I)} TRIPLE MAGICIANS! +${Te} COINS`)}else if(I==="fruit_all"){se=!0,w.isAllWin=!0;for(let de=0;de<3;de++)P.push({...xs[de],symbolIdx:T[de][0]});G=ut.FRUIT_ALL_RAIN_COINS||30,A("medium",3.8,4521848),Gs(),ie.push(`FULL FRUIT SWEEP! +${G} COINS`)}else if(I==="mini_mary")P.push({...xs[3],symbolIdx:T[1][1]}),Y="mary",A("medium",4,3728639),ie.push("DIAGONAL x2 \u2192 MAGIC WHEEL!");else if(I==="mini_stack")P.push({...xs[4],symbolIdx:T[1][1]}),Y="stack",A("medium",4,16730296),ie.push("DIAGONAL x2 \u2192 COIN STACK!");else if(I==="mini_hats")Y="hats",A("medium",4,13133055),ie.push("DOUBLE MAGICIANS \u2192 MAGIC HATS!");else if(I==="single_line"||I==="double_line"){let de=0;for(let pe=0;pe<3;pe++){let ne=T[pe][0];if(ne===T[pe][1]&&ne===T[pe][2]&&ne<8){de=ne,P.push({...xs[pe],symbolIdx:ne});let Se=Math.floor(r.fruitScores[ne]||14),me=Math.max(4,Math.min(22,Math.round(Se*ut.FRUIT_LINE_RAIN_RATIO*z)));G+=me,r.fruitScores[ne]=Eo(ut.FRUIT_RESET_MIN,ut.FRUIT_RESET_MAX),r.fruitScoreFlash[ne]=1}}let fe=((Ne=gs[de])==null?void 0:Ne.rgb)||[255,200,88],Te=fe[0]<<16|fe[1]<<8|fe[2];A("small",P.length>=2?2.8:2.1,Te);let he=z>1?` (x${z.toFixed(2)})`:"";ie.push(`${P.length}x FRUIT LINE${he}! +${G} COINS`)}w.winLines=P,w.queuedMiniGame=Y,G>0||W>0||Y?(G>0&&V(G),W>0&&Z(W,!0),w.winFlash=1,w.phase="celebrate",w.celebrateTimer=Y?1.45:se?2.5:1.45,w.bannerText=`\u2605 ${ie.join(" \xB7 ")} \u2605`,nt.playWinFanfare(se||!!Y),B(se)):(w.phase="idle",w.bannerText=r.pendingSpins>0?`\u2605 ${r.pendingSpins} SPINS LEFT \xB7 KEEP PUSHING FOR MEGA! \u2605`:"\u2605 PRESS LOCK (OR L / RIGHT-CLICK) TO AIM FOR THE CROWN! \u2605")}function gt(){if(m())return;n.pulseButton("confirm"),nt.playButtonClick();let w=r.miniGame;if(w.mode==="mary"){q();return}if(w.mode==="hats"){w.hatsPhase==="pick"&&it(1);return}if(w.mode==="stack"){Qe(!1);return}if(r.slot.phase==="spinning"){for(let T=0;T<3;T++)if(!r.slot.reelStopped[T]){r.slot.stopTimers[T]=.01;return}return}r.wiperLocked=!r.wiperLocked,r.slot.bannerText=r.wiperLocked?"\u2605 AIM LOCKED \xB7 DROP WHEN PUSHER PULLS BACK! \u2605":"\u2605 AIM UNLOCKED \xB7 PRESS LOCK ANYTIME TO HOLD ANGLE \u2605"}function Nt(w,T){if(m())return!0;let I=r.miniGame;if(I.mode==="mary")return q();if(I.mode==="hats"){if(I.hatsPhase!=="pick")return!0;let z=Math.max(0,Math.min(.999,w/.742)),P=z<.333?0:z<.666?1:2;return it(P)}if(I.mode==="stack")return Qe(!1),!0;if(r.slot.phase==="spinning"){for(let z=0;z<3;z++)if(!r.slot.reelStopped[z])return r.slot.stopTimers[z]=.01,!0}return!1}function p(){if(m())return;e.collectPitCoins()>0&&(nt.playPitSweep(),n.setBalance(r.balance,!0))}function H(w,T){if(r.showRules)return et(),!0;if(r.showSupplyModal)return!0;if(T>pd.topHudHeightNorm)return!1;let I=pd.topButtons,z=P=>w>=P.u0&&w<=P.u1&&T>=P.v0&&T<=P.v1;return z(I.mute)?(He(),!0):z(I.rules)?(Lt(),!0):z(I.reset)||w>=.6&&w<=.79&&T>=0&&T<=.11?(ct(),!0):(z(I.swing)&&gt(),!0)}function K(w=r.bonusCardX,T=!0){var z;T?(r.cursorCombo=r.cursorComboTimer>0?Math.min(5,r.cursorCombo+1):1,r.cursorComboTimer=6.5):(r.cursorCombo=0,r.cursorComboTimer=0),r.bonusCardFlash=1,r.bonusHitStopTimer=.16;let I=r.miniGame.mode!=="none"||r.cursorCombo>=3;r.pendingSpins=Math.min(12,r.pendingSpins+1),(z=n.triggerCursorHitFX)==null||z.call(n,w,Math.max(1,r.cursorCombo),I),nt.playCursorHit(Math.max(1,r.cursorCombo)),U(!1),r.slot.phase==="idle"&&r.miniGame.mode==="none"&&$()}function ce(w){let T=gs[w];if(!T)return;r.channelPulse[w]=1;let I=r.miniGame;if(I.mode==="stack"&&!I.stackSettling){I.stackCounts[w]=Math.min(6,(I.stackCounts[w]||0)+1);let P=I.stackCounts[w];r.fruitScoreFlash[w]=1,ye(),nt.playStackStep(P),P>=6&&Me();return}let z=T.scoreIdx;if(r.outChannels[w]){r.cursorCombo=0,r.cursorComboTimer=0,z>=0&&(r.fruitScores[z]=Math.max(8,r.fruitScores[z]-ut.FRUIT_OUT_PENALTY)),r.mysteryFlash=.5,nt.playReelStop(0);return}z>=0&&r.channelsLit[w]&&(r.fruitScores[z]=Math.min(ut.FRUIT_MAX_SCORE,r.fruitScores[z]+ut.FRUIT_PASS_GAIN),r.fruitScoreFlash[z]=1,nt.playBonusTrigger(w*.12),U(!1))}function b(){r.balance+=1,r.totalWon+=1,r.balance>=ut.ENERGY_CAP&&(r.supply.lastEnergyTs=Date.now()),n.setBalance(r.balance,!0),U(!1),N()}function x(){nt.playReelStop(0)}function F(){n.flashPitOverflow()}function te(w="spin"){let T=r.slot,I=r.miniGame;if(w==="mary"){T.phase="idle",T.winFlash=0,ee();return}if(w==="stack"){T.phase="idle",T.winFlash=0,oe(),I.stackCounts=[1,3,2,4,2,1,3,2],ye();return}if(w==="hats"){T.phase="idle",T.winFlash=0,Le();return}if(w==="allwin"){I.mode="none",T.phase="idle",$("all_bonus"),T.stopTimers=[.22,.44,.66];return}if(w==="diagwin"){I.mode="none",T.phase="idle",$("mini_mary"),T.stopTimers=[.22,.44,.66];return}K(r.bonusCardX,!0)}function J(w){let T=r.miniGame;if(T.mode==="mary"){if(T.maryPhase==="running"){if(T.maryRunElapsed+=w,!T.maryStopping&&T.maryRunElapsed>=3.2&&(T.maryStopping=!0,T.maryDecelSteps=4+Math.floor(Math.random()*5)),T.maryStepTimer-=w,T.maryStepTimer<=0){T.maryIndex=(T.maryIndex+1)%12;let I=To[T.maryIndex];if(nt.playMaryTick(T.maryIndex,I.type==="out"),T.maryStopping&&(T.maryDecelSteps-=1,T.maryInterval=Math.min(.34,T.maryInterval*1.28+.015),T.maryDecelSteps<=0)){xe();return}T.maryStepTimer=T.maryInterval}}else T.maryPhase==="result"&&(T.maryResultTimer-=w,T.maryResultTimer<=0&&(To[T.maryIndex%12].type==="out"||T.maryRound>=ut.MARY_MAX_ROUNDS?(T.mode="none",r.slot.bannerText=`\u2605 MAGIC WHEEL FINISH! TOTAL +${T.maryTotalWin} COINS! \u2605`,B(!0),C(!0)):(T.maryRound+=1,T.maryPhase="running",T.maryRunElapsed=0,T.maryStopping=!1,T.maryInterval=.068,T.maryStepTimer=.068,T.maryLastMsg="")));return}if(T.mode==="stack"){T.stackSettling?(T.stackSettleTimer-=w,T.stackSettleTimer<=0&&(T.mode="none",C(!0))):(T.stackTimer=Math.max(0,T.stackTimer-w),T.stackTimer<=0&&Me());return}if(T.mode==="hats")if(T.hatsPhase==="preview")T.hatsTimer-=w,T.hatsTimer<=0&&(T.hatsPhase="shuffle",T.hatSwapIdx=0,T.hatSwapT=0);else if(T.hatsPhase==="shuffle"){T.hatSwapT+=w/.34;let[z,P]=T.hatSwaps[T.hatSwapIdx],G=T.hatSlots.indexOf(z),W=T.hatSlots.indexOf(P),se=Math.min(1,T.hatSwapT),Y=.5-.5*Math.cos(se*Math.PI);for(let ie=0;ie<3;ie++)ie===G?T.hatVisualX[ie]=z+(P-z)*Y:ie===W?T.hatVisualX[ie]=P+(z-P)*Y:T.hatVisualX[ie]=T.hatSlots[ie];T.hatSwapT>=1&&(T.hatSlots[G]=P,T.hatSlots[W]=z,T.hatVisualX=T.hatSlots.slice(),nt.playMaryTick(T.hatSwapIdx*2,!1),T.hatSwapIdx+=1,T.hatSwapT=0,T.hatSwapIdx>=T.hatSwaps.length&&(T.hatsPhase="pick",T.hatsTimer=12))}else T.hatsPhase==="pick"?(T.hatsTimer-=w,T.hatsTimer<=0&&it(1)):T.hatsPhase==="reveal"&&(T.hatsTimer-=w,T.hatsTimer<1.45&&(T.hatsRevealAll=!0),T.hatsTimer<=0&&(T.mode="none",r.slot.bannerText="\u2605 MAGIC HATS COMPLETE \xB7 KEEP DROPPING FOR MORE! \u2605",C(!0)))}function ue(w){var P,G,W,se;let T=Math.min(.05,w);if(r.splashTimer>0&&(r.splashTimer=Math.max(0,r.splashTimer-T)),r.toastTimer>0&&(r.toastTimer=Math.max(0,r.toastTimer-T),r.toastTimer<=0&&(r.toastMsg="")),u+=T,u>=1){u=0;let Y=Date.now();qs(r.supply,Y);let ie={balance:r.balance,lastEnergyTs:r.supply.lastEnergyTs},{gained:le,nextSec:Ne}=$c(ie,Y);r.supply.energyNextSec=Ne,r.supply.lastEnergyTs=ie.lastEnergyTs,le>0&&(r.balance=ie.balance,n.setBalance(r.balance,!0),M(`Auto-recovered +${le} Free Coin!`,2.6),U(!1))}if(r.insertCooldown>0&&(r.insertCooldown=Math.max(0,r.insertCooldown-T)),r.insertHeld&&!m()&&(r.insertHoldTimer+=T,r.insertHoldTimer>=.34&&r.insertCooldown<=0&&Qe(!0)),r.leftChuteFlash>0&&(r.leftChuteFlash=Math.max(0,r.leftChuteFlash-T*5)),r.rightChuteFlash>0&&(r.rightChuteFlash=Math.max(0,r.rightChuteFlash-T*5)),r.mysteryFlash>0&&(r.mysteryFlash=Math.max(0,r.mysteryFlash-T*1.4)),!r.wiperLocked){r.wiperClock+=T;let Y=.5-.5*Math.cos(r.wiperClock*1.82);r.leftWiperAngle=.06+Y*.95,r.rightWiperAngle=.06+(1-Y)*.95}if(r.miniGame.mode!=="none"?((r.ambientTier==="idle"||r.ambientTier==="small")&&(r.ambientTier="medium"),r.ambientTimer=Math.max(r.ambientTimer,.8)):r.ambientTimer>0&&(r.ambientTimer=Math.max(0,r.ambientTimer-T),r.ambientTimer<=0&&(r.ambientTier="idle")),r.cursorComboTimer>0&&(r.cursorComboTimer=Math.max(0,r.cursorComboTimer-T),r.cursorComboTimer<=0&&(r.cursorCombo=0)),r.bonusHitStopTimer>0)r.bonusHitStopTimer=Math.max(0,r.bonusHitStopTimer-T);else{r.bonusRailClock+=T*1.02;let Y=.5+.5*Math.sin(r.bonusRailClock),{xMin:ie,xMax:le}=tn.bonusRail;r.bonusCardX=ie+Y*(le-ie)}if(r.bonusCardFlash=Math.max(0,r.bonusCardFlash-T*1.8),r.miniGame.mode!=="stack"&&(r.lampShiftClock+=T,r.lampShiftClock>=5)){r.lampShiftClock=0;let Y=Math.floor(performance.now()/5e3),ie=[[1,6],[2,5],[0,7],[3,4]],[le,Ne]=ie[Y%ie.length];for(let de=0;de<qc;de++){let fe=de===le||de===Ne;r.outChannels[de]=fe,r.channelsLit[de]=!fe}}for(let Y=0;Y<qc;Y++)r.channelPulse[Y]>0&&(r.channelPulse[Y]=Math.max(0,r.channelPulse[Y]-T*2.5));for(let Y=0;Y<8;Y++)r.fruitScoreFlash[Y]>0&&(r.fruitScoreFlash[Y]=Math.max(0,r.fruitScoreFlash[Y]-T*2.2));if(r.rewardRainQueue>0&&(r.rewardRainCooldown-=T,r.rewardRainCooldown<=0)){r.rewardRainCooldown=.13,r.rewardRainQueue-=1;let Y=r.rewardRainQueue%2;Y===0?r.leftChuteFlash=.95:r.rightChuteFlash=.95,e.spawnCoinFromChute(Y,!0,{timingQuality:.65})}if(r.miniGame.mode!=="none")J(T);else{let Y=r.slot;if(Y.phase==="spinning"){let ie=!0;for(let le=0;le<3;le++)Y.reelStopped[le]||(ie=!1,Y.stopTimers[le]-=T,Y.stopTimers[le]<=0?(Y.reelStopped[le]=!0,Y.reelPos[le]=Y.targetCenters[le],Y.reelSpeed[le]=0,nt.playReelStop(le)):Y.reelPos[le]=(Y.reelPos[le]+Y.reelSpeed[le]*T)%TM);ie&&$t()}else if(Y.phase==="celebrate"){if(Y.celebrateTimer-=T,Y.winFlash=.55+.45*Math.sin(performance.now()*.018),Y.celebrateTimer<=0){let ie=Y.queuedMiniGame;Y.queuedMiniGame=null,Y.phase="idle",Y.winFlash=0,Y.winLines=[],Y.isAllWin=!1,ie==="mary"?ee():ie==="stack"?oe():ie==="hats"?Le():r.pendingSpins>0?$():r.rewardRainQueue<=0&&C(!1)}}else r.pendingSpins>0&&$()}if(!m()&&r.miniGame.mode==="none"&&r.slot.phase==="idle"&&r.rewardRainQueue<=0){let Y=Date.now(),ie=d>=1&&Y-y>=45e3;if(r.insertHeld)d>=30&&C(!1);else{let le=g>0?Y-g:0;(f||ie)&&le>=1e3&&C(!1)}}r.balance<=0&&r.rewardRainQueue<=0&&r.pendingSpins<=0&&r.slot.phase==="idle"&&r.miniGame.mode==="none"&&e.getActiveFlyingCount()===0&&!m()?(r.zeroCoinIdleTimer+=T,r.zeroCoinIdleTimer>=1&&(r.zeroCoinIdleTimer=0,ct())):r.zeroCoinIdleTimer=0,o>0&&(o-=T,o<=0&&Zs(L())),c&&(l-=T,l<=0&&B(!0));let z=r.ambientTier==="jp1"||r.ambientTier==="jp2"||r.ambientTier==="jp3"||r.ambientTier==="all"?"jackpot":r.miniGame.mode!=="none"?"minigame":"normal";(G=(P=nt).setBgmMood)==null||G.call(P,z),(se=(W=nt).setBgmDucking)==null||se.call(W,r.rewardRainQueue>4||r.slot.phase==="celebrate"),n.update(T,r.wiperLocked||r.slot.phase==="spinning"||r.miniGame.mode!=="none")}return n.setBalance(r.balance,!1),nt.muted=r.muted,nt.bgmEnabled=r.bgmEnabled,nt.sfxEnabled=r.sfxEnabled,{state:r,loadCloudOnReady:O,toggleMute:He,onInsertDown:yt,onInsertUp:vt,onInsertTap:Dt,onConfirmPress:gt,handleScreenTap:Nt,handleSupplyModalTap:Mt,openSupplyModal:ct,closeSupplyModal:ve,openRankModal:ge,closeRankModal:Ce,handleRankModalTap:Be,openSettingsModal:Ee,closeSettingsModal:Ye,handleSettingsModalTap:St,openRulesModal:Lt,closeRulesModal:et,claimSignIn:ke,claimRewardedAd:Ae,claimBankruptRelief:We,inviteFriendAction:k,triggerReferralCheck:E,dismissSplash:Ge,onPitTap:p,handleTopHudTap:H,onHitBonusCard:K,onPassChannel:ce,onCoinScored:b,onCoinGutterDrain:x,onPitOverflow:F,flushSave:B,triggerAmbientTier:A,update:ue,triggerMiniGame:te,triggerBonusDemo(){K(r.bonusCardX,!0)}}}var qc,TM,oi,xs,k0=ni(()=>{id();Os();vo();B0();So();wo();qc=gs.length,TM=bo.length,oi=8,xs=[{lineId:"row0",cells:[[0,0],[0,1],[0,2]],mult:1,label:"Top Row"},{lineId:"row1",cells:[[1,0],[1,1],[1,2]],mult:1,label:"Middle Row"},{lineId:"row2",cells:[[2,0],[2,1],[2,2]],mult:1,label:"Bottom Row"},{lineId:"diag1",cells:[[0,0],[1,1],[2,2]],mult:2,label:"Diagonal x2"},{lineId:"diag2",cells:[[2,0],[1,1],[0,2]],mult:2,label:"Diagonal x2"}]});function z0(){let n=an(780,160),e=n.getContext("2d"),t=new rn(n);t.colorSpace=kt,t.minFilter=Et,t.magFilter=Et,t.generateMipmaps=!1;let i=new Gi,s=new fs(0,1,1,0,-1,1),a=new un({map:t,transparent:!1,depthTest:!1,depthWrite:!1}),r=new je(new Wt(1,1),a);r.position.set(.5,.5,0),i.add(r);let o=an(780,68),l=o.getContext("2d"),c=new rn(o);c.colorSpace=kt,c.minFilter=Et,c.magFilter=Et,c.generateMipmaps=!1;let u=new Gi,d=new un({map:c,transparent:!1,depthTest:!1,depthWrite:!1}),f=new je(new Wt(1,1),d);f.position.set(.5,.5,0),u.add(f);function g(E,k,O){k&&k.dispose();let B=new rn(O);return B.colorSpace=kt,B.minFilter=Et,B.magFilter=Et,B.generateMipmaps=!1,E.map=B,E.needsUpdate=!0,B}let y={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},m="",_="";function C(E,k,O,B,U){let V=Math.min(U,O*.5,B*.5);e.beginPath(),e.moveTo(E+V,k),e.arcTo(E+O,k,E+O,k+B,V),e.arcTo(E+O,k+B,E,k+B,V),e.arcTo(E,k+B,E,k,V),e.arcTo(E,k,E+O,k,V),e.closePath()}function M(E,k,O,B){let U=Math.max(1,Math.round(E.width)),V=Math.max(0,Math.round(E.y));if(V<=2)return y={x:0,y:0,w:0,h:0},h={x:0,y:0,w:0,h:0},!1;let N=(O.bonusCardFlash||0)>.08||(O.rewardRainQueue||0)>0,Z=O.ambientTier||"idle",q=Math.floor(B/(Z==="all"||Z==="jp3"?95:Z!=="idle"||N?140:420))%2,xe=!!O.muted||O.bgmEnabled===!1&&O.sfxEnabled===!1,oe=`${Math.round(k.headerRowTop||0)},${Math.round(k.headerRowBottom||0)}`,ye=`${U}|${V}|${q}|${Z}|${N?1:0}|${O.showRankModal?1:0}|${xe?1:0}|${oe}`;if(ye===m)return!0;m=ye;let Me=2,Le=U*Me,it=V*Me;(n.width!==Le||n.height!==it)&&(n.width=Le,n.height=it,t=g(a,t,n)),e.save(),e.setTransform(Me,0,0,Me,0,0),e.clearRect(0,0,U,V);let ge=e.createLinearGradient(0,0,0,V);ge.addColorStop(0,"#2a060d"),ge.addColorStop(.45,"#4b0d19"),ge.addColorStop(.68,"#6e1425"),ge.addColorStop(.92,"#420a14"),ge.addColorStop(1,"#28050b"),e.fillStyle=ge,e.fillRect(0,0,U,V),e.fillStyle="#9e661e",e.fillRect(0,V-4,U,4);let Ce=e.createLinearGradient(0,V-3.5,0,V-1);Ce.addColorStop(0,"#fff0b8"),Ce.addColorStop(.5,"#f0be58"),Ce.addColorStop(1,"#9b6018"),e.fillStyle=Ce,e.fillRect(0,V-3.5,U,2.5),e.fillStyle="#361206",e.fillRect(0,V-1,U,1);let Be=Number.isFinite(k.headerRowTop)?k.headerRowTop:Math.max(4,V-36),He=Number.isFinite(k.headerRowBottom)?k.headerRowBottom:V-5;He=Math.min(V-4,Math.max(Be+22,He)),Be=Math.max(3,Math.min(Be,He-22));let Ee=Math.max(22,He-Be),Ye=(Be+He)*.5,Lt='"Segoe UI", "Helvetica Neue", Arial, sans-serif',et=8,St=Math.min(82,Math.max(58,Math.round(U*.21))),ct=Be,ve=Ee;y={x:E.x+et-4,y:ct-4,w:St+8,h:ve+8};let ke=!!O.showRankModal;C(et,ct,St,ve,Math.min(11,ve*.42));let Ae=e.createLinearGradient(et,ct,et,ct+ve);Ae.addColorStop(0,ke?"#9c3424":"#6e1928"),Ae.addColorStop(1,ke?"#5e1810":"#3a0a14"),e.fillStyle=Ae,e.fill(),e.lineWidth=1.6,e.strokeStyle=ke?"#fff0a8":"#f0c468",e.stroke();let We=Math.min(1,Ee/30),Ge=et+Math.round(14*We)+2,Mt=Ye;e.save(),e.translate(Ge,Mt),e.scale(We,We),e.fillStyle="#ffd558",e.strokeStyle="#6c3808",e.lineWidth=1.1,e.beginPath(),e.moveTo(-6,-6),e.lineTo(6,-6),e.quadraticCurveTo(5.5,2,0,3),e.quadraticCurveTo(-5.5,2,-6,-6),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#ffca44",e.fillRect(-1.5,2.5,3,3.5),e.fillRect(-4.5,5.5,9,2),e.restore(),e.textAlign="left",e.textBaseline="middle",e.font=`800 ${Math.round(Math.min(13.5,Math.max(10,Ee*.42)))}px ${Lt}`,e.fillStyle="#fff0bc",e.fillText("RANK",et+Math.round(25*We)+2,Ye+.5,St-Math.round(28*We));let Qe=St,yt=U-8-Qe;h={x:E.x+yt-4,y:ct-4,w:Qe+8,h:ve+8},C(yt,ct,Qe,ve,Math.min(11,ve*.42));let vt=e.createLinearGradient(yt,ct,yt,ct+ve);vt.addColorStop(0,xe?"#552028":"#235e3e"),vt.addColorStop(1,xe?"#300f15":"#133a25"),e.fillStyle=vt,e.fill(),e.lineWidth=1.6,e.strokeStyle=xe?"#ff8b94":"#7ef2ae",e.stroke();let Dt=yt+Math.round(14*We)+2;e.save(),e.translate(Dt,Ye),e.scale(We,We),e.fillStyle=xe?"#ff9ea6":"#d8ffe8",e.beginPath(),e.moveTo(-6,-3),e.lineTo(-2,-3),e.lineTo(2.5,-7),e.lineTo(2.5,7),e.lineTo(-2,3),e.lineTo(-6,3),e.closePath(),e.fill(),e.strokeStyle=xe?"#ff6b78":"#7ef2ae",e.lineWidth=1.5,xe?(e.beginPath(),e.moveTo(4.5,-4),e.lineTo(9.5,4),e.moveTo(9.5,-4),e.lineTo(4.5,4),e.stroke()):(e.beginPath(),e.arc(3.2,0,3.6,-Math.PI*.35,Math.PI*.35),e.stroke(),e.beginPath(),e.arc(3.5,0,6.2,-Math.PI*.35,Math.PI*.35),e.stroke()),e.restore(),e.textAlign="left",e.font=`800 ${Math.round(Math.min(13,Math.max(9.5,Ee*.4)))}px ${Lt}`,e.fillStyle=xe?"#ffc2c8":"#e6fff0",e.fillText(xe?"MUTE":"SFX",yt+Math.round(29*We)+2,Ye+.5,Qe-Math.round(32*We));let $=et+St+6,$t=Math.max(90,yt-6-$),gt=Be,Nt=Math.min(V-gt-4,Ee);e.save(),C($-1.5,gt-1.5,$t+3,Nt+3,10),e.strokeStyle=N||Z!=="idle"?"rgba(255, 226, 118, 0.72)":"rgba(240, 188, 84, 0.45)",e.lineWidth=2.6,e.stroke(),e.restore(),C($,gt,$t,Nt,9);let p=e.createLinearGradient($,gt,$,gt+Nt);p.addColorStop(0,"#3a0714"),p.addColorStop(.5,"#520c1d"),p.addColorStop(1,"#2c050e"),e.fillStyle=p,e.fill(),e.lineWidth=1.6,e.strokeStyle="#f2c464",e.stroke();let H=Math.max(5,Math.min(9,Math.floor(($t-14)/20))),K=($t-18)/Math.max(1,H-1);for(let J=0;J<H;J++){let ue=$+9+J*K;for(let w=0;w<2;w++){let T=w===0?gt+1.8:gt+Nt-1.8,I=(J+w+q)%2===0;e.beginPath(),e.arc(ue,T,I?2.2:1.7,0,Math.PI*2),e.fillStyle=I?"#ffe68c":"rgba(210, 142, 54, 0.75)",e.fill()}}let ce=$t<155?yr.SHORT_TITLE:yr.GAME_TITLE,b=Math.round(Math.min(18,Math.max(10.5,Nt*.5)));e.save(),e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.font=`900 ${b}px "Arial Black", "Segoe UI", Arial, sans-serif`;let x=$+$t*.5,F=gt+Nt*.5+.5;e.strokeStyle="#200308",e.lineWidth=3.6,e.strokeText(ce,x,F,$t-14);let te=e.createLinearGradient(0,F-b*.5,0,F+b*.5);return te.addColorStop(0,"#fffce6"),te.addColorStop(.45,"#ffdf78"),te.addColorStop(1,"#d88f24"),e.fillStyle=te,e.fillText(ce,x,F,$t-14),e.restore(),e.restore(),t.needsUpdate=!0,!0}function A(E,k,O){let B=Math.max(0,Math.round(k.y));if(B<=2)return;let U=k.x,V=O.height-B,N=k.width;E.setViewport(U,V,N,B),E.setScissor(U,V,N,B),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(i,s)}function L(E,k,O){let B=Math.max(0,Math.round(O.height-k.y-k.height));if(B<=1)return;let U=Math.max(1,Math.round(k.width)),V=`${U}|${B}`;if(V!==_){_=V;let ee=2,q=U*ee,xe=B*ee;(o.width!==q||o.height!==xe)&&(o.width=q,o.height=xe,c=g(d,c,o)),l.save(),l.setTransform(ee,0,0,ee,0,0);let oe=l.createLinearGradient(0,0,0,B);oe.addColorStop(0,"#160405"),oe.addColorStop(.55,"#110304"),oe.addColorStop(1,"#090203"),l.fillStyle=oe,l.fillRect(0,0,U,B),l.restore(),c.needsUpdate=!0}let N=k.x,Z=0;E.setViewport(N,Z,U,B),E.setScissor(N,Z,U,B),E.setScissorTest(!0),E.clearDepth(),E.toneMapping=Wn,E.toneMappingExposure=1,E.render(u,s)}function D(E,k){return y.w<=0||y.h<=0?!1:E>=y.x&&E<=y.x+y.w&&k>=y.y&&k<=y.y+y.h}function S(E,k){return h.w<=0||h.h<=0?!1:E>=h.x&&E<=h.x+h.w&&k>=h.y&&k<=h.y+h.h}return{update:M,render:A,renderBottomPlinth:L,hitTestRankButton:D,hitTestMuteButton:S}}var H0=ni(()=>{ts();Os();vo()});var AM=tm(()=>{ts();Os();So();id();sd();xd();wo();I0();k0();H0();i0();var X0=zp(),Zt=new kc({canvas:X0,antialias:!0,powerPreference:"high-performance",alpha:!0,preserveDrawingBuffer:!1});Zt.outputColorSpace=kt;Zt.toneMapping=Wn;Zt.toneMappingExposure=1;Zt.shadowMap.enabled=!1;Zt.autoClear=!1;Zt.info.autoReset=!1;var Sr=new Gi;Sr.background=null;Sr.environment=v0(Zt);var EM=b0();Sr.add(EM.group);var Y0=x0(),Ks=T0(Y0);Sr.add(Ks.group);Yc();nt.preload();var Ue=null,Md=P0({onPinBounce:(n,e)=>nt.playPinBounce(n,e),onCoinLand:(n,e,t,i)=>nt.playCoinLand(n,e,t,i),onCoinBounce:(n,e)=>nt.playCoinBounce(n,e),onCoinPileRustle:(n,e)=>nt.playCoinPileRustle(n,e),onPitImpact:(n,e,t)=>nt.playPitImpact(n,e,t),onPitChuteFlash:()=>Ks.flashPitChute(),onHitBonusCard:(n,e)=>Ue==null?void 0:Ue.onHitBonusCard(n,e),onPassChannel:n=>Ue==null?void 0:Ue.onPassChannel(n),onCoinScored:()=>Ue==null?void 0:Ue.onCoinScored(),onCoinGutterDrain:()=>Ue==null?void 0:Ue.onCoinGutterDrain(),onPitOverflow:()=>Ue==null?void 0:Ue.onPitOverflow()});Sr.add(Md.mesh);Ue=O0({rig:Ks,physics:Md});var Ro=z0(),Co=new Dn(jn.fov,ri/ai,.1,60),G0=jn.pitchDeg*Math.PI/180;Co.position.set(...jn.camPos);Co.lookAt(0,jn.camPos[1]+Math.sin(G0)*10,jn.camPos[2]-Math.cos(G0)*10);Co.updateProjectionMatrix();var W0=new fs(0,ri,ai,0,-10,10),bn=Ku(),xi=Ju(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset);function vd(){bn=Ku(),xi=Ju(bn.width,bn.height,jn.aspect,bn.topSafeInset,bn.bottomSafeInset),Zt.setPixelRatio(bn.dpr),Zt.setSize(bn.width,bn.height,!0)}vd();window.addEventListener("resize",vd);var Sd=!1,Zc=!1;function Kc(){return Sd||Zc}t0({onAdBegin(){Zc=!0,Ue.onInsertUp(),nt.setAdMuted(!0),Ue.flushSave(!0)},onAdEnd(){Zc=!1,Po=performance.now(),nt.setAdMuted(!1)}});n0().then(()=>{s0(),Ue.loadCloudOnReady()});Hp(X0,()=>xi,{onRightClick(){Kc()||(nt.ensureContext(),nt.startBgm(),Ue.onConfirmPress())},onDown(n){if(Kc())return;if(nt.ensureContext(),nt.startBgm(),Ue.state.splashTimer>0){Ue.dismissSplash();return}if(Ro.hitTestRankButton(n.clientX,n.clientY)){Ue.state.showRankModal?Ue.closeRankModal():Ue.openRankModal();return}if(Ro.hitTestMuteButton(n.clientX,n.clientY)){Ue.toggleMute();return}if(!n.inBounds)return;if(Ue.state.showRules){Ue.closeRulesModal();return}let e=n.u*ri,t=n.v*ai;if(Ue.state.showSettingsModal){Ue.handleSettingsModalTap(e,t);return}if(Ue.state.showRankModal){Ue.handleRankModalTap(e,t);return}if(Ue.state.showSupplyModal){Ue.handleSupplyModalTap(e,t);return}if(e>=Vs.x-8&&e<=Vs.x+Vs.w+8&&t>=Vs.y-8&&t<=Vs.y+Vs.h+8){Ue.openSettingsModal();return}if(Ri().hasReferral&&e>=Xs.x-8&&e<=Xs.x+Xs.w+8&&t>=Xs.y-8&&t<=Xs.y+Xs.h+8){Ue.inviteFriendAction();return}if(t<=165){Ue.handleTopHudTap(n.u,n.v);return}if(e>=kn.x&&e<=kn.x+kn.w&&t>=kn.y&&t<=kn.y+kn.h){let i=(e-kn.x)/kn.w,s=(t-kn.y)/kn.h;if(Ue.handleScreenTap(i,s))return}if(Math.hypot(e-493,t-1291)<=60){Ue.onConfirmPress();return}if(Math.hypot(e-652,t-1291)<=60){Ue.onInsertDown();return}if(e>=396&&e<=574&&t>=1178&&t<=1224){Ue.openSupplyModal();return}if(e>=14&&e<=372&&t>=1178&&t<=1352){Ue.onPitTap();return}},onUp(){Ue.onInsertUp()}});window.addEventListener("keydown",n=>{if(Kc())return;let e=n.code||"";(e==="Space"||e==="ArrowDown"||e==="ArrowUp")&&n.preventDefault(),!n.repeat&&(nt.ensureContext(),nt.startBgm(),e==="Space"?Ue.onInsertDown():e==="KeyL"||e==="Enter"?Ue.onConfirmPress():e==="KeyM"?Ue.toggleMute():e==="Escape"?Ue.state.showRules?Ue.closeRulesModal():Ue.state.showSettingsModal?Ue.closeSettingsModal():Ue.state.showRankModal?Ue.closeRankModal():Ue.state.showSupplyModal&&Ue.closeSupplyModal():Ue.state.miniGame.mode==="hats"&&Ue.state.miniGame.hatsPhase==="pick"&&(e==="Digit1"?Ue.handleScreenTap(.12,.5):e==="Digit2"?Ue.handleScreenTap(.37,.5):e==="Digit3"&&Ue.handleScreenTap(.62,.5)))});window.addEventListener("keyup",n=>{(n.code||"")==="Space"&&Ue.onInsertUp()});Wp(()=>{Sd=!0,Ue.onInsertUp(),_o(),nt.setPaused(!0),Ue.flushSave(!0)},()=>{Sd=!1,Po=performance.now(),nt.setPaused(!1),Zc||yo()});var Po=performance.now(),yd=0,_d=Po,V0=60,Ao={calls:0,triangles:0,coins:0,pitCoins:0,fps:60,dpr:1.5},ha=null,$0=typeof window!="undefined"&&new URLSearchParams(window.location.search).get("debug")==="1";if($0){let n=document.createElement("div");n.id="global-debug-bar",n.style.cssText="position:fixed;top:64px;left:10px;z-index:50;display:flex;flex-direction:column;gap:6px;padding:7px 10px;border-radius:10px;background:rgba(12,14,20,0.88);border:1px solid rgba(226,196,120,0.4);color:#8ee7ff;font:12px monospace;",ha=document.createElement("div"),ha.id="global-debug-stats",ha.textContent="Loading stats...";let e=document.createElement("div");e.style.cssText="display:flex;flex-wrap:wrap;gap:4px;";let t=[{id:"btn-demo-spin",label:"Flip",kind:"spin"},{id:"btn-demo-mary",label:"Wheel",kind:"mary"},{id:"btn-demo-stack",label:"Stack",kind:"stack"},{id:"btn-demo-hats",label:"Hats",kind:"hats"},{id:"btn-demo-all",label:"Mega",kind:"allwin"}];for(let i of t){let s=document.createElement("button");s.id=i.id,s.textContent=i.label,s.style.cssText="padding:4px 7px;border-radius:6px;border:1px solid #80d8ff;background:#1a2b4c;color:#fff;cursor:pointer;font-size:11px;",s.addEventListener("click",()=>Ue.triggerMiniGame(i.kind)),e.appendChild(s)}n.appendChild(ha),n.appendChild(e),document.body.appendChild(n),window.__THREE_GAME_TEST_HOOKS__={getMetrics(){return{...Ao,platform:Ri(),balance:Math.floor(Ue.state.balance),totalWon:Math.floor(Ue.state.totalWon),jp1:Math.floor(Ue.state.jp1),jp2:Math.floor(Ue.state.jp2),jp3:Math.floor(Ue.state.jp3),allPool:Math.floor(Ue.state.allPool),pendingSpins:Ue.state.pendingSpins,rewardRainQueue:Ue.state.rewardRainQueue,wiperLocked:Ue.state.wiperLocked,showSupplyModal:Ue.state.showSupplyModal,showRankModal:Ue.state.showRankModal,showSettingsModal:Ue.state.showSettingsModal,showRules:Ue.state.showRules,audioStatus:nt.getStatus(),miniMode:Ue.state.miniGame.mode,viewport:{...xi,winW:bn.width,winH:bn.height}}},triggerInsert(){Ue.onInsertTap()},toggleMute(){Ue.toggleMute()},openSupplyModal(){Ue.openSupplyModal()},closeSupplyModal(){Ue.closeSupplyModal()},openRankModal(){Ue.openRankModal()},closeRankModal(){Ue.closeRankModal()},openSettingsModal(){Ue.openSettingsModal()},closeSettingsModal(){Ue.closeSettingsModal()},openRulesModal(){Ue.openRulesModal()},closeRulesModal(){Ue.closeRulesModal()},triggerMiniGame(i){Ue.triggerMiniGame(i)},claimRewardedAd(){return Ue.claimRewardedAd()}}}function q0(n){if(requestAnimationFrame(q0),Kc())return;(window.innerWidth!==bn.width||window.innerHeight!==bn.height)&&vd();let e=Math.min(.05,Math.max(.001,(n-Po)/1e3));Po=n,Ue.update(e);let t=Md.step(e,Ue.state.bonusCardX,Ue.state.leftWiperAngle,Ue.state.rightWiperAngle);Ks.pusher.setOffset(t.pushOffset),Ks.syncPlayfield3D(Ue.state),Y0.render(Ue.state);let i=xi.x,s=bn.height-xi.y-xi.height,a=xi.width,r=xi.height;if(Zt.info.reset(),Zt.setScissorTest(!1),Zt.setViewport(0,0,bn.width,bn.height),Zt.setClearColor(0,0),Zt.clear(!0,!0,!0),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render(Ks.bgScene,W0),Ks.updateMirrors(Zt,Sr,Co),Zt.setViewport(i,s,a,r),Zt.setScissor(i,s,a,r),Zt.setScissorTest(!0),Zt.clearDepth(),Zt.toneMapping=Fs,Zt.toneMappingExposure=1.12,Zt.render(Sr,Co),Zt.clearDepth(),Zt.toneMapping=Wn,Zt.toneMappingExposure=1,Zt.render(Ks.fgScene,W0),Ue.state.splashTimer<=0&&xi.y>2&&(Ro.update(xi,bn,Ue.state,n),Ro.render(Zt,xi,bn)),bn.height-xi.y-xi.height>1&&Ro.renderBottomPlinth(Zt,xi,bn),Zt.setScissorTest(!1),yd++,n-_d>=500&&(V0=Math.round(yd*1e3/(n-_d)),yd=0,_d=n,Ao={fps:V0,calls:Zt.info.render.calls,triangles:Zt.info.render.triangles,coins:t.activeCount,pitCoins:t.pitVisualCount,dpr:Zt.getPixelRatio()},$0&&ha)){let o=Ri();ha.textContent=`[${o.label}] FPS ${Ao.fps} \xB7 DC ${Ao.calls} \xB7 Coins ${Ao.coins} \xB7 Bal ${Math.floor(Ue.state.balance)} \xB7 Aim ${Ue.state.wiperLocked?"LOCK":"SWING"}`}}requestAnimationFrame(q0)});AM();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
