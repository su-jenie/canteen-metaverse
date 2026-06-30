"use client";

import type { ReactNode } from "react";

export type MapObjectType =
  | "Wall"
  | "Window"
  | "Poster"
  | "SuggestionBox"
  | "SnackRack"
  | "CoffeeMachine"
  | "WaterDispenser"
  | "Microwave"
  | "Fridge"
  | "KitchenCounter"
  | "Sink"
  | "IslandTable"
  | "DiningTable"
  | "Chair"
  | "Plant"
  | "Shelf"
  | "DishRack"
  | "ExitDoor";

export type MapAction = "openSuggestionBoard" | "brewCoffee" | "openDoor" | "none";

export type CanteenMapObject = {
  id: string;
  type: MapObjectType;
  x: number;
  y: number;
  width: number;
  height: number;
  interactive: boolean;
  collidable: boolean;
  action: MapAction;
  label?: string;
  variant?: string;
};

export const canteenMapSize = {
  width: 1402,
  height: 1122
};

export const canteenObjects: CanteenMapObject[] = [
  { id: "back-wall", type: "Wall", x: 0, y: 20, width: 1402, height: 28, interactive: false, collidable: true, action: "none" },
  { id: "left-wall", type: "Wall", x: 0, y: 20, width: 8, height: 1102, interactive: false, collidable: true, action: "none", variant: "left" },
  { id: "right-wall", type: "Wall", x: 1394, y: 20, width: 8, height: 1102, interactive: false, collidable: true, action: "none", variant: "right" },
  { id: "tile-wall", type: "Wall", x: 1202, y: 258, width: 190, height: 648, interactive: false, collidable: true, action: "none", variant: "tile" },
  { id: "exit-door", type: "ExitDoor", x: 1208, y: 48, width: 170, height: 108, interactive: false, collidable: true, action: "openDoor" },

  { id: "window-left", type: "Window", x: 8, y: 22, width: 420, height: 34, interactive: false, collidable: true, action: "none" },
  { id: "window-right", type: "Window", x: 428, y: 22, width: 420, height: 34, interactive: false, collidable: true, action: "none" },
  { id: "poster-left", type: "Poster", x: 22, y: 76, width: 106, height: 152, interactive: false, collidable: true, action: "none" },
  { id: "poster-top", type: "Poster", x: 132, y: 76, width: 72, height: 152, interactive: false, collidable: true, action: "none" },

  { id: "snack-rack", type: "SnackRack", x: 4, y: 398, width: 196, height: 346, interactive: false, collidable: true, action: "none" },
  { id: "suggestion-box", type: "SuggestionBox", x: 34, y: 762, width: 128, height: 116, interactive: true, collidable: true, action: "openSuggestionBoard", label: "건의함" },

  { id: "plant-left", type: "Plant", x: 28, y: 264, width: 168, height: 116, interactive: false, collidable: true, action: "none", variant: "large" },
  { id: "plant-window", type: "Plant", x: 342, y: 222, width: 64, height: 64, interactive: false, collidable: true, action: "none", variant: "small" },
  { id: "plant-back", type: "Plant", x: 868, y: 28, width: 174, height: 116, interactive: false, collidable: true, action: "none", variant: "large" },
  { id: "plant-counter", type: "Plant", x: 1318, y: 802, width: 72, height: 118, interactive: false, collidable: true, action: "none", variant: "small" },

  { id: "dining-table", type: "DiningTable", x: 238, y: 142, width: 248, height: 182, interactive: false, collidable: true, action: "none" },
  { id: "chair-north", type: "Chair", x: 310, y: 78, width: 100, height: 82, interactive: false, collidable: true, action: "none", variant: "north" },
  { id: "chair-west", type: "Chair", x: 154, y: 190, width: 88, height: 112, interactive: false, collidable: true, action: "none", variant: "west" },
  { id: "chair-east", type: "Chair", x: 548, y: 124, width: 190, height: 136, interactive: false, collidable: true, action: "none", variant: "east" },
  { id: "chair-south-west", type: "Chair", x: 274, y: 330, width: 100, height: 92, interactive: false, collidable: true, action: "none", variant: "south" },
  { id: "chair-south-east", type: "Chair", x: 410, y: 330, width: 100, height: 92, interactive: false, collidable: true, action: "none", variant: "south" },

  { id: "island-table", type: "IslandTable", x: 804, y: 398, width: 200, height: 530, interactive: false, collidable: true, action: "none" },
  { id: "stool-top", type: "Chair", x: 666, y: 454, width: 106, height: 96, interactive: false, collidable: true, action: "none", variant: "stool" },
  { id: "stool-middle", type: "Chair", x: 666, y: 578, width: 106, height: 96, interactive: false, collidable: true, action: "none", variant: "stool" },
  { id: "stool-bottom", type: "Chair", x: 666, y: 720, width: 106, height: 96, interactive: false, collidable: true, action: "none", variant: "stool" },

  { id: "fridge", type: "Fridge", x: 1096, y: 62, width: 96, height: 192, interactive: false, collidable: true, action: "none" },
  { id: "kitchen-counter", type: "KitchenCounter", x: 1212, y: 256, width: 178, height: 394, interactive: false, collidable: true, action: "none" },
  { id: "coffee-machine", type: "CoffeeMachine", x: 1050, y: 268, width: 84, height: 122, interactive: false, collidable: true, action: "brewCoffee" },
  { id: "microwave", type: "Microwave", x: 1138, y: 286, width: 88, height: 72, interactive: false, collidable: true, action: "none" },
  { id: "water-dispenser", type: "WaterDispenser", x: 1242, y: 286, width: 70, height: 100, interactive: false, collidable: true, action: "none" },
  { id: "sink", type: "Sink", x: 1212, y: 652, width: 184, height: 274, interactive: false, collidable: true, action: "none" },
  { id: "dish-rack", type: "DishRack", x: 1256, y: 768, width: 118, height: 92, interactive: false, collidable: true, action: "none" },
  { id: "mug-shelf", type: "Shelf", x: 1170, y: 190, width: 174, height: 42, interactive: false, collidable: true, action: "none" }
];

const palette = {
  outline: "#211a14",
  shadow: "#5f3f24",
  wallLight: "#efe2c7",
  wallMid: "#d7c3a0",
  wallDark: "#a98762",
  woodLight: "#d7a15a",
  woodMid: "#bd7f3a",
  woodDark: "#7b4b24",
  counterLight: "#e0a453",
  counterMid: "#bd7432",
  counterDark: "#6c3d1e",
  metalLight: "#d8d7cb",
  metalMid: "#a9aaa4",
  metalDark: "#60635f",
  blackLight: "#34393d",
  blackMid: "#1f2427",
  blackDark: "#101315",
  redLight: "#f06a43",
  redMid: "#c93a25",
  redDark: "#6f2018",
  greenLight: "#8ac85a",
  greenMid: "#4f9a35",
  greenDark: "#235423",
  cream: "#fff0c7",
  glassLight: "#bcecff",
  glassMid: "#6eb6d6",
  glassDark: "#2e6f8f"
};

type CanteenMapObjectsProps = {
  objects: CanteenMapObject[];
  nearObjectId: string | null;
  onAction: (object: CanteenMapObject) => void;
};

export default function CanteenMapObjects({
  objects,
  nearObjectId,
  onAction
}: CanteenMapObjectsProps) {
  return (
    <>
      <MapFloor />
      {objects.map((object) => (
        <MapObjectView
          key={object.id}
          object={object}
          nearby={nearObjectId === object.id}
          onAction={onAction}
        />
      ))}
    </>
  );
}

function MapFloor() {
  return (
    <div className="absolute inset-0 overflow-hidden [image-rendering:pixelated]" style={{ backgroundColor: palette.woodMid }}>
      <div
        className="absolute inset-x-0 top-0 h-[64px]"
        style={{
          backgroundColor: palette.wallLight,
          backgroundImage:
            "linear-gradient(90deg, transparent 0 31px, rgba(169,135,98,.34) 31px 32px), linear-gradient(0deg, transparent 0 31px, rgba(255,255,255,.35) 31px 32px)",
          backgroundSize: "32px 32px"
        }}
      />
      <div
        className="absolute inset-x-0 top-[48px] h-[1074px]"
        style={{
          backgroundColor: palette.woodLight,
          backgroundImage:
            "linear-gradient(0deg, transparent 0 27px, #7b4b24 27px 29px, #e4b56e 29px 31px), linear-gradient(90deg, rgba(255,231,172,.32) 0 16px, transparent 16px 100%), linear-gradient(90deg, transparent 0 87px, rgba(123,75,36,.35) 87px 90px)",
          backgroundSize: "180px 31px, 90px 31px, 90px 31px"
        }}
      />
      {Array.from({ length: 36 }).map((_, index) => (
        <div
          key={`floor-row-${index}`}
          className="absolute left-0 right-0 h-[1px]"
          style={{ top: 72 + index * 29, backgroundColor: "rgba(94,58,28,.45)" }}
        />
      ))}
      {Array.from({ length: 30 }).map((_, index) => (
        <div
          key={`grain-${index}`}
          className="absolute h-[2px] w-[34px]"
          style={{
            left: 40 + (index % 10) * 132,
            top: 100 + Math.floor(index / 10) * 148 + (index % 3) * 18,
            backgroundColor: "rgba(122,74,31,.34)"
          }}
        />
      ))}
      <div
        className="absolute left-0 right-0 top-[48px] h-8"
        style={{ backgroundColor: palette.wallDark, boxShadow: "0 8px 0 rgba(70,42,22,.35)" }}
      />
      <div
        className="absolute left-[1058px] top-[38px] h-[438px] w-[246px]"
        style={{
          backgroundColor: "#dfd0b6",
          backgroundImage:
            "linear-gradient(90deg, transparent 0 29px, #bba78b 29px 31px), linear-gradient(0deg, transparent 0 29px, #bba78b 29px 31px)",
          backgroundSize: "31px 31px"
        }}
      />
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={`wall-shadow-${index}`}
          className="absolute h-[12px] w-[110px]"
          style={{ top: 398 + index * 29 }}
        />
      ))}
    </div>
  );
}

function MapObjectView({
  object,
  nearby,
  onAction
}: {
  object: CanteenMapObject;
  nearby: boolean;
  onAction: (object: CanteenMapObject) => void;
}) {
  const clickable = object.interactive && nearby;

  return (
    <div
      className="absolute [image-rendering:pixelated]"
      style={{
        left: object.x,
        top: object.y,
        width: object.width,
        height: object.height
      }}
      data-map-object-id={object.id}
      data-map-object-type={object.type}
      data-interactive={object.interactive}
      data-collidable={object.collidable}
      data-action={object.action}
    >
      {nearby && object.interactive && (
        <button
          type="button"
          onClick={() => onAction(object)}
          className="absolute left-1/2 top-[-46px] z-30 -translate-x-1/2 cursor-pointer rounded-full border-4 border-white bg-[#fff8dc] px-5 py-3 text-sm font-black text-[#1e2430] shadow-xl transition hover:-translate-y-0.5 hover:bg-[#ffd166]"
          aria-label={`${object.label ?? object.type} 열기`}
        >
          {object.label ?? object.type}
          <span className="absolute left-1/2 top-full h-4 w-4 -translate-x-1/2 -translate-y-2 rotate-45 border-b-4 border-r-4 border-white bg-inherit" />
        </button>
      )}
      <ObjectShape object={object} clickable={clickable} onAction={onAction} />
    </div>
  );
}

function ObjectShape({
  object,
  clickable,
  onAction
}: {
  object: CanteenMapObject;
  clickable: boolean;
  onAction: (object: CanteenMapObject) => void;
}) {
  const className = `h-full w-full ${clickable ? "cursor-pointer" : ""}`;
  const handleClick = () => {
    if (clickable) onAction(object);
  };

  if (object.type === "Wall") return <Wall object={object} />;
  if (object.type === "Window") return <WindowObject />;
  if (object.type === "Poster") return <Poster />;
  if (object.type === "SnackRack") return <SnackRack />;
  if (object.type === "SuggestionBox") return <SuggestionBox className={className} onClick={handleClick} />;
  if (object.type === "Plant") return <Plant variant={object.variant} />;
  if (object.type === "DiningTable") return <DiningTable />;
  if (object.type === "Chair") return <Chair variant={object.variant} />;
  if (object.type === "IslandTable") return <IslandTable />;
  if (object.type === "Fridge") return <Fridge />;
  if (object.type === "KitchenCounter") return <KitchenCounter />;
  if (object.type === "CoffeeMachine") return <CoffeeMachine />;
  if (object.type === "Microwave") return <Microwave />;
  if (object.type === "WaterDispenser") return <WaterDispenser />;
  if (object.type === "Sink") return <Sink />;
  if (object.type === "DishRack") return <DishRack />;
  if (object.type === "Shelf") return <MugShelf />;
  if (object.type === "ExitDoor") return <ExitDoor />;
  return null;
}

function PixelBox({
  children,
  className = ""
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`border border-[#211a14] shadow-[6px_7px_0_rgba(50,31,17,0.28)] ${className}`}
      style={{ imageRendering: "pixelated" }}
    >
      {children}
    </div>
  );
}

function Wall({ object }: { object: CanteenMapObject }) {
  if (object.variant === "tile") {
    return <div className="h-full w-full opacity-80" style={{ backgroundColor: "#dfd0b6" }} />;
  }
  return (
    <div
      className="h-full w-full border border-[#211a14]"
      style={{
        backgroundColor: palette.wallDark,
        boxShadow: "inset 0 3px 0 #efe2c7, inset 0 -4px 0 #5f3f24"
      }}
    />
  );
}

function WindowObject() {
  return (
    <div className="relative h-full w-full border border-[#211a14] bg-[#2e3133] p-3 shadow-[6px_8px_0_rgba(68,42,22,.23)]">
      <div
        className="h-[38%] border border-[#211a14]"
        style={{
          backgroundColor: "#dac39f",
          backgroundImage: "linear-gradient(0deg,#b99a72 0 3px,#ead8b9 3px 8px,#c6a77d 8px 10px)",
          backgroundSize: "100% 10px"
        }}
      />
      <div className="grid h-[62%] grid-cols-2 border-x border-b border-[#211a14]">
        {[0, 1].map((side) => (
          <div key={side} className="relative border-r border-[#211a14] bg-[#6eb6d6] last:border-r-0">
            <div className="absolute inset-x-0 top-0 h-[45%]" style={{ backgroundColor: palette.glassLight }} />
            <div className="absolute inset-x-0 bottom-0 h-[34%]" style={{ backgroundColor: "#76a85c" }} />
            <div className="absolute left-[12%] top-[13%] h-[8px] w-[42%] bg-white/80" />
            <div className="absolute left-[62%] top-[30%] h-[8px] w-[20%] bg-white/55" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Poster() {
  return (
    <PixelBox className="h-full w-full bg-[#f0b949] p-2">
      <div className="relative h-full w-full border border-[#8f5b22] bg-[#ffd166]">
        <div className="absolute left-[22%] top-[18%] h-[64%] w-[56%] bg-[#d62828]" />
        <div className="absolute left-[30%] top-[26%] h-[48%] w-[40%] bg-[#f77f00]" />
        <div className="absolute left-[38%] top-[34%] h-[32%] w-[24%] bg-[#2374ab]" />
        <div className="absolute left-[46%] top-[43%] h-[14%] w-[10%] bg-[#ffd166]" />
      </div>
    </PixelBox>
  );
}

function SnackRack() {
  return (
    <PixelBox className="relative h-full w-full bg-[#1f2427] p-3">
      {[18, 36, 54, 72].map((top) => (
        <div key={top} className="absolute left-[7%] h-[5px] w-[86%] bg-[#5f3f24]" style={{ top: `${top}%` }} />
      ))}
      <div className="grid h-full w-full grid-cols-3 gap-x-2 gap-y-3">
        {Array.from({ length: 18 }).map((_, index) => (
          <div key={index} className="relative border border-[#211a14]" style={{ backgroundColor: index % 3 === 0 ? "#e76f51" : index % 3 === 1 ? "#2a9d8f" : "#f4a261" }}>
            <div className="absolute left-0 top-0 h-[35%] w-full bg-white/25" />
            <div className="absolute bottom-0 right-0 h-[28%] w-[40%] bg-black/20" />
            <div className="absolute left-[25%] top-[42%] h-[3px] w-[50%] bg-[#fff0c7]" />
          </div>
        ))}
      </div>
    </PixelBox>
  );
}

function SuggestionBox({ className, onClick }: { className: string; onClick: () => void }) {
  return (
    <button type="button" className={`${className} text-left`} onClick={onClick} aria-label="간식 건의함">
      <PixelBox className="relative h-full w-full bg-[#c93a25]">
        <div className="absolute left-[8%] top-[4%] h-[18%] w-[84%] border border-[#211a14] bg-[#f06a43]" />
        <div className="absolute left-[18%] top-[20%] h-[8%] w-[64%] border border-[#211a14] bg-[#2b1f1a]" />
        <div className="absolute right-[8%] top-[32%] h-[48%] w-[16%] bg-[#8f2b20]" />
        <div className="absolute left-[16%] top-[47%] h-[24%] w-[62%] border border-[#6f2018] bg-[#fff0c7]">
          <div className="absolute left-0 top-0 h-[4px] w-full bg-white" />
          <div className="absolute left-[15%] top-[38%] h-[2px] w-[70%] bg-[#c93a25]" />
          <div className="absolute left-[30%] top-[52%] h-[2px] w-[40%] bg-[#c93a25]" />
        </div>
        <div className="absolute left-[10%] top-[8%] h-[8px] w-[24%] bg-white/35" />
        <div className="absolute inset-x-0 bottom-0 h-[12%] bg-[#6f2018]" />
      </PixelBox>
    </button>
  );
}

function Plant({ variant }: { variant?: string }) {
  const large = variant !== "small";
  return (
    <div className="relative h-full w-full">
      <div className="absolute bottom-[2%] left-[18%] h-[10%] w-[70%] bg-black/20" />
      <div className="absolute bottom-0 left-1/2 h-[31%] w-[56%] -translate-x-1/2 border border-[#211a14] bg-[#d8c7a8]">
        <div className="absolute left-0 top-0 h-[24%] w-full bg-[#f0dfbd]" />
        <div className="absolute bottom-0 h-[18%] w-full bg-[#9d896d]" />
        <div className="absolute left-[18%] top-[32%] h-[38%] w-[6px] bg-[#bda989]" />
        <div className="absolute right-[18%] top-[32%] h-[38%] w-[6px] bg-[#8d7a61]" />
      </div>
      <div className="absolute bottom-[28%] left-1/2 h-[42%] w-[10%] -translate-x-1/2 border border-[#211a14] bg-[#5f3e24]" />
      {Array.from({ length: large ? 11 : 7 }).map((_, index) => (
        <div
          key={index}
          className="absolute left-1/2 top-[12%] h-[34%] w-[20%] origin-bottom border border-[#211a14] bg-[#4f9a35]"
          style={{ transform: `translateX(-50%) rotate(${index * (large ? 32 : 42)}deg)` }}
        >
          <div className="h-[35%] w-full bg-[#8ac85a]" />
          <div className="ml-auto h-[35%] w-[35%] bg-[#235423]" />
        </div>
      ))}
    </div>
  );
}

function DiningTable() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[9%] top-[18%] h-[72%] w-[86%] bg-black/20" />
      <div className="absolute left-[5%] top-[5%] h-[72%] w-[88%] border border-[#211a14] bg-[#ead0a3]">
        <div className="absolute left-[4%] top-[5%] h-[18%] w-[40%] bg-[#fff0c7]" />
        <div className="absolute bottom-0 h-[18%] w-full bg-[#b7834a]" />
        <div className="absolute left-[46%] top-[30%] h-[38%] w-[12%] border border-[#211a14] bg-[#b7834a]" />
        <div className="absolute left-[40%] top-[18%] h-[34%] w-[24%] border border-[#235423] bg-[#4f9a35]">
          <div className="h-[35%] bg-[#8ac85a]" />
        </div>
      </div>
    </div>
  );
}

function Chair({ variant }: { variant?: string }) {
  if (variant === "stool") {
    return (
      <div className="relative h-full w-full">
        <div className="absolute left-[20%] top-[22%] h-[44%] w-[66%] bg-black/20" />
        <div className="absolute left-[14%] top-[8%] h-[44%] w-[68%] border border-[#211a14] bg-[#34393d]">
          <div className="h-[26%] bg-[#555d62]" />
          <div className="absolute bottom-0 h-[18%] w-full bg-[#101315]" />
        </div>
        <div className="absolute bottom-[6%] left-[28%] h-[45%] w-[6px] bg-[#101315]" />
        <div className="absolute bottom-[6%] right-[28%] h-[45%] w-[6px] bg-[#101315]" />
      </div>
    );
  }
  return (
    <div className="relative h-full w-full">
      <div className="absolute left-[14%] top-[8%] h-[42%] w-[70%] border border-[#211a14] bg-[#1f2427]">
        <div className="h-[20%] bg-[#555d62]" />
        <div className="absolute right-0 top-0 h-full w-[18%] bg-[#101315]" />
      </div>
      <div className="absolute left-[8%] top-[42%] h-[40%] w-[84%] border border-[#211a14] bg-[#34393d]">
        <div className="h-[22%] bg-[#555d62]" />
        <div className="absolute bottom-0 h-[16%] w-full bg-[#101315]" />
      </div>
      <div className="absolute bottom-[2%] left-[18%] h-[28%] w-[6px] bg-[#101315]" />
      <div className="absolute bottom-[2%] right-[18%] h-[28%] w-[6px] bg-[#101315]" />
      <div className="absolute bottom-0 left-[18%] h-[5px] w-[64%] bg-black/20" />
    </div>
  );
}

function IslandTable() {
  return (
    <PixelBox className="relative h-full w-full bg-[#1f2427]">
      <div className="absolute left-[4%] top-[3%] h-[8%] w-[58%] bg-[#34393d]" />
      <div className="absolute right-0 top-0 h-[68%] w-[12%] bg-[#101315]" />
      <div className="absolute bottom-0 h-[34%] w-full border-t border-[#211a14]" style={{ backgroundColor: palette.wallMid }}>
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="absolute top-0 h-full w-[2px] bg-[#9f855e]" style={{ left: `${index * 8 + 5}%` }} />
        ))}
        <div className="absolute bottom-0 h-[15%] w-full bg-[#6c5a42]" />
      </div>
      <div className="absolute left-[24%] top-[54%] h-[16%] w-[24%] border border-[#211a14] bg-[#bd7432]">
        <div className="h-[30%] bg-[#e0a453]" />
        <div className="absolute right-0 top-0 h-full w-[22%] bg-[#6c3d1e]" />
      </div>
      <div className="absolute right-[18%] top-[50%] h-[17%] w-[22%] border border-[#211a14] bg-[#fff0c7]">
        <div className="h-[30%] bg-white" />
        <div className="absolute bottom-0 h-[18%] w-full bg-[#bda989]" />
      </div>
      <div className="absolute left-[36%] top-[36%] h-[18%] w-[16%] border border-[#211a14] bg-[#34393d]">
        <div className="h-[28%] bg-[#555d62]" />
      </div>
      <div className="absolute right-[24%] top-[30%] h-[24%] w-[17%] border border-[#211a14] bg-[#f4efe3]">
        <div className="h-[30%] bg-white" />
      </div>
    </PixelBox>
  );
}

function Fridge() {
  return (
    <PixelBox className="relative h-full w-full bg-[#a9aaa4]">
      <div className="absolute left-0 top-0 h-full w-[12%] bg-[#d8d7cb]" />
      <div className="absolute right-0 top-0 h-full w-[18%] bg-[#60635f]" />
      <div className="absolute inset-x-0 top-[44%] h-[2px] bg-[#211a14]" />
      <div className="absolute left-[12%] top-[5%] h-[34%] w-[50%] bg-white/20" />
      <div className="absolute left-[10%] top-[20%] h-[19%] w-[7px] border border-[#211a14] bg-[#60635f]" />
      <div className="absolute left-[10%] top-[58%] h-[20%] w-[7px] border border-[#211a14] bg-[#60635f]" />
      <div className="absolute bottom-0 h-[5%] w-full bg-[#60635f]" />
      <div className="absolute bottom-[-8px] left-[6%] h-[8px] w-[92%] bg-black/25" />
    </PixelBox>
  );
}

function KitchenCounter() {
  return (
    <PixelBox className="relative h-full w-full bg-[#bd7432]">
      <div className="absolute inset-x-0 top-0 h-[18%] border-b border-[#211a14] bg-[#1f2427]">
        <div className="absolute left-[4%] top-[18%] h-[22%] w-[42%] bg-[#34393d]" />
      </div>
      <div className="absolute right-0 top-[18%] h-[82%] w-[12%] bg-[#6c3d1e]" />
      <div className="absolute inset-x-[8%] top-[22%] grid h-[70%] grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="relative border border-[#211a14] bg-[#bd7432]">
            <div className="absolute left-0 top-0 h-[25%] w-full bg-[#e0a453]" />
            <div className="absolute right-[8%] top-[44%] h-[10px] w-[4px] bg-[#211a14]" />
          </div>
        ))}
      </div>
    </PixelBox>
  );
}

function CoffeeMachine() {
  return (
    <div className="relative h-full w-full">
      <PixelBox className="absolute bottom-0 left-[8%] h-[70%] w-[76%] bg-[#1f2427]">
        <div className="absolute left-[10%] top-[8%] h-[18%] w-[52%] border border-[#211a14] bg-[#6eb6d6]" />
        <div className="absolute right-[10%] top-[11%] h-[8px] w-[8px] bg-[#f06a43]" />
        <div className="absolute right-[10%] top-[26%] h-[8px] w-[8px] bg-[#f4a261]" />
        <div className="absolute left-[20%] bottom-[18%] h-[20%] w-[50%] border border-[#211a14] bg-[#101315]" />
        <div className="absolute left-[34%] bottom-[6%] h-[30%] w-[26%] border border-[#211a14] bg-[#6c3d1e]" />
      </PixelBox>
      <div className="absolute left-[20%] top-[4%] h-[36%] w-[55%] border border-[#211a14] bg-[#34393d]">
        <div className="h-[24%] bg-[#555d62]" />
      </div>
    </div>
  );
}

function Microwave() {
  return (
    <PixelBox className="relative h-full w-full bg-[#d8d7cb]">
      <div className="absolute left-[8%] top-[16%] h-[60%] w-[54%] border border-[#211a14] bg-[#2e6f8f]">
        <div className="absolute left-[10%] top-[12%] h-[8px] w-[42%] bg-[#bcecff]" />
        <div className="absolute right-0 bottom-0 h-[28%] w-[38%] bg-[#1c4f66]" />
      </div>
      <div className="absolute right-[10%] top-[15%] h-[60%] w-[20%] border border-[#211a14] bg-[#a9aaa4]" />
      <div className="absolute right-[14%] top-[25%] h-[8px] w-[10px] bg-[#f6d365]" />
      <div className="absolute right-[14%] top-[43%] h-[8px] w-[10px] bg-[#f06a43]" />
      <div className="absolute bottom-0 h-[12%] w-full bg-[#a9aaa4]" />
    </PixelBox>
  );
}

function WaterDispenser() {
  return (
    <PixelBox className="relative h-full w-full bg-[#e9e7df]">
      <div className="absolute left-[22%] top-[8%] h-[30%] w-[56%] border border-[#211a14] bg-[#bcecff]">
        <div className="h-[36%] bg-white/70" />
        <div className="absolute bottom-0 h-[18%] w-full bg-[#6eb6d6]" />
      </div>
      <div className="absolute left-[24%] top-[44%] h-[24%] w-[52%] border border-[#211a14] bg-[#a9aaa4]">
        <div className="absolute left-[42%] top-[35%] h-[8px] w-[8px] bg-[#2e6f8f]" />
      </div>
      <div className="absolute bottom-[8%] left-[20%] h-[18%] w-[60%] border border-[#211a14] bg-[#d8d7cb]" />
      <div className="absolute bottom-0 h-[6%] w-full bg-[#a9aaa4]" />
    </PixelBox>
  );
}

function Sink() {
  return (
    <div className="h-full w-full border border-[#211a14] bg-[#d8d7cb] p-4 shadow-[5px_5px_0_rgba(0,0,0,.22)]">
      <div className="relative h-full w-full border border-[#60635f] bg-[#60635f]">
        <div className="absolute left-[12%] top-[12%] h-[26%] w-[54%] bg-[#a9aaa4]" />
        <div className="absolute right-[10%] top-[8%] h-[34%] w-[8px] bg-[#211a14]" />
        <div className="absolute right-[4%] top-[34%] h-[8px] w-[22px] bg-[#211a14]" />
      </div>
    </div>
  );
}

function DishRack() {
  return (
    <PixelBox className="relative grid h-full w-full grid-cols-4 gap-2 bg-[#c4b59c] p-3">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="border border-[#9aa3a8] bg-[#e8f0f2]">
          <div className="h-[28%] bg-white" />
        </div>
      ))}
      <div className="absolute inset-x-[8%] bottom-[12%] h-[4px] bg-[#6c5a42]" />
    </PixelBox>
  );
}

function MugShelf() {
  return (
    <div className="relative h-full w-full border border-[#211a14] bg-[#bd7432] shadow-[5px_5px_0_rgba(0,0,0,0.22)]">
      <div className="absolute inset-x-0 top-0 h-[8px] bg-[#e0a453]" />
      <div className="absolute inset-x-0 bottom-0 h-[10px] bg-[#6c3d1e]" />
      <div className="flex h-full items-center justify-around">
        {Array.from({ length: 7 }).map((_, index) => (
          <div key={index} className="h-[68%] w-[16px] border border-[#211a14] bg-[#1f2427]">
            <div className="h-[22%] bg-[#555d62]" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ExitDoor() {
  return (
    <PixelBox className="relative h-full w-full bg-[#f7f1df]">
      <div className="absolute inset-[6%] border border-[#211a14] bg-[#fff8e8]">
        <div className="absolute left-[8%] top-[8%] h-[28%] w-[36%] border border-[#d7c3a0] bg-white" />
        <div className="absolute right-[8%] top-[8%] h-[28%] w-[36%] border border-[#d7c3a0] bg-[#efe2c7]" />
        <div className="absolute left-[8%] bottom-[8%] h-[38%] w-[36%] border border-[#d7c3a0] bg-[#efe2c7]" />
        <div className="absolute right-[8%] bottom-[8%] h-[38%] w-[36%] border border-[#d7c3a0] bg-[#d7c3a0]" />
        <div className="absolute right-[13%] top-[48%] h-[8px] w-[8px] bg-[#bd7432]" />
      </div>
      <div className="absolute right-0 top-0 h-full w-[10%] bg-[#a98762]" />
    </PixelBox>
  );
}
