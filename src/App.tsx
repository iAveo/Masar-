import React, { useState } from 'react';
import { Search, Loader2, Compass, AlertCircle } from 'lucide-react';
import { generateLearningPath, SkillNodeData } from './services/ai';
import { SkillTree } from './components/SkillTree';

export default function App() {
  const [jobTitle, setJobTitle] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [pathData, setPathData] = useState<SkillNodeData[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;

    setStatus('loading');
    try {
      const data = await generateLearningPath(jobTitle);
      setPathData(data);
      setStatus('success');
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  const currentYear = new Date().getFullYear();

  if (status === 'success') {
    return (
      <div className="w-screen h-screen flex flex-col bg-slate-50 relative overflow-hidden" dir="rtl">
        <header className="absolute top-0 left-0 right-0 z-20 w-full bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">AI مسار المهنة</span>
          </div>
          <button 
            onClick={() => setStatus('idle')}
            className="flex gap-4 text-sm font-medium text-slate-500 hover:text-slate-800 transition"
          >
            بحث جديد
          </button>
        </header>

        <main className="flex-1 w-full h-full pt-[73px] relative flex flex-col items-center">
           <SkillTree data={pathData} />

           {/* Legend Floating Card */}
           <div className="absolute bottom-8 right-8 bg-white/80 backdrop-blur border border-slate-200 p-4 rounded-2xl shadow-lg z-10 pointer-events-none text-right">
             <p className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">دليل الرموز</p>
             <div className="space-y-3">
               <div className="flex items-center gap-3">
                 <div className="w-4 h-4 rounded-full border-4 border-indigo-500 bg-white"></div>
                 <span className="text-xs text-slate-600 font-medium">دورة تدريبية</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-5 h-4 rounded border-r-4 border-emerald-500 bg-white shadow-sm"></div>
                 <span className="text-xs text-slate-600 font-medium">شهادة معتمدة</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-6 h-4 rounded border border-indigo-400 bg-indigo-900 shadow-sm"></div>
                 <span className="text-xs text-slate-600 font-medium">شهادة احترافية (متقدمة)</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-6 h-0.5 border-t-2 border-dashed border-indigo-400"></div>
                 <span className="text-xs text-slate-600 font-medium">متطلبات سابقة</span>
               </div>
             </div>
           </div>

           {/* Stats Summary Overlay */}
           <div className="absolute bottom-8 left-8 flex gap-4 z-10 pointer-events-none">
             <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-28">
               <span className="text-2xl font-black text-indigo-600">{pathData.length}</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase">خطوات</span>
             </div>
             <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-28">
               <span className="text-2xl font-black text-slate-800">{pathData.length * 2}</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase">أشهر تقديرياً</span>
             </div>
           </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900" dir="rtl">
      {/* Navbar Minimal */}
      <nav className="w-full bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between shadow-sm z-20">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Compass className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">AI مسار المهنة</span>
         </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 w-full relative">
         <div className="text-center mb-10 z-10">
           <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight text-slate-900">
             اكتشف مسار <span className="text-indigo-600">مستقبلك</span>
           </h1>
           <p className="text-lg md:text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
             أدخل المسمى الوظيفي الذي تطمح إليه، وسنقوم بتوليد شجرة مهارات تتضمن الكورسات والشهادات الاحترافية المطلوبة للوصول إلى هدفك.           
           </p>
         </div>

         <form onSubmit={handleSearch} className="w-full max-w-2xl relative z-10">
           <div className="relative flex items-center">
             <input
               type="text"
               value={jobTitle}
               onChange={(e) => setJobTitle(e.target.value)}
               placeholder="مثال: عالم بيانات، مدير منتج، مهندس برمجيات..."
               className="w-full py-4 px-6 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white transition-all text-right shadow-sm text-lg"
               disabled={status === 'loading'}
               autoFocus
             />
             <button
               type="submit"
               disabled={status === 'loading' || !jobTitle.trim()}
               className="absolute left-2 bg-indigo-600 text-white px-8 py-2.5 rounded-full hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors font-medium flex items-center gap-2"
             >
               {status === 'loading' ? (
                 <>
                   <Loader2 className="w-5 h-5 animate-spin" />
                   <span className="hidden sm:inline">تحليل...</span>
                 </>
               ) : (
                 'بحث'
               )}
             </button>
           </div>
         </form>

         {status === 'loading' && (
           <div className="mt-12 flex flex-col items-center gap-4 animate-pulse z-10">
              <div className="relative flex justify-center items-center w-20 h-20">
                 <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                 <Compass className="w-8 h-8 text-indigo-500" />
              </div>
              <p className="text-slate-500 font-medium">جاري بناء خريطة طريق مخصصة لك بالذكاء الاصطناعي...</p>
           </div>
         )}

         {status === 'error' && (
           <div className="mt-8 flex items-center gap-3 text-rose-600 bg-rose-50 px-6 py-4 rounded-2xl border border-rose-100 shadow-sm">
             <AlertCircle className="w-5 h-5" />
             <span className="font-semibold">حدث خطأ أثناء التواصل مع الذكاء الاصطناعي. يرجى المحاولة مرة أخرى.</span>
           </div>
         )}
      </main>
      
      <footer className="w-full p-4 bg-slate-100/50 text-center border-t border-slate-200">
         <p className="text-xs text-slate-500 font-medium">
           <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-bold ml-2">طوّر مسارك</span>
           بمساعدة الذكاء الاصطناعي &copy; {currentYear}
         </p>
      </footer>
    </div>
  );
}
