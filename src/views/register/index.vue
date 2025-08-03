<template>
  <div class="register-container">
    <n-card :bordered="false" class="mt-4 proCard" title="注册账号" style="max-width: 60%; margin: 40px auto">
      <n-space vertical class="steps" justify="center">
        <n-steps :current="currentTab" :status="currentStatus">
          <n-step title="请选择你的身份" description="" />
          <n-step title="请填写你的个人信息" description="确保填写正确" />
          <n-step title="完成注册" description="恭喜您，注册成功" />
        </n-steps>
        <step1 v-if="currentTab === 1" @next-step="nextStep" />
        <step2 v-if="currentTab === 2" @next-step="nextStep" @prev-step="prevStep" />
        <step3 v-if="currentTab === 3" @prev-step="prevStep" @finish="finish" />
      </n-space>
    </n-card>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import step1 from './Step1.vue';
  import step2 from './Step2.vue';
  import step3 from './Step3.vue';

  const currentTab = ref(1);
  const currentStatus = ref('process');

  function nextStep() {
    if (currentTab.value < 3) {
      currentTab.value += 1;
    }
  }

  function prevStep() {
    if (currentTab.value > 1) {
      currentTab.value -= 1;
    }
  }

  function finish() {
    currentTab.value = 1;
  }
</script>

<style lang="less" scoped>
  .steps {
    max-width: 750px;
    margin: 16px auto;
  }

  .register-container {
    min-height: 100vh;
    background: #f5f6fa;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
