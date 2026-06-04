import { memo } from "react";

const DICE_DOTS = {
  1: [[50, 50]],
  2: [[25, 25], [75, 75]],
  3: [[25, 25], [50, 50], [75, 75]],
  4: [[25, 25], [75, 25], [25, 75], [75, 75]],
  5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
  6: [[25, 20], [75, 20], [25, 50], [75, 50], [25, 80], [75, 80]],
};

function DiceFace({ value }) {
  const dots = DICE_DOTS[value] || DICE_DOTS[1];
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="9" fill="#1a1a2e" />
      ))}
    </svg>
  );
}

const Dice = memo(function Dice({ value, isRolling, onRoll, disabled }) {
  const displayValue = value || 1;

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        onClick={!disabled ? onRoll : undefined}
        className={`
          relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl cursor-pointer
          transition-all duration-200 select-none
          ${!disabled ? "hover:scale-110 active:scale-95" : "opacity-50 cursor-not-allowed"}
          ${isRolling ? "dice-rolling" : ""}
        `}
        style={{
          background: "linear-gradient(145deg, #ffffff, #e6e6e6)",
          boxShadow: disabled
            ? "0 4px 8px rgba(0,0,0,0.3)"
            : "0 8px 20px rgba(0,0,0,0.4), 0 2px 4px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.8)",
        }}
      >
        <DiceFace value={isRolling ? Math.ceil(Math.random() * 6) : displayValue} />
      </div>
      {!disabled && !isRolling && (
        <span className="text-white/40 text-xs font-body">click to roll</span>
      )}
      {isRolling && (
        <span className="text-yellow-300 text-xs font-body animate-pulse">Rolling...</span>
      )}
    </div>
  );
});

export default Dice;
