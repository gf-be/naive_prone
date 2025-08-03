<template>
  <n-form
    :label-width="90"
    :model="formValue"
    :rules="rules"
    label-placement="left"
    ref="form2Ref"
    style="max-width: 500px; margin: 40px auto 0 80px"
  >
    <n-form ref="formRef" :model="form" :rules="rules" label-placement="left">
      <n-form-item label="用户名" path="username">
        <n-input
          v-model:value="form.username"
          placeholder="请输入用户名"
          @blur="checkUsernameAvailability"
        />
        <template #feedback>
          <div
            v-if="usernameStatus"
            :class="usernameStatus.available ? 'text-green-500' : 'text-red-500'"
          >
            {{ usernameStatus.message }}
          </div>
        </template>
      </n-form-item>

      <n-form-item label="密码" path="password">
        <n-input
          v-model:value="form.password"
          type="password"
          placeholder="请输入密码"
          show-password-on="click"
        />
      </n-form-item>

      <n-form-item label="确认密码" path="confirmPassword">
        <n-input
          v-model:value="form.confirmPassword"
          type="password"
          placeholder="请再次输入密码"
          show-password-on="click"
        />
      </n-form-item>

      <n-form-item label="邮箱" path="email">
        <n-input
          v-model:value="form.email"
          placeholder="请输入邮箱"
          @blur="checkEmailAvailability"
        />
        <template #feedback>
          <div
            v-if="emailStatus"
            :class="emailStatus.available ? 'text-green-500' : 'text-red-500'"
          >
            {{ emailStatus.message }}
          </div>
        </template>
      </n-form-item>

      <n-form-item label="手机号" path="phone">
        <n-input v-model:value="form.phone" placeholder="请输入手机号" />
      </n-form-item>

    
    </n-form>
    <div style="margin-left: 80px">
      <n-space>
        <n-button type="primary" :loading="loading" @click="formSubmit">提交</n-button>
        <n-button @click="prevStep">上一步</n-button>
      </n-space>
    </div>
  </n-form>
</template>

<script lang="ts" setup>
  import { ref, defineEmits, reactive, onMounted } from 'vue';
  import { useMessage } from 'naive-ui';
  import { register, getRoleConfig, checkUsername, checkEmail } from '@/api/system/register';

  const form2Ref: any = ref(null);
  const message = useMessage();
  const loading = ref(false);

  const role = ref('');
  const usernameStatus = ref(null);
  const emailStatus = ref(null);

  const formRef = ref();
  const formValue = ref({
    password: '086611',
  });
  const emit = defineEmits(['prevStep', 'nextStep']);

  const form = reactive({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    phone: '',
  });
  const rules = {
    username: [
      { required: true, message: '请输入用户名', trigger: 'blur' },
      { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, message: '密码长度不能少于 6 个字符', trigger: 'blur' },
    ],
    confirmPassword: [
      { required: true, message: '请确认密码', trigger: 'blur' },
      {
        validator: (rule, value) => {
          if (value !== form.password) {
            return new Error('两次输入的密码不一致');
          }
          return true;
        },
        trigger: 'blur',
      },
    ],
    email: [
      { required: true, message: '请输入邮箱', trigger: 'blur' },
      { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' },
    ],
    phone: [
      { required: true, message: '请输入手机号', trigger: 'blur' },
      { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' },
    ],
  };

  function prevStep() {
    emit('prevStep');
  }
  // 检查用户名可用性
  const checkUsernameAvailability = async () => {
    if (!form.username || form.username.length < 3) return;

    try {
      const response = await checkUsername(form.username);
      if (response.code === 200) {
        usernameStatus.value = response.result;
      }
    } catch (error) {
      console.error('检查用户名失败:', error);
    }
  };

  // 检查邮箱可用性
  const checkEmailAvailability = async () => {
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return;

    try {
      const response = await checkEmail(form.email);
      if (response.code === 200) {
        emailStatus.value = response.result;
      }
    } catch (error) {
      console.error('检查邮箱失败:', error);
    }
  };

  // 注册
  // async function handleRegister() {
  //   formRef.value.validate(async (errors: any) => {
  //     if (!errors) {
  //       loading.value = true;

  //       try {
  //         const params = {
  //           username: form.username,
  //           password: form.password,
  //           email: form.email,
  //           phone: form.phone,
  //           role: role.value,
  //         };

  //         const response = await register(params);

  //         if (response.code === 200) {
  //           message.success('注册成功！');
  //           setTimeout(() => {
  //             router.replace({ name: 'Login' });
  //           }, 1500);
  //         } else {
  //           message.error(response.message || '注册失败');
  //         }
  //       } catch (error) {
  //         console.error('注册失败:', error);
  //         message.error('注册失败，请稍后重试');
  //       } finally {
  //         loading.value = false;
  //       }
  //     } else {
  //       message.error('请填写完整信息');
  //     }
  //   });
  // }
  // 提交
  function formSubmit() {
    loading.value = true;
    form2Ref.value.validate((errors) => {
      if (!errors) {
        setTimeout(() => {
          emit('nextStep');
        }, 1500);
      } else {
        message.error('验证失败，请填写完整信息');
      }
    });
  }
  // 获取角色配置
  onMounted(async () => {
    try {
      const response = await getRoleConfig();
      if (response.code === 200) {
        // 可以根据API返回的角色配置更新roleOptions
        console.log('角色配置:', response.result);
      }
    } catch (error) {
      console.error('获取角色配置失败:', error);
    }
  });
</script>
