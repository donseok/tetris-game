/**
 * Input 시스템
 * 키보드 입력 처리 및 관리
 */

import { InputType } from '@models/types';

/**
 * Input 시스템
 * 게임의 모든 입력을 처리합니다.
 */
export class Input {
  /**
   * 유효한 입력 타입들
   */
  private static readonly VALID_INPUTS: InputType[] = [
    'LEFT',
    'RIGHT',
    'DOWN',
    'ROTATE_CW',
    'ROTATE_CCW',
    'HARD_DROP',
    'PAUSE',
  ];

  /**
   * DAS (Delayed Auto Shift) 초기 지연 (밀리초)
   */
  private static readonly DAS_INITIAL_DELAY = 150;

  /**
   * DAS 연속 입력 지연 (밀리초)
   */
  private static readonly DAS_REPEAT_DELAY = 50;

  /**
   * 유효한 입력인지 확인합니다
   *
   * @param input - 입력 타입
   * @returns 유효하면 true
   */
  static isValidInput(input: InputType): boolean {
    return this.VALID_INPUTS.includes(input);
  }

  /**
   * 이동 입력인지 확인합니다
   *
   * @param input - 입력 타입
   * @returns 이동 입력이면 true
   */
  static isMovementInput(input: InputType): boolean {
    return ['LEFT', 'RIGHT', 'DOWN'].includes(input);
  }

  /**
   * 회전 입력인지 확인합니다
   *
   * @param input - 입력 타입
   * @returns 회전 입력이면 true
   */
  static isRotationInput(input: InputType): boolean {
    return ['ROTATE_CW', 'ROTATE_CCW'].includes(input);
  }

  /**
   * 액션 입력인지 확인합니다
   *
   * @param input - 입력 타입
   * @returns 액션 입력이면 true
   */
  static isActionInput(input: InputType): boolean {
    return ['HARD_DROP', 'PAUSE'].includes(input);
  }

  /**
   * 입력이 연속 입력 가능한지 확인합니다
   *
   * @param input - 입력 타입
   * @returns 연속 입력 가능하면 true
   */
  static canInputRepeat(input: InputType): boolean {
    return this.isMovementInput(input) || input === 'ROTATE_CW' || input === 'ROTATE_CCW';
  }

  /**
   * 입력 지연을 반환합니다
   *
   * @param delayType - 'initial' 또는 'repeat'
   * @returns 지연 시간 (밀리초)
   */
  static getRepeatDelay(delayType: 'initial' | 'repeat'): number {
    return delayType === 'initial'
      ? this.DAS_INITIAL_DELAY
      : this.DAS_REPEAT_DELAY;
  }

  /**
   * 입력을 처리할 시간이 되었는지 확인합니다
   *
   * @param lastInputTime - 마지막 입력 시간
   * @param delay - 필요한 지연 (밀리초)
   * @returns 처리할 시간이 되었으면 true
   */
  static shouldProcessInput(lastInputTime: number, delay: number): boolean {
    const now = Date.now();
    return now - lastInputTime >= delay;
  }

  /**
   * 입력의 방향을 반환합니다
   *
   * @param input - 입력 타입
   * @returns 방향 (-1: 왼쪽, 0: 없음, 1: 오른쪽/아래)
   */
  static getInputDirection(input: InputType): number {
    switch (input) {
      case 'LEFT':
        return -1;
      case 'RIGHT':
      case 'DOWN':
        return 1;
      default:
        return 0;
    }
  }

  /**
   * 입력의 설명을 반환합니다
   *
   * @param input - 입력 타입
   * @returns 입력 설명
   */
  static getInputDescription(input: InputType): string {
    switch (input) {
      case 'LEFT':
        return 'Move left';
      case 'RIGHT':
        return 'Move right';
      case 'DOWN':
        return 'Move down';
      case 'ROTATE_CW':
        return 'Rotate clockwise';
      case 'ROTATE_CCW':
        return 'Rotate counter-clockwise';
      case 'HARD_DROP':
        return 'Hard drop';
      case 'PAUSE':
        return 'Pause game';
      default:
        return 'Unknown input';
    }
  }

  /**
   * 두 입력을 조합합니다
   *
   * @param input1 - 첫 번째 입력
   * @param input2 - 두 번째 입력
   * @returns 조합된 입력 배열
   */
  static combineInputs(input1: InputType, input2: InputType): InputType[] {
    const inputs = [input1, input2];

    // 중복 제거
    return Array.from(new Set(inputs)) as InputType[];
  }

  /**
   * 입력이 수정 키와 함께 입력되었는지 확인합니다
   *
   * @param eventData - 키보드 이벤트 데이터
   * @returns 수정되었으면 true
   */
  static isInputModified(eventData: {
    ctrlKey: boolean;
    shiftKey: boolean;
  }): boolean {
    return eventData.ctrlKey || eventData.shiftKey;
  }

  /**
   * 모든 입력 타입을 반환합니다
   *
   * @returns 입력 타입 배열
   */
  static getAllInputTypes(): InputType[] {
    return [...this.VALID_INPUTS];
  }

  /**
   * 입력의 우선순위를 반환합니다
   * (높을수록 먼저 처리됨)
   *
   * @param input - 입력 타입
   * @returns 우선순위
   */
  static getInputPriority(input: InputType): number {
    switch (input) {
      case 'HARD_DROP':
        return 10; // 가장 높음
      case 'PAUSE':
        return 9;
      case 'ROTATE_CW':
      case 'ROTATE_CCW':
        return 8;
      case 'LEFT':
      case 'RIGHT':
      case 'DOWN':
        return 5; // 일반 이동
      default:
        return 0;
    }
  }

  /**
   * 키 코드를 입력 타입으로 변환합니다
   *
   * @param keyCode - 키 코드
   * @returns 입력 타입, 매핑되지 않으면 null
   */
  static keyCodeToInputType(keyCode: string): InputType | null {
    const keyMap: { [key: string]: InputType } = {
      'ArrowLeft': 'LEFT',
      'ArrowRight': 'RIGHT',
      'ArrowDown': 'DOWN',
      'ArrowUp': 'ROTATE_CW',
      'z': 'ROTATE_CCW',
      'Z': 'ROTATE_CCW',
      ' ': 'HARD_DROP',
      'p': 'PAUSE',
      'P': 'PAUSE',
      'Escape': 'PAUSE',
    };

    return keyMap[keyCode] || null;
  }

  /**
   * 입력 타입을 키 코드로 변환합니다
   *
   * @param input - 입력 타입
   * @returns 권장 키 코드 (사용자 정의 가능)
   */
  static inputTypeToKeyCode(input: InputType): string {
    const keyMap: { [key: string]: string } = {
      'LEFT': 'ArrowLeft',
      'RIGHT': 'ArrowRight',
      'DOWN': 'ArrowDown',
      'ROTATE_CW': 'ArrowUp',
      'ROTATE_CCW': 'Z',
      'HARD_DROP': 'Space',
      'PAUSE': 'P',
    };

    return keyMap[input] || 'Unknown';
  }

  /**
   * 입력 시퀀스의 유효성을 검사합니다
   *
   * @param inputs - 입력 배열
   * @returns 모든 입력이 유효하면 true
   */
  static isValidInputSequence(inputs: InputType[]): boolean {
    return inputs.every((input) => this.isValidInput(input));
  }

  /**
   * 최근 입력을 기반으로 게임 상태를 예측합니다
   *
   * @param lastInputs - 최근 입력 시퀀스
   * @returns 예측된 상태 (선택사항)
   */
  static predictGameStateChange(lastInputs: InputType[]): string {
    if (lastInputs.length === 0) return 'idle';
    if (lastInputs.some((input) => this.isMovementInput(input))) return 'moving';
    if (lastInputs.some((input) => this.isRotationInput(input))) return 'rotating';
    if (lastInputs.some((input) => this.isActionInput(input))) return 'action';

    return 'unknown';
  }
}
