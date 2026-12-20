import * as T from 'three';
import {Reflector} from './vendor/addons/objects/Reflector.js';
import {meshBox,cylinder,tube,plantDetailed} from './finishes.js?v=23';
const mirrors=[];
export function updateMirrors(camera,mode){let nearest=null,dist=18;for(const o of mirrors){o.visible=false;const d=camera.position.distanceTo(o.position);if(mode==='walk'&&d<dist&&camera.position.z>o.position.z){nearest=o;dist=d;}}if(nearest)nearest.visible=true;}
export function fittedMirror(g,x,y,z){const o=new Reflector(new T.PlaneGeometry(2.12,3.2),{color:0xd2d8dd,textureWidth:512,textureHeight:512,clipBias:.003});const render=o.onBeforeRender;let f=0;o.onBeforeRender=function(...a){if(f++%4===0)render.apply(this,a);};o.position.set(x,y,z);g.add(o);mirrors.push(o);o.visible=false;}
export function finishInterior(g,r,y,m,mode='all'){
 const [name,x1,z1,x2,z2,type]=r,w=x2-x1,d=z2-z1,cx=(x1+x2)/2,cz=(z1+z2)/2;
 if(['porch','garden','stairs','tank','terrace'].includes(type))return;
 const b=(x,yy,z,ww,hh,dd,mat=m.trim)=>meshBox(g,x,y+yy,z,ww,hh,dd,mat);
 const ceilingY=name==='Double-height lounge'?23.78:y<0?10.78:11.52;
 if(mode!=='decor'&&!(y<0&&name==='Gym')){
 // Finish the underside independently from the floor above.
 b(cx,ceilingY,cz,w+.1,.08,d+.1,m.trim);
 for(const zz of [z1+.42,z2-.42]){b(cx,ceilingY-.18,zz,w-.8,.28,.48);b(cx,ceilingY-.34,zz,w-.9,.065,.55);}
 for(const xx of [x1+.42,x2-.42]){b(xx,ceilingY-.18,cz,.48,.28,d-.8);b(xx,ceilingY-.34,cz,.55,.065,d-.9);}
 // Recessed downlights with dark baffles rather than luminous ceiling boxes.
 for(const xx of [x1+1.6,x2-1.6])for(const zz of [z1+1.6,z2-1.6]){cylinder(g,xx,y+ceilingY-.07,zz,.17,.17,.035,m.dark);cylinder(g,xx,y+ceilingY-.094,zz,.105,.105,.018,m.glow);}
 }if(mode==='shell')return;
 if(['living','bed','dining'].includes(type)){
  // Small framed art, veneered panels and linen accessories.
  const backZ=type==='bed'?cz-3.9:z1+.3;
  if(type==='bed'){b(cx,4.15,backZ,Math.min(w-2,11),8.3,.16,m.wood);for(let i=-Math.floor(Math.min(w-2,11)/1.44);i<=Math.floor(Math.min(w-2,11)/1.44);i++)b(cx+i*.72,4.3,backZ+.1,.024,8.1,.035,m.brass);}
  // Folded fabric on the bed with a softly draped edge.
  if(type==='bed'){const geo=new T.PlaneGeometry(Math.min(6.4,w-2.5),2.1,36,18),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),v=p.getY(i);p.setZ(i,.045*Math.sin(x*7+v*3)+.018*Math.cos(v*13));}geo.computeVertexNormals();const cloth=new T.Mesh(geo,m.blue);cloth.rotation.x=-Math.PI/2;cloth.position.set(cx,y+1.92,cz+2.2);cloth.castShadow=true;g.add(cloth);}
 }
 if(type==='bath'){
  const sx=x1+1.3,sz=z1+1.3;
  // Stone splashback, recessed mirror and warm perimeter lighting.
  b(sx,4.6,z1+.30,3,7.9,.06,m.tile);
  b(sx,4.7,z1+.37,2.7,3.65,.08,m.brass);
  const mirror=new Reflector(new T.PlaneGeometry(2.48,3.4),{color:0xd2d8dd,textureWidth:512,textureHeight:512,clipBias:.003});const reflect=mirror.onBeforeRender;let reflectionFrame=0;mirror.onBeforeRender=function(...args){if(reflectionFrame++%4===0)reflect.apply(this,args);};mirror.position.set(sx,y+4.7,z1+.44);g.add(mirror);mirrors.push(mirror);mirror.visible=false;
  for(const xx of [sx-1.38,sx+1.38])b(xx,4.7,z1+.44,.035,3.55,.035,m.glow);
  for(let z=z1+.7;z<z2-.3;z+=2)b(x2-.28,4,z,.025,7.7,.017,m.blue);
  for(const yy of [2,4,6,8])b(x2-.27,yy,cz,.025,.015,d-.4,m.blue);
  // Towel rail, folded towels, soap dispenser and drain.
  tube(g,[[sx+2,y+3.8,z1+.3],[sx+2,y+3.8,z1+.65],[sx+3.6,y+3.8,z1+.65],[sx+3.6,y+3.8,z1+.3]],.045,m.chrome);
  b(sx+2.8,3.1,z1+.66,1.15,1.5,.1,m.bed);for(let j=0;j<3;j++)b(sx+2.8,2.55+j*.09,z1+.725,1.12,.022,.015,m.blue);
  cylinder(g,sx-.8,y+2.82,sz,.12,.13,.55,m.ceramic);b(sx-.8,3.15,sz,.25,.05,.08,m.brass);
  for(let j=0;j<3;j++)b(sx+.7,2.62+j*.14,sz+.35,.65,.12,.8,m.bed);
 }
 if(type==='kitchen'){
  b(cx,4.15,z1+.25,w-.7,1.95,.06,m.tile);
  for(let x=x1+.5;x<x2-.5;x+=2)b(x,4.15,z1+.29,.012,1.9,.012,m.blue);
  for(let z=z1+1;z<z2-1;z+=2)b(x1+.29,4.15,z,.012,1.9,.012,m.blue);
  for(let i=0;i<3;i++)cylinder(g,x1+3+i*.5,y+3.5,z1+1,.18,.18,.7,m.ceramic);
 }
}
export function refineFacade(exterior,land,m){
 function archTrim(cx,z,base,width,height,rot=0){const a=new T.Group();a.position.set(cx,base,z);a.rotation.y=rot;exterior.add(a);const rad=width/2,shoulder=height-rad;
  const profile=(radius,depth,mat)=>{const pts=[[-radius,0,depth],[-radius,shoulder,depth]];for(let i=0;i<=64;i++){const t=Math.PI-i*Math.PI/64;pts.push([Math.cos(t)*radius,shoulder+Math.sin(t)*radius,depth]);}pts.push([radius,0,depth]);tube(a,pts,.075,mat);};
  profile(rad+.25,.1,m.trim);profile(rad+.46,.05,m.trim);profile(rad-.22,.07,m.dark);
  const inner=rad*.48,pts=[];for(let i=0;i<=48;i++){const t=i/48*Math.PI;pts.push([Math.cos(t)*inner,shoulder+Math.sin(t)*inner,.11]);}tube(a,pts,.07,m.dark);
  for(const angle of [Math.PI/4,Math.PI/2,Math.PI*.75])tube(a,[[Math.cos(angle)*inner,shoulder+Math.sin(angle)*inner,.1],[Math.cos(angle)*rad,shoulder+Math.sin(angle)*rad,.1]],.055,m.dark);
  // Fill the corners of rectangular plan openings around the arch.
  for(const sign of [-1,1]){const shape=new T.Shape();shape.moveTo(sign*rad,shoulder);shape.lineTo(sign*rad,height+.2);shape.lineTo(0,height+.2);shape.lineTo(0,height);for(let i=0;i<=32;i++){const t=Math.PI/2+(sign<0?1:-1)*i/32*Math.PI/2;shape.lineTo(Math.cos(t)*rad,shoulder+Math.sin(t)*rad);}shape.closePath();const panel=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.22,bevelEnabled:false}),m.wall);a.add(panel);panel.castShadow=panel.receiveShadow=true;}
  meshBox(a,0,-.08,.1,width+.75,.23,.55,m.trim);
 }
 archTrim(13,63.52,17.333333,12,21.25);archTrim(40.95,38,4,10,36.5,Math.PI/2);
 // Dark recessed reveals, projecting sills and contrasting moulded frames.
 function frame(x,y,z,w,h,rot=0){const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;exterior.add(a);for(const xx of [-w/2-.15,w/2+.15]){meshBox(a,xx,h/2,0,.26,h+.5,.28,m.trim);meshBox(a,xx*.91,h/2,.04,.08,h+.08,.14,m.dark);}for(const yy of [-.15,h+.15])meshBox(a,0,yy,0,w+.55,.26,.28,m.trim);meshBox(a,0,-.34,.14,w+.85,.19,.75,m.trim);}
 frame(26,6,60.35,4,7);frame(34,6,60.35,4,7);frame(34.5,18.25,63.35,5,8);
 for(const y of [6,18.25,30.5]){frame(4.2,y,16,8,8,-Math.PI/2);frame(4.2,y,32,8,8,-Math.PI/2);}
 // Cornice shadow lines and a lower curved eave profile at the slate edge.
 // A continuous stone planting bed with mixed-height foliage.
 meshBox(land,26.5,.5,69.1,21,.65,2.25,m.stone);for(let i=0;i<15;i++){const x=16.7+i*1.38;plantDetailed(land,x,.55,69.1,.35+(i%3)*.1,m);}
 for(const z of [9,24,39,54]){const a=new T.Group();a.position.set(45.7,0,z);land.add(a);for(let k=0;k<7;k++){const theta=k*2.4;const leaf=new T.Mesh(new T.SphereGeometry(1,8,6),m.grass);leaf.scale.set(.14,1.3,.06);leaf.rotation.z=Math.sin(theta)*.65;leaf.rotation.x=Math.cos(theta)*.65;leaf.position.set(Math.sin(theta)*.25,1.1,Math.cos(theta)*.25);a.add(leaf);}}
}