import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com';

// Получить посты
export const getPosts = (page = 1) => {
  return axios.get(`${API_URL}/posts?_limit=5&_page=${page}`);
};

// Создать пост
export const createPost = (post) => {
  return axios.post(`${API_URL}/posts`, post);
};

// Обновить пост
export const updatePost = (id, post) => {
  return axios.put(`${API_URL}/posts/${id}`, post);
};

// Удалить пост
export const deletePost = (id) => {
  return axios.delete(`${API_URL}/posts/${id}`);
};
