import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // backend URL
  // timeout: 5000, // optional
});

export default api;
