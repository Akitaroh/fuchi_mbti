// ── 4軸定義 ──
// X/G: 攻め(eXpand) vs 守り(Guard)
// D/V: データ(Data) vs ビジョン(Vision)
// C/S: 連携(Connect) vs 独立(Solo)
// P/F: 計画(Plan) vs 柔軟(Flex)

export type Dimension = "XG" | "DV" | "CS" | "PF";
export type Pole = "X" | "G" | "D" | "V" | "C" | "S" | "P" | "F";

export interface Scores {
  X: number;
  G: number;
  D: number;
  V: number;
  C: number;
  S: number;
  P: number;
  F: number;
}

export interface Question {
  id: string;
  dimension: Dimension;
  statement: string;
  agreeEnd: Pole;
  disagreeEnd: Pole;
}

export interface TypeDefinition {
  code: string;
  title: string;
  emoji: string;
  summary: string;
  strengths: string[];
  pitfalls: string[];
  style: string[];
  steps: string[];
  notes: string;
}

export interface AxisRatio {
  dimension: Dimension;
  left: { pole: Pole; label: string; ratio: number; score: number };
  right: { pole: Pole; label: string; ratio: number; score: number };
}

// 5段階リッカート尺度のスコア値
// 2: 強くそう思う, 1: ややそう思う, 0: どちらでもない, -1: あまりそう思わない, -2: まったくそう思わない
export type LikertValue = 2 | 1 | 0 | -1 | -2;

export function initialScores(): Scores {
  return { X: 0, G: 0, D: 0, V: 0, C: 0, S: 0, P: 0, F: 0 };
}

export function applyLikertAnswer(
  scores: Scores,
  question: Question,
  value: LikertValue
): Scores {
  const newScores = { ...scores };
  if (value > 0) {
    newScores[question.agreeEnd] += value;
  } else if (value < 0) {
    newScores[question.disagreeEnd] += Math.abs(value);
  }
  // value === 0 は加点なし
  return newScores;
}

export function undoLikertAnswer(
  scores: Scores,
  question: Question,
  value: LikertValue
): Scores {
  const newScores = { ...scores };
  if (value > 0) {
    newScores[question.agreeEnd] -= value;
  } else if (value < 0) {
    newScores[question.disagreeEnd] -= Math.abs(value);
  }
  return newScores;
}

export function computeType(scores: Scores): string {
  // 同点時は G, D, S, P を優先（守り・データ・独立・計画）
  const xg = scores.X > scores.G ? "X" : "G";
  const dv = scores.D > scores.V ? "D" : "V";
  const cs = scores.C > scores.S ? "C" : "S";
  const pf = scores.P > scores.F ? "P" : "F";
  return `${xg}${dv}${cs}${pf}`;
}

const axisLabels: Record<Pole, string> = {
  X: "攻め",
  G: "守り",
  D: "データ",
  V: "ビジョン",
  C: "連携",
  S: "独立",
  P: "計画",
  F: "柔軟",
};

export function computeAxisRatios(scores: Scores): AxisRatio[] {
  const axes: { dimension: Dimension; left: Pole; right: Pole }[] = [
    { dimension: "XG", left: "X", right: "G" },
    { dimension: "DV", left: "D", right: "V" },
    { dimension: "CS", left: "C", right: "S" },
    { dimension: "PF", left: "P", right: "F" },
  ];

  return axes.map(({ dimension, left, right }) => {
    const leftScore = scores[left];
    const rightScore = scores[right];
    const total = leftScore + rightScore;
    const leftRatio = total === 0 ? 50 : Math.round((leftScore / total) * 100);
    const rightRatio = 100 - leftRatio;
    return {
      dimension,
      left: { pole: left, label: axisLabels[left], ratio: leftRatio, score: leftScore },
      right: { pole: right, label: axisLabels[right], ratio: rightRatio, score: rightScore },
    };
  });
}
