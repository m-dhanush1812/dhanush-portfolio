import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { detectWebGLSupport, prefersReducedMotion } from '../utils/motion';

interface RedDimensionCanvasProps {
  introActive: boolean;
}

/**
 * Persistent Three.js "Red Dimension" Scene
 * - Atmospheric dark void with volumetric crimson glow plane (custom GLSL)
 * - Sculpted metallic wireframe polyhedron + dual orbital rings
 * - Multi-depth floating crimson/bone particle field
 * - Smooth camera fly-in as the cinematic intro hands off to the Hero
 * - Graceful scroll depth & mouse parallax
 */
export function RedDimensionCanvas({ introActive }: RedDimensionCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const introRef = useRef(introActive);
  introRef.current = introActive;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();
    if (!detectWebGLSupport()) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.085);

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      60
    );
    camera.position.set(0, 0, introRef.current ? 11.5 : 7.6);

    // Lighting — restrained crimson rim & cool bone key
    const ambient = new THREE.AmbientLight(0x221014, 0.9);
    scene.add(ambient);

    const crimsonLight = new THREE.PointLight(0xff1e24, 32, 24, 1.8);
    crimsonLight.position.set(-3.8, 2.2, 3.2);
    scene.add(crimsonLight);

    const rimLight = new THREE.PointLight(0xb80018, 24, 22, 1.6);
    rimLight.position.set(4.5, -2.5, 2.4);
    scene.add(rimLight);

    const coolKey = new THREE.DirectionalLight(0xf5f2ee, 0.55);
    coolKey.position.set(3, 5, 4);
    scene.add(coolKey);

    // Root sculpture group (floats between editorial text and portrait)
    const monolith = new THREE.Group();
    monolith.position.set(isMobile ? 0 : 1.0, isMobile ? 0.4 : 0.08, -2.9);
    scene.add(monolith);

    // Inner obsidian core
    const coreGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b0e,
      metalness: 0.92,
      roughness: 0.28,
      emissive: 0x3b0208,
      emissiveIntensity: 0.45,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    monolith.add(coreMesh);

    // Outer crimson lattice wireframe
    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.72, 1));
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xe50914,
      transparent: true,
      opacity: 0.34,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    monolith.add(wireMesh);

    // Subtle secondary outer shell
    const outerRingGeo = new THREE.TorusGeometry(2.65, 0.012, 8, 120);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xff2020,
      transparent: true,
      opacity: 0.35,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.set(Math.PI * 0.38, Math.PI * 0.18, 0);
    monolith.add(outerRing);

    // Secondary muted silver tilted ring
    const innerRingGeo = new THREE.TorusGeometry(2.15, 0.008, 8, 96);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xf5f2ee,
      transparent: true,
      opacity: 0.16,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.set(-Math.PI * 0.28, Math.PI * 0.35, 0.4);
    monolith.add(innerRing);

    // Intro tunnel rings (camera travels past them into Hero)
    const tunnelGroup = new THREE.Group();
    const tunnelRings: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const rGeo = new THREE.TorusGeometry(2.9 + i * 0.45, 0.014, 6, 80);
      const rMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xe50914 : 0x5c0a12,
        transparent: true,
        opacity: 0.26 - i * 0.025,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.position.z = -3.8 + i * 1.9;
      tunnelGroup.add(rMesh);
      tunnelRings.push(rMesh);
    }
    scene.add(tunnelGroup);

    // Volumetric crimson glow shader backdrop plane
    const glowUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };
    const glowGeo = new THREE.PlaneGeometry(24, 15);
    const glowMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: glowUniforms,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uMouse;
        varying vec2 vUv;
        void main() {
          vec2 center = vec2(0.62, 0.48) + (uMouse - 0.5) * 0.08;
          float d1 = length((vUv - center) * vec2(1.1, 1.0));
          float pulse = 0.92 + 0.08 * sin(uTime * 0.85);
          float glow1 = exp(-d1 * d1 * 6.8) * 0.26 * pulse;

          vec2 center2 = vec2(0.28, 0.34);
          float d2 = length((vUv - center2) * vec2(1.2, 1.1));
          float glow2 = exp(-d2 * d2 * 9.0) * 0.14;

          vec3 col = vec3(0.9, 0.04, 0.08) * glow1 + vec3(0.55, 0.0, 0.06) * glow2;
          gl_FragColor = vec4(col, clamp(glow1 + glow2, 0.0, 0.45));
        }
      `,
    });
    const glowPlane = new THREE.Mesh(glowGeo, glowMat);
    glowPlane.position.set(0, 0, -6.5);
    scene.add(glowPlane);

    // Multi-depth crimson & bone ember particle field
    const particleCount = isMobile ? 220 : 520;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const crimsonCol = new THREE.Color(0xff2020);
    const deepCol = new THREE.Color(0xb80018);
    const boneCol = new THREE.Color(0xf5f2ee);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 20;
      positions[i3 + 1] = (Math.random() - 0.5) * 14;
      positions[i3 + 2] = (Math.random() - 0.5) * 18;

      const mix = Math.random();
      const chosen = mix < 0.52 ? crimsonCol : mix < 0.82 ? deepCol : boneCol;
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Generate soft circular bokeh glow texture so particles are never flat squares
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const sCtx = spriteCanvas.getContext('2d');
    if (sCtx) {
      const grad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 30);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.28, 'rgba(255, 235, 235, 0.8)');
      grad.addColorStop(0.6, 'rgba(255, 40, 40, 0.25)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, 64, 64);
    }
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas);

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.14 : 0.13,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interaction state
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgress = window.scrollY / maxScroll;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);
    handleScroll();

    let rafId = 0;
    const clock = new THREE.Clock();

    const render = () => {
      const elapsed = clock.getElapsedTime();
      const motionScale = reduced ? 0.12 : 1;

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      glowUniforms.uTime.value = elapsed * motionScale;
      glowUniforms.uMouse.value.set(mouse.x * 0.5 + 0.5, mouse.y * 0.5 + 0.5);

      // Camera seamlessly transitions from deep intro distance to hero framing + scroll depth
      const targetZ = introRef.current ? 9.8 : 7.6 + scrollProgress * 2.2;
      camera.position.z += (targetZ - camera.position.z) * 0.04;
      camera.position.x += (mouse.x * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.35 - scrollProgress * 0.9 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollProgress * 0.35, -2.2);

      // Monolith rotation & breathing
      coreMesh.rotation.y = elapsed * 0.18 * motionScale + scrollProgress * 2.2;
      coreMesh.rotation.x = elapsed * 0.09 * motionScale + mouse.y * 0.18;
      wireMesh.rotation.y = -elapsed * 0.12 * motionScale + scrollProgress * 1.4;
      wireMesh.rotation.z = elapsed * 0.06 * motionScale;
      outerRing.rotation.z = elapsed * 0.11 * motionScale;
      innerRing.rotation.z = -elapsed * 0.16 * motionScale;

      // Fade tunnel rings smoothly once intro concludes
      tunnelRings.forEach((ring, idx) => {
        const mat = ring.material as THREE.MeshBasicMaterial;
        const desired = introRef.current ? 0.28 - idx * 0.025 : 0.055;
        mat.opacity += (desired - mat.opacity) * 0.035;
        ring.rotation.z = elapsed * 0.05 * motionScale * (idx % 2 === 0 ? 1 : -1);
      });

      // Gently drift particles
      particles.rotation.y = elapsed * 0.024 * motionScale + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05;
      particles.position.y = scrollProgress * 1.8;

      renderer.render(scene, camera);

      if (!reduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      glowGeo.dispose();
      glowMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      spriteTexture.dispose();
      tunnelRings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });

      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <>
      <div className="dimension-bg" ref={containerRef} aria-hidden="true" />
      <div className="dimension-vignette" aria-hidden="true" />
    </>
  );
}
