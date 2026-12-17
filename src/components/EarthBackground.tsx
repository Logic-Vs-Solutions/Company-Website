
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function EarthBackground() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // SCENE
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    camera.position.z = 7;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.5)
    );

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    // EARTH GROUP
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const textureLoader = new THREE.TextureLoader();

    // EARTH TEXTURES
    const earthTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg'
    );

    const earthNormal = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_normal_2048.jpg'
    );

    const earthSpecular = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_specular_2048.jpg'
    );

    earthTexture.colorSpace = THREE.SRGBColorSpace;

    // EARTH MATERIAL
    const earthGeometry = new THREE.SphereGeometry(
      2.2,
      128,
      128
    );

    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      normalMap: earthNormal,
      normalScale: new THREE.Vector2(0.8, 0.8),
      specularMap: earthSpecular,
      specular: new THREE.Color(0x555555),
      shininess: 25,
    });

    const earth = new THREE.Mesh(
      earthGeometry,
      earthMaterial
    );

    earthGroup.add(earth);

    // CLOUD LAYER
    const cloudTexture = textureLoader.load(
      'https://threejs.org/examples/textures/planets/earth_clouds_1024.png'
    );

    cloudTexture.colorSpace = THREE.SRGBColorSpace;

    const cloudGeometry = new THREE.SphereGeometry(
      2.23,
      96,
      96
    );

    const cloudMaterial = new THREE.MeshPhongMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    });

    const clouds = new THREE.Mesh(
      cloudGeometry,
      cloudMaterial
    );

    earthGroup.add(clouds);

    // INNER ATMOSPHERE
    const atmosphereGeometry = new THREE.SphereGeometry(
      2.34,
      96,
      96
    );

    const atmosphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x268bff,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });

    const atmosphere = new THREE.Mesh(
      atmosphereGeometry,
      atmosphereMaterial
    );

    earthGroup.add(atmosphere);

    // OUTER ATMOSPHERIC HALO
    const haloGeometry = new THREE.SphereGeometry(
      2.48,
      96,
      96
    );

    const haloMaterial = new THREE.MeshBasicMaterial({
      color: 0x126bff,
      transparent: true,
      opacity: 0.055,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });

    const halo = new THREE.Mesh(
      haloGeometry,
      haloMaterial
    );

    earthGroup.add(halo);

    // SUNRISE HORIZON GLOW
    const sunriseGeometry = new THREE.SphereGeometry(
      2.39,
      96,
      96
    );

    const sunriseMaterial = new THREE.MeshBasicMaterial({
      color: 0xffa45c,
      transparent: true,
      opacity: 0.045,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });

    const sunrise = new THREE.Mesh(
      sunriseGeometry,
      sunriseMaterial
    );

    earthGroup.add(sunrise);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(
      0x7189b5,
      0.55
    );

    scene.add(ambientLight);

    const sunlight = new THREE.DirectionalLight(
      0xffffff,
      3.2
    );

    sunlight.position.set(-5, 3, 5);
    scene.add(sunlight);

    // DISTANT STARS
    const starCount = 1800;

    const starPositions = new Float32Array(
      starCount * 3
    );

    for (let i = 0; i < starCount * 3; i++) {
      starPositions[i] =
        (Math.random() - 0.5) * 45;
    }

    const starGeometry = new THREE.BufferGeometry();

    starGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.035,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const stars = new THREE.Points(
      starGeometry,
      starMaterial
    );

    scene.add(stars);

    // RESPONSIVE POSITION
    const updatePosition = () => {
      const isMobile = window.innerWidth < 768;

      earthGroup.position.x = isMobile ? 0.5 : 1.5;
      earthGroup.position.y = isMobile ? -0.2 : 0;

      earthGroup.scale.setScalar(
        isMobile ? 0.85 : 1
      );

      camera.aspect =
        window.innerWidth / window.innerHeight;

      camera.updateProjectionMatrix();

      renderer.setSize(
        window.innerWidth,
        window.innerHeight
      );
    };

    updatePosition();

    window.addEventListener(
      'resize',
      updatePosition
    );

    // SCROLL ROTATION
    let targetRotation = 0;

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        maxScroll > 0
          ? window.scrollY / maxScroll
          : 0;

      targetRotation = progress * Math.PI * 2;
    };

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    // ANIMATION
    let animationId = 0;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Smooth Earth rotation
      earthGroup.rotation.y +=
        (targetRotation - earthGroup.rotation.y) *
        0.045;

      // Moving clouds
      clouds.rotation.y += 0.00025;

      // Breathing atmosphere
      const glow =
        0.16 + Math.sin(Date.now() * 0.0008) * 0.015;

      atmosphereMaterial.opacity = glow;

      // Animated sunrise glow
      sunriseMaterial.opacity =
        0.035 + Math.sin(Date.now() * 0.0005) * 0.012;

      // Twinkling stars
      const time = Date.now() * 0.001;

      starMaterial.opacity =
        0.65 + Math.sin(time * 1.5) * 0.15;

      // Slowly rotating star field
      stars.rotation.y += 0.00003;

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener(
        'resize',
        updatePosition
      );

      window.removeEventListener(
        'scroll',
        handleScroll
      );

      earthGeometry.dispose();
      earthMaterial.dispose();

      earthTexture.dispose();
      earthNormal.dispose();
      earthSpecular.dispose();

      cloudGeometry.dispose();
      cloudMaterial.dispose();
      cloudTexture.dispose();

      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();

      haloGeometry.dispose();
      haloMaterial.dispose();

      sunriseGeometry.dispose();
      sunriseMaterial.dispose();

      starGeometry.dispose();
      starMaterial.dispose();

      renderer.dispose();

      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="earth-background"
    />
  );
}
