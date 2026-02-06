<script setup lang="ts">
defineProps<{
  label: string;
  modelValue: string; // Para usar v-model
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
}>();

const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <div class="w-full">
    <label class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>
    <input 
      :type="type || 'text'"
      :value="modelValue"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :placeholder="placeholder"
      class="w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 transition-all duration-200"
      :class="[
        error 
          ? 'border-red-500 focus:ring-red-200 focus:border-red-500' 
          : 'border-gray-300 focus:ring-blue-500 focus:border-blue-500'
      ]"
    />
    <p v-if="error" class="text-red-500 text-xs mt-1">{{ error }}</p>
  </div>
</template>