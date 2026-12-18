<script setup lang="ts">
import * as THREE from 'three'

const container = ref<HTMLDivElement | null>(null)

let animationFrame = 0
let renderer: THREE.WebGLRenderer | null = null
let resizeObserver: ResizeObserver | null = null
let cleanupPointer: (() => void) | null = null
const disposables: Array<{ dispose: () => void }> = []

onMounted(() => {
  const el = container.value
  if (!el) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const scene = new THREE.Scene()
  const width = Math.max(el.clientWidth, 300)
  const height = Math.max(el.clientHeight, 300)

  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
  camera.position.set(0, 0, 5.6)

  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  } catch {
    return
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(width, height)
  renderer.setClearColor(0x000000, 0)
  el.appendChild(renderer.domElement)

  const rootGroup = new THREE.Group()
  scene.add(rootGroup)

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55)
  scene.add(ambientLight)

  const voltLight = new THREE.PointLight(0xd4ff3f, 22, 18)
  voltLight.position.set(3.2, 2.4, 3.6)
  scene.add(voltLight)

  const cyanLight = new THREE.PointLight(0x38bdf8, 16, 18)
  cyanLight.position.set(-3.4, -2.2, 2.8)
  scene.add(cyanLight)

  // Core sculpted icosahedron
  const coreGeo = new THREE.IcosahedronGeometry(1.32, 1)
  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x0e1118,
    metalness: 0.82,
    roughness: 0.24,
    flatShading: true,
  })
  const coreMesh = new THREE.Mesh(coreGeo, coreMat)
  rootGroup.add(coreMesh)
  disposables.push(coreGeo, coreMat)

  // Wireframe cage in Volt
  const wireGeo = new THREE.IcosahedronGeometry(1.35, 1)
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0xd4ff3f,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
  })
  const wireMesh = new THREE.Mesh(wireGeo, wireMat)
  rootGroup.add(wireMesh)
  disposables.push(wireGeo, wireMat)

  // Primary orbital ring (Volt)
  const ring1Geo = new THREE.TorusGeometry(2.02, 0.016, 16, 100)
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0xd4ff3f,
    transparent: true,
    opacity: 0.65,
  })
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
  ring1.rotation.x = Math.PI * 0.38
  ring1.rotation.y = Math.PI * 0.14
  rootGroup.add(ring1)
  disposables.push(ring1Geo, ring1Mat)

  // Secondary orbital ring (Cyan)
  const ring2Geo = new THREE.TorusGeometry(2.35, 0.012, 16, 100)
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.4,
  })
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
  ring2.rotation.x = -Math.PI * 0.32
  ring2.rotation.y = -Math.PI * 0.24
  rootGroup.add(ring2)
  disposables.push(ring2Geo, ring2Mat)

  // Particle halo
  const particleCount = 120
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const radius = 2.2 + Math.random() * 1.4
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
  }
  const particleGeo = new THREE.BufferGeometry()
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particleMat = new THREE.PointsMaterial({
    color: 0xd4ff3f,
    size: 0.035,
    transparent: true,
    opacity: 0.75,
  })
  const particles = new THREE.Points(particleGeo, particleMat)
  rootGroup.add(particles)
  disposables.push(particleGeo, particleMat)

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

    rootGroup.rotation.y = elapsed * 0.22 + current.x * 0.55
    rootGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.12 - current.y * 0.4

    ring1.rotation.z = elapsed * 0.28
    ring2.rotation.z = -elapsed * 0.2
    particles.rotation.y = -elapsed * 0.08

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
  <div ref="container" class="relative h-full w-full min-h-[20rem] cursor-grab active:cursor-grabbing" aria-hidden="true" />
</template>
