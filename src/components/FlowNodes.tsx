import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { Award, Star } from 'lucide-react';

const levelLabels = {
  Beginner: 'مبتدئ',
  Intermediate: 'متوسط',
  Advanced: 'متقدم',
};

export const CourseNode = ({ data }: { data: any }) => {
  const levelLabel = levelLabels[data.level as keyof typeof levelLabels] || 'غير محدد';
  
  return (
    <div className="w-36 h-36 bg-white border-4 border-indigo-500 hover:border-indigo-400 rounded-full flex flex-col items-center justify-center shadow-lg hover:shadow-2xl hover:shadow-indigo-500/30 p-4 text-center cursor-pointer transition-all duration-300 hover:scale-110 relative">
      <Handle type="target" position={Position.Top} className="opacity-0 w-0 h-0" />
      <span className="text-xs font-bold text-indigo-600 mb-1">دورة تدريبية</span>
      <p className="text-sm font-bold leading-tight" dir="rtl">{data.title}</p>
      <span className="mt-2 px-2 py-0.5 bg-slate-100 text-[10px] rounded uppercase">{levelLabel}</span>
      <Handle type="source" position={Position.Bottom} className="opacity-0 w-0 h-0" />
    </div>
  );
};

export const CertificateNode = ({ data }: { data: any }) => {
  const isAdvanced = data.level === 'Advanced';
  const levelLabel = levelLabels[data.level as keyof typeof levelLabels] || 'غير محدد';
  
  if (isAdvanced) {
    return (
      <div className="w-60 h-32 animate-hologram border border-indigo-300/50 hover:border-indigo-300 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-white ring-4 ring-indigo-500/30 hover:ring-indigo-400/60 relative shadow-xl hover:shadow-[0_0_35px_rgba(168,85,247,0.7)] cursor-pointer transition-all duration-300 hover:scale-[1.05]">
        <Handle type="target" position={Position.Top} className="opacity-0 w-0 h-0" />
        <div className="flex items-center gap-2 mb-2 text-indigo-100">
          <Star className="w-4 h-4 fill-indigo-200 animate-pulse-icon" />
          <span className="text-xs font-bold tracking-wider">شهادة مهنية متقدمة</span>
          <Star className="w-4 h-4 fill-indigo-200 animate-pulse-icon" />
        </div>
        <p className="text-lg font-bold leading-tight drop-shadow-md" dir="rtl">{data.title}</p>
        <div className="flex gap-2 mt-3 flex-wrap justify-center">
          <span className="px-2 py-0.5 bg-white/20 text-[10px] rounded backdrop-blur-md border border-white/20">{levelLabel}</span>
          <span className="px-2 py-0.5 bg-emerald-400/30 text-emerald-100 text-[10px] rounded border border-emerald-400/30 shadow-sm">شهادة مهنية</span>
        </div>
        <Handle type="source" position={Position.Bottom} className="opacity-0 w-0 h-0" />
      </div>
    );
  } else {
    // Emerald look for non-advanced certificates
    return (
      <div className="w-44 h-24 bg-white border border-slate-100 border-r-4 border-r-emerald-500 hover:border-r-emerald-400 rounded-lg flex flex-col items-center justify-center shadow-md hover:shadow-xl hover:shadow-emerald-500/20 p-4 text-center cursor-pointer relative transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 hover:bg-slate-50">
        <Handle type="target" position={Position.Top} className="opacity-0 w-0 h-0" />
        <div className="flex items-center gap-1.5 mb-1 text-emerald-600">
          <Award className="w-5 h-5 animate-pulse-icon text-emerald-500 drop-shadow-sm" />
          <span className="text-xs font-extrabold tracking-wide">شهادة معتمدة</span>
        </div>
        <p className="text-sm font-bold leading-tight" dir="rtl">{data.title}</p>
        <span className="mt-1 px-2 py-0.5 bg-slate-100 text-[10px] rounded">{levelLabel}</span>
        <Handle type="source" position={Position.Bottom} className="opacity-0 w-0 h-0" />
      </div>
    );
  }
};

export const nodeTypes = {
  Course: CourseNode,
  Certificate: CertificateNode,
};
