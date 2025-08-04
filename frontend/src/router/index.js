import { createRouter, createWebHistory } from 'vue-router';
import StudentLogin from '@/components/StudentLogin.vue';
import GameSelection from '@/views/GameSelection.vue'; // 确保路径正确
// 添加骰子游戏路由
import DiceGame from '@/components/DiceGame/DiceGame.vue';

const routes = [
  {
    path: '/',
    name: 'StudentLogin',
    component: StudentLogin
  },
  {
    path: '/games',
    name: 'GameSelection',
    component: GameSelection,
    meta: { requiresAuth: true }
  },
  {
    path: '/game/dice',
    name: 'DiceGame',
    component: DiceGame,
    meta: { requiresAuth: true }
  }
  // 其他游戏路由...
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 添加路由守卫
router.beforeEach((to, from, next) => {
  // 检查路由是否需要认证
  if (to.meta.requiresAuth) {
    const studentInfo = JSON.parse(localStorage.getItem('studentInfo'));
    
    // 如果用户未登录，重定向到登录页
    if (!studentInfo) {
      next('/');
    } else {
      next();
    }
  } else {
    next();
  }
});

export default router;