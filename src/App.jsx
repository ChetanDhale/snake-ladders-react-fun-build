import { useCallback } from "react";
import { useGame } from "./hooks/useGame";
import StartScreen from "./components/StartScreen";
import GameBoard from "./components/GameBoard";

export default function App() {
  const { state, startGame, rollDice, resetGame } = useGame();

  const handleNewGame = useCallback(() => {
    window.location.reload();
  }, []);

  if (!state.gameStarted) {
    return <StartScreen onStart={startGame} />;
  }

  return (
    <GameBoard
      state={state}
      onRoll={rollDice}
      onReset={resetGame}
      onNewGame={handleNewGame}
    />
  );
}
