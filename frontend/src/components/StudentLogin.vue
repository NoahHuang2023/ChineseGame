<template>
  <div class="login-container">
    <h1>中文语素学习平台</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="school">学校：</label>
        <select v-model="form.school" required>
          <option value="" disabled>请选择学校</option>
          <option v-for="school in schools" :key="school" :value="school">
            {{ school }}
          </option>
          <option value="other">其他学校</option>
        </select>
        <input 
          v-if="form.school === 'other'" 
          v-model="customSchool" 
          placeholder="请输入学校名称" 
          required
          class="custom-input"
        >
      </div>

      <div class="form-group">
        <label for="student_id">学号：</label>
        <input 
          type="text" 
          v-model="form.student_id" 
          placeholder="请输入数字学号" 
          required 
          pattern="\d*"
          title="请输入数字"
        >
      </div>

      <div class="form-group">
        <label for="name">姓名：</label>
        <input 
          type="text" 
          v-model="form.name" 
          placeholder="请输入您的姓名" 
          required
        >
      </div>

      <button type="submit" :disabled="loading" class="submit-btn">
        {{ loading ? '登录中...' : '开始游戏' }}
      </button>
      
      <div v-if="error" class="error-message">{{ error }}</div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const loading = ref(false);
const error = ref('');
const customSchool = ref('');

// 表单数据
const form = reactive({
  school: '',
  student_id: '',
  name: ''
});

// 学校选项
const schools = ref([
  '北京第一实验小学',
  '上海外国语小学',
  '广州中山小学',
  '深圳南山小学',
  '南京金陵小学'
]);

// 计算最终学校名称
const finalSchool = computed(() => {
  return form.school === 'other' ? customSchool.value : form.school;
});

// 提交处理
const handleSubmit = async () => {
  error.value = '';
  loading.value = true;
  
  try {
    const response = await fetch('http://localhost:5000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        school: finalSchool.value,
        student_id: form.student_id,
        name: form.name
      })
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || '登录失败');
    }

    // 存储学生信息到本地
    localStorage.setItem('studentInfo', JSON.stringify({
      id: data.studentId,
      school: finalSchool.value,
      student_id: form.student_id,
      name: form.name
    }));

    // 跳转到游戏选择页面
    router.push('/games');
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.login-container {
  max-width: 500px;
  margin: 2rem auto;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #495057;
}

select, input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.15s;
}

select:focus, input:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

.custom-input {
  margin-top: 0.5rem;
}

.submit-btn {
  width: 100%;
  padding: 0.75rem;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s;
}

.submit-btn:hover:not(:disabled) {
  background: #2980b9;
}

.submit-btn:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
}

.error-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #f8d7da;
  color: #721c24;
  border-radius: 4px;
  text-align: center;
}
</style>