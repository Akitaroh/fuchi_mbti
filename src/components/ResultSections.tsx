"use client";

import { TypeDefinition, AxisRatio } from "@/lib/mbtiEngine";
import AxisBars from "./AxisBars";

interface ResultSectionsProps {
  typeData: TypeDefinition;
  axes: AxisRatio[];
  onReset: () => void;
}

export default function ResultSections({
  typeData,
  axes,
  onReset,
}: ResultSectionsProps) {
  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-sm text-violet-400 font-semibold tracking-widest uppercase mb-3">
          あなたの投資タイプ
        </p>
        <div className="text-5xl mb-4">{typeData.emoji}</div>
        <div className="inline-flex items-center gap-2 mb-4">
          {typeData.code.split("").map((letter, i) => (
            <span
              key={i}
              className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-xl md:text-2xl font-black text-white shadow-lg shadow-violet-500/25"
            >
              {letter}
            </span>
          ))}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white mt-4">
          {typeData.title}
        </h1>
      </div>

      {/* Summary */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <p className="text-gray-300 leading-relaxed text-base">
          {typeData.summary}
        </p>
      </div>

      {/* Axis Bars */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
          <span className="text-xl">📊</span> 4軸の内訳
        </h2>
        <AxisBars axes={axes} />
      </div>

      {/* Strengths */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-xl">💪</span> あなたの強み
        </h2>
        <ul className="space-y-3">
          {typeData.strengths.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="text-gray-300 text-sm leading-relaxed">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pitfalls */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-xl">⚠️</span> つまずきやすい点
        </h2>
        <ul className="space-y-3">
          {typeData.pitfalls.map((p, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="text-gray-300 text-sm leading-relaxed">{p}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Investment Style */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-xl">🏠</span> 向いている投資スタイル
        </h2>
        <ul className="space-y-3">
          {typeData.style.map((s, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-violet-400 mt-1">▸</span>
              <span className="text-gray-300 text-sm leading-relaxed">{s}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Steps */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-xl">🗺️</span> おすすめの進め方
        </h2>
        <div className="space-y-4">
          {typeData.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-sm font-bold text-white">
                {i + 1}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed pt-1">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Notes */}
      <div className="bg-gray-800/60 rounded-2xl p-6 mb-6 border border-gray-700/50">
        <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
          <span className="text-xl">💡</span> アドバイス
        </h2>
        <p className="text-gray-300 text-sm leading-relaxed">
          {typeData.notes}
        </p>
      </div>

      {/* Disclaimer */}
      <div className="bg-gray-900/80 rounded-2xl p-5 mb-8 border border-gray-700/30">
        <p className="text-gray-500 text-xs leading-relaxed">
          ※本診断は一般的な傾向を示すものであり、投資助言や特定の投資判断を推奨するものではありません。診断結果は入力（回答）に基づく参考情報であり、実際の結果や成果を保証するものではありません。
        </p>
      </div>

      {/* Reset Button */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-base hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 cursor-pointer"
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
}
