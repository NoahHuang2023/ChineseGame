<template>
  <div class="explanation-form">
    <textarea 
      v-model="explanation" 
      placeholder="请输入意思拆解和这样拼字的原因..."
      rows="5"
    ></textarea>
    
    <!-- <div class="word-preview">
      <div class="preview-item">
        <img :src="getImageUrl(props.resultA.image)" :alt="props.resultA.word">
        <span>{{ props.resultA.word }}</span>
      </div>
      <div class="plus-sign">+</div>
      <div class="preview-item">
        <img :src="getImageUrl(props.resultB.image)" :alt="props.resultB.word">
        <span>{{ props.resultB.word }}</span>
      </div>
    </div> -->
    
    <button 
      @click="submit" 
      :disabled="!explanation.trim()"
      class="submit-button"
    >
      提交
    </button>
  </div>
    <!-- 添加组合预览 -->
  <!-- <div class="combination-preview">
    <div class="combination-item">
      <div class="dice-result">
        <img :src="getImageUrl(props.resultA.image)" :alt="props.resultA.word">
        <div class="word">{{ props.resultA.word }}</div>
      </div>
      <div class="operator">+</div>
      <div class="dice-result">
        <img :src="getImageUrl(props.resultB.image)" :alt="props.resultB.word">
        <div class="word">{{ props.resultB.word }}</div>
      </div>
      <div class="operator">=</div>
      <div class="result">?</div>
    </div>
  </div> -->
</template>

<script setup>
import { ref, defineEmits } from 'vue';

// const props = defineProps({
//   resultA: Object,
//   resultB: Object
// });

const emit = defineEmits(['submit-explanation']);

const explanation = ref('');

// 获取图片URL
// const getImageUrl = (imageName) => {
//   return `/dice/words/${imageName}`;
// };

// 提交表单
const submit = () => {
  if (explanation.value.trim()) {
    emit('submit-explanation', explanation.value.trim());
    explanation.value = '';
  }
};
</script>

<style scoped>
.explanation-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #3498db;
  border-radius: 10px;
  font-size: 16px;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.3s;
}

textarea:focus {
  outline: none;
  border-color: #2980b9;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

.word-preview {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.preview-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100px;
}

.preview-item img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  margin-bottom: 5px;
}

.preview-item span {
  font-size: 16px;
  font-weight: bold;
}

.plus-sign {
  font-size: 24px;
  font-weight: bold;
  color: #3498db;
}

.submit-button {
  padding: 12px 25px;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
  align-self: flex-end;
}

.submit-button:hover:not(:disabled) {
  background: #27ae60;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(46, 204, 113, 0.3);
}

.submit-button:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
}

.combination-preview {
  margin-bottom: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #eee;
}

.combination-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.dice-result {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 80px;
}

.dice-result img {
  width: 50px;
  height: 50px;
  object-fit: contain;
  margin-bottom: 5px;
}

.dice-result .word {
  font-weight: bold;
  font-size: 16px;
}

.operator {
  font-size: 24px;
  font-weight: bold;
  color: #3498db;
}

.result {
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
}
</style>