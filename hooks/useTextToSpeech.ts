import { useState, useEffect, useCallback } from 'react';
import { Language } from '../types';

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Effect to load and update the list of available system voices robustly.
  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setError("Speech synthesis is not supported by this browser.");
      return;
    }

    let intervalId: number | undefined;

    const populateVoiceList = () => {
      const newVoices = speechSynthesis.getVoices();
      if (newVoices.length > 0) {
        setVoices(newVoices);
        if (intervalId) {
          clearInterval(intervalId);
        }
      }
    };

    // Attempt to populate the list immediately.
    populateVoiceList();

    // The 'voiceschanged' event is the standard way to get voices.
    speechSynthesis.addEventListener('voiceschanged', populateVoiceList);

    // Some browsers are slow to load voices. If the list is empty,
    // we poll for a short time as a fallback mechanism.
    if (speechSynthesis.getVoices().length === 0) {
      intervalId = window.setInterval(populateVoiceList, 100);
    }
    
    // Cleanup function to remove listeners and intervals.
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', populateVoiceList);
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, []);


  const cancel = useCallback(() => {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
    }
    // The onend event will handle setting isSpeaking to false.
  }, []);

  const speak = useCallback((text: string, lang: Language, voiceURI?: string) => {
    if (isSpeaking) {
      cancel();
    }
    
    if (!('speechSynthesis' in window)) {
      setError("Speech synthesis is not supported by this browser.");
      return;
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    let voiceToUse: SpeechSynthesisVoice | null = null;
    
    // Find the specifically requested voice.
    if (voiceURI) {
        voiceToUse = voices.find(v => v.voiceURI === voiceURI) || null;
    }
    
    // If no specific voice is requested or found, find the best match for the language.
    if (!voiceToUse) {
        // Prioritize a default voice for the exact language, then any voice for the exact language,
        // then any voice for the broader language (e.g., 'en' for 'en-US').
        voiceToUse = voices.find(v => v.lang === lang && v.default) 
                   || voices.find(v => v.lang === lang) 
                   || voices.find(v => v.lang.startsWith(lang.split('-')[0]))
                   || null;
    }
    
    if (voiceToUse) {
        utterance.voice = voiceToUse;
    } else {
        // Fallback to the browser default for the document language if no match is found.
        utterance.lang = lang; 
        console.warn(`No matching voice found for language: ${lang}. Using browser default.`);
    }

    utterance.onstart = () => {
        setIsSpeaking(true);
        setError(null);
    };
    utterance.onend = () => {
        setIsSpeaking(false);
    };
    utterance.onerror = (event) => {
        console.error("SpeechSynthesisUtterance.onerror", event);
        setError(`An error occurred during speech synthesis: ${event.error}`);
        setIsSpeaking(false);
    };
    
    speechSynthesis.speak(utterance);
    
  }, [voices, isSpeaking, cancel]);

  return { isSpeaking, speak, cancel, voices, error };
};
