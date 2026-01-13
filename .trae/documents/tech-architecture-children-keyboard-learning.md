## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[键盘事件监听]
  B --> D[Web Audio API]
  B --> E[CSS动画引擎]
  
  subgraph "前端层"
    B
    C
    D
    E
  end
  
  subgraph "浏览器API"
    F[Keyboard Events]
    G[Speech Synthesis]
    H[Web Animations]
  end
  
  C --> F
  D --> G
  E --> H
```

## 2. 技术描述

* 前端：React\@18 + TypeScript + Vite

* 样式：TailwindCSS\@3 + 自定义动画

* 初始化工具：vite-init

* 后端：无（纯前端应用）

* 主要依赖：framer-motion（动画）、react-hotkeys-hook（键盘监听）

## 3. 路由定义

| 路由        | 用途                 |
| --------- | ------------------ |
| /         | 学习主页面，主要的键盘交互和显示功能 |
| /settings | 设置页面，音量控制和学习模式切换   |

## 4. 核心组件结构

### 4.1 主要组件

```typescript
// 键盘事件监听组件
interface KeyboardListenerProps {
  onKeyPress: (key: string) => void;
  validKeys: string[];
}

// 字符显示组件
interface CharacterDisplayProps {
  character: string;
  type: 'letter' | 'number';
  animationTrigger: number;
}

// 语音播放组件
interface VoicePlayerProps {
  text: string;
  volume: number;
  onComplete: () => void;
}

// 动画效果组件
interface AnimationEffectsProps {
  trigger: number;
  position: { x: number; y: number };
}
```

### 4.2 状态管理

```typescript
interface AppState {
  currentCharacter: string;
  characterType: 'letter' | 'number' | null;
  volume: number;
  learningMode: 'letters' | 'numbers' | 'mixed';
  animationCount: number;
}
```

## 5. 音频处理

使用Web Speech API进行语音合成：

* 支持中文语音播报

* 可调节语速和音调

* 音量控制范围0-1

## 6. 动画系统

基于CSS和Web Animations API：

* 粒子系统使用Canvas或CSS动画

* 字符显示使用缩放和颜色变换

* 所有动画使用requestAnimationFrame优化性能

## 7. 键盘处理

键盘事件监听策略：

* 监听document的keydown事件

* 过滤有效的字母和数字键

* 防止重复触发和按键冲突

* 支持大小写字母识别

## 8. 性能优化

* 使用React.memo减少不必要的重渲染

* 动画使用GPU加速（transform和opacity）

* 音频预加载常用字符读音

* 粒子效果使用对象

