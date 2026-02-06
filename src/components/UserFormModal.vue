<script setup lang="ts">
import { ref, watch, reactive } from "vue";
import type { User } from "../interfaces/User";
import BaseInput from "./common/BaseInput.vue";
import BaseButton from "./common/BaseButton.vue";

const props = defineProps<{
  isOpen: boolean;
  userToEdit: User | null;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "save", user: Omit<User, "id"> | User): void;
}>();

const form = reactive({
  name: "",
  username: "",
  email: "",
  phone: "",
});

const errors = ref({
  email: "",
});

watch(
  () => props.userToEdit,
  (newUser) => {
    if (newUser) {
      // Modo Edición:
      form.name = newUser.name;
      form.username = newUser.username;
      form.email = newUser.email;
      form.phone = newUser.phone;
    } else {
      // Modo Creación:
      form.name = "";
      form.username = "";
      form.email = "";
      form.phone = "";
    }
    errors.value.email = "";
  },
);

// Validación simple de Email (Regex estándar)
const validateEmail = (email: string) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Manejo del Envío
const handleSubmit = () => {
  if (!validateEmail(form.email)) {
    errors.value.email = "Por favor, ingresa un correo electrónico válido.";
    return;
  }

  // Preparar objeto a enviar
  const userData = { ...form };

  // Si se edita, devolver el ID original también
  if (props.userToEdit) {
    emit("save", { ...userData, id: props.userToEdit.id });
  } else {
    emit("save", userData);
  }

  emit("close");
};
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-y-auto"
    aria-labelledby="modal-title"
    role="dialog"
    aria-modal="true"
  >
    <div
      class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0"
    >
      <div
        class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity backdrop-blur-sm"
        @click="$emit('close')"
      ></div>

      <span
        class="hidden sm:inline-block sm:align-middle sm:h-screen"
        aria-hidden="true"
        >&#8203;</span
      >

      <div
        class="relative inline-block align-bottom bg-white rounded-xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full"
      >
        <div
          class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-between items-center border-b border-gray-100"
        >
          <h3
            class="text-lg leading-6 font-semibold text-gray-900"
            id="modal-title"
          >
            {{ userToEdit ? "Editar Usuario" : "Nuevo Usuario" }}
          </h3>
          <button
            @click="$emit('close')"
            class="text-gray-400 hover:text-gray-500 focus:outline-none"
          >
            <span class="sr-only">Cerrar</span>
            <svg
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form
          @submit.prevent="handleSubmit"
          class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4 space-y-4"
        >
          <BaseInput
            label="Nombre Completo"
            v-model="form.name"
            placeholder="Ej: Jean Paul"
            required
          />

          <BaseInput
            label="Nombre de Usuario"
            v-model="form.username"
            placeholder="Ej: Jean99"
            required
          />

          <BaseInput
            label="Correo Electrónico"
            v-model="form.email"
            type="email"
            placeholder="correo@ejemplo.com"
            :error="errors.email"
            required
          />

          <BaseInput
            label="Teléfono"
            v-model="form.phone"
            type="tel"
            placeholder="Ej: 999-999-999"
            required
          />

          <div
            class="mt-8 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense"
          >
            <BaseButton type="submit" full-width>
              {{ userToEdit ? "Guardar Cambios" : "Crear Usuario" }}
            </BaseButton>
            <BaseButton
              type="button"
              variant="secondary"
              full-width
              @click="$emit('close')"
              class="mt-3 sm:mt-0"
            >
              Cancelar
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
