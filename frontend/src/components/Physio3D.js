import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import BodyBothSides from "./BodyBothSides";

// Simple mapping for highlighting — we'll change material color on selection
const HIGHLIGHT_COLOR = 0x00b4d8;

export default function Physio3D({
  selected,
  modelUrl,
  onPartClick,
  forceLocal = false,
}) {
  const mountRef = useRef(null);
  const sceneRef = useRef();
  const mixersRef = useRef([]);
  const [SandboxComp, setSandboxComp] = useState(null);

  // try to dynamically import the sandbox package (reactjs-human-body)
  useEffect(() => {
    let canceled = false;
    import("reactjs-human-body")
      .then((m) => {
        const Comp = m.BodyComponent || m.default || null;
        if (!canceled && Comp) setSandboxComp(() => Comp);
      })
      .catch((err) => {
        // failed to load sandbox package — we'll silently fall back to three.js
        // console.warn('reactjs-human-body import failed', err);
      });
    return () => {
      canceled = true;
    };
  }, []);

  // three.js effect only runs when the sandbox component is not available
  useEffect(() => {
    if (SandboxComp) return; // prefer sandbox when available
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    // dark background to match the model-area card and improve contrast
    scene.background = new THREE.Color(0x0b1220);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      45,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.5, 3);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mount.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 0.6);
    hemi.position.set(0, 1, 0);
    scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(3, 10, 10);
    scene.add(dir);

    // ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1;
    ground.receiveShadow = true;
    scene.add(ground);

    // Simple placeholder body using boxes/spheres if no model provided
    const placeholder = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      metalness: 0.1,
      roughness: 0.8,
    });

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.0, 0.4), mat);
    torso.position.set(0, 0.2, 0);
    placeholder.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 32, 32), mat);
    head.position.set(0, 0.95, 0);
    head.name = "Head";
    placeholder.add(head);

    const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.7, 0.18), mat);
    leftArm.position.set(-0.55, 0.2, 0);
    leftArm.rotation.z = 0.1;
    leftArm.name = "LeftArm";
    placeholder.add(leftArm);

    const rightArm = leftArm.clone();
    rightArm.position.set(0.55, 0.2, 0);
    rightArm.name = "RightArm";
    placeholder.add(rightArm);

    const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.9, 0.22), mat);
    leftLeg.position.set(-0.18, -0.9, 0);
    leftLeg.name = "LeftLeg";
    placeholder.add(leftLeg);

    const rightLeg = leftLeg.clone();
    rightLeg.position.set(0.18, -0.9, 0);
    rightLeg.name = "RightLeg";
    placeholder.add(rightLeg);

    // make placeholder larger so it fills the model area
    placeholder.scale.set(1.6, 1.6, 1.6);
    placeholder.position.set(0, -0.4, 0);
    scene.add(placeholder);

    // If modelUrl provided, attempt to load GLTF and replace placeholder
    const loader = new GLTFLoader();
    if (modelUrl) {
      loader.load(
        modelUrl,
        (gltf) => {
          // remove placeholder
          scene.remove(placeholder);
          const model = gltf.scene || gltf.scenes[0];
          model.scale.set(1.2, 1.2, 1.2);
          model.position.set(0, -1.1, 0);
          scene.add(model);
        },
        undefined,
        (err) => {
          console.warn("GLTF load failed", err);
        }
      );
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    let req;
    const clock = new THREE.Clock();
    function animate() {
      const delta = clock.getDelta();
      mixersRef.current.forEach((m) => m.update(delta));
      controls.update();
      renderer.render(scene, camera);
      req = requestAnimationFrame(animate);
    }
    animate();

    function onResize() {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", onResize);

    // Store refs for cleanup and for selection updates
    mountRef.current.__three = { scene, renderer, camera, placeholder };

    return () => {
      cancelAnimationFrame(req);
      window.removeEventListener("resize", onResize);
      controls.dispose();
      renderer.dispose();
      // remove DOM
      try {
        mount.removeChild(renderer.domElement);
      } catch (e) {
        /* ignore */
      }
    };
  }, [modelUrl]);

  // Highlight selected part by changing material color
  useEffect(() => {
    const three = mountRef.current && mountRef.current.__three;
    if (!three) return;
    const { scene, placeholder } = three;
    // reset colors
    scene.traverse((c) => {
      if (c.isMesh) {
        c.material.color.set(0xdbeafe);
      }
    });
    if (!selected) return;
    // simple mapping to placeholder names
    const sel = selected.toLowerCase();
    const mapNames = {
      neck: ["Head"],
      shoulder: ["LeftArm", "RightArm"],
      "lower back": ["LeftLeg", "RightLeg"],
      knee: ["LeftLeg", "RightLeg"],
      ankle: ["LeftLeg", "RightLeg"],
      wrist: ["LeftArm", "RightArm"],
    };
    const names = mapNames[sel] || [];
    names.forEach((n) => {
      const obj = scene.getObjectByName(n);
      if (obj && obj.isMesh) obj.material.color.set(HIGHLIGHT_COLOR);
    });
  }, [selected]);

  // Render our local front+back SVG body (preferred — no peer-deps)
  // map selected area (e.g. "Neck") to part ids used in BodyBothSides
  const areaToPart = (area) => {
    if (!area) return null;
    const a = area.toLowerCase();
    if (a.includes("neck") || a.includes("head")) return "head";
    if (a.includes("shoulder")) return "left_shoulder";
    if (a.includes("lower back") || a.includes("back")) return "stomach";
    if (a.includes("knee") || a.includes("leg")) return "left_leg";
    if (a.includes("ankle") || a.includes("foot")) return "left_foot";
    if (a.includes("wrist") || a.includes("hand")) return "left_hand";
    return null;
  };

  // If sandbox component loaded, render it (this is the exact sandbox model requested).
  const partsInput = {};
  const mapped = areaToPart(selected);
  if (mapped) partsInput[mapped] = { selected: true };

  const handleClick = (id) => {
    // clicked id is normalized (e.g. 'head', 'left_shoulder') — map to domain area
    const partToArea = (pid) => {
      if (!pid) return null;
      if (pid.includes("head")) return "Neck";
      if (pid.includes("shoulder")) return "Shoulder";
      if (pid.includes("stomach") || pid.includes("chest")) return "Lower Back";
      if (pid.includes("leg")) return "Knee";
      if (pid.includes("foot")) return "Ankle";
      if (pid.includes("hand")) return "Wrist";
      return null;
    };
    const area = partToArea(id);
    if (area && typeof onPartClick === "function") onPartClick(area);
  };

  // If the sandbox component loaded but the caller asked to force the local
  // fallback (useful for development or when the sandbox looks wrong), honor
  // the `forceLocal` prop. Otherwise prefer the sandbox when available.
  if (SandboxComp && !forceLocal) {
    const Comp = SandboxComp;
    return (
      <div style={{ width: "100%", height: "100%" }}>
        <Comp
          partsInput={partsInput}
          onClick={handleClick}
          onChange={() => {}}
        />
      </div>
    );
  }

  // If the sandbox component isn't available, render the lightweight local
  // front+back SVG body so the UI shows both sides and clicks behave
  // consistently. This avoids relying on the installed sandbox package at
  // runtime and ensures the backside added in `BodyBothSides` is visible.
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <BodyBothSides partsInput={partsInput} onClick={handleClick} />
    </div>
  );
}
