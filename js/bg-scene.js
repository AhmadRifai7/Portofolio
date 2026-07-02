/* ============================================
   PORTFOLIO — bg-scene.js
   Three.js animated background
   Vanilla JS module (no bundler needed)
   ============================================ */

function initBgScene() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  /* --- Scene Setup --- */
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // cap at 2x for perf
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.position.setZ(30);

  /* --- Lights --- */
  const pointLight  = new THREE.PointLight(0xffffff, 1);
  pointLight.position.set(5, 5, 5);
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(pointLight, ambientLight);

  /* --- Torus (main object) --- */
  const torusGeo = new THREE.TorusGeometry(10, 3, 16, 100);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0x595f65,
    wireframe: true,
    opacity: 0.6,
    transparent: true,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  scene.add(torus);

  /* --- Stars (particle field) --- */
  const starGeo = new THREE.BufferGeometry();
  const starCount = 200;
  const positions = new Float32Array(starCount * 3);

  for (let i = 0; i < starCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 120;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const starMat = new THREE.PointsMaterial({
    color: 0x595f65,
    size: 0.3,
    transparent: true,
    opacity: 0.5,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  /* --- Mouse parallax --- */
  let mouseX = 0, mouseY = 0;
  const onMouseMove = (e) => {
    mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.5;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
  };
  document.addEventListener('mousemove', onMouseMove);

  /* --- Animation loop --- */
  let rafId;
  function animate() {
    rafId = requestAnimationFrame(animate);

    torus.rotation.x += 0.008;
    torus.rotation.y += 0.004;
    torus.rotation.z += 0.008;

    stars.rotation.y += 0.0003;

    // Subtle camera parallax following mouse
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();

  /* --- Resize handler --- */
  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  };
  window.addEventListener('resize', onResize);

  /* --- Cleanup (exported for potential SPA use) --- */
  return function destroy() {
    cancelAnimationFrame(rafId);
    document.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}

// Auto-init when DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBgScene);
} else {
  initBgScene();
}
