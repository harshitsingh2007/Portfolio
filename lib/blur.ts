/**
 * Neutral dark slate blur placeholder for next/image to prevent layout shifts
 * while blending into the charcoal editorial workspace surfaces.
 */
export const WARM_BLUR_DATA_URL =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><rect width="16" height="10" fill="#181b22"/></svg>`,
  ).toString('base64');
