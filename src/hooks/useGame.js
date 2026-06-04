import { useReducer, useCallback } from "react";
import { gameReducer, initialState, ACTIONS } from "./gameReducer";

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  const startGame = useCallback((player1Name, player2Name) => {
    dispatch({ type: ACTIONS.START_GAME, payload: { player1Name, player2Name } });
  }, []);

  const rollDice = useCallback(() => {
    if (state.isRolling || state.isMoving || state.gameOver) return;

    dispatch({ type: ACTIONS.SET_ROLLING, payload: true });

    // Brief animation delay before computing result
    setTimeout(() => {
      dispatch({ type: ACTIONS.ROLL_DICE });
      // After move animation, end turn
      setTimeout(() => {
        dispatch({ type: ACTIONS.END_TURN });
      }, 800);
    }, 650);
  }, [state.isRolling, state.isMoving, state.gameOver]);

  const resetGame = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_GAME });
  }, []);

  return { state, startGame, rollDice, resetGame };
}
