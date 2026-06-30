'use client';

export default function Scoreboard({
  nameA,
  setNameA,
  scoreA,
  setScoreA,
  nameB,
  setNameB,
  scoreB,
  setScoreB,
}: {
  nameA: string;
  setNameA: (v: string) => void;
  scoreA: number;
  setScoreA: (fn: (n: number) => number) => void;
  nameB: string;
  setNameB: (v: string) => void;
  scoreB: number;
  setScoreB: (fn: (n: number) => number) => void;
}) {
  const resetMatch = () => {
    setScoreA(() => 0);
    setScoreB(() => 0);
  };

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-4">
        <TeamPanel name={nameA} setName={setNameA} score={scoreA} setScore={setScoreA} winning={scoreA >= 300} />
        <TeamPanel name={nameB} setName={setNameB} score={scoreB} setScore={setScoreB} winning={scoreB >= 300} />
      </div>
      <div className="text-center">
        <button
          onClick={resetMatch}
          className="text-xs text-white/40 hover:text-white/70 underline"
        >
          Reset both scores to 0
        </button>
      </div>
    </div>
  );
}

function TeamPanel({
  name,
  setName,
  score,
  setScore,
  winning,
}: {
  name: string;
  setName: (v: string) => void;
  score: number;
  setScore: (fn: (n: number) => number) => void;
  winning: boolean;
}) {
  return (
    <div
      className={`rounded-2xl p-4 border-2 transition-colors ${
        winning ? 'bg-feud-gold border-feud-gold text-feud-navy' : 'bg-feud-royal border-feud-gold/40'
      }`}
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Team name"
        className={`w-full bg-transparent font-display font-bold text-center mb-2 outline-none ${
          winning ? 'text-feud-navy placeholder:text-feud-navy/50' : 'text-feud-gold placeholder:text-feud-gold/40'
        }`}
      />
      <div className="font-display text-4xl font-extrabold text-center mb-3">{score}</div>
      {winning && <div className="text-center font-bold text-sm mb-2">🏆 300+ Reached!</div>}
      <div className="flex items-center justify-center gap-2">
        {[10, 25, 50].map((v) => (
          <button
            key={v}
            onClick={() => setScore((n) => n + v)}
            className="px-3 py-1 rounded-lg bg-feud-ember hover:bg-orange-500 font-bold text-sm text-white"
          >
            +{v}
          </button>
        ))}
        <button
          onClick={() => setScore(() => 0)}
          className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 font-bold text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );
}