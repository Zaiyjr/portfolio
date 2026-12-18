<script setup lang="ts">
const props = defineProps<{
  id: string
  label: string
  type?: 'text' | 'email' | 'password' | 'url' | 'number' | 'search' | 'tel'
  hint?: string
  error?: string
  required?: boolean
  autocomplete?: string
  placeholder?: string
  inputmode?: 'text' | 'email' | 'numeric' | 'tel' | 'url' | 'search'
  pattern?: string
  min?: string | number
  max?: string | number
  minlength?: string | number
  maxlength?: string | number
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
    <input
      :id="id"
      v-model="model"
      v-bind="$attrs"
      :type="type ?? 'text'"
      :name="id"
      :required="required"
      :autocomplete="autocomplete"
      :placeholder="placeholder"
      :inputmode="inputmode"
      :pattern="pattern"
      :min="min"
      :max="max"
      :minlength="minlength"
      :maxlength="maxlength"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      class="field-input mt-1.5"
    >
    <p v-if="hint && !error" :id="`${id}-hint`" class="field-hint mt-1.5">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" class="field-error mt-1.5">{{ error }}</p>
  </div>
</template>
