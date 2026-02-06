import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { User } from '../interfaces/User';
import userApi from '../api/userApi';

export const useUserStore = defineStore('user', () => {
  // Estado
  const users = ref<User[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // Acciones
  const fetchUsers = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await userApi.getUsers();
      users.value = response.data;
    } catch (err) {
      error.value = 'Error al cargar usuarios';
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    // Generar ID automático: Buscamos el ID más alto y sumamos 1
    const maxId = users.value.length > 0 
      ? Math.max(...users.value.map(u => u.id)) 
      : 0;
    
    const newUser: User = {
      ...userData,
      id: maxId + 1
    };
    
    // Agregamos al array local
    users.value.push(newUser); 
  };

  const updateUser = (updatedUser: User) => {
    const index = users.value.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      // Actualizamos el usuario localmente 
      users.value[index] = updatedUser;
    }
  };

  const deleteUser = (id: number) => {
    // Eliminamos del array local 
    users.value = users.value.filter(u => u.id !== id);
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    deleteUser
  };
});