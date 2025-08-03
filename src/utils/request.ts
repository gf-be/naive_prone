// src/utils/request.ts
import axios from 'axios';
import { Message } from 'naive-ui';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // 从环境变量获取基础地址
  timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可添加 token 等请求头
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    const { data } = response;
    // 假设后端返回格式为 { code: number, data: any, message: string }
    if (data.code !== 200) {
      Message.error(data.message || '请求失败');
      return Promise.reject(data);
    }
    return data.data;
  },
  (error) => {
    Message.error('网络错误，请稍后重试');
    return Promise.reject(error);
  }
);

export default request;
