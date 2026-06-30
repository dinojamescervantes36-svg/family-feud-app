'use client';

import { useEffect, useState } from 'react';
import type { Question } from '@/data/gameData';

type Team = 'A' | 'B';
type Phase = 'pick-control' | 'playing' | 'steal' | 'resolved';
type Resolution = 'won-clean' | 'stolen' | 'kept' | null;

type Props = {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  multiplier: 1 | 2 | 3;
  onBack: () => void;
  teamAName: string;
  teamBName: string;
  /** Called once with the team that should receive points and how many. */
  onAwardPoints: (team: Team, points: number) => void;
};

export default function GameBoard({
  question,
  questionIndex,
  totalQuestions,
  multiplier,
  onBack,
  teamAName,
  teamBName,
  onAwardPoints,
}: Props) {
  const [revealed, setRevealed] = useState<boolean[]>(() => question.answers.map(() => false));
  const [controllingTeam, setControllingTeam] = useState<Team | null>(null);
  const [strikes, setStrikes] = useState(0);
  const [phase, setPhase] = useState<Phase>('pick-control');
  const [resolution, setResolution] = useState<Resolution>(null);

  // Fresh state every time we move to a new question.
  useEffect(() => {
    setRevealed(question.answers.map(() => false));
    setControllingTeam(null);
    setStrikes(0);
    setPhase('pick-control');
    setResolution(null);
  }, [question]);

  const toggleReveal = (i: number) => {
    if (phase === 'resolved') return; // lock the board once points are banked
    setRevealed((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  };

  const revealAll = () => {
    if (phase === 'resolved') return;
    setRevealed(question.answers.map(() => true));
  };

  const roundPoints = question.answers.reduce((sum, a, i) => sum + (revealed[i] ? a.points : 0), 0);
  const roundTotal = roundPoints * multiplier;

  // Split into two columns, 4 rows max each (matches the 8-slot reference board)
  const rows = 4;
  const left = question.answers.slice(0, rows);
  const right = question.answers.slice(rows, rows * 2);

  const teamName = (t: Team) => (t === 'A' ? teamAName : teamBName);
  const otherTeam = (t: Team): Team => (t === 'A' ? 'B' : 'A');

  const startControl = (t: Team) => {
    setControllingTeam(t);
    setPhase('playing');
  };

  const addStrike = () => {
    setStrikes((s) => {
      const next = Math.min(3, s + 1);
      if (next === 3) setPhase('steal');
      return next;
    });
  };

  const removeStrike = () => setStrikes((s) => Math.max(0, s - 1));

  // Controlling team cleared the board (or host calls it) without 3 strikes — bank it automatically.
  const awardClean = () => {
    if (!controllingTeam) return;
    onAwardPoints(controllingTeam, roundTotal);
    setResolution('won-clean');
    setPhase('resolved');
  };

  // Resolve the steal attempt — points automatically go to the right team.
  const resolveSteal = (success: boolean) => {
    if (!controllingTeam) return;
    if (success) {
      onAwardPoints(otherTeam(controllingTeam), roundTotal);
      setResolution('stolen');
    } else {
      onAwardPoints(controllingTeam, roundTotal);
      setResolution('kept');
    }
    setPhase('resolved');
  };

  const resetRoundControls = () => {
    setRevealed(question.answers.map(() => false));
    setControllingTeam(null);
    setStrikes(0);
    setPhase('pick-control');
    setResolution(null);
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onBack}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold transition"
        >
          ← Back to set
        </button>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <span className="px-3 py-1 rounded-full bg-feud-gold text-feud-navy">
            Question {questionIndex + 1} / {totalQuestions}
          </span>
          <span className="px-3 py-1 rounded-full bg-feud-ember text-white">×{multiplier} points</span>
          <span className="uppercase tracking-wide text-feud-gold">{question.theme}</span>
        </div>
      </div>

      {/* Step 1: who won the Face-Off / is in control this round */}
      {phase === 'pick-control' && (
        <div className="mb-5 rounded-xl bg-feud-navy/70 border-2 border-feud-gold/50 p-4 text-center">
          <p className="font-display text-lg text-feud-gold mb-3">
            Who won the Face-Off and is in control?
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => startControl('A')}
              className="px-5 py-2 rounded-lg bg-feud-ember hover:bg-orange-500 font-bold"
            >
              {teamAName}
            </button>
            <button
              onClick={() => startControl('B')}
              className="px-5 py-2 rounded-lg bg-feud-ember hover:bg-orange-500 font-bold"
            >
              {teamBName}
            </button>
          </div>
        </div>
      )}

      {/* Marquee dotted-light frame, matching the classic Feud board look */}
      <div className="marquee-frame">
        <div className="marquee-inner">
          {/* Question banner */}
          <div className="flex justify-center mb-5">
            <div className="bg-feud-gold text-feud-navy font-display font-extrabold text-center rounded-xl px-8 py-4 border-[3px] border-white/80 shadow-md uppercase tracking-wide leading-snug max-w-xl">
              {question.question}
            </div>
          </div>

          {/* Answer board */}
          <div className="bg-feud-navy border-4 border-feud-gold rounded-2xl p-4 md:p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-3">
                {Array.from({ length: rows }).map((_, i) =>
                  left[i] ? (
                    <AnswerTile
                      key={left[i].rank}
                      answer={left[i]}
                      revealed={revealed[i]}
                      multiplier={multiplier}
                      onClick={() => toggleReveal(i)}
                    />
                  ) : (
                    <EmptyTile key={`el-${i}`} />
                  )
                )}
              </div>
              <div className="space-y-3">
                {Array.from({ length: rows }).map((_, i) => {
                  const idx = rows + i;
                  return right[i] ? (
                    <AnswerTile
                      key={right[i].rank}
                      answer={right[i]}
                      revealed={revealed[idx]}
                      multiplier={multiplier}
                      onClick={() => toggleReveal(idx)}
                    />
                  ) : (
                    <EmptyTile key={`er-${i}`} />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between mt-6 gap-4">
        <div className="font-display text-xl md:text-2xl text-feud-gold">
          Round total: <span className="text-white">{roundTotal} pts</span>
          <span className="text-white/50 text-sm ml-2">
            (raw {roundPoints} × {multiplier})
          </span>
        </div>
        <button
          onClick={revealAll}
          className="px-4 py-2 rounded-lg bg-feud-ember hover:bg-orange-500 text-sm font-bold transition"
        >
          Reveal all
        </button>
      </div>

      {/* Step 2 onward: strikes + automatic point routing, once a team is in control */}
      {controllingTeam && (
        <div className="mt-6 rounded-xl bg-feud-navy/70 border-2 border-feud-ember/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-display font-semibold">{teamName(controllingTeam)} Strikes</span>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`strike-x w-8 h-8 flex items-center justify-center rounded font-extrabold text-lg ${
                      i < strikes ? 'bg-red-600 text-white' : 'bg-white/10 text-white/20'
                    }`}
                  >
                    ✕
                  </span>
                ))}
              </div>
              {phase === 'playing' && (
                <div className="flex gap-1 ml-1">
                  <button
                    onClick={addStrike}
                    className="w-7 h-7 rounded bg-feud-ember hover:bg-orange-500 font-bold"
                  >
                    +
                  </button>
                  <button
                    onClick={removeStrike}
                    className="w-7 h-7 rounded bg-white/10 hover:bg-white/20 font-bold"
                  >
                    −
                  </button>
                </div>
              )}
            </div>

            {phase === 'playing' && (
              <button
                onClick={awardClean}
                disabled={roundTotal === 0}
                className="px-4 py-2 rounded-lg bg-feud-gold text-feud-navy font-bold text-sm hover:brightness-95 disabled:opacity-40"
              >
                ✅ Board cleared — bank {roundTotal} pts for {teamName(controllingTeam)}
              </button>
            )}
          </div>

          {/* Steal phase — appears automatically at 3 strikes */}
          {phase === 'steal' && (
            <div className="mt-4 rounded-lg bg-feud-royal/70 border-2 border-feud-gold p-4 text-center space-y-3">
              <p className="font-display text-feud-gold">
                3 strikes! {teamName(otherTeam(controllingTeam))} gets one shot to steal {roundTotal}{' '}
                pts.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button
                  onClick={() => resolveSteal(true)}
                  className="px-4 py-2 rounded-lg bg-feud-gold text-feud-navy font-bold text-sm"
                >
                  ✅ Correct steal — award {teamName(otherTeam(controllingTeam))} {roundTotal} pts
                </button>
                <button
                  onClick={() => resolveSteal(false)}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 font-bold text-sm"
                >
                  ❌ Missed — {teamName(controllingTeam)} keeps {roundTotal} pts
                </button>
              </div>
            </div>
          )}

          {/* Resolved — points have already been added to the scoreboard */}
          {phase === 'resolved' && (
            <div className="mt-4 rounded-lg bg-feud-navy/80 border-2 border-feud-gold/50 p-4 text-center space-y-2">
              <p className="font-display text-feud-gold">
                {resolution === 'won-clean' &&
                  `${teamName(controllingTeam)} banked ${roundTotal} pts.`}
                {resolution === 'stolen' &&
                  `${teamName(otherTeam(controllingTeam))} stole ${roundTotal} pts!`}
                {resolution === 'kept' &&
                  `Steal missed — ${teamName(controllingTeam)} keeps ${roundTotal} pts.`}
              </p>
              <button
                onClick={resetRoundControls}
                className="text-xs underline text-white/60 hover:text-white"
              >
                Made a mistake? Reset this round's controls (won't undo banked points)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AnswerTile({
  answer,
  revealed,
  multiplier,
  onClick,
}: {
  answer: { text: string; points: number };
  revealed: boolean;
  multiplier: number;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-lg overflow-hidden border-2 border-white/70 transition-transform active:scale-[0.99]"
    >
      <div
        className={`flex items-center justify-between font-display font-extrabold text-base md:text-lg px-4 py-3 transition-colors duration-300 ${
          revealed
            ? 'bg-gradient-to-b from-[#1f3fb0] to-[#142a7a] text-white'
            : 'bg-gradient-to-b from-[#16307a] to-[#0d1d52] text-white/30'
        }`}
        style={{ minHeight: '52px' }}
      >
        <span className="uppercase tracking-wide">{revealed ? answer.text : ''}</span>
        {revealed && (
          <span className="bg-white text-feud-navy rounded px-3 py-1 ml-3 shrink-0">
            {answer.points * multiplier}
          </span>
        )}
      </div>
    </button>
  );
}

function EmptyTile() {
  return (
    <div
      className="w-full rounded-lg border-2 border-white/70 bg-gradient-to-b from-[#16307a] to-[#0d1d52]"
      style={{ minHeight: '52px' }}
    />
  );
}