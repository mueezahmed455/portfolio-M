(function () {
  "use strict";

  if (typeof THREE === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var host = document.getElementById("hero-canvas");
  if (!host) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  camera.position.set(0, 0.2, 8.5);

  var renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  if (renderer.outputColorSpace !== undefined) renderer.outputColorSpace = THREE.SRGBColorSpace;
  else if (renderer.outputEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xb8c4c0, 0.4));

  var key = new THREE.DirectionalLight(0xd8ef79, 1.1);
  key.position.set(5, 8, 6);
  scene.add(key);

  var rim = new THREE.DirectionalLight(0x526fe5, 0.55);
  rim.position.set(-6, -1, -4);
  scene.add(rim);

  var fill = new THREE.PointLight(0xd8ef79, 0.35, 20);
  fill.position.set(0, 0, 3);
  scene.add(fill);

  var root = new THREE.Group();
  scene.add(root);

  var coreGeo = new THREE.IcosahedronGeometry(0.62, 2);
  var coreMat = new THREE.MeshStandardMaterial({
    color: 0xd8ef79,
    emissive: 0xd8ef79,
    emissiveIntensity: 0.5,
    metalness: 0.35,
    roughness: 0.28,
    flatShading: true
  });
  var core = new THREE.Mesh(coreGeo, coreMat);
  root.add(core);

  var coreWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 1),
    new THREE.MeshBasicMaterial({ color: 0xd8ef79, wireframe: true, transparent: true, opacity: 0.12 })
  );
  root.add(coreWire);

  var nodes = [];
  var nodeGeo = new THREE.IcosahedronGeometry(0.14, 0);
  var colors = [0xd8ef79, 0x526fe5, 0xe78566, 0xa7b7ad, 0x90a7e9, 0xd8ef79];

  for (var i = 0; i < 12; i++) {
    var mat = new THREE.MeshStandardMaterial({
      color: colors[i % colors.length],
      emissive: colors[i % colors.length],
      emissiveIntensity: 0.28,
      metalness: 0.45,
      roughness: 0.35,
      flatShading: true
    });
    var mesh = new THREE.Mesh(nodeGeo, mat);
    var angle = (i / 12) * Math.PI * 2;
    var radius = 2.1 + (i % 3) * 0.45;
    mesh.userData = {
      angle: angle,
      radius: radius,
      speed: 0.12 + (i % 5) * 0.03,
      yBase: Math.sin(i * 1.3) * 0.7,
      phase: i * 0.7
    };
    mesh.position.set(Math.cos(angle) * radius, mesh.userData.yBase, Math.sin(angle) * radius);
    root.add(mesh);
    nodes.push(mesh);
  }

  var lineMat = new THREE.LineBasicMaterial({ color: 0xd8ef79, transparent: true, opacity: 0.18 });
  var lines = [];
  nodes.forEach(function (n) {
    var geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), n.position.clone()]);
    var line = new THREE.Line(geo, lineMat);
    root.add(line);
    lines.push({ line: line, node: n });
  });

  function makeRing(r, opacity, rotX) {
    var m = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.01, 8, 128),
      new THREE.MeshBasicMaterial({ color: 0xd8ef79, transparent: true, opacity: opacity })
    );
    m.rotation.x = rotX;
    root.add(m);
    return m;
  }
  var ring1 = makeRing(2.85, 0.16, Math.PI / 2.35);
  var ring2 = makeRing(3.35, 0.09, Math.PI / 1.75);
  var ring3 = makeRing(3.9, 0.05, Math.PI / 2.1);

  var pCount = 420;
  var pGeo = new THREE.BufferGeometry();
  var positions = new Float32Array(pCount * 3);
  var speeds = new Float32Array(pCount);
  for (var p = 0; p < pCount; p++) {
    positions[p * 3] = (Math.random() - 0.5) * 22;
    positions[p * 3 + 1] = (Math.random() - 0.5) * 14;
    positions[p * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    speeds[p] = 0.15 + Math.random() * 0.35;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  var particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      color: 0xd8ef79,
      size: 0.028,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      depthWrite: false
    })
  );
  scene.add(particles);

  var bgMat = new THREE.MeshBasicMaterial({ color: 0x1a2a34, transparent: true, opacity: 0.35 });
  for (var b = 0; b < 6; b++) {
    var bg = new THREE.Mesh(new THREE.SphereGeometry(0.08 + Math.random() * 0.12, 8, 8), bgMat);
    bg.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, -6 - Math.random() * 4);
    scene.add(bg);
  }

  var mouse = { x: 0, y: 0 };
  var smooth = { x: 0, y: 0 };

  function onMove(e) {
    var rect = host.getBoundingClientRect();
    if (rect.width === 0) return;
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  window.addEventListener("pointermove", onMove, { passive: true });

  function resize() {
    var w = host.clientWidth;
    var h = host.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  var clock = new THREE.Clock();
  var running = true;

  function animate() {
    if (!running) return;
    requestAnimationFrame(animate);

    var t = clock.getElapsedTime();

    root.rotation.y = t * 0.08;
    root.rotation.x = Math.sin(t * 0.12) * 0.06;

    nodes.forEach(function (n) {
      var d = n.userData;
      d.angle += d.speed * 0.006;
      n.position.x = Math.cos(d.angle) * d.radius;
      n.position.z = Math.sin(d.angle) * d.radius;
      n.position.y = d.yBase + Math.sin(t * 0.85 + d.phase) * 0.15;
      n.rotation.x += 0.008;
      n.rotation.y += 0.012;
    });

    lines.forEach(function (item) {
      var pos = item.line.geometry.attributes.position;
      pos.setXYZ(1, item.node.position.x, item.node.position.y, item.node.position.z);
      pos.needsUpdate = true;
    });

    ring1.rotation.z = t * 0.05;
    ring2.rotation.z = -t * 0.035;
    ring3.rotation.z = t * 0.02;

    var pulse = 1 + Math.sin(t * 1.5) * 0.045;
    core.scale.setScalar(pulse);
    coreMat.emissiveIntensity = 0.4 + Math.sin(t * 1.7) * 0.15;
    coreWire.rotation.y = -t * 0.1;
    coreWire.rotation.x = t * 0.06;

    smooth.x += (mouse.x - smooth.x) * 0.035;
    smooth.y += (mouse.y - smooth.y) * 0.035;
    camera.position.x = smooth.x * 1.4;
    camera.position.y = 0.25 + smooth.y * 0.7;
    camera.lookAt(0, 0, 0);

    var pPos = particles.geometry.attributes.position.array;
    for (var i = 0; i < pCount; i++) {
      pPos[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.002;
    }
    particles.geometry.attributes.position.needsUpdate = true;
    particles.rotation.y = t * 0.015;

    renderer.render(scene, camera);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        running = entries[0].isIntersecting;
        if (running) animate();
      },
      { threshold: 0.02 }
    );
    io.observe(host);
  }

  animate();
})();
