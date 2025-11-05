/**
 * 게임 상수 - Game Constants
 *
 * 게임 전체에서 사용되는 상수값들을 정의합니다.
 */

import { GameConfig } from '@models/types';

/**
 * 게임 보드 기본 설정
 * Board dimensions
 */
export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

/**
 * 게임 보드 렌더링 설정
 * Board rendering configuration
 */
export const CELL_SIZE = 30; // 픽셀 단위 (pixels)
export const BOARD_PIXEL_WIDTH = BOARD_WIDTH * CELL_SIZE; // 300px
export const BOARD_PIXEL_HEIGHT = BOARD_HEIGHT * CELL_SIZE; // 600px

/**
 * 테트로미노 색상 정의
 * Tetromino colors
 */
export const COLORS = {
  I: '#00f0f0', // 하늘색 (Cyan)
  O: '#f0f000', // 노란색 (Yellow)
  T: '#a000f0', // 자주색 (Purple)
  S: '#00f000', // 초록색 (Green)
  Z: '#f00000', // 빨간색 (Red)
  J: '#0000f0', // 파란색 (Blue)
  L: '#f0a000', // 주황색 (Orange)
  EMPTY: '#1a1a2e', // 빈 셀 배경색 (Dark)
  BORDER: '#16c784', // 테두리 색상 (Border)
  TEXT: '#ffffff', // 텍스트 색상 (White)
} as const;

/**
 * 게임 속도 설정
 * Game speed configuration
 */
export const GRAVITY_BASE_SPEED = 1000; // 밀리초 (milliseconds) - 1초
export const GRAVITY_MIN_SPEED = 100; // 최소 속도
export const GRAVITY_LEVEL_MULTIPLIER = 0.9; // 레벨당 속도 배율

/**
 * 입력 설정
 * Input configuration
 */
export const INPUT_REPEAT_DELAY = 150; // 밀리초 (키 입력 반복 대기 시간)
export const INPUT_MOVE_DELAY = 50; // 좌우 이동 딜레이
export const HARD_DROP_DELAY = 100; // 하드 드롭 딜레이

/**
 * 점수 설정
 * Scoring configuration
 */
export const SCORE_SINGLE_LINE = 40; // 1줄 클리어 점수
export const SCORE_DOUBLE_LINE = 100; // 2줄 클리어 점수
export const SCORE_TRIPLE_LINE = 300; // 3줄 클리어 점수
export const SCORE_TETRIS = 1200; // 4줄 클리어 점수 (테트리스)
export const SCORE_SOFT_DROP = 1; // 소프트 드롭 점수
export const SCORE_HARD_DROP = 2; // 하드 드롭 점수

/**
 * 레벨 설정
 * Level configuration
 */
export const LINES_PER_LEVEL = 10; // 레벨당 클리어할 줄 수
export const MAX_LEVEL = 30; // 최대 레벨

/**
 * 기본 게임 설정
 * Default game configuration
 */
export const DEFAULT_GAME_CONFIG: GameConfig = {
  boardWidth: BOARD_WIDTH,
  boardHeight: BOARD_HEIGHT,
  initialGravityLevel: 1,
  linesClearBonus: 100,
  scoringFormula: 'classic',
} as const;

/**
 * UI 설정
 * UI configuration
 */
export const NEXT_PIECE_PREVIEW_SIZE = 4; // 다음 피스 미리보기 크기
export const GAME_OVER_ANIMATION_DURATION = 1000; // 게임 오버 애니메이션 (밀리초)

/**
 * 디버그 설정
 * Debug configuration
 */
export const DEBUG_MODE = false; // 디버그 모드 활성화
export const DEBUG_SHOW_GRID = false; // 그리드 표시
export const DEBUG_SHOW_COLLISION = false; // 충돌 영역 표시
export const DEBUG_GRAVITY_SPEED = 500; // 디버그 모드 중력 속도

/**
 * 게임 상태 재개 시간
 * Resume game delay
 */
export const GAME_START_DELAY = 500; // 게임 시작 딜레이 (밀리초)
export const PIECE_SPAWN_DELAY = 200; // 피스 스폰 딜레이

/**
 * 애니메이션 설정
 * Animation configuration
 */
export const LINE_CLEAR_ANIMATION_DURATION = 200; // 라인 클리어 애니메이션
export const LEVEL_UP_ANIMATION_DURATION = 300; // 레벨 업 애니메이션
export const PIECE_LOCK_DELAY = 500; // 피스 잠금 딜레이 (배치 전 대기 시간)

/**
 * 키보드 입력 바인딩 (기본값)
 * Default keyboard bindings
 */
export const DEFAULT_KEY_BINDINGS = {
  moveLeft: ['ArrowLeft', 'a', 'A'],
  moveRight: ['ArrowRight', 'd', 'D'],
  moveDown: ['ArrowDown', 's', 'S'],
  hardDrop: [' ', 'w', 'W'],
  rotateCW: ['ArrowUp', 'e', 'E'],
  rotateCCW: ['z', 'Z', 'q', 'Q'],
  pause: ['p', 'P', 'Escape'],
  start: ['Enter', ' '],
  reset: ['r', 'R'],
} as const;

/**
 * 게임 상수 검증
 * Validate game constants
 */
export function validateConstants(): boolean {
  const errors: string[] = [];

  if (BOARD_WIDTH <= 0 || BOARD_HEIGHT <= 0) {
    errors.push('Board dimensions must be positive');
  }

  if (CELL_SIZE <= 0) {
    errors.push('Cell size must be positive');
  }

  if (GRAVITY_BASE_SPEED <= 0 || GRAVITY_MIN_SPEED <= 0) {
    errors.push('Gravity speeds must be positive');
  }

  if (GRAVITY_LEVEL_MULTIPLIER <= 0 || GRAVITY_LEVEL_MULTIPLIER >= 1) {
    errors.push('Gravity level multiplier must be between 0 and 1');
  }

  if (LINES_PER_LEVEL <= 0) {
    errors.push('Lines per level must be positive');
  }

  if (errors.length > 0) {
    console.error('Game constants validation failed:', errors);
    return false;
  }

  return true;
}
