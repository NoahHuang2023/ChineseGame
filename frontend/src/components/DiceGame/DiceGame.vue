<template>
  <div class="dice-game-container">
    <!-- 返回按钮 -->
    <div class="back-button-container">
      <button class="back-button" @click="goToGameSelection">
        <span class="arrow">←</span> 返回游戏选择
      </button>
    </div>
    
    <!-- 语言切换 -->
    <div class="language-switch">
      <button @click="switchLanguage('simplified')" :class="{ active: currentLanguage === 'simplified' }">简体</button>
      <button @click="switchLanguage('traditional')" :class="{ active: currentLanguage === 'traditional' }">繁体</button>
    </div>
    
    <!-- 游戏标题 -->
    <h1>骰子游戏</h1>
    
    <!-- 骰子区域 -->
    <div class="dice-area">
      <div class="dice-wrapper">
        <DiceComponent 
          ref="diceA" 
          :words="diceAWords" 
          :current-language="currentLanguage" 
          dice-type="A"
        />
        <div class="dice-label">词语骰子</div>
      </div>
      
      <div class="dice-wrapper">
        <DiceComponent 
          ref="diceB" 
          :words="diceBWords" 
          :current-language="currentLanguage" 
          dice-type="B"
        />
        <div class="dice-label">单字骰子</div>
      </div>
    </div>
    
    <!-- 掷骰按钮 -->
    <button 
      class="roll-button" 
      @click="rollDice" 
      :disabled="isRolling || !canRoll"
    >
      {{ isRolling ? '掷骰中...' : '掷骰子' }}
    </button>
    
    <!-- 结果区域 -->
    <div v-if="result" class="result-area">
      <h2>投掷结果: {{ convertedResultA }} + {{ convertedResultB }} = ?</h2>
      <ExplanationForm 
        :result-a="resultA" 
        :result-b="resultB" 
        @submit-explanation="submitExplanation"
      />
    </div>
    
    <!-- 历史记录 -->
    <div class="history-section" v-if="historyRecords.length > 0">
      <h3>历史记录</h3>
      <div class="history-list">
        <div v-for="(record, index) in historyRecords" :key="index" class="history-item">
          <div class="record-combination">
            {{ convertLanguage(record.wordA) }} + {{ convertLanguage(record.wordB) }}
          </div>
          <div class="record-explanation">
            {{ record.explanation }}
          </div>
          <div class="record-time">
            用时: {{ formatTime(record.timeUsed) }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import DiceComponent from './DiceComponent.vue';
import ExplanationForm from './ExplanationForm.vue';
import { getDiceWords } from '@/utils/diceLogic';
import { convertToTraditional } from '@/utils/languageUtils';
import { useRouter } from 'vue-router'; // 导入路由

const router = useRouter(); // 创建路由实例
const diceA = ref(null);
const diceB = ref(null);
const isRolling = ref(false);
const result = ref(false);
const resultA = ref(null);
const resultB = ref(null);
const historyRecords = ref([]);
const currentLanguage = ref('simplified');
const canRoll = ref(true);

// 获取骰子词语
const { diceAWords, diceBWords } = getDiceWords();

// 转换后的结果（考虑简繁体）
const convertedResultA = computed(() => convertLanguage(resultA.value?.word || ''));
const convertedResultB = computed(() => convertLanguage(resultB.value?.word || ''));

// 返回游戏选择页面
const goToGameSelection = () => {
  router.push('/games'); // 跳转到游戏选择页面
};

// 掷骰子
const rollDice = async () => {
  if (isRolling.value) return;
  
  isRolling.value = true;
  result.value = false;
  canRoll.value = false;
  
  // 重置骰子位置
  diceA.value.reset();
  diceB.value.reset();
  
  // 开始掷骰动画
  await Promise.all([
    diceA.value.rollDice(),
    diceB.value.rollDice()
  ]);
  
  // 获取结果
  resultA.value = diceA.value.getCurrentResult();
  resultB.value = diceB.value.getCurrentResult();
  
  result.value = true;
  isRolling.value = false;
};

// 提交解释
const submitExplanation = (explanation) => {
  // 计算用时（从掷骰结束到提交）
  const timeUsed = Date.now() - resultA.value.timestamp;
  
  // 添加到历史记录
  historyRecords.value.unshift({
    wordA: resultA.value.word,
    wordB: resultB.value.word,
    explanation,
    timeUsed
  });
  
  // 重置状态
  result.value = false;
  resultA.value = null;
  resultB.value = null;
  canRoll.value = true;
};

// 简繁体转换
const convertLanguage = (text) => {
  return currentLanguage.value === 'traditional' 
    ? convertToTraditional(text) 
    : text;
};

// 切换语言
const switchLanguage = (lang) => {
  currentLanguage.value = lang;
};

// 格式化时间
const formatTime = (ms) => {
  const seconds = Math.floor(ms / 1000);
  const milliseconds = ms % 1000;
  return `${seconds}.${Math.floor(milliseconds / 100)}秒`;
};

onMounted(() => {
  // 初始化游戏
});
</script>

<style scoped>
.dice-game-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  position: relative;
}

/* 返回按钮样式 */
.back-button-container {
  position: absolute;
  top: 20px;
  left: 20px;
  z-index: 10;
}

.back-button {
  padding: 8px 16px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 30px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  box-shadow: 0 2px 5px rgba(52, 152, 219, 0.3);
}

.back-button:hover {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.4);
}

.arrow {
  margin-right: 5px;
  font-weight: bold;
  font-size: 16px;
}

.language-switch {
  position: absolute;
  top: 20px;
  right: 20px;
}

.language-switch button {
  margin: 0 5px;
  padding: 5px 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  transition: all 0.3s;
}

.language-switch button.active {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
  padding-bottom: 15px;
  border-bottom: 2px solid #eee;
  margin-top: 20px; /* 为返回按钮留出空间 */
}

.dice-area {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin: 40px 0;
}

.roll-button {
  display: block;
  margin: 0 auto;
  padding: 12px 35px;
  font-size: 18px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 8px rgba(52, 152, 219, 0.3);
}

.roll-button:hover:not(:disabled) {
  background: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(52, 152, 219, 0.4);
}

.roll-button:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
  box-shadow: none;
}

.result-area {
  margin: 40px auto;
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.result-area h2 {
  text-align: center;
  color: #3498db;
  margin-bottom: 20px;
}

.history-section {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.history-section h3 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 15px;
}

.history-list {
  max-height: 300px;
  overflow-y: auto;
  padding: 10px;
}

.history-item {
  padding: 15px;
  margin-bottom: 12px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
  border-left: 4px solid #3498db;
}

.record-combination {
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 8px;
}

.record-explanation {
  color: #555;
  margin-bottom: 8px;
  line-height: 1.4;
}

.record-time {
  font-size: 0.9em;
  color: #7f8c8d;
  text-align: right;
}

/* 添加骰子区域样式 */
.dice-area {
  display: flex;
  justify-content: center;
  gap: 60px;
  margin: 40px 0;
  flex-wrap: wrap;
}

.dice-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}

.dice-label {
  margin-top: 15px;
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
  background: rgba(255, 255, 255, 0.7);
  padding: 5px 15px;
  border-radius: 20px;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .dice-area {
    flex-direction: column;
    gap: 40px;
  }
  
  .back-button-container {
    top: 10px;
    left: 10px;
  }
  
  .language-switch {
    top: 10px;
    right: 10px;
  }
}
</style>