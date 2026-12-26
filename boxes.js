const Boxes=(()=>{
 let renderer,scene,camera,group,meshes=[],frame=0,mode='',chosen,container,angle=.36,targetAngle=.36,opened=false,openProgress=0,drag=null,raycaster,pointer,observer
 let ready=false
 const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
 const THREEOK=()=>typeof THREE!=='undefined'
 function texture(canvas){const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
 function mat(color,canvas){return new THREE.MeshStandardMaterial({color:canvas?0xffffff:color,map:canvas?texture(canvas):null,roughness:.81,metalness:.025})}
 function box(g){
  const a=Packaging.surfaces[g.id],w=2.28,h=2.32,d=.53
  const body=new THREE.Group()
  const raw=new THREE.Mesh(new THREE.BoxGeometry(w-.025,h-.025,d-.04),[mat(g.base,a.spine),mat(g.base,a.spine),mat(g.base),mat(g.base),mat('#e9d5a5'),mat(g.base,a.back)])
  raw.castShadow=true;raw.receiveShadow=true;body.add(raw)
  // The lid is independently hinged and has the printed front, edges and inside.
  const hinge=new THREE.Group();hinge.position.set(-w/2,0,d/2)
  const lid=new THREE.Mesh(new THREE.BoxGeometry(w,h,.075),[mat(g.color),mat(g.base),mat(g.color),mat(g.color),mat(g.base,a.front),mat('#d2ba88')])
  lid.position.x=w/2;lid.castShadow=true;hinge.add(lid);body.add(hinge)
  // Insert under lid, visible during opening.
  const insert=new THREE.Mesh(new THREE.PlaneGeometry(w*.83,h*.82),mat(g.base,a.front));insert.position.z=d/2-.002;insert.scale.set(.84,.84,1);body.add(insert)
  body.userData={id:g.id,hinge,lid};return body
 }
 function fallback(el,kind,id,onPick){
  el.classList.add('fallbackBoxes')
  if(kind==='shelf')el.innerHTML='<div class="cssShelf">'+CATALOG.map(g=>'<button class="miniBox" data-box="'+g.id+'" aria-label="'+g.name+'"><img alt="" src="'+Packaging.images[g.id].front+'"><i style="background-image:url('+Packaging.images[g.id].spine+')"></i></button>').join('')+'</div>'
  else el.innerHTML='<div class="cssLarge"><div class="cssPackage"><img alt="'+byId[id].name+' cover" src="'+Packaging.images[id].front+'"><i style="background-image:url('+Packaging.images[id].spine+')"></i></div></div>'
  if(kind==='shelf')el.querySelectorAll('button').forEach(b=>b.onclick=()=>onPick(b.dataset.box))
 }
 function disposeScene(){
  cancelAnimationFrame(frame);observer?.disconnect()
  if(scene){scene.traverse(o=>{o.geometry?.dispose();if(o.material){(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{m.map?.dispose();m.dispose()})}});scene=null}
  if(renderer){renderer.dispose();renderer.domElement.remove();renderer=null}
 }
 function resize(){
  if(!renderer||!container||!camera)return
  const width=Math.max(1,container.clientWidth),height=Math.max(1,container.clientHeight),aspect=width/height
  renderer.setSize(width,height,false)
  if(mode==='shelf'){
   let span=Math.max(5.12,12.85/aspect)
   camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2
  }else{
   let span=Math.max(3.1,2.95/aspect)
   camera.left=-span*aspect/2;camera.right=span*aspect/2;camera.top=span/2;camera.bottom=-span/2
  }
  camera.updateProjectionMatrix()
 }
 function mount(el,kind,id,onPick){
  disposeScene();container=el;mode=kind;chosen=id;angle=targetAngle=kind==='shelf'?0:-.48;opened=false;openProgress=0;drag=null
  if(!THREEOK()){fallback(el,kind,id,onPick);return}
  try{
   renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.35
   renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;el.replaceChildren(renderer.domElement)
   scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-6,6,3,-3,.1,100);camera.position.set(0,kind==='shelf'?3.6:2.1,12);camera.lookAt(0,kind==='shelf'?2.28:1.15,0)
   const hemi=new THREE.HemisphereLight(0xffeed1,0x86705d,2.25);scene.add(hemi)
   const key=new THREE.DirectionalLight(0xffddad,3.2);key.position.set(-4,7,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-8;key.shadow.camera.right=8;key.shadow.camera.top=8;key.shadow.camera.bottom=-5;key.shadow.normalBias=.035;scene.add(key)
   const fill=new THREE.DirectionalLight(0xd7e6ff,1.2);fill.position.set(5,3,-2);scene.add(fill)
   const plane=new THREE.Mesh(new THREE.PlaneGeometry(55,35),new THREE.ShadowMaterial({opacity:.35}));plane.rotation.x=-Math.PI/2;plane.position.y=-.03;plane.receiveShadow=true;scene.add(plane)
   group=new THREE.Group();scene.add(group);meshes=[]
   if(kind==='shelf'){
    CATALOG.forEach((g,i)=>{const o=box(g),row=i<5?1:0,col=i%5;o.position.set((col-2)*2.43,row*2.32+1.16,row?-.09:.06);o.rotation.y=(col-2)*-.035+(row?-.08:.035);o.rotation.z=[-.025,.008,-.012,.013,-.012][col]*(row?1:.33);o.userData.base=o.rotation.y;group.add(o);meshes.push(o)})
   }else{
    const o=box(byId[id]);o.position.y=1.16;o.rotation.y=angle;group.add(o);meshes=[o]
   }
   raycaster=new THREE.Raycaster();pointer=new THREE.Vector2()
   function hit(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);let h=raycaster.intersectObjects(meshes,true)[0];if(!h)return null;let o=h.object;while(o&&!o.userData.id)o=o.parent;return o}
   renderer.domElement.addEventListener('pointermove',e=>{if(mode==='shelf'){const h=hit(e);renderer.domElement.style.cursor=h?'pointer':'default';meshes.forEach(o=>o.userData.hover=o===h)}
    else if(drag!=null){targetAngle+= (e.clientX-drag)*.008;drag=e.clientX}})
   renderer.domElement.addEventListener('pointerleave',()=>{meshes.forEach(o=>o.userData.hover=false);drag=null})
   renderer.domElement.addEventListener('pointerdown',e=>{if(mode==='shelf'){const o=hit(e);if(o)onPick(o.userData.id)}else{drag=e.clientX;renderer.domElement.setPointerCapture(e.pointerId)}})
   renderer.domElement.addEventListener('pointerup',()=>drag=null)
   observer=new ResizeObserver(resize);observer.observe(el);resize()
   let last=0
   function loop(t){if(!renderer||!scene)return;frame=requestAnimationFrame(loop);if(t-last<26&&!motion())return;last=t
    if(kind==='shelf')meshes.forEach(o=>{let s=o.userData.hover?1.038:1;o.scale.lerp(new THREE.Vector3(s,s,s),motion()?1:.17);o.rotation.y+=(o.userData.base+(o.userData.hover?-.13:0)-o.rotation.y)*.14})
    else{angle+=(targetAngle-angle)*(motion()?1:.11);meshes[0].rotation.y=angle;openProgress+=(Number(opened)-openProgress)*(motion()?1:.11);meshes[0].userData.hinge.rotation.y=-openProgress*Math.PI*.69}
    renderer.render(scene,camera)
   }frame=requestAnimationFrame(loop)
  }catch(e){console.warn('3D unavailable; using CSS boxes.',e);disposeScene();fallback(el,kind,id,onPick)}
 }
 function rotate(){targetAngle+=Math.PI;const b=container?.querySelector('.cssPackage');if(b){b.classList.toggle('back');b.querySelector('img').src=Packaging.images[chosen][b.classList.contains('back')?'back':'front']}}
 function open(){opened=!opened;targetAngle=opened?-.26:-.48;container?.querySelector('.cssPackage')?.classList.toggle('unsealed',opened)}
 return {mount,rotate,open,dispose:disposeScene}
})()
