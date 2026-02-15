"use client";

import { AxisRatio } from "@/lib/mbtiEngine";

const poleColors: Record<string, { bg: string; text: string }> = {
  X: { bg: "bg-rose-500", text: "text-rose-400" },
  G: { bg: "bg-sky-500", text: "text-sky-400" },
  D: { bg: "bg-emerald-500", text: "text-emerald-400" },
  V: { bg: "bg-purple-500", text: "text-purple-400" },
  C: { bg: "bg-amber-500", text: "text-amber-400" },
  S: { bg: "bg-teal-500", text: "text-teal-400" },
  P: { bg: "bg-blue-500", text: "text-blue-400" },
  F: { bg: "bg-orange-500", text: "text-orange-400" },
};

interface AxisBarsProps {
  axes: AxisRatio[];
}

export default function AxisBars({ axes }: AxisBarsProps) {
  return (
    <div className="space-y-6">
      {axes.map((axis) => {
        const leftWins = axis.left.ratio >= axis.right.ratio;
        return (
          <div key={axis.dimension}>
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-bold ${
                    leftWins
                      ? poleColors[axis.left.pole].text
                      : "text-gray-500"
                  }`}
                >
                  {axis.left.label}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-bold ${
                    !leftWins
                      ? poleColors[axis.right.pole].text
                      : "text-gray-500"
                  }`}
                >
                  {axis.right.label}
                </span>
              </div>
            </div>
            <div className="flex h-3 rounded-full overflow-hidden bg-gray-700">
              <div
                className={`${poleColors[axis.left.pole].bg} transition-all duration-700 ease-out`}
                style={{ width: `${axis.left.ratio}%` }}
              />
              <div
                className={`${poleColors[axis.right.pole].bg} transition-all duration-700 ease-out`}
                style={{ width: `${axis.right.ratio}%` }}
              />
            </div>
            <div className="flex justify-between mt-1">
              <span className="text-xs text-gray-500">{axis.left.ratio}%</span>
              <span className="text-xs text-gray-500">
                {axis.right.ratio}%
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
