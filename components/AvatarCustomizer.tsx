"use client";

import { useMemo, useState } from "react";
import type { AvatarOptions, Gender } from "@/types";
import PixelAvatar from "./PixelAvatar";

type AvatarCustomizerProps = {
  nickname: string;
  avatar: AvatarOptions;
  onNicknameChange: (nickname: string) => void;
  onAvatarChange: (avatar: AvatarOptions) => void;
};

type TabId = "gender" | "skin" | "hair" | "top" | "bottom" | "shoes" | "accessory";

type Item = {
  id: string;
  label: string;
  note?: string;
};

const tabs: Array<{ id: TabId; label: string }> = [
  { id: "gender", label: "Gender" },
  { id: "skin", label: "Skin" },
  { id: "hair", label: "Hair" },
  { id: "top", label: "Top" },
  { id: "bottom", label: "Bottom" },
  { id: "shoes", label: "Shoes" },
  { id: "accessory", label: "Accessory" }
];

const skinOptions: Item[] = [
  { id: "light", label: "밝음" },
  { id: "medium", label: "보통" },
  { id: "tan", label: "약간 어두움" },
  { id: "dark", label: "어두움" }
];

const hairStyles: Record<Gender, Item[]> = {
  female: [
    { id: "long-straight", label: "긴 생머리" },
    { id: "bob", label: "단발" },
    { id: "ponytail", label: "포니테일" },
    { id: "wave", label: "웨이브" },
    { id: "pixie", label: "숏컷" }
  ],
  male: [
    { id: "short", label: "숏컷" },
    { id: "parted", label: "가르마" },
    { id: "dandy", label: "댄디컷" },
    { id: "sport", label: "스포츠컷" },
    { id: "two-block", label: "투블럭" }
  ]
};

const hairColors: Item[] = [
  { id: "black", label: "블랙" },
  { id: "brown", label: "브라운" },
  { id: "blonde", label: "블론드" },
  { id: "ash", label: "애쉬" },
  { id: "rose", label: "로즈" }
];

const topOptions: Item[] = [
  { id: "hoodie", label: "후드티", note: "캥거루 포켓" },
  { id: "shirt", label: "셔츠", note: "카라와 단추" },
  { id: "sweatshirt", label: "맨투맨", note: "라운드넥" },
  { id: "knit", label: "니트", note: "짜임 패턴" },
  { id: "tee", label: "반팔", note: "가벼운 핏" }
];

const bottomOptions: Item[] = [
  { id: "jeans", label: "청바지" },
  { id: "slacks", label: "슬랙스" },
  { id: "shorts", label: "반바지" },
  { id: "skirt", label: "스커트", note: "여성" },
  { id: "jogger", label: "조거팬츠" }
];

const shoesOptions: Item[] = [
  { id: "sneakers", label: "운동화" },
  { id: "dress-shoes", label: "구두" },
  { id: "slides", label: "슬리퍼" },
  { id: "boots", label: "부츠" },
  { id: "canvas", label: "캔버스화" }
];

const accessoryOptions: Item[] = [
  { id: "glasses", label: "안경", note: "둥근 프레임" },
  { id: "sunglasses", label: "선글라스", note: "짙은 렌즈" },
  { id: "beanie", label: "비니", note: "머리 위 착용" },
  { id: "cap", label: "볼캡", note: "챙 있는 모자" },
  { id: "scarf", label: "머플러", note: "목 둘레 포인트" }
];

const hairColorSwatches: Record<string, string> = {
  black: "#2a211c",
  brown: "#8b5a3c",
  blonde: "#f0c66b",
  ash: "#8d99ae",
  rose: "#cf6f7d"
};

const skinSwatches: Record<string, string> = {
  light: "#f2c7a3",
  medium: "#d99a72",
  tan: "#aa6f48",
  dark: "#74462f"
};

function titleForTab(tab: TabId) {
  const titles: Record<TabId, string> = {
    gender: "성별 선택",
    skin: "피부색 선택",
    hair: "헤어 스타일",
    top: "상의",
    bottom: "하의",
    shoes: "신발",
    accessory: "악세사리"
  };
  return titles[tab];
}

export default function AvatarCustomizer({
  nickname,
  avatar,
  onNicknameChange,
  onAvatarChange
}: AvatarCustomizerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("gender");

  const activeItems = useMemo(() => {
    if (activeTab === "skin") return skinOptions;
    if (activeTab === "hair") return hairStyles[avatar.gender];
    if (activeTab === "top") return topOptions;
    if (activeTab === "bottom") return bottomOptions;
    if (activeTab === "shoes") return shoesOptions;
    if (activeTab === "accessory") return accessoryOptions;
    return [];
  }, [activeTab, avatar.gender]);

  const selectGender = (gender: Gender) => {
    onAvatarChange({
      ...avatar,
      gender,
      hairStyle: hairStyles[gender][0].id,
      bottom: gender === "male" && avatar.bottom === "skirt" ? "jogger" : avatar.bottom
    });
  };

  const selectedValue = (tab: TabId) => {
    if (tab === "skin") return avatar.skin;
    if (tab === "hair") return avatar.hairStyle;
    if (tab === "top") return avatar.top;
    if (tab === "bottom") return avatar.bottom;
    if (tab === "shoes") return avatar.shoes;
    if (tab === "accessory") return avatar.accessory;
    return avatar.gender;
  };

  const applyItem = (id: string) => {
    if (activeTab === "skin") onAvatarChange({ ...avatar, skin: id as AvatarOptions["skin"] });
    if (activeTab === "hair") onAvatarChange({ ...avatar, hairStyle: id });
    if (activeTab === "top") onAvatarChange({ ...avatar, top: id });
    if (activeTab === "bottom") onAvatarChange({ ...avatar, bottom: id });
    if (activeTab === "shoes") onAvatarChange({ ...avatar, shoes: id });
    if (activeTab === "accessory") onAvatarChange({ ...avatar, accessory: id });
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#9bd8ca] text-[#24333a]">
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_14%,rgba(255,255,255,0.65),transparent_28%),radial-gradient(circle_at_86%_22%,rgba(255,209,102,0.45),transparent_30%),linear-gradient(180deg,#b9eadf_0%,#f8e7b4_100%)]" />
      <div className="relative z-10 grid min-h-screen gap-5 p-4 pb-28 lg:grid-cols-[180px_minmax(360px,1fr)_430px] lg:p-8">
        <aside className="flex gap-2 overflow-x-auto rounded-md border-4 border-white/70 bg-white/55 p-2 shadow-[0_10px_0_rgba(36,51,58,0.12)] backdrop-blur lg:flex-col lg:overflow-visible">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-w-28 touch-manipulation rounded-md px-4 py-3 text-left text-sm font-black transition ${
                activeTab === tab.id
                  ? "bg-[#ffcf5c] text-[#24333a] shadow-[inset_0_-4px_0_rgba(0,0,0,0.12)]"
                  : "bg-white/80 text-[#47616b] hover:bg-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        <section className="rounded-md border-4 border-white/80 bg-[#fff9e8]/90 p-4 shadow-[0_12px_0_rgba(36,51,58,0.12)] lg:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black text-[#2a9d8f]">Canteen Metaverse</p>
              <h1 className="mt-1 text-3xl font-black tracking-normal">캐릭터 만들기</h1>
            </div>
            <label className="block min-w-0 sm:w-64" htmlFor="nickname">
              <span className="text-sm font-black">닉네임</span>
              <input
                id="nickname"
                value={nickname}
                onChange={(event) => onNicknameChange(event.target.value)}
                maxLength={16}
                className="mt-2 w-full rounded-md border-[3px] border-[#8ecae6] bg-white px-4 py-3 font-bold outline-none focus:border-[#2a9d8f] focus:ring-4 focus:ring-white"
                placeholder="예: 민지"
              />
            </label>
          </div>

          <div className="mt-6 rounded-md bg-white/75 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-black">{titleForTab(activeTab)}</h2>
                <p className="mt-1 text-sm font-semibold text-[#63747a]">선택하면 오른쪽 미리보기에 바로 반영됩니다.</p>
              </div>
            </div>

            {activeTab === "gender" ? (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {([
                  ["female", "여성", "부드러운 실루엣"],
                  ["male", "남성", "단정한 실루엣"]
                ] as const).map(([value, label, note]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => selectGender(value)}
                    className={`touch-manipulation rounded-md border-4 p-5 text-left transition ${
                      avatar.gender === value
                        ? "border-[#2a9d8f] bg-[#d8f3dc]"
                        : "border-white bg-[#f7fbff] hover:border-[#8ecae6]"
                    }`}
                  >
                    <span className="block text-2xl font-black">{label}</span>
                    <span className="mt-2 block text-sm font-bold text-[#63747a]">{note}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-3">
                {activeItems.map((item) => {
                  const selected = selectedValue(activeTab) === item.id;
                  const isSkin = activeTab === "skin";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => applyItem(item.id)}
                      className={`min-h-28 touch-manipulation rounded-md border-4 p-4 text-left transition ${
                        selected ? "border-[#2a9d8f] bg-[#d8f3dc]" : "border-white bg-[#f7fbff] hover:border-[#8ecae6]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        {isSkin && (
                          <span
                            className="h-9 w-9 rounded-full border-4 border-white shadow"
                            style={{ backgroundColor: skinSwatches[item.id] }}
                          />
                        )}
                        <span className="text-lg font-black">{item.label}</span>
                      </span>
                      {item.note && <span className="mt-2 block text-sm font-bold text-[#63747a]">{item.note}</span>}
                    </button>
                  );
                })}
              </div>
            )}

            {activeTab === "hair" && (
              <div className="mt-6 border-t-4 border-white pt-5">
                <h3 className="text-base font-black">헤어 색상</h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {hairColors.map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() => onAvatarChange({ ...avatar, hairColor: color.id })}
                      className={`flex touch-manipulation items-center gap-2 rounded-md border-4 px-3 py-2 font-black ${
                        avatar.hairColor === color.id ? "border-[#2a9d8f] bg-white" : "border-white bg-[#f7fbff]"
                      }`}
                    >
                      <span
                        className="h-7 w-7 rounded-full border-[3px] border-white shadow"
                        style={{ backgroundColor: hairColorSwatches[color.id] }}
                      />
                      {color.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="flex flex-col rounded-md border-4 border-white/80 bg-[#e9f7f3]/90 p-5 text-center shadow-[0_12px_0_rgba(36,51,58,0.12)]">
          <div>
            <p className="text-sm font-black text-[#2a9d8f]">Preview</p>
            <h2 className="mt-1 break-words text-2xl font-black">{nickname.trim() || "익명 사원"}</h2>
          </div>
          <div className="mt-6 flex flex-1 items-end justify-center rounded-md bg-[linear-gradient(180deg,#bde0fe_0%,#fefae0_58%,#b7e4c7_58%,#95d5b2_100%)] p-4 shadow-inner">
            <PixelAvatar avatar={avatar} size="lg" />
          </div>
          <div className="mt-5 rounded-md bg-white/70 px-4 py-3 text-left text-sm font-bold text-[#47616b]">
            <p>성별: {avatar.gender === "female" ? "여성" : "남성"}</p>
            <p>헤어: {hairStyles[avatar.gender].find((item) => item.id === avatar.hairStyle)?.label}</p>
            <p>악세사리: {accessoryOptions.find((item) => item.id === avatar.accessory)?.label}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
