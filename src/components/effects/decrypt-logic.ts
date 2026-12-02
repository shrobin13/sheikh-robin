/**
 * Computes a single frame of a left-to-right decrypt scramble animation.
 * Spaces are preserved so word wrapping and layout bounds remain stable.
 */
export function computeDecryptedFrame(
  target: string,
  progress: number,
  tokens: readonly string[],
  random: () => number = Math.random,
): string {
  if (!target || progress >= 1) {
    return target;
  }

  const clamped = Math.max(0, progress);
  const settledCount = Math.floor(clamped * target.length);

  if (tokens.length === 0) {
    return target;
  }

  let out = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    if (i < settledCount || /\s/.test(ch)) {
      out += ch;
    } else {
      const idx = Math.floor(random() * tokens.length) % tokens.length;
      out += tokens[idx];
    }
  }

  return out;
}
