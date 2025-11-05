/**
 * Systems 계층 - Input.test.ts 테스트
 * 입력 처리 시스템의 단위 테스트
 */

import { Input } from '@systems/Input';
import { InputType } from '@models/types';

describe('Input 시스템', () => {
  describe('isValidInput()', () => {
    test('유효한 입력 타입을 인식해야 함', () => {
      const validInputs: InputType[] = [
        'LEFT',
        'RIGHT',
        'DOWN',
        'ROTATE_CW',
        'ROTATE_CCW',
        'HARD_DROP',
        'PAUSE',
      ];

      validInputs.forEach((input) => {
        expect(Input.isValidInput(input)).toBe(true);
      });
    });

    test('유효하지 않은 입력을 거부해야 함', () => {
      expect(Input.isValidInput('INVALID' as InputType)).toBe(false);
      expect(Input.isValidInput('' as InputType)).toBe(false);
    });
  });

  describe('isMovementInput()', () => {
    test('이동 입력을 구분해야 함', () => {
      expect(Input.isMovementInput('LEFT')).toBe(true);
      expect(Input.isMovementInput('RIGHT')).toBe(true);
      expect(Input.isMovementInput('DOWN')).toBe(true);
    });

    test('회전 입력은 이동이 아니어야 함', () => {
      expect(Input.isMovementInput('ROTATE_CW')).toBe(false);
      expect(Input.isMovementInput('ROTATE_CCW')).toBe(false);
    });

    test('기타 입력도 구분해야 함', () => {
      expect(Input.isMovementInput('HARD_DROP')).toBe(false);
      expect(Input.isMovementInput('PAUSE')).toBe(false);
    });
  });

  describe('isRotationInput()', () => {
    test('회전 입력을 구분해야 함', () => {
      expect(Input.isRotationInput('ROTATE_CW')).toBe(true);
      expect(Input.isRotationInput('ROTATE_CCW')).toBe(true);
    });

    test('다른 입력은 회전이 아니어야 함', () => {
      expect(Input.isRotationInput('LEFT')).toBe(false);
      expect(Input.isRotationInput('RIGHT')).toBe(false);
      expect(Input.isRotationInput('DOWN')).toBe(false);
    });
  });

  describe('isActionInput()', () => {
    test('액션 입력을 구분해야 함', () => {
      expect(Input.isActionInput('HARD_DROP')).toBe(true);
      expect(Input.isActionInput('PAUSE')).toBe(true);
    });

    test('이동 입력은 액션이 아니어야 함', () => {
      expect(Input.isActionInput('LEFT')).toBe(false);
      expect(Input.isActionInput('RIGHT')).toBe(false);
    });
  });

  describe('canInputRepeat()', () => {
    test('연속 입력 가능한 입력을 확인해야 함', () => {
      expect(Input.canInputRepeat('LEFT')).toBe(true);
      expect(Input.canInputRepeat('RIGHT')).toBe(true);
      expect(Input.canInputRepeat('DOWN')).toBe(true);
    });

    test('반복 불가능한 입력도 있어야 함', () => {
      expect(Input.canInputRepeat('PAUSE')).toBe(false);
      // HARD_DROP도 반복 불가능할 수 있음
    });
  });

  describe('getRepeatDelay()', () => {
    test('초기 연속 입력 지연을 반환해야 함', () => {
      const delay = Input.getRepeatDelay('initial');

      expect(delay).toBeGreaterThan(0);
    });

    test('지속 연속 입력 지연을 반환해야 함', () => {
      const delay = Input.getRepeatDelay('repeat');

      expect(delay).toBeGreaterThan(0);
    });

    test('지속 입력이 초기보다 빨라야 함', () => {
      const initialDelay = Input.getRepeatDelay('initial');
      const repeatDelay = Input.getRepeatDelay('repeat');

      expect(repeatDelay).toBeLessThan(initialDelay);
    });
  });

  describe('shouldProcessInput()', () => {
    test('충분한 시간이 경과하면 입력을 처리해야 함', () => {
      const lastInputTime = Date.now() - 200; // 200ms 전
      const delay = 100; // 100ms

      expect(Input.shouldProcessInput(lastInputTime, delay)).toBe(true);
    });

    test('시간이 충분하지 않으면 입력을 처리하지 않아야 함', () => {
      const lastInputTime = Date.now() - 50; // 50ms 전
      const delay = 100; // 100ms

      expect(Input.shouldProcessInput(lastInputTime, delay)).toBe(false);
    });
  });

  describe('getInputDirection()', () => {
    test('LEFT 입력의 방향을 반환해야 함', () => {
      const direction = Input.getInputDirection('LEFT');

      expect(direction).toBe(-1); // 왼쪽
    });

    test('RIGHT 입력의 방향을 반환해야 함', () => {
      const direction = Input.getInputDirection('RIGHT');

      expect(direction).toBe(1); // 오른쪽
    });

    test('DOWN 입력의 방향을 반환해야 함', () => {
      const direction = Input.getInputDirection('DOWN');

      expect(direction).toBe(1); // 아래쪽
    });

    test('회전 입력은 방향이 없어야 함', () => {
      const direction = Input.getInputDirection('ROTATE_CW');

      expect(direction).toBe(0); // 방향 없음
    });
  });

  describe('getInputDescription()', () => {
    test('입력의 설명을 반환해야 함', () => {
      expect(Input.getInputDescription('LEFT')).toBe('Move left');
      expect(Input.getInputDescription('RIGHT')).toBe('Move right');
      expect(Input.getInputDescription('DOWN')).toBe('Move down');
      expect(Input.getInputDescription('ROTATE_CW')).toBe('Rotate clockwise');
      expect(Input.getInputDescription('HARD_DROP')).toBe('Hard drop');
    });
  });

  describe('combineInputs()', () => {
    test('두 입력을 조합할 수 있어야 함', () => {
      const combined = Input.combineInputs('LEFT', 'DOWN');

      expect(Array.isArray(combined)).toBe(true);
      expect(combined).toContain('LEFT');
      expect(combined).toContain('DOWN');
    });

    test('중복 입력을 제거해야 함', () => {
      const combined = Input.combineInputs('LEFT', 'LEFT');

      expect(combined).toEqual(['LEFT']);
    });
  });

  describe('debounceInput()', () => {
    test('입력을 디바운스해야 함', () => {
      const lastTime = Date.now() - 150; // 150ms 전
      const debounceTime = 100; // 100ms

      const shouldProcess = Input.shouldProcessInput(lastTime, debounceTime);

      expect(shouldProcess).toBe(true);
    });
  });

  describe('isInputModified()', () => {
    test('수정된 입력을 감지해야 함', () => {
      const isModified = Input.isInputModified({
        ctrlKey: false,
        shiftKey: false,
      });

      expect(typeof isModified).toBe('boolean');
    });

    test('Shift 키로 수정된 입력을 감지해야 함', () => {
      const isModified = Input.isInputModified({
        ctrlKey: false,
        shiftKey: true,
      });

      expect(isModified).toBe(true);
    });

    test('Ctrl 키로 수정된 입력을 감지해야 함', () => {
      const isModified = Input.isInputModified({
        ctrlKey: true,
        shiftKey: false,
      });

      expect(isModified).toBe(true);
    });
  });

  describe('getAllInputTypes()', () => {
    test('모든 입력 타입을 반환해야 함', () => {
      const types = Input.getAllInputTypes();

      expect(Array.isArray(types)).toBe(true);
      expect(types.length).toBeGreaterThan(0);
      expect(types).toContain('LEFT');
      expect(types).toContain('RIGHT');
      expect(types).toContain('DOWN');
    });
  });

  describe('getInputPriority()', () => {
    test('입력의 우선순위를 반환해야 함', () => {
      const priority = Input.getInputPriority('HARD_DROP');

      expect(typeof priority).toBe('number');
      expect(priority).toBeGreaterThan(0);
    });

    test('하드 드롭이 이동보다 우선순위가 높아야 함', () => {
      const hardDropPriority = Input.getInputPriority('HARD_DROP');
      const leftPriority = Input.getInputPriority('LEFT');

      expect(hardDropPriority).toBeGreaterThan(leftPriority);
    });
  });
});
