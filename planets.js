window.buildPlanetsModule = function (scene, roadBump, makeSignTex, makeSpaceTex, brassMatNY, stoneMatNY, glassRailMat, ironMatNY, propColliders) {
  const planetariumExt = new THREE.Group(); planetariumExt.position.set(0, 0, -62);    
  const pStylobate = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 8.8, 0.6, 32), new THREE.MeshBasicMaterial({ color: 0x334155 })); pStylobate.position.y = 0.3;
  const pDrum = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.2, 4.4, 32), new THREE.MeshBasicMaterial({ color: 0x475569 })); pDrum.position.y = 2.8;
  const pDomeTop = new THREE.Mesh(new THREE.SphereGeometry(7.35, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.72, roughness: 0.2 })); pDomeTop.position.y = 5.0;
  const pOrbitRing = new THREE.Mesh(new THREE.TorusGeometry(8.5, 0.14, 10, 48), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); pOrbitRing.rotation.set(1.25, 0.25, 0); pOrbitRing.position.y = 6.2;
  const pDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 3.4, 0.4), brassMatNY); pDoorFrame.position.set(0, 2.2, 7.25);
  const pDoorGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.0), glassRailMat); pDoorGlass.position.set(0, 2.1, 7.46);
  const pDoorSeam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 3.0, 0.45), ironMatNY); pDoorSeam.position.set(0, 2.1, 7.3);
  const pBanner = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.15), new THREE.MeshBasicMaterial({ map: makeSignTex('УФИМСКИЙ ПЛАНЕТАРИЙ', 'ПЛОЩАДЬ ИМ. ЛЕНИНА • ЭКСПЕДИЦИЯ В КОСМОС', '#060913', '#38BDF8'), side: THREE.DoubleSide })); pBanner.position.set(0, 5.4, 7.6);
  planetariumExt.add(pStylobate, pDrum, pDomeTop, pOrbitRing, pDoorFrame, pDoorGlass, pDoorSeam, pBanner);
  scene.add(planetariumExt); propColliders.push({ x: 0, z: -62, hx: 7.4, hz: 7.2 });

  const planetariumHall = new THREE.Group(); planetariumHall.position.set(0, 0, -220);
  const phFloor = new THREE.Mesh(new THREE.CircleGeometry(22, 36), new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.75, roughness: 0.2 })); phFloor.rotation.x = -Math.PI / 2; phFloor.position.y = 0.05;
  const phDome = new THREE.Mesh(new THREE.SphereGeometry(22, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: makeSpaceTex(), side: THREE.BackSide }));
  planetariumHall.add(phFloor, phDome, new THREE.HemisphereLight(0xbae6fd, 0x1e1b4b, 1.55));
  const solarCenter = new THREE.Group(); solarCenter.position.set(0, 4.2, -2);
  solarCenter.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 20), new THREE.MeshBasicMaterial({ color: 0xfef08a })));
  window._solarPlanets = [];
  [{ r: 2.3, sz: 0.22, col: 0x94a3b8, spd: 0.0022 }, { r: 3.3, sz: 0.34, col: 0xfde047, spd: 0.0016 }, { r: 4.5, sz: 0.38, col: 0x38bdf8, spd: 0.0012 }, { r: 5.7, sz: 0.30, col: 0xef4444, spd: 0.0009 }, { r: 7.4, sz: 0.72, col: 0xfb923c, spd: 0.0005 }, { r: 9.4, sz: 0.58, col: 0xfacc15, spd: 0.00035, ring: true }].forEach((pl, idx) => {
    const orb = new THREE.Mesh(new THREE.RingGeometry(pl.r - 0.03, pl.r + 0.03, 48), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, side: THREE.DoubleSide })); orb.rotation.x = Math.PI / 2;
    const pGroup = new THREE.Group(); pGroup.add(new THREE.Mesh(new THREE.SphereGeometry(pl.sz, 16, 16), new THREE.MeshStandardMaterial({ color: pl.col, emissive: pl.col, emissiveIntensity: 0.35 })));
    if (pl.ring) { const sRing = new THREE.Mesh(new THREE.RingGeometry(pl.sz * 1.4, pl.sz * 2.2, 28), new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.7, side: THREE.DoubleSide })); sRing.rotation.x = 1.2; pGroup.add(sRing); }
    solarCenter.add(orb, pGroup); window._solarPlanets.push({ m: pGroup, r: pl.r, spd: pl.spd, phase: idx * 1.1 });
  });
  planetariumHall.add(solarCenter);
  window._planetGates = [];
  [
    { id: 'moon', title: 'ПОРТАЛ: ЛУНА', sub: 'Гравитация 0.16g • Море Спокойствия', info: 'ЛУНА — естественный спутник Земли.\n• Расстояние: 384 400 км\n• Гравитация: в 6 раз слабее земной (прыжки в скафандре в 3 раза выше!)\n• Температура: от -173 °C до +127 °C.', x: -8.5, col: 0xe2e8f0, hex: '#E2E8F0', gCol: 0x64748b },
    { id: 'mars', title: 'ПОРТАЛ: МАРС', sub: 'Красная планета • Гора Олимп', info: 'МАРС — четвёртая планета от Солнца.\n• Высота вулкана Олимп: 21,9 км (самая высокая гора Солнечной системы)\n• Атмосфера: углекислый газ, полярные шапки из водяного льда.', x: 0, col: 0xef4444, hex: '#EF4444', gCol: 0x9a3412 },
    { id: 'titan', title: 'ПОРТАЛ: ТИТАН', sub: 'Спутник Сатурна • Метановые моря', info: 'ТИТАН — крупнейший спутник Сатурна.\n• Единственный спутник с плотной атмосферой и озёрами из жидкого метана.\n• В небе сияют величественные кольца Сатурна.', x: 8.5, col: 0xfacc15, hex: '#FACC15', gCol: 0x854d0e }
  ].forEach(pg => {
    const gObj = new THREE.Group(); gObj.position.set(pg.x, 0, -14.5);
    const fDoor = new THREE.Mesh(new THREE.BoxGeometry(2.3, 3.3, 0.35), brassMatNY); fDoor.position.y = 1.65;
    const gDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 2.95), new THREE.MeshBasicMaterial({ color: pg.col, transparent: true, opacity: 0.55, side: THREE.DoubleSide })); gDoor.position.set(0, 1.6, 0.2);
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.3), new THREE.MeshBasicMaterial({ map: makeSignTex(pg.title, pg.sub, '#060913', pg.hex), side: THREE.DoubleSide })); poster.position.set(0, 4.1, 0.1);
    gObj.add(fDoor, gDoor, poster); planetariumHall.add(gObj); window._planetGates.push({ ...pg, wx: pg.x, wz: -234.5 });
  });
  const phExit = new THREE.Group(); phExit.position.set(0, 0, 16.5);
  const exF = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3.3, 0.35), brassMatNY); exF.position.y = 1.65;
  const exS = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.85), new THREE.MeshBasicMaterial({ map: makeSignTex('ВЫХОД В СКВЕР ЛЕНИНА', 'ВЕРНУТЬСЯ В НЕО-УФУ', '#060913', '#38BDF8'), side: THREE.DoubleSide })); exS.position.y = 3.95;
  phExit.add(exF, exS); planetariumHall.add(phExit);
  // 2 информационных стенда об Уфимском Планетарии внутри зала
  [
    { x: -13.5, z: -2, rot: Math.PI / 2, t1: 'УФИМСКИЙ ПЛАНЕТАРИЙ (1964)', t2: 'ПР. ОКТЯБРЯ, 79/2 • КУПОЛ 8 М' },
    { x: 13.5, z: -2, rot: -Math.PI / 2, t1: 'КОСМОС И БАШКОРТОСТАН', t2: 'ЮРИЙ ГАГАРИН И АСТРОНОМИЯ РБ' }
  ].forEach(sb => {
    const st = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.8, 0.18), new THREE.MeshBasicMaterial({ map: makeSignTex(sb.t1, sb.t2, '#090d16', '#38BDF8') }));
    st.position.set(sb.x, 2.1, sb.z); st.rotation.y = sb.rot; planetariumHall.add(st);
  });
  // 6 посетителей планетария (взрослые и дети с руками и ногами), гуляющие вокруг Солнечной системы
  window._planetariumWalkers = [];
  [[0x0284c7, 1.15, -6, 6, 5.5], [0xd97757, 1.15, 6, 5, 5.8], [0x22c55e, 0.78, -4.5, 7.5, 5.5], [0xfacc15, 0.75, 4.8, 6.8, 5.8], [0xa855f7, 1.12, 0, 8.5, 6.2], [0x38bdf8, 0.76, 1.5, 9.2, 6.2]].forEach(([col, sc, wx, wz, rad], wi) => {
    const g = new THREE.Group(); g.position.set(wx, 0.08, wz); g.scale.setScalar(sc);
    const cMat = new THREE.MeshBasicMaterial({ color: col }), sMat = new THREE.MeshBasicMaterial({ color: 0xfde6d8 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.85, 12), cMat); body.position.y = 0.95;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), sMat); head.position.y = 1.56;
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.54, 10), cMat); armL.position.set(-0.27, 1.05, 0);
    const handL = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), sMat); handL.position.set(-0.27, 0.76, 0);
    const armR = armL.clone(); armR.position.x = 0.27;
    const handR = handL.clone(); handR.position.x = 0.27;
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.56, 10), new THREE.MeshBasicMaterial({ color: 0x0f172a })); legL.position.set(-0.11, 0.28, 0);
    const legR = legL.clone(); legR.position.x = 0.11;
    g.add(body, head, armL, handL, armR, handR, legL, legR); planetariumHall.add(g);
    window._planetariumWalkers.push({ m: g, legL, legR, armL, armR, cx: 0, cz: -1, r: rad, ang: wi * 1.05, spd: 0.004 });
  });
  scene.add(planetariumHall);

  const planetSurface = new THREE.Group(); planetSurface.position.set(220, 0, -220);
  const pGroundMat = new THREE.MeshStandardMaterial({ color: 0x64748b, bumpMap: roadBump, bumpScale: 0.18, roughness: 0.9 });
  const pGround = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), pGroundMat); pGround.rotation.x = -Math.PI / 2; pGround.position.y = 0.05;
  const pSky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 20), new THREE.MeshBasicMaterial({ map: makeSpaceTex(), side: THREE.BackSide, fog: false }));
  const lander = new THREE.Group(); lander.position.set(-5, 0, -6);
  const ldGold = new THREE.MeshLambertMaterial({ color: 0xd97706 }), ldSilver = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }), ldDark = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const ldBase = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.85, 1.15, 8), ldGold); ldBase.position.y = 1.15;
  const ldCabin = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.45, 1.35, 8), ldSilver); ldCabin.position.y = 2.35;
  const ldNozzle = new THREE.Mesh(new THREE.ConeGeometry(0.65, 0.75, 12, 1, true), ldDark); ldNozzle.position.y = 0.45;
  const ldDish = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.08, 0.22, 12), ldSilver); ldDish.position.set(0.75, 3.25, 0.4); ldDish.rotation.x = 0.55;
  [0.78, 2.35, 3.92, 5.49].forEach(ang => {
    const lx = Math.cos(ang) * 1.95, lz = Math.sin(ang) * 1.95;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.45, 6), ldDark); leg.position.set(lx * 0.82, 0.68, lz * 0.82); leg.lookAt(-5 + lx * 1.3, 0, -6 + lz * 1.3); leg.rotateX(Math.PI / 2);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.08, 10), ldGold); pad.position.set(lx, 0.06, lz); lander.add(leg, pad);
  });
  lander.add(ldBase, ldCabin, ldNozzle, ldDish);

  const rover = new THREE.Group(); rover.position.set(5.5, 0, -4); rover.rotation.y = -0.45;
  const rvWhite = new THREE.MeshLambertMaterial({ color: 0xd6d3d1 }), rvDark = new THREE.MeshLambertMaterial({ color: 0x1e293b });
  const rvShape = new THREE.Shape(); rvShape.moveTo(-1.1, 0.65); rvShape.lineTo(0.85, 0.65); rvShape.lineTo(1.15, 0.95); rvShape.lineTo(1.15, 1.25); rvShape.lineTo(-0.55, 1.25); rvShape.lineTo(-0.85, 1.55); rvShape.lineTo(-1.25, 1.45); rvShape.closePath();
  const rvGeo = new THREE.ExtrudeGeometry(rvShape, { depth: 1.24, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 3 }); rvGeo.rotateY(Math.PI / 2); rvGeo.translate(-0.62, 0, 0);
  rover.add(new THREE.Mesh(rvGeo, rvWhite));
  [-0.82, 0.82].forEach(wx => [-0.95, 0.05, 1.05].forEach(wz => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.28, 14), rvDark); wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.32, wz);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.3, 10), rvWhite); hub.rotation.z = Math.PI / 2; hub.position.set(wx, 0.32, wz);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.68, 6), rvDark); strut.position.set(wx * 0.85, 0.58, wz * 0.85); strut.rotation.z = wx < 0 ? -0.35 : 0.35;
    rover.add(wh, hub, strut);
  }));
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.95, 8), rvWhite); mast.position.set(0.35, 1.65, 0.72);
  const camHead = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.32), rvWhite); camHead.position.set(0.35, 2.15, 0.75);
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 12), rvDark); camLens.rotation.x = Math.PI / 2; camLens.position.set(0.44, 2.15, 0.92);
  const camEye = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), new THREE.MeshBasicMaterial({ color: 0x38bdf8 })); camEye.position.set(0.44, 2.15, 0.97);
  const rvArm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.05, 1.12), new THREE.Vector3(0.15, 1.55, 1.75), new THREE.Vector3(0.25, 0.65, 2.25)]), 14, 0.055, 8, false), rvWhite);
  const drillHead = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.28, 0.34), rvDark); drillHead.position.set(0.25, 0.52, 2.32);
  const targetRock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.48, 1), new THREE.MeshLambertMaterial({ color: 0x451a03 })); targetRock.scale.set(1.25, 0.85, 1.1); targetRock.position.set(0.32, 0.36, 2.82);
  rover.add(mast, camHead, camLens, camEye, rvArm, drillHead, targetRock);
  window._planetRover = rover;
  const retPortal = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.9), new THREE.MeshBasicMaterial({ map: makeSignTex('ШЛЮЗ ВОЗВРАТА', 'НАЖМИ «ДЕЙСТВИЕ» ДЛЯ ВОЗВРАТА В ПЛАНЕТАРИЙ', '#060913', '#38BDF8'), side: THREE.DoubleSide })); retPortal.position.set(-5, 3.6, -6);
  const earthTex = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
    const oc = g.createLinearGradient(0, 0, 0, 256); oc.addColorStop(0, '#0369a1'); oc.addColorStop(0.5, '#0284c7'); oc.addColorStop(1, '#075985');
    g.fillStyle = oc; g.fillRect(0, 0, 512, 256);
    const drawLand = (pts, col) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
    drawLand([[240,45],[330,38],[420,52],[445,95],[385,125],[335,112],[295,128],[255,105]], '#15803d');
    drawLand([[255,115],[315,118],[335,165],[305,215],[278,205],[262,155]], '#65a30d');
    drawLand([[65,48],[145,42],[165,88],[125,118],[85,98]], '#166534'); drawLand([[118,125],[162,135],[175,188],[145,228],[125,195]], '#15803d');
    g.fillStyle = 'rgba(255,255,255,0.88)'; g.fillRect(0, 0, 512, 16); g.fillRect(0, 240, 512, 16);
    for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(255,255,255,0.48)'; g.beginPath(); g.ellipse((i * 83) % 480 + 16, 36 + (i * 37) % 184, 34 + (i % 3) * 14, 7, 0.18, 0, Math.PI * 2); g.fill(); }
    return new THREE.CanvasTexture(c);
  })();
  const skyEarth = new THREE.Group();
  skyEarth.add(new THREE.Mesh(new THREE.SphereGeometry(7.2, 32, 24), new THREE.MeshBasicMaterial({ map: earthTex, fog: false })), new THREE.Mesh(new THREE.RingGeometry(7.2, 8.2, 36), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35, side: THREE.DoubleSide, fog: false })));
  skyEarth.position.set(-14, 28, -38); skyEarth.visible = false;

  const skyMars = new THREE.Group();
  const makeMoonRock = (pts, d, bev, col1, col2, pos) => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
    const gr = g.createRadialGradient(54, 48, 8, 64, 64, 70); gr.addColorStop(0, col1); gr.addColorStop(1, col2); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(0.28, 0.28); tx.offset.set(0.5, 0.5);
    const sh = new THREE.Shape(); pts.forEach(([x, y], i) => i ? sh.lineTo(x, y) : sh.moveTo(x, y)); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5 }); geo.center();
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tx, fog: false })); m.position.set(...pos); return m;
  };
  const phobos = makeMoonRock([[0.25,2.2],[1.6,2.0],[2.2,0.8],[2.3,-0.5],[1.5,-1.8],[-0.8,-2.1],[-2.0,-0.8],[-1.8,1.4],[-0.6,1.6]], 1.4, 0.7, '#a8a29e', '#292524', [-12, 23, -32]);
  const deimos = makeMoonRock([[-0.3,1.3],[0.9,1.1],[1.5,0.2],[1.4,-0.4],[0.2,-1.1],[-1.2,-0.5],[-1.1,0.8]], 0.9, 0.5, '#fef9c3', '#574638', [14, 28, -36]);
  skyMars.add(phobos, deimos); skyMars.visible = false;

  const skySaturn = new THREE.Group();
  const satRing = new THREE.Mesh(new THREE.RingGeometry(14.5, 24.5, 48), new THREE.MeshBasicMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.72, side: THREE.DoubleSide, fog: false })); satRing.rotation.set(1.18, 0.25, 0);
  skySaturn.add(new THREE.Mesh(new THREE.SphereGeometry(11.5, 32, 24), new THREE.MeshBasicMaterial({ color: 0xfde047, fog: false })), satRing);
  skySaturn.position.set(6, 30, -40); skySaturn.visible = false;

  const makeDomeSky = (cols) => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256); cols.forEach(([st, col]) => gr.addColorStop(st, col)); g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
    const m = new THREE.Mesh(new THREE.SphereGeometry(180, 28, 16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.BackSide, fog: false })); m.visible = false; return m;
  };
  const marsSkyDome = makeDomeSky([[0, '#3b1d0e'], [0.35, '#7c3a18'], [0.75, '#c26d38'], [1, '#d99b66']]);
  const titanSkyDome = makeDomeSky([[0, '#451a03'], [0.4, '#92400e'], [0.8, '#d97706'], [1, '#fbbf24']]);
  const olympusGrp = new THREE.Group(); olympusGrp.position.set(0, 0, -42); olympusGrp.visible = false;
  const olBase = new THREE.Mesh(new THREE.CylinderGeometry(14, 38, 9, 24), new THREE.MeshLambertMaterial({ color: 0x7c2d12 })); olBase.scale.set(1.4, 1, 0.8); olBase.position.y = 4.5;
  const olTop = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 14.5, 6.5, 22), new THREE.MeshLambertMaterial({ color: 0x9a3412 })); olTop.scale.set(1.3, 1, 0.8); olTop.position.y = 12.0;
  olympusGrp.add(olBase, olTop);

  window._planetSkyBodies = { moon: skyEarth, mars: skyMars, titan: skySaturn, satRing, phobos, deimos, marsSkyDome, titanSkyDome, olympusGrp, pSky };
  planetSurface.add(pGround, pSky, marsSkyDome, titanSkyDome, olympusGrp, lander, rover, retPortal, skyEarth, skyMars, skySaturn, new THREE.HemisphereLight(0xfde68a, 0x451a03, 0.95));
  for (let cr = 0; cr < 14; cr++) {
    const ang = (cr / 14) * Math.PI * 2, dist = 9 + (cr % 3) * 6;
    const crater = new THREE.Mesh(new THREE.TorusGeometry(1.6 + (cr % 3) * 0.7, 0.35, 8, 20), pGroundMat); crater.rotation.x = Math.PI / 2; crater.position.set(Math.cos(ang) * dist, 0.15, Math.sin(ang) * dist); planetSurface.add(crater);
  }
  scene.add(planetSurface);
  window._pGroundMat = pGroundMat;
};
