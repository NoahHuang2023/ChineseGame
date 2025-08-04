<template>
  <div class="game-selection">
    <h1>欢迎, {{ studentName }}!</h1>
    <h2>请选择要玩的游戏</h2>
    
    <div class="games-grid">
      <div v-for="game in games" :key="game.id" class="game-card">
        <h3>{{ game.name }}</h3>
        <p>{{ game.description }}</p>
        <button @click="startGame(game.id)" class="play-btn">开始游戏</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const studentName = ref('');
const games = ref([
  { id: 'dice', name: '骰子游戏', description: '掷骰子组合汉字并解释含义' },
  { id: 'basketball', name: '投篮游戏', description: '将词语投入正确的篮筐' },
  { id: 'detective', name: '汉字大侦探', description: '选择正确的汉字完成句子' },
  { id: 'chocolate', name: '切巧克力', description: '在正确位置分割汉字组合' },
  { id: 'wordsearch', name: '汉字连连看', description: '在网格中找出隐藏的词语' },
  { id: 'assessment', name: '动态评估', description: '完成中文语素意识测试' }
]);

onMounted(() => {
  // 从本地存储获取学生信息
  const studentInfo = JSON.parse(localStorage.getItem('studentInfo'));
  if (studentInfo && studentInfo.name) {
    studentName.value = studentInfo.name;
  } else {
    // 如果没有学生信息，重定向到登录页
    router.push('/');
  }
});

const startGame = (gameId) => {
  // 这里将跳转到具体的游戏页面
  //alert(`即将开始 ${games.value.find(g => g.id === gameId).name}`);

  if (gameId === 'dice') {
    router.push('/game/dice');
  }
  // 实际项目中: router.push(`/game/${gameId}`);
};
</script>

<style scoped>
.game-selection {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #3498db;
  margin-bottom: 10px;
}

h2 {
  color: #2c3e50;
  margin-bottom: 30px;
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 25px;
  margin-top: 20px;
}

.game-card {
  background: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 20px;
  transition: transform 0.3s;
}

.game-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.play-btn {
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 10px 20px;
  margin-top: 15px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.play-btn:hover {
  background-color: #2980b9;
}
</style>