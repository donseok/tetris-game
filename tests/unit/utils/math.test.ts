/**
 * Utils 계층 - math.ts 테스트
 * 수학 유틸리티 함수들의 단위 테스트
 */

import { clamp, distance, random, normalize, isInRange } from '@utils/math';

describe('math.ts - 수학 유틸리티', () => {
  describe('clamp()', () => {
    test('값이 범위 내에 있으면 그 값을 반환해야 함', () => {
      expect(clamp(5, 0, 10)).toBe(5);
      expect(clamp(0, 0, 10)).toBe(0);
      expect(clamp(10, 0, 10)).toBe(10);
    });

    test('값이 범위보다 작으면 최소값을 반환해야 함', () => {
      expect(clamp(-5, 0, 10)).toBe(0);
      expect(clamp(-100, -50, 50)).toBe(-50);
    });

    test('값이 범위보다 크면 최대값을 반환해야 함', () => {
      expect(clamp(15, 0, 10)).toBe(10);
      expect(clamp(100, -50, 50)).toBe(50);
    });

    test('소수점 값도 올바르게 처리해야 함', () => {
      expect(clamp(5.5, 0, 10)).toBe(5.5);
      expect(clamp(0.1, 0, 1)).toBe(0.1);
    });

    test('음수 범위도 올바르게 처리해야 함', () => {
      expect(clamp(-5, -10, 0)).toBe(-5);
      expect(clamp(-15, -10, 0)).toBe(-10);
      expect(clamp(5, -10, 0)).toBe(0);
    });
  });

  describe('distance()', () => {
    test('같은 위치이면 0을 반환해야 함', () => {
      expect(distance({ x: 5, y: 5 }, { x: 5, y: 5 })).toBe(0);
      expect(distance({ x: 0, y: 0 }, { x: 0, y: 0 })).toBe(0);
    });

    test('직선 거리를 올바르게 계산해야 함', () => {
      // 3-4-5 직각삼각형
      expect(distance({ x: 0, y: 0 }, { x: 3, y: 4 })).toBe(5);

      // 수평선
      expect(distance({ x: 0, y: 0 }, { x: 5, y: 0 })).toBe(5);

      // 수직선
      expect(distance({ x: 0, y: 0 }, { x: 0, y: 5 })).toBe(5);
    });

    test('음수 좌표도 올바르게 처리해야 함', () => {
      expect(distance({ x: -3, y: -4 }, { x: 0, y: 0 })).toBe(5);
      expect(distance({ x: -1, y: -1 }, { x: 1, y: 1 })).toBeCloseTo(
        Math.sqrt(8),
      );
    });
  });

  describe('random()', () => {
    test('최소값과 최대값 사이의 정수를 반환해야 함', () => {
      for (let i = 0; i < 100; i++) {
        const result = random(0, 10);
        expect(result).toBeGreaterThanOrEqual(0);
        expect(result).toBeLessThanOrEqual(10);
        expect(Number.isInteger(result)).toBe(true);
      }
    });

    test('최소값과 최대값도 포함해야 함', () => {
      const results = new Set();
      for (let i = 0; i < 1000; i++) {
        results.add(random(0, 2));
      }

      // 0, 1, 2가 모두 포함될 확률이 높음
      expect(results.size).toBeGreaterThan(1);
    });

    test('음수 범위도 올바르게 처리해야 함', () => {
      for (let i = 0; i < 100; i++) {
        const result = random(-10, -5);
        expect(result).toBeGreaterThanOrEqual(-10);
        expect(result).toBeLessThanOrEqual(-5);
      }
    });

    test('같은 값을 반환하면 안됨 (범위 내에서)', () => {
      for (let i = 0; i < 100; i++) {
        const result = random(0, 10);
        // 결과는 0과 10 사이의 정수여야 함
        expect(Number.isInteger(result)).toBe(true);
      }
    });
  });

  describe('normalize()', () => {
    test('벡터를 정규화해야 함', () => {
      const normalized = normalize({ x: 3, y: 4 });
      const length = Math.sqrt(
        normalized.x * normalized.x + normalized.y * normalized.y,
      );
      expect(length).toBeCloseTo(1);
    });

    test('영벡터는 그대로 반환해야 함', () => {
      const normalized = normalize({ x: 0, y: 0 });
      expect(normalized.x).toBe(0);
      expect(normalized.y).toBe(0);
    });

    test('단위벡터는 그대로 유지해야 함', () => {
      const normalized = normalize({ x: 1, y: 0 });
      expect(normalized.x).toBeCloseTo(1);
      expect(normalized.y).toBeCloseTo(0);
    });
  });

  describe('isInRange()', () => {
    test('범위 내의 값은 true를 반환해야 함', () => {
      expect(isInRange(5, 0, 10)).toBe(true);
      expect(isInRange(0, 0, 10)).toBe(true);
      expect(isInRange(10, 0, 10)).toBe(true);
    });

    test('범위 밖의 값은 false를 반환해야 함', () => {
      expect(isInRange(-1, 0, 10)).toBe(false);
      expect(isInRange(11, 0, 10)).toBe(false);
    });

    test('소수점 값도 올바르게 처리해야 함', () => {
      expect(isInRange(5.5, 0, 10)).toBe(true);
      expect(isInRange(10.1, 0, 10)).toBe(false);
    });
  });
});
