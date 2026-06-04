import { memo } from "react";
import BoardGrid from "./BoardGrid";
import GameStatusPanel from "./GameStatusPanel";
import WinnerModal from "./WinnerModal";

const GameBoard = memo(function GameBoard({ state, onRoll, onReset, onNewGame }) {
  const {
    players, currentTurn, diceValue, isRolling, isMoving,
    lastEvent, eventMessage, moveHistory, gameOver, winner,
  } = state;

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start py-4 px-2"
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
    >
      {/* Header */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-4 px-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold"
          style={{
            background: "linear-gradient(135deg, #a29bfe, #fd79a8)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
          🐍 Snake &amp; Ladders 🪜
        </h1>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 text-xs font-body">
            <span className="flex items-center gap-1 text-red-400"><span>━ ━</span> Snake</span>
            <span className="flex items-center gap-1 text-green-400 ml-2"><span>─ ─</span> Ladder</span>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="w-full max-w-5xl flex flex-col lg:flex-row gap-4 items-start justify-center">
        {/* Board */}
        <div className="flex-shrink-0 rounded-3xl overflow-hidden"
          style={{
            boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
            border: "3px solid rgba(255,255,255,0.1)",
          }}>
          <BoardGrid players={players} />
        </div>

        {/* Status panel */}
        <div className="w-full lg:w-72 flex-shrink-0">
          <GameStatusPanel
            players={players}
            currentTurn={currentTurn}
            diceValue={diceValue}
            isRolling={isRolling}
            isMoving={isMoving}
            lastEvent={lastEvent}
            eventMessage={eventMessage}
            moveHistory={moveHistory}
            onRoll={onRoll}
            onReset={onReset}
            gameOver={gameOver}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs font-body">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "#fca5a5" }}>
          🐍 <span>Snakes slide you down</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", color: "#86efac" }}>
          🪜 <span>Ladders take you up</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.5)" }}>
          🎯 <span>Reach 100 to win</span>
        </div>
      </div>

      {/* Winner modal */}
      {gameOver && winner !== null && (
        <WinnerModal
          winner={winner}
          players={players}
          onPlayAgain={onReset}
          onNewGame={onNewGame}
        />
      )}
    </div>
  );
});

export default GameBoard;
