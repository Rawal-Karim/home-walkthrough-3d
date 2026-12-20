import * as T from 'three';
import {mergeGeometries} from './vendor/addons/utils/BufferGeometryUtils.js';
export function combineStatic(groups,doors,fixtures){
 const dynamic=new Set([...doors.map(d=>d.root),...fixtures.flatMap(f=>[f.object,f.water]).filter(Boolean)]);
 for(const root of groups){root.updateMatrixWorld(true);const inverse=root.matrixWorld.clone().invert(),batches=new Map();
  root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isReflector||Array.isArray(o.material)||!o.visible)return;let a=o;while(a&&a!==root){if(dynamic.has(a))return;a=a.parent;}
   const key=o.material.uuid+Object.keys(o.geometry.attributes).sort().join(',');if(!batches.has(key))batches.set(key,[]);batches.get(key).push(o);
  });
  for(const objects of batches.values()){if(objects.length<3)continue;const geometries=objects.map(o=>{let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(inverse.clone().multiply(o.matrixWorld));return g;});const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());if(!merged)continue;const mesh=new T.Mesh(merged,objects[0].material);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);for(const o of objects){o.visible=false;}}
 }
}
