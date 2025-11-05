# CLAUDE.md

이 파일은 이 저장소의 코드 작업 시 Claude Code (claude.ai/code)에 대한 지침을 제공합니다.

## 프로젝트 개요

**클래식 테트리스 게임** - 5계층 모듈식 아키텍처로 구현된 TypeScript 테트리스 게임

- **기술 스택**: TypeScript 5.0, Vite 5.x, Jest 29, Node.js 18+
- **대상 플랫폼**: HTML5 Canvas (300x600px), 10x20 게임 보드
- **테스트 커버리지 목표**: 전체 모듈 80% 이상
- **현재 상태**: Core 계층 완료, Systems 및 UI 계층 진행 중

## 빌드 및 개발 명령어

### 필수 명령어
```bash
npm run dev              # Vite 개발 서버 시작 (http://localhost:8080)
npm run build           # 전체 빌드: TypeScript + Vite 번들링
npm run test            # 모든 테스트 한 번 실행
npm run test:watch      # 감시 모드로 테스트 실행 (파일 변경 시 자동 재실행)
npm run test:coverage   # 커버리지 리포트와 함께 테스트 실행
npm run lint            # ESLint으로 코드 품질 검사
npm run lint:fix        # ESLint 위반 자동 수정
npm run type-check      # 코드 생성 없이 타입 검사만 수행
npm run format          # Prettier로 코드 형식 정렬
npm run preview         # 빌드된 제품 로컬에서 미리보기
npm run clean           # dist/, coverage/, 캐시 파일 삭제
```

### 일반적인 개발 워크플로우

**특정 테스트 파일 실행**:
```bash
npm test -- tests/unit/core/Piece.test.ts
```

**패턴으로 테스트 검색 실행**:
```bash
npm test -- --testNamePattern="Piece.moveLeft"
```

**특정 파일 감시 모드**:
```bash
npm run test:watch -- tests/unit/core/Piece.test.ts
```

**커버리지 리포트 생성 및 보기**:
```bash
npm run test:coverage
# 브라우저에서 coverage/lcov-report/index.html 열기
```

**커밋 전 컴파일 확인**:
```bash
npm run type-check && npm run lint
```

## 아키텍처: 5계층 설계

게임은 단방향 의존성을 가진 엄격한 계층형 아키텍처를 사용합니다:

```
UI 계층 (렌더링 및 입력)
    ↓
제어 계층 (게임 루프 및 입력 처리)
    ↓
Core 계층 (게임 로직: 충돌, 피스, 보드, 게임)
    ↓
Systems 계층 (중력, 점수, 라인 클리어 등)
    ↓
Models 계층 (데이터 정의)
    ↓
Utils 계층 (상수, 수학, 검증)
```

### 계층 책임

**Models 계층** (`src/models/`)
- 타입 정의 및 인터페이스 (Position, Cell, GameState, Piece, BoardState)
- readonly 속성을 가진 불변 데이터 구조
- 초기 상태 생성을 위한 팩토리 함수
- 7가지 테트로미노 각각 4개의 회전 상태
- **핵심 통찰**: 모든 데이터는 불변이며, 상태 업데이트는 새로운 객체 반환

**Utils 계층** (`src/utils/`)
- 게임 상수 (BOARD_WIDTH=10, BOARD_HEIGHT=20, 색상, 속도)
- 수학 유틸리티 (clamp, distance, lerp, random)
- 검증 함수 (타입 가드, 범위 확인, 데이터 검증)
- **핵심 통찰**: 부작용 없는 순수 함수만 제공

**Core 계층** (`src/core/`)
- **Collision**: 모든 충돌 시나리오를 위한 정적 메서드 (12개 메서드)
- **Tetromino**: 테트로미노 형태 및 회전 상태 관리
- **Piece**: 현재 떨어지는 피스 관리 (위치, 이동, 벽 킥을 포함한 회전)
- **Board**: 보드 상태 및 피스 배치 관리 (라인 클리어, 셀 관리)
- **Game**: 메인 오케스트레이터 - 게임 루프, 상태 관리, 잠금, 라인 클리어
- **핵심 통찰**: Game 클래스가 게임 업데이트 루프를 처리하며, 모든 피스와 보드는 불변

**Systems 계층** (`src/systems/`)
- 중력, 점수, 라인 클리어, 회전, 입력 시스템 (아직 미구현)
- 불변 상태로 작동하는 상태 비저장 로직 처리기

**UI 계층** (`src/ui/`)
- Renderer 인터페이스 추상화
- 렌더링을 위한 Canvas 구현
- 키보드 이벤트 입력 처리기
- 아직 미구현

## 주요 아키텍처 패턴

### 불변성 (Immutability)
- 모든 상태 객체는 readonly 속성 사용
- 상태 업데이트는 새 객체 반환 (제자리 수정 금지)
- 타임 트래블 디버깅 및 깔끔한 상태 관리 지원

### 충돌 감지
- Collision 클래스는 약 12개의 정적 메서드 제공
- 모든 충돌 검사는 절대 보드 좌표로 작동
- 벽 킥이 테트로미노 회전 근처에서 구현됨
- 메서드: `canPlace()`, `canMoveLeft()`, `canMoveRight()`, `canMoveDown()`, `canRotate()`, `isAtBottom()`

### 게임 루프
- Game.update(deltaTime)이 UI 렌더러에서 호출됨
- 레벨 기반 중력 적용 (레벨이 높을수록 속도 증가)
- 피스가 바닥에 도달한 후 Lock-down 지연 (500ms)
- 자동 라인 클리어 및 레벨 업 감지

### 경로 별칭
깔끔한 import를 위한 TypeScript 경로 별칭 (tsconfig.json에서 설정):
```
@models/   → src/models/
@utils/    → src/utils/
@core/     → src/core/
@systems/  → src/systems/
@ui/       → src/ui/
```

## 데이터 흐름

**게임 상태 진행**:
1. **IDLE** → 게임 시작 → **PLAYING**
2. **PLAYING** → 중력이 피스를 아래로 당김
3. **피스가 바닥에 도달** → Lock-down 타이머 시작
4. **Lock-down 완료** → 피스가 보드에 고정
5. **완성된 줄 확인** → 줄 제거, 점수/레벨 업데이트
6. **다음 피스 스폰** → 2단계부터 반복
7. **피스가 충돌 상태에서 스폰** → **GAME_OVER**

**피스 이동**:
- 입력 이벤트 (moveLeft, moveRight, moveDown, hardDrop, rotate, pause)
- 각 이동은 보드 충돌에 대해 검사됨
- 회전이 차단되면 벽 킥 시도
- 피스가 바닥 근처에서 이동할 때 Lock-down 타이머 리셋

## 현재 구현 상태

### ✅ 완료 (3개 계층, 약 6,000줄)
- **Models**: 30개 이상의 타입 정의 및 팩토리를 가진 5개 파일 모두 완료
- **Utils**: 40개 이상의 상수, 25개 이상의 수학 유틸리티, 30개 이상의 검증 함수가 있는 4개 파일 모두 완료
- **Core**: 완전한 게임 루프가 있는 게임 컨트롤러를 포함한 6개 파일 모두 완료
  - 충돌 감지 완전히 구현됨
  - 벽 킥이 포함된 피스 이동
  - 라인 클리어가 포함된 보드 관리
  - 상태 관리가 포함된 게임 오케스트레이션

### ⏳ 진행 중 / 대기 중
- **Systems**: 라인 클리어, 점수, 중력, 회전, 입력 처리기 (상태 비저장 로직)
- **UI**: Canvas 렌더러, 키보드 입력 처리기, 디스플레이 관리
- **Tests**: 80% 커버리지 목표가 있는 단위 테스트 (아직 시작 안 함)

## 이 코드베이스의 일반적인 패턴

### 새 피스 생성
```typescript
const piece = new Piece(TetriminoType.I, { x: 5, y: 0 });
piece.moveDown(board.getState());
piece.rotateClockwise(board.getState()); // 성공하면 true 반환
```

### 충돌 확인
```typescript
const canMove = Collision.canMoveLeft(piece.getInterface(), board.getState());
const canRotate = Collision.canRotate(piece.getInterface(), newRotation, board.getState());
```

### 게임 상태 업데이트 (불변)
```typescript
// 금지: gameState.stats.score = 100;
// 대신:
gameState = updateGameStats(gameState, { score: 100 });
```

### 검증을 위한 타입 가드
```typescript
if (isValidBoard(unknownData) && isValidGameState(unknownData)) {
  // 이제 TypeScript가 정확한 타입을 알고 있음
}
```

## 테스트 전략

### 테스트 구조
```
tests/
├── unit/
│   ├── core/      # 개별 클래스 테스트
│   ├── systems/   # 시스템 로직 테스트
│   └── utils/     # 유틸리티 함수 테스트
├── integration/   # 다중 컴포넌트 테스트
└── fixtures/      # Mock 데이터 및 테스트 헬퍼
```

### 커버리지 요구사항
- 분기, 함수, 줄, 명령문 모두 최소 80%
- 제외: src/index.ts, .d.ts 파일
- 초점: Core 로직 (100%), Utils (90%), 경계 조건

### 테스트 실행 팁
- `--testNamePattern`을 사용하여 특정 테스트 실행
- TDD 워크플로우에는 `--watch` 사용
- 커버리지 리포트는 coverage/lcov-report/에서 미커버 라인 표시

## 중요 파일 및 역할

**설정 파일**
- `tsconfig.json`: TypeScript strict 모드 + 경로 별칭
- `jest.config.js`: 80% 커버리지 임계값이 있는 테스트 설정
- `vite.config.ts`: 빌드 설정
- `.eslintrc.json`: 코드 품질 규칙

**핵심 소스 파일 (읽을 가치가 높은 순서)**
1. `src/core/Game.ts` (700줄): 완전한 게임 루프 로직
2. `src/core/Collision.ts`: 모든 충돌 시나리오
3. `src/models/types.ts`: 모든 타입 정의
4. `src/core/Piece.ts`: 피스 이동 및 회전
5. `src/utils/constants.ts`: 모든 게임 상수

**문서**
- `docs/ARCHITECTURE.md`: 시스템 설계 (5계층 다이어그램)
- `docs/API.md`: 클래스 및 메서드 문서
- `docs/GAME_RULES.md`: 테트리스 규칙 구현
- `docs/DEVELOPMENT.md`: 개발 지침

## 코드 품질 표준

**TypeScript Strict 모드**: 전역적으로 활성화
- noImplicitAny, strictNullChecks, strictFunctionTypes 모두 활성화
- noUnusedLocals, noUnusedParameters 강제
- noImplicitReturns 필수

**ESLint 규칙**
- 정당화 없이는 `any` 타입 금지
- 함수에는 명시적 반환 타입 필요
- console.log/error는 특정 컨텍스트에서만 허용

**Prettier 형식**
- 100자 줄 너비
- 싱글 쿼트
- 2칸 들여쓰기
- 후행 쉼표

## 의존성 관리

**런타임 의존성 없음**: 게임 코드에는 외부 런타임 의존성이 없습니다.

**개발 의존성만**:
- TypeScript (5.0+): 언어 및 타입 검사
- Vite (5.x): 빌드 도구 및 dev 서버
- Jest (29+): ts-jest가 포함된 테스트 프레임워크
- ESLint & Prettier: 코드 품질 및 형식

**런타임 의존성이 없는 이유**: 게임 로직은 네이티브 TypeScript/JavaScript API만 사용 (Math, Array, Object).

## 디버깅 팁

### ASCII 시각화
많은 클래스에는 디버깅을 위한 `.toAscii()` 메서드가 있습니다:
```typescript
console.log(piece.toAscii());        // 피스 형태 표시
console.log(board.toAscii(piece));   // 피스 오버레이가 있는 보드 표시
console.log(game.toAscii());         // 전체 게임 상태
```

### 테스트에서 타입 검사
데이터 무결성을 보장하기 위해 타입 가드 사용:
```typescript
const result = unknownData;
if (!isValidBoard(result)) {
  throw new Error(`유효하지 않은 보드: ${JSON.stringify(result)}`);
}
// 이제 TypeScript가 result를 BoardState로 인식
```

### 게임 상태 검사
```typescript
const gameState = game.getGameState();
console.log(`점수: ${gameState.stats.score}`);
console.log(`레벨: ${gameState.stats.level}`);
console.log(`상태: ${gameState.status}`);
```

## 구현 다음 단계

1. **Systems 계층 구현** (상태 비저장 로직 처리기)
   - LineClearing: 완성 줄 감지 및 처리
   - Scoring: 클리어 줄과 레벨 기반 점수 계산
   - Gravity: 레벨별 피스 낙하 속도 계산
   - Rotation: 회전 로직 처리 (현재는 Piece에 있음)
   - Input: 키보드 이벤트를 게임 입력으로 매핑

2. **UI 계층 구현** (렌더링 및 입력)
   - CanvasRenderer: 보드, 피스, UI 요소 그리기
   - InputHandler: 키보드 이벤트 캡처
   - Display: 점수, 레벨, 다음 피스 미리보기 표시
   - Game 클래스를 게임 루프를 통해 연결

3. **테스트** (80% 커버리지 목표)
   - 각 클래스별 단위 테스트 작성
   - 게임 흐름을 위한 통합 테스트 작성
   - 핵심 경로 (충돌, 점수, 게임 상태) 100% 커버리지 목표

## 모노레포 구조 주의사항

이것은 계층을 사용하는 단일 패키지 모노레포입니다:
- src/models (데이터 전용)
- src/utils (헬퍼)
- src/core (로직)
- src/systems (비즈니스 규칙)
- src/ui (프레젠테이션)

각 계층은 아래 계층에서만 import합니다. UI는 Core와 Models를 import하지만 절대 역방향은 아닙니다.
