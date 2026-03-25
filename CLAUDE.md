# my-mono

pnpm + Turborepo + Next.js 15 기반 모노레포.

## 앱 구성

| 앱 | 경로 | 포트 | 설명 |
|---|---|---|---|
| blog | `apps/blog` | 3000 | 블로그 서비스 |
| ai | `apps/ai` | 3001 | LLM AI 채팅 (Vercel AI SDK + Anthropic) |

## 패키지 구성

| 패키지 | 경로 | 설명 |
|---|---|---|
| `@my-mono/ui` | `packages/ui` | 공유 디자인 컴포넌트 (Button, Card, Input) |
| `@my-mono/typescript-config` | `packages/typescript-config` | 공유 TS 설정 |
| `@my-mono/eslint-config` | `packages/eslint-config` | 공유 ESLint 설정 |

## 디렉토리 구조

```
my-mono/
├── apps/
│   ├── blog/
│   │   ├── src/app/          # Next.js App Router
│   │   ├── next.config.ts
│   │   └── postcss.config.mjs
│   └── ai/
│       ├── src/app/
│       │   ├── api/chat/route.ts   # Anthropic 스트리밍 API 엔드포인트
│       │   └── page.tsx            # 채팅 UI (useChat 훅)
│       ├── next.config.ts
│       └── postcss.config.mjs
├── packages/
│   ├── ui/
│   │   └── src/
│   │       ├── components/   # Button, Card, Input
│   │       └── index.ts      # 전체 export
│   ├── typescript-config/
│   │   ├── base.json
│   │   ├── nextjs.json       # Next.js 앱용
│   │   └── react-library.json  # UI 패키지용
│   └── eslint-config/
│       ├── index.js
│       └── nextjs.js
├── turbo.json
└── pnpm-workspace.yaml
```

## 주요 명령어

```bash
# 전체 개발 서버 실행
pnpm dev

# 특정 앱만 실행
pnpm dev --filter @my-mono/blog
pnpm dev --filter @my-mono/ai

# 전체 빌드
pnpm build

# 새 패키지 설치 (특정 앱에)
pnpm add <package> --filter @my-mono/blog

# 워크스페이스 내 패키지 참조
pnpm add @my-mono/ui --filter @my-mono/blog --workspace
```

## 환경 변수

`apps/ai/.env.local` 파일 생성 후 아래 설정 필요:

```
ANTHROPIC_API_KEY=your-api-key-here
```

## 스택

- **패키지 매니저**: pnpm workspaces
- **모노레포**: Turborepo
- **프레임워크**: Next.js 15 + React 19
- **스타일링**: Tailwind CSS v4 (`@import "tailwindcss"` + `@tailwindcss/postcss`)
- **AI**: Vercel AI SDK (`ai`) + `@ai-sdk/anthropic`, 모델 `claude-sonnet-4-6`
- **언어**: TypeScript (strict mode)

## 코드 컨벤션

- **라우팅**: Next.js App Router 사용 (`src/app/`)
- **컴포넌트**: `"use client"` 명시 필요한 경우만 클라이언트 컴포넌트로 분리
- **스타일**: Tailwind 유틸리티 클래스 직접 사용, 별도 CSS 파일 최소화
- **타입**: `interface` 우선, 필요시 `type`
- **패키지 네임스페이스**: `@my-mono/<name>`

## @my-mono/ui 컴포넌트 사용법

```tsx
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from "@my-mono/ui";

// Button variants: "primary" | "secondary" | "outline" | "ghost"
// Button sizes: "sm" | "md" | "lg"
<Button variant="outline" size="sm">클릭</Button>

// Input with label & error state
<Input label="이메일" error="이메일을 입력하세요" />
```

## Turbo 파이프라인

```
build → 의존 패키지 먼저 빌드 후 앱 빌드 (^build)
dev   → 캐시 없이 persistent 실행
lint  → 의존 패키지 lint 포함
```

## 새 앱 추가할 때

**예시: `apps/dashboard` 추가**

```bash
# 1. 디렉토리 생성
mkdir -p apps/dashboard/src/app

# 2. Next.js 의존성 설치
pnpm add next react react-dom --filter @my-mono/dashboard
pnpm add tailwindcss @tailwindcss/postcss postcss --filter @my-mono/dashboard
pnpm add @my-mono/ui --filter @my-mono/dashboard --workspace
pnpm add -D typescript @types/node @types/react @types/react-dom --filter @my-mono/dashboard
pnpm add -D @my-mono/typescript-config @my-mono/eslint-config --filter @my-mono/dashboard --workspace
```

그 다음 아래 파일들을 생성:

**`apps/dashboard/package.json`**
```json
{
  "name": "@my-mono/dashboard",
  "version": "0.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev --port 3002",
    "build": "next build",
    "start": "next start --port 3002",
    "lint": "next lint",
    "type-check": "tsc --noEmit"
  }
}
```

**`apps/dashboard/next.config.ts`**
```ts
import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  transpilePackages: ["@my-mono/ui"],
};
export default nextConfig;
```

**`apps/dashboard/tsconfig.json`**
```json
{
  "extends": "@my-mono/typescript-config/nextjs.json",
  "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["./src/*"] } },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**`apps/dashboard/postcss.config.mjs`**
```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

**`apps/dashboard/src/app/globals.css`**
```css
@import "tailwindcss";
```

```bash
# 3. 루트에서 의존성 재설치 및 확인
pnpm install

# 4. 개발 서버 실행 확인
pnpm dev --filter @my-mono/dashboard
```

## 새 UI 컴포넌트 추가할 때

1. `packages/ui/src/components/<name>.tsx` 작성
2. `packages/ui/src/index.ts`에 export 추가
3. `packages/ui/package.json`의 `exports` 필드에 경로 추가
