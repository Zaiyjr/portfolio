<script setup lang="ts">
import * as THREE from 'three'

const container = ref<HTMLDivElement | null>(null)

let animationFrame = 0
let renderer: THREE.WebGLRenderer | null = null
let resizeObserver: ResizeObserver | null = null
let cleanupPointer: (() => void) | null = null
const disposables: Array<{ dispose: () => void }> = []

function track<T extends { dispose: () => void }>(resource: T): T {
  disposables.push(resource)
  return resource
}

onMounted(() => {
  const el = container.value
  if (!el) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const scene = new THREE.Scene()
  const width = Math.max(el.clientWidth, 320)
  const height = Math.max(el.clientHeight, 320)

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100)
  camera.position.set(0.2, 1.55, 6.8)
  camera.lookAt(0, 0.15, 0)

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height)
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const root = new THREE.Group()
  root.position.set(0, -0.35, 0)
  root.rotation.y = -0.32
  root.rotation.x = 0.08
  scene.add(root)

  // Lighting
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.75))

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.25)
  keyLight.position.set(4, 6, 5)
  scene.add(keyLight)

  const screenGlow = new THREE.PointLight(0x38bdf8, 8, 8)
  screenGlow.position.set(0.1, 1.15, 0.6)
  scene.add(screenGlow)

  const lampLight = new THREE.PointLight(0xfbbf24, 9, 6)
  lampLight.position.set(1.35, 1.15, 0.35)
  scene.add(lampLight)

  // Materials
  const deskWoodMat = track(new THREE.MeshStandardMaterial({ color: 0x8c523b, roughness: 0.6, metalness: 0.1 }))
  const legMetalMat = track(new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.4, metalness: 0.7 }))
  const monitorFrameMat = track(new THREE.MeshStandardMaterial({ color: 0x1e2433, roughness: 0.35, metalness: 0.5 }))
  const screenBgMat = track(new THREE.MeshStandardMaterial({ color: 0x0b1224, emissive: 0x0f1d3a, emissiveIntensity: 0.9, roughness: 0.2 }))
  const voltMat = track(new THREE.MeshStandardMaterial({ color: 0xd4ff3f, emissive: 0xd4ff3f, emissiveIntensity: 0.8 }))
  const cyanMat = track(new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.8 }))
  const coralMat = track(new THREE.MeshStandardMaterial({ color: 0xe04f4f, roughness: 0.45 }))
  const chairRedMat = track(new THREE.MeshStandardMaterial({ color: 0xc83737, roughness: 0.5 }))
  const suitMat = track(new THREE.MeshStandardMaterial({ color: 0x181c29, roughness: 0.6 }))
  const skinMat = track(new THREE.MeshStandardMaterial({ color: 0xf1c2a0, roughness: 0.6 }))
  const hairMat = track(new THREE.MeshStandardMaterial({ color: 0x5c3a28, roughness: 0.7 }))
  const drawerBodyMat = track(new THREE.MeshStandardMaterial({ color: 0x5d2e46, roughness: 0.6 }))
  const drawerFrontMat = track(new THREE.MeshStandardMaterial({ color: 0xd98057, roughness: 0.55 }))
  const lampYellowMat = track(new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.7 }))
  const plantGreenMat = track(new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.5 }))
  const potMat = track(new THREE.MeshStandardMaterial({ color: 0x7c4331, roughness: 0.7 }))

  // ── FLOOR SHADOW / BASE LINE ──────────────────────────────────────────
  const floorGeo = track(new THREE.CylinderGeometry(2.55, 2.55, 0.04, 48))
  const floorMat = track(new THREE.MeshStandardMaterial({ color: 0x0d1017, roughness: 0.9, transparent: true, opacity: 0.65 }))
  const floor = new THREE.Mesh(floorGeo, floorMat)
  floor.position.set(0.1, -0.78, 0)
  root.add(floor)

  // ── DESK ──────────────────────────────────────────────────────────────
  const deskTop = new THREE.Mesh(track(new THREE.BoxGeometry(3.5, 0.1, 1.35)), deskWoodMat)
  deskTop.position.set(0.05, 0.25, 0)
  root.add(deskTop)

  const legGeo = track(new THREE.BoxGeometry(0.1, 1.0, 0.1))
  const legPositions: Array<[number, number, number]> = [
    [-1.55, -0.28, -0.52],
    [-1.55, -0.28, 0.52],
    [0.82, -0.28, -0.52],
    [0.82, -0.28, 0.52],
  ]
  for (const [x, y, z] of legPositions) {
    const leg = new THREE.Mesh(legGeo, legMetalMat)
    leg.position.set(x, y, z)
    root.add(leg)
  }

  // ── RIGHT DRAWER CABINET ──────────────────────────────────────────────
  const cabinet = new THREE.Mesh(track(new THREE.BoxGeometry(0.88, 0.92, 0.95)), drawerBodyMat)
  cabinet.position.set(1.52, -0.32, 0.05)
  root.add(cabinet)

  const drawerGeo = track(new THREE.BoxGeometry(0.76, 0.22, 0.06))
  for (let i = 0; i < 3; i++) {
    const front = new THREE.Mesh(drawerGeo, drawerFrontMat)
    front.position.set(1.52, -0.58 + i * 0.26, 0.53)
    root.add(front)
  }

  // Stacked books + plant on cabinet
  const bookColors = [coralMat, plantGreenMat, lampYellowMat]
  bookColors.forEach((mat, i) => {
    const book = new THREE.Mesh(track(new THREE.BoxGeometry(0.56, 0.08, 0.4)), mat)
    book.position.set(1.36, 0.18 + i * 0.085, 0.12)
    root.add(book)
  })

  const pot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 16)), potMat)
  pot.position.set(1.86, 0.26, 0.1)
  root.add(pot)

  const leafGeo = track(new THREE.SphereGeometry(0.12, 12, 12))
  const leafOffsets: Array<[number, number, number]> = [
    [1.86, 0.45, 0.1],
    [1.76, 0.41, 0.14],
    [1.95, 0.42, 0.06],
  ]
  for (const [x, y, z] of leafOffsets) {
    const leaf = new THREE.Mesh(leafGeo, plantGreenMat)
    leaf.scale.set(0.7, 1.35, 0.5)
    leaf.position.set(x, y, z)
    root.add(leaf)
  }

  // ── CENTER MAIN MONITOR (CODE) ────────────────────────────────────────
  const mainMonitor = new THREE.Group()
  mainMonitor.position.set(0.05, 0.95, -0.32)
  root.add(mainMonitor)

  mainMonitor.add(new THREE.Mesh(track(new THREE.BoxGeometry(1.35, 0.86, 0.07)), monitorFrameMat))
  const mainScreen = new THREE.Mesh(track(new THREE.BoxGeometry(1.24, 0.74, 0.02)), screenBgMat)
  mainScreen.position.z = 0.036
  mainMonitor.add(mainScreen)

  const standNeck = new THREE.Mesh(track(new THREE.BoxGeometry(0.14, 0.28, 0.08)), legMetalMat)
  standNeck.position.set(0, -0.54, -0.02)
  mainMonitor.add(standNeck)
  const standBase = new THREE.Mesh(track(new THREE.BoxGeometry(0.5, 0.04, 0.28)), legMetalMat)
  standBase.position.set(0, -0.66, 0.04)
  mainMonitor.add(standBase)

  // Animated code lines on main monitor
  const codeLines: THREE.Mesh[] = []
  const lineSpecs: Array<{ w: number; x: number; y: number; mat: THREE.Material }> = [
    { w: 0.45, x: -0.32, y: 0.24, mat: cyanMat },
    { w: 0.68, x: -0.18, y: 0.14, mat: voltMat },
    { w: 0.52, x: -0.22, y: 0.04, mat: cyanMat },
    { w: 0.78, x: -0.1, y: -0.06, mat: voltMat },
    { w: 0.4, x: -0.26, y: -0.16, mat: coralMat },
    { w: 0.6, x: -0.15, y: -0.26, mat: cyanMat },
  ]
  for (const spec of lineSpecs) {
    const line = new THREE.Mesh(track(new THREE.BoxGeometry(spec.w, 0.035, 0.015)), spec.mat)
    line.position.set(spec.x, spec.y, 0.05)
    mainMonitor.add(line)
    codeLines.push(line)
  }

  // ── LEFT MONITOR (UI / BROWSER) ───────────────────────────────────────
  const leftMonitor = new THREE.Group()
  leftMonitor.position.set(-1.18, 0.92, -0.12)
  leftMonitor.rotation.y = 0.34
  root.add(leftMonitor)

  leftMonitor.add(new THREE.Mesh(track(new THREE.BoxGeometry(1.02, 0.74, 0.06)), monitorFrameMat))
  const leftScreen = new THREE.Mesh(track(new THREE.BoxGeometry(0.92, 0.64, 0.02)), screenBgMat)
  leftScreen.position.z = 0.032
  leftMonitor.add(leftScreen)

  const uiBlock1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.36, 0.18, 0.015)), cyanMat)
  uiBlock1.position.set(-0.2, 0.12, 0.045)
  leftMonitor.add(uiBlock1)

  const uiBlock2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.36, 0.14, 0.015)), coralMat)
  uiBlock2.position.set(-0.2, -0.12, 0.045)
  leftMonitor.add(uiBlock2)

  const uiBlock3 = new THREE.Mesh(track(new THREE.BoxGeometry(0.34, 0.34, 0.015)), voltMat)
  uiBlock3.position.set(0.22, 0.0, 0.045)
  leftMonitor.add(uiBlock3)

  // ── RIGHT LAPTOP ──────────────────────────────────────────────────────
  const laptop = new THREE.Group()
  laptop.position.set(0.95, 0.32, 0.02)
  laptop.rotation.y = -0.38
  root.add(laptop)

  laptop.add(new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 0.04, 0.46)), legMetalMat))
  const laptopLid = new THREE.Group()
  laptopLid.position.set(0, 0.24, -0.22)
  laptopLid.rotation.x = -0.2
  laptop.add(laptopLid)

  laptopLid.add(new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 0.46, 0.035)), legMetalMat))
  const laptopScreen = new THREE.Mesh(track(new THREE.BoxGeometry(0.6, 0.38, 0.015)), screenBgMat)
  laptopScreen.position.z = 0.02
  laptopLid.add(laptopScreen)

  const lapCode = new THREE.Mesh(track(new THREE.BoxGeometry(0.38, 0.03, 0.01)), voltMat)
  lapCode.position.set(-0.06, 0.06, 0.032)
  laptopLid.add(lapCode)
  const lapCode2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.28, 0.03, 0.01)), cyanMat)
  lapCode2.position.set(-0.11, -0.02, 0.032)
  laptopLid.add(lapCode2)

  // ── DESK PROPS: MUG, LAMP, PEN CUP ────────────────────────────────────
  const mug = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.075, 0.16, 16)), coralMat)
  mug.position.set(0.45, 0.38, 0.25)
  root.add(mug)

  const penCup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.07, 0.06, 0.18, 14)), lampYellowMat)
  penCup.position.set(-1.45, 0.39, 0.32)
  root.add(penCup)

  // Desk lamp
  const lampGroup = new THREE.Group()
  lampGroup.position.set(1.42, 0.3, -0.3)
  root.add(lampGroup)

  lampGroup.add(new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 16)), monitorFrameMat))
  const arm1 = new THREE.Mesh(track(new THREE.BoxGeometry(0.04, 0.56, 0.04)), monitorFrameMat)
  arm1.position.set(0.08, 0.28, 0)
  arm1.rotation.z = -0.32
  lampGroup.add(arm1)
  const arm2 = new THREE.Mesh(track(new THREE.BoxGeometry(0.04, 0.42, 0.04)), monitorFrameMat)
  arm2.position.set(0.0, 0.65, 0)
  arm2.rotation.z = 0.68
  lampGroup.add(arm2)
  const shade = new THREE.Mesh(track(new THREE.ConeGeometry(0.15, 0.22, 16)), lampYellowMat)
  shade.position.set(-0.18, 0.72, 0)
  shade.rotation.z = -0.65
  lampGroup.add(shade)

  // ── DEVELOPER & RED OFFICE CHAIR ──────────────────────────────────────
  const devGroup = new THREE.Group()
  devGroup.position.set(-0.35, -0.22, 0.72)
  root.add(devGroup)

  // Chair
  const seat = new THREE.Mesh(track(new THREE.BoxGeometry(0.68, 0.1, 0.62)), chairRedMat)
  seat.position.set(0, 0.02, 0.12)
  devGroup.add(seat)

  const backrest = new THREE.Mesh(track(new THREE.BoxGeometry(0.64, 0.78, 0.1)), chairRedMat)
  backrest.position.set(0, 0.46, 0.42)
  backrest.rotation.x = -0.08
  devGroup.add(backrest)

  const chairStem = new THREE.Mesh(track(new THREE.CylinderGeometry(0.045, 0.045, 0.48, 12)), legMetalMat)
  chairStem.position.set(0, -0.26, 0.12)
  devGroup.add(chairStem)

  const chairBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 5)), monitorFrameMat)
  chairBase.position.set(0, -0.5, 0.12)
  devGroup.add(chairBase)

  // Developer torso, head, arms
  const torso = new THREE.Mesh(track(new THREE.BoxGeometry(0.5, 0.68, 0.32)), suitMat)
  torso.position.set(0, 0.42, 0.06)
  devGroup.add(torso)

  const head = new THREE.Group()
  head.position.set(0, 0.95, 0.02)
  devGroup.add(head)

  head.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.21, 18, 18)), skinMat))
  const hairCap = new THREE.Mesh(track(new THREE.SphereGeometry(0.22, 18, 18, 0, Math.PI * 2, 0, Math.PI * 0.58)), hairMat)
  hairCap.position.y = 0.02
  head.add(hairCap)

  const leftArm = new THREE.Mesh(track(new THREE.BoxGeometry(0.13, 0.13, 0.52)), suitMat)
  leftArm.position.set(-0.24, 0.48, -0.22)
  devGroup.add(leftArm)

  const rightArm = new THREE.Mesh(track(new THREE.BoxGeometry(0.13, 0.13, 0.52)), suitMat)
  rightArm.position.set(0.24, 0.48, -0.22)
  devGroup.add(rightArm)

  // Pointer interaction
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }

  const onPointerMove = (event: PointerEvent) => {
    const rect = el.getBoundingClientRect()
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
    const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    target.x = Math.max(-1, Math.min(1, nx))
    target.y = Math.max(-1, Math.min(1, ny))
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  cleanupPointer = () => window.removeEventListener('pointermove', onPointerMove)

  resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (!entry || !renderer) return
    const nextWidth = Math.max(entry.contentRect.width, 1)
    const nextHeight = Math.max(entry.contentRect.height, 1)
    camera.aspect = nextWidth / nextHeight
    camera.updateProjectionMatrix()
    renderer.setSize(nextWidth, nextHeight)
  })
  resizeObserver.observe(el)

  const clock = new THREE.Clock()

  const renderFrame = () => {
    const elapsed = clock.getElapsedTime()

    current.x += (target.x - current.x) * 0.05
    current.y += (target.y - current.y) * 0.05

    root.rotation.y = -0.32 + Math.sin(elapsed * 0.4) * 0.14 + current.x * 0.42
    root.rotation.x = 0.08 + Math.cos(elapsed * 0.3) * 0.03 - current.y * 0.2
    root.position.y = -0.35 + Math.sin(elapsed * 1.1) * 0.05

    // Subtle typing & head glance motion
    leftArm.position.y = 0.48 + Math.sin(elapsed * 9) * 0.012
    rightArm.position.y = 0.48 + Math.cos(elapsed * 9) * 0.012
    head.rotation.y = Math.sin(elapsed * 0.7) * 0.14

    // Live pulsing code lines
    codeLines.forEach((line, i) => {
      const pulse = 0.78 + Math.sin(elapsed * 2.4 + i * 0.9) * 0.22
      line.scale.x = pulse
    })

    renderer?.render(scene, camera)

    if (!reducedMotion) {
      animationFrame = requestAnimationFrame(renderFrame)
    }
  }

  renderFrame()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)
  cleanupPointer?.()
  resizeObserver?.disconnect()
  for (const item of disposables) {
    item.dispose()
  }
  disposables.length = 0
  if (renderer) {
    renderer.dispose()
    renderer.domElement.remove()
    renderer = null
  }
})
</script>

<template>
  <div ref="container" class="relative h-full w-full min-h-[22rem] cursor-grab active:cursor-grabbing" aria-hidden="true" />
</template>
