# Apple TV Screensavers

Apple's Aerial screensaver videos as your dashboard background, read from Apple's live feed, with video names and location captions.

Apple serves the videos with a certificate from its own certificate authority, which most browsers reject. So the package plays them through [HomieProxy](https://github.com/ibz0q/homie-proxy), or directly from Apple on devices that trust Apple's certificate.

## Setup

1. **Install HomieProxy**: in HACS, add `https://github.com/ibz0q/homie-proxy` as a custom repository (category *Integration*), install it and restart Home Assistant.
2. **Add an endpoint**: *Settings → Devices & services → Add integration → HomieProxy*:
   - Endpoint name: `apple-tv`
   - Outbound networks: **External networks only**
   - Allowed hostnames: `sylvan.apple.com`, `configuration.apple.com`, `gist.githubusercontent.com`
   - Require Home Assistant authentication: **on**

   Copy the token shown when setup finishes. Use a separate endpoint for this, not one that can reach your cameras or LAN.
3. **Add the background**:

```yaml
bg-animation:
  background:
    global:
      - id: application.2.apple-tv-screensavers
        duration: false
        parameters:
          proxyUrl: /api/homie_proxy/apple-tv
          proxyToken: YOUR-ENDPOINT-TOKEN
          categories: [Landscape, Underwater]   # optional
```

Optional: turn on HomieProxy's disk cache (endpoint → *Configure → Disk cache*, TTL `604800`) so each video is downloaded from Apple only once.

## Security

The token sits in your dashboard config, so assume others can read it. With *Require Home Assistant authentication* on, the package has Home Assistant sign each video URL, so the token is useless without a Home Assistant login. Allowed hostnames keep the endpoint limited to Apple. Certificate checks are skipped only for `sylvan.apple.com`.

## Without HomieProxy

Leave `proxyUrl` empty to load videos straight from Apple. This only works where the browser trusts Apple's certificate: Apple devices already do. On other devices, install **Apple Root CA - G3** and **Apple Server Authentication CA** from apple.com/certificateauthority as trusted root certificates. Use `feed: tvos` in this mode.

## Main options

| Parameter | Default | |
|---|---|---|
| `categories` | all | `Landscape`, `Cityscape`, `Underwater`, `Earth` |
| `subcategories` | all | Places, e.g. `Hawaii`, `London` |
| `include` / `exclude` | — | Words in video names |
| `language` | `en` | Names and captions, e.g. `de`, `fr`, `ja` |
| `clipDuration` | `0` | Seconds per video (`0` = whole video) |
| `quality` | `1080-H264` | HEVC/4K options need a browser that decodes HEVC |
| `feed` | `tvos` | `tvos`, `macos` (4K HEVC), or `custom` with `feedUrl` |
| `textPosition` | `bottom-left` | Or `bottom-right`, `top-left`, `top-right` |

Every parameter is described in the package's settings. Problems (wrong token, blocked host, video won't play) are explained on screen.
