# 테스트 가이드 (TESTING.md)

테트리스 게임 프로젝트의 테스트 전략, 구조, 그리고 실행 방법을 상세히 설명합니다.

## 📋 테스트 환경 설정

### 설정 파일

**jest.config.js** - Jest 기본 설정
- TypeScript 지원 (ts-jest)
- 경로 별칭 설정 (@core, @utils, @models 등)
- 커버리지 임계값 80%
- 테스트 매처 자동 등록

**tests/setup.ts** - 테스트 초기화
- 커스텀 Jest 매처 등록
- 타임아웃 설정 (10초)
- 각 테스트 전/후 실행 코드

---

## 🚀 테스트 실행

### 기본 명령어

```bash
# 모든 테스트 한 번 실행
npm run test

# 감시 모드 (TDD 개발용)
npm run test:watch

# 커버리지 리포트 생성
npm run test:coverage

# 특정 파일 테스트
npm run test -- Board.test.ts

# 특정 테스트만 실행
npm run test -- --testNamePattern="Board"

# 상세 로그 출력
npm run test -- --verbose
```

### 고급 옵션

```bash
# 변경된 파일만 테스트
npm run test:watch -- --onlyChanged

# 마지막 테스트 실패만
npm run test:watch -- --onlyFailures

# 병렬 처리 비활성화 (디버깅)
npm run test -- --runInBand
```

---

## 📁 테스트 구조

### 디렉토리 계층

```
tests/
├── unit/                 # 단위 테스트 (각 모듈 독립)
│   ├── core/            # Core 계층 (100% 목표)
│   ├── systems/         # Systems 계층 (85%+ 목표)
│   ├── models/          # Models 계층 (85%+ 목표)
│   ├── utils/           # Utils 계층 (90%+ 목표)
│   └── ui/              # UI 계층 (70%+ 목표)
├── integration/         # 통합 테스트 (모듈 상호작용)
├── fixtures/            # 테스트 데이터 팩토리
│   ├── boards.ts        # 보드 생성 함수
│   ├── pieces.ts        # 피스 생성 함수
│   └── game-states.ts   # 게임 상태 생성 함수
├── helpers/             # 테스트 유틸리티
│   ├── test-utils.ts    # 헬퍼 함수
│   └── matchers.ts      # 커스텀 Jest 매처
└── setup.ts             # Jest 초기화
```

### 테스트 명명 규칙

```typescript
// ✅ 좋은 예시
describe('Board 클래스', () => {
  describe('isEmpty()', () => {
    test('빈 보드는 true를 반환해야 함', () => {
      // ...
    });
  });
});

// ❌ 나쁜 예시
describe('Test', () => {
  test('test', () => {
    // ...
  });
});
```

---

## 📝 테스트 작성 가이드

### 1. 기본 패턴 (AAA)

```typescript
describe('Game 클래스', () => {
  let game: Game;

  beforeEach(() => {
    // Arrange: 테스트 준비
    game = new Game();
  });

  test('게임 시작 후 PLAYING 상태여야 함', () => {
    // Act: 동작 수행
    game.start();

    // Assert: 결과 검증
    expect(game.getState().gameStatus).toBe('PLAYING');
  });
});
```

### 2. 픽스처 사용

```typescript
import { createIPiece } from '../fixtures/pieces';
import { createEmptyBoard } from '../fixtures/boards';

test('보드에 피스를 배치할 수 있어야 함', () => {
  const board = createEmptyBoard();
  const piece = createIPiece();
  const newBoard = board.placePiece(piece);

  expect(newBoard).toBeValidBoard();
});
```

### 3. 헬퍼 함수 사용

```typescript
import { expectGameState } from '../helpers/test-utils';

test('점수 계산이 정확해야 함', () => {
  const game = new Game();
  game.start();

  // 게임 진행...

  expectGameState(game, { score: 100, level: 1 });
});
```

### 4. 커스텀 매처 사용

```typescript
test('유효한 보드를 생성해야 함', () => {
  const board = new Board(10, 20);

  expect(board).toBeValidBoard();
  expect(board).toHaveDimensions(10, 20);
});
```

### 5. 엣지 케이스 테스트

```typescript
describe('경계값 테스트', () => {
  test('최소값 처리', () => {
    expect(clamp(0, 0, 10)).toBe(0);
  });

  test('최대값 처리', () => {
    expect(clamp(10, 0, 10)).toBe(10);
  });

  test('범위 밖의 값', () => {
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(11, 0, 10)).toBe(10);
  });
});
```

---

## 📊 커버리지 관리

### 커버리지 확인

```bash
# 커버리지 리포트 생성
npm run test:coverage

# 리포트 확인 (Windows)
start coverage/lcov-report/index.html

# 리포트 확인 (macOS)
open coverage/lcov-report/index.html
```

### 커버리지 목표

| 계층 | 타겟 | 설명 |
|------|------|------|
| Core | 100% | 모든 게임 로직 필수 |
| Utils | 90% | 수학/검증 함수 |
| Models | 85% | 타입/상수 정의 |
| Systems | 85% | 게임 시스템 |
| UI | 70% | 렌더링 (시각적 테스트) |
| **전체** | **80%** | **프로젝트 전체** |

### 커버리지 개선 프로세스

1. **현재 상태 파악**: `npm run test:coverage`
2. **커버되지 않은 부분 식별**: coverage/lcov-report 열기
3. **테스트 작성**: 빨간 라인 커버
4. **검증**: `npm run test:coverage` 재실행
5. **반복**: 목표 달성까지

---

## 🐛 디버깅 팁

### 1. 테스트 로깅

```typescript
test('로깅을 포함한 테스트', () => {
  const board = new Board(10, 20);
  console.log(board.toAscii());
  expect(board.isEmpty()).toBe(true);
});

// 실행
npm run test -- --verbose
```

### 2. 특정 테스트만 실행

```typescript
// 'test.only'로 한 테스트만 실행
test.only('이 테스트만 실행', () => {
  expect(true).toBe(true);
});

// 명령어로
npm run test -- --testNamePattern="특정 테스트 이름"
```

### 3. 테스트 스킵

```typescript
test.skip('임시로 건너뛸 테스트', () => {
  expect(true).toBe(true);
});
```

### 4. 타임아웃 조정

```typescript
test('느린 테스트', () => {
  // ...
}, 30000); // 30초

// 또는 전역 설정
jest.setTimeout(30000);
```

---

## ⚠️ 트러블슈팅

### "Cannot find module" 에러

**해결**: 경로 별칭 확인
```bash
npm run type-check
cat jest.config.js
```

### 테스트가 타임아웃

**해결**: 정리 확인 및 타임아웃 증가
```typescript
afterEach(() => {
  jest.clearAllMocks();
});

test('테스트', () => {
  // ...
}, 30000);
```

### 커버리지가 80% 미만

**해결**: 테스트 추가
```bash
npm run test:coverage
# coverage/lcov-report/index.html 확인
# 테스트 추가 작성
```

### 커스텀 매처 오류

**해결**: setup.ts 확인
```bash
grep -n "setupFilesAfterEnv" jest.config.js
npm run test -- --clearCache
```

---

## ✅ 체크리스트

### 새 기능 추가 시

- [ ] 단위 테스트 작성
- [ ] 통합 테스트 작성
- [ ] 엣지 케이스 테스트
- [ ] 커버리지 80% 이상
- [ ] 모든 테스트 통과

### 버그 수정 시

- [ ] 버그 재현 테스트 작성
- [ ] 버그 수정
- [ ] 테스트 통과 확인
- [ ] 회귀 테스트

### 배포 전

- [ ] 모든 테스트 통과
- [ ] 커버리지 80% 이상
- [ ] Core 계층 100%
- [ ] 린트 통과
- [ ] 타입 체크 통과

```bash
npm run type-check && npm run lint && npm run test:coverage
```

---

## 📚 추가 자료

### 공식 문서
- [Jest 공식 문서](https://jestjs.io/)
- [ts-jest 문서](https://kulshekhar.github.io/ts-jest/)

### 테트리스 프로젝트
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [API.md](./API.md)
- [DEVELOPMENT.md](./DEVELOPMENT.md)

### 테스트 자료
- [테스트 픽스처](../tests/fixtures/)
- [테스트 헬퍼](../tests/helpers/)
- [테스트 예제](../tests/unit/)

---

**테스트 전략**: TDD (Test-Driven Development)
- 기능 구현 전 테스트 작성
- 모든 코드는 테스트를 통해 검증
- 커버리지 80% 이상 유지

**최종 목표**: 안정적이고 유지보수하기 쉬운 게임 코드
