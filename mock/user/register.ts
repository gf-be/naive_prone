import Mock from 'mockjs';
import { resultSuccess, resultError } from '../_util';
import { defineMock } from '@alova/mock';

const Random = Mock.Random;

// 模拟用户数据库
const users = [
  {
    id: '1',
    username: 'admin',
    password: '123456',
    email: 'admin@example.com',
    phone: '13800138000',
    role: 'superAdmin',
    createTime: '2024-01-01 00:00:00',
  },
];

// 角色配置
const roleConfig = {
  superAdmin: {
    name: '超级管理员',
    permissions: ['all'],
    description: '拥有系统所有权限',
  },
  examAdmin: {
    name: '考务管理员',
    permissions: ['exam_manage', 'user_manage'],
    description: '负责考试管理和用户管理',
  },
  orgUser: {
    name: '机构用户',
    permissions: ['exam_view', 'basic_manage'],
    description: '基础功能使用权限',
  },
};

export default defineMock({
  // 获取角色配置
  '[GET]/api/register/roles': () => resultSuccess(roleConfig),
  
  // 注册用户
  '[POST]/api/register': ({ body }) => {
    const { username, password, email, phone, role } = body;
    
    // 检查用户名是否已存在
    const existingUser = users.find(user => user.username === username);
    if (existingUser) {
      return resultError('用户名已存在', { code: 400 });
    }
    
    // 检查邮箱是否已存在
    const existingEmail = users.find(user => user.email === email);
    if (existingEmail) {
      return resultError('邮箱已被注册', { code: 400 });
    }
    
    // 检查手机号是否已存在
    const existingPhone = users.find(user => user.phone === phone);
    if (existingPhone) {
      return resultError('手机号已被注册', { code: 400 });
    }
    
    // 创建新用户
    const newUser = {
      id: Random.id(),
      username,
      password,
      email,
      phone,
      role,
      createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    };
    
    users.push(newUser);
    
    return resultSuccess({
      message: '注册成功',
      userId: newUser.id,
    });
  },
  
  // 检查用户名是否可用
  '[GET]/api/register/check-username': ({ query }) => {
    const { username } = query;
    const existingUser = users.find(user => user.username === username);
    
    return resultSuccess({
      available: !existingUser,
      message: existingUser ? '用户名已存在' : '用户名可用',
    });
  },
  
  // 检查邮箱是否可用
  '[GET]/api/register/check-email': ({ query }) => {
    const { email } = query;
    const existingUser = users.find(user => user.email === email);
    
    return resultSuccess({
      available: !existingUser,
      message: existingUser ? '邮箱已被注册' : '邮箱可用',
    });
  },
}); 