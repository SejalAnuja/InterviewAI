/**
 * useVoice
 *
 * Web Speech API wrapper for voice interview feature.
 * Handles microphone recording, speech-to-text transcription,
 * and browser compatibility checks.
 *
 * Features:
 *   - startListening() / stopListening()
 *   - Real-time transcript as user speaks
 *   - Final transcript on stop
 *   - isListening, isSupported flags
 *   - Error handling (microphone permission denied, etc.)
 *   - Language configurable (default: 'en-US')
 *
 * Phase 3: Transcript is submitted as voiceTranscript in the
 *          answer payload → stored in Answers collection.
 *
 * Usage:
 *   const voice = useVoice({ language: 'en-US' });
 *   <MicButton onClick={voice.isListening ? voice.stop : voice.start} />
 *   <p>{voice.interimTranscript}</p>
 */

import { useState, useRef, useCallback, useEffect } from 'react';

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const useVoice = ({ language = 'en-US', continuous = true } = {}) => {
  const [isListening,       setIsListening]       = useState(false);
  const [finalTranscript,   setFinalTranscript]   = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [error,             setError]             = useState(null);

  const recognitionRef = useRef(null);
  const isSupported    = Boolean(SpeechRecognition);

  // Initialise SpeechRecognition once
  useEffect(() => {
    if (!isSupported) return;

    const recognition = new SpeechRecognition();
    recognition.lang        = language;
    recognition.continuous  = continuous;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let interim = '';
      let final   = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          final += transcript + ' ';
        } else {
          interim += transcript;
        }
      }
      if (final) {
        setFinalTranscript((prev) => prev + final);
      }
      setInterimTranscript(interim);
    };

    recognition.onerror = (event) => {
      const errorMessages = {
        'not-allowed':   'Microphone access denied. Please allow microphone access to use voice input.',
        'no-speech':     'No speech detected. Please try again.',
        'audio-capture': 'No microphone found. Please check your microphone.',
        'network':       'Network error during speech recognition.',
      };
      setError(errorMessages[event.error] || `Speech recognition error: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      setInterimTranscript('');
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.abort();
    };
  }, [isSupported, language, continuous]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('Speech recognition is not supported in this browser. Please use Chrome or Edge.');
      return;
    }
    setError(null);
    setIsListening(true);
    recognitionRef.current?.start();
  }, [isSupported]);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const resetTranscript = useCallback(() => {
    setFinalTranscript('');
    setInterimTranscript('');
    setError(null);
  }, []);

  // Full transcript combines final + any current interim
  const fullTranscript = finalTranscript + interimTranscript;

  return {
    isListening,
    isSupported,
    finalTranscript,
    interimTranscript,
    fullTranscript,
    error,
    startListening,
    stopListening,
    resetTranscript,
  };
};

export default useVoice;
