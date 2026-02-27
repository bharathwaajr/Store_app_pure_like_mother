import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth/';

export const register = (userData) => axios.post(API_URL + 'register', userData);
export const login = (userData) => axios.post(API_URL + 'login', userData);

export const saveUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

export const logout = () => {
  localStorage.removeItem('user');
};
