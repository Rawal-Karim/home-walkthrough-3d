import {fittedMirror} from './realism.js?v=23';
import * as T from 'three';
import {meshBox as box,cylinder as cyl,tube} from './finishes.js?v=23';
export const interiorAudit=[];
export function correctedInterior(g,r,y,m,register){
 const [name,x1,z1,x2,z2,type]=r,w=x2-x1,d=z2-z1,cx=(x1+x2)/2,cz=(z1+z2)/2;
 const b=(x,yy,z,ww,hh,dd,mat=m.wood)=>box(g,x,y+yy,z,ww,hh,dd,mat,true);

 if(type==='bed'){
  const bed=(x,z,rot,single=false)=>{const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;g.add(a);const ww=single?2.8:6.3;box(a,0,.48,0,ww,.8,6.8,m.wood,true);box(a,0,1.05,0,ww,.5,6.7,m.bed,true);box(a,0,1.9,-3.35,ww+.15,3.8,.2,m.sofa,true);box(a,0,1.4,1,ww,.18,4.4,m.blue,true);for(const xx of single?[0]:[-1.5,1.5])box(a,xx,1.55,-2.4,single?2.2:2.6,.42,1.4,m.bed,true);for(const xx of [-ww/2+.3,ww/2-.3])for(const zz of [-2.8,2.8])cyl(a,xx,.1,zz,.07,.07,.2,m.metal);if(!single)for(const xx of [-4.15,4.15])box(a,xx,.95,-2.6,1.5,1.9,1.6,m.wood,true);};
  if(name==='Staff room'){bed(34,22.9,Math.PI,true);bed(38,22.9,Math.PI,true);}
  else if(name==='Bedroom 02')bed(x2-3.65,cz,-Math.PI/2);
  else if(y===16.25&&name==='Master bedroom')bed(x1+3.65,cz,Math.PI/2);
  else if(y===28.5)bed(x1+3.65,z1+6,Math.PI/2);
  else bed(cx,z2-3.65,Math.PI);
  // Low base units shown on furniture sheets; equipment and finishes remain provisional.
  if(name!=='Staff room')b(cx,1.1,z1+.8,6,2.2,1.3,m.wood);
  interiorAudit.push({floor:y,room:name,fixture:'Bedroom',sourcePage:y===4?54:y===16.25?55:56,twins:name==='Staff room'});return true;
 }
 if(name==='Drawing room'){
  b(34,1.1,z1+.8,5,2.2,1.3,m.wood);b(34,1,z2-1.9,6.4,1.4,2.6,m.sofa);b(34,1.9,z2-.7,6.4,2,.3,m.sofa);b(34,1.35,z2-5,3,.2,3,m.tile);for(const xx of [-1.1,1.1])for(const zz of [-1.1,1.1])b(34+xx,.65,z2-5+zz,.1,1.3,.1,m.metal);
  for(const zz of [z1+4.8,z1+8]){b(x2-1.5,1,zz,2,1.4,2,m.sofa);b(x2-.5,1.8,zz,.3,1.9,2,m.sofa);}
  b(x1+3.6,2.6,z2-5.5,3.5,.2,6,m.wood);for(const xx of [-1.3,1.3])for(const zz of [-2.5,2.5])b(x1+3.6+xx,1.25,z2-5.5+zz,.13,2.5,.13,m.metal);
  for(const xx of [-2.5,2.5])for(const zz of [-1.5,1.5]){b(x1+3.6+xx,1.5,z2-5.5+zz,1.5,.3,1.5,m.sofa);for(const dx of [-.55,.55])for(const dz of [-.55,.55])b(x1+3.6+xx+dx,.7,z2-5.5+zz+dz,.09,1.4,.09,m.metal);}
  interiorAudit.push({floor:y,room:name,fixture:'Drawing seating and dining',sourcePage:54,tv:false});return true;
 }
 if(type==='living'){
  const north=['Double-height lounge','Family lounge','Lounge'].includes(name);
  const mount=north?{x:cx,z:name==='Double-height lounge'?31.35:25.35,rot:0,width:5.5}:{x:name==='Drawing room'?22.35:24.6,z:name==='Drawing room'?57.2:53,rot:Math.PI/2,width:name==='Drawing room'?4.5:5.5};
  const a=new T.Group();a.position.set(mount.x,y,mount.z);a.rotation.y=mount.rot;g.add(a);
  // A continuous floor-standing backboard supports the screen and hides its bracket.
  box(a,0,3.2,.09,mount.width+.3,6.4,.18,m.wood);
  box(a,0,1.05,.85,mount.width+.45,2.1,1.5,m.wood,true);
  box(a,0,4.5,.23,mount.width,2.65,.16,m.dark,true);
  for(const xx of [-mount.width*.3,mount.width*.3])box(a,xx,1.3,1.62,.55,.045,.06,m.brass);
  const sofa=(x,z,rot)=>{const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;g.add(a);box(a,0,.55,0,6.6,.75,2.8,m.sofa,true);box(a,0,1.6,-1.2,6.6,1.9,.48,m.sofa,true);for(const xx of [-3.05,3.05])box(a,xx,1.15,0,.48,1.4,2.8,m.sofa,true);for(const xx of [-2,0,2]){box(a,xx,1.03,.12,1.85,.35,2.1,m.bed,true);box(a,xx,1.65,-.8,1.85,1.1,.38,m.sofa,true);}for(const xx of [-2.7,2.7])for(const zz of [-.9,.9])cyl(a,xx,.18,zz,.09,.09,.36,m.brass);};
  if(north){sofa(cx,z2-2.1,Math.PI);if(d>12)sofa(x1+2.2,cz,Math.PI/2);}else sofa(x2-2.4,mount.z,-Math.PI/2);
  const tx=north?cx:cx+1,tz=north?cz:mount.z;b(tx,.04,tz,Math.min(w-3,9),.06,Math.min(d-2,8),m.rug);b(tx,1.35,tz,3.5,.18,2.3,m.tile);for(const xx of [-1.3,1.3])cyl(g,tx+xx,y+.62,tz,.085,.085,1.24,m.brass);
  if(name==='Guest lounge & dining'){b(cx,2.6,35.5,6,.2,3,m.wood);for(const xx of [-2.5,2.5])for(const zz of [-1,1])b(cx+xx,1.25,35.5+zz,.15,2.5,.15,m.metal);for(const xx of [-1.7,1.7])for(const zz of [-2.5,2.5]){b(cx+xx,1.5,35.5+zz,1.6,.3,1.6,m.sofa);b(cx+xx,2.15,35.5+zz+Math.sign(zz)*.7,1.6,1.5,.18,m.sofa);for(const dx of [-.55,.55])for(const dz of [-.55,.55])b(cx+xx+dx,.7,35.5+zz+dz,.1,1.4,.1,m.metal);}}
  interiorAudit.push({floor:y,room:name,fixture:'TV',support:'solid wall and floor-standing backboard',mount});return true;
 }
 if(type==='bath'){
  const showerOnly=false,shower=name==='Shower room'||(!/Powder|Washroom/.test(name)&&d>=6&&w>=7);
  const northZ=x1<10&&['Master bath','Bath 01'].includes(name)?1:z1;const sx=name==='Shower room'?34.1:x1+(w>=12?(x1>=25?7:8.5):1.3),sz=northZ+1.2;
  const tx=name==='Shower room'?36.1:d<8?x1+(w>=12?(x1>=25?4:4.5):w-1.2):x2-1.3,tz=z1+1.55;
  b(cx,.025,cz,w-.35,.05,d-.35,m.tile);
  if(!showerOnly){if(name==='Guard washroom')b(sx,3.25,northZ+.25,2.5,6.5,.2,m.wood);
   b(sx,1.1,sz,2.15,2.2,1.8);b(sx,2.3,sz,2.25,.18,1.9,m.tile);
   const bowl=new T.Mesh(new T.TorusGeometry(.49,.12,12,32),m.ceramic);bowl.rotation.x=Math.PI/2;bowl.position.set(sx,y+2.55,sz);g.add(bowl);cyl(g,sx,y+2.42,sz,.42,.3,.1,m.ceramic);
   b(sx,4.55,northZ+.36,2.3,3.4,.12,m.brass);b(sx,4.55,northZ+.44,2.12,3.2,.05,m.chrome);fittedMirror(g,sx,y+4.55,northZ+.48);
   tube(g,[[sx,y+2.4,sz-.6],[sx,y+3.1,sz-.6],[sx,y+3.1,sz-.1],[sx,y+2.98,sz-.1]],.05,m.chrome);
   const handle=b(sx+.3,2.8,sz-.6,.3,.08,.1,m.chrome),water=cyl(g,sx,y+2.77,sz-.1,.03,.04,.4,m.glass);water.visible=false;register({type:'tap',name:'Basin tap',object:handle,water,position:new T.Vector3(sx,y+3,sz),floorY:y});
   const wc=new T.Mesh(new T.SphereGeometry(1,20,12),m.ceramic);wc.position.set(tx,y+.9,tz);wc.scale.set(.62,.6,.84);g.add(wc);cyl(g,tx,y+.4,tz,.32,.4,.8,m.ceramic);b(tx,1.55,tz-.7,1.2,1.45,.4,m.ceramic);
   const seat=new T.Mesh(new T.TorusGeometry(.48,.09,10,28),m.ceramic);seat.rotation.x=Math.PI/2;seat.scale.y=1.35;seat.position.set(tx,y+1.4,tz);g.add(seat);
   const flush=b(tx,2.3,tz-.7,.2,.05,.15,m.chrome),tw=cyl(g,tx,y+1.21,tz,.33,.33,.02,m.glass);register({type:'flush',name:'Flush toilet',object:flush,water:tw,position:new T.Vector3(tx,y+2,tz),floorY:y});
  }
  if(shower){const sw=name==='Shower room'?2.8:3.2,xx=x2-sw/2-.25,zz=z2-sw/2-.25;b(xx,.09,zz,sw,.18,sw,m.tile);b(xx,.19,zz,.35,.025,.35,m.chrome);tube(g,[[x2-.4,y+1.2,zz],[x2-.4,y+7.3,zz],[xx,y+7.3,zz]],.05,m.chrome);cyl(g,xx,y+7.27,zz,.45,.45,.08,m.chrome);const knob=b(x2-.4,3.6,zz,.15,.3,.3,m.chrome);
   const p=new Float32Array(120*3);for(let i=0;i<120;i++){p[i*3]=xx+Math.sin(i*8.2)*.4;p[i*3+1]=y+.2+i/120*7;p[i*3+2]=zz+Math.cos(i*7.7)*.4;}const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(p,3));const spray=new T.Points(geo,new T.PointsMaterial({color:'#dcf5ff',size:.045,transparent:true,opacity:.65}));g.add(spray);spray.visible=false;register({type:'shower',name:'Rain shower',object:knob,water:spray,position:new T.Vector3(xx,y+3.6,zz),floorY:y});
   // Fixed side panel is connected to the tray; the front leaf opens independently.
   if(name==='Shower room'){b(xx,3.55,zz-sw/2,sw,7,.06,m.glass);register({type:'glassDoor',x:xx-sw/2,z:zz-sw/2,width:sw,rot:-Math.PI/2});}else{b(xx-1.6,3.55,zz,.06,7,3.2,m.glass);register({type:'glassDoor',x:xx-1.6,z:zz-1.6,width:3.2});}
  }
  interiorAudit.push({floor:y,room:name,fixture:'Bathroom',shower,showerOnly,footprint:[w,d],vanity:showerOnly?null:[sx,sz],toilet:showerOnly?null:[tx,tz]});return true;
 }
 if(type==='kitchen'||type==='bar'){
  const pantry=name==='Pantry',bar=type==='bar';const width=bar?6:pantry?10.5:y===4?9:6;
  const a=new T.Group();a.position.set(bar?8:pantry?10.25:y===4?9.5:34.5,y,bar?1.35:pantry?46.15:y===4?25.85:51.35);a.rotation.y=pantry?Math.PI:0;g.add(a);
  const work=width-2.3;box(a,-1.15,1.45,1.1,work,2.9,2,m.wood);box(a,-1.15,2.97,1.1,work+.05,.15,2.1,m.tile);box(a,width/2-1.1,3.4,1.2,2.15,6.8,2.25,m.chrome,true);
  for(let x=-width/2+.8;x<width/2-2.5;x+=1.55){box(a,x,1.4,2.12,1.45,2.6,.07,m.trim);box(a,x,2.3,2.18,.5,.04,.06,m.brass);}
  box(a,-1.15,4.05,.1,work,2,.12,m.tile);if(!bar)box(a,-1.15,6.3,.6,work,2.3,1.05,m.trim);
  cyl(a,-1.5,3.09,1.1,.55,.55,.06,m.chrome);tube(a,[[-1.5,3.1,.65],[-1.5,4,.65],[-1.5,4,1.1],[-1.5,3.85,1.1]],.05,m.chrome);
  interiorAudit.push({floor:y,room:name,fixture:'Kitchen',support:bar?'floor-standing bar':'solid partition',width});return true;
 }
 if(type==='terrace'&&w<9){cyl(g,cx,y+2.3,cz,1.1,1.1,.14,m.tile);cyl(g,cx,y+1.1,cz,.08,.16,2.2,m.metal);for(const zz of [-2,2]){b(cx,1.45,cz+zz,1.5,.3,1.5,m.sofa);b(cx,2.05,cz+zz+Math.sign(zz)*.65,1.5,1.4,.18,m.sofa);for(const xx of [-.55,.55])for(const dz of [-.55,.55])cyl(g,cx+xx,y+.7,cz+zz+dz,.04,.05,1.4,m.metal);}interiorAudit.push({floor:y,room:name,fixture:'Compact terrace seating',width:2.2});return true;}
 return false;
}
