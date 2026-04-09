import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Loader2, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { parseInventoryVoiceInput, ParsedInventoryAction } from '../services/geminiService';

interface VoiceInputProps {
  onParsed: (data: any) => void;
  customParser?: (text: string) => Promise<any>;
  className?: string;
  variant?: 'default' | 'compact';
}

export function VoiceInput({ onParsed, customParser, className, variant = 'default' }: VoiceInputProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcriptText = event.results[current][0].transcript;
        setTranscript(transcriptText);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed') {
          setError('Microphone access denied. Please allow microphone permissions in your browser settings.');
        } else {
          setError(`Speech recognition error: ${event.error}`);
        }
        setIsRecording(false);
      };
    } else {
      setError('Speech recognition not supported in this browser.');
    }
  }, []);

  const startRecording = async () => {
    if (!recognitionRef.current) return;
    
    setTranscript('');
    setError(null);
    setSuccess(false);
    
    try {
      // Explicitly request microphone permission first
      // This helps in environments where SpeechRecognition might not trigger the prompt correctly
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      setIsRecording(true);
      recognitionRef.current.start();
    } catch (err: any) {
      console.error('Microphone permission error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setError('Microphone access denied. Please allow microphone permissions in your browser settings.');
      } else {
        setError('Could not access microphone. Please check your connection.');
      }
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    if (!recognitionRef.current) return;
    recognitionRef.current.stop();
    setIsRecording(false);
  };

  const processTranscript = async () => {
    if (!transcript) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      const parser = customParser || parseInventoryVoiceInput;
      const result = await parser(transcript);
      if (result) {
        onParsed(result);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError('Could not understand the input. Please try again.');
      }
    } catch (err) {
      setError('Failed to process voice input.');
    } finally {
      setIsProcessing(false);
    }
  };

  useEffect(() => {
    if (!isRecording && transcript && !isProcessing && !success && !error) {
      processTranscript();
    }
  }, [isRecording]);

  return (
    <div className={cn("relative", className)}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isProcessing}
        title={isRecording ? 'Stop Recording' : isProcessing ? 'Processing...' : 'Voice Command'}
        className={cn(
          "flex items-center justify-center transition-all shadow-lg",
          variant === 'compact' ? "p-2.5 rounded-xl" : "px-6 py-3 rounded-2xl font-bold gap-3",
          isRecording 
            ? "bg-red-500 text-white shadow-red-500/20 animate-pulse" 
            : isProcessing
              ? "bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20"
        )}
      >
        {isProcessing ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : isRecording ? (
          <MicOff className="w-5 h-5" />
        ) : (
          <Mic className="w-5 h-5" />
        )}
        {variant === 'default' && (
          <span>{isRecording ? 'Stop Recording' : isProcessing ? 'Processing...' : 'Voice Update'}</span>
        )}
      </motion.button>

      <AnimatePresence>
        {(isRecording || transcript || error || success) && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute top-full mt-4 left-0 right-0 z-50"
          >
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-2xl min-w-[300px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {isRecording ? 'Listening...' : isProcessing ? 'Analyzing...' : 'Result'}
                </span>
                <button onClick={() => { setTranscript(''); setError(null); setSuccess(false); }} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              {isRecording && (
                <div className="flex items-center gap-1 h-8 mb-2">
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [8, 24, 8] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-1 bg-blue-500 rounded-full"
                    />
                  ))}
                </div>
              )}

              {transcript && (
                <p className="text-sm text-slate-700 dark:text-slate-200 italic mb-2">
                  "{transcript}"
                </p>
              )}

              {error && (
                <div className="flex items-center gap-2 text-red-500 text-sm font-medium">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 text-emerald-500 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  Inventory updated successfully!
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
