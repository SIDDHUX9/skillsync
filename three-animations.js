// Three.js Animations for SkillBridge Platform

// Landing Page Globe Animation
function initLandingGlobe() {
  const container = document.getElementById('three-container');
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Create globe
  const globeGeometry = new THREE.SphereGeometry(5, 64, 64);
  const globeMaterial = new THREE.MeshPhongMaterial({
    color: 0x6366f1,
    emissive: 0x4f46e5,
    wireframe: true,
    transparent: true,
    opacity: 0.3
  });
  const globe = new THREE.Mesh(globeGeometry, globeMaterial);
  scene.add(globe);

  // Create particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 5000;
  const posArray = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 50;
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.8
  });
  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);

  // Add lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const pointLight = new THREE.PointLight(0xf59e0b, 1);
  pointLight.position.set(10, 10, 10);
  scene.add(pointLight);

  camera.position.z = 15;

  // Animation loop
  function animate() {
    if (!document.body.contains(container)) return;
    requestAnimationFrame(animate);

    globe.rotation.x += 0.001;
    globe.rotation.y += 0.002;

    particlesMesh.rotation.y += 0.0005;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
}

// 3D Coin Animation for Dashboard
function initCoin3D(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  // Create coin
  const coinGeometry = new THREE.CylinderGeometry(1.5, 1.5, 0.3, 64);
  const coinMaterial = new THREE.MeshPhongMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.3,
    shininess: 100,
    specular: 0xffffff
  });
  const coin = new THREE.Mesh(coinGeometry, coinMaterial);
  coin.rotation.x = Math.PI / 2;
  scene.add(coin);

  // Add lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const spotLight = new THREE.SpotLight(0xffffff, 1);
  spotLight.position.set(5, 5, 5);
  scene.add(spotLight);

  camera.position.z = 5;

  // Animation loop
  function animate() {
    if (!document.body.contains(container)) return;
    requestAnimationFrame(animate);

    coin.rotation.z += 0.01;

    renderer.render(scene, camera);
  }

  animate();
}

// Initialize animations when page loads
document.addEventListener('DOMContentLoaded', () => {
  // Initialize landing globe if on landing page
  if (document.getElementById('three-container')) {
    initLandingGlobe();
  }
});

// Export functions for use in main app
window.initCoin3D = initCoin3D;
window.initLandingGlobe = initLandingGlobe;