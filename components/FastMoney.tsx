'use client';

import { useState } from 'react';
import type { FastMoneyQ } from '@/data/gameData';

type RowState = { answer: string; points: number; wrong: boolean };

const emptyRows = (n: number): RowState[] =>
  Array.from({ length: n }, () => ({ answer: '', points: 0, wrong: false }));

export default function FastMoney({ questions }: { questions: FastMoneyQ[] }) {
  const [showRef, setShowRef] = useState(false);
  const [p1, setP1] = useState<RowState[]>(emptyRows(questions.length));
  const [p2, setP2] = useState<RowState[]>(emptyRows(questions.length));

  const total = (rows: RowState[]) => rows.reduce((s, r) => s + (r.wrong ? 0 : r.points), 0);
  const totalP1 = total(p1);
  const totalP2 = total(p2);
  const combined = totalP1 + totalP2;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="font-display text-3xl text-feud-gold mb-1">💰 Fast Money Round</h2>
        <p className="text-white/70">
          Player 1: 20 seconds. Player 2: 25 seconds (no repeating Player 1's answers). Type each
          answer as it's given, then enter or strike the points. Combined 200+ wins the Grand Prize.
        </p>
        <button
          onClick={() => setShowRef((s) => !s)}
          className="mt-3 text-xs font-bold px-3 py-1 rounded-full bg-feud-ember hover:bg-orange-500"
        >
          {showRef ? 'Hide host reference answers' : 'Show host reference answers'}
        </button>
      </div>

      {showRef && (
        <div className="rounded-xl bg-feud-navy/60 border border-feud-gold/40 p-4 space-y-4">
          {questions.map((q, qi) => (
            <div key={qi}>
              <div className="font-display font-semibold text-feud-gold mb-1">
                {qi + 1}. {q.question}
              </div>
              <ul className="grid sm:grid-cols-2 gap-1 text-sm text-white/80">
                {q.answers.map((a) => (
                  <li key={a.rank} className="flex justify-between border-b border-white/10 py-1">
                    <span>
                      {a.rank}. {a.text}
                    </span>
                    <span className="font-bold text-feud-gold">{a.points}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <PlayerBoard
          label="Player 1"
          questions={questions}
          rows={p1}
          setRows={setP1}
          score={totalP1}
        />
        <PlayerBoard
          label="Player 2"
          questions={questions}
          rows={p2}
          setRows={setP2}
          score={totalP2}
          otherAnswers={p1.map((r) => r.answer)}
        />
      </div>

      <div className="grid sm:grid-cols-3 gap-4 text-center">
        <Stat label="Player 1 Total" value={totalP1} />
        <Stat label="Player 2 Total" value={totalP2} />
        <Stat label="Combined Total" value={combined} highlight={combined >= 200} />
      </div>

      <p className="text-center font-display text-xl">
        {combined >= 200 ? (
          <span className="text-feud-gold">🎉 200+! GRAND PRIZE WON! 🎉</span>
        ) : (
          <span className="text-white/60">Need {200 - combined} more points for the Grand Prize.</span>
        )}
      </p>
    </div>
  );
}

function PlayerBoard({
  label,
  questions,
  rows,
  setRows,
  score,
  otherAnswers,
}: {
  label: string;
  questions: FastMoneyQ[];
  rows: RowState[];
  setRows: (fn: (prev: RowState[]) => RowState[]) => void;
  score: number;
  otherAnswers?: string[];
}) {
  const update = (i: number, patch: Partial<RowState>) => {
    setRows((prev) => {
      const next = [...prev];
      next[i] = { ...next[i], ...patch };
      return next;
    });
  };

  const isRepeat = (i: number) =>
    !!otherAnswers &&
    rows[i].answer.trim().length > 0 &&
    otherAnswers.some(
      (a) => a.trim().length > 0 && a.trim().toLowerCase() === rows[i].answer.trim().toLowerCase()
    );

  return (
    <div className="fm-oval-frame">
      <div className="flex justify-center mb-4">
        <div className="fm-score-pill">{score}</div>
      </div>
      <div className="text-center font-display font-bold text-feud-gold mb-3 uppercase tracking-wide text-sm">
        {label}
      </div>
      <div className="fm-board">
        {rows.map((row, i) => (
          <div className="fm-row" key={i}>
            <span className="text-white/40 text-xs font-bold w-5 shrink-0">{i + 1}</span>
            <input
              value={row.answer}
              onChange={(e) => update(i, { answer: e.target.value })}
              placeholder={`Type ${label.toLowerCase()}'s answer…`}
              className={`fm-answer-input ${isRepeat(i) ? 'text-red-400' : ''}`}
            />
            {row.wrong ? (
              <button
                onClick={() => update(i, { wrong: false })}
                className="fm-strike-box"
                title="Marked wrong / repeated — click to undo"
              />
            ) : (
              <input
                type="number"
                min={0}
                max={50}
                value={row.points}
                onChange={(e) =>
                  update(i, { points: Math.max(0, Math.min(50, Number(e.target.value) || 0)) })
                }
                className="fm-points-box"
              />
            )}
            <button
              onClick={() => update(i, { wrong: !row.wrong, points: row.wrong ? row.points : 0 })}
              className="text-[10px] font-bold px-2 py-1 rounded bg-white/10 hover:bg-white/20 shrink-0"
            >
              {row.wrong ? 'Undo' : 'Strike'}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1">
        {questions.map((q, i) => (
          <div key={i} className="text-[11px] text-white/50 truncate">
            {i + 1}. {q.question}
          </div>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div
      className={`rounded-xl p-4 border-2 ${
        highlight ? 'bg-feud-gold text-feud-navy border-feud-gold' : 'bg-feud-navy/60 border-feud-gold/40'
      }`}
    >
      <div className="text-xs uppercase tracking-wide opacity-70">{label}</div>
      <div className="font-display text-3xl font-extrabold">{value}</div>
    </div>
  );
}
