// Camera controls from the Iruda 1 Team prototype, adapted to the online board.
const battleDummy = {cameraMode:'rotate',rotation:0,tilt:30,zoom:1,cameraX:0,cameraY:0};

export function bindBattleBoardControls(field, camera, tools, onProjectionChange, compact=false) {
  let fitBounds;
  const updateProjection = () => {
    const x = battleDummy.cameraX || 0;
    const y = battleDummy.cameraY || 0;
    camera.style.transform = battleDummy.zoom === 1 && !x && !y ? 'none' : `translate(${x}px, ${y}px) scale(${battleDummy.zoom})`;
    field.style.setProperty('--battle-rot', `${battleDummy.rotation}deg`);
    field.style.setProperty('--counter-rot', `${-battleDummy.rotation}deg`);
    const tilt = compact ? Math.max(0, 27 + (30 - battleDummy.tilt) * .58) : 90 - Math.max(25, Math.min(75, battleDummy.tilt));
    field.style.setProperty('--battle-tilt', `${tilt}deg`);
    field.style.setProperty('--counter-tilt', `${-tilt}deg`);
    if (fitBounds) {
      const {width,height,boardWidth,boardHeight} = fitBounds;
      const yaw = battleDummy.rotation * Math.PI / 180;
      const sin = Math.abs(Math.sin(yaw));
      const cos = Math.abs(Math.cos(yaw));
      const projectedWidth = boardWidth * cos + boardHeight * sin;
      const projectedHeight = (boardWidth * sin + boardHeight * cos) * Math.cos(tilt * Math.PI / 180);
      const scale = Math.min(1, width * .94 / projectedWidth, height * .86 / projectedHeight);
      field.style.setProperty('--battle-fit', scale);
    }
    onProjectionChange();
  };
  field.dataset.cameraMode = battleDummy.cameraMode;
  const modes = tools.querySelectorAll('[data-camera-mode]');
  modes.forEach(entry => entry.setAttribute('aria-pressed', String(entry.dataset.cameraMode === battleDummy.cameraMode)));
  updateProjection();
  let activePointer = null;
  let startX = 0;
  let startY = 0;
  let startRotation = battleDummy.rotation;
  let startTilt = battleDummy.tilt ?? 30;
  let startCameraX = 0;
  let startCameraY = 0;
  let moved = false;

  modes.forEach(button => {
    button.addEventListener('click', () => {
      battleDummy.cameraMode = button.dataset.cameraMode;
      field.dataset.cameraMode = battleDummy.cameraMode;
      modes.forEach(entry => entry.setAttribute('aria-pressed', String(entry.dataset.cameraMode === battleDummy.cameraMode)));
    });
  });
  tools.querySelector('[data-camera-reset]').addEventListener('click', () => {
    Object.assign(battleDummy, {rotation:0, tilt:30, zoom:1, cameraX:0, cameraY:0});
    updateProjection();
  });

  field.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || activePointer !== null) return;
    activePointer = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    startRotation = battleDummy.rotation;
    startTilt = battleDummy.tilt ?? 30;
    startCameraX = battleDummy.cameraX || 0;
    startCameraY = battleDummy.cameraY || 0;
    moved = false;
  });

  field.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activePointer) return;
    const deltaX = event.clientX - startX;
    const deltaY = event.clientY - startY;
    const touch = event.pointerType === 'touch';
    const threshold = touch ? 5 : 4;
    if (!moved && Math.hypot(deltaX, deltaY) <= threshold) return;
    if (!moved) {
      moved = true;
      field.setPointerCapture(event.pointerId);
      field.classList.add('rotating');
    }
    if (battleDummy.cameraMode === 'move') {
      battleDummy.cameraX = startCameraX + deltaX;
      battleDummy.cameraY = startCameraY + deltaY;
    } else {
      const [minTilt,maxTilt] = compact ? [0,77] : [25,75];
      battleDummy.rotation = startRotation - deltaX * (touch ? .6 : .22);
      battleDummy.tilt = Math.max(minTilt, Math.min(maxTilt, startTilt + deltaY * (touch ? .6 : .18)));
    }
    updateProjection();
  });

  const endCameraDrag = (event) => {
    if (event.pointerId !== activePointer) return;
    activePointer = null;
    if (field.hasPointerCapture(event.pointerId)) field.releasePointerCapture(event.pointerId);
    field.classList.remove("rotating");
  };
  field.addEventListener('pointerup', endCameraDrag);
  field.addEventListener('pointercancel', endCameraDrag);
  field.addEventListener('lostpointercapture', event => {
    // Touch transfers implicit capture from the tapped tile to the field when dragging starts.
    if (event.target === field) endCameraDrag(event);
  });
  field.addEventListener('pointerleave', event => { if (!moved) endCameraDrag(event); });

  field.addEventListener('click', event => {
    if (!moved || event.detail === 0 && !event.pointerType) return;
    event.preventDefault();
    event.stopPropagation();
    moved = false;
  }, true);

  const zoomAt = (change, x, y) => {
    const nextZoom = battleDummy.zoom + change;
    const zoom = Math.round(Math.max(.72, Math.min(1.38, nextZoom)) * 100) / 100;
    const ratio = zoom / battleDummy.zoom;
    battleDummy.cameraX = x - (x - (battleDummy.cameraX || 0)) * ratio;
    battleDummy.cameraY = y - (y - (battleDummy.cameraY || 0)) * ratio;
    battleDummy.zoom = zoom;
    updateProjection();
  };
  field.addEventListener('wheel', event => {
    if (!event.deltaY) return;
    event.preventDefault();
    const origin = field.getBoundingClientRect();
    zoomAt(event.deltaY < 0 ? .08 : -.08, event.clientX - origin.left, event.clientY - origin.top);
  }, {passive:false});

  for (const control of tools.querySelectorAll('[data-camera-zoom]')) {
    control.addEventListener('click', () => zoomAt(Number(control.dataset.cameraZoom), field.clientWidth / 2, field.clientHeight / 2));
  }
  return board => {
    if (compact && board.offsetWidth && board.offsetHeight) {
      fitBounds = {width:field.clientWidth,height:field.clientHeight,boardWidth:board.offsetWidth,boardHeight:board.offsetHeight};
    }
    updateProjection();
  };
}

