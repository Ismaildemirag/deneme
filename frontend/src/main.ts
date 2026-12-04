import * as THREE from "three";
import { Client } from "colyseus.js";
import { ROOM_NAME } from "../../shared/src/index";
import { SERVER_URL } from "./config";

const hud = document.getElementById("hud")!;

// --- Basit Three.js sahnesi (Aşama 3'te gerçek karakterlerle değişecek) ---
const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 4, 7);
camera.lookAt(0, 0, 0);
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.1));

const cube = new THREE.Mesh(
  new THREE.BoxGeometry(1.5, 1.5, 1.5),
  new THREE.MeshStandardMaterial({ color: 0xff7a59 })
);
cube.position.y = 0.75;
scene.add(cube);
const ground = new THREE.Mesh(
  new THREE.CircleGeometry(6, 24),
  new THREE.MeshStandardMaterial({ color: 0x6bcf7f })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}
window.addEventListener("resize", resize);
window.addEventListener("orientationchange", resize);
resize();

renderer.setAnimationLoop((t) => {
  cube.rotation.y = t / 1000;
  renderer.render(scene, camera);
});

// --- Sunucu bağlantı testi ---
async function connectTest() {
  hud.textContent = "Sunucuya bağlanılıyor…";
  try {
    const client = new Client(SERVER_URL);
    const room = await client.create(ROOM_NAME, { name: "Test" });
    const code = (room.state as { roomCode?: string }).roomCode ?? "?";
    hud.textContent = `Bağlandı ✓ Oda: ${code}`;
  } catch (e) {
    hud.textContent = "Sunucuya bağlanılamadı (sunucu uykuda olabilir)";
    console.error(e);
  }
}
connectTest();
