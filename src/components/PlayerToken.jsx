import { memo } from "react";
import { PLAYER_COLORS } from "../constants/gameConfig";

const PlayerToken = memo(function PlayerToken({ playerIndex, isActive }) {
  const color = PLAYER_COLORS[playerIndex];
  const emoji = playerIndex === 0 ? "👤" : "👥";
  const offset = playerIndex === 0 ? "-2px" : "2px";

  return (
    <div
      className={`
        absolute flex items-center justify-center rounded-full
        font-bold text-white select-none z-10
        transition-all duration-300
        ${isActive ? "token-active" : ""}
      `}
      style={{
        width: "20px",
        height: "20px",
        background: color,
        border: "2px solid white",
        boxShadow: isActive
          ? `0 0 0 3px ${color}55, 0 4px 8px rgba(0,0,0,0.4)`
          : "0 2px 4px rgba(0,0,0,0.3)",
        transform: `translate(${offset}, ${offset})`,
        fontSize: "10px",
        lineHeight: 1,
      }}
      title={`Player ${playerIndex + 1}`}
    >
      {playerIndex === 0 ? "1" : "2"}
    </div>
  );
});

export default PlayerToken;
