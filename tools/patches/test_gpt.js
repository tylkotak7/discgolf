/* TEST GPT: pole 'Na miedzy' z obrazkow GPT + drzewa 3D (pien + korony) */
(function(){try{
const MW=1,MH=1;
// Anchors are trunk bases on the 500 × 750 course reference. Dimensions are metres.
const firstHoleTrees = [
  // x, y, trunk radius, canopy radius across/down the fairway, bottom/top, lateral lean
  [229,566,.16,2.12,1.48,2.25,6.3,-.28], [244,495,.16,2.08,1.52,2.3,6.2,-.08],
  [209,413,.29,4.45,2.35,3.1,10.1,.05], [259,333,.21,3.46,2.04,2.9,9.3,-.32],
  [283,244,.21,3.34,1.95,2.75,8.2,-.20],
  [73,577,.20,2.05,1.4,2,6,-.15], [77,502,.18,2.18,1.5,1.9,5.9,-.12],
  [76,424,.21,2.3,1.5,2.2,6.2,0], [79,348,.20,2.2,1.5,2.0,6,-.1],
  [83,250,.20,2.25,1.6,2.1,7,-.1], [88,138,.18,2.2,1.45,2,7,-.2],
  [470,389,.32,4.2,2.2,2.3,10.4,-.35],[455,114,.26,3.6,2.1,2.5,8.6,.1],
  [444,710,.3,4.3,2.4,2.5,9.4,.3]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x/500,y:y/750,r,rx,ry,lo,hi,lean}));
const secondHoleTrees=[
 [331,112,.12,1.4,1.05,1.7,5.2,-.05],[342,306,.19,2.08,1.55,2.1,6.6,-.08],
 [338,521,.27,3.55,2.2,2.6,8.4,-.15],[339,626,.28,3.55,2.28,2.67,8.7,-.08],
 
 [175,298,.16,2.8,1.7,3.05,11,-.23,"birch"],[186,392,.34,5.0,2.4,1.92,8.7,-.35,"oak"],
 [255,353,.22,3.28,1.95,2.9,13.1,.04,"pine"],
 [149,561,.23,3.25,2.1,2.2,8.1,-.18],[130,465,.15,2.0,1.4,1.7,6.4,0],[128,197,.17,1.79,1.4,1.9,6.3,0],[453,512,.25,3.1,2,2.4,8.3,-.12],
 [452,310,.25,3.5,2.1,2.4,9.2,-.32],[451,162,.25,3.7,2.2,2.5,8.3,-.32]
,
 /* dosadzone 29.11 */ [291,176,.18,2.4,1.6,2.2,7,0]
].map(([x,y,r,rx,ry,lo,hi,lean,species])=>({x:x*MW/500,y:y*MH/750,r,rx,ry,lo,hi,lean,species}));
const streamTrees=[
 [108,126,.23,3.75,2.15,2.7,9.6,.16],[119,313,.34,4.6,2.75,3.0,11.1,.13],
 [323,427,.19,2.7,1.65,2.5,10,.13],[265,467,.14,1.92,1.25,1.9,5.9,-.13],
 [390,88,.22,2.55,1.8,2.3,10,.1],[447,330,.23,3.8,2.6,2.1,9.8,.1],
 [448,479,.28,3.7,2.4,2.1,8.4,-.25],[418,684,.22,3.3,2.1,2.1,9.9,.22],
 [20,497,.20,2.55,1.6,2.1,7.5,-.17],
 /* dosadzone 29.11 */ [344,293,.17,1.9,1.4,.9,10,0],[291,141,0.14,1.92,1.25,1.9,5.9,-.13],[231,240,0.16,2.21,1.44,2.2,6.8,-.13],[105,420,0.11,1.54,1.00,1.5,4.7,-.13],[302,540,0.14,1.92,1.25,1.9,5.9,-.13],[219,405,0.13,1.73,1.13,1.7,5.3,-.13],[209,461,0.13,1.73,1.13,1.7,5.3,-.13]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x*MW/500,y:y*MH/750,r,rx,ry,lo,hi,lean}));

const channel=[
 [350,-4,17],[350,52,14],[346,101,13],[334,147,15],[323,184,16],
 [308,221,14],[284,261,15],[269,292,14],[241,323,15],[208,348,15],
 [176,379,15],[153,410,15],[147,444,14],[155,469,13],[165,492,14],
 [181,520,14],[195,550,15],[191,580,16],[170,606,15],[132,627,13],
 [101,630,13],[56,634,12],[-8,638,14]
];
const bridges=[
 {x:325,y:182,angle:.20,halfLength:28,halfWidth:7},
 {x:195,y:551,angle:-.26,halfLength:39,halfWidth:7},
 // The road also passes above the stream near the tee.
 {x:128,y:629,angle:1.23,halfLength:22,halfWidth:18}
];

const discRadius=.105;
const treeProfiles={
 birch:{trunk:[.14,-.04,.13],branches:[[-.67,-.17,.22,.13],[.53,.13,.28,.11]],
   crowns:[[-.35,-.12,.61,.51,.70,.37],[.38,.10,.42,.38,.62,.27],[.06,0,.79,.38,.58,.21]]},
 oak:{trunk:[-.09,.06,.17],branches:[[-.78,-.08,.13,.22],[.77,.18,.16,.22]],
   crowns:[[-.51,-.12,.40,.55,.83,.33],[.49,.10,.41,.54,.80,.32],[0,-.22,.70,.54,.74,.27]]},
 pine:{trunk:[.03,0,.50],branches:[[-.59,-.05,.24,.13],[.59,.04,.38,.10]],
   crowns:[[0,0,.30,.94,.90,.25],[0,-.08,.58,.71,.72,.28],[0,-.16,.83,.43,.50,.17]]}
};

function firstTreeHit(a,b){
 let best=null;
 for(const tree of courseTrees){
   const {x,y,r,rx,ry,lo,hi,lean,species}=tree;
   const profile=treeProfiles[species];
   const reach=rx*1.18+Math.abs(lean)+discRadius;
   if(Math.min(a.x,b.x)>x+reach||Math.max(a.x,b.x)<x-reach)continue;
   const height=hi-lo;
   function volume(kind,cx,cy,cz,sx,sy,sz){
     const px=(a.x-cx)/sx,py=(a.y-cy)/sy,pz=(a.z-cz)/sz;
     const vx=(b.x-a.x)/sx,vy=(b.y-a.y)/sy,vz=(b.z-a.z)/sz;
     const A=vx*vx+vy*vy+vz*vz,B=px*vx+py*vy+pz*vz,C=px*px+py*py+pz*pz-1;
     const det=B*B-A*C;
     if(A<1e-12||det<0||C<-.00001)return;
     const t=(-B-Math.sqrt(det))/A;
     if(t<0||t>1||(best&&t>=best.t))return;
     const hit={x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t};
     best={t,kind,tree,hit};
   }
   function taperedTrunk(){
     const tilt=profile?.trunk||[lean*.52,0,.10];
     const points=[[x,y,0],[x+tilt[0]*.52,y+tilt[1]*.52,lo*.53],[x+tilt[0],y+tilt[1],lo+height*tilt[2]]];
     for(let i=1;i<points.length;i++){
       const start=points[i-1],end=points[i],span=end[2]-start[2];
       const taper=r*(i===1?1:.79)+discRadius;
       const px=a.x-start[0]-(a.z-start[2])*(end[0]-start[0])/span;
       const py=a.y-start[1]-(a.z-start[2])*(end[1]-start[1])/span;
       const vx=b.x-a.x-(b.z-a.z)*(end[0]-start[0])/span;
       const vy=b.y-a.y-(b.z-a.z)*(end[1]-start[1])/span;
       const A=vx*vx+vy*vy,B=px*vx+py*vy,C=px*px+py*py-taper*taper,disc=B*B-A*C;
       const dz=b.z-a.z;
       if(Math.abs(dz)<1e-9&&(a.z<start[2]||a.z>end[2]))continue;
       if(disc<0||(A<1e-12&&C>0))continue;
       const za=dz?(start[2]-a.z)/dz:-Infinity,zb=dz?(end[2]-a.z)/dz:Infinity;
       const enter=Math.max(0,Math.min(za,zb),A<1e-12?-Infinity:(-B-Math.sqrt(disc))/A);
       const exit=Math.min(1,Math.max(za,zb),A<1e-12?Infinity:(-B+Math.sqrt(disc))/A);
       if(enter>exit||(best&&enter>=best.t))continue;
       const hit={x:a.x+(b.x-a.x)*enter,y:a.y+(b.y-a.y)*enter,z:a.z+dz*enter};
       best={t:enter,kind:'trunk',tree,hit};
     }
   }
   taperedTrunk();
   if(profile){
     for(const [tx,ty,level,width] of profile.branches){
       for(let i=1;i<=6;i++){
         const progress=i/6,branch=r*(.53-.24*progress)+discRadius;
         volume('crown',x+tx*rx*progress,y+ty*ry*progress,lo*.68+(lo*.32+height*level)*progress,branch+rx*width*.35,branch,.32+height*.035);
       }
     }
   }
   const clusters=tree.cl||profile?.crowns||[[0,0,.56,.75,1,.47],[-.57,-.21,.43,.43,.69,.36],[.57,.04,.47,.43,.68,.36]];
   for(const [tx,ty,level,width,depth,tall] of clusters){
     volume('crown',x+lean+tx*rx,y+ty*ry,lo+height*level,rx*width+discRadius,ry*depth+discRadius,height*tall);
   }
 }
 return best;
}

const forestTrees=[
 [159,14,0.22,2.40,1.68,2.4,7.3,0],[229,42,0.22,2.20,1.54,2.3,6.9,0],[328,42,0.22,2.40,1.68,2.4,7.3,0],[371,42,0.13,1.36,0.95,2.6,8.2,0],[90,98,0.13,1.53,1.07,2.6,8.2,0],[136,168,0.17,1.76,1.32,0.9,9.8,0],[61,156,0.30,3.20,2.24,2.7,9.0,0],[20,83,0.22,2.40,1.68,2.4,7.3,0],[100,234,0.30,3.00,2.10,2.6,8.6,0],[37,259,0.13,1.53,1.07,2.6,8.2,0],[277,193,0.22,2.20,1.54,2.3,6.9,0],[364,190,0.22,2.60,1.82,2.5,7.8,0],[421,125,0.22,2.80,1.96,2.5,8.2,0],[458,134,0.13,1.70,1.19,2.6,8.2,0],[483,195,0.22,2.20,1.54,2.3,6.9,0],[299,273,0.22,2.40,1.68,2.4,7.3,0],[266,312,0.13,1.36,0.95,2.6,8.2,0],[374,322,0.22,2.60,1.82,2.5,7.8,0],[425,325,0.13,1.53,1.07,2.6,8.2,0],[488,293,0.17,1.76,1.32,0.9,9.8,0],[202,344,0.22,2.20,1.54,2.3,6.9,0],[231,366,0.17,1.44,1.08,0.9,8.5,0],[182,391,0.17,1.44,1.08,0.9,8.5,0],[202,449,0.17,1.60,1.20,0.9,9.1,0],[276,413,0.22,2.20,1.54,2.3,6.9,0],[371,396,0.22,1.80,1.26,2.1,6.1,0],[342,447,0.17,1.44,1.08,0.9,8.5,0],[295,486,0.13,1.36,0.95,2.6,8.2,0],[378,498,0.17,1.76,1.32,0.9,9.8,0],[46,352,0.30,3.60,2.52,2.9,9.8,0],[49,442,0.30,3.20,2.24,2.7,9.0,0],[12,400,0.22,2.20,1.54,2.3,6.9,0],[442,420,0.22,2.80,1.96,2.5,8.2,0],[481,400,0.22,2.40,1.68,2.4,7.3,0],[264,525,0.17,1.60,1.20,0.9,9.1,0],[310,559,0.17,1.76,1.32,0.9,9.8,0],[342,593,0.17,1.60,1.20,0.9,9.1,0],[285,613,0.17,1.28,0.96,0.9,7.9,0],[331,635,0.13,1.36,0.95,2.6,8.2,0],[258,654,0.22,1.55,1.10,2.6,6.8,0],[422,657,0.17,1.60,1.20,0.9,9.1,0],[383,730,0.13,1.87,1.31,2.6,8.2,0],[435,703,0.22,2.40,1.68,2.4,7.3,0],[447,574,0.30,3.20,2.24,2.7,9.0,0],[488,605,0.17,1.60,1.20,0.9,9.1,0],[479,654,0.22,2.20,1.54,2.3,6.9,0],[442,488,0.17,1.76,1.32,0.9,9.8,0],[103,571,0.22,2.80,1.96,2.5,8.2,0],[34,618,0.30,3.40,2.38,2.8,9.4,0],[98,649,0.22,2.60,1.82,2.5,7.8,0],[171,657,0.22,2.60,1.82,2.5,7.8,0],[38,698,0.13,1.36,0.95,2.6,8.2,0],[7,659,0.22,2.00,1.40,2.2,6.5,0],[59,522,0.30,3.00,2.10,2.6,8.6,0],[471,78,0.22,2.80,1.96,2.5,8.2,0],[20,20,0.22,2.40,1.68,2.4,7.3,0],[7,151,0.22,2.00,1.40,2.2,6.5,0]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x/500,y:y/750,r,rx,ry,lo,hi,lean}));
const pondTrees=[
 [195,225,0.22,2.60,1.82,2.5,7.8,0],[107,281,0.17,1.92,1.44,0.9,10.4,0],[42,142,0.22,2.80,1.96,2.5,8.2,0],[88,226,0.30,3.60,2.52,2.9,9.8,0],[40,337,0.13,1.53,1.07,2.6,8.2,0],[103,364,0.30,3.60,2.52,2.9,9.8,0],[200,355,0.17,1.44,1.08,0.9,8.5,0],[213,420,0.22,2.32,1.62,2.5,8.2,0],[195,455,0.22,1.92,1.34,2.3,6.9,0],[178,520,0.22,2.80,1.96,2.5,8.2,0],[68,442,0.17,1.76,1.32,0.9,9.8,0],[40,498,0.13,1.53,1.07,2.6,8.2,0],[87,532,0.17,1.92,1.44,0.9,10.4,0],[44,601,0.30,3.20,2.24,2.7,9.0,0],[81,718,0.30,4.00,2.80,3.0,10.7,0],[143,679,0.17,1.28,0.96,0.9,7.9,0],[316,244,0.22,2.80,1.96,2.5,8.2,0],[351,188,0.22,2.20,1.54,2.3,6.9,0],[391,195,0.13,1.70,1.19,2.6,8.2,0],[442,249,0.17,1.76,1.32,0.9,9.8,0],[481,200,0.17,1.60,1.20,0.9,9.1,0],[293,308,0.17,1.60,1.20,0.9,9.1,0],[388,273,0.13,1.53,1.07,2.6,8.2,0],[374,278,0.22,2.00,1.40,2.2,6.5,0],[289,378,0.22,1.92,1.34,2.3,6.9,0],[283,428,0.22,1.92,1.34,2.3,6.9,0],[321,464,0.22,2.00,1.40,2.2,6.5,0],[305,542,0.22,2.40,1.68,2.4,7.3,0],[417,410,0.17,1.76,1.32,0.9,9.8,0],[458,430,0.13,1.70,1.19,2.6,8.2,0],[420,471,0.22,2.80,1.96,2.5,8.2,0],[469,488,0.22,2.80,1.96,2.5,8.2,0],[371,542,0.22,2.40,1.68,2.4,7.3,0],[337,630,0.17,1.44,1.08,0.9,8.5,0],[400,693,0.30,3.00,2.10,2.6,8.6,0],[359,728,0.17,1.60,1.20,0.9,9.1,0],[457,635,0.13,1.70,1.19,2.6,8.2,0],[425,586,0.22,2.80,1.96,2.5,8.2,0],[449,732,0.13,1.53,1.07,2.6,8.2,0],[483,674,0.22,2.40,1.68,2.4,7.3,0]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x/500,y:y/750,r,rx,ry,lo,hi,lean}));
const szosaTrees=[
 [172,63,0.22,2.40,1.68,2.4,7.3,0],[238,88,0.22,2.60,1.82,2.5,7.8,0],[157,104,0.17,1.60,1.20,0.9,9.1,0],[277,137,0.22,2.00,1.40,2.2,6.5,0],[190,168,0.30,3.00,2.10,2.6,8.6,0],[142,205,0.22,2.40,1.68,2.4,7.3,0],[166,220,0.17,1.60,1.20,0.9,9.1,0],[325,68,0.30,3.40,2.38,2.8,9.4,0],[378,20,0.22,2.40,1.68,2.4,7.3,0],[322,126,0.22,1.80,1.26,2.1,6.1,0],[420,117,0.22,2.40,1.68,2.4,7.3,0],[481,71,0.13,1.70,1.19,2.6,8.2,0],[481,129,0.13,1.53,1.07,2.6,8.2,0],[391,173,0.22,2.60,1.82,2.5,7.8,0],[420,146,0.22,2.40,1.68,2.4,7.3,0],[449,190,0.17,1.76,1.32,0.9,9.8,0],[481,176,0.22,2.20,1.54,2.3,6.9,0],[349,227,0.30,3.20,2.24,2.7,9.0,0],[386,234,0.22,2.40,1.68,2.4,7.3,0],[425,205,0.22,2.40,1.68,2.4,7.3,0],[469,220,0.22,2.20,1.54,2.3,6.9,0],[393,303,0.22,2.40,1.68,2.4,7.3,0],[430,320,0.22,2.40,1.68,2.4,7.3,0],[481,308,0.22,2.20,1.54,2.3,6.9,0],[361,347,0.22,2.40,1.68,2.4,7.3,0],[374,386,0.17,1.60,1.20,0.9,9.1,0],[215,366,0.30,4.00,2.80,3.0,10.7,0],[259,305,0.22,2.80,1.96,2.5,8.2,0],[288,337,0.17,1.44,1.08,0.9,8.5,0],[288,391,0.22,2.20,1.54,2.3,6.9,0],[242,415,0.22,2.40,1.68,2.4,7.3,0],[266,459,0.22,2.20,1.54,2.3,6.9,0],[288,508,0.13,1.70,1.19,2.6,8.2,0],[281,598,0.22,1.92,1.34,2.4,7.3,0],[351,518,0.22,2.20,1.54,2.3,6.9,0],[378,537,0.17,1.44,1.08,0.9,8.5,0],[437,620,0.13,1.70,1.19,2.6,8.2,0],[425,649,0.22,2.20,1.54,2.3,6.9,0],[469,605,0.22,2.40,1.68,2.4,7.3,0],[454,688,0.22,2.20,1.54,2.3,6.9,0],[422,718,0.13,1.53,1.07,2.6,8.2,0],[479,664,0.22,2.20,1.54,2.3,6.9,0],[469,728,0.13,1.70,1.19,2.6,8.2,0],[88,303,0.22,2.40,1.68,2.4,7.3,0],[112,542,0.13,1.53,1.07,2.6,8.2,0],[146,659,0.22,2.80,1.96,2.5,8.2,0],[146,723,0.22,2.40,1.68,2.4,7.3,0],[85,576,0.22,2.20,1.54,2.3,6.9,0],[98,469,0.17,1.76,1.32,0.9,9.8,0]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x/500,y:y/750,r,rx,ry,lo,hi,lean}));
const alejaTrees=[
 [195,234,0.13,1.16,0.81,2.6,8.2,0],[278,242,0.13,1.05,0.74,2.6,8.2,0],[100,171,0.22,2.40,1.68,2.4,7.3,0],[54,205,0.22,2.60,1.82,2.5,7.8,0],[300,46,0.22,2.40,1.68,2.4,7.3,0],[322,68,0.22,2.80,1.96,2.5,8.2,0],[322,154,0.22,2.20,1.54,2.3,6.9,0],[308,217,0.13,0.95,0.66,2.6,8.2,0],[405,137,0.22,2.80,1.96,2.5,8.2,0],[430,29,0.22,2.40,1.68,2.4,7.3,0],[439,166,0.17,1.76,1.32,0.9,9.8,0],[481,112,0.22,2.20,1.54,2.3,6.9,0],[214,298,0.13,0.95,0.66,2.6,8.2,0],[283,364,0.13,0.95,0.66,2.6,8.2,0],[197,419,0.13,0.95,0.66,2.6,8.2,0],[168,442,0.13,0.84,0.59,2.6,8.2,0],[228,486,0.13,0.84,0.59,2.6,8.2,0],[297,447,0.13,0.95,0.66,2.6,8.2,0],[325,376,0.13,0.84,0.59,2.6,8.2,0],[105,420,0.17,1.92,1.44,0.9,10.4,0],[73,317,0.22,2.40,1.68,2.4,7.3,0],[304,320,0.13,0.95,0.66,2.6,8.2,0],[288,378,0.13,0.84,0.59,2.6,8.2,0],[315,466,0.13,0.84,0.59,2.6,8.2,0],[371,391,0.22,2.40,1.68,2.4,7.3,0],[400,420,0.17,1.60,1.20,0.9,9.1,0],[430,342,0.22,2.60,1.82,2.5,7.8,0],[459,273,0.17,1.76,1.32,0.9,9.8,0],[481,342,0.22,2.20,1.54,2.3,6.9,0],[439,439,0.22,2.40,1.68,2.4,7.3,0],[107,562,0.22,2.80,1.96,2.5,8.2,0],[208,579,0.13,0.95,0.66,2.6,8.2,0],[181,593,0.13,0.84,0.59,2.6,8.2,0],[298,542,0.13,0.95,0.66,2.6,8.2,0],[112,708,0.13,1.05,0.74,2.6,8.2,0],[49,659,0.22,2.40,1.68,2.4,7.3,0],[78,737,0.17,1.76,1.32,0.9,9.8,0],[146,476,0.13,0.84,0.59,2.6,8.2,0],[100,518,0.13,0.95,0.66,2.6,8.2,0],[317,527,0.13,0.84,0.59,2.6,8.2,0],[352,518,0.13,0.95,0.66,2.6,8.2,0],[288,496,0.13,0.84,0.59,2.6,8.2,0],[391,532,0.17,1.76,1.32,0.9,9.8,0],[410,625,0.22,2.80,1.96,2.5,8.2,0],[378,654,0.22,2.60,1.82,2.5,7.8,0],[352,728,0.30,3.20,2.24,2.7,9.0,0],[439,684,0.22,2.80,1.96,2.5,8.2,0],[469,615,0.17,1.76,1.32,0.9,9.8,0],[474,728,0.22,2.40,1.68,2.4,7.3,0],[439,518,0.22,2.40,1.68,2.4,7.3,0],[29,488,0.22,2.40,1.68,2.4,7.3,0],[39,708,0.22,2.40,1.68,2.4,7.3,0],[29,342,0.17,1.76,1.32,0.9,9.8,0],[68,273,0.22,2.40,1.68,2.4,7.3,0],[29,415,0.22,2.40,1.68,2.4,7.3,0]
].map(([x,y,r,rx,ry,lo,hi,lean])=>({x:x/500,y:y/750,r,rx,ry,lo,hi,lean}));
/* wysokości dopasowane do perspektywy obrazków (29.11) */
[[forestTrees,.5],[pondTrees,.5],[szosaTrees,.55],[alejaTrees,.5]].forEach(([A,k])=>A.forEach(t=>{const kk=(A===alejaTrees&&t.r<=.131)?.65:k;t.lo*=kk;t.hi*=kk}));
/* korony dopasowane do obrazka (29.11): idx:[pieńX,pieńY,koronaX,koronaY,promX,promY] w px obrazka 1024x1536 */
function applyFit(A,F,shrink){const sx=1024/41,sy=1536/70,K=(1.42/.19)/(360/1024);
 A.forEach((t,i)=>{const f=F[i];if(!f){if(shrink){t.rx*=shrink;t.ry*=shrink}return}const[bx,by,cx,cy,rxi,ryi]=f,R=rxi/sx,ryg=R*.55*sy,zc=(by-cy)/K,zh=Math.max(.5,(ryi-ryg)/K),lo=Math.max(.4,zc-zh),hi=zc+zh;
  Object.assign(t,{x:bx/1024,y:by/1536,rx:R,ry:R*.55,lo,hi,lean:0,species:undefined,cl:[[(cx-bx)/sx/R,0,(zc-lo)/(hi-lo),1,1,zh/(hi-lo)]]})})}
applyFit(firstHoleTrees,{0:[468,1165,460,1075,70,65],1:[495,1005,495,930,65,60],2:[425,840,430,700,125,100],3:[525,680,515,560,95,85],4:[575,490,575,390,90,70]});
applyFit(szosaTrees,{0:[345,125,355,80,45,40],1:[485,175,480,130,50,45],2:[320,205,325,165,35,45],3:[565,280,565,240,35,35],4:[390,345,385,290,50,50],5:[288,415,290,375,40,40],6:[340,450,345,410,35,45],7:[665,140,665,75,70,55],9:[655,258,655,225,30,30],17:[712,460,700,385,70,60],
 26:[440,745,450,600,105,100],27:[532,622,530,555,55,55],28:[582,712,575,660,30,40],29:[590,800,590,760,45,45],30:[490,845,480,790,40,45],31:[512,965,510,925,35,35],32:[545,1055,548,1000,40,40],33:[530,1250,515,1185,45,40],34:[715,1045,715,1000,45,40]},.85);
/* dołki 8–11: drzewa wprost z pomiaru obrazka [pieńX,pieńY,koronaX,koronaY,promX,promY] */
const fromFit=L=>L.map(f=>{const t={r:Math.min(.3,.12+f[4]/400)};applyFit([t],{0:f});return t});
const T8=fromFit([[175, 95, 170, 40, 45, 45], [270, 195, 268, 120, 40, 45], [112, 245, 115, 140, 75, 65], [220, 250, 222, 190, 35, 55], [337, 270, 340, 185, 45, 45], [437, 285, 440, 225, 30, 32], [372, 175, 370, 120, 30, 50], [165, 305, 165, 245, 35, 40], [230, 388, 228, 300, 50, 45], [465, 395, 470, 330, 38, 60], [440, 500, 440, 445, 35, 50], [105, 425, 100, 345, 55, 50], [175, 495, 175, 420, 50, 65], [267, 528, 265, 450, 38, 45], [100, 540, 95, 480, 60, 50], [210, 645, 210, 565, 45, 75], [95, 660, 100, 600, 65, 50], [372, 720, 370, 645, 58, 48], [20, 450, 20, 390, 30, 50], [93, 870, 95, 815, 50, 45], [182, 928, 180, 860, 70, 60], [30, 880, 25, 820, 25, 50], [270, 960, 272, 915, 28, 40], [285, 1100, 285, 1060, 35, 45], [348, 1165, 350, 1120, 35, 40], [680, 45, 680, 15, 40, 30], [768, 85, 768, 40, 35, 40], [682, 280, 680, 225, 30, 32], [705, 450, 705, 390, 35, 45], [765, 495, 765, 420, 45, 45], [885, 510, 885, 430, 65, 55], [975, 520, 975, 460, 50, 50], [582, 515, 580, 460, 38, 40], [665, 550, 665, 505, 28, 40], [708, 610, 708, 550, 40, 45], [580, 640, 575, 570, 55, 50], [850, 580, 850, 540, 50, 40], [930, 670, 930, 610, 60, 50], [800, 745, 800, 650, 50, 48], [715, 745, 715, 665, 45, 55], [960, 740, 960, 700, 40, 40], [645, 880, 650, 830, 40, 45], [545, 1030, 545, 985, 35, 40], [770, 1080, 770, 1020, 45, 55], [617, 1215, 617, 1165, 35, 45], [878, 1050, 875, 920, 35, 80], [865, 1230, 870, 1120, 60, 70], [865, 1410, 860, 1310, 50, 55], [960, 1450, 960, 1380, 50, 60], [980, 1000, 980, 900, 40, 70], [960, 1250, 965, 1180, 50, 60], [930, 830, 930, 790, 40, 40]]),T9=fromFit([[445, 100, 445, 45, 45, 45], [398, 205, 395, 135, 45, 55], [275, 190, 275, 110, 55, 55], [450, 300, 450, 240, 50, 45], [493, 372, 490, 315, 30, 50], [285, 330, 280, 245, 55, 55], [360, 428, 360, 375, 32, 35], [157, 385, 155, 315, 45, 45], [265, 492, 265, 425, 42, 45], [322, 548, 318, 470, 45, 50], [205, 425, 205, 370, 30, 40], [310, 625, 315, 580, 28, 40], [240, 705, 235, 620, 65, 65], [158, 190, 155, 120, 55, 60], [60, 170, 55, 110, 50, 55], [50, 310, 50, 240, 50, 55], [40, 500, 40, 430, 45, 55], [100, 580, 100, 520, 45, 50], [170, 480, 170, 420, 40, 45], [110, 700, 110, 640, 50, 50], [30, 640, 30, 580, 40, 50], [722, 85, 722, 40, 40, 40], [737, 190, 735, 125, 48, 50], [667, 315, 665, 265, 35, 38], [707, 375, 707, 310, 35, 40], [812, 490, 812, 415, 48, 65], [812, 600, 805, 545, 40, 55], [627, 640, 627, 570, 55, 55], [647, 715, 647, 650, 42, 50], [552, 745, 552, 705, 22, 35], [747, 730, 745, 650, 52, 62], [805, 120, 805, 60, 40, 50], [880, 100, 880, 60, 55, 55], [840, 280, 850, 200, 55, 60], [930, 260, 930, 190, 55, 60], [870, 390, 870, 320, 50, 55], [960, 420, 950, 350, 55, 55], [900, 550, 900, 480, 55, 55], [980, 560, 990, 500, 40, 55], [860, 680, 850, 610, 55, 55], [960, 700, 960, 640, 50, 55], [350, 978, 350, 910, 40, 55], [240, 1010, 240, 945, 40, 45], [305, 1035, 305, 985, 30, 40], [355, 1110, 355, 1060, 35, 45], [172, 1080, 172, 1010, 35, 50], [172, 1190, 170, 1120, 40, 55], [170, 1335, 165, 1260, 60, 60], [280, 1345, 280, 1300, 30, 45], [230, 1440, 228, 1360, 55, 55], [120, 1495, 120, 1420, 45, 55], [145, 895, 140, 830, 45, 55], [40, 880, 40, 820, 40, 55], [60, 1060, 60, 1000, 45, 50], [30, 1200, 30, 1130, 40, 55], [50, 1330, 50, 1260, 45, 55], [40, 1470, 40, 1400, 45, 55], [160, 800, 160, 760, 45, 40], [250, 820, 250, 770, 40, 40], [584, 926, 580, 870, 40, 45], [672, 978, 670, 905, 45, 50], [537, 963, 535, 915, 30, 40], [572, 1068, 572, 1025, 30, 45], [632, 1048, 630, 985, 35, 45], [757, 1073, 755, 990, 55, 60], [762, 853, 760, 805, 35, 45], [637, 1303, 635, 1245, 35, 40], [850, 850, 850, 800, 50, 50], [960, 820, 960, 760, 50, 55], [880, 950, 880, 900, 45, 50], [960, 1000, 960, 930, 50, 55], [850, 1100, 850, 1040, 40, 55], [810, 1140, 810, 1100, 30, 40], [950, 1180, 950, 1110, 45, 55], [850, 1240, 850, 1190, 40, 45], [920, 1300, 920, 1240, 50, 55], [780, 1380, 780, 1310, 60, 60], [880, 1440, 880, 1380, 50, 55], [980, 1420, 985, 1360, 40, 55], [970, 1520, 970, 1460, 40, 50]]),T10=fromFit([[387, 410, 385, 355, 35, 50], [462, 585, 460, 525, 38, 45], [172, 165, 170, 95, 40, 55], [110, 215, 110, 170, 45, 45], [145, 295, 150, 240, 40, 55], [40, 280, 40, 200, 40, 55], [50, 470, 50, 400, 45, 60], [115, 480, 110, 430, 45, 50], [150, 580, 150, 520, 45, 55], [110, 640, 110, 560, 40, 55], [50, 620, 50, 560, 40, 50], [170, 745, 170, 690, 40, 55], [60, 730, 60, 680, 40, 50], [75, 120, 80, 70, 45, 50], [160, 40, 160, 10, 45, 30], [632, 215, 630, 145, 60, 60], [657, 350, 657, 300, 28, 35], [702, 455, 700, 390, 55, 55], [749, 440, 745, 360, 60, 70], [755, 605, 755, 540, 40, 50], [592, 700, 590, 635, 50, 50], [737, 755, 737, 690, 45, 50], [627, 600, 627, 570, 25, 30], [577, 120, 575, 65, 40, 50], [700, 90, 700, 30, 50, 50], [750, 160, 750, 110, 50, 55], [850, 60, 850, 20, 50, 40], [830, 180, 830, 130, 45, 55], [860, 370, 860, 290, 55, 60], [950, 170, 950, 110, 55, 55], [960, 280, 960, 220, 50, 55], [985, 390, 985, 330, 35, 50], [905, 465, 905, 400, 35, 55], [810, 450, 815, 400, 30, 45], [870, 550, 870, 480, 40, 55], [960, 520, 960, 460, 50, 55], [850, 650, 840, 580, 55, 55], [920, 630, 920, 580, 35, 50], [990, 700, 990, 640, 35, 55], [850, 750, 850, 700, 50, 50], [437, 925, 437, 870, 35, 40], [288, 1003, 288, 950, 32, 40], [300, 1115, 300, 1060, 40, 40], [275, 1210, 278, 1160, 55, 45], [300, 1300, 300, 1255, 32, 40], [272, 1380, 270, 1330, 40, 45], [288, 1475, 288, 1420, 30, 40], [235, 1145, 235, 1080, 28, 55], [170, 840, 170, 800, 55, 45], [100, 900, 100, 850, 45, 50], [175, 950, 175, 890, 45, 55], [40, 1000, 40, 950, 40, 45], [100, 1020, 100, 970, 45, 45], [40, 1100, 40, 1040, 40, 55], [150, 1130, 150, 1080, 45, 50], [100, 1200, 100, 1150, 45, 50], [170, 1280, 170, 1220, 45, 55], [100, 1330, 100, 1270, 45, 55], [40, 1300, 40, 1240, 35, 50], [160, 1450, 160, 1390, 40, 55], [40, 1470, 40, 1400, 45, 55], [684, 938, 680, 880, 35, 50], [697, 1028, 695, 985, 35, 40], [664, 1218, 664, 1180, 28, 32], [669, 1373, 669, 1340, 28, 35], [712, 1498, 708, 1420, 65, 55], [822, 1498, 820, 1420, 65, 55], [782, 983, 780, 910, 60, 60], [810, 900, 810, 830, 60, 55], [880, 940, 880, 890, 30, 45], [860, 1030, 860, 990, 40, 45], [885, 1170, 880, 1100, 55, 55], [960, 1000, 960, 950, 40, 50], [960, 1120, 960, 1060, 40, 55], [920, 1260, 920, 1200, 45, 55], [970, 1250, 980, 1200, 35, 50], [900, 1350, 900, 1290, 40, 55], [985, 1380, 985, 1330, 35, 50], [940, 1460, 940, 1400, 45, 55], [990, 1500, 990, 1450, 30, 45]]),T11=fromFit([[330, 280, 330, 215, 50, 42], [482, 322, 475, 255, 45, 50], [350, 360, 350, 320, 32, 35], [335, 478, 335, 405, 45, 45], [447, 498, 447, 430, 40, 45], [213, 480, 212, 395, 35, 50], [300, 560, 300, 510, 48, 45], [340, 685, 340, 595, 48, 50], [415, 758, 415, 700, 35, 45], [280, 770, 275, 700, 38, 45], [210, 600, 210, 545, 35, 55], [105, 590, 105, 500, 60, 60], [100, 700, 100, 630, 60, 55], [30, 560, 30, 500, 35, 55], [90, 430, 90, 360, 55, 60], [40, 330, 40, 270, 40, 55], [125, 350, 130, 300, 55, 45], [160, 250, 160, 200, 30, 50], [100, 210, 100, 170, 40, 45], [60, 140, 60, 60, 50, 60], [160, 120, 160, 60, 40, 60], [300, 40, 310, 10, 40, 30], [30, 730, 30, 690, 30, 45], [150, 740, 150, 710, 40, 40], [617, 195, 610, 130, 45, 55], [687, 245, 682, 185, 30, 55], [757, 300, 757, 245, 35, 45], [682, 445, 675, 365, 60, 60], [792, 450, 790, 370, 60, 60], [852, 300, 848, 230, 45, 55], [842, 540, 840, 480, 48, 50], [924, 615, 920, 520, 70, 70], [867, 720, 867, 660, 40, 55], [637, 780, 637, 715, 62, 55], [940, 140, 945, 80, 50, 60], [980, 300, 985, 240, 35, 55], [935, 420, 930, 370, 40, 50], [990, 440, 990, 380, 30, 55], [990, 620, 990, 580, 30, 45], [930, 740, 930, 700, 40, 40], [780, 60, 780, 30, 35, 30], [860, 80, 860, 40, 40, 40], [458, 948, 458, 895, 30, 40], [387, 1040, 385, 985, 30, 45], [320, 1073, 320, 1010, 30, 45], [493, 1073, 490, 1015, 30, 40], [455, 1148, 455, 1100, 32, 40], [272, 1218, 270, 1165, 35, 40], [365, 1298, 365, 1240, 30, 40], [405, 1383, 405, 1330, 35, 45], [232, 1378, 232, 1310, 38, 45], [160, 1503, 160, 1430, 38, 50], [225, 1028, 220, 965, 45, 50], [212, 1170, 225, 1090, 70, 60], [210, 938, 205, 880, 40, 50], [100, 830, 100, 800, 40, 40], [130, 900, 130, 850, 45, 50], [45, 960, 45, 890, 40, 55], [50, 1040, 45, 990, 40, 50], [100, 1130, 100, 1080, 45, 50], [30, 1220, 30, 1170, 30, 55], [95, 1270, 95, 1210, 40, 50], [160, 1270, 160, 1220, 35, 55], [110, 1420, 110, 1360, 50, 55], [40, 1360, 40, 1310, 35, 55], [687, 983, 685, 915, 45, 50], [677, 1183, 675, 1140, 28, 35], [800, 920, 800, 860, 40, 60], [880, 960, 880, 900, 45, 55], [970, 920, 970, 860, 45, 55], [910, 840, 910, 800, 35, 45], [860, 1050, 860, 1000, 45, 45], [930, 1050, 930, 1000, 40, 50], [790, 1160, 790, 1100, 40, 55], [860, 1130, 860, 1080, 45, 50], [985, 1130, 985, 1080, 35, 55], [800, 1260, 800, 1210, 40, 50], [920, 1240, 920, 1190, 45, 45], [860, 1290, 860, 1240, 45, 45], [790, 1390, 800, 1330, 45, 55], [930, 1350, 930, 1300, 45, 50], [880, 1440, 880, 1380, 40, 50], [960, 1450, 960, 1400, 40, 50]]);
let courseTrees=[],G3IN=false;
/* --- przeliczenia: jednostki GPT (41 x 70) <-> nasz swiat (W x H) --- */
const GU=41,GV=70,toU=(x,y,z)=>({x:x*GU/W,y:y*GV/H,z}),fromU=p=>[p.x*W/GU,p.y*H/GV];
const ZK=.19; /* altNow (px) -> metry */
const IMGS={};
const loadImg=src=>{if(IMGS[src])return IMGS[src];const im=new Image();im.decoding='async';im.src=src;IMGS[src]=im;return im};
const toGU=a=>a.map(t=>Object.assign({},t,{x:t.x*GU,y:t.y*GV}));
const DEF=[
 {name:'Na miedzy',pad:1,tee:{x:22,y:61.6},cup:{x:24.3,y:8.85},par:3,img:'gpt/miedza.webp',trees:firstHoleTrees},
 {name:'Przy drodze',pad:1,tee:{x:19.8,y:63.1},cup:{x:15.6,y:7.65},par:3,distance:108,img:'gpt/droga.webp?v=2',trees:secondHoleTrees,outLeft:8.4},
 {name:'Leśny korytarz',tee:{x:18.98,y:67.3},cup:{x:21.14,y:7.75},par:4,distance:121,img:'gpt/las.webp',trees:forestTrees},
 {name:'Przy stawie',tee:{x:20.42,y:64.03},cup:{x:20.22,y:12.30},par:3,distance:58,img:'gpt/staw.webp',trees:pondTrees,pond:[655,98,225,62]},
 {name:'Nad potokiem',pad:1,tee:{x:20,y:64.1},cup:{x:19.6,y:9.45},par:4,distance:132,img:'gpt/potok.webp?v=3',trees:streamTrees,stream:true},
 {name:'Przy szosie',tee:{x:24.82,y:65.62},cup:{x:16.30,y:8.11},par:4,distance:146,img:'gpt/szosa.webp',trees:szosaTrees,pond:[985,915,150,265]},
 {name:'Brzozowa aleja',tee:{x:20.22,y:64.03},cup:{x:20.34,y:12.76},par:3,distance:68,img:'gpt/aleja.webp',trees:alejaTrees,brook:[[800, -20, 13], [795, 60, 13], [780, 150, 14], [760, 300, 14], [765, 420, 14], [790, 480, 14], [830, 560, 13], [860, 640, 12], [872, 700, 10]]},
 {name:'Między stawami',tee:{x:26.63,y:66.08},cup:{x:25.02,y:9.75},par:4,distance:116,img:'gpt/mz8.webp',trees:T8,ponds:[[890,190,118,190],[805,845,42,75]]},
 {name:'Przez mostek',tee:{x:20.42,y:64.71},cup:{x:24.02,y:9.11},par:3,distance:90,img:'gpt/mz9.webp',trees:T9,brooks:[[[205,1292,13],[300,1272,13],[380,1254,13],[452,1238,13]],[[515,1210,13],[602,1170,13],[712,1145,13],[795,1118,13]]]},
 {name:'Przy polnej drodze',tee:{x:20.42,y:64.03},cup:{x:15.38,y:9.11},par:3,distance:91,img:'gpt/mz10.webp',trees:T10,ponds:[[272,480,108,165]]},
 {name:'Pod szosą',tee:{x:20.82,y:65.62},cup:{x:16.22,y:8.89},par:4,distance:134,img:'gpt/mz11.webp',trees:T11},
];
function inBridge(x,y){for(const b of bridges){const dx=x-b.x,dy=y-b.y,c=Math.cos(b.angle),s=Math.sin(b.angle);if(Math.abs(dx*c+dy*s)<=b.halfLength&&Math.abs(-dx*s+dy*c)<=b.halfWidth)return true}return false}
function mk(d){
 const tee=[d.tee.x*W/GU,d.tee.y*H/GV],b=[d.cup.x*W/GU,d.cup.y*H/GV],Lpx=Math.hypot(b[0]-tee[0],b[1]-tee[1]);
 const mU=Math.hypot(d.cup.x-d.tee.x,d.cup.y-d.tee.y),metres=d.distance||mU;
 const ux=(b[0]-tee[0])/Lpx,uy=(b[1]-tee[1])/Lpx;
 const h={name:d.name,g3:1,img:d.img,par:d.par,tee,b,M:metres/Lpx,trees:[],_col:[],water:[],rivers:[],roads:[],mead:[],extra:[],deco:[],rf:[],md:[],
  path:[tee.slice(),b.slice()],pf:[0,1],cw:90,cwf:()=>90,L:Lpx,
  rel:(u,lat)=>[tee[0]+ux*u-uy*lat,tee[1]+uy*u+ux*lat],
  lat:p=>(p[0]-tee[0])*(-uy)+(p[1]-tee[1])*ux,
  along:p=>(p[0]-tee[0])*ux+(p[1]-tee[1])*uy,
  g3trees:toGU(d.trees),pad:d.pad};
 if(d.outLeft){const xo=d.outLeft*W/GU;h.obF=(x,y)=>x<xo;h.obX=xo}
 if(d.ponds)for(const[px,py,rx,ry]of d.ponds){const wx=px*W/1024,wy=py*H/1536,wr=rx*W/1024,wh=ry*H/1536;h.water.push([wx-wr,wy-wh,2*wr,2*wh])}
 if(d.brooks)for(const B of d.brooks)for(let i=1;i<B.length;i++){const[x0,y0,r0]=B[i-1],[x1,y1,r1]=B[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/14));for(let k=0;k<=n;k++){const f=k/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,r=r0+(r1-r0)*f;h.water.push([(x-r)*W/1024,(y-r)*H/1536,2*r*W/1024,2*r*H/1536])}}
 if(d.pond){const[px,py,rx,ry]=d.pond,wx=px*W/1024,wy=py*H/1536,wr=rx*W/1024,wh=ry*H/1536;h.water.push([wx-wr,wy-wh,2*wr,2*wh])}
 if(d.brook){for(let i=1;i<d.brook.length;i++){const[x0,y0,r0]=d.brook[i-1],[x1,y1,r1]=d.brook[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/14));for(let k=0;k<n;k++){const f=k/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,r=r0+(r1-r0)*f,wx=x*W/1024,wy=y*H/1536,rx=r*W/1024,ry=r*H/1536;h.water.push([wx-rx,wy-ry,2*rx,2*ry])}}}
 if(d.stream){
  for(let i=1;i<channel.length;i++){const[x0,y0,r0]=channel[i-1],[x1,y1,r1]=channel[i],n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/7));
   for(let k=0;k<n;k++){const f=k/n,x=x0+(x1-x0)*f,y=y0+(y1-y0)*f,r=(r0+(r1-r0)*f)*.95;if(inBridge(x,y))continue;
    const wx=x*W/500,wy=y*H/750,rx=r*W/500,ry=r*H/750;h.water.push([wx-rx,wy-ry,2*rx,2*ry])}}
 }
 if(h.water.length){const WL=h.water;Object.defineProperty(h,'water',{get:()=>G3IN?WL:[],set:()=>{},configurable:true})}
 return h}
const GPTH=DEF.map(mk);window.GPTH=GPTH;
GPTH.forEach(h=>loadImg(h.img));

/* --- tlo dolka z obrazka --- */
const _b3=build3;build3=function(h,wn){if(!h||!h.img)return _b3.apply(this,arguments);const im=loadImg(h.img),c=document.createElement('canvas');c.width=W*2;c.height=H*2;const x=c.getContext('2d');x.imageSmoothingQuality='high';
 if(im.complete&&im.naturalWidth)x.drawImage(im,0,0,c.width,c.height);else{x.fillStyle='#3d5a2c';x.fillRect(0,0,c.width,c.height)}
 if(h.pad){const sx=c.width/W,sy=c.height/H,pw=17*sx,ph=25*sy,cx=h.tee[0]*sx,cy=h.tee[1]*sy+ph*.18;x.save();
  x.fillStyle='rgba(10,25,10,.35)';x.beginPath();x.roundRect(cx-pw/2+3,cy-ph/2+4,pw,ph,4);x.fill();
  const gr=x.createLinearGradient(cx-pw/2,0,cx+pw/2,0);gr.addColorStop(0,'#5f9a45');gr.addColorStop(.5,'#74b155');gr.addColorStop(1,'#5a9342');
  x.fillStyle=gr;x.strokeStyle='rgba(225,235,200,.75)';x.lineWidth=2.2;x.beginPath();x.roundRect(cx-pw/2,cy-ph/2,pw,ph,4);x.fill();x.stroke();
  x.globalAlpha=.18;x.fillStyle='#fff';for(let i=1;i<6;i++)x.fillRect(cx-pw/2+3,cy-ph/2+i*ph/6,pw-6,1.2);x.restore()}
 try{c._atm=typeof ATM!='undefined'?ATM:null}catch(e){}h._imgc=c;return c};
const _ens=ensureBG;ensureBG=function(h,cb){if(h&&h.img){const im=loadImg(h.img);if(!(im.complete&&im.naturalWidth)){try{$('ld').style.display='flex'}catch(e){}im.addEventListener('load',()=>{try{$('ld').style.display='none'}catch(e){}ensureBG(h,cb)},{once:true});return false}}return _ens.apply(this,arguments)};
if(typeof window.__prebuild=='function'){const _pb=window.__prebuild;window.__prebuild=function(h){if(h&&h.img)return;return _pb.apply(this,arguments)}}
if(typeof window.__b3a=='function'){const _ba=window.__b3a;window.__b3a=function(h){if(h&&h.img)return Promise.resolve(build3(h,false));return _ba.apply(this,arguments)}}
const _w3=water3;water3=function(h){if(h&&h.img)return;return _w3.apply(this,arguments)};


/* --- reakcja drzewa: dzwiek, trzesienie korony (wycinek obrazka), wiory kory --- */
function snd(k){try{if(typeof SND!='undefined'&&!SND.on)return;const c=aud();if(!c)return;const t=c.currentTime,out=(typeof SND!='undefined'&&SND.m)||c.destination;
 const nz=(dur,type,f,q,vol,at)=>{const n=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),a=n.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,k=='crown'?1.2:3);const s=c.createBufferSource();s.buffer=n;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+dur);s.connect(fl);fl.connect(g);g.connect(out);s.start(t+at)};
 if(k=='trunk'){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(62,t+.16);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g);g.connect(out);o.start(t);o.stop(t+.25);nz(.05,'bandpass',1800,1.2,.5,0);nz(.35,'bandpass',3200,.8,.12,.04)}
 else{nz(.55,'bandpass',2600,.6,.35,0);nz(.4,'highpass',5200,.5,.18,.06);nz(.3,'bandpass',900,.9,.15,.02)}}catch(e){}}
const SHK=[];window.__SHK=SHK;window.__shake=(...a)=>shake(...a);
function shake(t,d,sp,kind){try{const h=holes[hi],src=h&&h._imgc;if(!src)return;const cu={x:t.x+(t.lean||0),y:t.y-(t.lo+t.hi)*.47},[cx,cy]=fromU(cu);
 const R=Math.max(t.rx,(t.hi-t.lo)*.42),rw=R*W/GU*1.08,rh=R*H/GV*1.08,P=document.createElement('canvas');P.width=P.height=128;const x=P.getContext('2d');
 x.drawImage(src,(cx-rw)*src.width/W,(cy-rh)*src.height/H,rw*2*src.width/W,rh*2*src.height/H,0,0,128,128);x.globalCompositeOperation='destination-in';
 const gr=x.createRadialGradient(64,64,22,64,64,64);gr.addColorStop(0,'#fff');gr.addColorStop(.55,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);
 const dx=Math.sin(d.a),dy=-Math.cos(d.a),f=Math.max(1.1,Math.min(kind=='crown'?5.2:2.4,sp*.9));
 SHK.push({P,cx,cy,rw,rh,dx,dy,f:f*.55,t0:performance.now(),k:kind});window.__SHKn=(window.__SHKn||0)+1;
 if(kind=='crown'){for(let i=0;i<10;i++)try{FX.push({k:'leaf',x:cx+(Math.random()-.5)*rw,y:cy+(Math.random()-.5)*rh*.6,z:12+Math.random()*14,vx:dx*(.3+Math.random()*.6)+(Math.random()-.5)*.6,vy:dy*.3+(Math.random()-.5)*.4,vz:-.05,rot:Math.random()*6,vr:(Math.random()-.5)*.5,r:1.4+Math.random(),life:120+Math.random()*80,m:0,c:['#6fa043','#8fbf5a','#c9a227','#4f7f2d'][i%4]})}catch(e){}}
 }catch(e){console.warn('shake',e)}}
function chips(x,y,a){try{for(let i=0;i<6;i++){const q=a+(Math.random()-.5)*1.6,v=.5+Math.random()*1.1;PART.push({k:'puff',x,y,vx:Math.sin(q)*v,vy:-Math.cos(q)*v-.3,z:0,life:22+Math.random()*14,r:Math.random()*7,c:['#6b4a2b','#8a6a44','#a88b62'][i%3]})}}catch(e){}}
const _dp=drawParts;drawParts=function(){try{const now=performance.now();for(let i=SHK.length-1;i>=0;i--){const s=SHK[i],age=(now-s.t0)/1000;if(age>1.2){SHK.splice(i,1);continue}
 const k=Math.sin(age*23)*Math.exp(-4.2*age)*s.f;g.drawImage(s.P,s.cx-s.rw+k*s.dx*1.15,s.cy-s.rh+k*s.dy*.6,s.rw*2,s.rh*2)}}catch(e){}return _dp.apply(this,arguments)};

/* --- wysokosc dysku przy spadaniu z drzewa --- */
const _an=altNow;altNow=function(d){if(d&&d.fall){const F=d.fall;if(F.done)return 2;const t=F.k/60,z=Math.max(0,F.z0+F.vz*t-4.905*t*t);return Math.max(2,z/ZK)}return _an.apply(this,arguments)};
/* --- dysk chowa sie pod koronami (jak drawCrownOverlap u GPT) --- */
const CRC=new Map();
function crownOf(h,t){let c=CRC.get(t);if(c)return c;const src=h._imgc;if(!src)return null;const cu={x:t.x+(t.lean||0),y:t.y-(t.lo+t.hi)*.47},[cx,cy]=fromU(cu),[tx,ty]=fromU({x:t.x,y:t.y});
 const R=Math.max(t.rx,(t.hi-t.lo)*.42),rw=R*W/GU*1.05,rh=R*H/GV*1.05,P=document.createElement('canvas');P.width=P.height=96;const x=P.getContext('2d');
 x.drawImage(src,(cx-rw)*src.width/W,(cy-rh)*src.height/H,rw*2*src.width/W,rh*2*src.height/H,0,0,96,96);x.globalCompositeOperation='destination-in';
 const gr=x.createRadialGradient(48,48,18,48,48,48);gr.addColorStop(0,'#fff');gr.addColorStop(.6,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,96,96);
 c={P,cx,cy,rw,rh,ty};CRC.set(t,c);return c}
const DSC=.8,_da0=discAt3;discAt3=function(x,y,al,col,fly){g.save();g.translate(x,y);g.scale(DSC,DSC);g.translate(-x,-y);try{return _da0.call(this,x,y,al/DSC,col,fly)}finally{g.restore()}};
const _da3=discAt3;discAt3=function(x,y,al,col,fly){const r=_da3.apply(this,arguments);try{const h=holes[hi];if(!fly||!h||!h.g3||!h._imgc)return r;
 const rk=(typeof RK!='undefined'?RK:.42),yv=y-al*(1+rk),zm=al*ZK;
 for(const t of h.g3trees){if(zm>t.hi)continue;const c=crownOf(h,t);if(!c||y>=c.ty-1)continue;const ex=(x-c.cx)/c.rw,ey=(yv-c.cy)/c.rh;if(ex*ex+ey*ey>1.05)continue;
  g.save();g.beginPath();g.rect(x-7,yv-7,14,14);g.clip();g.drawImage(c.P,c.cx-c.rw,c.cy-c.rh,c.rw*2,c.rh*2);g.restore()}}catch(e){}return r};
if(typeof _dA3!='undefined'){}
window.__g3dbg=(x0,y0,z0,x1,y1,z1)=>{courseTrees=holes[hi].g3trees;return firstTreeHit(toU(x0,y0,z0),toU(x1,y1,z1))};
/* --- drzewa 3D w locie --- */
let G3B=0;function g3wrap(_st0){const _st=function(){G3IN=true;try{return _st0.apply(this,arguments)}finally{G3IN=false}};const W3=function(){if(G3B)return _st0.apply(this,arguments);G3B=1;try{return g3body.apply(this,[_st])}finally{G3B=0}};W3.__g3=1;return W3}
function g3body(_st){const d=disc,h=holes[hi];
 if(d&&d.fall&&!d.fall.done){const F=d.fall,K=KSf();F.k++;const t=F.k/60,z=F.z0+F.vz*t-4.905*t*t;F.hv*=.96;d.x+=Math.sin(d.a)*F.hv;d.y-=Math.cos(d.a)*F.hv;
  try{d.trail.push([d.x,d.y,altNow(d)])}catch(e){}
  if(z<=0||F.k>180){F.done=1;d.v=F.tr?Math.max(.5*K*1.01,F.hv*.5):.5*K*1.005;d.v0=Math.max(d.v0,d.v*1.01)}return}
 if(!d||!h||!h.g3||d.g3drop||d.tom)return _st.apply(this,arguments);
 const a=toU(d.x,d.y,altNow(d)*ZK);_st.apply(this,arguments);if(disc!==d)return;
 if(d.v<.02*KSf()&&!d.rol)return;const bU=toU(d.x,d.y,altNow(d)*ZK);courseTrees=h.g3trees;const hit=firstTreeHit(a,bU);if(!hit)return;
 const K=KSf(),[hx,hy]=fromU(hit.hit);
 const t=hit.tree,sp=d.v/K;
 const rol=d.rol&&!d.rol.done;if(rol){d.rol.done=true;d.rol.alt=0}
 try{const HL=(window.__HITS=window.__HITS||[]);HL.push([hi,hit.kind,hx,hy,hit.hit.z]);if(HL.length>300)HL.shift()}catch(e){}
 if(hit.kind==='trunk'){const nx0=hit.hit.x-t.x,ny0=hit.hit.y-t.y,nn=Math.hypot(nx0,ny0)||1,nx=nx0/nn,ny=ny0/nn,vx=Math.sin(d.a),vy=-Math.cos(d.a),dp=vx*nx+vy*ny,rx=vx-2*dp*nx,ry=vy-2*dp*ny;
  d.a=Math.atan2(rx,-ry);d.k=(d.k||0)+1;d.v=Math.max(.55,Math.min(1.8,.6+sp*.16*(1-.7*Math.abs(dp))))*K;const off=((t.r||.2)+.12)*W/GU+1.5;d.x=t.x*W/GU+nx*Math.max(off,Math.hypot(hx-t.x*W/GU,hy-t.y*H/GV)+1);d.y=t.y*H/GV+ny*Math.max(off,Math.hypot(hx-t.x*W/GU,hy-t.y*H/GV)+1);d.g3drop=d.k>2?1:0;
  if(rol){d.v=.0001;d.v0=1;try{sfx.tree&&sfx.tree()}catch(e){}}else d.fall={z0:Math.max(.3,hit.hit.z),vz:Math.max(.15,Math.min(.72,sp*.25)),k:0,hv:d.v*.55,tr:1};
  window.__cause='🌲 odbicie od pnia';pill('🌲 Odbicie od pnia');snd('trunk');shake(t,d,sp,'trunk');chips(hx,hy,d.a)}
 else{const j=(Math.random()-.5)*.9;d.x=hx;d.y=hy;d.a+=j;d.v=Math.max(.5*K*1.02,Math.min(d.v*.1,1.1*K));d.g3drop=1;
  if(rol){d.v=.0001;d.v0=1}else d.fall={z0:Math.max(.3,hit.hit.z),vz:-1.1,k:0,hv:Math.min(d.v*.08+.05,.35)*K,tr:0};
  window.__cause=sp>3?'🍃 wpadł w gałęzie':'🍃 musnął gałęzie';pill('🍃 Dysk spadł z gałęzi');snd('crown');shake(t,d,sp,'crown');try{treeHit(hx,hy)}catch(e){}}
 try{SV.trees++;if(SV.trees>=25)unlock('trees')}catch(e){}}
step=g3wrap(step);const g3ensure=()=>{if(!step.__g3)step=g3wrap(step)};setTimeout(g3ensure,0);setInterval(g3ensure,1000);


/* --- start / koniec rundy: bez rekordow i bez rankingu online --- */
if(!window.__GPT_REL){
const _sg=start;start=function(){if(layout=='gpt')holes=GPTH;const r=_sg.apply(this,arguments);g3ensure();return r};
const _fg=finish;finish=function(){if(layout!='gpt')return _fg.apply(this,arguments);const KS=['dg_topz','dg_topgpt'],keep=KS.map(k=>{try{return localStorage.getItem(k)}catch(e){return null}});
 const r=_fg.apply(this,arguments);KS.forEach((k,i)=>{try{if(keep[i]==null)localStorage.removeItem(k);else localStorage.setItem(k,keep[i])}catch(e){}});
 try{const E=$('end');E.querySelectorAll('*').forEach(n=>{if(n.childNodes.length==1&&n.firstChild.nodeType==3&&n.firstChild.nodeValue.indexOf('Złotów DiscGolfPark')>=0)n.firstChild.nodeValue=n.firstChild.nodeValue.replace('Złotów DiscGolfPark','Na miedzy · TEST')});
  const er=$('er');if(er)er.insertAdjacentHTML('afterbegin','<div style="background:#5a3a12;color:#ffd35a;border-radius:10px;padding:6px 10px;margin:0 0 8px;font:800 12px system-ui">🧪 Test grafiki GPT – runda nie liczy się do rekordów</div>')}catch(e){}return r};
try{const _so=sendOnline;sendOnline=function(){if(layout=='gpt')return;return _so.apply(this,arguments)}}catch(e){}

/* --- kafelek pola --- */
CARDS.push({k:'gpt',n:'Na miedzy · TEST',d:'11 dołków · grafika GPT · drzewa 3D',hl:()=>GPTH,bp:'50% 55%'});
}else{
 /* WYDANIE: osobne pole „Nowe Międzybłocie” (layout mznew) z własnymi rekordami i rankingiem */
 const _sr=start;start=function(){if(layout=='mznew')holes=GPTH;const r=_sr.apply(this,arguments);try{if(!step.__g3)step=g3wrap(step)}catch(e){}return r};
 const ci=CARDS.findIndex(c=>c.k=='miedzy');CARDS.splice(ci<0?CARDS.length:ci+1,0,{k:'mznew',n:'Nowe Międzybłocie',d:'11 dołków · nowa grafika · drzewa 3D',hl:()=>GPTH,bp:'50% 55%'});
 const thumb=()=>{try{const i=CARDS.findIndex(c=>c.k=='mznew'),el=document.querySelector('#cards [data-ci="'+i+'"] .th');if(el&&el.dataset.mz!='1'){el.dataset.mz='1';el.style.backgroundImage='url(gpt/miedza.webp)';el.style.backgroundSize='cover';el.style.backgroundPosition='50% 38%'}}catch(e){}};
 const _rc2=renderCards;renderCards=function(){const r=_rc2.apply(this,arguments);thumb();return r};
 try{renderCards()}catch(e){}setInterval(thumb,1500);window.__GPTok=1;
}
try{renderCards()}catch(e){console.warn('GPT cards',e)}
window.__GPTok=1;
}catch(e){console.warn('TEST GPT',e)}})();
