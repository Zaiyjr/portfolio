<script setup lang="ts">
const props = defineProps<{
  id: string
  label: string
  options: Array<{ value: string; label: string }>
  hint?: string
  error?: string
  required?: boolean
}>()

defineOptions({ inheritAttrs: false })

const model = defineModel<string>({ default: '' })

const describedBy = computed(() => {
  if (props.error) return `${props.id}-error`
  if (props.hint) return `${props.id}-hint`
  return undefined
})
</script>

<template>
  <div>
    <label :for="id" class="field-label">{{ label }}</label>
    <select
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :name="id"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      class="field-input mt-1.5"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <p v-if="hint && !error" :id="`${id}-hint`" class="field-hint mt-1.5">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" class="field-error mt-1.5">{{ error }}</p>
  </div>
</template>
