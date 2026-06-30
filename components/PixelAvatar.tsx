"use client";

import type { AvatarDirection, AvatarOptions } from "@/types";

type PixelAvatarProps = {
  avatar: AvatarOptions;
  direction?: AvatarDirection;
  size?: "sm" | "md" | "lg";
};

const skinColors: Record<AvatarOptions["skin"], string> = {
  light: "#f2c7a3",
  medium: "#d99a72",
  tan: "#aa6f48",
  dark: "#74462f"
};

const hairColors: Record<string, string> = {
  black: "#2a211c",
  brown: "#8b5a3c",
  blonde: "#f0c66b",
  ash: "#8d99ae",
  rose: "#cf6f7d"
};

const topColors: Record<string, string> = {
  hoodie: "#5aa9e6",
  shirt: "#ffffff",
  sweatshirt: "#ef476f",
  knit: "#9b5de5",
  tee: "#2a9d8f"
};

const bottomColors: Record<string, string> = {
  jeans: "#2b6cb0",
  slacks: "#30343f",
  shorts: "#f4a261",
  skirt: "#e76f51",
  jogger: "#4a5568"
};

const shoeColors: Record<string, string> = {
  sneakers: "#f8fafc",
  "dress-shoes": "#2f1b12",
  slides: "#06d6a0",
  boots: "#7f5539",
  canvas: "#118ab2"
};

const outline = "#211a14";

function shade(color: string, amount: number) {
  const hex = color.replace("#", "");
  const numeric = Number.parseInt(hex, 16);
  const r = Math.min(255, Math.max(0, (numeric >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((numeric >> 8) & 255) + amount));
  const b = Math.min(255, Math.max(0, (numeric & 255) + amount));
  return `#${[r, g, b].map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

export default function PixelAvatar({
  avatar,
  direction = "front",
  size = "md"
}: PixelAvatarProps) {
  const scale = size === "lg" ? 246 : size === "sm" ? 58 : 82;
  const skin = skinColors[avatar.skin] ?? skinColors.medium;
  const hair = hairColors[avatar.hairColor] ?? hairColors.black;
  const top = topColors[avatar.top] ?? topColors.hoodie;
  const bottom = bottomColors[avatar.bottom] ?? bottomColors.jeans;
  const shoes = shoeColors[avatar.shoes] ?? shoeColors.sneakers;
  const skinLight = shade(skin, 24);
  const skinDark = shade(skin, -34);
  const isBack = direction === "back";
  const isSide = direction === "left" || direction === "right";
  const lookingLeft = direction === "left";
  const lookingRight = direction === "right";
  const eyeOffset = lookingLeft ? -4 : lookingRight ? 4 : 0;

  return (
    <svg
      aria-label="캐릭터 미리보기"
      viewBox="0 0 120 168"
      width={scale}
      height={Math.round(scale * 1.4)}
      className="drop-shadow-[0_12px_0_rgba(36,51,58,0.16)]"
      shapeRendering="crispEdges"
    >
      <ellipse cx="62" cy="158" rx="34" ry="7" fill="rgba(36,51,58,0.22)" />

      {avatar.accessory === "scarf" && (
        <>
          <path d="M42 70 C51 78 70 78 79 70 L82 85 C70 92 50 92 38 85 Z" fill="#ff9f1c" />
          <path d="M72 78 L86 117 L75 119 L64 84 Z" fill="#ffbf69" />
        </>
      )}

      {renderLegs(avatar.bottom, bottom)}
      {renderShoes(avatar.shoes, shoes)}
      {renderTop(avatar.top, top, skin)}

      {renderHair(avatar.gender, avatar.hairStyle, hair, direction, "back")}

      {!isBack && (
        <>
          <path d="M33 45 C33 25 45 14 60 14 C76 14 88 26 87 47 L84 66 C81 80 72 85 60 85 C48 85 39 80 36 66 Z" fill={skin} stroke={outline} strokeWidth="2" />
          <path d="M38 38 C42 24 52 19 62 20 L59 32 C51 33 45 37 42 47 L42 65 L36 65 Z" fill={skinLight} />
          <path d="M75 28 C83 36 86 50 82 66 C79 78 72 82 63 84 L67 70 C75 66 78 57 76 44 Z" fill={skinDark} opacity="0.55" />
          <rect x="42" y="72" width="36" height="18" fill={skin} stroke={outline} strokeWidth="2" />
        </>
      )}

      {isBack && (
        <rect x="42" y="72" width="36" height="18" fill={skinDark} stroke={outline} strokeWidth="2" />
      )}

      {renderHair(avatar.gender, avatar.hairStyle, hair, direction, "front")}

      {!isBack && (
        <>
          <rect x={47 + eyeOffset} y="49" width="6" height="7" fill="#263238" />
          <rect x={67 + eyeOffset} y="49" width="6" height="7" fill="#263238" />
          <path d="M53 65 Q60 71 68 65" fill="none" stroke="#8f5144" strokeWidth="3" strokeLinecap="round" />
          <rect x={48 + eyeOffset} y="50" width="2" height="2" fill="#ffffff" />
          <rect x={68 + eyeOffset} y="50" width="2" height="2" fill="#ffffff" />
        </>
      )}

      {renderAccessory(avatar.accessory, direction)}
    </svg>
  );
}

function renderHair(
  gender: AvatarOptions["gender"],
  style: string,
  color: string,
  direction: AvatarDirection,
  layer: "back" | "front"
) {
  const light = shade(color, 28);
  const dark = shade(color, -34);
  const isBack = direction === "back";
  const isSide = direction === "left" || direction === "right";
  const sideSign = direction === "left" ? -1 : 1;

  if (layer === "back") {
    if (isBack) {
      return (
        <>
          <path d="M28 42 C29 21 43 10 60 10 C80 10 94 24 92 46 L88 100 C77 112 43 112 32 100 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M35 44 C35 28 47 18 63 17 C51 31 48 68 48 104 L33 101 Z" fill={light} opacity="0.42" />
          <path d="M77 17 C91 31 92 60 88 100 C82 108 74 111 64 112 C76 80 80 45 77 17 Z" fill={dark} opacity="0.55" />
        </>
      );
    }

    if (style === "long-straight" || style === "wave") {
      return (
        <>
          <path d="M29 45 C29 23 43 11 60 11 C79 11 92 25 91 48 L87 101 C78 109 42 109 33 101 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M33 46 C35 31 47 20 62 19 C51 34 47 70 48 104 L34 101 Z" fill={light} opacity="0.32" />
          <path d="M78 22 C90 36 90 68 86 101 L70 108 C78 80 80 48 78 22 Z" fill={dark} opacity="0.45" />
        </>
      );
    }

    if (style === "ponytail") {
      const ponytailPath =
        direction === "left"
          ? "M34 45 C12 55 13 84 32 92 C26 72 34 56 44 49 Z"
          : "M86 45 C108 55 107 84 88 92 C94 72 86 56 76 49 Z";
      return <path d={ponytailPath} fill={color} stroke={outline} strokeWidth="2" />;
    }

    return null;
  }

  if (isSide) {
    const faceSide = 60 + sideSign * 6;
    return (
      <>
        <path d={`M${60 - sideSign * 26} 39 C${60 - sideSign * 20} 20 ${60 - sideSign * 5} 12 ${60 + sideSign * 13} 17 C${60 + sideSign * 25} 21 ${60 + sideSign * 30} 34 ${60 + sideSign * 24} 49 C${60 + sideSign * 9} 41 ${60 - sideSign * 9} 41 ${60 - sideSign * 24} 53 Z`} fill={color} stroke={outline} strokeWidth="2" />
        <path d={`M${faceSide - sideSign * 16} 35 L${faceSide - sideSign * 4} 28 L${faceSide + sideSign * 12} 34`} fill="none" stroke={light} strokeWidth="3" />
        {(style === "long-straight" || style === "bob" || style === "wave") && (
          <path d={`M${60 - sideSign * 26} 48 L${60 - sideSign * 20} 86 L${60 - sideSign * 6} 91 L${60 - sideSign * 8} 49 Z`} fill={color} stroke={outline} strokeWidth="2" />
        )}
      </>
    );
  }

  if (gender === "female") {
    if (style === "long-straight") {
      return (
        <>
          <path d="M33 42 C36 24 49 14 62 14 C78 15 88 28 87 46 C73 37 49 37 34 51 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M35 46 L45 38 L61 34 L83 36" fill="none" stroke={light} strokeWidth="3" />
          <rect x="31" y="49" width="10" height="35" fill={color} stroke={outline} strokeWidth="2" />
          <rect x="79" y="49" width="10" height="35" fill={dark} stroke={outline} strokeWidth="2" />
        </>
      );
    }
    if (style === "bob") {
      return (
        <>
          <path d="M28 42 C30 21 44 12 60 12 C78 12 91 24 92 45 L87 75 C72 82 48 82 33 75 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M35 37 C50 28 68 28 86 35 L86 47 C66 40 49 40 34 50 Z" fill={light} opacity="0.5" />
          <path d="M80 30 L92 45 L87 75 L76 78 Z" fill={dark} opacity="0.45" />
        </>
      );
    }
    if (style === "ponytail") {
      return (
        <>
          <path d="M34 40 C39 22 55 13 72 17 C85 20 92 31 88 47 C71 40 52 40 34 52 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M37 39 C48 28 63 26 85 35" fill="none" stroke={light} strokeWidth="3" />
          <rect x="80" y="42" width="10" height="8" fill="#ffd166" stroke={outline} strokeWidth="1" />
        </>
      );
    }
    if (style === "wave") {
      return (
        <>
          <path d="M30 47 C28 28 43 13 61 13 C80 13 93 29 90 49 C75 38 50 38 33 53 Z" fill={color} stroke={outline} strokeWidth="2" />
          <path d="M36 43 C47 32 61 31 84 38" fill="none" stroke={light} strokeWidth="4" />
          <rect x="30" y="54" width="9" height="30" fill={color} stroke={outline} strokeWidth="2" />
          <rect x="80" y="54" width="9" height="30" fill={dark} stroke={outline} strokeWidth="2" />
        </>
      );
    }
    return (
      <>
        <path d="M34 39 C39 19 55 11 72 15 C86 19 94 32 90 48 C73 38 53 38 35 51 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M33 47 L43 39 L58 37" fill="none" stroke={light} strokeWidth="3" />
      </>
    );
  }

  if (style === "parted") {
    return (
      <>
        <path d="M32 39 C37 19 55 11 75 17 C86 21 92 32 89 47 C75 36 63 33 54 35 C47 37 40 43 33 51 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M58 21 L54 46" stroke={light} strokeWidth="4" />
      </>
    );
  }
  if (style === "dandy") {
    return <path d="M31 43 C34 22 50 12 68 14 C85 16 94 29 89 49 C72 41 52 39 34 53 Z" fill={color} stroke={outline} strokeWidth="2" />;
  }
  if (style === "sport") {
    return (
      <>
        <path d="M36 35 C41 21 55 14 70 17 C82 20 89 29 87 43 C70 37 52 37 36 45 Z" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="38" y="31" width="44" height="8" fill={dark} opacity="0.35" />
      </>
    );
  }
  if (style === "two-block") {
    return (
      <>
        <path d="M31 42 C35 20 52 11 72 16 C86 20 93 32 88 49 C72 41 50 40 33 51 Z" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="29" y="44" width="11" height="17" fill={dark} opacity="0.72" />
        <rect x="80" y="44" width="11" height="17" fill={dark} opacity="0.72" />
      </>
    );
  }
  return <path d="M33 40 C37 21 52 13 68 15 C82 17 91 29 88 47 C72 39 51 39 34 51 Z" fill={color} stroke={outline} strokeWidth="2" />;
}

function renderTop(style: string, color: string, skin: string) {
  const light = shade(color, 28);
  const dark = shade(color, -38);
  if (style === "hoodie") {
    return (
      <>
        <path d="M30 83 C39 73 81 73 90 83 L99 131 L21 131 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M30 83 C42 78 77 78 90 83 L86 94 C72 89 48 89 34 94 Z" fill={light} />
        <path d="M80 91 L99 131 L82 131 Z" fill={dark} opacity="0.75" />
        <path d="M45 82 L52 96 L68 96 L75 82" fill="none" stroke="#ffffff" strokeWidth="3" />
        <rect x="47" y="108" width="26" height="14" fill={shade(color, 18)} stroke={outline} strokeWidth="1" />
        <rect x="18" y="88" width="17" height="40" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="85" y="88" width="17" height="40" fill={dark} stroke={outline} strokeWidth="2" />
      </>
    );
  }
  if (style === "shirt") {
    return (
      <>
        <path d="M30 83 L45 75 L60 87 L75 75 L90 83 L96 131 L24 131 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M30 83 L45 75 L60 87 L75 75 L90 83 L86 94 C72 90 48 90 34 94 Z" fill={light} opacity="0.8" />
        <path d="M60 88 L60 130" stroke="#8ecae6" strokeWidth="3" />
        <circle cx="60" cy="100" r="2" fill="#8ecae6" />
        <circle cx="60" cy="113" r="2" fill="#8ecae6" />
        <rect x="18" y="90" width="17" height="35" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="85" y="90" width="17" height="35" fill={dark} stroke={outline} strokeWidth="2" />
      </>
    );
  }
  if (style === "knit") {
    return (
      <>
        <path d="M29 83 C42 75 78 75 91 83 L98 131 L22 131 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M32 86 L84 86 L88 96 L30 96 Z" fill={light} />
        <path d="M37 91 L50 124 M53 91 L66 124 M69 91 L82 124" stroke="rgba(255,255,255,0.28)" strokeWidth="4" />
        <rect x="17" y="89" width="18" height="39" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="85" y="89" width="18" height="39" fill={dark} stroke={outline} strokeWidth="2" />
      </>
    );
  }
  if (style === "tee") {
    return (
      <>
        <path d="M31 83 L45 77 C52 84 68 84 75 77 L89 83 L94 128 L26 128 Z" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="17" y="89" width="18" height="24" fill={color} stroke={outline} strokeWidth="2" />
        <rect x="85" y="89" width="18" height="24" fill={dark} stroke={outline} strokeWidth="2" />
        <rect x="20" y="113" width="13" height="15" fill={skin} stroke={outline} strokeWidth="1" />
        <rect x="87" y="113" width="13" height="15" fill={skin} stroke={outline} strokeWidth="1" />
      </>
    );
  }
  return (
    <>
      <path d="M29 83 C42 75 78 75 91 83 L98 131 L22 131 Z" fill={color} stroke={outline} strokeWidth="2" />
      <path d="M42 84 Q60 94 78 84" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="5" />
      <rect x="17" y="88" width="18" height="40" fill={color} stroke={outline} strokeWidth="2" />
      <rect x="85" y="88" width="18" height="40" fill={dark} stroke={outline} strokeWidth="2" />
    </>
  );
}

function renderLegs(style: string, color: string) {
  const light = shade(color, 25);
  const dark = shade(color, -40);
  if (style === "skirt") {
    return (
      <>
        <path d="M35 124 L85 124 L94 148 L26 148 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M38 127 L78 127 L82 134 L35 134 Z" fill={light} />
        <path d="M75 127 L94 148 L78 148 Z" fill={dark} />
        <rect x="39" y="145" width="15" height="13" fill="#d99a72" stroke={outline} strokeWidth="1" />
        <rect x="66" y="145" width="15" height="13" fill="#d99a72" stroke={outline} strokeWidth="1" />
      </>
    );
  }
  if (style === "shorts") {
    return (
      <>
        <path d="M30 124 L58 124 L55 146 L29 146 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M62 124 L90 124 L91 146 L65 146 Z" fill={dark} stroke={outline} strokeWidth="2" />
        <rect x="36" y="144" width="16" height="14" rx="6" fill="#d99a72" />
        <rect x="68" y="144" width="16" height="14" rx="6" fill="#d99a72" />
      </>
    );
  }
  if (style === "jogger") {
    return (
      <>
        <path d="M32 124 L57 124 L54 154 L31 154 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M63 124 L88 124 L89 154 L66 154 Z" fill={dark} stroke={outline} strokeWidth="2" />
        <rect x="31" y="149" width="23" height="5" fill="rgba(255,255,255,0.25)" />
        <rect x="66" y="149" width="23" height="5" fill="rgba(255,255,255,0.25)" />
      </>
    );
  }
  if (style === "slacks") {
    return (
      <>
        <path d="M33 124 L58 124 L55 155 L31 155 Z" fill={color} stroke={outline} strokeWidth="2" />
        <path d="M62 124 L87 124 L89 155 L65 155 Z" fill={dark} stroke={outline} strokeWidth="2" />
        <path d="M45 126 L43 154 M76 126 L78 154" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      </>
    );
  }
  return (
    <>
      <path d="M33 124 L58 124 L55 155 L31 155 Z" fill={color} stroke={outline} strokeWidth="2" />
      <path d="M62 124 L87 124 L89 155 L65 155 Z" fill={dark} stroke={outline} strokeWidth="2" />
      <path d="M35 134 L55 134 M65 134 L85 134" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
    </>
  );
}

function renderShoes(style: string, color: string) {
  const light = shade(color, 28);
  const dark = shade(color, -36);
  if (style === "slides") {
    return (
      <>
        <rect x="27" y="154" width="31" height="8" fill={color} stroke={outline} strokeWidth="1" />
        <rect x="62" y="154" width="31" height="8" fill={dark} stroke={outline} strokeWidth="1" />
        <path d="M31 156 L53 156 M66 156 L88 156" stroke="#ffffff" strokeWidth="2" />
      </>
    );
  }
  if (style === "boots") {
    return (
      <>
        <path d="M28 149 L55 149 L59 162 L26 162 Z" fill={color} stroke={outline} strokeWidth="1" />
        <path d="M65 149 L92 149 L94 162 L61 162 Z" fill={dark} stroke={outline} strokeWidth="1" />
      </>
    );
  }
  if (style === "dress-shoes") {
    return (
      <>
        <path d="M27 154 L56 154 C61 154 62 162 55 162 L25 162 Z" fill={color} stroke={outline} strokeWidth="1" />
        <path d="M64 154 L93 154 C99 154 98 162 91 162 L62 162 Z" fill={dark} stroke={outline} strokeWidth="1" />
      </>
    );
  }
  if (style === "canvas") {
    return (
      <>
        <rect x="26" y="153" width="32" height="9" fill={color} stroke={outline} strokeWidth="1" />
        <rect x="62" y="153" width="32" height="9" fill={dark} stroke={outline} strokeWidth="1" />
        <path d="M32 156 L50 156 M68 156 L86 156" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      </>
    );
  }
  return (
    <>
      <rect x="25" y="153" width="34" height="9" fill={color} stroke={outline} strokeWidth="1" />
      <rect x="61" y="153" width="34" height="9" fill={dark} stroke={outline} strokeWidth="1" />
      <rect x="29" y="154" width="18" height="3" fill={light} />
      <rect x="65" y="154" width="18" height="3" fill={light} />
      <rect x="48" y="153" width="11" height="9" fill="#ef476f" stroke={outline} strokeWidth="1" />
      <rect x="61" y="153" width="11" height="9" fill="#ef476f" stroke={outline} strokeWidth="1" />
    </>
  );
}

function renderAccessory(style: string, direction: AvatarDirection) {
  const isBack = direction === "back";
  const isSide = direction === "left" || direction === "right";

  if (style === "glasses") {
    if (isBack) return null;
    return (
      <>
        <rect x={isSide ? "47" : "42"} y="46" width={isSide ? "16" : "16"} height="12" fill="none" stroke="#263238" strokeWidth="3" />
        {!isSide && <rect x="62" y="46" width="16" height="12" fill="none" stroke="#263238" strokeWidth="3" />}
        {!isSide && <path d="M58 52 L62 52" stroke="#263238" strokeWidth="3" />}
      </>
    );
  }
  if (style === "sunglasses") {
    if (isBack) return null;
    return (
      <>
        <path d={isSide ? "M45 47 L64 48 L61 60 L47 59 Z" : "M40 47 L58 48 L55 60 L43 59 Z"} fill="#1f2937" stroke={outline} strokeWidth="1" />
        {!isSide && <path d="M62 48 L80 47 L77 59 L65 60 Z" fill="#1f2937" stroke={outline} strokeWidth="1" />}
        {!isSide && <path d="M57 51 L63 51" stroke="#1f2937" strokeWidth="3" />}
      </>
    );
  }
  if (style === "beanie") {
    return (
      <>
        <path d="M34 29 C39 12 82 12 87 29 L88 40 L32 40 Z" fill="#e63946" stroke={outline} strokeWidth="2" />
        <rect x="32" y="36" width="56" height="10" fill={isBack ? "#8f1f2d" : "#c1121f"} stroke={outline} strokeWidth="1" />
        <rect x="42" y="18" width="18" height="7" fill="#ff7b67" />
        <circle cx="60" cy="14" r="6" fill="#f77f00" stroke={outline} strokeWidth="1" />
      </>
    );
  }
  if (style === "cap") {
    return (
      <>
        <path d="M34 31 C40 15 80 15 86 31 L84 41 L36 41 Z" fill="#118ab2" stroke={outline} strokeWidth="2" />
        <rect x="43" y="22" width="18" height="7" fill="#4cc9f0" />
        {!isBack && (
          <path
            d={direction === "left" ? "M37 35 C20 35 15 42 20 48 C32 47 42 44 48 40 Z" : "M76 35 C94 35 101 42 100 48 C88 47 79 44 72 40 Z"}
            fill="#0f6f8f"
            stroke={outline}
            strokeWidth="1"
          />
        )}
      </>
    );
  }
  return null;
}
