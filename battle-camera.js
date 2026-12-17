// Camera controls from the Iruda 1 Team prototype, adapted to the online board.
const battleDummy = {cameraMode:'rotate',rotation:0,tilt:30,zoom:1,cameraX:0,cameraY:0};
const clamp = (value,min,max) => Math.max(min,Math.min(max,value));
const minZoom = .72, maxZoom = 1.38;

export function bindBattleBoardControls(field, camera, tools, onProjectionChange, compact=false) {
  let bounds;
  const updateProjection = () => {
    const zoom = battleDummy.zoom;
    if (bounds) {
      // Keep the center strip reachable even when the rotated corners spill past the field.
      const {width,height,centerX,centerY} = bounds;
      const edgeX = Math.min(24,width/2), edgeY = Math.min(24,height/2);
      battleDummy.cameraX = clamp(battleDummy.cameraX,edgeX-zoom*centerX,width-edgeX-zoom*centerX);
      battleDummy.cameraY = clamp(battleDummy.cameraY,edgeY-zoom*centerY,height-edgeY-zoom*centerY);
    }
    const {cameraX:x,cameraY:y,rotation} = battleDummy;
    camera.style.transform = zoom === 1 && !x && !y ? 'none' : `translate(${x}px, ${y}px) scale(${zoom})`;
    field.style.setProperty('--battle-rot', `${rotation}deg`);
    field.style.setProperty('--counter-rot', `${-rotation}deg`);
    const tilt = compact ? Math.max(0, 27 + (30 - battleDummy.tilt) * .58) : 90 - clamp(battleDummy.tilt,25,75);
    field.style.setProperty('--battle-tilt', `${tilt}deg`);
    field.style.setProperty('--counter-tilt', `${-tilt}deg`);
    onProjectionChange();
  };
  const modes = tools.querySelectorAll('[data-camera-mode]');
  const updateMode = () => {
    field.dataset.cameraMode = battleDummy.cameraMode;
    modes.forEach(entry => entry.setAttribute('aria-pressed',String(entry.dataset.cameraMode === battleDummy.cameraMode)));
  };
  updateMode();
  updateProjection();
  const pointers = new Map();
  let start, moved = false, multiTouch = false;
  const gesture = () => {
    const [a,b] = pointers.values();
    if (!b) return {x:a.x,y:a.y,distance:0};
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  };
  const rebase = () => {
    const rect = field.getBoundingClientRect();
    start = {...battleDummy,...gesture(),left:rect.left,top:rect.top};
  };
  const capture = id => {
    if (!field.hasPointerCapture(id)) field.setPointerCapture(id);
  };
  const zoomBetween = (zoom,fromX,fromY,toX,toY,origin) => {
    const ratio = zoom/origin.zoom;
    battleDummy.cameraX = toX-(fromX-origin.cameraX)*ratio;
    battleDummy.cameraY = toY-(fromY-origin.cameraY)*ratio;
    battleDummy.zoom = zoom;
    updateProjection();
  };

  modes.forEach(button => {
    button.addEventListener('click', () => {
      battleDummy.cameraMode = button.dataset.cameraMode;
      updateMode();
    });
  });
  tools.querySelector('[data-camera-reset]').addEventListener('click', () => {
    Object.assign(battleDummy, {rotation:0, tilt:30, zoom:1, cameraX:0, cameraY:0});
    updateProjection();
  });

  field.addEventListener('pointerdown', event => {
    const touch = event.pointerType === 'touch';
    const first = pointers.values().next().value;
    const onControl = Boolean(event.target.closest?.('button'));
    if (event.button !== 0 || first && (!touch || !first.touch) || !touch && onControl) return;
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,touch,onControl});
    if (pointers.size === 1) {
      moved = multiTouch = false;
      rebase();
    } else {
      capture(event.pointerId);
      if (pointers.size === 2) {
        capture(pointers.keys().next().value);
        moved = multiTouch = true;
        field.classList.add('rotating');
        rebase();
      }
    }
  },true);

  field.addEventListener('pointermove', event => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    const {x,y,distance} = gesture();
    if (distance) {
      const zoom = clamp(start.zoom*distance/start.distance,minZoom,maxZoom);
      zoomBetween(zoom,start.x-start.left,start.y-start.top,x-start.left,y-start.top,start);
      return;
    }
    if (pointer.onControl && !multiTouch) return;
    const deltaX = x-start.x, deltaY = y-start.y;
    if (!moved) {
      if (Math.hypot(deltaX,deltaY) <= (pointer.touch ? 5 : 4)) return;
      moved = true;
      capture(event.pointerId);
      field.classList.add('rotating');
    }
    if (multiTouch || battleDummy.cameraMode === 'move') {
      battleDummy.cameraX = start.cameraX+deltaX;
      battleDummy.cameraY = start.cameraY+deltaY;
    } else {
      const [minTilt,maxTilt] = compact ? [0,77] : [25,75];
      battleDummy.rotation = start.rotation-deltaX*(pointer.touch ? .6 : .22);
      battleDummy.tilt = clamp(start.tilt+deltaY*(pointer.touch ? .6 : .18),minTilt,maxTilt);
    }
    updateProjection();
  });

  const endPointer = event => {
    const id = event.pointerId;
    if (!pointers.has(id)) return;
    const wasInGesture = [...pointers.keys()].slice(0,2).includes(id);
    pointers.delete(id);
    if (field.hasPointerCapture(id)) field.releasePointerCapture(id);
    if (pointers.size && wasInGesture) rebase();
    if (!pointers.size) field.classList.remove('rotating');
  };
  field.addEventListener('pointerup',endPointer);
  field.addEventListener('pointercancel',endPointer);
  field.addEventListener('lostpointercapture',event => {
    // Ignore the capture lost by a tile when its pointer transfers to the field.
    if (event.target === field) endPointer(event);
  });
  field.addEventListener('pointerleave',event => {
    if (!field.hasPointerCapture(event.pointerId)) endPointer(event);
  });
  field.addEventListener('click',event => {
    if (!moved || event.detail === 0 && !event.pointerType) return;
    event.preventDefault();
    event.stopPropagation();
  },true);

  const zoomAt = (change,x,y) => {
    const zoom = Math.round(clamp(battleDummy.zoom+change,minZoom,maxZoom)*100)/100;
    zoomBetween(zoom,x,y,x,y,battleDummy);
  };
  field.addEventListener('wheel',event => {
    if (!event.deltaY) return;
    event.preventDefault();
    const rect = field.getBoundingClientRect();
    zoomAt(event.deltaY < 0 ? .08 : -.08,event.clientX-rect.left,event.clientY-rect.top);
  },{passive:false});
  for (const control of tools.querySelectorAll('[data-camera-zoom]')) {
    control.addEventListener('click',() => zoomAt(Number(control.dataset.cameraZoom),field.clientWidth/2,field.clientHeight/2));
  }
  return board => {
    if (field.clientWidth && field.clientHeight) {
      bounds = {width:field.clientWidth,height:field.clientHeight,centerX:board.offsetLeft,centerY:board.offsetTop};
    }
    updateProjection();
  };
}
