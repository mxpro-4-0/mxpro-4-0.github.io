window.buildTrafficAndBotsModule = function (scene, makeSignTex, make3DNpc, ironMatNY, brassMatNY) {
  // 1. Ретро-трамвай №1 по внешнему бульвару
  const tramPts = [
    new THREE.Vector3(39.2, 0, -36), new THREE.Vector3(39.2, 0, 48),
    new THREE.Vector3(0, 0, 56), new THREE.Vector3(-39.2, 0, 48),
    new THREE.Vector3(-39.2, 0, -36), new THREE.Vector3(0, 0, -38)
  ];
  const tramCurve = new THREE.CatmullRomCurve3(tramPts, true, 'catmullrom', 0.3);
  const railM = new THREE.MeshBasicMaterial({ color: 0x475569 }), wireM = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  for (let i = 0; i < 160; i++) {
    const u = i / 160, p = tramCurve.getPointAt(u), tan = tramCurve.getTangentAt(u), nrm = new THREE.Vector3(-tan.z, 0, tan.x);
    [-0.55, 0.55].forEach(off => {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 2.4), railM);
      seg.position.set(p.x + nrm.x * off, 0.04, p.z + nrm.z * off); seg.rotation.y = Math.atan2(tan.x, tan.z); scene.add(seg);
    });
    const wireSeg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 2.4), wireM);
    wireSeg.position.set(p.x, 4.85, p.z); wireSeg.rotation.y = Math.atan2(tan.x, tan.z); scene.add(wireSeg);
    if (i % 16 === 0) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 5.1, 8), ironMatNY); pole.position.set(p.x + nrm.x * 1.65, 2.55, p.z + nrm.z * 1.65);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 0.08), ironMatNY); arm.position.set(p.x + nrm.x * 0.85, 4.9, p.z + nrm.z * 0.85); arm.rotation.y = Math.atan2(nrm.x, nrm.z);
      scene.add(pole, arm);
    }
  }
  const tramGrp = new THREE.Group();
  const tmRed = new THREE.MeshBasicMaterial({ color: 0x8f1319 }), tmCream = new THREE.MeshBasicMaterial({ color: 0xdfd3be });
  const tmRoofM = new THREE.MeshBasicMaterial({ color: 0x94a3b8 }), tmGlow = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.52 });
  const bodyShape = new THREE.Shape(); bodyShape.absarc(0, 3.05, 1.08, 0, Math.PI, false); bodyShape.absarc(0, -3.05, 1.08, Math.PI, Math.PI * 2, false); bodyShape.closePath();
  const extTram = (h, y, mat) => { const g = new THREE.ExtrudeGeometry(bodyShape, { depth: h, bevelEnabled: false }); g.rotateX(Math.PI / 2); const m = new THREE.Mesh(g, mat); m.position.y = y + h; return m; };
  const tmLower = extTram(0.95, 0.28, tmRed), tmBelt = extTram(0.11, 1.23, tmCream), tmRoof = extTram(0.24, 2.38, tmRoofM);
  const tmWinCore = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.02, 7.6), tmGlow); tmWinCore.position.y = 1.85;
  const tmDome = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 1.06, 7.6, 16), tmRoofM); tmDome.rotation.x = Math.PI / 2; tmDome.scale.set(1, 0.32, 1); tmDome.position.y = 2.62;
  for (let pz = -3.1; pz <= 3.1; pz += 0.62) [-1.06, 1.06].forEach(px => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.06, 0.14), tmCream); st.position.set(px, 1.86, pz); tramGrp.add(st); });
  [-4.11, 4.11].forEach(ez => {
    [-0.56, 0, 0.56].forEach(fx => { const fp = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.06, 0.12), tmCream); fp.position.set(fx, 1.86, ez); tramGrp.add(fp); });
    [-0.62, 0.62].forEach(lx => { const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 14), new THREE.MeshBasicMaterial({ color: 0xfef08a })); lamp.rotation.x = Math.PI / 2; lamp.position.set(lx, 0.88, ez + (ez > 0 ? 0.04 : -0.04)); tramGrp.add(lamp); });
    const numBox = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.34), new THREE.MeshBasicMaterial({ map: makeSignTex('№ 1', 'ВОКЗАЛ'), side: THREE.DoubleSide })); numBox.position.set(0, 2.84, ez + (ez > 0 ? -0.15 : 0.15)); tramGrp.add(numBox);
  });
  const pantM = new THREE.MeshBasicMaterial({ color: 0x3f1d1d });
  [[0.38, 3.25, -0.35], [-0.38, 3.25, -0.35], [0.38, 3.25, 0.35], [-0.38, 3.25, 0.35]].forEach(([px, py, pz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.25, 6), pantM); leg.position.set(px, py, pz); leg.rotation.x = pz < 0 ? -0.45 : 0.45; tramGrp.add(leg);
    const topArm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.25, 6), pantM); topArm.position.set(px * 0.8, py + 1.05, pz); topArm.rotation.x = pz < 0 ? 0.45 : -0.45; tramGrp.add(topArm);
  });
  const pantoBow = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.05, 0.16), pantM); pantoBow.position.set(0, 4.82, 0);
  tramGrp.add(tmLower, tmBelt, tmWinCore, tmRoof, tmDome, pantoBow);
  const tInit = tramCurve.getPointAt(0.24), tTan = tramCurve.getTangentAt(0.24);
  tramGrp.position.set(tInit.x, 0, tInit.z); tramGrp.rotation.y = Math.atan2(tTan.x, tTan.z); scene.add(tramGrp);
  window._tramObj = { m: tramGrp, curve: tramCurve, u: 0.24, bellCd: 0 };
  // 2. Электропоезд «Башкортостан»
  const trainGrp = new THREE.Group();
  const trGreenMat = new THREE.MeshLambertMaterial({ color: 0x14532d }), trDarkMat = new THREE.MeshLambertMaterial({ color: 0x0f172a }), seatMat = new THREE.MeshLambertMaterial({ color: 0x991b1b });
  const trFloor = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 12.2), trDarkMat); trFloor.position.y = 0.48;
  const trUnder = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.35, 11.4), new THREE.MeshLambertMaterial({ color: 0x1e293b })); trUnder.position.y = 0.22;
  const trSideL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, 12.2), trGreenMat); trSideL.position.set(-1.19, 1.12, 0);
  const trSideR = trSideL.clone(); trSideR.position.x = 1.19;
  const trStripeL = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.22, 12.24), new THREE.MeshBasicMaterial({ color: 0xfacc15 })); trStripeL.position.set(-1.19, 1.18, 0);
  const trStripeR = trStripeL.clone(); trStripeR.position.x = 1.19;
  [-3.8, -1.9, 1.9, 3.8].forEach(sz => [-0.68, 0.68].forEach(sx => {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.45, 0.65), seatMat); seat.position.set(sx, 0.9, sz);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.14), seatMat); back.position.set(sx, 1.32, sz - 0.25); trainGrp.add(seat, back);
  }));
  const trGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.32, 11.2), new THREE.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.2, depthWrite: false })); trGlassL.position.set(-1.18, 2.22, 0);
  const trGlassR = trGlassL.clone(); trGlassR.position.x = 1.18;
  [-5.8, -3.0, -0.4, 2.2, 5.8].forEach(pz => { const postL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.42, 0.36), trGreenMat); postL.position.set(-1.18, 2.22, pz); const postR = postL.clone(); postR.position.x = 1.18; trainGrp.add(postL, postR); });
  [-6.0, 6.0].forEach(ez => {
    const nose = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.65, 0.35), trGreenMat); nose.position.set(0, 1.75, ez);
    const headLight = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), new THREE.MeshBasicMaterial({ color: 0xfef08a })); headLight.position.set(0, 1.35, ez + (ez > 0 ? 0.18 : -0.18)); trainGrp.add(nose, headLight);
  });
  const trRoof = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.32, 12.4), new THREE.MeshLambertMaterial({ color: 0x1e293b })); trRoof.position.y = 3.05;
  const trLabel = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.72), new THREE.MeshBasicMaterial({ map: makeSignTex('ПОЕЗД «БАШКОРТОСТАН»', 'ПОСАДКА ПО КНОПКЕ «В ПОЕЗД»'), side: THREE.DoubleSide })); trLabel.position.set(-1.36, 3.55, 0); trLabel.rotation.y = -Math.PI / 2;
  trainGrp.add(trFloor, trUnder, trSideL, trSideR, trStripeL, trStripeR, trGlassL, trGlassR, trRoof, trLabel);
  trainGrp.position.set(42.5, 0, 0); scene.add(trainGrp);
  window._trainSector = 'ufa';
  window._trainObj = { m: trainGrp, x: 42.5, z: 0, dir: 1, waitTimer: 260, stoppedAtStation: true };

  // 3. Автомобили и живые пешеходы
  window._traffic = [0xdc2626, 0x0284c7].map((col, idx) => {
    const car = new THREE.Group();
    const paintMat = new THREE.MeshStandardMaterial({ color: col, metalness: 0.78, roughness: 0.22 }), chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.48, 4.3), paintMat); chassis.position.y = 0.48;
    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.22, 1.45), paintMat); hood.position.set(0, 0.74, 1.15);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.52, 1.95), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.12 })); cabin.position.set(0, 0.96, -0.2);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.08, 1.75), chromeMat); roof.position.set(0, 1.24, -0.22);
    const bumperF = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.16, 0.22), chromeMat); bumperF.position.set(0, 0.36, 2.18);
    const bumperB = bumperF.clone(); bumperB.position.z = -2.18;
    car.add(chassis, hood, cabin, roof, bumperF, bumperB);
    [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]].forEach(([wx, wz]) => {
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.24, 14), ironMatNY); wh.rotation.z = Math.PI / 2; wh.position.set(wx, 0.36, wz); car.add(wh);
    });
    const startAng = idx * Math.PI, cxCar = Math.cos(startAng) * 11.2, czCar = Math.sin(startAng) * 20.5;
    car.position.set(cxCar, 0, czCar); scene.add(car);
    return { m: car, x: cxCar, z: czCar, ang: startAng, spd: 0.011 + idx * 0.002 };
  });
  const walkers = [];
  [['Suit.gltf', 1.05, 'Горожанин в костюме', 'Гуляет по центральной аллее', -10, -14, 10, 14, 0.064], ['Punk.gltf', 1.05, 'Жительница Нео-Уфы', 'Идёт вдоль витрин магазинов', 11, -18, -11, 18, 0.068], ['Leela.gltf', 0.33, 'Гостья Оазиса (Leela)', 'Осматривает переулок за небоскрёбами', -28, -20, -28, 20, 0.062], ['George.gltf', 0.33, 'Дроид-курьер (George)', 'Доставляет заказы из Пекарни и Таверны', 28, 20, 28, -20, 0.072], ['Worker.gltf', 1.05, 'Мастер квартала', 'Проверяет уличные фонари', -18, 22, 18, 22, 0.060], ['Mike.gltf', 0.33, 'Робот-гид (Mike)', 'Сопровождает гостей по площади', 12, -22, -12, -22, 0.065]].forEach(([file, sc, lbl, act, sx, sz, tx, tz, sp]) => {
    const wm = make3DNpc(file, sc, true); wm.position.set(sx, 0, sz); scene.add(wm); walkers.push({ m: wm, type: 'gltf', label: lbl, act, sp, tx, tz, pause: 0 });
  });
  return walkers;
};
