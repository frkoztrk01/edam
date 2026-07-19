/** HEIC/HEIF bazı tarayıcılarda sorun çıkarabilir; Next bu uzantılarda görüntüyü optimize etmez. */
export function albumImageUnoptimized(src: string): boolean {
  return /\.(heic|heif)$/i.test(src);
}
