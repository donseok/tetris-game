/**
 * Systems 계층 - Gravity.test.ts 테스트
 * 중력 시스템의 단위 테스트
 */

import { Gravity } from '@systems/Gravity';

describe('Gravity 시스템', () => {
  describe('getGravitySpeed()', () => {
    test('레벨 1의 중력 속도는 기본값이어야 함', () => {
      const speed = Gravity.getGravitySpeed(1);
      expect(typeof speed).toBe('number');
      expect(speed).toBeGreaterThan(0);
    });

    test('레벨이 높을수록 중력이 더 빨라야 함', () => {
      const speed1 = Gravity.getGravitySpeed(1);
      const speed5 = Gravity.getGravitySpeed(5);
      const speed10 = Gravity.getGravitySpeed(10);

      // 높은 레벨일수록 밀리초 값이 작아야 함 (더 빠름)
      expect(speed5).toBeLessThan(speed1);
      expect(speed10).toBeLessThan(speed5);
    });

    test('최대 레벨(30)도 계산 가능해야 함', () => {
      const speed = Gravity.getGravitySpeed(30);
      expect(speed).toBeGreaterThan(0);
    });

    test('음수 레벨은 기본 속도를 반환해야 함', () => {
      const speed = Gravity.getGravitySpeed(-1);
      expect(speed).toBeGreaterThan(0);
    });
  });

  describe('shouldApplyGravity()', () => {
    test('충분한 시간이 경과하면 true를 반환해야 함', () => {
      const speed = 1000; // 1초
      const lastTime = Date.now() - 1100; // 1.1초 전

      expect(Gravity.shouldApplyGravity(lastTime, speed)).toBe(true);
    });

    test('시간이 충분하지 않으면 false를 반환해야 함', () => {
      const speed = 1000; // 1초
      const lastTime = Date.now() - 500; // 0.5초 전

      expect(Gravity.shouldApplyGravity(lastTime, speed)).toBe(false);
    });

    test('정확히 시간이 경과했을 때 true를 반환해야 함', () => {
      const speed = 1000;
      const lastTime = Date.now() - 1000;

      expect(Gravity.shouldApplyGravity(lastTime, speed)).toBe(true);
    });

    test('빠른 속도(낮은 값)일 때도 작동해야 함', () => {
      const speed = 100; // 100ms
      const lastTime = Date.now() - 150; // 150ms 전

      expect(Gravity.shouldApplyGravity(lastTime, speed)).toBe(true);
    });
  });

  describe('getFramesUntilGravity()', () => {
    test('남은 프레임을 계산해야 함', () => {
      const speed = 1000; // 1초 = 60fps 기준 60프레임
      const lastTime = Date.now() - 500; // 500ms 전
      const framerate = 60;

      const frames = Gravity.getFramesUntilGravity(lastTime, speed, framerate);

      expect(frames).toBeGreaterThan(0);
      expect(frames).toBeLessThanOrEqual(60);
    });

    test('0 프레임 또는 양수를 반환해야 함', () => {
      const speed = 500;
      const lastTime = Date.now() - 1000; // 이미 경과함
      const framerate = 60;

      const frames = Gravity.getFramesUntilGravity(lastTime, speed, framerate);

      expect(frames).toBeGreaterThanOrEqual(0);
    });
  });

  describe('getGravitySpeedMs()', () => {
    test('레벨에 따른 중력 속도를 밀리초로 반환해야 함', () => {
      const speed = Gravity.getGravitySpeedMs(1);

      expect(typeof speed).toBe('number');
      expect(speed).toBeGreaterThan(0);
      expect(speed).toBeLessThan(10000); // 10초 이하
    });

    test('레벨이 높을수록 속도가 빨라야 함', () => {
      const speed1 = Gravity.getGravitySpeedMs(1);
      const speed10 = Gravity.getGravitySpeedMs(10);
      const speed30 = Gravity.getGravitySpeedMs(30);

      expect(speed10).toBeLessThan(speed1);
      expect(speed30).toBeLessThan(speed10);
    });
  });

  describe('getGravitySpeedPerSecond()', () => {
    test('초당 몇 칸 떨어지는지 반환해야 함', () => {
      const cellsPerSec = Gravity.getGravitySpeedPerSecond(1);

      expect(cellsPerSec).toBeGreaterThan(0);
      expect(cellsPerSec).toBeLessThan(100);
    });

    test('레벨이 높을수록 초당 낙하 속도가 빨라야 함', () => {
      const speed1 = Gravity.getGravitySpeedPerSecond(1);
      const speed10 = Gravity.getGravitySpeedPerSecond(10);

      expect(speed10).toBeGreaterThan(speed1);
    });
  });

  describe('resetGravityTimer()', () => {
    test('현재 시간을 반환해야 함', () => {
      const now = Gravity.resetGravityTimer();

      expect(typeof now).toBe('number');
      expect(now).toBeCloseTo(Date.now(), -2); // 대략 현재 시간
    });
  });

  describe('calculateLockDownDelay()', () => {
    test('Lock-down 지연 시간을 계산해야 함', () => {
      const delay = Gravity.calculateLockDownDelay(1);

      expect(delay).toBeGreaterThan(0);
      expect(delay).toBeLessThan(10000);
    });

    test('레벨이 높을수록 lock-down이 빨라야 함', () => {
      const delay1 = Gravity.calculateLockDownDelay(1);
      const delay10 = Gravity.calculateLockDownDelay(10);

      expect(delay10).toBeLessThan(delay1);
    });
  });

  describe('isLevelTooHigh()', () => {
    test('레벨 30은 유효해야 함', () => {
      expect(Gravity.isLevelTooHigh(30)).toBe(false);
    });

    test('레벨 31은 너무 높아야 함', () => {
      expect(Gravity.isLevelTooHigh(31)).toBe(true);
    });

    test('음수 레벨은 유효해야 함 (기본값으로 처리)', () => {
      expect(Gravity.isLevelTooHigh(-1)).toBe(false);
    });
  });

  describe('normalizeLevel()', () => {
    test('유효한 레벨은 그대로 반환해야 함', () => {
      expect(Gravity.normalizeLevel(1)).toBe(1);
      expect(Gravity.normalizeLevel(15)).toBe(15);
      expect(Gravity.normalizeLevel(30)).toBe(30);
    });

    test('레벨이 너무 높으면 최대값으로 제한해야 함', () => {
      expect(Gravity.normalizeLevel(50)).toBe(30);
      expect(Gravity.normalizeLevel(100)).toBe(30);
    });

    test('음수 레벨은 1로 설정해야 함', () => {
      expect(Gravity.normalizeLevel(0)).toBe(1);
      expect(Gravity.normalizeLevel(-5)).toBe(1);
    });
  });

  describe('getSpeedProgression()', () => {
    test('0에서 30 레벨까지의 속도 진행을 반환해야 함', () => {
      const progression = Gravity.getSpeedProgression();

      expect(Array.isArray(progression)).toBe(true);
      expect(progression.length).toBeGreaterThan(0);
    });

    test('속도가 점진적으로 증가해야 함', () => {
      const progression = Gravity.getSpeedProgression();

      for (let i = 1; i < progression.length; i++) {
        // 레벨이 높아질수록 밀리초 값이 작아져야 함 (더 빠른 속도)
        expect(progression[i]).toBeLessThan(progression[i - 1]);
      }
    });
  });
});
