"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { createClientId } from "@/lib/id";
import type { SnackSuggestion } from "@/types";

type SnackBoardModalProps = {
  open: boolean;
  onClose: () => void;
};

const storageKey = "snackSuggestions";

type LegacySnackSuggestion = SnackSuggestion & {
  name?: string;
  title?: string;
  imageUrl?: string;
};

function getSnackDisplayName(item: LegacySnackSuggestion) {
  return item.snackName || item.name || item.title || "이름 없는 간식";
}

function getSnackImageUrl(item: LegacySnackSuggestion) {
  return item.photoUrl || item.imageUrl || "";
}

function normalizeSnack(item: LegacySnackSuggestion): SnackSuggestion {
  return {
    id: item.id,
    snackName: getSnackDisplayName(item),
    photoUrl: getSnackImageUrl(item),
    reason: item.reason ?? "",
    likes: item.likes ?? 0,
    createdAt: item.createdAt ?? new Date().toISOString()
  };
}

function saveLocalSuggestions(next: SnackSuggestion[]) {
  localStorage.setItem(storageKey, JSON.stringify(next));
}

export default function SnackBoardModal({ open, onClose }: SnackBoardModalProps) {
  const [suggestions, setSuggestions] = useState<SnackSuggestion[]>([]);
  const [snackName, setSnackName] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [reason, setReason] = useState("");
  const [exportMessage, setExportMessage] = useState("");
  const [exporting, setExporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    queueMicrotask(() => {
      const stored = localStorage.getItem(storageKey);
      const localSuggestions = stored
        ? (JSON.parse(stored) as LegacySnackSuggestion[]).map(normalizeSnack)
        : [];
      setSuggestions(localSuggestions);
    });
  }, [open]);

  useEffect(() => {
    const client = supabase;
    if (!open || !client || !isSupabaseConfigured) return;

    const loadSnacks = async () => {
      const { data, error } = await client
        .from("snacks")
        .select("id,name,reason,image_url,likes,created_at")
        .order("likes", { ascending: false })
        .order("created_at", { ascending: false });

      if (error) {
        console.warn("[snacks] 목록 로드 실패", error.message);
        return;
      }

      const remoteSuggestions: SnackSuggestion[] = (data ?? []).map((row) => ({
        id: String(row.id),
        snackName: String(row.name),
        photoUrl: row.image_url ? String(row.image_url) : "",
        reason: row.reason ? String(row.reason) : "",
        likes: Number(row.likes ?? 0),
        createdAt: row.created_at ? String(row.created_at) : new Date().toISOString()
      }));

      setSuggestions(remoteSuggestions);
      saveLocalSuggestions(remoteSuggestions);
    };

    void loadSnacks();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose, open]);

  const sortedSuggestions = useMemo(
    () => [...suggestions].sort((a, b) => b.likes - a.likes || b.createdAt.localeCompare(a.createdAt)),
    [suggestions]
  );

  if (!open) return null;

  const persist = (next: SnackSuggestion[]) => {
    setSuggestions(next);
    saveLocalSuggestions(next);
  };

  const submit = async () => {
    if (!snackName.trim()) return;
    const nextSuggestion: SnackSuggestion = {
      id: createClientId("snack"),
      snackName: snackName.trim(),
      photoUrl: photoDataUrl,
      reason: reason.trim(),
      likes: 0,
      createdAt: new Date().toISOString()
    };
    persist([
      ...suggestions,
      nextSuggestion
    ]);

    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from("snacks").insert({
        id: nextSuggestion.id,
        name: nextSuggestion.snackName,
        reason: nextSuggestion.reason || null,
        image_url: nextSuggestion.photoUrl || null,
        likes: nextSuggestion.likes,
        created_at: nextSuggestion.createdAt
      });

      if (error) {
        console.warn("[snacks] 등록 DB 저장 실패", error.message);
      }
    }

    setSnackName("");
    setPhotoDataUrl("");
    setPhotoName("");
    setReason("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const selectPhoto = (file: File | undefined) => {
    if (!file) {
      setPhotoDataUrl("");
      setPhotoName("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPhotoDataUrl(typeof reader.result === "string" ? reader.result : "");
      setPhotoName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const like = async (id: string) => {
    let updatedLikes = 0;
    const next = suggestions.map((item) => {
      if (item.id !== id) return item;
      updatedLikes = item.likes + 1;
      return { ...item, likes: updatedLikes };
    });
    persist(next);

    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from("snacks").update({ likes: updatedLikes }).eq("id", id);
      if (error) {
        console.warn("[snacks] 좋아요 DB 업데이트 실패", error.message);
      }
    }
  };

  const downloadExcel = async () => {
    const XLSX = await import("xlsx");
    const rows = sortedSuggestions.map((item) => ({
      간식명: getSnackDisplayName(item),
      사진: getSnackImageUrl(item) ? "업로드됨" : "",
      "추천 이유": item.reason,
      좋아요: item.likes,
      작성일: item.createdAt
    }));
    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Snack Suggestions");
    const date = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(workbook, `snack-suggestions-${date}.xlsx`);
  };

  const exportToDatabase = async () => {
    if (!supabase || !isSupabaseConfigured || sortedSuggestions.length === 0) return;

    setExporting(true);
    setExportMessage("");

    const exportedAt = new Date().toISOString();
    const rows = sortedSuggestions.map((item) => ({
      id: item.id,
      name: getSnackDisplayName(item),
      reason: item.reason || null,
      image_url: getSnackImageUrl(item) || null,
      likes: item.likes,
      created_at: item.createdAt,
      exported_at: exportedAt
    }));

    const { error } = await supabase.from("snacks_export").upsert(rows, {
      onConflict: "id"
    });

    setExporting(false);
    setExportMessage(error ? `DB 내보내기 실패: ${error.message}` : "DB로 내보내기 완료");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/35 p-3 md:items-center md:justify-center">
      <div
        className="max-h-[88vh] w-full max-w-3xl overflow-hidden rounded-md bg-white shadow-2xl"
        onKeyDown={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-3 border-b border-black/10 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">간식 건의함</h2>
            <p className="text-sm text-black/55">좋아요 많은 순으로 정렬됩니다.</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={downloadExcel}
              className="rounded-md border border-black/15 px-3 py-2 text-sm font-bold hover:bg-black/5"
            >
              xlsx 다운로드
            </button>
            <button
              type="button"
              onClick={() => void exportToDatabase()}
              disabled={!isSupabaseConfigured || sortedSuggestions.length === 0 || exporting}
              className="hidden rounded-md border border-black/15 px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:bg-black/5 disabled:text-black/35 md:block"
            >
              {exporting ? "내보내는 중" : "DB로 내보내기"}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="간식 건의함 닫기"
              className="flex h-10 w-10 items-center justify-center rounded-md text-xl font-black hover:bg-black/5"
            >
              X
            </button>
          </div>
        </header>
        {exportMessage && (
          <p className={`mx-5 mt-3 rounded-md p-3 text-xs font-bold ${exportMessage.includes("실패") ? "bg-[#fee2e2] text-[#991b1b]" : "bg-[#dcfce7] text-[#166534]"}`}>
            {exportMessage}
          </p>
        )}
        <div className="grid max-h-[calc(88vh-73px)] gap-5 overflow-y-auto p-5 md:grid-cols-[300px_1fr]">
          <section className="space-y-3">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-black/70">간식 이름 *</span>
              <input
                value={snackName}
                onChange={(event) => setSnackName(event.target.value)}
                className="w-full rounded-md border border-black/15 px-3 py-3 text-[#1e2430] outline-none focus:border-[#2a9d8f] focus:ring-4 focus:ring-[#2a9d8f]/15"
                placeholder="간식 이름"
                autoComplete="off"
              />
            </label>
            <div className="block">
              <span className="mb-2 block text-sm font-bold text-black/70">사진 업로드(선택)</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(event) => selectPhoto(event.target.files?.[0])}
                className="hidden"
                tabIndex={-1}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full rounded-md border border-black/15 bg-[#ffd166] px-4 py-3 text-left font-bold text-[#1e2430] transition hover:bg-[#f4c14e]"
              >
                사진 업로드(선택)
              </button>
              <p className="mt-2 min-h-5 truncate text-xs font-semibold text-black/55">
                {photoName || "선택된 파일 없음"}
              </p>
            </div>
            {photoDataUrl && (
              <div className="rounded-md border border-black/10 bg-[#f6f7f9] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photoDataUrl} alt={photoName || "업로드한 간식 사진"} className="h-32 w-full rounded-md object-cover" />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="min-w-0 truncate text-xs font-semibold text-black/55">{photoName}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoDataUrl("");
                      setPhotoName("");
                      if (fileInputRef.current) fileInputRef.current.value = "";
                    }}
                    className="rounded-md px-2 py-1 text-xs font-bold hover:bg-black/5"
                  >
                    제거
                  </button>
                </div>
              </div>
            )}
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-black/70">추천 이유</span>
              <textarea
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                className="min-h-28 w-full resize-y rounded-md border border-black/15 px-3 py-3 text-[#1e2430] outline-none focus:border-[#2a9d8f] focus:ring-4 focus:ring-[#2a9d8f]/15"
                placeholder="추천 이유를 적어주세요"
              />
            </label>
            <button
              type="button"
              onClick={() => void submit()}
              disabled={!snackName.trim()}
              className="w-full rounded-md bg-[#2a9d8f] px-4 py-3 font-bold text-white disabled:cursor-not-allowed disabled:bg-black/20"
            >
              등록
            </button>
          </section>
          <section className="space-y-3">
            {sortedSuggestions.length === 0 && (
              <p className="rounded-md bg-[#f6f7f9] p-4 text-sm text-black/60">아직 등록된 간식이 없습니다.</p>
            )}
            {sortedSuggestions.map((item) => {
              const snackNameText = getSnackDisplayName(item);
              const imageUrl = getSnackImageUrl(item);

              return (
              <article key={item.id} className="grid grid-cols-[72px_1fr] gap-3 rounded-md border border-black/10 p-3">
                <div className="flex h-[72px] w-[72px] items-center justify-center overflow-hidden rounded-md bg-[#e5e7eb]">
                  {imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imageUrl} alt={snackNameText} className="h-full w-full object-cover" />
                  ) : (
                    <div aria-label="사진 없음" role="img" className="flex h-full w-full items-center justify-center bg-[#e5e7eb] text-4xl font-black text-[#9ca3af]">
                      X
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="break-words text-base font-black text-[#1e2430]">{snackNameText}</h3>
                    <button type="button" onClick={() => void like(item.id)} className="rounded-md bg-[#ffd166] px-3 py-1 text-sm font-bold">
                      좋아요 {item.likes}
                    </button>
                  </div>
                  <p className="mt-1 break-words text-sm text-black/65">{item.reason}</p>
                </div>
              </article>
              );
            })}
          </section>
        </div>
      </div>
    </div>
  );
}
