<template>
  <n-form
    :label-width="100"
    :model="formValue"
    :rules="rules"
    label-placement="left"
    ref="form1Ref"
    style="max-width: 500px; margin: 40px auto 0 80px"
  >
     <div class="space-y-3">
          <n-radio-group v-model:value="role" class="w-full">
            <div class="space-y-3">
              <div 
                v-for="roleItem in roleOptions" 
                :key="roleItem.value"
                class="border rounded-lg p-4 cursor-pointer hover:border-blue-500 transition-colors"
                :class="{ 'border-blue-500 bg-blue-50': role === roleItem.value }"
                @click="role = roleItem.value"
              >
                <n-radio :value="roleItem.value" class="w-full">
                  <div class="flex items-center justify-between w-full">
                    <div>
                      <div class="font-medium">{{ roleItem.label }}</div>
                      <div class="text-sm text-gray-500 mt-1">{{ roleItem.description }}</div>
                    </div>
                  </div>
                </n-radio>
              </div>
            </div>
          </n-radio-group>
        </div>
    <!-- 返回登录 -->
    <div style="margin-left: 80px">
      <n-space>
        <n-button type="primary" @click="formSubmit">下一步</n-button>
        <n-button  block @click="goBack">
          返回登录
        </n-button>
      </n-space>
    </div>
  </n-form>
</template>

<script lang="ts" setup>
  import { ref, defineEmits } from 'vue';
  import { useRouter } from 'vue-router';
  import { useMessage } from 'naive-ui';

  const router = useRouter();
 


  const emit = defineEmits(['nextStep']);

  const form1Ref: any = ref(null);
  const message = useMessage();

  const roleOptions = ref([
  
    {
      value: 'examAdmin',
      label: '考务管理员',
      description: '如果你是考场管理员，请选择此选项',
    },
    {
      value: 'orgUser',
      label: '机构用户',
      description: '如果你是考生代理人，请选择此选项',
    },
  ]);


  function formSubmit() {
    form1Ref.value.validate((errors) => {
      if (!errors) {
        emit('nextStep');
      } else {
        message.error('验证失败，请填写完整信息');
      }
    });
  }

   function goBack() {
    router.replace({ name: 'Login' });
  }
</script>
