/**
 * Lightweight neutral warm paper blur placeholder for next/image
 * prevents layout shifts and matches the #f6f2ea / #191714 editorial surfaces.
 */
export const WARM_BLUR_DATA_URL =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 10"><rect width="16" height="10" fill="#e6dfd1"/></svg>`,
  ).toString('base64');
