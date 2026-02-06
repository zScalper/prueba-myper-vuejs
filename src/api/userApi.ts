import axios from 'axios';
import type { User } from '../interfaces/User';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // API endpoint
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  getUsers() {
    return apiClient.get<User[]>('/users');
  },
};