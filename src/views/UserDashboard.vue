<script setup lang="ts">
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useUserStore } from "../stores/userStore";
import UserTable from "../components/UserTable.vue";
import type { User } from "../interfaces/User";
import { ref } from "vue"; // Necesitamos ref para el modal
import UserFormModal from "../components/UserFormModal.vue"; // Importar modal
import BaseButton from "../components/common/BaseButton.vue";
import ConfirmModal from "../components/common/ConfirmModal.vue"; // <--- Importar

// Accedemos al Store
const userStore = useUserStore();

const isModalOpen = ref(false);

const editingUser = ref<User | null>(null);

const isDeleteModalOpen = ref(false);

const userToDeleteId = ref<number | null>(null);
// Extraemos el estado reactivo (loading, users) usando storeToRefs para no romper la reactividad
const { users, loading } = storeToRefs(userStore);

// Métodos manejadores (Handlers)
const handleEdit = (user: User) => {
  editingUser.value = { ...user }; // Copia para no editar directamente la referencia
  isModalOpen.value = true;
};

// Esta función decide si llamamos a "add" o "update" en el store
const handleSaveUser = (userData: User | Omit<User, "id">) => {
  if ("id" in userData) {
    userStore.updateUser(userData as User);
  } else {
    userStore.addUser(userData);
  }
  isModalOpen.value = false;
};

const handleDelete = (id: number) => {
  userToDeleteId.value = id;
  isDeleteModalOpen.value = true;
};

const confirmDelete = () => {
  if (userToDeleteId.value !== null) {
    userStore.deleteUser(userToDeleteId.value);
  }
  closeDeleteModal();
};

const closeDeleteModal = () => {
  isDeleteModalOpen.value = false;
  userToDeleteId.value = null;
};

const openCreateModal = () => {
  editingUser.value = null; // Modo creación
  isModalOpen.value = true;
};

// Cargar datos al montar
onMounted(() => {
  userStore.fetchUsers();
});
</script>

<template>
  <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <div
      class="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4"
    >
      <h1
        class="text-2xl sm:text-3xl font-bold text-gray-800 text-center sm:text-left"
      >
        Gestión de Usuarios
      </h1>

      <BaseButton @click="openCreateModal">
        <span>+</span> Nuevo Usuario
      </BaseButton>
    </div>

    <div class="w-full">
      <UserTable
        :users="users"
        :loading="loading"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>

    <UserFormModal
      :is-open="isModalOpen"
      :user-to-edit="editingUser"
      @close="isModalOpen = false"
      @save="handleSaveUser"
    />
    <ConfirmModal
      :is-open="isDeleteModalOpen"
      title="¿Eliminar usuario?"
      message="Estás a punto de eliminar este usuario permanentemente. ¿Deseas continuar?"
      @close="closeDeleteModal"
      @confirm="confirmDelete"
    />
  </div>
</template>
