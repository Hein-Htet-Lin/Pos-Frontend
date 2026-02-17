import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api', // သင့် Backend Port နဲ့ ညှိပါ
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;