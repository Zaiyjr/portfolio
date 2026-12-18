<script setup lang="ts">
import heroDev3d from '~/assets/images/hero-dev-3d.jpg'

const stageRef = ref<HTMLDivElement | null>(null)
const tiltX = ref(0)
const tiltY = ref(0)

let reducedMotion = false

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
})

function onPointerMove(event: PointerEvent) {
  if (reducedMotion || !stageRef.value) return
  const rect = stageRef.value.getBoundingClientRect()
  const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1
  const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1
  tiltY.value = nx * 7
  tiltX.value = -ny * 6
}

function onPointerLeave() {
  tiltX.value = 0
  tiltY.value = 0
}

const transformStyle = computed(() => ({
  transform: `perspective(1100px) rotateX(${tiltX.value.toFixed(2)}deg) rotateY(${tiltY.value.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
}))
</script>

<template>
  <div
    ref="stageRef"
    class="relative mx-auto w-full max-w-[36rem] select-none"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <div
      class="transition-transform duration-300 ease-out will-change-transform"
      :style="transformStyle"
    >
      <img
        :src="heroDev3d"
        alt="3D isometric full-stack developer workstation"
        width="1024"
        height="1024"
        loading="eager"
        decoding="async"
        class="h-auto w-full object-contain [mask-image:radial-gradient(closest-side,black_76%,transparent_100%)]"
      >
    </div>
  </div>
</template>
