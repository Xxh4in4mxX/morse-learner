import React, { useState, useEffect, useRef } from 'react';
import { WABUN_MORSE, getRandomCharacters } from '../lib/morse';
import { FlashLight, FlashLightRef } from './FlashLight';
import { ArrowLeft, PlayCircle } from 'lucide-react';

interface TestModeProps {
  onBack: () => void;
}

type TestStatus = 'setup' | 'countdown' | 'testing' | 'finished';

export const TestMode: React.FC<TestModeProps> = ({ onBack }) => {
  const [status, setStatus] = useState<TestStatus>('setup');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [questions, setQuestions] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [countdown, setCountdown] = useState(3);
  
  const lightRef = useRef<FlashLightRef>(null);
  const isTestingRef = useRef(false);

  const startTest = () => {
    setQuestions(getRandomCharacters(questionCount));
    setStatus('countdown');
    setCountdown(3);
  };

  useEffect(() => {
    if (status === 'countdown') {
      if (countdown > 0) {
        const timer = setTimeout(() => setCountdown(c => c - 1), 1000);
        return () => clearTimeout(timer);
      } else {
        setStatus('testing');
      }
    }
  }, [status, countdown]);

  useEffect(() => {
    if (status === 'testing') {
      isTestingRef.current = true;
      runTestSequence();
    }
    return () => {
      isTestingRef.current = false;
    };
  }, [status]);

  const runTestSequence = async () => {
    for (let i = 0; i < questions.length; i++) {
      if (!isTestingRef.current) return;
      setCurrentIndex(i);
      
      // Wait 1.5 seconds before flashing the next question
      await new Promise(r => setTimeout(r, 1500));
      if (!isTestingRef.current) return;

      if (lightRef.current) {
        await lightRef.current.play(WABUN_MORSE[questions[i]]);
      }

      if (!isTestingRef.current) return;
      
      // Wait 4 seconds for user to write down answer
      await new Promise(r => setTimeout(r, 1000));
    }
    
    if (isTestingRef.current) {
      setStatus('finished');
    }
  };

  if (status === 'setup') {
    return (
      <div className="max-w-xl mx-auto p-8 bg-white rounded-3xl shadow-sm border border-slate-200 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button onClick={onBack} className="mb-6 p-2 hover:bg-slate-100 rounded-full transition -ml-2">
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Chế độ Kiểm tra</h2>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Hệ thống sẽ phát quang liên tục các câu hỏi. Hãy chuẩn bị giấy bút để ghi lại đáp án của bạn. Sẽ có khoảng dừng 4 giây giữa mỗi câu.
        </p>
        
        <div className="mb-10">
          <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wider">Chọn số lượng câu hỏi</label>
          <div className="grid grid-cols-3 gap-4">
            {[10, 20, 50].map(num => (
              <button
                key={num}
                onClick={() => setQuestionCount(num)}
                className={`py-4 rounded-2xl border-2 font-bold text-xl transition-all duration-200 ${
                  questionCount === num 
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={startTest}
          className="w-full flex items-center justify-center space-x-2 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-xl transition shadow-lg shadow-indigo-600/20"
        >
          <PlayCircle className="w-6 h-6" />
          <span>Bắt đầu kiểm tra</span>
        </button>
      </div>
    );
  }

  if (status === 'countdown') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-medium text-slate-500 mb-8 uppercase tracking-widest">Bài kiểm tra sẽ bắt đầu sau</h2>
        <div className="text-9xl font-black text-indigo-600 animate-pulse drop-shadow-sm">
          {countdown}
        </div>
      </div>
    );
  }

  if (status === 'testing') {
    return (
      <div className="max-w-2xl mx-auto p-4 animate-in fade-in duration-300">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => { isTestingRef.current = false; onBack(); }} className="p-2 hover:bg-slate-200 rounded-full transition -ml-2">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <div className="text-xl font-bold text-slate-800 bg-slate-100 px-6 py-2 rounded-full">
            Câu hỏi {currentIndex + 1} / {questions.length}
          </div>
          <div className="w-10"></div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-12 mb-8">
          <FlashLight ref={lightRef} />
        </div>
        
        <div className="flex justify-center">
          <div className="inline-flex items-center space-x-3 bg-indigo-50 text-indigo-700 px-6 py-3 rounded-full font-medium animate-pulse">
            <span className="w-2 h-2 bg-indigo-600 rounded-full"></span>
            <span>Đang phát tín hiệu...</span>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'finished') {
    return (
      <div className="max-w-3xl mx-auto p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center mb-8">
          <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition mr-4 -ml-2">
            <ArrowLeft className="w-6 h-6 text-slate-600" />
          </button>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Kết quả kiểm tra</h2>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-wider text-sm">STT</th>
                <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-wider text-sm">Ký tự (Kana)</th>
                <th className="px-8 py-5 font-bold text-slate-500 uppercase tracking-wider text-sm">Mã Morse</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {questions.map((q, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition duration-150">
                  <td className="px-8 py-5 font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-8 py-5 text-2xl font-bold text-indigo-600">{q}</td>
                  <td className="px-8 py-5 font-mono text-lg text-slate-600 tracking-[0.3em]">{WABUN_MORSE[q]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 flex justify-center">
          <button
            onClick={onBack}
            className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition shadow-md"
          >
            Trở về màn hình chính
          </button>
        </div>
      </div>
    );
  }

  return null;
};
