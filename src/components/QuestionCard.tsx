"use client";

import { Question, LikertValue } from "@/lib/mbtiEngine";

interface QuestionCardProps {
  question: Question;
  onAnswer: (value: LikertValue) => void;
  questionNumber: number;
}

const likertOptions: { value: LikertValue; size: string; activeColor: string }[] = [
  { value: 2, size: "w-14 h-14 md:w-16 md:h-16", activeColor: "bg-violet-500 border-violet-400 shadow-violet-500/40" },
  { value: 1, size: "w-11 h-11 md:w-12 md:h-12", activeColor: "bg-violet-500/70 border-violet-400/70 shadow-violet-500/30" },
  { value: 0, size: "w-9 h-9 md:w-10 md:h-10", activeColor: "bg-gray-500 border-gray-400 shadow-gray-500/30" },
  { value: -1, size: "w-11 h-11 md:w-12 md:h-12", activeColor: "bg-indigo-500/70 border-indigo-400/70 shadow-indigo-500/30" },
  { value: -2, size: "w-14 h-14 md:w-16 md:h-16", activeColor: "bg-indigo-500 border-indigo-400 shadow-indigo-500/40" },
];

export default function QuestionCard({
  question,
  onAnswer,
  questionNumber,
}: QuestionCardProps) {
  return (
    <div className="animate-fadeIn">
      <div className="mb-2">
        <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase">
          Question {questionNumber}
        </span>
      </div>
      <h2 className="text-lg md:text-xl font-bold text-white mb-10 leading-relaxed">
        {question.statement}
      </h2>

      {/* ラベル */}
      <div className="flex justify-between items-center mb-4 px-1">
        <span className="text-xs text-violet-400 font-medium">そう思う</span>
        <span className="text-xs text-gray-500 font-medium">どちらでもない</span>
        <span className="text-xs text-indigo-400 font-medium">思わない</span>
      </div>

      {/* 5つの○ */}
      <div className="flex justify-center items-center gap-3 md:gap-5">
        {likertOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onAnswer(opt.value)}
            className={`
              ${opt.size}
              rounded-full border-2 border-gray-600
              bg-transparent
              hover:${opt.activeColor}
              hover:shadow-lg
              transition-all duration-200
              cursor-pointer
              flex items-center justify-center
              active:scale-90
              hover:scale-110
            `}
            aria-label={
              opt.value === 2 ? "強くそう思う" :
              opt.value === 1 ? "ややそう思う" :
              opt.value === 0 ? "どちらでもない" :
              opt.value === -1 ? "あまりそう思わない" :
              "まったくそう思わない"
            }
          >
            <span className={`
              rounded-full transition-all duration-200
              ${opt.value === 2 || opt.value === -2 ? "w-4 h-4 md:w-5 md:h-5" : ""}
              ${opt.value === 1 || opt.value === -1 ? "w-3 h-3 md:w-4 md:h-4" : ""}
              ${opt.value === 0 ? "w-2.5 h-2.5 md:w-3 md:h-3" : ""}
              bg-gray-600 group-hover:bg-white
            `} />
          </button>
        ))}
      </div>

      {/* サブラベル */}
      <div className="flex justify-between items-center mt-3 px-1">
        <span className="text-[10px] text-gray-600">強く</span>
        <span className="text-[10px] text-gray-600">やや</span>
        <span className="text-[10px] text-gray-600"></span>
        <span className="text-[10px] text-gray-600">やや</span>
        <span className="text-[10px] text-gray-600">強く</span>
      </div>
    </div>
  );
}
