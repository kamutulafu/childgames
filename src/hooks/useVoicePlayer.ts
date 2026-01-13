import { useEffect, useCallback, useState } from 'react';
import { useAppStore } from '../store/useAppStore';

export const useVoicePlayer = () => {
  const { currentCharacter, volume, animationCount } = useAppStore();
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);

  // Load voices and select the best Chinese voice
  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      // Try to find a high quality Chinese voice
      // Priority: "Google", "Microsoft" (Huihui/Yaoyao), or any zh-CN
      const zhVoices = voices.filter(v => v.lang.includes('zh-CN') || v.lang.includes('zh'));
      
      const bestVoice = zhVoices.find(v => v.name.includes('Google') || v.name.includes('Microsoft') || v.name.includes('Natural')) 
        || zhVoices[0] 
        || voices[0];
        
      setVoice(bestVoice);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const playSound = useCallback((text: string) => {
    if (!window.speechSynthesis) return;

    // Cancel any current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    // Use Chinese for reading the character
    utterance.lang = 'zh-CN'; 
    utterance.volume = volume;
    
    if (voice) {
      utterance.voice = voice;
    }

    // Tweak parameters for a more natural human sound
    // Avoid high pitch/rate which sounds robotic/cartoonish
    if (voice?.name.includes('Google')) {
        // Google voices are usually quite natural
        utterance.rate = 0.9; 
        utterance.pitch = 1.0;
    } else if (voice?.name.includes('Microsoft')) {
        // Microsoft Natural voices (Yaoyao/Huihui) are good
        // Yaoyao is usually better for casual/friendly tone
        utterance.rate = 1.0;
        utterance.pitch = 1.0; 
    } else {
        // Fallback for generic system voices
        // Keep it standard to avoid distortion
        utterance.rate = 0.9;
        utterance.pitch = 1.0; 
    }

    window.speechSynthesis.speak(utterance);
  }, [volume, voice]);

  useEffect(() => {
    if (currentCharacter) {
      playSound(currentCharacter);
    }
  }, [currentCharacter, animationCount, playSound]);

  return { playSound };
};