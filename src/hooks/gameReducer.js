import { SNAKES, LADDERS, BOARD_SIZE } from "../constants/gameConfig";

export const ACTIONS = {
  START_GAME: "START_GAME",
  ROLL_DICE: "ROLL_DICE",
  MOVE_PLAYER: "MOVE_PLAYER",
  APPLY_SNAKE_LADDER: "APPLY_SNAKE_LADDER",
  END_TURN: "END_TURN",
  SET_WINNER: "SET_WINNER",
  RESET_GAME: "RESET_GAME",
  SET_ROLLING: "SET_ROLLING",
};

export const initialState = {
  players: [
    { name: "Player 1", position: 0 },
    { name: "Player 2", position: 0 },
  ],
  currentTurn: 0,
  diceValue: null,
  gameStarted: false,
  gameOver: false,
  winner: null,
  isRolling: false,
  isMoving: false,
  lastEvent: null, // 'snake' | 'ladder' | null
  eventMessage: "",
  moveHistory: [],
};

export function gameReducer(state, action) {
  switch (action.type) {
    case ACTIONS.START_GAME: {
      return {
        ...initialState,
        gameStarted: true,
        players: [
          { name: action.payload.player1Name || "Player 1", position: 0 },
          { name: action.payload.player2Name || "Player 2", position: 0 },
        ],
      };
    }

    case ACTIONS.SET_ROLLING: {
      return { ...state, isRolling: action.payload };
    }

    case ACTIONS.ROLL_DICE: {
      const diceValue = Math.floor(Math.random() * 6) + 1;
      const currentPlayer = state.players[state.currentTurn];
      const newPosition = currentPlayer.position + diceValue;

      let resolvedPosition = newPosition;
      let lastEvent = null;
      let eventMessage = "";

      // Can't exceed 100 → no move
      if (newPosition > BOARD_SIZE) {
        resolvedPosition = currentPlayer.position;
        eventMessage = `${currentPlayer.name} needs ${BOARD_SIZE - currentPlayer.position} to win! No move.`;
      } else if (newPosition === BOARD_SIZE) {
        resolvedPosition = BOARD_SIZE;
      } else if (SNAKES[newPosition]) {
        resolvedPosition = SNAKES[newPosition];
        lastEvent = "snake";
        eventMessage = `🐍 Oh no! ${currentPlayer.name} hit a snake at ${newPosition}! Slides to ${resolvedPosition}!`;
      } else if (LADDERS[newPosition]) {
        resolvedPosition = LADDERS[newPosition];
        lastEvent = "ladder";
        eventMessage = `🪜 Lucky! ${currentPlayer.name} climbed a ladder from ${newPosition} to ${resolvedPosition}!`;
      } else {
        eventMessage = `${currentPlayer.name} rolled ${diceValue} and moved to ${newPosition}.`;
      }

      const updatedPlayers = state.players.map((p, i) =>
        i === state.currentTurn ? { ...p, position: resolvedPosition } : p
      );

      const isWinner = resolvedPosition === BOARD_SIZE;
      const historyEntry = {
        player: state.currentTurn,
        playerName: currentPlayer.name,
        from: currentPlayer.position,
        to: resolvedPosition,
        dice: diceValue,
        event: lastEvent,
      };

      return {
        ...state,
        players: updatedPlayers,
        diceValue,
        lastEvent,
        eventMessage,
        isRolling: false,
        isMoving: true,
        gameOver: isWinner,
        winner: isWinner ? state.currentTurn : null,
        moveHistory: [historyEntry, ...state.moveHistory].slice(0, 10),
      };
    }

    case ACTIONS.END_TURN: {
      if (state.gameOver) return { ...state, isMoving: false };
      return {
        ...state,
        isMoving: false,
        currentTurn: state.currentTurn === 0 ? 1 : 0,
        lastEvent: null,
      };
    }

    case ACTIONS.RESET_GAME: {
      return {
        ...initialState,
        players: [
          { name: state.players[0].name, position: 0 },
          { name: state.players[1].name, position: 0 },
        ],
        gameStarted: true,
      };
    }

    default:
      return state;
  }
}
