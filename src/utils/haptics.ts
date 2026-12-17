// Haptic feedback utilities for mobile devices

export const haptics = {
  // Light tap - for correct answers
  success: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  },

  // Medium tap - for wrong answers
  error: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([30, 20, 30]);
    }
  },

  // Strong tap - for game over
  gameOver: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate([50, 50, 100]);
    }
  },

  // Quick tap - for button presses
  tap: () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(5);
    }
  }
};
