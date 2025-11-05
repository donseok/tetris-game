/**
 * Jest 설정 파일
 * 모든 테스트 실행 전 한 번만 실행됩니다
 */

import { registerCustomMatchers } from './helpers/matchers';

// 커스텀 Jest 매처 등록
registerCustomMatchers();

// 타임아웃 설정 (기본 5초)
jest.setTimeout(10000);

// 콘솔 메서드 목업 (불필요한 로그 제거)
// 필요시 아래 주석을 제거하여 활성화
// global.console = {
//   ...console,
//   log: jest.fn(),
//   debug: jest.fn(),
//   info: jest.fn(),
//   warn: jest.fn(),
//   error: jest.fn(),
// };

/**
 * 각 테스트 전에 실행
 */
beforeEach(() => {
  // 테스트 전 초기화 작업
});

/**
 * 각 테스트 후에 실행
 */
afterEach(() => {
  // 테스트 후 정리 작업
  jest.clearAllMocks();
});
