(function () {
  "use strict";

  if (typeof THREE === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var canvasHost = document.getElementById("hero-canvas");
  if (!canvasHost) return;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.4, 6.2);

  var renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputEncoding = THREE.sRGBEncoding;
  canvasHost.appendChild(renderer.domElement);

  var ambient = new THREE.AmbientLight(0xb8c4c0, 0.55);
  scene.add(ambient);

  var key = new THREE.DirectionalLight(0xd8ef79, 1.15);
  key.position.set(4, 6, 5);
  scene.add(key);

  var rim = new THREE.DirectionalLight(0x526fe5, 0.55);
  rim.position.set(-5, -2, -3);
  scene.add(rim);

  var core = new THREE.Group();
  scene.add(core);

  var coreGeo = new THREE.IcosahedronGeometry(0.55, 1);
  var coreMat = new THREE.MeshStandardMaterial({
    color: 0xd8ef79,
    emissive: 0xd8ef79,
    emissiveIntensity: 0.45,
    metalness: 0.3,
    roughness: 0.35,
    flatShading: true
  });
  var coreMesh = new THREE.Mesh(coreGeo, coreMat);
  core.add(coreMesh);

  var nodeCount = 9;
  var nodes = [];
  var nodeGeo = new THREE.IcosahedronGeometry(0.16, 0);
  var nodeColors = [0xd8ef79, 0x526fe5, 0xe78566, 0xa7b7ad, 0x90a7e9];

  for (var i = 0; i < nodeCount; i++) {
    var mat = new THREE.MeshStandardMaterial({
      color: nodeColors[i % nodeColors.length],
      emissive: nodeColors[i % nodeColors.length],
      emissiveIntensity: 0.25,
      metalness: 0.4,
      roughness: 0.4,
      flatShading: true
    });
    var mesh = new THREE.Mesh(nodeGeo, mat);
    var angle = (i / nodeCount) * Math.PI * 2;
    var radius = 1.85 + (i % 3) * 0.35;
    mesh.userData = {
      angle: angle,
      radius: radius,
      speed: 0.18 + (i % 4) * 0.04,
      yOffset: Math.sin(i * 1.7) * 0.55
    };
    mesh.position.set(
      Math.cos(angle) * radius,
      mesh.userData.yOffset,
      Math.sin(angle) * radius
    );
    core.add(mesh);
    nodes.push(mesh);
  }

  var lineMat = new THREE.LineBasicMaterial({
    color: 0xd8ef79,
    transparent: true,
    opacity: 0.22
  });
  var lines = [];
  nodes.forEach(function (n) {
    var points = [
      new THREE.Vector3(0, 0, 0),
      n.position.clone()
    ];
    var geo = new THREE.BufferGeometry().setFromPoints(points);
    var line = new THREE.Line(geo, lineMat);
    core.add(line);
    lines.push({ line: line, node: n });
  });

  var particleCount = 180;
  var pGeo = new THREE.BufferGeometry();
  var positions = new Float32Array(particleCount * 3);
  for (var p = 0; p < particleCount; p++) {
    positions[p * 3] = (Math.random() - 0.5) * 14;
    positions[p * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[p * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  var pMat = new THREE.PointsMaterial({
    color: 0xd8ef79,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true
  });
  var particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  var ringGeo = new THREE.TorusGeometry(2.6, 0.012, 12, 120);
  var ringMat = new THREE.MeshBasicMaterial({
    color: 0xd8ef79,
    transparent: true,
    opacity: 0.18
  });
  var ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.4;
  core.add(ring);

  var ring2 = ring.clone();
  ring2.scale.set(1.18, 1.18, 1.18);
  ring2.material = ringMat.clone();
  ring2.material.opacity = 0.1;
  ring2.rotation.x = Math.PI / 1.7;
  core.add(ring2);

  var mouse = { x: 0, y: 0 };
  var targetRot = { x: 0, y: 0 };

  function onPointerMove(e) {
    var rect = canvasHost.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  function resize() {
    var w = canvasHost.clientWidth;
    var h = canvasHost.clientHeight;
    if (w === 0 || h === 0) return;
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

    core.rotation.y = t * 0.12;
    core.rotation.x = Math.sin(t * 0.15) * 0.08;

    nodes.forEach(function (n, idx) {
      var d = n.userData;
      d.angle += d.speed * 0.008;
      n.position.x = Math.cos(d.angle) * d.radius;
      n.position.z = Math.sin(d.angle) * d.radius;
      n.position.y = d.yOffset + Math.sin(t * 0.9 + idx) * 0.12;
      n.rotation.x += 0.01;
      n.rotation.y += 0.014;
    });

    lines.forEach(function (item) {
      var pos = item.line.geometry.attributes.position;
      pos.setXYZ(1, item.node.position.x, item.node.position.y, item.node.position.z);
      pos.needsUpdate = true;
    });

    targetRot.x += (mouse.y * 0.18 - targetRot.x) * 0.04;
    targetRot.y += (mouse.x * 0.25 - targetRot.y) * 0.04;
    camera.position.x = targetRot.y * 1.2;
    camera.position.y = 0.4 + targetRot.x * 0.6;
    camera.lookAt(0, 0, 0);

    particles.rotation.y = t * 0.02;
    particles.rotation.x = Math.sin(t * 0.05) * 0.04;

    var pulse = 1 + Math.sin(t * 1.6) * 0.04;
    coreMesh.scale.setScalar(pulse);
    coreMat.emissiveIntensity = 0.35 + Math.sin(t * 1.8) * 0.12;

    renderer.render(scene, camera);
  }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      running = entries[0].isIntersecting;
      if (running) animate();
    }, { threshold: 0.05 });
    io.observe(canvasHost);
  } else {
    animate();
  }

  animate();
})();
