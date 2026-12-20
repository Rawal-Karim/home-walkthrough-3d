import * as T from 'three';
import {meshBox as b,cylinder,tube} from './finishes.js?v=23';
// Dimensions below are in feet. PDF page numbers are one-based.
export const sourceFacts={pages:{plans:[36,38,39,40,41],furniture:[53,54,55,56,57],doors:69,windows:[70,71],stairs:[72,73],parapet:74,pool:75,gates:[80,81]},pool:{clear:[23.5,9.75],depth:[3.5,4.5]},doorHeights:{main:10,service:7},roofParapet:4.25};
export function mainStair(g,y,dy,m,surfaces,colliders,audit){
 const west=5,turn=9,east=turn+10*11/12,z=37,rise=dy/22;
 const tread=(x,top,zz,w,d)=>{const o=b(g,x,top-.07,zz,w,.14,d,m.tile);surfaces.push(o);return o;};
 for(let k=0;k<10;k++){const x=east-(k+.5)*11/12,top=y+(k+1)*rise;tread(x,top,z+2,11/12+.01,4);for(const zz of [z+.05,z+3.95]){cylinder(g,x,top+1.58,zz,.025,.025,3.167,m.metal);}}
 // Three wedge treads turn west, as numbered in AR stair detail page 72.
 const cz=z+4.25,point=a=>{const dx=Math.cos(a),dz=Math.sin(a),t=Math.min(dx<-.0001?(turn-west)/-dx:1e6,Math.abs(dz)>.0001?4.25/Math.abs(dz):1e6);return [turn+dx*t,cz+dz*t];};
 for(let k=0;k<3;k++){const start=-Math.PI/2-k*Math.PI/3,end=start-Math.PI/3,pts=[[turn,cz],point(start)];for(const corner of [-Math.PI+Math.atan2(4.25,4),-Math.PI-Math.atan2(4.25,4)])if(corner<start&&corner>end)pts.push(point(corner));pts.push(point(end));const sh=new T.Shape();pts.forEach((p,i)=>i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));sh.closePath();const o=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.14,bevelEnabled:false}),m.tile);o.rotation.x=-Math.PI/2;o.position.y=y+(11+k)*rise-.14;g.add(o);surfaces.push(o);}
 for(let k=0;k<9;k++){const x=turn+(k+.5)*11/12,top=y+(14+k)*rise;tread(x,top,z+6.375,11/12+.01,4.25);for(const zz of [z+4.3,z+8.45])cylinder(g,x,top+1.58,zz,.025,.025,3.167,m.metal);}
 tread((turn+9*11/12+18.7)/2,y+dy,z+6.375,18.7-(turn+9*11/12),4.25);
 tread((east+18.7)/2,y,z+2,18.7-east,4);
 for(const [zz,a,c] of [[z+.05,y+10*rise,y+rise],[z+3.95,y+10*rise,y+rise],[z+4.3,y+14*rise,y+dy],[z+8.45,y+14*rise,y+dy]]){tube(g,[[turn,a+3.167,zz],[east,c+3.167,zz]],.055,m.wood);tube(g,[[turn,a-.22,zz],[east,c-.22,zz]],.13,m.metal);}
 for(let zz=z;zz<=z+8.5;zz+=.28){const top=y+(11+(zz-z)/4.25)*rise;cylinder(g,west+.04,top+1.58,zz,.025,.025,3.167,m.metal);}tube(g,[[west,y+11*rise+3.167,z],[west,y+13*rise+3.167,z+8.5]],.055,m.wood);
 for(const [x1,z1,x2,z2] of [[west-.1,z,west+.1,z+8.5],[west,z-.1,east,z+.1],[west,z+8.4,east,z+8.6],[turn,z+4.05,east,z+4.2]])colliders.push({x1,z1,x2,z2,y1:y-.3,y2:y+dy+3.2,kind:'stair guard'});
 audit.push({sourcePage:72,x:west,z,y,top:y+dy,steps:22,treadInches:11,turn:'west',winders:3,construction:'marble treads on steel supports',riseInches:rise*12,dimensionConflict:y<0?'Basement detail uses -8 ft; approach reconciled to -7.5 ft lounge':null});
}
export function slidingDoor(g,x,z,y,angle,width,height,m,doors,name='Sliding door'){
 const root=new T.Group();root.position.set(x,y,z);root.rotation.y=angle;g.add(root);const hinge=new T.Group();root.add(hinge);const leaf=b(hinge,width/2,height/2,0,width-.08,height,.16,m.dark);
 for(let xx=.2;xx<width;xx+=.26)b(hinge,xx,height/2,.1,.06,height-.25,.05,m.metal);
 b(root,width/2,-.03,0,width*2,.07,.12,m.metal);b(hinge,width-.3,height*.48,.2,.08,1.2,.1,m.brass);
 const d={type:'door',name,root,hinge,leaf,width,height,angle:0,target:0,slide:true,position:new T.Vector3(x,y+4,z),floorY:y};doors.push(d);return d;
}
export function poolSlope(basin,m){
 const xs=[15.25,23.75,30.25,38.75],ys=[-11.25,-11.25,-12.25,-12.25],z1=18.125,z2=27.875;
 for(let i=0;i<3;i++){const vertices=[xs[i],ys[i],z1,xs[i+1],ys[i+1],z1,xs[i+1],ys[i+1],z2,xs[i],ys[i],z2],geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex([0,2,1,0,3,2]);geo.computeVertexNormals();geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));basin.add(new T.Mesh(geo,m.tile));}
 for(const [x,z,w,d] of [[14.875,23,.75,11.25],[39.125,23,.75,11.25],[27,17.75,23.5,.75],[27,28.25,23.5,.75]])b(basin,x,-10,z,w,4.5,d,m.tile);
 for(const [x,z,w,d] of [[27,17,25,.75],[39.875,23,.75,12]]){b(basin,x,-8.12,z,w,.16,d,m.chrome);for(let t=-w/2;t<w/2;t+=.15)if(w>1)b(basin,x+t,-7.92,z,.035,.04,d,m.metal);}
}
