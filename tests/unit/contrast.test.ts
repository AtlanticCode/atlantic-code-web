import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../../src/styles/tokens.css', import.meta.url), 'utf8');
const [light = '', dark = ''] = css.split('@media (prefers-color-scheme: dark)');

function colors(block: string): Record<string, string> {
  const matches = block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g);
  return Object.fromEntries([...matches].map(([, name, hex]) => [name, hex]));
}

function luminance(hex: string): number {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first: string, second: string): number {
  const [high = 0, low = 0] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
}

const TEXT_PAIRS = [
  ...['ink', 'muted', 'brand', 'ocean', 'lava-text'].flatMap((text) => [
    [text, 'bg'],
    [text, 'bg-2'],
    [text, 'raised'],
  ]),
  ['on-lava', 'lava'],
  // The button on the ember panel, against both ends of the gradient.
  ['abyss', 'lava'],
  ['abyss', 'lava-2'],
  ['on-deep', 'deep'],
  ['on-deep-muted', 'deep'],
  ['foam', 'deep'],
  // Buttons, at rest and on hover.
  ['bg', 'ocean'],
  ['bg', 'brand'],
  // Both ends of the gradients that carry text.
  ['on-lava', 'lava-2'],
  ...['on-deep', 'on-deep-muted', 'foam', 'lava-2'].flatMap((text) => [
    [text, 'abyss'],
    [text, 'deep-2'],
  ]),
];

const THEMES = { light: colors(light), dark: { ...colors(light), ...colors(dark) } };

describe.each(Object.entries(THEMES))('%s theme', (_, theme) => {
  it.each(TEXT_PAIRS)('%s on %s reaches 4.5:1', (text = '', background = '') => {
    expect(contrast(theme[text] ?? '', theme[background] ?? '')).toBeGreaterThanOrEqual(4.5);
  });
});
