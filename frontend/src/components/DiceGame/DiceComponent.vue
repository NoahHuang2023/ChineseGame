<template>
  <div class="dice-container">
    <div 
      class="dice" 
      :class="{ 
        rolling: isRolling, 
        [`face-${currentFace}`]: !isRolling 
      }" 
      :style="diceStyle"
    >
      <div class="dice-face" v-for="(word, index) in words" :key="index" :style="getFaceStyle(index)">
        <div class="word-content">
          <div class="word-image">
            <img :src="getImageUrl(word.image)" :alt="word.word">
          </div>
          <div class="word-text">{{ convertLanguage(word.word) }}</div>
        </div>
      </div>
    </div>
    
    <!-- 结果指示器 -->
    <!-- <div v-if="!isRolling" class="result-indicator">
      <div class="arrow">↑</div>
      <div class="label">结果面</div>
    </div> -->
  </div>
</template>

<script setup>
import { ref, computed, defineProps } from 'vue';
import { convertToTraditional } from '@/utils/languageUtils';

const props = defineProps({
  words: Array,
  currentLanguage: String,
  diceType: String
});

const isRolling = ref(false);
const rotation = ref({ x: 0, y: 0, z: 0 });
const currentFace = ref(0);

// 获取图片URL
const getImageUrl = (imageName) => {
  return `/dice/words/${imageName}`;
};

// 骰子样式
const diceStyle = computed(() => {
  if (isRolling.value) {
    return {
      transform: `rotateX(${rotation.value.x}deg) rotateY(${rotation.value.y}deg) rotateZ(${rotation.value.z}deg)`,
      transition: 'transform 2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
    };
  }
  // 停止后固定位置
  return {
    transform: `rotateX(${rotation.value.x}deg) rotateY(${rotation.value.y}deg) rotateZ(${rotation.value.z}deg)`
  };
});

// 语言转换
const convertLanguage = (text) => {
  return props.currentLanguage === 'traditional' 
    ? convertToTraditional(text) 
    : text;
};

// 获取骰子面样式
const getFaceStyle = (index) => {
  const transforms = [
    'translateZ(75px) rotate(0deg)', // 前
    'translateZ(-75px) rotateY(180deg)', // 后
    'translateY(-75px) rotateX(90deg)', // 上
    'translateY(75px) rotateX(-90deg)', // 下
    'translateX(-75px) rotateY(-90deg)', // 左
    'translateX(75px) rotateY(90deg)' // 右
  ];
  
  return {
    transform: transforms[index],
    border: currentFace.value === index ? '3px solid #e74c3c' : '2px solid #3498db'
  };
};

// 掷骰子
const rollDice = () => {
  return new Promise((resolve) => {
    isRolling.value = true;
    
    // 随机生成旋转角度
    const xRot = Math.floor(Math.random() * 360) + 720; // 至少转2圈
    const yRot = Math.floor(Math.random() * 360) + 720;
    const zRot = Math.floor(Math.random() * 360);
    
    rotation.value = {
      x: xRot,
      y: yRot,
      z: zRot
    };
    
    // 2秒后停止
    setTimeout(() => {
      isRolling.value = false;
      
      // 计算当前显示的面
      const normalizedX = xRot % 360;
      const normalizedY = yRot % 360;
      
      // 根据旋转角度确定当前面
      if (normalizedY < 45 || normalizedY >= 315) {
        currentFace.value = 0; // 前
      } else if (normalizedY >= 135 && normalizedY < 225) {
        currentFace.value = 1; // 后
      } else if (normalizedX >= 45 && normalizedX < 135) {
        currentFace.value = 2; // 上
      } else if (normalizedX >= 225 && normalizedX < 315) {
        currentFace.value = 3; // 下
      } else if ((normalizedY >= 45 && normalizedY < 135) || 
                 (normalizedY >= 225 && normalizedY < 315)) {
        currentFace.value = normalizedY < 180 ? 4 : 5; // 左或右
      }
      
      // 调整骰子位置使结果面朝上
      adjustDicePosition();
      
      resolve();
    }, 2000);
  });
};

// 调整骰子位置使结果面朝上
const adjustDicePosition = () => {
  // 根据结果面调整旋转角度，使结果面正对用户
  switch(currentFace.value) {
    case 0: // 前
      rotation.value = { x: 0, y: 0, z: 0 };
      break;
    case 1: // 后
      rotation.value = { x: 0, y: 180, z: 0 };
      break;
    case 2: // 上
      rotation.value = { x: -90, y: 0, z: 0 };
      break;
    case 3: // 下
      rotation.value = { x: 90, y: 0, z: 0 };
      break;
    case 4: // 左
      rotation.value = { x: 0, y: 90, z: 0 };
      break;
    case 5: // 右
      rotation.value = { x: 0, y: -90, z: 0 };
      break;
  }
};

// 获取当前结果
const getCurrentResult = () => {
  return {
    word: props.words[currentFace.value].word,
    image: props.words[currentFace.value].image,
    diceType: props.diceType,
    face: currentFace.value,
    timestamp: Date.now()
  };
};

// 重置骰子
const reset = () => {
  rotation.value = { x: 0, y: 0, z: 0 };
  currentFace.value = 0;
};
// eslint-disable-next-line
defineExpose({
  rollDice,
  getCurrentResult,
  reset
});
</script>

<style scoped>
.dice-container {
  position: relative;
  display: inline-block;
  margin: 20px;
}

.dice {
  width: 150px;
  height: 150px;
  position: relative;
  transform-style: preserve-3d;
  transform: rotateX(0) rotateY(0) rotateZ(0);
}

/* 骰子停止后添加边框 */
/* .dice:not(.rolling) {
  border: 2px solid #3498db;
  border-radius: 15px;
  box-shadow: 0 0 15px rgba(52, 152, 219, 0.5);
} */

.dice-face {
  position: absolute;
  width: 100%;
  height: 100%;
  background: white;
  border-radius: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: inset 0 0 15px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  backface-visibility: hidden;
}

.word-content {
  text-align: center;
  padding: 10px;
}

.word-image {
  width: 80px;
  height: 80px;
  margin: 0 auto 10px;
}

.word-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.word-text {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
}

/* 结果指示器 */
.result-indicator {
  position: absolute;
  top: -40px;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
}

.arrow {
  font-size: 24px;
  color: #e74c3c;
  font-weight: bold;
}

.label {
  font-size: 14px;
  color: #e74c3c;
  font-weight: bold;
  background: rgba(255, 255, 255, 0.8);
  padding: 2px 8px;
  border-radius: 10px;
}
</style>