import type { GameSet } from '@/data/gameData';

export default function HostMaterials({ set }: { set: GameSet }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card title="🎤 Icebreaker Script">
        <p className="text-white/85 leading-relaxed">{set.icebreaker}</p>
      </Card>
      <Card title="👋 Closing Remarks">
        <p className="text-white/85 leading-relaxed">{set.closing}</p>
      </Card>
      <Card title="📝 Host Notes">
        <ul className="list-disc list-inside space-y-2 text-white/85">
          {set.hostNotes.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </Card>
      <Card title="🎁 Suggested Prizes">
        <ul className="list-disc list-inside space-y-2 text-white/85">
          {set.prizes.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </Card>
      <Card title="⚖️ Tie-Breaker Question" className="md:col-span-2">
        <p className="text-white/85">{set.tieBreaker}</p>
      </Card>
    </div>
  );
}

function Card({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl bg-feud-royal border-2 border-feud-gold/50 p-5 ${className}`}>
      <h3 className="font-display text-xl text-feud-gold mb-3">{title}</h3>
      {children}
    </div>
  );
}
