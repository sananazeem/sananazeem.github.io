/*
 * Optional external video delivery settings.
 * Keep empty until real unlisted YouTube video IDs or an owned Cloudflare R2 base URL exist.
 * A future facade should inject an iframe/player only after the viewer activates its poster.
 */
window.PORTFOLIO_MEDIA_CONFIG = Object.freeze({
  provider: 'self-hosted', // 'youtube-nocookie' or 'cloudflare-r2' when configured
  youtubeNoCookieBaseUrl: '',
  cloudflareR2BaseUrl: '',
});
