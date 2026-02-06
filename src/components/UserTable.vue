<script setup lang="ts">
import type { User } from "../interfaces/User";
import { PencilSquareIcon, TrashIcon } from "@heroicons/vue/24/outline";
import BaseLoader from "./common/BaseLoader.vue";

defineProps<{
  users: User[];
  loading: boolean;
}>();

const emit = defineEmits<{
  (e: "edit", user: User): void;
  (e: "delete", id: number): void;
}>();
</script>

<template>
  <div class="overflow-x-auto bg-white shadow-md rounded-lg">
    <div v-if="loading" class="flex justify-center items-center p-12">
      <BaseLoader />
    </div>

    <table v-else class="min-w-full leading-normal">
      <thead>
        <tr>
          <th
            class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
          >
            Nombre
          </th>
          <th
            class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
          >
            Usuario
          </th>
          <th
            class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
          >
            Email
          </th>
          <th
            class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider"
          >
            Teléfono
          </th>
          <th
            class="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider"
          >
            Acciones
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
            <p class="text-gray-900 whitespace-no-wrap font-medium">
              {{ user.name }}
            </p>
          </td>
          <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
            <p class="text-gray-900 whitespace-no-wrap">{{ user.username }}</p>
          </td>
          <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
            <p class="text-gray-900 whitespace-no-wrap">{{ user.email }}</p>
          </td>
          <td class="px-5 py-5 border-b border-gray-200 bg-white text-sm">
            <p class="text-gray-900 whitespace-no-wrap">{{ user.phone }}</p>
          </td>
          <td
            class="px-5 py-5 border-b border-gray-200 bg-white text-sm text-center"
          >
            <div class="flex items-center justify-center gap-3">
              <button
                @click="emit('edit', user)"
                class="text-blue-600 hover:text-blue-900 transition-colors p-1 rounded-full hover:bg-blue-50"
                title="Editar"
              >
                <PencilSquareIcon class="w-5 h-5" />
              </button>
              <button
                @click="emit('delete', user.id)"
                class="text-red-600 hover:text-red-900 transition-colors p-1 rounded-full hover:bg-red-50"
                title="Eliminar"
              >
                <TrashIcon class="w-5 h-5" />
              </button>
            </div>
          </td>
        </tr>
        <tr v-if="users.length === 0">
          <td colspan="5" class="px-5 py-5 text-center text-sm text-gray-500">
            No hay usuarios registrados.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
