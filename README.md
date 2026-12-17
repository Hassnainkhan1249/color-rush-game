# 🎮 Color Rush - The Ultimate Reflex Game

An incredibly addictive and engaging color-matching reflex game built with React, TypeScript, and Tailwind CSS.

## 📱 **Now Available as a Mobile App!**

Color Rush is a **Progressive Web App (PWA)** - install it on your phone and play like a native app!

### Quick Install:
- **iPhone/iPad**: Open in Safari → Share → "Add to Home Screen"
- **Android**: Chrome will prompt to install, or Menu → "Add to Home Screen"
- **Desktop**: Click install icon in address bar

📖 [See detailed installation guide](./docs/INSTALL_GUIDE.md)

## 🌟 Features

### What Makes It Addictive:

1. **Progressive Difficulty** - The game gets harder as you level up, keeping you challenged
2. **Streak System** - Build consecutive correct answers for bonus points
3. **Time Pressure** - Each level has less time, creating exciting tension
4. **Visual Feedback** - Satisfying animations and particles on every action
5. **High Score Tracking** - Compete against yourself with persistent high scores
6. **Lives System** - Three lives add strategic pressure
7. **Level Progression** - Watch yourself improve as levels increase

### Gameplay Mechanics:

- **Simple Yet Challenging**: Match the color of the word (not what it says!)
- **Fast-Paced Action**: Time limits decrease as you progress
- **Score Multipliers**: 
  - Base points increase with level
  - Streak bonuses for consecutive correct answers
  - Time bonuses for quick responses
- **Increasing Complexity**: More color options appear at higher levels

## 🎯 How to Play

1. Read the word displayed in the center
2. Click the button that matches the **color** of the word (not the word itself!)
3. Answer quickly before time runs out
4. Build streaks for bonus points
5. Don't lose all 3 lives!

## 🏆 Scoring System

- **Base Points**: 10 × Current Level
- **Streak Bonus**: Streak Count × 5
- **Time Bonus**: Remaining Time ÷ 10
- **Level Up**: Every 100 points

## 🎨 Design Features

- Beautiful gradient backgrounds
- Smooth animations and transitions
- Responsive design (mobile-friendly)
- Particle effects for feedback
- Progress bars with color indicators
- Emoji-enhanced UI for personality

## 🚀 Technical Stack

- **React 19** with TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **LocalStorage** for high score persistence

## 💻 Run Locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## 📁 Project Structure

```
src/
├── App.tsx                 Game state machine (start → playing → game over)
├── components/
│   ├── StartScreen.tsx     Title screen and high score
│   ├── GameBoard.tsx       Core loop: word, colour buttons, timer, streaks
│   ├── ProgressBar.tsx     Countdown bar
│   ├── Particle.tsx        Feedback particles
│   ├── GameOver.tsx        Results and replay
│   └── InstallPrompt.tsx   PWA install banner
└── utils/haptics.ts        Vibration feedback on mobile
public/                     PWA icons
docs/                       Feature list and install guide
```

## 🎲 Game Psychology

The game uses several psychological principles to create engagement:

1. **Variable Rewards**: Streak bonuses and time bonuses vary
2. **Clear Progress**: Level and score provide instant feedback
3. **Near-Miss Effect**: Three lives create "almost won" moments
4. **Mastery**: Simple rules but hard to master
5. **Competition**: High score system encourages replay
6. **Flow State**: Difficulty scales with skill level

## 📱 Mobile Optimized

Fully responsive design works perfectly on:
- Desktop computers
- Tablets
- Mobile phones

## 🎪 Perfect For:

- Quick gaming sessions
- Brain training
- Reflex improvement
- Casual entertainment
- Competitive challenges with friends

---

**Play now and beat your high score!** 🏆
