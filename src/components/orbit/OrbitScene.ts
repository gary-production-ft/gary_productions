import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface OrbitSceneOptions {
  canvas: HTMLCanvasElement;
  lowPower: boolean;
  reducedMotion: boolean;
}

export class OrbitScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private mesh: THREE.Mesh;
  private geometry: THREE.SphereGeometry;
  private material: THREE.MeshPhysicalMaterial;
  private envRT: THREE.WebGLRenderTarget;
  private basePositions: Float32Array;
  private reducedMotion: boolean;

  private targetX = 0;
  private targetY = 0;
  private targetScale = 1;
  private currentX = 0;
  private currentY = 0;
  private currentScale = 1;

  // Bubble-bouncy spring state
  private scaleVel = 0;
  private posVelX = 0;
  private posVelY = 0;

  private pointerX = 0;
  private pointerY = 0;
  private ripple = 0;

  constructor({ canvas, lowPower, reducedMotion }: OrbitSceneOptions) {
    this.reducedMotion = reducedMotion;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !lowPower,
      alpha: true,
      powerPreference: "high-performance",
    });

    const dprCap = lowPower ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.25;

    this.scene = new THREE.Scene();

    // Studio environment reflections for true liquid-chrome look
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envRT = pmrem.fromScene(roomEnv, 0.04);
    this.scene.environment = this.envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    this.camera.position.z = 8;

    const segs = lowPower ? 48 : 80;
    this.geometry = new THREE.SphereGeometry(1, segs, segs);
    this.basePositions = new Float32Array(
      this.geometry.attributes.position.array as Float32Array
    );

    this.material = new THREE.MeshPhysicalMaterial({
      color: 0xe8eaed,
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.9,
    });

    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.scene.add(this.mesh);
  }

  setViewport(width: number, height: number) {
    if (!width || !height) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
  }

  setPointer(nx: number, ny: number) {
    this.pointerX = nx;
    this.pointerY = ny;
  }

  triggerRipple() {
    this.ripple = 1;
    // Bubble bounce impulse
    this.scaleVel += 0.085;
  }

  setTargetFromScreenRect(rect: DOMRect | null) {
    if (!rect) {
      this.targetScale = 0.001;
      return;
    }

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const ndcX = (cx / window.innerWidth) * 2 - 1;
    const ndcY = -(cy / window.innerHeight) * 2 + 1;

    const vFov = (this.camera.fov * Math.PI) / 180;
    const visibleHeight = 2 * Math.tan(vFov / 2) * this.camera.position.z;
    const visibleWidth = visibleHeight * this.camera.aspect;

    this.targetX = (ndcX * visibleWidth) / 2;
    this.targetY = (ndcY * visibleHeight) / 2;

    const targetPx = Math.min(rect.width, rect.height);
    const worldSize = (targetPx / window.innerHeight) * visibleHeight;
    this.targetScale = Math.max(0.14, worldSize * 0.44);
  }

  render(timeSeconds: number) {
    if (this.reducedMotion) {
      this.currentX = this.targetX;
      this.currentY = this.targetY;
      this.currentScale = this.targetScale;
    } else {
      // Bubble-bouncy spring physics
      const stiffness = 0.14;
      const damping = 0.78;

      this.posVelX = (this.posVelX + (this.targetX - this.currentX) * stiffness) * damping;
      this.posVelY = (this.posVelY + (this.targetY - this.currentY) * stiffness) * damping;
      this.currentX += this.posVelX;
      this.currentY += this.posVelY;

      this.scaleVel = (this.scaleVel + (this.targetScale - this.currentScale) * stiffness) * damping;
      this.currentScale += this.scaleVel;
    }

    this.mesh.position.set(this.currentX, this.currentY, 0);
    this.mesh.scale.setScalar(Math.max(0.001, this.currentScale));

    // Subtle pointer turn
    const targetRotY = this.pointerX * 0.5;
    const targetRotX = this.pointerY * 0.35;
    this.mesh.rotation.y += (targetRotY - this.mesh.rotation.y) * 0.07;
    this.mesh.rotation.x += (targetRotX - this.mesh.rotation.x) * 0.07;

    // Organic liquid-metal surface deformation
    if (!this.reducedMotion) {
      const pos = this.geometry.attributes.position;
      const arr = pos.array as Float32Array;
      const rippleAmp = this.ripple * 0.16;
      this.ripple *= 0.92;

      for (let i = 0; i < arr.length; i += 3) {
        const bx = this.basePositions[i];
        const by = this.basePositions[i + 1];
        const bz = this.basePositions[i + 2];

        const wave =
          Math.sin(bx * 2.5 + timeSeconds * 1.25) *
          Math.cos(by * 2.2 + timeSeconds * 1.05) *
          Math.sin(bz * 2.4 + timeSeconds * 0.9);

        const disp = 1 + wave * (0.075 + rippleAmp);
        arr[i] = bx * disp;
        arr[i + 1] = by * disp;
        arr[i + 2] = bz * disp;
      }
      pos.needsUpdate = true;
      this.geometry.computeVertexNormals();
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    this.envRT.dispose();
    this.renderer.dispose();
  }
}
