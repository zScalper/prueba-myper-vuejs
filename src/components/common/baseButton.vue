<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'danger' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}>(), {
  variant: 'primary',
  type: 'button',
  fullWidth: false
});

const baseClasses = "font-medium py-2 px-4 rounded-lg shadow-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95";

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary': return 'bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200';
    case 'danger': return 'bg-red-600 text-white hover:bg-red-700 shadow-red-200';
    case 'secondary': return 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300';
    case 'ghost': return 'bg-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-100 shadow-none';
    default: return '';
  }
});
</script>

<template>
  <button 
    :type="type" 
    :class="[baseClasses, variantClasses, fullWidth ? 'w-full' : '']"
  >
    <slot /> </button>
</template>