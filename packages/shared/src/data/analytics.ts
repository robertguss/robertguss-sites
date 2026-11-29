export interface CloudflareBeaconAttrs {
  defer: true;
  src: string;
  'data-cf-beacon': string;
}

export interface StarlightHeadTag {
  tag: 'script';
  attrs: CloudflareBeaconAttrs;
}

export function getCloudflareBeaconAttrs(envKey: string): CloudflareBeaconAttrs | null {
  const raw = process.env[envKey] || process.env.PUBLIC_CF_WEB_ANALYTICS_TOKEN;
  const token = raw?.trim();
  if (!token) {
    return null;
  }

  return {
    defer: true,
    src: 'https://static.cloudflareinsights.com/beacon.min.js',
    'data-cf-beacon': JSON.stringify({ token }),
  };
}

export function getStarlightAnalyticsHead(envKey: string): StarlightHeadTag[] {
  const attrs = getCloudflareBeaconAttrs(envKey);
  return attrs ? [{ tag: 'script', attrs }] : [];
}
