# Canteen Metaverse

회사 캔틴 2D 메타버스 MVP입니다. Next.js, TypeScript, Tailwind CSS, Phaser 3, Supabase Realtime Broadcast를 사용합니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속합니다.

모바일에서 테스트하려면 노트북과 휴대폰을 같은 Wi-Fi에 연결한 뒤, `npm run dev` 실행 시 터미널에 표시되는 Network 주소를 휴대폰 브라우저에 입력합니다.

```text
http://192.168.x.x:3000
```

Next.js 16 개발 서버의 cross-origin 보호 때문에 `next.config.ts`에 아래 설정이 들어 있습니다.

```ts
allowedDevOrigins: ["192.168.*.*"]
```

개발 PC의 LAN IP가 `10.x.x.x` 또는 다른 대역으로 바뀌면 `next.config.ts`의 `allowedDevOrigins`에 해당 대역을 추가하고 `npm run dev`를 재시작하세요.

```ts
allowedDevOrigins: ["192.168.*.*", "10.*.*.*"]
```

## map.png 넣는 방법

캔틴 배경 이미지를 직접 준비한 뒤 아래 경로에 넣어주세요.

```text
public/map.png
```

앱은 이 이미지를 수정하거나 생성하지 않습니다. 현재 `/canteen` 화면은 `map.png`를 직접 배경으로 렌더링하지 않고, 설계도 기준의 오브젝트 배치를 코드로 다시 그립니다.

## Supabase 설정

1. Supabase 프로젝트를 생성합니다.
2. Project Settings > API에서 Project URL과 anon public key를 복사합니다.
3. `.env.local`에 값을 입력합니다.

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

`.env.local`을 수정한 뒤에는 실행 중인 개발 서버를 종료하고 `npm run dev`를 다시 실행해야 브라우저 번들에 환경변수가 반영됩니다.

실시간 접속자와 위치 공유는 Presence/Broadcast를 사용하므로 DB에 저장하지 않습니다.
채팅 메시지와 간식 게시글은 새로고침 후에도 불러올 수 있도록 Supabase 테이블에 저장합니다.

사용 채널:

- 위치 공유: `canteen-presence`
- 채팅: `canteen-chat`

Supabase SQL Editor에서 아래 테이블을 생성합니다.

```sql
create table if not exists messages (
  id text primary key,
  user_id text not null,
  nickname text not null,
  text text not null,
  created_at timestamptz default now()
);

create table if not exists snacks (
  id text primary key,
  name text not null,
  reason text,
  image_url text,
  likes integer default 0,
  created_at timestamptz default now()
);
```

간식 목록을 별도 백업 테이블로 내보내려면 아래 테이블도 생성합니다.

```sql
create table if not exists snacks_export (
  id text primary key,
  name text not null,
  reason text,
  image_url text,
  likes integer default 0,
  created_at timestamptz,
  exported_at timestamptz default now()
);
```

## Vercel 배포

1. Git 저장소를 Vercel에 연결합니다.
2. Vercel Project Settings > Environment Variables에 `.env.local`과 같은 값을 등록합니다.
3. 배포 후 생성된 URL을 노트북과 휴대폰에서 같이 열면 서로의 캐릭터 위치와 채팅을 확인할 수 있습니다.

## 주요 기능

- `/`: 닉네임, 성별, 헤어, 상의, 하의, 신발, 악세사리 선택과 캐릭터 미리보기
- `/canteen`: `public/map.png` 배경 위 캐릭터 이동
- WASD/방향키 및 모바일 방향 버튼 지원
- Supabase Broadcast 기반 실시간 위치 공유
- 가까운 유저와 실시간 채팅, 최근 메시지 30개 불러오기
- Supabase 기반 간식 건의함, 좋아요, xlsx 다운로드, localStorage 백업
