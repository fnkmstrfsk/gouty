'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  triggerWord?: string;
  isListening?: boolean;
  onListeningChange?: (listening: boolean) => void;
}

// Type for SpeechRecognition since it's not fully typed in all environments
interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: ISpeechRecognitionEvent) => void) | null;
  onerror: ((event: ISpeechRecognitionError) => void) | null;
  onend: (() => void) | null;
}

interface ISpeechRecognitionEvent {
  resultIndex: number;
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
    length: number;
  };
}

interface ISpeechRecognitionError extends Event {
  error: string;
}

export function VoiceInput({
  onTranscript,
  triggerWord = 'Chef Gouty',
  isListening: externalListening,
  onListeningChange,
}: VoiceInputProps) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing] = useState(false);
  const [recognition, setRecognition] = useState<ISpeechRecognition | null>(null);
  const [isSupported, setIsSupported] = useState(true);
  const [waitingForCommand, setWaitingForCommand] = useState(false);

  useEffect(() => {
    // Check for browser support
    const SpeechRecognitionAPI = (window as Window & {
      SpeechRecognition?: new () => ISpeechRecognition;
      webkitSpeechRecognition?: new () => ISpeechRecognition;
    }).SpeechRecognition || (window as Window & {
      SpeechRecognition?: new () => ISpeechRecognition;
      webkitSpeechRecognition?: new () => ISpeechRecognition;
    }).webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setIsSupported(false);
      return;
    }

    const recognitionInstance = new SpeechRecognitionAPI();
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = 'en-US';

    recognitionInstance.onresult = (event: ISpeechRecognitionEvent) => {
      const current = event.resultIndex;
      const transcript = event.results[current][0].transcript.toLowerCase();

      // Check for trigger word
      if (transcript.includes(triggerWord.toLowerCase())) {
        setWaitingForCommand(true);
        // Play a sound or give feedback that we're listening
        playListeningSound();
      }

      // If we're waiting for a command after trigger word
      if (waitingForCommand && event.results[current].isFinal) {
        const command = transcript.replace(triggerWord.toLowerCase(), '').trim();
        if (command) {
          onTranscript(command);
          setWaitingForCommand(false);
        }
      }
    };

    recognitionInstance.onerror = (event: ISpeechRecognitionError) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        setIsSupported(false);
      }
      setIsListening(false);
      onListeningChange?.(false);
    };

    recognitionInstance.onend = () => {
      // Restart if we should still be listening
      if (isListening) {
        recognitionInstance.start();
      }
    };

    setRecognition(recognitionInstance);

    return () => {
      recognitionInstance.stop();
    };
  }, [triggerWord, waitingForCommand, onTranscript, onListeningChange, isListening]);

  const playListeningSound = () => {
    // Create a simple beep sound
    const AudioContextAPI = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextAPI) return;

    const audioContext = new AudioContextAPI();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.1;

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.15);
  };

  const toggleListening = useCallback(() => {
    if (!recognition || !isSupported) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
      setWaitingForCommand(false);
      onListeningChange?.(false);
    } else {
      recognition.start();
      setIsListening(true);
      onListeningChange?.(true);
    }
  }, [recognition, isSupported, isListening, onListeningChange]);

  // Handle external control
  useEffect(() => {
    if (externalListening !== undefined && externalListening !== isListening) {
      toggleListening();
    }
  }, [externalListening, isListening, toggleListening]);

  if (!isSupported) {
    return (
      <button
        disabled
        className="p-2 text-muted-foreground cursor-not-allowed"
        title="Voice input not supported in this browser"
      >
        <MicOff className="h-5 w-5" />
      </button>
    );
  }

  return (
    <button
      onClick={toggleListening}
      className={`p-2 rounded-full transition-colors ${
        isListening
          ? 'bg-red-500 text-white animate-pulse'
          : waitingForCommand
          ? 'bg-primary text-primary-foreground'
          : 'hover:bg-muted'
      }`}
      title={isListening ? 'Stop listening' : `Say "${triggerWord}" to activate`}
    >
      {isProcessing ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : isListening ? (
        <Mic className="h-5 w-5" />
      ) : (
        <Mic className="h-5 w-5 text-muted-foreground" />
      )}
    </button>
  );
}
