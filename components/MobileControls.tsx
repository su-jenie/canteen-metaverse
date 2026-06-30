"use client";

type MobileControlsProps = {
  onMoveStart: (key: string) => void;
  onMoveEnd: (key: string) => void;
};

const controls = [
  { key: "ArrowUp", label: "↑", className: "col-start-2" },
  { key: "ArrowLeft", label: "←", className: "col-start-1" },
  { key: "ArrowDown", label: "↓", className: "col-start-2" },
  { key: "ArrowRight", label: "→", className: "col-start-3" }
];

export default function MobileControls({ onMoveStart, onMoveEnd }: MobileControlsProps) {
  return (
    <div className="fixed right-4 z-40 grid w-36 grid-cols-3 gap-2 lg:hidden" style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 18px)" }}>
      {controls.map((control) => (
        <button
          key={control.key}
          type="button"
          aria-label={control.key}
          onPointerDown={() => onMoveStart(control.key)}
          onPointerUp={() => onMoveEnd(control.key)}
          onPointerCancel={() => onMoveEnd(control.key)}
          className={`${control.className} h-12 touch-none rounded-md border border-white/30 bg-white/85 text-xl font-black text-[#1e2430] shadow-lg backdrop-blur active:bg-[#ffd166]`}
        >
          {control.label}
        </button>
      ))}
    </div>
  );
}
