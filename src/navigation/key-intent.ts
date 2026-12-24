export const KEY_SCHEMES = ['arrows', 'wasd'] as const;
export type KeyScheme = (typeof KEY_SCHEMES)[number];

export type Direction = 'up' | 'left' | 'down' | 'right';

/** Physical key codes, so WASD keeps its shape on every keyboard layout. */
const BINDINGS: Record<KeyScheme, Record<string, Direction>> = {
  arrows: {
    ArrowUp: 'up',
    ArrowLeft: 'left',
    ArrowDown: 'down',
    ArrowRight: 'right',
  },
  wasd: { KeyW: 'up', KeyA: 'left', KeyS: 'down', KeyD: 'right' },
};

export const KEY_CAPS: Record<KeyScheme, Record<Direction, string>> = {
  arrows: { up: '↑', left: '←', down: '↓', right: '→' },
  wasd: { up: 'W', left: 'A', down: 'S', right: 'D' },
};

type KeyPress = Pick<
  KeyboardEvent,
  'code' | 'altKey' | 'ctrlKey' | 'metaKey' | 'shiftKey'
>;

export function directionOf(
  press: KeyPress,
  scheme: KeyScheme,
): Direction | null {
  if (press.altKey || press.ctrlKey || press.metaKey || press.shiftKey) {
    return null;
  }
  return BINDINGS[scheme][press.code] ?? null;
}

/** For widgets that are browsed sideways. */
export function stepOf(press: KeyPress, scheme: KeyScheme): -1 | 0 | 1 {
  const direction = directionOf(press, scheme);
  if (direction === 'left') return -1;
  return direction === 'right' ? 1 : 0;
}
