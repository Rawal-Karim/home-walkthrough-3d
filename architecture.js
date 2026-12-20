import * as T from 'three';
import {meshBox,cylinder,tube,plantDetailed} from './finishes.js?v=23';
export function makeDoor(g,x,z,y,angle,width,height,m,doors,name='Door'){
 const dm=y===0?m.dark:m.wood;const root=new T.Group();root.position.set(x,y,z);root.rotation.y=angle;g.add(root);const hinge=new T.Group();root.add(hinge);const leaf=meshBox(hinge,width/2,height/2,0,width-.1,height-.08,.18,dm,true);
 for(const yy of (name.startsWith('Glass')?[]:[height*.28,height*.73])){meshBox(hinge,width/2,yy,.105,width-.55,height*.34,.08,dm,true);for(const xx of [.22,width-.22])meshBox(hinge,xx,yy,.155,.045,height*.35,.05,m.brass);for(const t of [-1,1])meshBox(hinge,width/2,yy+t*height*.17,.155,width-.42,.045,.045,m.brass);}
 for(const side of [-1,1]){const handle=meshBox(hinge,width-.42,height*.45,side*.24,.35,.07,.09,m.brass,true);cylinder(hinge,width-.48,height*.45,side*.14,.08,.08,.18,m.brass).rotation.x=Math.PI/2;}
 const d={type:'door',name,root,hinge,leaf,width,height,angle:0,target:0,position:new T.Vector3(x,y+4,z),floorY:y};doors.push(d);return d;
}
export const staircaseAudit=[];
export function buildStair(g,x,z,y,dy,width,length,m,surfaces,colliders){
 const start=x+10/3,turn=start+9*11/12,end=x+length,cz=z+3.75,rise=dy/22;
 const add=(xx,top,zz,w,d)=>{const o=meshBox(g,xx,top-.12,zz,w,.24,d,m.trim);surfaces.push(o);return o;};
 // A full-width landing connects the south entrance to the lift on the west wall.
 add((x+start)/2,y,z+3.75,start-x,7.5);
 for(let k=0;k<9;k++){
  const xx=start+(k+.5)*11/12,lower=y+(k+1)*rise,upper=y+(22-k)*rise;
  add(xx,lower,z+5.75,11/12+.015,3.5);add(xx,upper,z+1.75,11/12+.015,3.5);
  for(const [zz,top] of [[z+.06,upper],[z+3.44,upper],[z+4.06,lower],[z+7.44,lower]])cylinder(g,xx,top+1.65,zz,.025,.025,3.3,m.metal);
 }
 // Four turning treads fit the retained shaft while preserving the clear landing.
 // Their layout is provisional pending reconciliation of the drawing's rise count.
 const point=a=>{const dx=Math.cos(a),dz=Math.sin(a),t=Math.min(dx>.0001?(end-turn)/dx:1e6,Math.abs(dz)>.0001?3.75/Math.abs(dz):1e6);return[turn+dx*t,cz+dz*t];};
 for(let k=0;k<4;k++){
  const hi=Math.PI/2-k*Math.PI/4,lo=hi-Math.PI/4,pts=[[turn,cz],point(hi)];
  for(const corner of [Math.atan2(3.75,end-turn),-Math.atan2(3.75,end-turn)])if(corner<hi&&corner>lo)pts.push(point(corner));pts.push(point(lo));
  const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:false}),m.trim);o.rotation.x=-Math.PI/2;o.position.y=y+(10+k)*rise-.24;g.add(o);surfaces.push(o);
 }
 for(const [zz,from,to] of [[z+.06,y+dy,y+14*rise],[z+3.44,y+dy,y+14*rise],[z+4.06,y+rise,y+9*rise],[z+7.44,y+rise,y+9*rise]]){tube(g,[[start,from+3.4,zz],[turn,to+3.4,zz]],.065,m.wood);tube(g,[[start,from-.25,zz],[turn,to-.25,zz]],.14,m.metal);}
 for(let zz=z+.1;zz<z+7.5;zz+=.28){const h=y+(13-(zz-z)/7.5*3)*rise;cylinder(g,end-.06,h+1.65,zz,.025,.025,3.3,m.metal);}tube(g,[[end-.06,y+13*rise+3.4,z],[end-.06,y+10*rise+3.4,z+7.5]],.065,m.wood);
 for(const [a,b,c,d] of [[start,z-.08,end,z+.08],[start,z+7.42,end,z+7.58],[end-.08,z,end+.08,z+7.5],[start,z+3.65,turn,z+3.85]])colliders.push({x1:a,z1:b,x2:c,z2:d,y1:y-.1,y2:y+dy+3.5,kind:'stair guard'});
 staircaseAudit.push({x,z,y,top:y+dy,steps:22,straightTreadInches:11,landingWidth:10/3,winders:4,riserCountStatus:'Provisional turning layout; landing clearance restored'});
}
export function railing(g,x1,z1,x2,z2,y,m){const len=Math.hypot(x2-x1,z2-z1),a=new T.Group();a.position.set(x1,y,z1);a.rotation.y=-Math.atan2(z2-z1,x2-x1);g.add(a);for(const h of [.16,3.45])meshBox(a,len/2,h,0,len,.1,.12,m.metal);for(let x=0;x<=len;x+=.28)cylinder(a,x,1.8,0,.024,.024,3.45,m.metal);for(let x=.85;x<len-.5;x+=1.7){for(const sign of [-1,1]){const pts=[];for(let i=0;i<30;i++){const t=i/29*Math.PI*1.7,rad=.65*(1-i/38);pts.push([x+Math.cos(t)*rad,1.65+sign*Math.sin(t)*rad,0]);}tube(a,pts,.028,m.metal);}}}
export function detailExterior(exterior,land,m){
 const b=(x,y,z,w,h,d,mat=m.trim)=>meshBox(exterior,x,y,z,w,h,d,mat);
 const linen=m.bed.clone();linen.color.set('#eadbc1');linen.emissive=new T.Color('#ffc075');linen.emissiveIntensity=.17;linen.side=T.DoubleSide;
 function curtains(x,y,z,w,h,rot=0){const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;exterior.add(a);for(const side of [-1,1]){const geo=new T.PlaneGeometry(w*.29,h,28,2),p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*10)*.075);geo.computeVertexNormals();const curtain=new T.Mesh(geo,linen);curtain.position.set(side*w*.345,h/2,0);curtain.castShadow=true;a.add(curtain);}meshBox(a,0,h-.1,.03,w,.12,.12,m.brass);}
 curtains(13,17.333333,62.8,11.4,21,0);curtains(40.1,4.2,38,9.4,36.2,Math.PI/2);
 for(const base of [4,16.25,28.5])for(const zz of [4,21.7]){curtains(40.12,base+1.1,zz,3.1,8.7,Math.PI/2);const a=new T.Group();a.position.set(40.82,base+.9,zz);a.rotation.y=Math.PI/2;exterior.add(a);for(const x of [-1.85,1.85])meshBox(a,x,4.65,0,.28,9.8,.26,m.trim);for(const yy of [-.1,9.45])meshBox(a,0,yy,0,4,.3,.4,m.trim);}
 // Layered cornices and recessed masonry bands from the supplied elevations.
 for(const yy of [16,28.35,40.6])for(const [dh,projection,thick] of [[-.55,.65,.13],[-.32,.9,.18],[0,1.2,.2],[.22,1.45,.15]]){if(yy!==28.35)b(12.7,yy+dh,63.35,18.1,thick,projection);b(4.1,yy+dh,31.5,projection,thick,63);b(40.9,yy+dh,24,projection,thick,48);if(yy<29)b(33.5,yy+dh,63.15,23,thick,projection);}
 for(const x of [4.45,21.5,44.5]){const z=63;for(const yy of [16.4,28.65]){if(x===44.5&&yy>20)continue;b(x,yy+5.3,z,.75,10.6,.75);for(let j=0;j<5;j++)b(x,yy+j*2.2,z,.91,.16,.91);b(x,yy+.1,z,1.1,.25,1.1);b(x,yy+10.3,z,1.25,.3,1.25);}}
 // Slate-clad pitched parapets, with individual moulded ridge and eaves.
 function skirt(x1,z1,x2,z2,y,side){const dx=x2-x1,dz=z2-z1,len=Math.hypot(dx,dz),nx=-dz/len*side,nz=dx/len*side;const pts=[x1,y,z1,x2,y,z2,x2+nx*1.1,y+3.2,z2+nz*1.1,x1+nx*1.1,y+3.2,z1+nz*1.1];const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,len/6,0,len/6,.7,0,.7],2));geo.setIndex([0,1,2,0,2,3]);geo.computeVertexNormals();const mesh=new T.Mesh(geo,m.roof);mesh.material.side=T.DoubleSide;mesh.castShadow=true;exterior.add(mesh);tube(exterior,[[x1+nx*1.1,y+3.2,z1+nz*1.1],[x2+nx*1.1,y+3.2,z2+nz*1.1]],.14,m.roof);}
 skirt(3.5,64,22.3,64,41, -1);skirt(3.5,-.3,3.5,64,41,-1);skirt(41.5,-.3,41.5,49,41,1);skirt(22.3,49,41.5,49,41,-1);skirt(22.3,49,22.3,64,41,1);skirt(22,63.8,45.5,63.8,28.65,-1);skirt(45.5,47,45.5,63.8,28.65,1);
 function dormer(x,z,y,rot){const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;exterior.add(a);const ring=new T.Mesh(new T.TorusGeometry(1,.18,12,40,Math.PI),m.trim);ring.position.y=1.2;a.add(ring);meshBox(a,0,.65,0,2.3,1.3,.3,m.trim);const pane=new T.Mesh(new T.CircleGeometry(.78,36),m.dark);pane.position.set(0,1.1,.18);a.add(pane);meshBox(a,0,1.1,.2,.07,1.6,.06,m.trim);meshBox(a,0,1.1,.2,1.6,.07,.06,m.trim);}
 dormer(12.8,63.2,43,0);dormer(40.6,22,43,Math.PI/2);dormer(33,63,30.8,0);
 // Round feature window and black iron balustrades.
 const circle=new T.Mesh(new T.TorusGeometry(1.6,.22,12,48),m.trim);circle.position.set(27,22.5,63.35);exterior.add(circle);const cp=new T.Mesh(new T.CircleGeometry(1.39,48),m.glass);cp.position.set(27,22.5,63.38);exterior.add(cp);const ci=new T.Mesh(new T.TorusGeometry(.78,.055,8,40),m.metal);ci.position.copy(cp.position);ci.position.z+=.02;exterior.add(ci);b(27,22.5,63.44,.08,2.8,.06,m.metal);b(27,22.5,63.44,2.8,.08,.06,m.metal);
 railing(exterior,39,63.45,45,63.45,16.3,m);railing(exterior,45,46,45,63.4,16.3,m);
 // Irregular pale stone on the front boundary, as shown in the PDF.
 meshBox(land,26,4,67.82,21,7.7,.16,m.stone);for(const x of [0,15,37,43,45]){meshBox(land,x,8.95,67.5,1.7,.24,1.7,m.trim);meshBox(land,x,8.65,67.5,1.5,.17,1.5,m.trim);}
 function sconce(x,y,z,rot=0){const a=new T.Group();a.position.set(x,y,z);a.rotation.y=rot;land.add(a);meshBox(a,0,0,0,.28,1.6,.22,m.dark,true);meshBox(a,0,0,.13,.2,1.3,.08,m.glow,true);const light=new T.PointLight('#ffd9a0',18,8,2);light.position.set(0,.2,.6);a.add(light);}
 for(const x of [16,36,43])sconce(x,5.5,67.95);for(const z of [8,22,37,52,63])sconce(45.6,5.5,z,Math.PI/2);
 // Low planting beds with individual leaves rather than solid green blobs.
 for(let z=3;z<65;z+=4.2){meshBox(land,46.45,.25,z,1.8,.3,4,m.wood);plantDetailed(land,46.5,.3,z,.75,m);}
}
