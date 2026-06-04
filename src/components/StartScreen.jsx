import { useState } from "react";

export default function StartScreen({ onStart }) {
  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!player1.trim()) e.player1 = "Enter Player 1 name";
    if (!player2.trim()) e.player2 = "Enter Player 2 name";
    if (player1.trim() && player2.trim() && player1.trim().toLowerCase() === player2.trim().toLowerCase()) {
      e.player2 = "Names must be different";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onStart(player1.trim(), player2.trim());
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}>

      {/* Animated background dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: `${Math.random() * 60 + 20}px`,
              height: `${Math.random() * 60 + 20}px`,
              background: i % 2 === 0 ? "#6C5CE7" : "#E17055",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `tokenBounce ${2 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md mx-4 animate-fadeIn">
        <div className="rounded-3xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.05)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5)",
          }}>

          {/* Header */}
          <div className="relative px-8 pt-10 pb-6 text-center"
            style={{ background: "linear-gradient(180deg, rgba(108,92,231,0.3) 0%, transparent 100%)" }}>
            <div className="text-7xl mb-3">🐍🪜</div>
            <h1 className="font-display text-5xl font-bold mb-1"
              style={{
                background: "linear-gradient(135deg, #a29bfe, #fd79a8, #fdcb6e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
              Snake &amp; Ladders
            </h1>
            <p className="text-white/50 font-body text-sm">The Classic Board Game</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-8 pt-4 space-y-5">
            {/* Player 1 */}
            <div>
              <label className="block text-sm font-bold mb-2 font-body"
                style={{ color: "#a29bfe" }}>
                🔵 Player 1
              </label>
              <input
                type="text"
                value={player1}
                onChange={(e) => { setPlayer1(e.target.value); setErrors(p => ({ ...p, player1: "" })); }}
                placeholder="Enter name..."
                maxLength={20}
                className="w-full px-4 py-3 rounded-xl font-body font-semibold text-white placeholder-white/30 outline-none transition-all duration-200"
                style={{
                  background: "rgba(108,92,231,0.15)",
                  border: errors.player1 ? "2px solid #e17055" : "2px solid rgba(108,92,231,0.3)",
                  fontSize: "1rem",
                }}
                onFocus={e => e.target.style.border = "2px solid #6C5CE7"}
                onBlur={e => e.target.style.border = errors.player1 ? "2px solid #e17055" : "2px solid rgba(108,92,231,0.3)"}
              />
              {errors.player1 && (
                <p className="text-xs mt-1 font-body" style={{ color: "#e17055" }}>⚠ {errors.player1}</p>
              )}
            </div>

            {/* VS divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
              <span className="font-display text-2xl" style={{ color: "#fdcb6e" }}>VS</span>
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />
            </div>

            {/* Player 2 */}
            <div>
              <label className="block text-sm font-bold mb-2 font-body"
                style={{ color: "#fd79a8" }}>
                🔴 Player 2
              </label>
              <input
                type="text"
                value={player2}
                onChange={(e) => { setPlayer2(e.target.value); setErrors(p => ({ ...p, player2: "" })); }}
                placeholder="Enter name..."
                maxLength={20}
                className="w-full px-4 py-3 rounded-xl font-body font-semibold text-white placeholder-white/30 outline-none transition-all duration-200"
                style={{
                  background: "rgba(225,112,85,0.15)",
                  border: errors.player2 ? "2px solid #e17055" : "2px solid rgba(225,112,85,0.3)",
                  fontSize: "1rem",
                }}
                onFocus={e => e.target.style.border = "2px solid #E17055"}
                onBlur={e => e.target.style.border = errors.player2 ? "2px solid #e17055" : "2px solid rgba(225,112,85,0.3)"}
              />
              {errors.player2 && (
                <p className="text-xs mt-1 font-body" style={{ color: "#e17055" }}>⚠ {errors.player2}</p>
              )}
            </div>

            {/* Start Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-display text-2xl font-bold text-white transition-all duration-200 mt-2 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #6C5CE7, #a29bfe)",
                boxShadow: "0 8px 25px rgba(108,92,231,0.4)",
              }}
              onMouseEnter={e => e.target.style.transform = "translateY(-2px)"}
              onMouseLeave={e => e.target.style.transform = "translateY(0)"}
            >
              🎲 Start Game!
            </button>
          </form>
        </div>

        {/* Rules hint */}
        <p className="text-center text-white/30 text-xs font-body mt-4">
          Reach tile 100 to win • Snakes send you down • Ladders take you up
        </p>
      </div>
    </div>
  );
}
