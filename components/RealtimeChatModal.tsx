"use client";

import { useEffect, useRef, useState } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { createClientId } from "@/lib/id";
import type { ChatMessage, UserProfile } from "@/types";

type RealtimeChatModalProps = {
  open: boolean;
  profile: UserProfile;
  peerNickname: string;
  onClose: () => void;
};

export default function RealtimeChatModal({
  open,
  profile,
  peerNickname,
  onClose
}: RealtimeChatModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [text, setText] = useState("");
  const channelRef = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    const client = supabase;
    if (!open || !client) return;

    const loadRecentMessages = async () => {
      const { data, error } = await client
        .from("messages")
        .select("id,user_id,nickname,text,created_at")
        .order("created_at", { ascending: false })
        .limit(30);

      if (error) {
        console.warn("[canteen-chat] 최근 메시지 로드 실패", error.message);
        return;
      }

      setMessages(
        (data ?? [])
          .reverse()
          .map((row) => ({
            id: String(row.id),
            fromUserId: String(row.user_id),
            fromNickname: String(row.nickname),
            text: String(row.text),
            createdAt: new Date(String(row.created_at)).getTime()
          }))
      );
    };

    void loadRecentMessages();

    const channel = client.channel("canteen-chat");
    channel
      .on("broadcast", { event: "message" }, ({ payload }) => {
        const nextMessage = payload as ChatMessage;
        setMessages((current) => {
          if (current.some((message) => message.id === nextMessage.id)) return current;
          return [...current, nextMessage].slice(-80);
        });
      })
      .subscribe();

    channelRef.current = channel;

    return () => {
      client.removeChannel(channel);
      channelRef.current = null;
    };
  }, [open]);

  if (!open) return null;

  const sendMessage = async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const message: ChatMessage = {
      id: createClientId("message"),
      fromUserId: profile.anonymousUserId,
      fromNickname: profile.nickname,
      text: trimmed,
      createdAt: Date.now()
    };

    setMessages((current) => [...current, message]);
    setText("");
    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from("messages").insert({
        id: message.id,
        user_id: message.fromUserId,
        nickname: message.fromNickname,
        text: message.text,
        created_at: new Date(message.createdAt).toISOString()
      });

      if (error) {
        console.warn("[canteen-chat] 메시지 저장 실패", error.message);
      }
    }

    await channelRef.current?.send({
      type: "broadcast",
      event: "message",
      payload: message
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/35 p-3 md:items-center md:justify-center">
      <div className="flex h-[78vh] w-full max-w-lg flex-col rounded-md bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <div>
            <h2 className="text-lg font-bold">실시간 채팅</h2>
            <p className="text-sm text-black/55">{peerNickname}님 근처</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-md px-3 py-2 font-bold hover:bg-black/5">
            닫기
          </button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto bg-[#f6f7f9] p-4">
          {!isSupabaseConfigured && (
            <p className="rounded-md bg-white p-3 text-sm text-[#9a3412]">
              Supabase 환경변수를 입력하면 다른 기기와 실시간 대화가 연결됩니다.
            </p>
          )}
          {messages.map((message) => {
            const mine = message.fromUserId === profile.anonymousUserId;
            return (
              <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[78%] rounded-md px-3 py-2 ${mine ? "bg-[#2a9d8f] text-white" : "bg-white"}`}>
                  <p className="text-xs font-bold opacity-75">{message.fromNickname}</p>
                  <p className="break-words text-sm">{message.text}</p>
                </div>
              </div>
            );
          })}
        </div>
        <form
          className="flex gap-2 border-t border-black/10 p-3"
          onSubmit={(event) => {
            event.preventDefault();
            void sendMessage();
          }}
        >
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            className="min-w-0 flex-1 rounded-md border border-black/15 px-3 py-3 outline-none focus:border-[#2a9d8f]"
            placeholder="메시지 입력"
            maxLength={200}
          />
          <button type="submit" className="rounded-md bg-[#264653] px-5 font-bold text-white">
            전송
          </button>
        </form>
      </div>
    </div>
  );
}
