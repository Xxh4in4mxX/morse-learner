import React, { useState, useEffect, useRef } from 'react';
import { WABUN_MORSE, getRandomCharacters, getOptions } from '../lib/morse';
import { FlashLight, FlashLightRef } from './FlashLight';
import { ArrowLeft, RotateCcw, ArrowRight } from 'lucide-react';

interface PracticeModeProps {
  onBack: () => void;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({ onBack }) => {
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const lightRef = useRef<FlashLightRef>(null);

  useEffect(() => {
    const q = getRandomCharacters(20);
    setQuestions(q);
    setOptions(getOptions(q[0]));
  }, []);

  useEffect(() => {
    if (questions.length > 0 && !isFinished) {
      setOptions(getOptions(questions[currentIndex]));
      setSelectedAnswer(null);
      // Add a small delay before playing the first time
      const timer = setTimeout(() => {
        playCurrent();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, questions, isFinished]);

  const playCurrent = async () => {
    if (questions[currentIndex] && lightRef.current && !isPlaying) {
      setIsPlaying(true);
      await lightRef.current.play(WABUN_MORSE[questions[currentIndex]]);
      setIsPlaying(false);
    }
  };

  const handleOptionClick = (opt: string) => {
    if (selectedAnswer) return; // Already answered
    setSelectedAnswer(opt);
    if (opt === questions[currentIndex]) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      setIsFinished(true);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFinished) return;

      if (e.key === 'Enter') {
        if (!isPlaying) {
          playCurrent();
        }
      } else if (e.key === ' ') {
        e.preventDefault(); // Prevent page scroll
        if (selectedAnswer) {
          handleNext();
        }
      } else if (!selectedAnswer && options.length === 4) {
        const key = e.key.toLowerCase();
        if (key === 'z') handleOptionClick(options[0]);
        else if (key === 'x') handleOptionClick(options[1]);
        else if (key === 'c') handleOptionClick(options[2]);
        else if (key === 'v') handleOptionClick(options[3]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFinished, isPlaying, selectedAnswer, currentIndex, questions.length, options]);

  if (isFinished) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 animate-in fade-in zoom-in duration-500">
        <h2 className="text-4xl font-bold text-slate-800">Luyện tập hoàn tất!</h2>
        <div className="text-2xl text-slate-600">
          Điểm của bạn: <span className="font-bold text-blue-600">{score}</span> / {questions.length}
        </div>
        <button 
          onClick={onBack}
          className="px-8 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition shadow-md hover:shadow-lg"
        >
          Trở về màn hình chính
        </button>
      </div>
    );
  }

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto p-4 animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition -ml-2">
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <div className="text-lg font-medium text-slate-600 bg-slate-100 px-4 py-1.5 rounded-full">
          Câu hỏi {currentIndex + 1} / {questions.length}
        </div>
        <div className="w-10"></div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-8">
        <FlashLight ref={lightRef} />
        
        <div className="flex justify-center mt-8">
          <button 
            onClick={playCurrent}
            disabled={isPlaying}
            className="flex items-center space-x-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 rounded-xl font-medium transition"
          >
            <RotateCcw className={`w-5 h-5 ${isPlaying ? 'animate-spin' : ''}`} />
            <span>{isPlaying ? 'Đang phát...' : 'Phát lại (Replay) [Enter]'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {options.map((opt, idx) => {
          let btnClass = "p-6 text-3xl font-bold rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-2 ";
          
          if (!selectedAnswer) {
            btnClass += "border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-700 hover:shadow-sm";
          } else {
            if (opt === currentQuestion) {
              btnClass += "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm";
            } else if (opt === selectedAnswer) {
              btnClass += "border-rose-500 bg-rose-50 text-rose-700 shadow-sm";
            } else {
              btnClass += "border-slate-100 bg-slate-50 text-slate-400 opacity-60";
            }
          }

          const shortcutKeys = ['Z', 'X', 'C', 'V'];

          return (
            <button
              key={opt}
              onClick={() => handleOptionClick(opt)}
              disabled={!!selectedAnswer}
              className={btnClass}
            >
              <span>{opt}</span>
              <span className="text-sm font-medium opacity-50">[{shortcutKeys[idx]}]</span>
            </button>
          );
        })}
      </div>

      {selectedAnswer && (
        <div className="flex justify-end animate-in slide-in-from-bottom-4 fade-in duration-300">
          <button
            onClick={handleNext}
            className="flex items-center space-x-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition shadow-md hover:shadow-lg"
          >
            <span>{currentIndex < questions.length - 1 ? 'Câu tiếp theo [Space]' : 'Hoàn thành [Space]'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
