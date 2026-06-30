"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CanteenMap from "@/components/CanteenMap";
import type { UserProfile } from "@/types";

export default function CanteenPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const params = new URLSearchParams(window.location.search);
      const profileParam = params.get("profile");
      const nameProfile = window.name.startsWith("canteenProfile:")
        ? window.name.slice("canteenProfile:".length)
        : null;
      let stored = profileParam ?? nameProfile;

      try {
        stored =
          profileParam ??
          nameProfile ??
          localStorage.getItem("canteenProfile") ??
          sessionStorage.getItem("canteenProfile");
      } catch (error) {
        console.warn("[canteen] Web Storage 읽기 실패, URL fallback을 사용합니다.", error);
      }

      if (!stored) {
        console.warn("[canteen] 저장된 프로필이 없어 메인으로 이동합니다.");
        router.replace("/");
        return;
      }

      try {
        const parsedProfile = JSON.parse(stored) as UserProfile;
        const serializedProfile = JSON.stringify(parsedProfile);

        try {
          localStorage.setItem("canteenProfile", serializedProfile);
          sessionStorage.setItem("canteenProfile", serializedProfile);
        } catch (error) {
          console.warn("[canteen] Web Storage 저장 실패, 현재 세션 프로필로 계속 진행합니다.", error);
        }
        setProfile(parsedProfile);
        window.name = `canteenProfile:${serializedProfile}`;

        if (profileParam) {
          window.history.replaceState(null, "", "/canteen");
        }
      } catch (error) {
        console.error("[canteen] 프로필 파싱 실패", error);
        router.replace("/");
      }
    });
  }, [router]);

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f7f9] text-[#1e2430]">
        <p className="font-bold">입장 정보를 불러오는 중입니다.</p>
      </main>
    );
  }

  return <CanteenMap profile={profile} />;
}
