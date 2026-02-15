"use client";

import { useState, useCallback, useMemo } from "react";
import questions from "@/data/questions.json";
import typesData from "@/data/types.json";
import {
  Question,
  TypeDefinition,
  LikertValue,
  Scores,
  initialScores,
  applyLikertAnswer,
  undoLikertAnswer,
  computeType,
  computeAxisRatios,
} from "@/lib/mbtiEngine";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import ResultSections from "@/components/ResultSections";

type Phase = "intro" | "quiz" | "result";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Scores>(initialScores());
  const [answers, setAnswers] = useState<{ questionId: string; value: LikertValue }[]>([]);

  const allQuestions = questions as Question[];
  const allTypes = typesData as TypeDefinition[];
  const total = allQuestions.length;

  const handleStart = useCallback(() => {
    setPhase("quiz");
  }, []);

  const handleAnswer = useCallback(
    (value: LikertValue) => {
      const question = allQuestions[currentIndex];

      setScores((prev) => applyLikertAnswer(prev, question, value));
      setAnswers((prev) => [
        ...prev,
        { questionId: question.id, value },
      ]);

      if (currentIndex + 1 >= total) {
        setPhase("result");
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    },
    [currentIndex, total, allQuestions]
  );

  const handleBack = useCallback(() => {
    if (currentIndex <= 0) return;
    const prevIndex = currentIndex - 1;
    const prevAnswer = answers[prevIndex];
    const prevQuestion = allQuestions[prevIndex];

    setScores((prev) => undoLikertAnswer(prev, prevQuestion, prevAnswer.value));
    setAnswers((prev) => prev.slice(0, -1));
    setCurrentIndex(prevIndex);
  }, [currentIndex, answers, allQuestions]);

  const handleReset = useCallback(() => {
    setPhase("intro");
    setCurrentIndex(0);
    setScores(initialScores());
    setAnswers([]);
  }, []);

  const resultType = useMemo(() => computeType(scores), [scores]);
  const axes = useMemo(() => computeAxisRatios(scores), [scores]);
  const typeData = useMemo(
    () => allTypes.find((t) => t.code === resultType),
    [resultType, allTypes]
  );

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Intro Phase */}
        {phase === "intro" && (
          <div className="animate-fadeIn text-center">
            <div className="mb-8">
              <div className="text-4xl mb-4">🏠</div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                不動産投資
                <br />
                <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                  価値観タイプ診断
                </span>
              </h1>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-2">
                20の質問に答えて、あなたの投資スタイルの
                <br className="hidden md:block" />
                傾向を把握しましょう
              </p>
              <p className="text-gray-500 text-xs">所要時間：約3〜5分</p>
            </div>

            <div className="bg-gray-800/40 rounded-2xl p-5 mb-6 border border-gray-700/40 text-left">
              <h3 className="text-sm font-semibold text-gray-300 mb-3">
                📋 診断の流れ
              </h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  各質問に5段階で直感的に回答
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">
                    2
                  </span>
                  4つの軸であなたの傾向を分析
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-xs font-bold">
                    3
                  </span>
                  16タイプから投資スタイルを判定
                </li>
              </ul>
            </div>

            <div className="bg-gray-800/40 rounded-2xl p-5 mb-8 border border-gray-700/40 text-left">
              <h3 className="text-sm font-semibold text-gray-300 mb-3">
                🧭 4つの診断軸
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="text-rose-400">🔥</span> 攻め ↔ 守り
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-400">📊</span> データ ↔ ビジョン
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-400">🤝</span> 連携 ↔ 独立
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-400">📐</span> 計画 ↔ 柔軟
                </div>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-lg hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 cursor-pointer"
            >
              診断をはじめる
            </button>

            <p className="text-gray-600 text-xs mt-6">
              ※本診断は投資助言ではありません
            </p>
          </div>
        )}

        {/* Quiz Phase */}
        {phase === "quiz" && (
          <div>
            <ProgressBar current={currentIndex + 1} total={total} />
            <QuestionCard
              key={allQuestions[currentIndex].id}
              question={allQuestions[currentIndex]}
              onAnswer={handleAnswer}
              questionNumber={currentIndex + 1}
            />
            {currentIndex > 0 && (
              <button
                onClick={handleBack}
                className="mt-6 text-sm text-gray-500 hover:text-gray-300 transition-colors cursor-pointer flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                前の質問に戻る
              </button>
            )}
          </div>
        )}

        {/* Result Phase */}
        {phase === "result" && typeData && (
          <ResultSections
            typeData={typeData}
            axes={axes}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  );
}
