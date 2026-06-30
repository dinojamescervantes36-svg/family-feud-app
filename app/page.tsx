'use client';

import { useState } from 'react';
import { gameSets } from '@/data/gameData';
import GameBoard from '@/components/GameBoard';
import FastMoney from '@/components/FastMoney';
import HostMaterials from '@/components/HostMaterials';
import Scoreboard from '@/components/Scoreboard';

type View = 'menu' | 'rules' | 'play' | 'fastmoney' | 'host';
type Team = 'A' | 'B';

export default function Page() {
  const [setIndex, setSetIndex] = useState(0);
  const [view, setView] = useState<View>('menu');
  const [qIndex, setQIndex] = useState(0);

  // Shared scoreboard state — customizable team names + live scores.
  const [nameA, setNameA] = useState('Team A');
  const [nameB, setNameB] = useState('Team B');
  const [scoreA, setScoreA] = useState(0);
  const [scoreB, setScoreB] = useState(0);

  const activeSet = gameSets[setIndex];

  const round = qIndex < 4 ? 1 : qIndex < 8 ? 2 : 3;
  const multiplier = (round === 1 ? 1 : round === 2 ? 2 : 3) as 1 | 2 | 3;

  // Single entry point GameBoard calls to route points to the right team.
  const awardPoints = (team: Team, points: number) => {
    if (team === 'A') setScoreA((s) => s + points);
    else setScoreB((s) => s + points);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <Header />

      <nav className="flex flex-wrap justify-center gap-2 mb-8">
        {gameSets.map((s, i) => (
          <button
            key={s.id}
            onClick={() => {
              setSetIndex(i);
              setQIndex(0);
              setView('menu');
            }}
            className={`px-4 py-2 rounded-full font-display font-semibold text-sm transition border-2 ${
              setIndex === i
                ? 'bg-feud-gold text-feud-navy border-feud-gold'
                : 'bg-transparent text-white/70 border-white/20 hover:border-feud-gold'
            }`}
          >
            {s.title}
          </button>
        ))}
      </nav>

      <div className="text-center mb-8">
        <h2 className="font-display text-3xl text-feud-gold">{activeSet.title}</h2>
        <p className="text-white/60">{activeSet.subtitle}</p>
      </div>

      {view === 'menu' && (
        <MenuView
          onPlay={() => {
            setQIndex(0);
            setView('play');
          }}
          onFastMoney={() => setView('fastmoney')}
          onHost={() => setView('host')}
          onRules={() => setView('rules')}
        />
      )}

      {view === 'rules' && <RulesView onBack={() => setView('menu')} />}

      {view === 'play' && (
        <div className="space-y-8">
          <Scoreboard
            nameA={nameA}
            setNameA={setNameA}
            scoreA={scoreA}
            setScoreA={setScoreA}
            nameB={nameB}
            setNameB={setNameB}
            scoreB={scoreB}
            setScoreB={setScoreB}
          />
          <GameBoard
            question={activeSet.questions[qIndex]}
            questionIndex={qIndex}
            totalQuestions={activeSet.questions.length}
            multiplier={multiplier}
            onBack={() => setView('menu')}
            teamAName={nameA}
            teamBName={nameB}
            onAwardPoints={awardPoints}
          />
          <div className="flex justify-between">
            <button
              disabled={qIndex === 0}
              onClick={() => setQIndex((i) => Math.max(0, i - 1))}
              className="px-5 py-2 rounded-lg bg-white/10 disabled:opacity-30 hover:bg-white/20 font-bold"
            >
              ← Previous
            </button>
            <button
              disabled={qIndex === activeSet.questions.length - 1}
              onClick={() => setQIndex((i) => Math.min(activeSet.questions.length - 1, i + 1))}
              className="px-5 py-2 rounded-lg bg-feud-ember disabled:opacity-30 hover:bg-orange-500 font-bold"
            >
              Next Question →
            </button>
          </div>
        </div>
      )}

      {view === 'fastmoney' && (
        <div className="space-y-6">
          <BackBtn onBack={() => setView('menu')} />
          <FastMoney questions={activeSet.fastMoney} />
        </div>
      )}

      {view === 'host' && (
        <div className="space-y-6">
          <BackBtn onBack={() => setView('menu')} />
          <HostMaterials set={activeSet} />
        </div>
      )}

      <Footer />
    </main>
  );
}

function Header() {
  return (
    <div className="text-center mb-6">
      <h1 className="font-display text-4xl md:text-6xl font-extrabold text-feud-gold drop-shadow">
        TEAM FEUD
      </h1>
      <p className="text-white/70 mt-2">A company team-building Family Feud generator — 3 full game sets, Fast Money, and host scripts.</p>
    </div>
  );
}

function MenuView({
  onPlay,
  onFastMoney,
  onHost,
  onRules,
}: {
  onPlay: () => void;
  onFastMoney: () => void;
  onHost: () => void;
  onRules: () => void;
}) {
  const items = [
    { label: '▶️ Play Main Rounds', desc: '10 Face-Off questions, point multipliers, strikes & steals', action: onPlay },
    { label: '💰 Fast Money Round', desc: '5 bonus questions for the winning team', action: onFastMoney },
    { label: '🎤 Host Materials', desc: 'Icebreaker, closing remarks, notes, prizes, tie-breaker', action: onHost },
    { label: '📜 Official Rules', desc: 'Face-Off, Main Round, Steals & Fast Money rules', action: onRules },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {items.map((it) => (
        <button
          key={it.label}
          onClick={it.action}
          className="text-left rounded-2xl bg-feud-royal border-2 border-feud-gold/40 hover:border-feud-gold p-6 transition"
        >
          <div className="font-display text-xl text-feud-gold mb-1">{it.label}</div>
          <div className="text-white/70 text-sm">{it.desc}</div>
        </button>
      ))}
    </div>
  );
}

function BackBtn({ onBack }: { onBack: () => void }) {
  return (
    <button onClick={onBack} className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold">
      ← Back to menu
    </button>
  );
}

function RulesView({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-6">
      <BackBtn onBack={onBack} />
      <div className="rounded-2xl bg-feud-royal border-2 border-feud-gold/40 p-6 space-y-5 text-white/85 leading-relaxed">
        <RuleBlock title="Overview">
          Two teams compete to guess the most popular survey answers. The game has three parts:
          Face-Off, Main Rounds, and the Fast Money Bonus Round. First team to reach{' '}
          <b className="text-feud-gold">300 points</b> wins and advances to Fast Money.
        </RuleBlock>
        <RuleBlock title="Face-Off">
          One rep from each team buzzes in first. Whoever gives the higher-ranked answer on the
          board chooses to <b>Play</b> or <b>Pass</b> the question to the other team.
        </RuleBlock>
        <RuleBlock title="Main Round & Strikes">
          The controlling team guesses remaining answers one player at a time, no team
          discussion. A wrong or unlisted answer earns a strike — three strikes ends their turn.
        </RuleBlock>
        <RuleBlock title="The Steal">
          After 3 strikes, the other team huddles and gives ONE answer. If it's on the board, they
          steal all points for the round. If not, the original team keeps the points.
        </RuleBlock>
        <RuleBlock title="Point Multipliers">
          Round 1 = normal points. Round 2 = double points (×2). Final round = triple points (×3).
        </RuleBlock>
        <RuleBlock title="Fast Money">
          The winning team picks two players. Player 1 has 20 seconds for 5 questions; Player 2
          has 25 seconds and can't repeat Player 1's answers. A combined score of{' '}
          <b className="text-feud-gold">200+ points</b> wins the Grand Prize.
        </RuleBlock>
      </div>
    </div>
  );
}

function RuleBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-display text-lg text-feud-gold mb-1">{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function Footer() {
  return (
    <div className="text-center text-white/40 text-sm mt-16 pb-4">
      Built for company team-building events. Mix departments per team for maximum chaos and bonding.
    </div>
  );
}