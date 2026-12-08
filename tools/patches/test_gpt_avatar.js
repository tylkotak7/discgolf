/* TEST: model 3D zawodnika z gry GPT (avatar.js + golfer.glb), animacje: chód, zamach BH/FH/putt, oddech, cieszynka */
// Animate the original skinned glTF in a small transparent WebGL viewport.
const unit=()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
function mul(a,b){const c=new Float32Array(16);for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let i=0;i<4;i++)c[j*4+i]+=a[4*k+i]*b[4*j+k];return c}
function matrix(t=[0,0,0],q=[0,0,0,1],s=[1,1,1]){const [x,y,z,w]=q;return new Float32Array([(1-2*(y*y+z*z))*s[0],2*(x*y+z*w)*s[0],2*(x*z-y*w)*s[0],0,2*(x*y-z*w)*s[1],(1-2*(x*x+z*z))*s[1],2*(y*z+x*w)*s[1],0,2*(x*z+y*w)*s[2],2*(y*z-x*w)*s[2],(1-2*(x*x+y*y))*s[2],0,...t,1])}
async function loadGolfer(URL='gpt/golfer.glb'){
 const cn=document.createElement('canvas');cn.width=320;cn.height=320;
 const gl=cn.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true});if(!gl)throw Error('WebGL2');
 const req=await fetch(URL);if(!req.ok)throw Error('model');const buf=await req.arrayBuffer(),dv=new DataView(buf),jl=dv.getUint32(12,true),g=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,jl))),bin=28+jl;
 const ac=i=>{const a=g.accessors[i],v=g.bufferViews[a.bufferView],T=({5126:Float32Array,5125:Uint32Array,5123:Uint16Array,5121:Uint8Array})[a.componentType];return new T(buf,bin+(v.byteOffset||0)+(a.byteOffset||0),a.count*({VEC2:2,VEC3:3,VEC4:4,MAT4:16,SCALAR:1})[a.type])};
 const vs=`#version 300 es
 precision highp float;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 uv;layout(location=3) in vec4 joints;layout(location=4) in vec4 weight;
 uniform mat4 skin[16];uniform float az;uniform float ol;out vec2 v;out float shade;out vec3 nr;
 void main(){mat4 m=skin[int(joints.x)]*weight.x+skin[int(joints.y)]*weight.y+skin[int(joints.z)]*weight.z+skin[int(joints.w)]*weight.w;vec3 pos=(m*vec4(p,1)).xyz;vec3 normal=normalize(mat3(m)*n);float c=cos(az),s=sin(az);mat3 turn=mat3(c,0,-s,0,1,0,s,0,c);pos=turn*pos;normal=turn*normal;pos+=normal*ol;nr=normal;float h=pos.y*.91+pos.z*.415;float depth=pos.y*.415-pos.z*.91;gl_Position=vec4(-pos.x*.72,h*.73-.63,-depth*.20,1);shade=.67+.39*max(dot(normal,normalize(vec3(.45,.78,-.48))),0.)+.10*max(dot(normal,vec3(0.,.16,.98)),0.);v=uv;}`;
 const fs=`#version 300 es
 precision highp float;in vec2 v;in float shade;in vec3 nr;uniform sampler2D tex;uniform float ol;out vec4 col;void main(){if(ol>0.){col=vec4(.09,.11,.10,1);return;}vec3 N=normalize(nr),L=normalize(vec3(.45,.78,-.48)),V=normalize(vec3(0.,.415,-.91));float d=dot(N,L)*.5+.5,t=smoothstep(.38,.66,d),rim=pow(1.-clamp(dot(N,V),0.,1.),3.);vec3 c=texture(tex,v).rgb;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.18);vec3 lit=c*(.60+.50*t)*vec3(1.04,1.0,.95)+vec3(.95,.97,.85)*rim*.22;col=vec4(pow(lit,vec3(.94)),1);}`;
 function shader(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('shader');gl.useProgram(prog);
 const pr=g.meshes[g.meshes.length-1].primitives[0];['POSITION','NORMAL','TEXCOORD_0','JOINTS_0','WEIGHTS_0'].forEach((key,i)=>{const k=pr.attributes[key],a=g.accessors[k],b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,ac(k),gl.STATIC_DRAW);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,[3,3,2,4,4][i],a.componentType,false,0,0)});
 const ix=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ac(pr.indices),gl.STATIC_DRAW);
 const img=g.images[g.images.length-1],bv=g.bufferViews[img.bufferView],bitmap=await createImageBitmap(new Blob([new Uint8Array(buf,bin+bv.byteOffset,bv.byteLength)],{type:img.mimeType}));const TEX=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,TEX);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);gl.generateMipmap(gl.TEXTURE_2D);
 const tc=document.createElement('canvas');tc.width=bitmap.width;tc.height=bitmap.height;const tx=tc.getContext('2d',{willReadFrequently:true});tx.drawImage(bitmap,0,0);const ORG=tx.getImageData(0,0,tc.width,tc.height);
 window.__gTint=hex=>{try{const r0=parseInt(hex.slice(1,3),16),g0=parseInt(hex.slice(3,5),16),b0=parseInt(hex.slice(5,7),16),D=new ImageData(new Uint8ClampedArray(ORG.data),ORG.width,ORG.height),a=D.data;
  for(let i=0;i<a.length;i+=4){const r=a[i],G=a[i+1],b=a[i+2];if(r>60&&r>G*1.7&&r>b*1.25&&b>G*.8){const L=(r+G+b)/3/ 95;a[i]=Math.min(255,r0*L);a[i+1]=Math.min(255,g0*L);a[i+2]=Math.min(255,b0*L)}}
  gl.bindTexture(gl.TEXTURE_2D,TEX);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,D);gl.generateMipmap(gl.TEXTURE_2D)}catch(e){console.warn('tint',e)}};gl.enable(gl.DEPTH_TEST);
 const sk=g.skins[g.skins.length-1],ib=ac(sk.inverseBindMatrices),uniform=gl.getUniformLocation(prog,'skin[0]'),az=gl.getUniformLocation(prog,'az'),OL=gl.getUniformLocation(prog,'ol'),mats=new Float32Array(16*16),anims={};
 for(const a of g.animations)anims[a.name]=a.channels.map(c=>{const s=a.samplers[c.sampler];return {i:c.target.node,k:c.target.path,t:ac(s.input),v:ac(s.output)}});
 function lerpChannel(a,b,u,rotation){
   if(!rotation)return a.map((value,i)=>value*(1-u)+b[i]*u);
   const sign=a.reduce((dot,value,i)=>dot+value*b[i],0)<0?-1:1;
   const q=a.map((value,i)=>value*(1-u)+b[i]*u*sign);
   const length=Math.hypot(...q)||1;
   return q.map(value=>value/length);
 }
 function samplePose(name,time){
   const nodes=g.nodes.map(node=>({...node}));
   for(const channel of anims[name]){
     const {i,k,t,v}=channel,d=k==='rotation'?4:3;
     let frame=0;
     while(frame+1<t.length&&t[frame+1]<=time)frame++;
     const next=Math.min(frame+1,t.length-1);
     const u=Math.max(0,Math.min(1,(time-t[frame])/(t[next]-t[frame]||1)));
     nodes[i][k]=lerpChannel(v.subarray(frame*d,frame*d+d),v.subarray(next*d,next*d+d),u,d===4);
   }
   return nodes;
 }
 return (name,time,yaw,style,blend=null,ex=null)=>{
 const nodes=samplePose(name,time);
 if(blend&&blend.weight>0){
   const other=samplePose(blend.name,blend.time);
   for(const i of sk.joints)for(const key of ['translation','rotation','scale']){
     const a=nodes[i][key],b=other[i][key];
     if(a&&b)nodes[i][key]=lerpChannel(a,b,blend.weight,key==='rotation');
   }
 }
 // Aim the right arm bones independently for forehand flicks and compact putts.
 function aimBone(m,direction){
   const len=Math.hypot(...direction),a=[m[4],m[5],m[6]],d=direction.map(v=>v/len);
   const dot=a.reduce((n,v,i)=>n+v*d[i],0);
   const q=[a[1]*d[2]-a[2]*d[1],a[2]*d[0]-a[0]*d[2],a[0]*d[1]-a[1]*d[0],1+dot];
   const norm=Math.hypot(...q);
   if(norm>.001){
     const rotated=mul(matrix(undefined,q.map(v=>v/norm)),m);
     rotated.set(m.subarray(12),12);
     return rotated;
   }
   return m;
 }
 const active=name==='Backhand'&&style!=='BH';
 const swing=Math.max(0,Math.min(1,(time-.56)/.70));
 const reach=swing*swing*(3-2*swing);
 const finish=Math.max(0,Math.min(1,(time-1.29)/.41));
 function visit(i,parent){
   const n=nodes[i],j=sk.joints.indexOf(i);
   let m=mul(parent,matrix(n.translation,n.rotation,n.scale));
   if(active){
     const forehand=style==='FH';
     if(n.name==='ArmR')m=aimBone(m,forehand?[-.18-.72*reach,-.88+.80*reach-.70*finish,.34-.17*reach]:[-.14-.63*reach,-.97+.65*reach-.38*finish,.15]);
     if(n.name==='ForearmR')m=aimBone(m,forehand?[.49-1.45*reach,.65-.61*reach-.56*finish,.48-.33*reach]:[-.30-.68*reach,.24-.06*reach-.40*finish,.23-.17*reach]);
     if(n.name==='HandR')m=mul(parent,matrix(n.translation,g.nodes[i].rotation,n.scale));
   }
   if(ex){
     if(ex.br&&n.name==='Chest')m=mul(m,matrix(undefined,[Math.sin(ex.br)*.018,0,Math.sin(ex.br*.5)*.01,1]));
     if(ex.up>0){const U={ArmR:[-.32,.94,.08],ForearmR:[-.12,.99,.05],ArmL:[.32,.94,.08],ForearmL:[.12,.99,.05]}[n.name];
       if(U){const a=[m[4],m[5],m[6]],w=Math.min(1,ex.up),d=a.map((v,k)=>v*(1-w)+U[k]*w);m=aimBone(m,d)}}
   }if(j>=0)mats.set(mul(m,ib.subarray(j*16,j*16+16)),j*16);for(const child of n.children||[])visit(child,m)}
 for(const root of g.scenes[0].nodes)visit(root,unit());gl.uniformMatrix4fv(uniform,false,mats);gl.uniform1f(az,yaw);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const N=g.accessors[pr.indices].count,CT=g.accessors[pr.indices].componentType;if(window.__noOutline){gl.uniform1f(OL,0);gl.disable(gl.CULL_FACE);gl.drawElements(gl.TRIANGLES,N,CT,0);return cn}gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.uniform1f(OL,.016);gl.drawElements(gl.TRIANGLES,N,CT,0);gl.cullFace(gl.BACK);gl.uniform1f(OL,0);gl.disable(gl.CULL_FACE);gl.drawElements(gl.TRIANGLES,N,CT,0);return cn}
}

/* --- TEST: model 3D zawodnika (golfer.glb od GPT) w grze --- */
(function(){
 const FR=new Map();let RUN=null,cv=null,lastK='',lastT=0,tint='',thr0=0;const RUNS={},TINT={},TF={};let ldF=0;
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,f)=>a+(b-a)*f;
 const toHex=c=>{try{if(/^#[0-9a-f]{6}$/i.test(c))return c;const m=String(c).match(/\d+/g);if(m&&m.length>=3)return '#'+m.slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('')}catch(e){}return null};
 loadGolfer().then(r=>{RUN=RUNS.m=r;TF.m=window.__gTint;window.__g3ok=1}).catch(e=>{console.warn('golfer',e);window.__g3err=String(e)});
 const loadF=()=>{if(ldF)return;ldF=1;loadGolfer('gpt/golfer-female.glb').then(r=>{RUNS.f=r;TF.f=window.__gTint;window.__g3f=1;lastK=''}).catch(e=>{console.warn('golfer f',e);window.__g3ferr=String(e)})};
 const old=window.__draw2v;window.__draw2vOld=old;
 window.__draw2v=function(x,c,P,hold,t,sn,cs,front){
  if(!RUN||window.__old3d)return old.apply(this,arguments);
  const gd=c&&c.g=='f'?'f':'m';if(gd=='f'&&!RUNS.f)loadF();RUN=RUNS[gd]||RUNS.m;const GK=RUNS[gd]?gd:'m';
  try{const PAL=(typeof SHIRT!='undefined'&&SHIRT)||['#2f7be5','#e0392e','#39b54a','#f2b01e','#8e44ad','#222b36'],sc=toHex(PAL[c.shirt|0]||PAL[0]);if(sc&&sc!==TINT[GK]&&TF[GK]){TINT[GK]=sc;TF[GK](sc);lastK='';FR.clear()}}catch(e){}
  const now=performance.now(),aiming=typeof drag!='undefined'&&drag&&!disc;if(P.idle||aiming||P.walk!=null)thr0=0;let anim='Backhand',T=.042,style=P.putt?'PUTT':(P.hd!=null&&P.hd<0?'FH':'BH'),ex={br:P.idle?t*2.2:0,up:0},blend=null;
  let yaw=(style==='FH'?Math.PI*.64:Math.PI*.49)-P.A;
  if(P.walk!=null){anim='Walk';T=.042+(((P.walk/(4*Math.PI))%1)+1)%1*.999;yaw=-P.A;style='BH';ex.br=0}
  else if(aiming){const p=cl(Math.hypot(drag.sx-drag.x,drag.sy-drag.y)/110,0,1);T=P.putt?.042+p*.6:.042+p*.96}
  else if(!P.idle){if(!thr0)thr0=now;const e=(now-thr0)/1000;if(e<1.4){T=P.putt?(e<.3?lerp(.64,1.15,e/.3):lerp(1.15,1.6,cl((e-.3)/.6,0,1))):(e<.15?lerp(1.0,1.25,e/.15):lerp(1.25,1.70,cl((e-.15)/.8,0,1)));ex.br=0}}
  {const pa=window.__pa?(now-window.__pa)/1000:9;if(pa<1.3&&P.walk==null){style='PUTT';anim='Backhand';T=pa<.3?lerp(.64,1.15,pa/.3):lerp(1.15,1.6,cl((pa-.3)/.6,0,1));ex.br=0;yaw=Math.PI*.49-P.A}}
  if(window.__pst&&P.idle&&P.walk==null&&!(window.__pa&&now-window.__pa<1300)){style='PUTT';T=.042}
  if(P.cel){ex.up=P.cel=='up'?1:P.cel=='fist'?.55:0;T=.042;yaw=Math.PI}
  if(window.__avlog){(window.__avl=window.__avl||[]).push([+P.A.toFixed(2),P.walk==null?null:+P.walk.toFixed(1),P.cel||null,P.idle,anim,+T.toFixed(2),+yaw.toFixed(2),ex.up]);if(window.__avl.length>20000)window.__avl.shift()}
  if(ex.br)ex.br=Math.round((ex.br%12.566)/12.566*16)/16*12.566;
  const LIVE=!P.idle&&!window.__avQuant,qT=LIVE?.004:(anim=='Walk'?.05:.04),qY=LIVE?.01:(P.idle?.09:.12);
  const S=56,k=GK+anim+style+(Math.round(T/qT)*qT).toFixed(3)+(Math.round(yaw/qY)*qY).toFixed(2)+ex.up+(ex.br?ex.br.toFixed(2):'');
  if(k!==lastK){const hit=FR.get(k);if(hit){cv=hit;lastK=k}else if(LIVE||now-lastT>45){const src=RUN(anim,T,yaw,style,blend,ex);let c2=!LIVE&&FR.size<60?document.createElement('canvas'):null;
    if(c2){c2.width=src.width;c2.height=src.height;c2.getContext('2d').drawImage(src,0,0);FR.set(k,c2);cv=c2}else cv=src;lastK=k;lastT=now}}
  if(cv)x.drawImage(cv,-S*.54,-S*.88,S*1.08,S*1.08);else return old.apply(this,arguments)};
})();
