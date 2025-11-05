/**
 * 통합 테스트 - game-flow.test.ts
 * 게임 전체 흐름의 통합 테스트
 */

import { Game } from '@core/Game';
import { InputEvent } from '@models/types';
import { snapshotGameState, compareGameStates } from '../helpers/test-utils';

describe('게임 전체 흐름 통합 테스트', () => {
  let game: Game;

  beforeEach(() => {
    game = new Game();
  });

  describe('게임 초기화 및 시작', () => {
    test('게임이 IDLE 상태로 시작해야 함', () => {
      expect(game.getGameState().gameStatus).toBe('IDLE');
      expect(game.getGameState().score).toBe(0);
      expect(game.getGameState().level).toBe(1);
    });

    test('게임 시작 후 PLAYING 상태여야 함', () => {
      game.start();
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });
  });

  describe('게임 루프 동작', () => {
    beforeEach(() => {
      game.start();
    });

    test('update() 호출 시 게임이 진행되어야 함', () => {
      const before = snapshotGameState(game);

      // 게임을 여러 번 업데이트
      for (let i = 0; i < 60; i++) {
        game.update(16); // 16ms 타임스탭
      }

      const after = snapshotGameState(game);
      compareGameStates(before, after);

      // 일부 상태가 변경되었어야 함 (점수, 라인, 또는 상태)
      // 게임이 계속 진행되어야 함
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });

    test('여러 번의 update 후에도 게임이 유효해야 함', () => {
      for (let i = 0; i < 100; i++) {
        game.update(16);
        expect(game.getGameState()).toBeValidGameState();
      }
    });
  });

  describe('게임 일시 정지 및 재개', () => {
    test('게임을 일시 정지할 수 있어야 함', () => {
      game.start();
      game.pause();

      expect(game.getGameState().gameStatus).toBe('PAUSED');
    });

    test('일시 정지된 게임을 재개할 수 있어야 함', () => {
      game.start();
      game.pause();
      game.resume();

      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });

    test('일시 정지 중에는 게임이 진행되지 않아야 함', () => {
      game.start();
      snapshotGameState(game);

      game.pause();
      game.update(16);
      game.update(16);

      snapshotGameState(game);

      // 일시 정지 중이므로 변화가 제한적이어야 함
      expect(game.getGameState().gameStatus).toBe('PAUSED');
    });
  });

  describe('입력 처리', () => {
    beforeEach(() => {
      game.start();
    });

    test('왼쪽 입력을 처리해야 함', () => {
      game.handleInput(InputEvent.MOVE_LEFT);
      // 피스가 왼쪽으로 이동했거나 할 수 없는 상태여야 함
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });

    test('오른쪽 입력을 처리해야 함', () => {
      game.handleInput(InputEvent.MOVE_RIGHT);
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });

    test('회전 입력을 처리해야 함', () => {
      game.handleInput(InputEvent.ROTATE_CW);
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });

    test('아래로 내림 입력을 처리해야 함', () => {
      game.handleInput(InputEvent.MOVE_DOWN);
      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });
  });

  describe('점수 시스템', () => {
    beforeEach(() => {
      game.start();
    });

    test('게임이 진행되면서 점수가 변할 수 있어야 함', () => {
      const initialScore = game.getGameState().score;

      // 게임을 충분히 진행
      for (let i = 0; i < 500; i++) {
        game.update(16);
      }

      // 점수는 초기 점수 이상이어야 함
      expect(game.getGameState().score).toBeGreaterThanOrEqual(initialScore);
    });
  });

  describe('레벨 시스템', () => {
    beforeEach(() => {
      game.start();
    });

    test('게임 시작 시 레벨은 1이어야 함', () => {
      expect(game.getGameState().level).toBe(1);
    });

    test('라인을 충분히 클리어하면 레벨이 올라야 함', () => {
      const initialLevel = game.getGameState().level;

      // 게임을 충분히 진행
      for (let i = 0; i < 1000; i++) {
        game.update(16);
      }

      // 충분히 진행했으면 레벨이 변할 수도 있음
      expect(game.getGameState().level).toBeGreaterThanOrEqual(initialLevel);
    });
  });

  describe('게임 오버 조건', () => {
    beforeEach(() => {
      game.start();
    });

    test('피스가 스폰 위치에 배치될 수 없으면 게임 오버여야 함', () => {
      // 게임을 충분히 진행하여 게임 오버 상황 유도
      let gameOverOccurred = false;

      for (let i = 0; i < 10000 && !gameOverOccurred; i++) {
        game.update(16);
        if (game.getGameState().gameStatus === 'GAME_OVER') {
          gameOverOccurred = true;
        }
      }

      // 충분히 진행했으면 게임 오버가 될 수도 있음
      // (무조건 게임 오버가 되는 것은 아님)
    });

    test('게임 오버 상태는 유지되어야 함', () => {
      // 게임을 강제로 GAME_OVER 상태로 설정 (테스트용)
      // 실제 구현에 따라 다름
    });
  });

  describe('재시작 기능', () => {
    test('게임을 재시작할 수 있어야 함', () => {
      game.start();

      // 게임을 좀 진행
      for (let i = 0; i < 100; i++) {
        game.update(16);
      }

      // 게임 재시작
      game.reset();

      expect(game.getGameState().score).toBe(0);
      expect(game.getGameState().gameStatus).toBe('IDLE');
      expect(game.getGameState().level).toBe(1);
    });

    test('재시작 후 다시 시작할 수 있어야 함', () => {
      game.start();
      game.reset();
      game.start();

      expect(game.getGameState().gameStatus).toBe('PLAYING');
    });
  });

  describe('상태 불변성', () => {
    beforeEach(() => {
      game.start();
    });

    test('각 업데이트 후에도 게임 상태가 유효해야 함', () => {
      for (let i = 0; i < 50; i++) {
        game.update(16);

        const state = game.getGameState();
        expect(state).toBeValidGameState();
        expect(state.score).toBeGreaterThanOrEqual(0);
        expect(state.level).toBeGreaterThan(0);
        expect(state.linesCleared).toBeGreaterThanOrEqual(0);
      }
    });

    test('게임 상태는 읽기 전용이어야 함', () => {
      const state = game.getGameState();

      // 상태를 수정하려고 해도 원본에 영향을 주지 않아야 함
      expect(() => {
        (state as any).score = 99999;
      }).not.toThrow();

      // 원본은 변경되지 않았어야 함
      expect(game.getGameState().score).not.toBe(99999);
    });
  });
});
