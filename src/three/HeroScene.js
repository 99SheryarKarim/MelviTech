import * as THREE from 'three'

/*
  MelviTech hero scene (original).
  - A stippled terrain of ~30k points generated from noise in a custom shader.
  - A breathing "intelligence core": a noise-displaced point sphere + wire shell.
  - An orbit ring of particles and slow rising dust.
  - Pointer swells the ground and tints it; click/tap sends a ripple wave.
  - Theme aware (ink / accent colours come from CSS variables).
*/

const NOISE = /* glsl */ `
  vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
  float snoise(vec3 v){
    const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
    vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
    vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
    vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
    i=mod289(i);
    vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
    float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
    vec4 j=p-49.0*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
    vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
    vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
    vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
    vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
    vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
    vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
    p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
    vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
    return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
  }
  float fbm(vec3 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*snoise(p); p*=2.03; a*=0.5; } return s; }
`

const terrainVert = /* glsl */ `
  ${NOISE}
  uniform float uTime, uIntro, uCurAmt, uWaveT, uDpr, uSize, uScroll;
  uniform vec2 uCursor, uWaveAt;
  attribute float aSeed;
  varying float vH, vGlow, vFade, vWave;
  void main(){
    vec3 p = position;
    float r = length(p.xz);
    // valley in the middle (where the core floats), ridges further out
    float ridge = smoothstep(2.0, 11.0, r);
    float n = fbm(vec3(p.xz * 0.16, uTime * 0.035));
    float h = (n * 0.5 + 0.5) * (0.35 + ridge * 3.2) - 0.4;
    h += pow(max(0.0, snoise(vec3(p.xz * 0.07 + 4.0, 1.0))), 2.0) * ridge * 2.6;

    // pointer swell
    float dc = distance(p.xz, uCursor);
    float swell = exp(-dc * dc * 0.35) * uCurAmt;
    h += swell * 0.9;

    // click ripple
    float dw = distance(p.xz, uWaveAt);
    float front = uWaveT * 7.0;
    float wave = exp(-pow(dw - front, 2.0) * 1.4) * exp(-uWaveT * 1.3) * step(0.0, uWaveT);
    h += wave * 0.7;

    // intro: rise from flat, outward from the centre
    float intro = smoothstep(r * 0.06, r * 0.06 + 0.6, uIntro * 1.6);
    p.y = mix(-0.6, h, intro);
    p.y -= uScroll * 1.5;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    gl_PointSize = uSize * uDpr * (0.6 + aSeed * 0.6) * (10.0 / depth) * (1.0 + swell * 0.8 + wave);

    vH = h;
    vGlow = swell + wave;
    vWave = wave;
    vFade = intro * smoothstep(26.0, 8.0, depth) * smoothstep(13.5, 9.0, r);
  }
`

const terrainFrag = /* glsl */ `
  uniform vec3 uInk, uAccent, uAccent2;
  uniform float uOpacity;
  varying float vH, vGlow, vFade, vWave;
  void main(){
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.15, d);
    float hi = smoothstep(0.6, 3.4, vH);
    vec3 col = mix(uInk, mix(uAccent, uAccent2, hi), clamp(hi * 0.55 + vGlow * 1.2, 0.0, 1.0));
    gl_FragColor = vec4(col, a * vFade * (0.35 + hi * 0.45 + vGlow * 0.6) * uOpacity);
  }
`

const coreVert = /* glsl */ `
  ${NOISE}
  uniform float uTime, uIntro, uDpr, uPulse, uScroll;
  uniform vec2 uLean;
  attribute float aSeed;
  varying float vN, vFade;
  void main(){
    vec3 dir = normalize(position);
    float n = snoise(dir * 1.6 + vec3(0.0, uTime * 0.25, 0.0));
    float rad = 1.15 + n * 0.22 + sin(uTime * 1.4 + aSeed * 6.28) * 0.015 + uPulse * 0.25;
    vec3 p = dir * rad * smoothstep(0.0, 1.0, uIntro);
    p.xy += uLean * 0.25;
    p.y += 1.9 + sin(uTime * 0.6) * 0.08 - uScroll * 0.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 2.4) * uDpr * (8.0 / -mv.z);
    vN = n * 0.5 + 0.5;
    vFade = uIntro;
  }
`

const coreFrag = /* glsl */ `
  uniform vec3 uAccent, uAccent2, uInk;
  varying float vN, vFade;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 col = mix(uAccent, uAccent2, vN);
    col = mix(col, uInk, smoothstep(0.85, 1.0, vN) * 0.6);
    gl_FragColor = vec4(col, smoothstep(0.5, 0.05, d) * vFade * 0.95);
  }
`

const dustVert = /* glsl */ `
  uniform float uTime, uDpr, uIntro;
  attribute float aSeed;
  varying float vA;
  void main(){
    vec3 p = position;
    p.y = mod(p.y + uTime * (0.15 + aSeed * 0.25), 9.0) - 1.0;
    p.x += sin(uTime * 0.3 + aSeed * 20.0) * 0.3;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (1.0 + aSeed * 2.0) * uDpr * (9.0 / -mv.z);
    vA = smoothstep(-1.0, 1.0, p.y) * smoothstep(8.0, 4.0, p.y) * uIntro;
  }
`

const dustFrag = /* glsl */ `
  uniform vec3 uAccent2;
  varying float vA;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(uAccent2, smoothstep(0.5, 0.0, d) * vA * 0.5);
  }
`

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.35, 'rgba(255,255,255,0.85)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

function cssColor(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return new THREE.Color(v || fallback)
}

export class HeroScene {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas
    this.reduced = reducedMotion
    this.running = false
    this.visible = true
    this.clock = new THREE.Clock()

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(dpr)
    this.renderer.setClearColor(0x000000, 0)

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
    this.camera.position.set(0, 3.1, 9.2)
    this.target = new THREE.Vector3(0, 1.3, 0)

    // shared uniforms
    this.u = {
      uTime: { value: 0 },
      uIntro: { value: reducedMotion ? 1 : 0 },
      uDpr: { value: dpr },
      uScroll: { value: 0 },
      uInk: { value: new THREE.Color() },
      uAccent: { value: new THREE.Color() },
      uAccent2: { value: new THREE.Color() },
    }
    this.readTheme()

    this.buildTerrain()
    this.buildCore()
    this.buildRing()
    this.buildSatellites()
    this.buildDust()

    // pointer state
    this.pointer = new THREE.Vector2(0, 0)
    this.lean = new THREE.Vector2(0, 0)
    this.ray = new THREE.Raycaster()
    this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
    this.hit = new THREE.Vector3()
    this.curTarget = 0

    this.onMove = this.onMove.bind(this)
    this.onDown = this.onDown.bind(this)
    this.onLeave = () => (this.curTarget = 0)
    this.resize = this.resize.bind(this)
    this.tick = this.tick.bind(this)

    window.addEventListener('pointermove', this.onMove, { passive: true })
    canvas.addEventListener('pointerdown', this.onDown)
    document.documentElement.addEventListener('mouseleave', this.onLeave)
    this.ro = new ResizeObserver(this.resize)
    this.ro.observe(canvas.parentElement)
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      if (this.visible) this.start()
    })
    this.io.observe(canvas)
    this.resize()
  }

  readTheme() {
    this.u.uInk.value.copy(cssColor('--ink', '#f2f2f0'))
    this.u.uAccent.value.copy(cssColor('--accent', '#6366f1'))
    this.u.uAccent2.value.copy(cssColor('--accent-2', '#22d3ee'))
    this.shellMat?.color.copy(this.u.uAccent.value)
    this.ringMat?.color.copy(this.u.uAccent2.value)
    this.satMat?.color.copy(this.u.uInk.value)
    this.orbitMat?.color.copy(this.u.uAccent2.value)
    // dots read darker on a light background, so give them more weight there
    if (this.terrainU) this.terrainU.uSize.value = document.documentElement.dataset.theme === 'light' ? 3.0 : 2.6
    this.render?.()
  }

  buildTerrain() {
    const N = 175
    const size = 28
    const count = N * N
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    let i = 0
    for (let z = 0; z < N; z++) {
      for (let x = 0; x < N; x++) {
        const jx = (Math.random() - 0.5) * 0.08
        const jz = (Math.random() - 0.5) * 0.08
        pos[i * 3] = (x / (N - 1) - 0.5) * size + jx
        pos[i * 3 + 1] = 0
        pos[i * 3 + 2] = (z / (N - 1) - 0.5) * size + jz - 2
        seed[i] = Math.random()
        i++
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    this.terrainU = {
      ...this.u,
      uCursor: { value: new THREE.Vector2(99, 99) },
      uCurAmt: { value: 0 },
      uWaveAt: { value: new THREE.Vector2(0, 0) },
      uWaveT: { value: -1 },
      uSize: { value: 2.6 },
      uOpacity: { value: 1 },
    }
    const m = new THREE.ShaderMaterial({
      uniforms: this.terrainU,
      vertexShader: terrainVert,
      fragmentShader: terrainFrag,
      transparent: true,
      depthWrite: false,
    })
    this.terrain = new THREE.Points(g, m)
    this.terrain.frustumCulled = false
    this.scene.add(this.terrain)
  }

  buildCore() {
    const count = 2600
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const t = golden * i
      pos[i * 3] = Math.cos(t) * r
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = Math.sin(t) * r
      seed[i] = Math.random()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    this.coreU = { ...this.u, uPulse: { value: 0 }, uLean: { value: new THREE.Vector2() } }
    this.core = new THREE.Points(
      g,
      new THREE.ShaderMaterial({ uniforms: this.coreU, vertexShader: coreVert, fragmentShader: coreFrag, transparent: true, depthWrite: false }),
    )
    this.core.frustumCulled = false
    this.scene.add(this.core)

    // wire shell
    const shellGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1))
    this.shellMat = new THREE.LineBasicMaterial({ color: this.u.uAccent.value, transparent: true, opacity: 0 })
    this.shell = new THREE.LineSegments(shellGeo, this.shellMat)
    this.shell.position.y = 1.9
    this.scene.add(this.shell)
  }

  buildRing() {
    const count = 900
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2
      const r = 2.6 + (Math.random() - 0.5) * 0.35
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.08
      pos[i * 3 + 2] = Math.sin(a) * r
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    this.ringMat = new THREE.PointsMaterial({ size: 0.035, color: this.u.uAccent2.value, transparent: true, opacity: 0, depthWrite: false })
    this.ring = new THREE.Points(g, this.ringMat)
    this.ring.position.y = 1.9
    this.ring.rotation.x = 0.42
    this.ring.rotation.z = -0.18
    this.scene.add(this.ring)
  }

  // eight satellites, one per MelviTech capability, circling the core on a tilted orbit
  buildSatellites() {
    const R = 3.35
    const n = 8
    const pos = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      pos[i * 3] = Math.cos(a) * R
      pos[i * 3 + 2] = Math.sin(a) * R
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    this.satMat = new THREE.PointsMaterial({ size: 0.2, map: dotTexture(), color: this.u.uInk.value, transparent: true, opacity: 0, depthWrite: false })
    const sats = new THREE.Points(g, this.satMat)

    const path = []
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2
      path.push(new THREE.Vector3(Math.cos(a) * R, 0, Math.sin(a) * R))
    }
    this.orbitMat = new THREE.LineBasicMaterial({ color: this.u.uAccent2.value, transparent: true, opacity: 0 })
    const orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(path), this.orbitMat)

    this.satSpin = new THREE.Group()
    this.satSpin.add(sats)
    this.sat = new THREE.Group()
    this.sat.add(this.satSpin, orbit)
    this.sat.position.y = 1.9
    this.sat.rotation.set(-0.5, 0, 0.32)
    this.scene.add(this.sat)
  }

  buildDust() {
    const count = 420
    const pos = new Float32Array(count * 3)
    const seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = Math.random() * 9
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2
      seed[i] = Math.random()
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    this.dust = new THREE.Points(
      g,
      new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: dustVert, fragmentShader: dustFrag, transparent: true, depthWrite: false }),
    )
    this.dust.frustumCulled = false
    this.scene.add(this.dust)
  }

  onMove(e) {
    const rect = this.canvas.getBoundingClientRect()
    this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
    const inside = e.clientY >= rect.top && e.clientY <= rect.bottom
    this.curTarget = inside && e.pointerType !== 'touch' ? 1 : 0
  }

  onDown(e) {
    this.onMove(e)
    this.ray.setFromCamera(this.pointer, this.camera)
    if (this.ray.ray.intersectPlane(this.plane, this.hit)) {
      this.terrainU.uWaveAt.value.set(this.hit.x, this.hit.z)
      this.terrainU.uWaveT.value = 0
      this.pulse = 1
    }
  }

  setIntro(v) {
    this.u.uIntro.value = v
  }

  setScroll(v) {
    this.u.uScroll.value = v
  }

  resize() {
    const el = this.canvas.parentElement
    const w = el.clientWidth
    const h = el.clientHeight
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // pull back on narrow screens so the core stays in frame
    this.camera.fov = w < 700 ? 55 : 42
    this.camera.updateProjectionMatrix()
    // on wide screens the headline sits on the left, so the core floats to the right
    const off = w / h > 1.25 ? Math.min(3.6, (w / h - 1) * 4.6) : 0
    this.core.position.x = this.shell.position.x = this.ring.position.x = this.sat.position.x = off
    this.render()
  }

  start() {
    if (this.running) return
    this.running = true
    this.clock.getDelta()
    requestAnimationFrame(this.tick)
  }

  stop() {
    this.running = false
  }

  tick() {
    if (!this.running) return
    if (!this.visible) {
      this.running = false
      return
    }
    const dt = Math.min(this.clock.getDelta(), 0.05)
    const speed = this.reduced ? 0.15 : 1
    this.u.uTime.value += dt * speed

    // pointer → ground
    this.ray.setFromCamera(this.pointer, this.camera)
    if (this.ray.ray.intersectPlane(this.plane, this.hit)) {
      const c = this.terrainU.uCursor.value
      c.x += (this.hit.x - c.x) * 0.12
      c.y += (this.hit.z - c.y) * 0.12
    }
    const ca = this.terrainU.uCurAmt
    ca.value += (this.curTarget - ca.value) * 0.06

    if (this.terrainU.uWaveT.value >= 0) {
      this.terrainU.uWaveT.value += dt
      if (this.terrainU.uWaveT.value > 4) this.terrainU.uWaveT.value = -1
    }
    this.pulse = (this.pulse || 0) * 0.93
    this.coreU.uPulse.value = this.pulse

    // camera lean
    this.lean.x += (this.pointer.x - this.lean.x) * 0.04
    this.lean.y += (this.pointer.y - this.lean.y) * 0.04
    this.coreU.uLean.value.copy(this.lean)
    const sc = this.u.uScroll.value
    this.camera.position.x = this.lean.x * 0.8
    this.camera.position.y = 3.1 + this.lean.y * 0.35 + sc * 1.2
    this.camera.lookAt(this.target)

    const t = this.u.uTime.value
    const intro = this.u.uIntro.value
    this.shell.rotation.y = t * 0.12
    this.shell.rotation.x = t * 0.07
    this.shell.position.y = 1.9 + Math.sin(t * 0.6) * 0.08 - sc * 0.6
    this.shellMat.opacity = 0.18 * intro
    this.shell.scale.setScalar(0.6 + intro * 0.4 + this.pulse * 0.15)
    this.ring.rotation.y = t * 0.18
    this.ring.position.y = this.shell.position.y
    this.ringMat.opacity = 0.7 * intro
    this.sat.position.y = this.shell.position.y
    this.sat.scale.setScalar(0.5 + intro * 0.5)
    this.satSpin.rotation.y = -t * 0.22
    this.satMat.opacity = intro
    this.orbitMat.opacity = 0.22 * intro

    this.render()
    requestAnimationFrame(this.tick)
  }

  render() {
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.stop()
    window.removeEventListener('pointermove', this.onMove)
    this.canvas.removeEventListener('pointerdown', this.onDown)
    document.documentElement.removeEventListener('mouseleave', this.onLeave)
    this.ro.disconnect()
    this.io.disconnect()
    this.scene.traverse((o) => {
      o.geometry?.dispose()
      o.material?.dispose()
    })
    this.renderer.dispose()
  }
}
