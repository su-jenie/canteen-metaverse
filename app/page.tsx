"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AvatarCustomizer from "@/components/AvatarCustomizer";
import { createClientId } from "@/lib/id";
import type { AvatarOptions, UserProfile } from "@/types";

const defaultAvatar: AvatarOptions = {
  gender: "female",
  skin: "medium",
  hairStyle: "long-straight",
  hairColor: "brown",
  top: "hoodie",
  bottom: "jeans",
  shoes: "sneakers",
  accessory: "glasses"
};

function getAnonymousUserId() {
  const existing = localStorage.getItem("anonymousUserId");
  if (existing) return existing;
  const next = createClientId();
  localStorage.setItem("anonymousUserId", next);
  return next;
}

export default function Home() {
  const router = useRouter();
  const [nickname, setNickname] = useState("");
  const [avatar, setAvatar] = useState<AvatarOptions>(defaultAvatar);

  const handleStart = () => {
    console.log("[canteen] handleStart 시작");

    const trimmedNickname = nickname.trim();
    if (!trimmedNickname) {
      window.alert("닉네임을 입력해주세요.");
      return;
    }

    let canteenUrl = "/canteen";

    try {
      let anonymousUserId = createClientId("anon");
      try {
        anonymousUserId = getAnonymousUserId();
      } catch (error) {
        console.warn("[canteen] anonymousUserId localStorage 접근 실패, 임시 ID를 사용합니다.", error);
      }

      const profile: UserProfile = {
        anonymousUserId,
        nickname: trimmedNickname,
        avatar
      };
      const serializedProfile = JSON.stringify(profile);
      canteenUrl = `/canteen?profile=${encodeURIComponent(serializedProfile)}`;

      try {
        localStorage.setItem("anonymousUserId", anonymousUserId);
        localStorage.setItem("canteenProfile", serializedProfile);
        sessionStorage.setItem("canteenProfile", serializedProfile);
        window.name = `canteenProfile:${serializedProfile}`;
      } catch (error) {
        console.warn("[canteen] Web Storage 저장 실패, URL fallback으로 입장합니다.", error);
        window.name = `canteenProfile:${serializedProfile}`;
      }
      console.log("[canteen] localStorage 저장 완료", profile);
      console.log("[canteen] router.push 호출");

      router.push(canteenUrl);

      window.setTimeout(() => {
        const hasProfileInUrl = new URLSearchParams(window.location.search).has("profile");
        if (window.location.pathname !== "/canteen" || !hasProfileInUrl) {
          window.location.href = canteenUrl;
        }
      }, 450);
    } catch (error) {
      console.error("[canteen] 캔틴 입장 실패", error);
      window.location.href = canteenUrl;
    }
  };

  return (
    <main className="relative">
      <AvatarCustomizer
        nickname={nickname}
        avatar={avatar}
        onNicknameChange={setNickname}
        onAvatarChange={setAvatar}
      />
      <div className="fixed bottom-5 left-5 right-5 z-50 lg:left-auto">
        <button
          type="button"
          onClick={handleStart}
          className="ml-auto block min-h-12 w-full touch-manipulation rounded-md bg-[#e76f51] px-6 py-4 text-base font-bold text-white shadow-lg shadow-black/10 lg:w-56"
        >
          캔틴 입장
        </button>
      </div>
    </main>
  );
}
