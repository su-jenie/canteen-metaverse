"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { TouchEvent } from "react";
import type { RealtimeChannel } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { createClientId } from "@/lib/id";
import type { AvatarDirection, ChatMessage, PlayerState, UserProfile } from "@/types";
import CanteenMapObjects, {
  canteenMapSize,
  canteenObjects,
  type CanteenMapObject
} from "./CanteenMapObjects";
import MobileControls from "./MobileControls";
import PixelAvatar from "./PixelAvatar";
import SnackBoardModal from "./SnackBoardModal";

type CanteenMapProps = {
  profile: UserProfile;
};

type MapTouchList = TouchEvent<HTMLDivElement>["touches"];

const mapWidth = canteenMapSize.width;
const mapHeight = canteenMapSize.height;
const speed = 3.2;
const nearDistance = 115;
const interactionDistance = 150;
const zoomMin = 0.75;
const zoomMax = 1.5;
const playerHitbox = {
  width: 34,
  height: 34
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName) || target.isContentEditable;
}

function toPlayerBox(position: { x: number; y: number }) {
  return {
    left: position.x - playerHitbox.width / 2,
    right: position.x + playerHitbox.width / 2,
    top: position.y - playerHitbox.height,
    bottom: position.y
  };
}

function intersects(
  a: { left: number; right: number; top: number; bottom: number },
  b: { left: number; right: number; top: number; bottom: number }
) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function canMoveTo(position: { x: number; y: number }) {
  const box = toPlayerBox(position);
  const withinWalkableFloor =
    box.left >= 10 && box.right <= mapWidth - 10 && box.top >= 58 && box.bottom <= mapHeight - 10;

  if (!withinWalkableFloor) return false;

  return !canteenObjects.some((object) => {
    if (!object.collidable) return false;
    return intersects(box, {
      left: object.x,
      right: object.x + object.width,
      top: object.y,
      bottom: object.y + object.height
    });
  });
}

export default function CanteenMap({ profile }: CanteenMapProps) {
  const router = useRouter();
  const [position, setPosition] = useState({ x: 620, y: 730 });
  const [direction, setDirection] = useState<AvatarDirection>("front");
  const [remotePlayers, setRemotePlayers] = useState<Record<string, PlayerState>>({});
  const [onlinePlayers, setOnlinePlayers] = useState<Array<{ userId: string; nickname: string }>>([
    { userId: profile.anonymousUserId, nickname: profile.nickname }
  ]);
  const [presenceLogs, setPresenceLogs] = useState<string[]>([]);
  const [logPanelOpen, setLogPanelOpen] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [confirmPlayer, setConfirmPlayer] = useState<PlayerState | null>(null);
  const [activeChatPlayer, setActiveChatPlayer] = useState<PlayerState | null>(null);
  const [chatText, setChatText] = useState("");
  const [keyboardOffset, setKeyboardOffset] = useState(0);
  const [speechBubbles, setSpeechBubbles] = useState<Record<string, { text: string; createdAt: number }>>({});
  const [boardOpen, setBoardOpen] = useState(false);
  const keysRef = useRef<Set<string>>(new Set());
  const positionRef = useRef(position);
  const directionRef = useRef(direction);
  const presenceChannelRef = useRef<RealtimeChannel | null>(null);
  const chatChannelRef = useRef<RealtimeChannel | null>(null);
  const mapScrollRef = useRef<HTMLDivElement | null>(null);
  const savedScrollRef = useRef({ left: 0, top: 0 });
  const pinchRef = useRef<{ distance: number; zoom: number } | null>(null);

  useEffect(() => {
    positionRef.current = position;
  }, [position]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      if (boardOpen || confirmPlayer) {
        frame = requestAnimationFrame(tick);
        return;
      }

      const keys = keysRef.current;
      let dx = 0;
      let dy = 0;
      let nextDirection = directionRef.current;

      if (keys.has("w") || keys.has("ArrowUp")) {
        dy -= speed;
        nextDirection = "back";
      }
      if (keys.has("s") || keys.has("ArrowDown")) {
        dy += speed;
        nextDirection = "front";
      }
      if (keys.has("a") || keys.has("ArrowLeft")) {
        dx -= speed;
        nextDirection = "left";
      }
      if (keys.has("d") || keys.has("ArrowRight")) {
        dx += speed;
        nextDirection = "right";
      }

      if (dx || dy) {
        setPosition((current) => {
          const next = {
            x: clamp(current.x + dx, 44, mapWidth - 44),
            y: clamp(current.y + dy, 80, mapHeight - 48)
          };

          if (canMoveTo(next)) return next;

          const xOnly = { x: next.x, y: current.y };
          if (canMoveTo(xOnly)) return xOnly;

          const yOnly = { x: current.x, y: next.y };
          if (canMoveTo(yOnly)) return yOnly;

          return current;
        });
        setDirection(nextDirection);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [boardOpen, confirmPlayer]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target) || boardOpen || confirmPlayer) return;
      if (["w", "a", "s", "d", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
      }
      keysRef.current.add(event.key);
    };
    const handleKeyUp = (event: KeyboardEvent) => keysRef.current.delete(event.key);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [boardOpen, confirmPlayer]);

  useEffect(() => {
    if (boardOpen || confirmPlayer) keysRef.current.clear();
  }, [boardOpen, confirmPlayer]);

  useEffect(() => {
    if (!activeChatPlayer) {
      const frame = requestAnimationFrame(() => setKeyboardOffset(0));
      return () => cancelAnimationFrame(frame);
    }

    const wrapper = mapScrollRef.current;
    if (wrapper) {
      savedScrollRef.current = {
        left: wrapper.scrollLeft,
        top: wrapper.scrollTop
      };
    }

    const restoreMapScroll = () => {
      const nextWrapper = mapScrollRef.current;
      if (!nextWrapper) return;
      nextWrapper.scrollTo(savedScrollRef.current.left, savedScrollRef.current.top);
      window.scrollTo(0, 0);
    };

    const syncKeyboardOffset = () => {
      const viewport = window.visualViewport;
      const nextOffset = viewport ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
      setKeyboardOffset(nextOffset);
      requestAnimationFrame(restoreMapScroll);
    };

    syncKeyboardOffset();
    window.visualViewport?.addEventListener("resize", syncKeyboardOffset);
    window.visualViewport?.addEventListener("scroll", syncKeyboardOffset);
    window.addEventListener("scroll", restoreMapScroll);

    return () => {
      window.visualViewport?.removeEventListener("resize", syncKeyboardOffset);
      window.visualViewport?.removeEventListener("scroll", syncKeyboardOffset);
      window.removeEventListener("scroll", restoreMapScroll);
    };
  }, [activeChatPlayer]);

  const showSpeechBubble = useCallback((userId: string, text: string) => {
    setSpeechBubbles((current) => ({
      ...current,
      [userId]: { text, createdAt: Date.now() }
    }));
    window.setTimeout(() => {
      setSpeechBubbles((current) => {
        const bubble = current[userId];
        if (!bubble || Date.now() - bubble.createdAt < 3900) return current;
        const next = { ...current };
        delete next[userId];
        return next;
      });
    }, 4000);
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const channel = client.channel("canteen-presence", {
      config: {
        broadcast: { self: false },
        presence: { key: profile.anonymousUserId }
      }
    });

    const syncOnlinePlayers = () => {
      const state = channel.presenceState<{
        userId: string;
        nickname: string;
      }>();
      const players = Object.values(state)
        .flat()
        .map((presence) => ({
          userId: presence.userId,
          nickname: presence.nickname
        }))
        .filter((player) => player.userId && player.nickname);
      const uniquePlayers = Array.from(
        new Map(
          [
            { userId: profile.anonymousUserId, nickname: profile.nickname },
            ...players
          ].map((player) => [player.userId, player])
        ).values()
      );

      setOnlinePlayers(uniquePlayers);
    };

    const appendPresenceLog = (message: string) => {
      setPresenceLogs((current) => [`${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} ${message}`, ...current].slice(0, 8));
    };

    channel
      .on("presence", { event: "sync" }, syncOnlinePlayers)
      .on("presence", { event: "join" }, ({ newPresences }) => {
        newPresences.forEach((presence) => {
          const joined = presence as { userId?: string; nickname?: string };
          if (!joined.nickname) return;
          appendPresenceLog(`${joined.nickname}님이 입장했습니다`);
        });
        syncOnlinePlayers();
      })
      .on("presence", { event: "leave" }, ({ leftPresences }) => {
        leftPresences.forEach((presence) => {
          const left = presence as { userId?: string; nickname?: string };
          if (!left.nickname) return;
          appendPresenceLog(`${left.nickname}님이 퇴장했습니다`);
        });
        syncOnlinePlayers();
      })
      .on("broadcast", { event: "position" }, ({ payload }) => {
        const player = payload as PlayerState;
        if (player.userId === profile.anonymousUserId) return;
        setRemotePlayers((current) => ({
          ...current,
          [player.userId]: player
        }));
      })
      .subscribe(async (status) => {
        if (status !== "SUBSCRIBED") return;
        await channel.track({
          userId: profile.anonymousUserId,
          nickname: profile.nickname,
          onlineAt: new Date().toISOString()
        });
        syncOnlinePlayers();
      });

    presenceChannelRef.current = channel;

    const publish = window.setInterval(() => {
      const current = positionRef.current;
      void channel.send({
        type: "broadcast",
        event: "position",
        payload: {
          userId: profile.anonymousUserId,
          nickname: profile.nickname,
          avatar: profile.avatar,
          x: current.x,
          y: current.y,
          direction: directionRef.current,
          updatedAt: Date.now()
        } satisfies PlayerState
      });
    }, 140);

    const sweep = window.setInterval(() => {
      const now = Date.now();
      setRemotePlayers((current) =>
        Object.fromEntries(Object.entries(current).filter(([, player]) => now - player.updatedAt < 5000))
      );
    }, 1000);

    return () => {
      window.clearInterval(publish);
      window.clearInterval(sweep);
      client.removeChannel(channel);
      presenceChannelRef.current = null;
    };
  }, [profile]);

  useEffect(() => {
    const client = supabase;
    if (!client) return;

    const channel = client.channel("canteen-chat");
    channel
      .on("broadcast", { event: "message" }, ({ payload }) => {
        const message = payload as ChatMessage;
        showSpeechBubble(message.fromUserId, message.text);
        setPresenceLogs((current) => [
          `${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} ${message.fromNickname}: ${message.text}`,
          ...current
        ].slice(0, 8));
      })
      .subscribe();

    chatChannelRef.current = channel;

    return () => {
      client.removeChannel(channel);
      chatChannelRef.current = null;
    };
  }, [showSpeechBubble]);

  const canTalkToPlayer = (player: PlayerState) => distance(position, player) < nearDistance;

  const nearbyInteractiveObject = useMemo(() => {
    return (
      canteenObjects.find((object) => {
        if (!object.interactive) return false;
        const center = {
          x: object.x + object.width / 2,
          y: object.y + object.height / 2
        };
        return distance(position, center) < interactionDistance;
      }) ?? null
    );
  }, [position]);

  const handleMapAction = (object: CanteenMapObject) => {
    if (object.action === "openSuggestionBoard") {
      setBoardOpen(true);
    }
  };

  const setMobileKey = (key: string, pressed: boolean) => {
    if (pressed) keysRef.current.add(key);
    else keysRef.current.delete(key);
  };

  const sendInlineMessage = async () => {
    const trimmed = chatText.trim();
    if (!trimmed || !activeChatPlayer) return;

    const message: ChatMessage = {
      id: createClientId("message"),
      fromUserId: profile.anonymousUserId,
      fromNickname: profile.nickname,
      text: trimmed,
      createdAt: Date.now()
    };

    setChatText("");
    showSpeechBubble(profile.anonymousUserId, trimmed);
    setPresenceLogs((current) => [
      `${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} ${profile.nickname}: ${trimmed}`,
      ...current
    ].slice(0, 8));

    if (supabase && isSupabaseConfigured) {
      const { error } = await supabase.from("messages").insert({
        id: message.id,
        user_id: message.fromUserId,
        nickname: message.fromNickname,
        text: message.text,
        created_at: new Date(message.createdAt).toISOString()
      });
      if (error) console.warn("[canteen-chat] 메시지 저장 실패", error.message);
    }

    await chatChannelRef.current?.send({
      type: "broadcast",
      event: "message",
      payload: message
    });
  };

  const changeZoom = (delta: number) => {
    setMapZoom((current) => Number(clamp(current + delta, zoomMin, zoomMax).toFixed(2)));
  };

  const getTouchDistance = (touches: MapTouchList) => {
    const first = touches.item(0);
    const second = touches.item(1);
    if (!first || !second) return 0;
    return Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY);
  };

  const handleMapTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2) return;
    pinchRef.current = {
      distance: getTouchDistance(event.touches),
      zoom: mapZoom
    };
  };

  const handleMapTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 2 || !pinchRef.current) return;
    event.preventDefault();
    const nextDistance = getTouchDistance(event.touches);
    if (!nextDistance) return;
    const ratio = nextDistance / pinchRef.current.distance;
    setMapZoom(Number(clamp(pinchRef.current.zoom * ratio, zoomMin, zoomMax).toFixed(2)));
  };

  const handleMapTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length < 2) pinchRef.current = null;
  };

  const scaledWidth = mapWidth * mapZoom;
  const scaledHeight = mapHeight * mapZoom;

  return (
    <main className="fixed inset-0 h-[100dvh] w-screen overflow-hidden bg-[#d7a15a] text-white">
      <div
        ref={mapScrollRef}
        className="relative h-full w-full overflow-auto bg-[#d7a15a] pb-28"
        onTouchStart={handleMapTouchStart}
        onTouchMove={handleMapTouchMove}
        onTouchEnd={handleMapTouchEnd}
        onTouchCancel={handleMapTouchEnd}
      >
        <div
          className="relative"
          style={{ width: scaledWidth, height: scaledHeight }}
        >
          <div
            className="absolute"
            style={{
              left: "50%",
              top: "50%",
              width: mapWidth,
              height: mapHeight,
              transform: `translate(-50%, -50%) scale(${mapZoom})`,
              transformOrigin: "center"
            }}
          >
            <CanteenMapObjects
              objects={canteenObjects}
              nearObjectId={nearbyInteractiveObject?.id ?? null}
              onAction={handleMapAction}
            />

            {Object.values(remotePlayers).map((player) => {
              const isNear = canTalkToPlayer(player);
              return (
            <div
              key={player.userId}
              className={`absolute z-10 -translate-x-1/2 -translate-y-full text-center ${isNear ? "cursor-pointer" : "cursor-default"}`}
              style={{ left: player.x, top: player.y }}
              role="button"
              tabIndex={isNear ? 0 : -1}
              aria-label={`${player.nickname}님에게 말 걸기`}
              onClick={() => {
                if (isNear) setConfirmPlayer(player);
              }}
              onKeyDown={(event) => {
                if (isNear && (event.key === "Enter" || event.key === " ")) setConfirmPlayer(player);
              }}
            >
              {speechBubbles[player.userId] && (
                <div className="pointer-events-none absolute bottom-[calc(100%+34px)] left-1/2 w-48 -translate-x-1/2 rounded-md border-2 border-[#211a14] bg-white px-3 py-2 text-sm font-bold text-[#1e2430] shadow-[3px_3px_0_rgba(33,26,20,0.25)]">
                  {speechBubbles[player.userId].text}
                </div>
              )}
              <div className="mb-1 rounded bg-black/60 px-2 py-1 text-xs font-bold text-white">
                {player.nickname}
              </div>
              <PixelAvatar avatar={player.avatar} direction={player.direction} size="md" />
            </div>
              );
            })}

            <div
              className="absolute z-30 -translate-x-1/2 -translate-y-full text-center"
              style={{ left: position.x, top: position.y }}
            >
              {speechBubbles[profile.anonymousUserId] && (
                <div className="pointer-events-none absolute bottom-[calc(100%+34px)] left-1/2 w-48 -translate-x-1/2 rounded-md border-2 border-[#211a14] bg-white px-3 py-2 text-sm font-bold text-[#1e2430] shadow-[3px_3px_0_rgba(33,26,20,0.25)]">
                  {speechBubbles[profile.anonymousUserId].text}
                </div>
              )}
              <div className="mb-1 rounded bg-white px-2 py-1 text-xs font-bold text-[#1e2430] shadow">
                {profile.nickname}
              </div>
              <PixelAvatar avatar={profile.avatar} direction={direction} size="md" />
            </div>
          </div>
        </div>
      </div>

      <div className="fixed left-4 top-4 z-40 space-y-2">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="block rounded-md bg-white/95 px-4 py-3 text-sm font-black text-[#1e2430] shadow-lg backdrop-blur transition hover:bg-[#ffd166]"
        >
          ← 캐릭터 변경
        </button>
        <button
          type="button"
          onClick={() => setLogPanelOpen((current) => !current)}
          className="block rounded-md bg-white/95 px-4 py-3 text-sm font-black text-[#1e2430] shadow-lg backdrop-blur transition hover:bg-[#ffd166] md:hidden"
        >
          {logPanelOpen ? "로그 닫기" : "로그 열기"}
        </button>
        <div className={`${logPanelOpen ? "block" : "hidden"} max-h-[calc(100vh-8rem)] w-52 overflow-y-auto rounded-md bg-white/90 px-4 py-3 text-sm font-semibold text-[#1e2430] shadow-lg backdrop-blur md:block`}>
          <p className="flex items-center gap-2 font-black">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2a9d8f]" />
            Online ({onlinePlayers.length})
          </p>
          <ul className="mt-3 space-y-1">
            {onlinePlayers.map((player) => (
              <li key={player.userId} className="truncate text-sm text-[#1e2430]/80">
                - {player.nickname}
              </li>
            ))}
          </ul>
          {presenceLogs.length > 0 && (
            <div className="mt-3 border-t border-black/10 pt-3">
              <p className="font-black text-[#1e2430]">접속 로그</p>
              <ul className="mt-2 space-y-1 text-xs text-[#1e2430]/70">
                {presenceLogs.map((log, index) => (
                  <li key={`${log}-${index}`}>{log}</li>
                ))}
              </ul>
            </div>
          )}
          {!isSupabaseConfigured && <p className="mt-2 text-xs text-[#9a3412]">Supabase 환경변수 필요</p>}
          <div className="mt-3 border-t border-black/10 pt-3 text-xs font-semibold text-[#1e2430]/65">
            <p className="font-black text-[#1e2430]">모바일 테스트 방법</p>
            <p className="mt-1">같은 Wi-Fi에서 `npm run dev` 터미널의 Network 주소를 휴대폰 브라우저에 입력하세요.</p>
            <p className="mt-1">예: http://192.168.x.x:3000</p>
          </div>
        </div>
      </div>

      <div className="fixed right-4 top-4 z-40 hidden gap-2 md:flex">
        <button type="button" onClick={() => changeZoom(-0.1)} className="h-11 w-11 rounded-md bg-white/95 text-xl font-black text-[#1e2430] shadow-lg disabled:opacity-50" disabled={mapZoom <= zoomMin}>
          -
        </button>
        <div className="flex h-11 min-w-16 items-center justify-center rounded-md bg-white/95 px-3 text-sm font-black text-[#1e2430] shadow-lg">
          {mapZoom.toFixed(2)}x
        </div>
        <button type="button" onClick={() => changeZoom(0.1)} className="h-11 w-11 rounded-md bg-white/95 text-xl font-black text-[#1e2430] shadow-lg disabled:opacity-50" disabled={mapZoom >= zoomMax}>
          +
        </button>
      </div>

      {confirmPlayer && (
        <div className="fixed left-1/2 top-3 z-50 w-[min(520px,calc(100%-1.5rem))] -translate-x-1/2 rounded-md border border-white/30 bg-white/50 p-3 text-[#1e2430] shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-base font-black sm:text-left">{confirmPlayer.nickname}님에게 말을 거시겠습니까?</p>
            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
              <button
                type="button"
                onClick={() => {
                  const wrapper = mapScrollRef.current;
                  if (wrapper) {
                    savedScrollRef.current = {
                      left: wrapper.scrollLeft,
                      top: wrapper.scrollTop
                    };
                  }
                  setActiveChatPlayer(confirmPlayer);
                  setConfirmPlayer(null);
                }}
                className="rounded-md bg-[#2a9d8f]/90 px-4 py-3 font-black text-white"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setConfirmPlayer(null)}
                className="rounded-md border border-black/20 bg-white/55 px-4 py-3 font-black text-[#1e2430]"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      {activeChatPlayer && (
        <form
          className="fixed bottom-4 left-1/2 z-40 flex w-[min(680px,calc(100%-2rem))] -translate-x-1/2 gap-2 rounded-md border border-white/30 bg-white/95 p-2 shadow-2xl backdrop-blur"
          style={{ bottom: `calc(env(safe-area-inset-bottom, 0px) + ${keyboardOffset + 16}px)` }}
          onSubmit={(event) => {
            event.preventDefault();
            void sendInlineMessage();
          }}
        >
          <input
            value={chatText}
            onChange={(event) => setChatText(event.target.value)}
            className="min-h-11 min-w-0 flex-1 rounded-md border border-black/15 px-3 text-[#1e2430] outline-none focus:border-[#2a9d8f]"
            placeholder="메시지를 입력하세요..."
            maxLength={140}
          />
          <button type="submit" className="min-h-11 rounded-md bg-[#2a9d8f] px-4 font-black text-white">
            전송
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveChatPlayer(null);
              setChatText("");
            }}
            className="min-h-11 rounded-md px-3 font-black text-[#1e2430]"
            aria-label="채팅 닫기"
          >
            X
          </button>
        </form>
      )}

      {!activeChatPlayer && (
        <MobileControls
          onMoveStart={(key) => setMobileKey(key, true)}
          onMoveEnd={(key) => setMobileKey(key, false)}
        />
      )}
      <SnackBoardModal open={boardOpen} onClose={() => setBoardOpen(false)} />
    </main>
  );
}
