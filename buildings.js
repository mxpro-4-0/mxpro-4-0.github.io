window.buildBuildingsModule = function (scene, roadBump, makeSignTex, stoneMatNY, ironMatNY, brassMatNY, propColliders, railSteelMat) {
  // 1. Монумент Салавату Юлаеву на зелёном холме над рекой Белой 
  const salavatHill = new THREE.Group(); salavatHill.position.set(0, 0, 39.5); salavatHill.rotation.y = Math.PI;
  const greenMound = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 13.5, 4.2, 24), new THREE.MeshLambertMaterial({ color: 0x0a4f1c })); greenMound.position.y = 2.1;
  const graniteBase1 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.2, 8.8), new THREE.MeshStandardMaterial({ color: 0x991b1b, bumpMap: roadBump, bumpScale: 0.06, roughness: 0.4 })); graniteBase1.position.y = 5.1;
  const graniteBase2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 3.8, 7.2), new THREE.MeshStandardMaterial({ color: 0xb91c1c, bumpMap: roadBump, bumpScale: 0.06, roughness: 0.35 })); graniteBase2.position.y = 8.0;
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b6e52, metalness: 0.45, roughness: 0.48, flatShading: true });
  const statue = new THREE.Group(); statue.position.set(0, 9.95, 0);
  const bPlate = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.34, 6.4), bronzeMat); bPlate.position.set(0, 0.17, 0.15);
  const fBox = (w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bronzeMat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  const fPrism = (rt, rb, h, seg, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), bronzeMat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
  statue.add(
    bPlate, fPrism(0.76, 0.92, 1.85, 6, 0, 2.75, 0.95, 1.38), fPrism(0.72, 0.78, 1.75, 6, 0, 2.68, -0.55, 1.62), fPrism(0.55, 0.78, 1.25, 6, 0, 2.55, -1.75, 1.88),
    fPrism(0.52, 0.74, 1.45, 5, 0, 3.65, 1.85, 0.42), fPrism(0.36, 0.54, 1.25, 5, 0, 4.75, 2.25, -0.18), fPrism(0.18, 0.42, 1.35, 5, 0, 4.85, 1.98, 2.72),
    fBox(0.26, 1.25, 0.32, -0.52, 1.85, 1.75, 0.48), fBox(0.2, 1.25, 0.24, -0.52, 0.85, 2.45, 0.42), fBox(0.26, 1.15, 0.32, 0.52, 2.05, 1.75, 0.78), fBox(0.2, 1.05, 0.24, 0.52, 1.45, 1.95, -0.55),
    fBox(0.32, 1.35, 0.42, -0.55, 1.85, -1.85, -0.35), fBox(0.22, 1.25, 0.26, -0.55, 0.82, -2.02, 0.12), fBox(0.32, 1.35, 0.42, 0.55, 1.85, -1.55, -0.32), fBox(0.22, 1.25, 0.26, 0.55, 0.82, -1.68, 0.1),
    fPrism(0.28, 0.18, 1.15, 5, 0, 2.75, -2.75, -1.15), fPrism(0.16, 0.28, 1.55, 5, 0, 1.55, -3.25, 0.15),
    fPrism(0.56, 0.44, 1.75, 6, 0, 4.05, -0.1, 0.08, 0.45, -0.05), fPrism(0.28, 0.32, 0.52, 6, -0.05, 5.18, -0.05, 0, 0.35), fPrism(0.06, 0.42, 0.76, 6, -0.05, 5.78, -0.05, -0.12, 0.35),
    fPrism(0.04, 0.14, 1.35, 4, -0.18, 4.95, -0.88, -0.85, 0.2, 0.15), fPrism(0.04, 0.14, 1.35, 4, 0.08, 4.92, -0.85, -0.82, -0.15, -0.1),
    fBox(0.22, 1.05, 0.24, -0.68, 5.15, 0.05, 0.18, 0, 0.55), fBox(0.18, 1.05, 0.2, -1.08, 6.05, 0.22, 0.15, 0, 0.22), fBox(0.06, 1.65, 0.06, -1.25, 5.65, -0.08, -0.35, 0, -0.12),
    fBox(0.2, 1.15, 0.22, 0.38, 4.55, 0.65, 1.25, -0.25), fBox(0.06, 0.14, 1.85, 0.48, 3.05, -0.95, -0.58, 0.08)
  );
  const spotLightRing = new THREE.Mesh(new THREE.RingGeometry(4.5, 5.2, 24), new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide })); spotLightRing.rotation.x = -Math.PI / 2; spotLightRing.position.y = 9.95;
  const crestPlate = buildVectorMesh('shieldCrest', 0.25, 0.06, new THREE.MeshBasicMaterial({ color: 0x064e3b }), 1.45); crestPlate.position.set(0, 7.8, 3.68);
  const hornOrn = buildVectorMesh('kuskArHorn', 0.28, 0.05, brassMatNY, 1.55); hornOrn.position.set(0, 7.75, 3.82);
  loadExternalGlb('./salavat.glb', statue, 1.0, null);
  salavatHill.add(greenMound, graniteBase1, graniteBase2, crestPlate, hornOrn, spotLightRing, statue); scene.add(salavatHill);

  // 2. Соборная мечеть «Ар-Рахим» (снаружи)
  const mosqueGrp = new THREE.Group(); mosqueGrp.position.set(-29, 0, 36); mosqueGrp.rotation.y = Math.PI * 0.78;
  const mBase = new THREE.Mesh(new THREE.BoxGeometry(11.5, 5.2, 11.5), stoneMatNY); mBase.position.y = 2.6;
  const mDrum = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.4, 2.2, 24), stoneMatNY); mDrum.position.y = 6.3;
  const mDome = new THREE.Mesh(new THREE.SphereGeometry(4.35, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), brassMatNY); mDome.position.y = 7.4;
  const mSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, 2.2, 8), brassMatNY); mSpire.position.y = 12.6;
  [[-5.6, -5.6], [5.6, -5.6], [-5.6, 5.6], [5.6, 5.6]].forEach(([mx, mz]) => {
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 15.5, 16), stoneMatNY); sh.position.set(mx, 7.75, mz);
    const bl = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.12, 8, 20), brassMatNY); bl.rotation.x = Math.PI / 2; bl.position.set(mx, 11.5, mz);
    const tp = new THREE.Mesh(new THREE.ConeGeometry(0.72, 2.4, 16), brassMatNY); tp.position.set(mx, 16.7, mz); mosqueGrp.add(sh, bl, tp);
  });
  const mDoorL = new THREE.Mesh(new THREE.BoxGeometry(1.3, 3.4, 0.35), brassMatNY); mDoorL.position.set(-0.66, 1.7, 5.8);
  const mDoorR = mDoorL.clone(); mDoorR.position.x = 0.66;
  const mSign = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.25), new THREE.MeshBasicMaterial({ map: makeSignTex('МЕЧЕТЬ «АР-РАХИМ»', 'УФА • ИСТОРИЯ ИСЛАМА В РОССИИ'), side: THREE.DoubleSide })); mSign.position.set(0, 4.4, 6.05);
  mosqueGrp.add(mBase, mDrum, mDome, mSpire, mDoorL, mDoorR, mSign); window._mosqueDoors = [mDoorL, mDoorR];
  scene.add(mosqueGrp); propColliders.push({ x: -29, z: 36, hx: 6.4, hz: 6.4 });
  const makeReadableBoard = (head, lines) => {
    const c = document.createElement('canvas'); c.width = 768; c.height = 512; const g = c.getContext('2d');
    g.fillStyle = '#0f172a'; g.fillRect(0, 0, 768, 512); g.strokeStyle = '#facc15'; g.lineWidth = 12; g.strokeRect(12, 12, 744, 488);
    g.fillStyle = '#facc15'; g.font = 'bold 34px system-ui, sans-serif'; g.textAlign = 'center'; g.fillText(head, 384, 68);
    g.fillStyle = '#faf9f5'; g.font = '600 26px system-ui, sans-serif'; g.textAlign = 'left'; lines.forEach((ln, li) => g.fillText(ln, 44, 136 + li * 46));
    return new THREE.CanvasTexture(c);
  };
  const buildTempleExitDoor = (grp) => {
    const pL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 3.6, 0.5), stoneMatNY); pL.position.set(-1.55, 1.8, 12.7);
    const pR = pL.clone(); pR.position.x = 1.55;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.24, 10, 24, Math.PI), brassMatNY); arch.position.set(0, 3.55, 12.7);
    const dMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.55 });
    const lL = new THREE.Mesh(new THREE.BoxGeometry(1.32, 3.45, 0.22), dMat); lL.position.set(-0.68, 1.72, 12.75);
    const lR = lL.clone(); lR.position.x = 0.68;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.85), new THREE.MeshBasicMaterial({ map: makeSignTex('ВЫХОД НА ПЛОЩАДЬ УФЫ', 'ПОДОЙДИТЕ К ДВЕРИ'), side: THREE.DoubleSide })); sign.position.set(0, 5.45, 12.5); sign.rotation.y = Math.PI;
    grp.add(pL, pR, arch, lL, lR, sign);
  };
  // Внутренний зал мечети «Ар-Рахим»
  const mosqueHall = new THREE.Group(); mosqueHall.position.set(-220, 0, 0);
  const mhFloor = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, 0.2, 32), new THREE.MeshLambertMaterial({ color: 0x5c4033 })); mhFloor.position.y = 0.05;
  const mhDome = new THREE.Mesh(new THREE.SphereGeometry(13.8, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x064e3b, side: THREE.BackSide })); mhDome.position.y = 7.4;
  const mhWalls = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, 7.5, 32, 1, true), new THREE.MeshLambertMaterial({ color: 0x8c7a65, side: THREE.BackSide })); mhWalls.position.y = 3.75;
  const mihrab = new THREE.Mesh(new THREE.BoxGeometry(3.8, 5.4, 0.6), new THREE.MeshLambertMaterial({ color: 0x064e3b })); mihrab.position.set(0, 2.7, -12.6);
  const mihrabFr = new THREE.Mesh(new THREE.BoxGeometry(4.1, 5.6, 0.45), new THREE.MeshLambertMaterial({ color: 0xb45309 })); mihrabFr.position.set(0, 2.8, -12.72);
  mosqueHall.add(mhFloor, mhDome, mhWalls, mihrabFr, mihrab, new THREE.HemisphereLight(0xfde68a, 0x292524, 1.15));
  const makeRugTex = (bg) => { const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, 128, 256); g.strokeStyle = '#d97706'; g.lineWidth = 8; g.strokeRect(8, 8, 112, 240); return new THREE.CanvasTexture(c); };
  [-4.8, 0, 4.8].forEach(cx => {
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(4.1, 16.5), new THREE.MeshLambertMaterial({ map: makeRugTex(cx === 0 ? '#6b141a' : '#065f46') }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(cx, 0.18, -1.5); mosqueHall.add(rug);
  });
  window._mosqueBoards = [
    { x: -8.5, z: -5.5, rot: 0.45, title: '1. Волжская Булгария (922 год)', head: 'ПРИНЯТИЕ ИСЛАМА В 922 ГОДУ', lines: ['• В 922 г. при хане Алмуше ислам стал', '  государственной религией Волжской Булгарии.', '• В её состав входили земли исторического', '  Башкортостана и Среднего Поволжья.'], full: 'В 922 году при хане Алмуше ислам был официально принят как государственная религия Волжской Булгарии.' },
    { x: -3.8, z: -9.5, rot: 0.18, title: '2. Оренбургское духовное собрание в Уфе (1788 г.)', head: 'УФА — ДУХОВНЫЙ ЦЕНТР С 1788 ГОДА', lines: ['• В 1788 г. указом Екатерины II в Уфе', '  учреждено Духовное собрание мусульман.', '• Уфа стала первым официальным центром', '  исламского просвещения в России.'], full: 'Указом императрицы Екатерины II в 1788 году в Уфе было учреждено Оренбургское магометанское духовное собрание.' },
    { x: 8.5, z: -5.5, rot: -0.45, title: '3. Соборная мечеть «Ар-Рахим» и единство РФ', head: 'СОБОРНАЯ МЕЧЕТЬ «АР-РАХИМ» В УФЕ', lines: ['• Один из крупнейших храмов России', '  и символ духовного наследия Уфы.', '• Вместе с православными храмами мечеть', '  олицетворяет мир и согласие народов.'], full: 'Соборная мечеть «Ар-Рахим» в Уфе является символом мира и духовного согласия народов России.' }
  ];
  window._mosqueBoards.forEach(mb => { const b = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.1, 0.14), new THREE.MeshBasicMaterial({ map: makeReadableBoard(mb.head, mb.lines) })); b.position.set(mb.x, 2.25, mb.z); b.rotation.y = mb.rot; mosqueHall.add(b); });
  const arabTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#064e3b'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#facc15'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236); g.fillStyle = '#fef08a'; g.font = 'bold 48px serif'; g.textAlign = 'center'; g.fillText('الله أكبر وعظيم', 256, 125); g.fillStyle = '#d6c7b2'; g.font = '600 20px system-ui'; g.fillText('АЛЛАХ ВСЕМОГУЩИЙ И ВЕЛИКИЙ', 256, 185); return new THREE.CanvasTexture(c); })();
  [[-11.8, -3.5, Math.PI / 2], [11.8, -3.5, -Math.PI / 2], [-7.5, -10.8, 0.55], [7.5, -10.8, -0.55]].forEach(([ax, az, ry]) => {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.85, 0.16), brassMatNY); fr.position.set(ax, 4.4, az); fr.rotation.y = ry;
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 1.5), new THREE.MeshBasicMaterial({ map: arabTex })); pic.position.set(0, 0, 0.09); fr.add(pic); mosqueHall.add(fr);
  });
  [[-2.6, 11.2, 0x1c1917], [-2.1, 10.6, 0x78350f], [2.1, 11.2, 0x0f172a], [2.6, 10.6, 0x451a03]].forEach(([sx, sz, col]) => [-0.11, 0.11].forEach(dx => { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.34), new THREE.MeshLambertMaterial({ color: col })); sh.position.set(sx + dx, 0.22, sz); mosqueHall.add(sh); }));
  [[-4.8, -3.5, 0x1e3a8a], [-4.8, 1.2, 0x065f46], [4.8, -3.5, 0x334155], [4.8, 1.2, 0x1e293b]].forEach(([px, pz, rCol]) => {
    const pr = new THREE.Group(); pr.position.set(px, 0.2, pz); pr.rotation.y = Math.PI;
    const rMat = new THREE.MeshLambertMaterial({ color: rCol }), sMat = new THREE.MeshLambertMaterial({ color: 0xfde6d8 });
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.72, 12), rMat); torso.rotation.x = 1.28; torso.position.set(0, 0.34, 0.12);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 12), sMat); hd.position.set(0, 0.18, 0.54);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.1, 12), new THREE.MeshBasicMaterial({ color: 0x065f46 })); cap.position.set(0, 0.28, 0.56);
    [-0.14, 0.14].forEach(lx => { const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.54, 10), rMat); shin.rotation.x = Math.PI / 2; shin.position.set(lx, 0.08, -0.34); const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, 0.2), new THREE.MeshLambertMaterial({ color: 0xd6d3d1 })); foot.position.set(lx, 0.06, -0.62); pr.add(shin, foot); });
    [-0.26, 0.26].forEach(ax => { const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.44, 10), rMat); arm.rotation.x = 0.75; arm.position.set(ax, 0.22, 0.34); const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), sMat); hand.position.set(ax, 0.07, 0.52); pr.add(arm, hand); });
    pr.add(torso, hd, cap); mosqueHall.add(pr);
  });
  buildTempleExitDoor(mosqueHall); scene.add(mosqueHall);
  // 3. Собор Рождества Богородицы (нежно-голубой снаружи + интерьер, прихожане, имам и священник)
  const churchGrp = new THREE.Group(); churchGrp.position.set(29, 0, 36); churchGrp.rotation.y = -Math.PI * 0.78;
  const churchBlueMat = new THREE.MeshLambertMaterial({ color: 0x60a5fa }), turquoiseMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45, roughness: 0.3 });
  const cBase = new THREE.Mesh(new THREE.BoxGeometry(10.5, 5.4, 11.5), churchBlueMat); cBase.position.y = 2.7;
  const cDrum = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 2.6, 20), churchBlueMat); cDrum.position.y = 6.7;
  const cDome = new THREE.Mesh(new THREE.SphereGeometry(3.45, 24, 16), turquoiseMat); cDome.scale.set(1, 1.18, 1); cDome.position.y = 8.4;
  const cGoldTop = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.8, 12), brassMatNY); cGoldTop.position.y = 11.8;
  [[-3.8, -3.8], [3.8, -3.8], [-3.8, 3.8], [3.8, 3.8]].forEach(([cx, cz]) => {
    const smD = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.9, 1.6, 14), stoneMatNY); smD.position.set(cx, 6.2, cz);
    const smM = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), turquoiseMat); smM.scale.set(1, 1.25, 1); smM.position.set(cx, 7.2, cz);
    const smS = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.1, 8), brassMatNY); smS.position.set(cx, 8.6, cz); churchGrp.add(smD, smM, smS);
  });
  const bellTower = new THREE.Mesh(new THREE.BoxGeometry(3.2, 11.5, 3.2), churchBlueMat); bellTower.position.set(0, 5.75, 5.2);
  const bellRoof = new THREE.Mesh(new THREE.ConeGeometry(2.3, 4.2, 4), turquoiseMat); bellRoof.rotation.y = Math.PI / 4; bellRoof.position.set(0, 13.5, 5.2);
  const bellSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.0, 8), brassMatNY); bellSpire.position.set(0, 16.2, 5.2);
  const cDoorL = new THREE.Mesh(new THREE.BoxGeometry(1.2, 3.2, 0.35), brassMatNY); cDoorL.position.set(-0.62, 1.6, 6.85);
  const cDoorR = cDoorL.clone(); cDoorR.position.x = 0.62;
  const cSign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.25), new THREE.MeshBasicMaterial({ map: makeSignTex('СОБОР БОГОРОДИЦЫ', 'УФА • ИСТОРИЯ ХРИСТИАНСТВА НА РУСИ'), side: THREE.DoubleSide })); cSign.position.set(0, 4.4, 7.05);
  churchGrp.add(cBase, cDrum, cDome, cGoldTop, bellTower, bellRoof, bellSpire, cDoorL, cDoorR, cSign); window._churchDoors = [cDoorL, cDoorR];
  scene.add(churchGrp); propColliders.push({ x: 29, z: 36, hx: 6.2, hz: 7.4 });

  const churchHall = new THREE.Group(); churchHall.position.set(220, 0, 0);
  const chFloor = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, 0.2, 32), new THREE.MeshLambertMaterial({ color: 0x451a03 })); chFloor.position.y = 0.05;
  const chDome = new THREE.Mesh(new THREE.SphereGeometry(13.8, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x1e3a8a, side: THREE.BackSide })); chDome.position.y = 7.4;
  const chWalls = new THREE.Mesh(new THREE.CylinderGeometry(13.8, 13.8, 7.5, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x8c6239, side: THREE.BackSide })); chWalls.position.y = 3.75;
  const iconostasis = new THREE.Mesh(new THREE.BoxGeometry(8.5, 5.4, 0.5), new THREE.MeshLambertMaterial({ color: 0x451a03 })); iconostasis.position.set(0, 2.7, -11.5);
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.3, 0.2), crossMat); crossV.position.set(0, 6.4, -11.3);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.22, 0.2), crossMat); crossH.position.set(0, 6.75, -11.3);
  const christMat = new THREE.MeshLambertMaterial({ color: 0xfde6d8 });
  const chBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.92, 10), christMat); chBody.position.set(0, 6.45, -11.12);
  const chHead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), christMat); chHead.position.set(0, 7.02, -11.08);
  const chArms = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.11, 0.11), christMat); chArms.position.set(0, 6.75, -11.12);
  churchHall.add(chFloor, chDome, chWalls, iconostasis, crossV, crossH, chBody, chHead, chArms, new THREE.HemisphereLight(0xfef3c7, 0x451a03, 1.35));
  window._churchBoards = [
    { x: -8.5, z: -4.5, rot: 0.45, title: '1. Крещение Руси (988 год)', head: 'КРЕЩЕНИЕ РУСИ В 988 ГОДУ', lines: ['• В 988 г. святой князь Владимир принял', '  христианство и крестил жителей Киева.', '• На Русь пришли кириллическая азбука,', '  летописание, каменное зодчество и школы.'], full: 'В 988 году святой равноапостольный князь Владимир принял христианство в Херсонесе и крестил жителей Киева.' },
    { x: -3.8, z: -8.8, rot: 0.18, title: '2. Православие в Уфе (с 1574 года)', head: 'ХРАМЫ УФЫ И ЮЖНОГО УРАЛА', lines: ['• С основания Уфимской крепости в 1574 г.', '  началось возведение первых храмов Уфы.', '• Кафедральный собор Рождества Богородицы', '  стал главным православным храмом края.'], full: 'С основанием Уфимской крепости в 1574 году началось строительство первых храмов на Южном Урале.' },
    { x: 8.5, z: -4.5, rot: -0.45, title: '3. Мир и добрососедство народов РФ', head: 'СОГЛАСИЕ КОНФЕССИЙ В РОССИИ', lines: ['• Веками православные соборы и мечети', '  стоят рядом на земле Башкортостана.', '• Взаимоуважение традиций укрепляет', '  единство и мир всех народов России.'], full: 'Веками православные храмы и мечети стоят рядом на земле Башкортостана, укрепляя взаимоуважение народов России.' }
  ];
  window._churchBoards.forEach(cb => { const b = new THREE.Mesh(new THREE.BoxGeometry(4.8, 3.1, 0.14), new THREE.MeshBasicMaterial({ map: makeReadableBoard(cb.head, cb.lines) })); b.position.set(cb.x, 2.25, cb.z); b.rotation.y = cb.rot; churchHall.add(b); });
  window._churchWalkers = [];
  [[-4.2, 2.5, 0xdc2626], [4.2, -1.5, 0x1d4ed8], [-2.8, -3.5, 0x065f46], [3.5, 3.2, 0x7c2d12]].forEach(([wx, wz, hatCol], wi) => {
    const pg = new THREE.Group(); pg.position.set(wx, 0.15, wz); const rMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 1.38, 12), rMat); robe.position.y = 0.72;
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 12), christMat); hd.position.y = 1.56;
    const scarf = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65), new THREE.MeshLambertMaterial({ color: hatCol })); scarf.position.y = 1.6;
    const aL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.56, 10), rMat); aL.position.set(-0.26, 1.06, 0.04); aL.rotation.z = 0.14;
    const aR = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.52, 10), rMat); aR.position.set(0.24, 1.14, 0.16); aR.rotation.x = -0.68;
    const cnd = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.3, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a })); cnd.position.set(0.24, 1.22, 0.36);
    const flm = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.11, 8), new THREE.MeshBasicMaterial({ color: 0xf97316 })); flm.position.set(0.24, 1.42, 0.36);
    pg.add(robe, hd, scarf, aL, aR, cnd, flm); churchHall.add(pg);
    window._churchWalkers.push({ m: pg, cx: wx * 0.6, cz: wz * 0.6, r: 2.2, ang: wi * 1.57, spd: 0.0028 });
  });
  buildTempleExitDoor(churchHall); scene.add(churchHall);
  // 4. Имам в мечети и Священник в соборе
  const buildCleric = (robeCol, hatType, x, z) => {
    const g = new THREE.Group(); const rMat = new THREE.MeshStandardMaterial({ color: robeCol, roughness: 0.55 }), sMat = new THREE.MeshStandardMaterial({ color: 0xfde6d8 });
    const rb = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.42, 1.48, 16), rMat); rb.position.y = 0.76;
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 16), sMat); hd.position.y = 1.72;
    const brd = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })); brd.rotation.x = Math.PI; brd.position.set(0, 1.48, 0.14);
    g.add(rb, hd, brd);
    if (hatType === 'turban') {
      const tb = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.095, 12, 20), new THREE.MeshBasicMaterial({ color: 0xffffff })); tb.rotation.x = Math.PI / 2; tb.position.y = 1.88; g.add(tb);
    } else {
      const ht = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.24, 16), rMat); ht.position.y = 1.94;
      const cv = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.04), brassMatNY); cv.position.set(0, 1.24, 0.29); g.add(ht, cv);
    }
    [-0.33, 0.33].forEach(ax => { const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.58, 12), rMat); arm.position.set(ax, 1.18, 0.06); g.add(arm); });
    g.position.set(x, 0.15, z); scene.add(g); return g;
  };
  const imamMesh = buildCleric(0x15803d, 'turban', -220.0, -3.8), priestMesh = buildCleric(0x09090b, 'hat', 222.8, -3.5);
  window._templeNpcs = [
    { name: 'Имам мечети «Ар-Рахим»', mesh: imamMesh, x: -220.0, z: -3.8, room: 'mosque', line: 'Салям алейкум! Мир вам! Добро пожаловать!' },
    { name: 'Священник Собора Богородицы', mesh: priestMesh, x: 222.8, z: -3.5, room: 'church', line: 'Мир вам, да пребудем все мы с Господом!' }
  ];

  // 5. Вокзалы, мост через Белую, геопарк «Торатау», Капова пещера и карта РБ
  const woodPlatMat = new THREE.MeshBasicMaterial({ color: 0x8c6239 });
  window._springButtons = []; window._stationClocks = [];
  const makeRailPortal = (px, pz, l1, l2, col) => {
    const pg = new THREE.Group(); pg.position.set(px, 0, pz);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.55, 10, 24, Math.PI), new THREE.MeshLambertMaterial({ color: 0x44403c })); arch.position.y = 2.4;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.2), new THREE.MeshBasicMaterial({ map: makeSignTex(l1, l2), side: THREE.DoubleSide })); sign.position.set(0, 6.2, 0);
    const vor = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.4), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.35, side: THREE.DoubleSide })); vor.position.y = 2.2;
    pg.add(arch, sign, vor); scene.add(pg);
  };
  const buildStation = (sx, t1, t2, p1, p2) => {
    const g = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 184), new THREE.MeshLambertMaterial({ color: 0x44403c })); tr.position.set(sx, 0.07, 27);
    const pl = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.42, 16), woodPlatMat); pl.position.set(sx + 2.9, 0.21, 0);
    const sb = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.3), new THREE.MeshBasicMaterial({ map: makeSignTex(t1, t2), side: THREE.DoubleSide })); sb.position.set(sx + 1.15, 2.9, 0); sb.rotation.y = -Math.PI / 2;
    g.add(tr, pl, sb); makeRailPortal(sx, -62, p1, 'ПОРТАЛ', 0x38bdf8); makeRailPortal(sx, 116, p2, 'ПОРТАЛ', 0xfacc15); scene.add(g); return g;
  };
  buildStation(43.6, 'ВОКЗАЛ «УФА»', 'ЭКСПРЕСС: ШИХАНЫ • ШУЛЬГАН-ТАШ', 'ПОРТАЛ: ШУЛЬГАН-ТАШ', 'ПОРТАЛ: ШИХАНЫ');
  const shihanWorld = buildStation(400, 'СТАНЦИЯ «ГОРА ТОРАТАУ»', 'ГЕОПАРК ЮНЕСКО', 'ПРИБЫТИЕ ИЗ УФЫ', 'ОТПРАВЛЕНИЕ: ШУЛЬГАН-ТАШ');
  const toratau = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 34, 28, 18), new THREE.MeshLambertMaterial({ color: 0x57534e })); toratau.position.set(468, 14, -14); shihanWorld.add(toratau);
  const shulganWorld = buildStation(-400, 'СТАНЦИЯ «ШУЛЬГАН-ТАШ»', 'КАПОВА ПЕЩЕРА • ПАЛЕОЛИТ', 'ПРИБЫТИЕ ИЗ ШИХАН', 'ОТПРАВЛЕНИЕ В УФУ');
  const cave = new THREE.Mesh(new THREE.BoxGeometry(34, 24, 42), new THREE.MeshLambertMaterial({ color: 0x44403c })); cave.position.set(-362, 12, -5); shulganWorld.add(cave);

  const rbMapGrp = new THREE.Group(); rbMapGrp.position.set(16, 0, 48); rbMapGrp.rotation.y = Math.PI * 0.85;
  const mapFrame = new THREE.Mesh(new THREE.BoxGeometry(5.1, 5.7, 0.28), brassMatNY); mapFrame.position.y = 3.65;
  const mapFace = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 5.4), new THREE.MeshBasicMaterial({ map: makeSignTex('РЕСПУБЛИКА БАШКОРТОСТАН', 'УФА • ТОРАТАУ • ШУЛЬГАН-ТАШ • ИРЕМЕЛЬ') })); mapFace.position.set(0, 3.65, 0.16);
  rbMapGrp.add(mapFrame, mapFace); scene.add(rbMapGrp); propColliders.push({ x: 16, z: 48, hx: 2.8, hz: 1.2 });
};
