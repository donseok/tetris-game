# 아키텍처 다이어그램 (Mermaid)

이 문서는 프로젝트의 주요 아키텍처를 Mermaid 차트를 사용하여 시각적으로 표현합니다.

## 계층형 아키텍처 다이어그램

프로젝트는 UI, 제어, 핵심 로직, 데이터의 4가지 주요 계층으로 분리되어 단방향 의존성을 가집니다. 이를 통해 각 계층은 독립적으로 개발 및 테스트가 가능하며 유지보수성이 향상됩니다.

```mermaid
graph TD
    subgraph "UI Layer (사용자 인터페이스)"
        A["Canvas Renderer & Input Handler"]
    end

    subgraph "Control Layer (제어 계층)"
        B["Game: 게임 루프 및 상태 관리"]
    end

    subgraph "Core Logic Layer (핵심 로직 계층)"
        C["Systems (입력, 회전, 중력, 점수 등)"]
        D["Core Modules (Board, Piece, Collision)"]
    end

    subgraph "Data Layer (데이터 계층)"
        E["Models (GameState, BoardState, Types)"]
        F["Constants (게임 설정, 블록 데이터)"]
    end

    %% 의존성 흐름 정의
    A -- "사용자 입력 전달" --> B
    B -- "게임 상태 업데이트 요청" --> C
    B -- "게임 상태 업데이트 요청" --> D
    C -- "로직 처리를 위해" --> D
    D -- "데이터 모델 참조" --> E
    D -- "상수 참조" --> F
    C -- "상수 참조" --> F
    
    %% 렌더링 데이터 흐름
    B -- "렌더링할 게임 상태 제공" --> A
```

### 아키텍처 흐름 설명

1.  **사용자 입력**: `UI Layer`에서 발생한 키보드 입력은 `Game` 컨트롤러로 전달됩니다.
2.  **게임 루프**: `Game` 컨트롤러는 메인 게임 루프를 실행하며, 매 프레임마다 게임 상태를 업데이트합니다.
3.  **로직 처리**: `Game` 컨트롤러는 `Systems`(입력, 중력 등)와 `Core Modules`(충돌 감지 등)를 호출하여 게임 규칙에 따른 로직을 처리합니다.
4.  **데이터 참조**: 로직 처리 과정에서 `Core Logic Layer`의 모듈들은 `Data Layer`의 데이터 모델(`Models`)과 상수(`Constants`)를 참조합니다.
5.  **상태 업데이트**: 로직 처리 결과에 따라 `Game` 컨트롤러의 게임 상태가 변경됩니다.
6.  **렌더링**: 업데이트된 게임 상태는 `UI Layer`로 전달되어 Canvas에 최종적으로 그려집니다.
