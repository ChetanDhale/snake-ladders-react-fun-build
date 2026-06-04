import { memo } from "react";
import { PLAYER_COLORS } from "../constants/gameConfig";
import Dice from "./Dice";

const GameStatusPanel = memo(function GameStatusPanel({
  players,
  currentTurn,
  diceValue,
  isRolling,
  isMoving,
  lastEvent,
  eventMessage,
  moveHistory,
  onRoll,
  onReset,
  gameOver,
}) {
  const canRoll = !isRolling && !isMoving && !gameOver;

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Players */}
      <div className="flex flex-col gap-2">
        {players.map((player, idx) => (
          <div
            key={idx}
            className="rounded-2xl p-3 transition-all duration-300"
            style={{
              background: currentTurn === idx
                ? `linear-gradient(135deg, ${PLAYER_COLORS[idx]}33, ${PLAYER_COLORS[idx]}15)`
                : "rgba(255,255,255,0.05)",
              border: currentTurn === idx
                ? `2px solid ${PLAYER_COLORS[idx]}88`
                : "2px solid rgba(255,255,255,0.08)",
              boxShadow: currentTurn === idx && !gameOver
                ? `0 0 20px ${PLAYER_COLORS[idx]}33`
                : "none",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-sm font-body"
                  style={{ background: PLAYER_COLORS[idx] }}>
                  {idx + 1}
                </div>
                <div>
                  <div className="font-body font-bold text-white text-sm truncate max-w-24">{player.name}</div>
                  <div className="font-body text-xs" style={{ color: PLAYER_COLORS[idx] + "cc" }}>
                    Tile {player.position || "Start"}
                  </div>
                </div>
              </div>
              <div className="text-right">
                {currentTurn === idx && !gameOver && (
                  <span className="text-xs font-body font-bold px-2 py-0.5 rounded-full text-white animate-pulse"
                    style={{ background: PLAYER_COLORS[idx] }}>
                    YOUR TURN
                  </span>
                )}
                {/* Progress bar */}
                <div className="mt-1 w-20 h-1.5 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.1)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${player.position}%`,
                      background: PLAYER_COLORS[idx],
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dice + Roll */}
      <div className="rounded-2xl p-4 flex flex-col items-center gap-3"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}>
        <Dice
          value={diceValue}
          isRolling={isRolling}
          onRoll={onRoll}
          disabled={!canRoll}
        />
        <button
          onClick={canRoll ? onRoll : undefined}
          disabled={!canRoll}
          className="w-full py-3 rounded-xl font-display text-lg font-bold text-white transition-all duration-200 active:scale-95"
          style={{
            background: canRoll
              ? `linear-gradient(135deg, ${PLAYER_COLORS[currentTurn]}, ${PLAYER_COLORS[currentTurn]}aa)`
              : "rgba(255,255,255,0.1)",
            boxShadow: canRoll ? `0 6px 20px ${PLAYER_COLORS[currentTurn]}44` : "none",
            cursor: canRoll ? "pointer" : "not-allowed",
            opacity: canRoll ? 1 : 0.5,
          }}
        >
          {isRolling ? "🎲 Rolling..." : isMoving ? "Moving..." : "🎲 Roll Dice"}
        </button>
      </div>

      {/* Event message */}
      {eventMessage && (
        <div
          className="rounded-xl p-3 text-sm font-body font-semibold text-center animate-slideUp"
          style={{
            background: lastEvent === "snake"
              ? "rgba(239,68,68,0.15)"
              : lastEvent === "ladder"
                ? "rgba(34,197,94,0.15)"
                : "rgba(255,255,255,0.05)",
            border: lastEvent === "snake"
              ? "1px solid rgba(239,68,68,0.3)"
              : lastEvent === "ladder"
                ? "1px solid rgba(34,197,94,0.3)"
                : "1px solid rgba(255,255,255,0.1)",
            color: lastEvent === "snake" ? "#fca5a5" : lastEvent === "ladder" ? "#86efac" : "#d1d5db",
          }}
        >
          {eventMessage}
        </div>
      )}

      {/* Move history */}
      {moveHistory.length > 0 && (
        <div className="rounded-2xl p-3"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}>
          <h3 className="text-xs font-body font-bold text-white/40 uppercase tracking-wider mb-2">Move History</h3>
          <div className="space-y-1.5 max-h-32 overflow-y-auto">
            {moveHistory.map((m, i) => (
              <div key={i} className="flex items-center gap-2 text-xs font-body"
                style={{ color: i === 0 ? PLAYER_COLORS[m.player] + "ee" : "rgba(255,255,255,0.35)" }}>
                <div className="w-4 h-4 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ background: PLAYER_COLORS[m.player], fontSize: "9px" }}>
                  {m.player + 1}
                </div>
                <span>{m.playerName}: {m.from || "Start"} → {m.to} (🎲{m.dice}){m.event === "snake" ? " 🐍" : m.event === "ladder" ? " 🪜" : ""}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reset */}
      <button
        onClick={onReset}
        className="w-full py-2 rounded-xl font-body font-semibold text-sm transition-all duration-200 hover:opacity-80 active:scale-95"
        style={{
          background: "rgba(255,255,255,0.07)",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.5)",
        }}
      >
        ↺ New Game
      </button>
    </div>
  );
});

export default GameStatusPanel;
