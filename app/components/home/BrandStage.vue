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

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
  camera.position.set(0, 1.35, 7.2)
  camera.lookAt(0, 0, 0)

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
  // Isometric presentation angle
  root.rotation.x = 0.28
  root.rotation.y = -0.58
  scene.add(root)

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.7))

  const voltLight = new THREE.PointLight(0xd4ff3f, 26, 20)
  voltLight.position.set(3.8, 3.6, 4.2)
  scene.add(voltLight)

  const cyanLight = new THREE.PointLight(0x38bdf8, 22, 20)
  cyanLight.position.set(-4.0, -2.2, 3.5)
  scene.add(cyanLight)

  // Shared materials
  const slabMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x11141c,
      metalness: 0.75,
      roughness: 0.28,
      transparent: true,
      opacity: 0.9,
    }),
  )
  const voltLineMat = track(
    new THREE.LineBasicMaterial({
      color: 0xd4ff3f,
      transparent: true,
      opacity: 0.8,
    }),
  )
  const cyanLineMat = track(
    new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.7,
    }),
  )
  const voltSolidMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd4ff3f,
      emissive: 0xd4ff3f,
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.2,
    }),
  )
  const cyanSolidMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.5,
      roughness: 0.25,
      metalness: 0.3,
    }),
  )
  const dimBlockMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1e2433,
      metalness: 0.5,
      roughness: 0.35,
    }),
  )

  const slabGeo = track(new THREE.BoxGeometry(2.7, 0.1, 2.0))
  const slabEdgesGeo = track(new THREE.EdgesGeometry(slabGeo))

  // ── LAYER 1 (TOP): FRONTEND / UI ─────────────────────────────────────
  const frontendGroup = new THREE.Group()
  frontendGroup.position.y = 1.25
  root.add(frontendGroup)

  frontendGroup.add(new THREE.Mesh(slabGeo, slabMat))
  frontendGroup.add(new THREE.LineSegments(slabEdgesGeo, voltLineMat))

  // Browser/UI header bar
  const uiHeaderGeo = track(new THREE.BoxGeometry(2.3, 0.08, 0.28))
  const uiHeader = new THREE.Mesh(uiHeaderGeo, dimBlockMat)
  uiHeader.position.set(0, 0.11, -0.68)
  frontendGroup.add(uiHeader)

  // UI hero card (Volt accent)
  const uiCardLeftGeo = track(new THREE.BoxGeometry(1.15, 0.12, 0.95))
  const uiCardLeft = new THREE.Mesh(uiCardLeftGeo, voltSolidMat)
  uiCardLeft.position.set(-0.56, 0.13, 0.14)
  frontendGroup.add(uiCardLeft)

  // UI stacked side widgets
  const uiCardRightGeo = track(new THREE.BoxGeometry(0.95, 0.09, 0.4))
  const uiWidget1 = new THREE.Mesh(uiCardRightGeo, dimBlockMat)
  uiWidget1.position.set(0.65, 0.11, -0.14)
  frontendGroup.add(uiWidget1)

  const uiWidget2 = new THREE.Mesh(uiCardRightGeo, dimBlockMat)
  uiWidget2.position.set(0.65, 0.11, 0.42)
  frontendGroup.add(uiWidget2)

  // ── LAYER 2 (MIDDLE): BACKEND / API ──────────────────────────────────
  const backendGroup = new THREE.Group()
  backendGroup.position.y = 0
  root.add(backendGroup)

  backendGroup.add(new THREE.Mesh(slabGeo, slabMat))
  backendGroup.add(new THREE.LineSegments(slabEdgesGeo, cyanLineMat))

  // Central API core (octahedron)
  const apiCoreGeo = track(new THREE.OctahedronGeometry(0.32, 0))
  const apiCore = new THREE.Mesh(apiCoreGeo, cyanSolidMat)
  apiCore.position.set(0, 0.28, 0)
  backendGroup.add(apiCore)

  // Microservice / endpoint cubes around API core
  const nodeGeo = track(new THREE.BoxGeometry(0.24, 0.24, 0.24))
  const nodePositions: Array<[number, number, number]> = [
    [-0.85, 0.2, -0.45],
    [0.85, 0.2, -0.45],
    [-0.85, 0.2, 0.45],
    [0.85, 0.2, 0.45],
  ]
  for (const [x, y, z] of nodePositions) {
    const node = new THREE.Mesh(nodeGeo, dimBlockMat)
    node.position.set(x, y, z)
    backendGroup.add(node)
    const nodeWire = new THREE.LineSegments(track(new THREE.EdgesGeometry(nodeGeo)), cyanLineMat)
    nodeWire.position.set(x, y, z)
    backendGroup.add(nodeWire)
  }

  // ── LAYER 3 (BOTTOM): DATABASE / INFRASTRUCTURE ──────────────────────
  const dbGroup = new THREE.Group()
  dbGroup.position.y = -1.25
  root.add(dbGroup)

  dbGroup.add(new THREE.Mesh(slabGeo, slabMat))
  dbGroup.add(new THREE.LineSegments(slabEdgesGeo, voltLineMat))

  // 3 stacked database cylinder discs
  const discGeo = track(new THREE.CylinderGeometry(0.62, 0.62, 0.16, 32))
  const ringGeo = track(new THREE.TorusGeometry(0.63, 0.016, 12, 48))
  for (let i = 0; i < 3; i++) {
    const y = 0.15 + i * 0.22
    const disc = new THREE.Mesh(discGeo, dimBlockMat)
    disc.position.set(0, y, 0)
    dbGroup.add(disc)

    const rim = new THREE.Mesh(ringGeo, i === 2 ? voltSolidMat : cyanSolidMat)
    rim.rotation.x = Math.PI / 2
    rim.position.set(0, y + 0.08, 0)
    dbGroup.add(rim)
  }

  // ── VERTICAL DATA BUS LINES & ANIMATED PACKETS ───────────────────────
  const busCoords: Array<[number, number]> = [
    [-0.95, -0.55],
    [0.95, -0.55],
    [-0.95, 0.55],
    [0.95, 0.55],
  ]

  const busMat = track(
    new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
    }),
  )

  interface DataPacket {
    mesh: THREE.Mesh
    speed: number
    phase: number
    direction: 1 | -1
  }

  const packets: DataPacket[] = []
  const packetGeo = track(new THREE.SphereGeometry(0.055, 12, 12))

  busCoords.forEach(([x, z], idx) => {
    const lineGeo = track(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -1.2, z),
        new THREE.Vector3(x, 1.25, z),
      ]),
    )
    root.add(new THREE.Line(lineGeo, busMat))

    const isVolt = idx % 2 === 0
    const mesh = new THREE.Mesh(packetGeo, isVolt ? voltSolidMat : cyanSolidMat)
    mesh.position.set(x, 0, z)
    root.add(mesh)
    packets.push({
      mesh,
      speed: 0.55 + idx * 0.12,
      phase: idx * 1.4,
      direction: isVolt ? 1 : -1,
    })
  })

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

    root.rotation.y = -0.58 + Math.sin(elapsed * 0.35) * 0.22 + current.x * 0.45
    root.rotation.x = 0.28 + Math.cos(elapsed * 0.28) * 0.06 - current.y * 0.28

    // Subtle breathing separation between full-stack layers
    const floatOffset = Math.sin(elapsed * 1.2) * 0.07
    frontendGroup.position.y = 1.25 + floatOffset
    backendGroup.position.y = Math.sin(elapsed * 1.2 + 0.8) * 0.04
    dbGroup.position.y = -1.25 - floatOffset

    apiCore.rotation.y = elapsed * 0.9
    apiCore.rotation.x = elapsed * 0.45

    // Animate data packets traveling between Frontend, API, and Database
    for (const packet of packets) {
      const t = ((elapsed * packet.speed + packet.phase) % 2) / 2
      const y = packet.direction === 1 ? -1.15 + t * 2.35 : 1.2 - t * 2.35
      packet.mesh.position.y = y
    }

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
