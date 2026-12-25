// 꿀벌 정원 3D: ACE GAMES 3D 샘플 게임. 이 파일은 마음대로 고쳐서 써도 돼요.
// 모양은 모두 코드로 만들어요. 그림이나 소리 파일을 받아 올 필요가 없어요.
(function () {
  "use strict";
  var GOAL = 12, SECONDS = 60, SIZE = 15, CLOUDS = 4; // 꽃의 수, 시간, 정원의 크기, 먹구름의 수
  var el = function (id) { return document.getElementById(id); };
  var canvas = el("view"), panel = el("panel");

  // 사이트에 게임의 시작과 점수를 알려요.
  function tell(message) { window.parent.postMessage(message, "*"); }

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  } catch (error) {
    el("title").textContent = "3D 화면을 열 수 없어요";
    el("text").textContent = "이 기기나 브라우저에서는 3D(WebGL)가 켜져 있지 않아요. 다른 브라우저로 열어 주세요.";
    el("go").hidden = true;
    return;
  }

  // 무대
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9ad8f5);
  scene.fog = new THREE.Fog(0x9ad8f5, 22, 48);
  var camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6fae5a, 0.62));
  var sun = new THREE.DirectionalLight(0xfff1c9, 0.5);
  sun.position.set(8, 16, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -22;
  sun.shadow.camera.right = sun.shadow.camera.top = 22;
  scene.add(sun);
  renderer.shadowMap.enabled = true;

  function part(geometry, color, parent, x, y, z) {
    var mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color: color }));
    mesh.position.set(x || 0, y || 0, z || 0);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function between(a, b) { return a + Math.random() * (b - a); }

  var ball = new THREE.SphereGeometry(1, 16, 12), tube = new THREE.CylinderGeometry(1, 1, 1, 10), cone = new THREE.ConeGeometry(1, 1, 8);
  var ground = part(new THREE.CircleGeometry(60, 40), 0x86c95f, scene);
  ground.rotation.x = -Math.PI / 2;
  ground.castShadow = false;
  ground.receiveShadow = true;
  for (var i = 0; i < 34; i++) { // 정원을 둘러싼 나무
    var angle = (i / 34) * Math.PI * 2, far = SIZE + 5 + (i % 3) * 2.2, tree = new THREE.Group();
    part(tube, 0x8a5a3a, tree, 0, 0.8, 0).scale.set(0.28, 1.6, 0.28);
    part(cone, i % 2 ? 0x3f9a55 : 0x57ad4c, tree, 0, 2.7, 0).scale.set(1.5, 2.8, 1.5);
    part(cone, i % 2 ? 0x4bab61 : 0x66bb58, tree, 0, 3.9, 0).scale.set(1.1, 2.1, 1.1);
    tree.position.set(Math.cos(angle) * far, 0, Math.sin(angle) * far);
    scene.add(tree);
  }
  for (i = 0; i < 70; i++) { // 풀
    var grass = part(cone, 0x5fb14a, scene, between(-SIZE, SIZE), 0.2, between(-SIZE, SIZE));
    grass.scale.set(0.09, between(0.3, 0.6), 0.09);
    grass.castShadow = false;
  }

  var bee = new THREE.Group();
  part(ball, 0xffc928, bee).scale.set(0.5, 0.46, 0.68);
  [-0.22, 0.12].forEach(function (z) { part(tube, 0x3b2c20, bee, 0, 0, z).scale.set(0.49, 0.13, 0.49); });
  bee.children[1].rotation.x = bee.children[2].rotation.x = Math.PI / 2;
  part(ball, 0x3b2c20, bee, 0, 0.05, 0.62).scale.setScalar(0.32);
  [-1, 1].forEach(function (side) {
    part(ball, 0xffffff, bee, side * 0.14, 0.12, 0.87).scale.setScalar(0.1);
    var wing = part(ball, 0xffffff, bee, side * 0.45, 0.48, -0.05);
    wing.scale.set(0.42, 0.05, 0.26);
    wing.material.transparent = true;
    wing.material.opacity = 0.75;
    wing.name = "wing";
  });
  scene.add(bee);
  var wings = bee.children.filter(function (child) { return child.name === "wing"; });

  var COLORS = [0xff7a9c, 0xb48cff, 0xff9f5a, 0xffffff], flowers = [], clouds = [];
  for (i = 0; i < GOAL; i++) {
    var flower = new THREE.Group();
    part(tube, 0x3f8f45, flower, 0, 0.45, 0).scale.set(0.06, 0.9, 0.06);
    for (var p = 0; p < 6; p++) {
      part(ball, COLORS[i % 4], flower, Math.cos((p * Math.PI) / 3) * 0.36, 0.95, Math.sin((p * Math.PI) / 3) * 0.36).scale.set(0.26, 0.1, 0.26);
    }
    part(ball, 0xffd84a, flower, 0, 1, 0).scale.setScalar(0.22);
    var ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.06, 8, 28), new THREE.MeshBasicMaterial({ color: 0xffe14d }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.5;
    flower.add(ring);
    flower.userData.ring = ring;
    scene.add(flower);
    flowers.push(flower);
  }
  for (i = 0; i < CLOUDS; i++) {
    var cloud = new THREE.Group();
    [[0, 0, 0, 0.8], [0.7, -0.1, 0.1, 0.6], [-0.7, -0.1, 0, 0.62], [0.1, 0.35, -0.2, 0.6]].forEach(function (c) {
      part(ball, 0x59617a, cloud, c[0], c[1], c[2]).scale.setScalar(c[3]);
    });
    part(cone, 0xffd23d, cloud, 0, -0.95, 0).scale.set(0.16, -0.7, 0.16);
    scene.add(cloud);
    clouds.push(cloud);
  }

  // 소리: 파일 없이 만들어요.
  var sound = true, audio = null;
  function beep(from, to, length) {
    if (!sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      var tone = audio.createOscillator(), volume = audio.createGain(), now = audio.currentTime;
      tone.type = "triangle";
      tone.frequency.setValueAtTime(from, now);
      tone.frequency.linearRampToValueAtTime(to, now + length);
      volume.gain.setValueAtTime(0.14, now);
      volume.gain.linearRampToValueAtTime(0, now + length);
      tone.connect(volume);
      volume.connect(audio.destination);
      tone.start(now);
      tone.stop(now + length);
    } catch (error) { /* 소리가 없어도 게임은 계속돼요 */ }
  }
  el("sound").onclick = function () {
    sound = !sound;
    this.textContent = sound ? "소리 켜짐" : "소리 꺼짐";
    this.setAttribute("aria-pressed", String(sound));
    beep(500, 700, 0.1);
  };

  // 조작: 방향키, WASD, 끌기
  var keys = {}, drag = null, KEYS = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
  addEventListener("keydown", function (event) {
    if (KEYS[event.code]) { keys[KEYS[event.code]] = true; event.preventDefault(); }
  });
  addEventListener("keyup", function (event) { if (KEYS[event.code]) keys[KEYS[event.code]] = false; });
  function letGo() { keys = {}; drag = null; el("stick").hidden = true; }
  addEventListener("blur", letGo);
  canvas.addEventListener("pointerdown", function (event) {
    if (!playing || drag) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0 };
    canvas.setPointerCapture(event.pointerId);
    el("stick").style.left = event.clientX + "px";
    el("stick").style.top = event.clientY + "px";
    el("knob").style.transform = "";
    el("stick").hidden = false;
  });
  canvas.addEventListener("pointermove", function (event) {
    if (!drag || drag.id !== event.pointerId) return;
    var dx = event.clientX - drag.x, dy = event.clientY - drag.y, long = Math.max(45, Math.hypot(dx, dy));
    drag.dx = dx / long;
    drag.dy = dy / long;
    el("knob").style.transform = "translate(" + drag.dx * 40 + "px," + drag.dy * 40 + "px)";
  });
  ["pointerup", "pointercancel"].forEach(function (name) {
    canvas.addEventListener(name, function (event) { if (drag && drag.id === event.pointerId) letGo(); });
  });

  // 한 판
  var playing = false, found = 0, hearts = 3, left = SECONDS, safe = 0, speed = new THREE.Vector3();
  function score() { return found * 10; }
  function show() {
    el("flowers").textContent = "꽃 " + found + "/" + GOAL;
    el("hearts").textContent = "♥".repeat(hearts) + "♡".repeat(3 - hearts);
    el("time").textContent = Math.ceil(left) + "초";
  }
  function reset() {
    found = 0; hearts = 3; left = SECONDS; safe = 2;
    speed.set(0, 0, 0);
    bee.position.set(0, 1.7, 0);
    bee.rotation.y = Math.PI;
    flowers.forEach(function (flower, n) { // 한 방향씩 나누어 심어서 겹치지 않아요
      var angle = (n / GOAL) * Math.PI * 2 + between(-0.18, 0.18), far = n % 2 ? between(4.5, 7.5) : between(9, SIZE - 1);
      flower.position.set(Math.cos(angle) * far, 0, Math.sin(angle) * far);
      flower.userData.ring.visible = true;
    });
    clouds.forEach(function (cloud, n) {
      var angle = (n / CLOUDS) * Math.PI * 2 + 0.6;
      cloud.position.set(Math.cos(angle) * 9, 2, Math.sin(angle) * 9);
      cloud.userData = { turn: angle, speed: 2 + n * 0.45 };
    });
    show();
  }
  function start() {
    reset();
    letGo();
    playing = true;
    panel.hidden = true;
    beep(440, 880, 0.18);
    tell({ type: "ace-start" });
  }
  function end(won) {
    playing = false;
    letGo();
    var total = score() + (won ? Math.ceil(left) * 2 + hearts * 10 : 0);
    el("title").textContent = won ? "꿀을 다 모았어요!" : hearts ? "시간이 끝났어요" : "비에 젖었어요";
    el("text").textContent = "꽃 " + found + "송이 · 점수 " + total + "점" + (won ? "\n남은 시간과 하트만큼 점수를 더 받았어요." : "\n다시 하면 더 많이 모을 수 있어요.");
    el("go").textContent = "다시 하기";
    panel.hidden = false;
    beep(won ? 520 : 300, won ? 1040 : 130, 0.5);
    tell({ type: "ace-score", score: total, final: true });
  }
  el("go").onclick = start;

  function step(time, now) {
    left = Math.max(0, left - time);
    safe = Math.max(0, safe - time);
    var x = (keys.right ? 1 : 0) - (keys.left ? 1 : 0) + (drag ? drag.dx : 0);
    var z = (keys.down ? 1 : 0) - (keys.up ? 1 : 0) + (drag ? drag.dy : 0), long = Math.max(1, Math.hypot(x, z));
    var ease = 1 - Math.exp(-8 * time);
    speed.x += ((x / long) * 7.5 - speed.x) * ease;
    speed.z += ((z / long) * 7.5 - speed.z) * ease;
    bee.position.addScaledVector(speed, time);
    var away = Math.hypot(bee.position.x, bee.position.z);
    if (away > SIZE) { bee.position.x *= SIZE / away; bee.position.z *= SIZE / away; }
    if (Math.hypot(speed.x, speed.z) > 0.6) {
      var turn = Math.atan2(speed.x, speed.z) - bee.rotation.y;
      bee.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * ease;
    }
    flowers.forEach(function (flower) {
      var ring = flower.userData.ring;
      if (!ring.visible || Math.hypot(flower.position.x - bee.position.x, flower.position.z - bee.position.z) > 1.15) return;
      ring.visible = false;
      found++;
      beep(620 + found * 40, 900 + found * 40, 0.14);
      tell({ type: "ace-score", score: score(), final: false });
    });
    clouds.forEach(function (cloud) {
      var own = cloud.userData;
      own.turn += Math.sin(now * 0.7 + own.speed * 9) * time * 1.6;
      cloud.position.x += Math.cos(own.turn) * own.speed * time;
      cloud.position.z += Math.sin(own.turn) * own.speed * time;
      if (Math.hypot(cloud.position.x, cloud.position.z) > SIZE - 1) own.turn = Math.atan2(-cloud.position.z, -cloud.position.x);
      if (safe || Math.hypot(cloud.position.x - bee.position.x, cloud.position.z - bee.position.z) > 1.35) return;
      hearts--;
      safe = 2;
      beep(260, 120, 0.3);
    });
    show();
    if (found === GOAL) end(true);
    else if (!hearts || !left) end(false);
  }

  var width = 0, height = 0, before = 0, look = new THREE.Vector3();
  function frame(ms) {
    requestAnimationFrame(frame);
    var now = ms / 1000, time = Math.min(0.05, Math.max(0, now - before));
    before = now;
    if (width !== innerWidth || height !== innerHeight) {
      width = innerWidth;
      height = innerHeight;
      renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
    }
    if (playing) step(time, now);
    bee.position.y = 1.7 + Math.sin(now * 4) * 0.12;
    bee.visible = !playing || !safe || hearts === 3 || Math.floor(now * 10) % 3 > 0; // 다친 뒤 잠깐은 깜빡이고, 그동안은 안전해요
    wings.forEach(function (wing, n) { wing.rotation.z = Math.sin(now * 55) * (n ? 0.5 : -0.5); });
    flowers.forEach(function (flower, n) { flower.userData.ring.position.y = 1.5 + Math.sin(now * 3 + n) * 0.12; });
    var tall = camera.aspect < 1;
    look.set(bee.position.x, tall ? 16 : 9, bee.position.z + (tall ? 12 : 9));
    camera.position.lerp(look, before && time ? 1 - Math.exp(-5 * time) : 1);
    camera.lookAt(camera.position.x, 1, camera.position.z - (tall ? 12 : 9));
    renderer.render(scene, camera);
  }
  reset();
  camera.position.set(0, 9, 9);
  requestAnimationFrame(frame);
})();
