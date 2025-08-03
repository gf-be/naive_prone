import { Alova } from '@/utils/http/alova/index';

/**
 * @description: 获取角色配置
 */
export function getRoleConfig() {
  return Alova.Get<InResult>('/register/roles', {
    meta: {
      isReturnNativeResponse: true,
    },
  });
}

/**
 * @description: 用户注册
 */
export function register(params: {
  username: string;
  password: string;
  email: string;
  phone: string;
  role: string;
}) {
  return Alova.Post<InResult>('/register', {
    params,
  }, {
    meta: {
      isReturnNativeResponse: true,
    },
  });
}

/**
 * @description: 检查用户名是否可用
 */
export function checkUsername(username: string) {
  return Alova.Get<InResult>('/register/check-username', {
    params: { username },
    meta: {
      isReturnNativeResponse: true,
    },
  });
}

/**
 * @description: 检查邮箱是否可用
 */
export function checkEmail(email: string) {
  return Alova.Get<InResult>('/register/check-email', {
    params: { email },
    meta: {
      isReturnNativeResponse: true,
    },
  });
} 