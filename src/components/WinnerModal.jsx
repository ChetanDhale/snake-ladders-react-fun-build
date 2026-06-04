import { memo, useEffect, useState } from "react";
import { PLAYER_COLORS } from "../constants/gameConfig";

const Confetti = () => {
  const [pieces] = useState(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${2 + Math.random() * 2}s`,
      color: ["#6C5CE7", "#E17055", "#fdcb6e", "#55efc4", "#fd79a8", "#74b9ff"][i % 6],
      size: `${6 + Math.random() * 8}px`,
    }))
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: p.left,
            top: "-10px",
            width: p.size,
            height: p.size,
            background: p.color,
            animation: `fall ${p.duration} ${p.delay} linear infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

const WinnerModal = memo(function WinnerModal({ winner, players, onPlayAgain, onNewGame }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), 100); }, []);

  if (winner === null) return null;
  const winnerPlayer = players[winner];
  const color = PLAYER_COLORS[winner];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)" }}>
      <Confetti />
      <div
        className={`relative z-10 text-center max-w-sm w-full mx-4 rounded-3xl overflow-hidden transition-all duration-500 ${show ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}
        style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          border: `2px solid ${color}66`,
          boxShadow: `0 40px 80px rgba(0,0,0,0.6), 0 0 60px ${color}44`,
        }}
      >
        {/* Top accent */}
        <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }} />

        <div className="p-8">
          <div className="text-6xl mb-4 animate-bounce">🏆</div>
          <h2 className="font-display text-4xl font-bold mb-1"
            style={{
              background: `linear-gradient(135deg, ${color}, #ffffff)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
            Winner!
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white font-body"
              style={{ background: color, boxShadow: `0 0 20px ${color}66` }}>
              {winner + 1}
            </div>
            <span className="font-body font-black text-2xl text-white">{winnerPlayer.name}</span>
          </div>

          <p className="font-body text-white/50 text-sm mb-8">
            Congratulations! You reached tile 100 first! 🎉
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={onPlayAgain}
              className="w-full py-3 rounded-xl font-display text-lg font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${color}, ${color}aa)`,
                boxShadow: `0 6px 20px ${color}44`,
              }}
            >
              🔄 Play Again (same players)
            </button>
            <button
              onClick={onNewGame}
              className="w-full py-3 rounded-xl font-body font-semibold text-sm transition-all duration-200 hover:opacity-80 active:scale-95"
              style={{
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.15)",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              🏠 New Game (change names)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default WinnerModal;
