<script setup lang="ts">
// Eine Schnittstelle für Links und Aktionen. Varianten und Größen werden nur einmal definiert.
const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg' | 'xl'
  block?: boolean
  style?: 'outline' | 'primary' | 'secondary'
  label?: string
  href?: string
  icon?: string
  disabled?: boolean
}>(), { size: 'lg', style: 'primary', block: false, disabled: false })

const sizes = {
  sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-3 text-base', xl: 'px-6 py-3.5 text-lg'
}
const variants = {
  primary: 'border-primary bg-primary text-surface hover:bg-primary/90',
  secondary: 'border-line bg-surface-hover text-foreground hover:border-primary',
  outline: 'border-primary bg-surface text-primary hover:bg-surface-hover'
}

// Ein deaktivierter Link wird als echter, nicht anklickbarer Button ausgegeben.
const isLink = computed(() => Boolean(props.href && !props.disabled))
const NuxtLink = resolveComponent('NuxtLink')
const tag = computed(() => isLink.value ? NuxtLink : 'button')
const elementProps = computed(() => isLink.value
  ? { to: props.href }
  : { type: 'button', disabled: props.disabled })
</script>

<template>
  <component
    :is="tag"
    v-bind="elementProps"
    class="inline-flex min-w-0 max-w-full items-center justify-center gap-2 whitespace-normal rounded-md border text-center font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
    :class="[sizes[props.size], variants[props.style], props.block ? 'w-full' : 'sm:w-fit']"
  >
    <img v-if="props.icon" :src="props.icon" alt="" class="h-5 w-5 shrink-0" aria-hidden="true" />
    <span class="min-w-0">{{ props.label }}</span>
  </component>
</template>
