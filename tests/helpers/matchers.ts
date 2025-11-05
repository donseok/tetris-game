/**
 * Jest 커스텀 매처 (Custom Matchers)
 * 테트리스 게임 테스트용 커스텀 expect() 확장
 */

import { Board } from '@core/Board';
import { Piece } from '@core/Piece';
import { Game } from '@core/Game';
import { BoardState } from '@models/board-state';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';

declare global {
  namespace jest {
    interface Matchers<R> {
      toBeValidBoard(): R;
      toBeValidPiece(): R;
      toBeValidGameState(): R;
      toHaveScore(expected: number): R;
      toHaveLevel(expected: number): R;
      toHaveLines(expected: number): R;
      toHaveGameStatus(expected: string): R;
      toBeFullRow(rowIndex: number): R;
      toBeEmptyRow(rowIndex: number): R;
      toHaveDimensions(width: number, height: number): R;
      toContainBlock(x: number, y: number): R;
    }
  }
}

/**
 * 유효한 보드인지 검증
 */
function toBeValidBoard(received: Board) {
  try {
    const state = received.getState();

    // 필수 속성 확인
    if (!state.grid || !Array.isArray(state.grid)) {
      return {
        pass: false,
        message: () => '보드의 grid가 배열이 아닙니다',
      };
    }

    // 그리드 크기 확인
    if (
      state.grid.length !== BOARD_HEIGHT ||
      state.grid.some((row) => row.length !== BOARD_WIDTH)
    ) {
      return {
        pass: false,
        message: () =>
          `보드 크기가 ${BOARD_WIDTH}x${BOARD_HEIGHT}가 아닙니다`,
      };
    }

    // 그리드 값 확인 (null 또는 string만 가능)
    const isValid = state.grid.every((row) =>
      row.every((cell) => cell === null || typeof cell === 'string'),
    );

    if (!isValid) {
      return {
        pass: false,
        message: () => '보드의 셀이 null 또는 string이 아닙니다',
      };
    }

    return {
      pass: true,
      message: () => '보드가 유효합니다',
    };
  } catch (error) {
    return {
      pass: false,
      message: () => `보드 검증 중 오류: ${error}`,
    };
  }
}

/**
 * 유효한 피스인지 검증
 */
function toBeValidPiece(received: Piece) {
  try {
    const position = received.getPosition();
    const tetromino = received.getTetromino();

    // 위치 확인
    if (
      typeof position.x !== 'number' ||
      typeof position.y !== 'number'
    ) {
      return {
        pass: false,
        message: () => '피스의 위치가 유효하지 않습니다',
      };
    }

    // 테트로미노 확인
    if (!tetromino) {
      return {
        pass: false,
        message: () => '피스의 테트로미노가 없습니다',
      };
    }

    // 블록 확인
    const blocks = tetromino.getBlocks();
    if (!Array.isArray(blocks) || blocks.length === 0) {
      return {
        pass: false,
        message: () => '테트로미노에 블록이 없습니다',
      };
    }

    return {
      pass: true,
      message: () => '피스가 유효합니다',
    };
  } catch (error) {
    return {
      pass: false,
      message: () => `피스 검증 중 오류: ${error}`,
    };
  }
}

/**
 * 유효한 게임 상태인지 검증
 */
function toBeValidGameState(received: Game) {
  try {
    const state = received.getState();

    // 필수 속성 확인
    if (typeof state.score !== 'number' || state.score < 0) {
      return {
        pass: false,
        message: () => '점수가 유효하지 않습니다',
      };
    }

    if (typeof state.level !== 'number' || state.level < 1) {
      return {
        pass: false,
        message: () => '레벨이 유효하지 않습니다',
      };
    }

    if (typeof state.linesCleared !== 'number' || state.linesCleared < 0) {
      return {
        pass: false,
        message: () => '클리어 라인 수가 유효하지 않습니다',
      };
    }

    const validStatuses = ['IDLE', 'PLAYING', 'PAUSED', 'GAME_OVER'];
    if (!validStatuses.includes(state.gameStatus)) {
      return {
        pass: false,
        message: () => `게임 상태가 유효하지 않습니다: ${state.gameStatus}`,
      };
    }

    return {
      pass: true,
      message: () => '게임 상태가 유효합니다',
    };
  } catch (error) {
    return {
      pass: false,
      message: () => `게임 상태 검증 중 오류: ${error}`,
    };
  }
}

/**
 * 게임의 점수 검증
 */
function toHaveScore(received: Game, expected: number) {
  const state = received.getState();
  const pass = state.score === expected;

  return {
    pass,
    message: () =>
      pass
        ? `점수가 ${expected}입니다`
        : `점수가 ${state.score}인데 ${expected}를 기대했습니다`,
  };
}

/**
 * 게임의 레벨 검증
 */
function toHaveLevel(received: Game, expected: number) {
  const state = received.getState();
  const pass = state.level === expected;

  return {
    pass,
    message: () =>
      pass
        ? `레벨이 ${expected}입니다`
        : `레벨이 ${state.level}인데 ${expected}를 기대했습니다`,
  };
}

/**
 * 게임의 클리어 라인 수 검증
 */
function toHaveLines(received: Game, expected: number) {
  const state = received.getState();
  const pass = state.linesCleared === expected;

  return {
    pass,
    message: () =>
      pass
        ? `클리어 라인이 ${expected}입니다`
        : `클리어 라인이 ${state.linesCleared}인데 ${expected}를 기대했습니다`,
  };
}

/**
 * 게임의 상태 검증
 */
function toHaveGameStatus(received: Game, expected: string) {
  const state = received.getState();
  const pass = state.gameStatus === expected;

  return {
    pass,
    message: () =>
      pass
        ? `게임 상태가 ${expected}입니다`
        : `게임 상태가 ${state.gameStatus}인데 ${expected}를 기대했습니다`,
  };
}

/**
 * 특정 줄이 모두 찬 행(Full Row)인지 검증
 */
function toBeFullRow(received: Board, rowIndex: number) {
  const state = received.getState();
  const row = state.grid[rowIndex];

  if (!row) {
    return {
      pass: false,
      message: () => `행 ${rowIndex}이 존재하지 않습니다`,
    };
  }

  const pass = row.every((cell) => cell !== null);

  return {
    pass,
    message: () =>
      pass
        ? `행 ${rowIndex}이 모두 찼습니다`
        : `행 ${rowIndex}이 완전히 차있지 않습니다`,
  };
}

/**
 * 특정 줄이 모두 비어있는 행(Empty Row)인지 검증
 */
function toBeEmptyRow(received: Board, rowIndex: number) {
  const state = received.getState();
  const row = state.grid[rowIndex];

  if (!row) {
    return {
      pass: false,
      message: () => `행 ${rowIndex}이 존재하지 않습니다`,
    };
  }

  const pass = row.every((cell) => cell === null);

  return {
    pass,
    message: () =>
      pass
        ? `행 ${rowIndex}이 모두 비어있습니다`
        : `행 ${rowIndex}에 블록이 있습니다`,
  };
}

/**
 * 보드의 크기 검증
 */
function toHaveDimensions(
  received: Board,
  expectedWidth: number,
  expectedHeight: number,
) {
  const state = received.getState();
  const width = state.grid[0]?.length ?? 0;
  const height = state.grid.length;

  const pass = width === expectedWidth && height === expectedHeight;

  return {
    pass,
    message: () =>
      pass
        ? `보드 크기가 ${expectedWidth}x${expectedHeight}입니다`
        : `보드 크기가 ${width}x${height}인데 ${expectedWidth}x${expectedHeight}을 기대했습니다`,
  };
}

/**
 * 보드의 특정 위치에 블록이 있는지 검증
 */
function toContainBlock(received: Board, x: number, y: number) {
  const state = received.getState();
  const cell = state.grid[y]?.[x];
  const pass = cell !== null && cell !== undefined;

  return {
    pass,
    message: () =>
      pass
        ? `위치 (${x}, ${y})에 블록이 있습니다`
        : `위치 (${x}, ${y})에 블록이 없습니다`,
  };
}

/**
 * Jest에 커스텀 매처 등록
 */
export function registerCustomMatchers(): void {
  expect.extend({
    toBeValidBoard,
    toBeValidPiece,
    toBeValidGameState,
    toHaveScore,
    toHaveLevel,
    toHaveLines,
    toHaveGameStatus,
    toBeFullRow,
    toBeEmptyRow,
    toHaveDimensions,
    toContainBlock,
  });
}

/**
 * jest.setup.ts에서 이 함수를 호출하여
 * 모든 테스트에서 커스텀 매처를 사용할 수 있도록 함
 */
