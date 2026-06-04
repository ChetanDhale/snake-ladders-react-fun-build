import { memo, useMemo } from "react";
import { BOARD_LAYOUT, SNAKES, LADDERS, getTilePosition, PLAYER_COLORS } from "../constants/gameConfig";
import PlayerToken from "./PlayerToken";

// Color palette for cells
function getCellColor(row, col) {
  const isLight = (row + col) % 2 === 0;
  const colors = isLight
    ? ["#fff8e7", "#fef9e7", "#fffde7"]
    : ["#f4d03f", "#f1c40f", "#f4d03f"];
  return colors[0];
}

function getSpecialColor(tileNum) {
  if (SNAKES[tileNum]) return { bg: "#fee2e2", border: "#fca5a5", label: "🐍" };
  if (LADDERS[tileNum]) return { bg: "#d1fae5", border: "#6ee7b7", label: "🪜" };
  return null;
}

// SVG Overlay for snakes and ladders
const SnakeLadderOverlay = memo(function SnakeLadderOverlay({ cellSize }) {
  const elements = useMemo(() => {
    const snakeLines = Object.entries(SNAKES).map(([head, tail]) => {
      const from = getTilePosition(parseInt(head));
      const to = getTilePosition(parseInt(tail));
      const x1 = from.col * cellSize + cellSize / 2;
      const y1 = from.row * cellSize + cellSize / 2;
      const x2 = to.col * cellSize + cellSize / 2;
      const y2 = to.row * cellSize + cellSize / 2;
      // Curve control points
      const mx = (x1 + x2) / 2 + (y2 - y1) * 0.3;
      const my = (y1 + y2) / 2 - (x2 - x1) * 0.3;
      return { key: `snake-${head}`, x1, y1, x2, y2, mx, my, type: "snake" };
    });

    const ladderLines = Object.entries(LADDERS).map(([bottom, top]) => {
      const from = getTilePosition(parseInt(bottom));
      const to = getTilePosition(parseInt(top));
      const x1 = from.col * cellSize + cellSize / 2;
      const y1 = from.row * cellSize + cellSize / 2;
      const x2 = to.col * cellSize + cellSize / 2;
      const y2 = to.row * cellSize + cellSize / 2;
      return { key: `ladder-${bottom}`, x1, y1, x2, y2, type: "ladder" };
    });

    return [...snakeLines, ...ladderLines];
  }, [cellSize]);

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      style={{ width: "100%", height: "100%", zIndex: 3 }}
      viewBox={`0 0 ${cellSize * 10} ${cellSize * 10}`}
      preserveAspectRatio="none"
    >
      <defs>
        <marker id="snake-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#dc2626" />
        </marker>
        <marker id="ladder-arrow" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#16a34a" />
        </marker>
        <filter id="glow-snake">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-ladder">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {elements.map(el => {
        if (el.type === "snake") {
          return (
            <path
              key={el.key}
              d={`M ${el.x1} ${el.y1} Q ${el.mx} ${el.my} ${el.x2} ${el.y2}`}
              stroke="#dc2626"
              strokeWidth="3.5"
              strokeOpacity="0.75"
              fill="none"
              strokeDasharray="8 4"
              markerEnd="url(#snake-arrow)"
              filter="url(#glow-snake)"
            />
          );
        } else {
          return (
            <line
              key={el.key}
              x1={el.x1} y1={el.y1}
              x2={el.x2} y2={el.y2}
              stroke="#16a34a"
              strokeWidth="3.5"
              strokeOpacity="0.75"
              strokeDasharray="6 3"
              markerEnd="url(#ladder-arrow)"
              filter="url(#glow-ladder)"
            />
          );
        }
      })}
    </svg>
  );
});

const BoardGrid = memo(function BoardGrid({ players }) {
  // Responsive cell size
  const cellSize = 52;
  const gridPx = cellSize * 10;

  // Build token positions lookup
  const tokensByTile = {};
  players.forEach((p, i) => {
    if (p.position > 0) {
      if (!tokensByTile[p.position]) tokensByTile[p.position] = [];
      tokensByTile[p.position].push(i);
    }
  });

  return (
    <div className="relative select-none" style={{ width: gridPx, height: gridPx }}>
      {/* Grid cells */}
      <div className="absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(10, ${cellSize}px)`, gridTemplateRows: `repeat(10, ${cellSize}px)` }}>
        {BOARD_LAYOUT.map((rowArr, rowIdx) =>
          rowArr.map((tileNum, colIdx) => {
            const special = getSpecialColor(tileNum);
            const isLight = (rowIdx + colIdx) % 2 === 0;

            return (
              <div
                key={tileNum}
                className="relative flex flex-col items-start justify-start overflow-hidden"
                style={{
                  width: cellSize,
                  height: cellSize,
                  background: special
                    ? special.bg
                    : isLight ? "#fff8e7" : "#fef08a",
                  border: special
                    ? `1.5px solid ${special.border}`
                    : "1px solid rgba(180,130,0,0.3)",
                }}
              >
                {/* Tile number */}
                <span className="cell-number absolute top-0.5 left-1 z-10"
                  style={{ color: special ? (SNAKES[tileNum] ? "#991b1b" : "#166534") : "#78716c" }}>
                  {tileNum}
                </span>

                {/* Special tile indicator */}
                {special && (
                  <span className="absolute bottom-0.5 right-0.5 text-xs leading-none z-10" style={{ fontSize: "14px" }}>
                    {special.label}
                  </span>
                )}

                {/* Player tokens */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  {tokensByTile[tileNum]?.map(playerIdx => (
                    <PlayerToken
                      key={playerIdx}
                      playerIndex={playerIdx}
                      isActive={true}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* SVG overlay for snakes and ladders */}
      <SnakeLadderOverlay cellSize={cellSize} />
    </div>
  );
});

export default BoardGrid;
