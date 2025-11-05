# UI Layer - 사용자 인터페이스

게임의 렌더링 및 입력을 담당하는 UI 계층입니다.

## 📂 구조

```
ui/
├── renderer.ts           # 렌더러 인터페이스
├── canvas-renderer.ts    # Canvas 구현
├── input-handler.ts      # 입력 처리
├── display.ts            # UI 표시
└── index.ts              # 모듈 export
```

## 📄 파일 설명

### renderer.ts
- Renderer 인터페이스 정의
- 렌더링 추상화 (멀티 플랫폼 지원)

### canvas-renderer.ts
- HTML5 Canvas를 이용한 렌더링 구현
- 보드, 블록, UI 요소 그리기

### input-handler.ts
- 키보드 입력 감지
- 입력 이벤트 처리

### display.ts
- 게임 UI 표시 (점수, 레벨, 다음 블록)
- UI 업데이트 로직

## 🎯 설계 원칙

- 계층 분리: 렌더링과 게임 로직 분리
- 인터페이스 기반: 구현 변경 용이
- 멀티 플랫폼: 새로운 플랫폼 추가 용이

더 자세한 정보는 `docs/ARCHITECTURE.md`를 참고하세요.
