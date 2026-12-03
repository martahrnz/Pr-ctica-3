import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CONFIG } from './config.js';

export function detectarSoftwareGL() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function crearTexturaSombraContacto() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.45)');
  grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.18)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crearTexturaCesped(maxAniso) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const franjas = CONFIG.CAMPO.FRANJAS;
  const altoFranja = h / franjas;
  for (let i = 0; i < franjas; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#2f8a45' : '#379c4f';
    ctx.fillRect(0, i * altoFranja, w, altoFranja + 1);
  }

  // Sutil textura de hierba
  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    ctx.fillRect(x, y, 3, 6);
  }

  // Líneas blancas del campo
  const pad = 42;
  const campoW = w - pad * 2;
  const campoH = h - pad * 2;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.lineWidth = 8;

  // Borde exterior
  ctx.strokeRect(pad, pad, campoW, campoH);

  // Línea de medio campo
  ctx.beginPath();
  ctx.moveTo(pad, h / 2);
  ctx.lineTo(w - pad, h / 2);
  ctx.stroke();

  // Círculo central
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 118, 0, Math.PI * 2);
  ctx.stroke();

  // Punto central
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 10, 0, Math.PI * 2);
  ctx.fill();

  // Áreas norte y sur
  const areaW = 460;
  const areaH = 190;
  const areaChicaW = 240;
  const areaChicaH = 74;

  ctx.strokeRect(w / 2 - areaW / 2, pad, areaW, areaH);
  ctx.strokeRect(w / 2 - areaChicaW / 2, pad, areaChicaW, areaChicaH);

  ctx.strokeRect(w / 2 - areaW / 2, h - pad - areaH, areaW, areaH);
  ctx.strokeRect(w / 2 - areaChicaW / 2, h - pad - areaChicaH, areaChicaW, areaChicaH);

  // Puntos de penalti
  ctx.beginPath();
  ctx.arc(w / 2, pad + 135, 8, 0, Math.PI * 2);
  ctx.arc(w / 2, h - pad - 135, 8, 0, Math.PI * 2);
  ctx.fill();

  // Semicírculos de área
  ctx.beginPath();
  ctx.arc(w / 2, pad + 135, 85, 0.22 * Math.PI, 0.78 * Math.PI);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(w / 2, h - pad - 135, 85, 1.22 * Math.PI, 1.78 * Math.PI);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function crearTexturaPelota() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 128);

  ctx.fillStyle = '#1e293b';
  const puntos = [
    [32, 32], [96, 32], [160, 32], [224, 32],
    [64, 96], [128, 96], [192, 96],
  ];
  for (const [cx, cy] of puntos) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const ang = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const x = cx + Math.cos(ang) * 16;
      const y = cy + Math.sin(ang) * 16;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function crearTexturaRed() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.85)';
  ctx.lineWidth = 3;
  const paso = 16;
  for (let i = 0; i <= 128; i += paso) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function construirPorteria(zPos, direccionInterior, matPoste, matRed, matBase) {
  const { PORTERIA_ANCHO, PORTERIA_ALTO, PORTERIA_PROFUNDIDAD, GROSOR_POSTE } = CONFIG.CAMPO;
  const grupo = new THREE.Group();
  grupo.position.set(0, 0, zPos);

  const mitadW = PORTERIA_ANCHO / 2;
  const prof = PORTERIA_PROFUNDIDAD * direccionInterior;

  // Postes delanteros
  const geoPoste = new THREE.CylinderGeometry(GROSOR_POSTE * 0.5, GROSOR_POSTE * 0.5, PORTERIA_ALTO, 12);
  const posteIzq = new THREE.Mesh(geoPoste, matPoste);
  posteIzq.position.set(-mitadW, PORTERIA_ALTO / 2, 0);
  posteIzq.castShadow = true;

  const posteDer = new THREE.Mesh(geoPoste, matPoste);
  posteDer.position.set(mitadW, PORTERIA_ALTO / 2, 0);
  posteDer.castShadow = true;

  // Larguero superior
  const geoLarguero = new THREE.CylinderGeometry(GROSOR_POSTE * 0.5, GROSOR_POSTE * 0.5, PORTERIA_ANCHO + GROSOR_POSTE, 12);
  const larguero = new THREE.Mesh(geoLarguero, matPoste);
  larguero.rotation.z = Math.PI / 2;
  larguero.position.set(0, PORTERIA_ALTO, 0);
  larguero.castShadow = true;

  // Soportes traseros
  const geoBarraTrasera = new THREE.CylinderGeometry(GROSOR_POSTE * 0.35, GROSOR_POSTE * 0.35, PORTERIA_ALTO, 10);
  const trasIzq = new THREE.Mesh(geoBarraTrasera, matBase);
  trasIzq.position.set(-mitadW, PORTERIA_ALTO / 2, prof);
  trasIzq.castShadow = true;

  const trasDer = new THREE.Mesh(geoBarraTrasera, matBase);
  trasDer.position.set(mitadW, PORTERIA_ALTO / 2, prof);
  trasDer.castShadow = true;

  const geoProf = new THREE.CylinderGeometry(GROSOR_POSTE * 0.35, GROSOR_POSTE * 0.35, PORTERIA_PROFUNDIDAD, 10);
  const supIzq = new THREE.Mesh(geoProf, matBase);
  supIzq.rotation.x = Math.PI / 2;
  supIzq.position.set(-mitadW, PORTERIA_ALTO, prof / 2);

  const supDer = new THREE.Mesh(geoProf, matBase);
  supDer.rotation.x = Math.PI / 2;
  supDer.position.set(mitadW, PORTERIA_ALTO, prof / 2);

  const baseTrasera = new THREE.Mesh(
    new THREE.CylinderGeometry(GROSOR_POSTE * 0.35, GROSOR_POSTE * 0.35, PORTERIA_ANCHO, 10),
    matBase,
  );
  baseTrasera.rotation.z = Math.PI / 2;
  baseTrasera.position.set(0, GROSOR_POSTE * 0.35, prof);

  // Red trasera, techo y laterales
  const redFondo = new THREE.Mesh(new THREE.PlaneGeometry(PORTERIA_ANCHO, PORTERIA_ALTO), matRed);
  redFondo.position.set(0, PORTERIA_ALTO / 2, prof);

  const redTecho = new THREE.Mesh(new THREE.PlaneGeometry(PORTERIA_ANCHO, PORTERIA_PROFUNDIDAD), matRed);
  redTecho.rotation.x = Math.PI / 2;
  redTecho.position.set(0, PORTERIA_ALTO, prof / 2);

  const redLatIzq = new THREE.Mesh(new THREE.PlaneGeometry(PORTERIA_PROFUNDIDAD, PORTERIA_ALTO), matRed);
  redLatIzq.rotation.y = Math.PI / 2;
  redLatIzq.position.set(-mitadW, PORTERIA_ALTO / 2, prof / 2);

  const redLatDer = new THREE.Mesh(new THREE.PlaneGeometry(PORTERIA_PROFUNDIDAD, PORTERIA_ALTO), matRed);
  redLatDer.rotation.y = Math.PI / 2;
  redLatDer.position.set(mitadW, PORTERIA_ALTO / 2, prof / 2);

  grupo.add(
    posteIzq,
    posteDer,
    larguero,
    trasIzq,
    trasDer,
    supIzq,
    supDer,
    baseTrasera,
    redFondo,
    redTecho,
    redLatIzq,
    redLatDer,
  );

  // Colisionadores AABB sólidos para que el personaje no atraviese la portería
  const minZ = Math.min(zPos, zPos + prof) - 0.18;
  const maxZ = Math.max(zPos, zPos + prof) + 0.18;
  const colisionadores = [
    { minX: -mitadW - 0.25, maxX: mitadW + 0.25, minZ, maxZ },
  ];

  return { grupo, colisionadores };
}

function construirPuerta() {
  const { PUERTA_POS, PUERTA_ANCHO, PUERTA_LARGO, PUERTA_ALTO } = CONFIG.CAMPO;
  const grupo = new THREE.Group();
  grupo.position.set(PUERTA_POS.x, 0, PUERTA_POS.z);

  const matMarco = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.65 });
  const matHoja = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.6, metalness: 0.2 });
  const matLuz = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });
  const matPortal = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.85,
    transparent: true,
    opacity: 0,
    roughness: 0.2,
  });

  const pilarGeo = new THREE.BoxGeometry(PUERTA_ANCHO, PUERTA_ALTO, 0.45);
  const pilarNorte = new THREE.Mesh(pilarGeo, matMarco);
  pilarNorte.position.set(0, PUERTA_ALTO / 2, -PUERTA_LARGO / 2);
  pilarNorte.castShadow = true;

  const pilarSur = new THREE.Mesh(pilarGeo, matMarco);
  pilarSur.position.set(0, PUERTA_ALTO / 2, PUERTA_LARGO / 2);
  pilarSur.castShadow = true;

  const dintel = new THREE.Mesh(
    new THREE.BoxGeometry(PUERTA_ANCHO + 0.25, 0.48, PUERTA_LARGO + 0.65),
    matMarco,
  );
  dintel.position.set(0, PUERTA_ALTO + 0.24, 0);
  dintel.castShadow = true;

  const farol = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), matLuz);
  farol.position.set(-0.2, PUERTA_ALTO + 0.68, 0);

  // Hojas de puerta con pivote en los pilares
  const pivoteNorte = new THREE.Group();
  pivoteNorte.position.set(0, 0, -PUERTA_LARGO / 2 + 0.22);
  const hojaNorte = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, PUERTA_ALTO - 0.15, PUERTA_LARGO / 2 - 0.24),
    matHoja,
  );
  hojaNorte.position.set(0, (PUERTA_ALTO - 0.15) / 2, (PUERTA_LARGO / 2 - 0.24) / 2);
  hojaNorte.castShadow = true;
  pivoteNorte.add(hojaNorte);

  const pivoteSur = new THREE.Group();
  pivoteSur.position.set(0, 0, PUERTA_LARGO / 2 - 0.22);
  const hojaSur = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, PUERTA_ALTO - 0.15, PUERTA_LARGO / 2 - 0.24),
    matHoja,
  );
  hojaSur.position.set(0, (PUERTA_ALTO - 0.15) / 2, -(PUERTA_LARGO / 2 - 0.24) / 2);
  hojaSur.castShadow = true;
  pivoteSur.add(hojaSur);

  // Portal interior visible cuando se desbloquea
  const portal = new THREE.Mesh(
    new THREE.PlaneGeometry(PUERTA_LARGO - 0.5, PUERTA_ALTO - 0.2),
    matPortal,
  );
  portal.rotation.y = -Math.PI / 2;
  portal.position.set(0.1, PUERTA_ALTO / 2, 0);

  grupo.add(pilarNorte, pilarSur, dintel, farol, pivoteNorte, pivoteSur, portal);

  return {
    grupo,
    pivoteNorte,
    pivoteSur,
    matLuz,
    matPortal,
    abierta: false,
    aperturaProgreso: 0,
    colisionador: {
      minX: PUERTA_POS.x - PUERTA_ANCHO / 2 - 0.2,
      maxX: PUERTA_POS.x + PUERTA_ANCHO / 2 + 0.2,
      minZ: PUERTA_POS.z - PUERTA_LARGO / 2,
      maxZ: PUERTA_POS.z + PUERTA_LARGO / 2,
    },
  };
}

function construirEntornoExterior(scene) {
  const { ANCHO, LARGO } = CONFIG.CAMPO;
  const matValla = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.3 });
  const matBanda = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });

  const perimetro = new THREE.Group();
  const offsetX = ANCHO / 2 + 1.8;
  const offsetZ = LARGO / 2 + 2.8;

  // Vallas bajas laterales (dejando hueco para la puerta en el lado este)
  const vallaOeste = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, LARGO + 5.6), matValla);
  vallaOeste.position.set(-offsetX, 0.45, 0);
  vallaOeste.castShadow = true;

  const bandaOeste = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.2, LARGO + 5.6), matBanda);
  bandaOeste.position.set(-offsetX, 0.72, 0);

  // Valla este dividida en dos tramos para respetar la puerta
  const tramoLargo = (LARGO + 5.6 - CONFIG.CAMPO.PUERTA_LARGO) / 2;
  const vallaEsteN = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, tramoLargo), matValla);
  vallaEsteN.position.set(offsetX, 0.45, -(CONFIG.CAMPO.PUERTA_LARGO / 2 + tramoLargo / 2));
  const vallaEsteS = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.9, tramoLargo), matValla);
  vallaEsteS.position.set(offsetX, 0.45, CONFIG.CAMPO.PUERTA_LARGO / 2 + tramoLargo / 2);

  const vallaNorte = new THREE.Mesh(new THREE.BoxGeometry(ANCHO + 3.6, 0.9, 0.4), matValla);
  vallaNorte.position.set(0, 0.45, -offsetZ);
  const vallaSur = new THREE.Mesh(new THREE.BoxGeometry(ANCHO + 3.6, 0.9, 0.4), matValla);
  vallaSur.position.set(0, 0.45, offsetZ);

  perimetro.add(vallaOeste, bandaOeste, vallaEsteN, vallaEsteS, vallaNorte, vallaSur);

  // Árboles perimetrales instanciados para evitar vacío alrededor del campo
  const arbolesPos = [];
  for (let z = -24; z <= 24; z += 6) {
    arbolesPos.push([-20.5, z]);
    if (Math.abs(z) > 4) arbolesPos.push([20.5, z]);
  }
  for (let x = -15; x <= 15; x += 6) {
    arbolesPos.push([x, -26.5]);
    arbolesPos.push([x, 26.5]);
  }

  const troncoGeo = new THREE.CylinderGeometry(0.28, 0.36, 1.8, 8);
  const troncoMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.9 });
  const copaGeo = new THREE.DodecahedronGeometry(1.45, 1);
  const copaMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });

  const troncos = new THREE.InstancedMesh(troncoGeo, troncoMat, arbolesPos.length);
  const copas = new THREE.InstancedMesh(copaGeo, copaMat, arbolesPos.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();

  arbolesPos.forEach(([ax, az], idx) => {
    const escala = 0.88 + ((idx * 17) % 10) * 0.03;
    dummy.position.set(ax, 0.9 * escala, az);
    dummy.scale.set(escala, escala, escala);
    dummy.rotation.y = idx * 0.8;
    dummy.updateMatrix();
    troncos.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(ax, 2.3 * escala, az);
    dummy.scale.set(escala, escala * 1.1, escala);
    dummy.updateMatrix();
    copas.setMatrixAt(idx, dummy.matrix);

    color.setHSL(0.35 + (idx % 3) * 0.015, 0.58, 0.28 + (idx % 4) * 0.03);
    copas.setColorAt(idx, color);
  });

  troncos.computeBoundingSphere();
  copas.computeBoundingSphere();
  copas.castShadow = true;

  perimetro.add(troncos, copas);
  scene.add(perimetro);
}

export function crearEscena(contenedor) {
  const isSoftwareGl = detectarSoftwareGL();

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(contenedor.clientWidth || window.innerWidth, contenedor.clientHeight || window.innerHeight);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  contenedor.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const colorFondo = new THREE.Color(0xbfe0ef);
  scene.background = colorFondo;
  scene.fog = new THREE.Fog(0xbfe0ef, 48, 86);

  // Entorno PBR procedural
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();

  // Cámara ortográfica isométrica
  const aspect = (contenedor.clientWidth || window.innerWidth) / (contenedor.clientHeight || window.innerHeight);
  const frustum = CONFIG.CAMARA.FRUSTUM;
  const camera = new THREE.OrthographicCamera(
    (-frustum * aspect) / 2,
    (frustum * aspect) / 2,
    frustum / 2,
    -frustum / 2,
    0.1,
    150,
  );
  camera.position.set(CONFIG.CAMARA.OFFSET.x, CONFIG.CAMARA.OFFSET.y, CONFIG.CAMARA.OFFSET.z);
  camera.lookAt(0, 0, 0);

  // Iluminación de tres puntos cálida/fría
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e4620, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff4dc, 1.55);
  keyLight.position.set(16, 28, 14);
  keyLight.castShadow = !isSoftwareGl;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 70;
  keyLight.shadow.camera.left = -24;
  keyLight.shadow.camera.right = 24;
  keyLight.shadow.camera.top = 24;
  keyLight.shadow.camera.bottom = -24;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.02;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.42);
  rimLight.position.set(-18, 14, -16);
  scene.add(rimLight);

  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  // Terreno exterior amplio para que no parezca una caja flotante
  const sueloExterior = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0x266c36, roughness: 0.95, metalness: 0.0 }),
  );
  sueloExterior.rotation.x = -Math.PI / 2;
  sueloExterior.position.y = -0.02;
  sueloExterior.receiveShadow = true;
  scene.add(sueloExterior);

  // Campo de fútbol principal
  const texturaCampo = crearTexturaCesped(maxAniso);
  const campo = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.CAMPO.ANCHO, CONFIG.CAMPO.LARGO),
    new THREE.MeshStandardMaterial({
      map: texturaCampo,
      roughness: 0.88,
      metalness: 0.02,
    }),
  );
  campo.rotation.x = -Math.PI / 2;
  campo.position.y = 0;
  campo.receiveShadow = true;
  scene.add(campo);

  // Porterías
  const matPoste = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.4 });
  const matBase = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.45, metalness: 0.5 });
  const matRed = new THREE.MeshStandardMaterial({
    map: crearTexturaRed(),
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    roughness: 0.8,
  });

  const porteriaNorte = construirPorteria(-CONFIG.CAMPO.LARGO / 2 + 1.2, -1, matPoste, matRed, matBase);
  const porteriaSur = construirPorteria(CONFIG.CAMPO.LARGO / 2 - 1.2, 1, matPoste, matRed, matBase);
  scene.add(porteriaNorte.grupo, porteriaSur.grupo);

  // Pelotas en el campo
  const texSombra = crearTexturaSombraContacto();
  const texPelota = crearTexturaPelota();
  const geoPelota = new THREE.SphereGeometry(CONFIG.PELOTAS.RADIO, 20, 16);
  const matPelota = new THREE.MeshStandardMaterial({ map: texPelota, roughness: 0.42, metalness: 0.08 });
  const matSombra = new THREE.MeshBasicMaterial({ map: texSombra, transparent: true, depthWrite: false, opacity: 0.55 });

  const pelotas = CONFIG.PELOTAS.POSICIONES.map((pos) => {
    const grupo = new THREE.Group();
    grupo.position.set(pos.x, 0, pos.z);

    const malla = new THREE.Mesh(geoPelota, matPelota);
    malla.position.y = CONFIG.PELOTAS.RADIO;
    malla.castShadow = true;
    malla.rotation.set(Math.random() * 2, Math.random() * 2, 0);

    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), matSombra);
    sombra.rotation.x = -Math.PI / 2;
    sombra.position.y = 0.02;

    grupo.add(malla, sombra);
    scene.add(grupo);

    return {
      x: pos.x,
      z: pos.z,
      radio: CONFIG.PELOTAS.RADIO,
      grupo,
      malla,
    };
  });

  // Puerta de salida
  const puerta = construirPuerta();
  scene.add(puerta.grupo);

  // Entorno exterior
  construirEntornoExterior(scene);

  const colisionadoresEstaticos = [
    ...porteriaNorte.colisionadores,
    ...porteriaSur.colisionadores,
  ];

  function actualizarTamano() {
    const w = contenedor.clientWidth || window.innerWidth;
    const h = contenedor.clientHeight || window.innerHeight;
    const asp = w / h;
    camera.left = (-frustum * asp) / 2;
    camera.right = (frustum * asp) / 2;
    camera.top = frustum / 2;
    camera.bottom = -frustum / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  function actualizarPuerta(abierta, dt) {
    puerta.abierta = abierta;
    const objetivo = abierta ? 1 : 0;
    puerta.aperturaProgreso = THREE.MathUtils.damp(puerta.aperturaProgreso, objetivo, 5.5, dt);

    const angulo = puerta.aperturaProgreso * (Math.PI * 0.48);
    puerta.pivoteNorte.rotation.y = angulo;
    puerta.pivoteSur.rotation.y = -angulo;

    if (abierta) {
      puerta.matLuz.color.setHex(0x10b981);
      puerta.matLuz.emissive.setHex(0x10b981);
      puerta.matPortal.opacity = puerta.aperturaProgreso * 0.65;
    } else {
      puerta.matLuz.color.setHex(0xef4444);
      puerta.matLuz.emissive.setHex(0xef4444);
      puerta.matPortal.opacity = 0;
    }
  }

  const _camObjetivo = new THREE.Vector3();
  function actualizarCamara(jugadorPos, dt, inmediato = false) {
    _camObjetivo.set(
      jugadorPos.x + CONFIG.CAMARA.OFFSET.x,
      CONFIG.CAMARA.OFFSET.y,
      jugadorPos.z + CONFIG.CAMARA.OFFSET.z,
    );

    if (inmediato) {
      camera.position.copy(_camObjetivo);
    } else {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _camObjetivo.x, CONFIG.CAMARA.SUAVIZADO, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _camObjetivo.y, CONFIG.CAMARA.SUAVIZADO, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _camObjetivo.z, CONFIG.CAMARA.SUAVIZADO, dt);
    }

    camera.lookAt(
      camera.position.x - CONFIG.CAMARA.OFFSET.x,
      0,
      camera.position.z - CONFIG.CAMARA.OFFSET.z,
    );
  }

  return {
    renderer,
    scene,
    camera,
    isSoftwareGl,
    texSombra,
    pelotas,
    puerta,
    colisionadoresEstaticos,
    actualizarTamano,
    actualizarPuerta,
    actualizarCamara,
  };
}
