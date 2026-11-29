# OogaChaka Client

## 기술 스택

| 구분                 | 기술                       |
| -------------------- | -------------------------- |
| 프레임워크           | Next.js App Router, React  |
| 언어                 | TypeScript                 |
| 패키지 관리          | Bun                        |
| 스타일링             | Tailwind CSS v4            |
| 서버 상태 관리       | TanStack Query             |
| 클라이언트 상태 관리 | Zustand                    |
| 네이티브 앱 래퍼     | Capacitor 7 (iOS, Android) |
| 코드 검사            | Oxlint                     |
| 코드 포맷팅          | Prettier                   |

## 시작하기

Bun과 Node.js가 설치되어 있어야 합니다. iOS 네이티브 앱을 실행하려면 macOS와 Xcode가 필요하고, Android 앱을 실행하려면 Android Studio와 Android SDK가 필요합니다.

```bash
bun install
bun run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

## 명령어

아래 명령어는 프로젝트 루트에서 실행합니다.

| 명령어                     | 설명                                         |
| -------------------------- | -------------------------------------------- |
| `bun run dev`              | 개발 서버 실행                               |
| `bun run lint`             | Oxlint 코드 검사                             |
| `bun run format`           | Prettier 코드 자동 포맷팅                    |
| `bun run format:check`     | Prettier 코드 포맷 검사                      |
| `bun run typecheck`        | TypeScript 타입 검사                         |
| `bun run build`            | 프로덕션 빌드                                |
| `bun run start`            | 빌드된 앱 실행                               |
| `bun run build:web`        | Capacitor용 정적 웹 빌드                     |
| `bun run cap:sync`         | 웹 빌드 후 네이티브 프로젝트 동기화          |
| `bun run ios`              | 개발 서버와 iOS Simulator 라이브 리로드 실행 |
| `bun run ios:build`        | 정적 빌드 및 iOS Simulator 앱 실행           |
| `bun run cap:open:ios`     | Xcode에서 iOS 프로젝트 열기                  |
| `bun run cap:open:android` | Android Studio에서 Android 프로젝트 열기     |

## 웹 배포

`main`에 푸시하면 [배포 워크플로](.github/workflows/deploy-release.yml)가 최신 `main`을 `release`에 병합하고, 병합된 `release` 커밋을 Vercel 프로덕션에 배포합니다. `release`에 직접 푸시해도 같은 배포 작업이 실행됩니다.

Android Studio에서 에뮬레이터 또는 연결된 기기를 선택한 뒤 Run을 누릅니다.

## 폴더 구조

```text
.
├── public/                  # 정적 파일 (아이콘, 이미지, MSW 워커)
└── src/
    ├── app/                 # App Router 라우트, 루트 레이아웃, 전역 스타일, Provider
    │   ├── page.tsx         # 현재 역할의 홈(/parent 또는 /child)으로 리다이렉트
    │   ├── parent/          # 보호자 화면
    │   │   ├── (tabs)/      # 하단 탭 화면 (market, verify, settings)
    │   │   └── (stack)/     # 탭 위로 쌓이는 화면 (market/detail, edit, register)
    │   └── child/           # 자녀 화면
    │       ├── (tabs)/      # 하단 탭 화면 (mission, market, character, settings)
    │       └── (stack)/     # 탭 위로 쌓이는 화면 (market/detail)
    ├── components/
    │   ├── common/          # 범용 UI (button, chip, text, avatar, date-picker 등)
    │   ├── layout/          # TabLayout, StackLayout
    │   ├── overlay/         # Modal, Empty 등 오버레이·빈 상태
    │   ├── Icon/            # SVG 아이콘 컴포넌트
    │   └── <domain>/        # 도메인 전용 UI (예: market/의 form, dialog, sheet, skeleton)
    ├── constants/           # 라우트, 내비게이션, 도메인 상수
    ├── hook/                # 커스텀 훅 (폼 입력, 날짜 선택, 도메인 화면 로직)
    ├── lib/                 # 공통 유틸 (현재 역할 판별 등)
    ├── mocks/               # MSW 브라우저 워커와 도메인별 핸들러
    ├── schemas/             # 폼 검증 스키마
    ├── service/
    │   ├── api.ts           # 공통 fetch 클라이언트
    │   └── <domain>/        # 도메인별 Query 키, 쿼리·뮤테이션 훅, 에러 처리
    ├── styles/
    │   └── tokens/          # 디자인 토큰 (color, typography, spacing, radius, effects)
    └── types/               # 공유 타입, 도메인 타입은 types/<domain>/
```

`(tabs)`와 `(stack)`은 URL에 포함되지 않는 라우트 그룹입니다. 각각 하단 탭 레이아웃과 뒤로 가기 헤더가 있는 스택 레이아웃을 적용합니다.

새 도메인을 추가할 때는 API 훅은 `service/<domain>/`에, 도메인 UI는 `components/<domain>/`에, 타입은 `types/<domain>/`에, 목 핸들러는 `mocks/handlers/<domain>.ts`에 둡니다. 경로 별칭 `@/*`는 `src/*`를 가리킵니다.
