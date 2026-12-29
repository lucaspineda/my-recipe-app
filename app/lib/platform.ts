// Its own file, without utils.ts's Firebase imports, so the root layout can use it on the server.

export type Platform = 'ios' | 'android' | 'windows' | 'mac' | 'unknown';

export function getPlatform(ua = typeof navigator === 'undefined' ? '' : navigator.userAgent): Platform {
  if (/iPad|iPhone|iPod/.test(ua)) return 'ios';
  if (/Android/.test(ua)) return 'android';
  if (/Windows/.test(ua)) return 'windows';
  if (/Macintosh|Mac OS X/.test(ua)) return 'mac';
  return 'unknown';
}
