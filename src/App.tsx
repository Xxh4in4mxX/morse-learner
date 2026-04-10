import React, { useState } from 'react';
import { PracticeMode } from './components/PracticeMode';
import { TestMode } from './components/TestMode';
import { Lightbulb, GraduationCap, ClipboardList } from 'lucide-react';

type AppMode = 'home' | 'practice' | 'test';

export default function App() {
  const [mode, setMode] = useState<AppMode>('home');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">
            Wabun Morse Learner
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto py-8 px-4">
        {mode === 'home' && (
          <div className="max-w-3xl mx-auto mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Học tín hiệu phát quang Hiragana
              </h2>
              <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                Ứng dụng giúp bạn luyện tập và kiểm tra khả năng nhận diện mã Morse tiếng Nhật (Wabun Morse) thông qua tín hiệu ánh sáng.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => setMode('practice')}
                className="group flex flex-col items-center p-10 bg-white rounded-3xl shadow-sm border border-slate-200 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 text-center"
              >
                <div className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-100 transition-all duration-300">
                  <GraduationCap className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Chế độ Luyện tập</h3>
                <p className="text-slate-600 leading-relaxed">
                  Luyện tập với 20 câu hỏi trắc nghiệm. Xem ngay đáp án đúng/sai và có thể phát lại tín hiệu nhiều lần.
                </p>
              </button>

              <button
                onClick={() => setMode('test')}
                className="group flex flex-col items-center p-10 bg-white rounded-3xl shadow-sm border border-slate-200 hover:border-indigo-400 hover:shadow-xl hover:shadow-indigo-900/5 transition-all duration-300 text-center"
              >
                <div className="w-24 h-24 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-100 transition-all duration-300">
                  <ClipboardList className="w-12 h-12 text-indigo-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">Chế độ Kiểm tra</h3>
                <p className="text-slate-600 leading-relaxed">
                  Thử thách bản thân với 10, 20 hoặc 50 câu hỏi liên tục. Tín hiệu sẽ phát không ngừng nghỉ.
                </p>
              </button>
            </div>
          </div>
        )}

        {mode === 'practice' && <PracticeMode onBack={() => setMode('home')} />}
        {mode === 'test' && <TestMode onBack={() => setMode('home')} />}
      </main>
    </div>
  );
}
