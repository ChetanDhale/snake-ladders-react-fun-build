// Standard Snakes & Ladders board configuration
export const BOARD_SIZE = 100;
export const GRID_SIZE = 10;

// snakeHead → snakeTail
export const SNAKES = {
  99: 7,
  95: 75,
  92: 78,
  89: 68,
  74: 53,
  64: 60,
  62: 19,
  49: 11,
  46: 25,
  16: 6,
};

// ladderBottom → ladderTop
export const LADDERS = {
  2: 38,
  7: 14,
  8: 31,
  15: 26,
  21: 42,
  28: 84,
  36: 44,
  51: 67,
  71: 91,
  78: 98,
  87: 94,
};

export const PLAYER_COLORS = ["#6C5CE7", "#E17055"];
export const PLAYER_NAMES_DEFAULT = ["Player 1", "Player 2"];
export const PLAYER_EMOJIS = ["🔵", "🔴"];

// Build board layout: tile number at each [row][col]
// Row 0 = top of board (rows 9–0), col 0–9
// Tile 100 is top-left, tile 1 is bottom-left (snake & ladder standard)
export function buildBoardLayout() {
  const board = [];
  for (let row = 0; row < GRID_SIZE; row++) {
    const boardRow = [];
    const rowFromBottom = GRID_SIZE - 1 - row; // 9 at top, 0 at bottom
    for (let col = 0; col < GRID_SIZE; col++) {
      let tileNum;
      if (rowFromBottom % 2 === 0) {
        // even rows from bottom → left to right
        tileNum = rowFromBottom * GRID_SIZE + col + 1;
      } else {
        // odd rows from bottom → right to left
        tileNum = rowFromBottom * GRID_SIZE + (GRID_SIZE - col);
      }
      boardRow.push(tileNum);
    }
    board.push(boardRow);
  }
  return board;
}

export const BOARD_LAYOUT = buildBoardLayout();

// Get [row, col] for a tile number
export function getTilePosition(tileNum) {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (BOARD_LAYOUT[r][c] === tileNum) return { row: r, col: c };
    }
  }
  return { row: 9, col: 0 };
}
