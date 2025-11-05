# Utils Layer - 유틸리티

프로젝트 전체에서 사용되는 헬퍼 함수와 상수를 제공하는 계층입니다.

## 📂 구조

```
utils/
├── constants.ts     # 게임 설정값과 상수
├── math.ts          # 수학 유틸리티 함수
├── validators.ts    # 검증 함수
└── index.ts         # 모듈 export
```

## 📄 파일 설명

### constants.ts
- BOARD_WIDTH, BOARD_HEIGHT (게임 보드 크기)
- 테트로미노 색상 정의
- 게임 설정값 (점수 계산식 등)

### math.ts
- clamp(): 값을 범위 내로 제한
- isInBounds(): 좌표가 범위 내 확인
- 기타 수학 유틸리티

### validators.ts
- 입력 값 검증
- 게임 상태 검증
- 데이터 무결성 확인

## 🎯 설계 원칙

- 순수 함수: 부작용 없는 함수만 제공
- 재사용성: 여러 모듈에서 사용 가능
- 단순함: 복잡한 로직은 타겟 모듈에 구현

더 자세한 정보는 `docs/API.md`를 참고하세요.
