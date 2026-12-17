# Apple TV Screensavers (`application.2.apple-tv-screensavers`)

Apple's Aerial screensaver videos as your dashboard background: landscapes, cities, underwater scenes and Earth from space. The package reads Apple's own video feed, so new videos show up when Apple publishes them. It can show each video's name and the location captions Apple displays on Apple TV ("Over Mongolia traveling toward China").

## Why it uses HomieProxy

Apple serves these videos from `sylvan.apple.com` with a certificate issued by **Apple's own certificate authority** ("Apple Server Authentication CA"). Apple devices trust that authority, but Chrome, Edge, Firefox and Fully Kiosk do not, so a dashboard usually can't load the videos directly.

There are two ways to play them:

| | How | When to use it |
|---|---|---|
| **Through HomieProxy** (recommended) | Set `proxyUrl` and `proxyToken`. [HomieProxy](https://github.com/ibz0q/homie-proxy), a small Home Assistant integration, fetches the video list and the videos for the browser | Works on every device, nothing to install on the devices. Can keep a disk cache so each video is downloaded from Apple once |
| **Direct** | Leave `proxyUrl` empty. The browser loads everything straight from Apple | Only on devices that trust Apple's certificate: Apple devices, or devices where you [installed Apple's certificates](#trusting-apples-certificate-direct-mode). Each device downloads every video itself |

If direct mode can't reach Apple, the background tells you to install HomieProxy or trust the certificate.

## Setup

### 1. Install HomieProxy

HACS → Integrations → ⋮ → **Custom repositories** → add `https://github.com/ibz0q/homie-proxy` (category *Integration*) → install **HomieProxy** → restart Home Assistant.

### 2. Add an endpoint for the screensavers

**Settings → Devices & services → Add integration → HomieProxy**, and use these settings:

| Setting | Value | Why |
|---|---|---|
| Endpoint name | `apple-tv` | Becomes `/api/homie_proxy/apple-tv` |
| Outbound network restrictions | **External networks only** | The endpoint can never reach devices on your LAN or Home Assistant itself |
| Allowed hostnames | `sylvan.apple.com`<br>`configuration.apple.com`<br>`gist.githubusercontent.com` | The endpoint can reach **only** these hosts. `gist.githubusercontent.com` is optional: it hosts the community list that names Apple's newest tvOS feed. Without it the package uses its built-in tvOS 26 feed |
| Inbound IP allow-list | your LAN, e.g. `192.168.1.0/24` (optional) | Only devices on your network may use it |
| Require Home Assistant authentication | **On** | Every request must carry a Home Assistant signature (see below) |

Then open the endpoint's **Configure → Manage access tokens** and copy the token.

> Use a **separate endpoint** for this. Don't reuse one that can reach your cameras or LAN devices.

### 3. Add the background

```yaml
bg-animation:
  background:
    global:
      - id: application.2.apple-tv-screensavers
        duration: false          # keep the video playing; don't rotate to another background
        parameters:
          proxyUrl: /api/homie_proxy/apple-tv
          proxyToken: YOUR-ENDPOINT-TOKEN
```

That's all. Add filters if you like:

```yaml
        parameters:
          proxyUrl: /api/homie_proxy/apple-tv
          proxyToken: YOUR-ENDPOINT-TOKEN
          categories: [Landscape, Underwater]     # Landscape, Cityscape, Underwater, Earth
          subcategories: [Hawaii, Iceland]        # places, as Apple names them
          exclude: [Night]
          language: de                             # names and captions in German
          clipDuration: 120                        # move on after 2 minutes
```

## How the security works

The token is stored in your dashboard configuration, so **anyone who can open your dashboard config can read it**. The recommended setup makes a leaked token close to worthless:

1. **Require Home Assistant authentication: On.** A `<video>` element can't send a login header. Instead the package asks Home Assistant to **sign** each proxy URL (`auth/sign_path`, the method Home Assistant itself uses for camera and media URLs). A signed URL works only for that exact path and query, only for a limited time (24 hours for videos, 10 minutes for the feed), and only because a logged-in user requested it. Without a Home Assistant login, the token alone gets `401 Unauthorized`.
2. **Allowed hostnames** limit the endpoint to Apple's hosts. Even with a token *and* a login, nobody can use it to reach other sites, and redirects are checked against the list too.
3. **External networks only** blocks LAN addresses, loopback, link-local and cloud metadata addresses, and checks every address a hostname resolves to.

`signUrls: auto` (the default) signs whenever the dashboard runs inside Home Assistant and the proxy is on the same Home Assistant. Signing also covers wall tablets and kiosk browsers, because they are logged-in Home Assistant sessions.

### About `skip_tls_checks=cert_authority`

The package adds `skip_tls_checks=cert_authority` **only** to requests for `sylvan.apple.com`, because Apple's CA isn't in the standard trust store. That turns off certificate verification for those requests. Someone able to intercept traffic between your Home Assistant and Apple could swap the videos. They could not reach anything else, because of the allowed-hostnames list. The feed list and Apple's configuration file use normal, fully verified HTTPS.

## Trusting Apple's certificate (direct mode)

Only do this if you can't use HomieProxy. It changes which certificates the whole device trusts.

1. From Apple's official page, **apple.com/certificateauthority**, download **Apple Root CA - G3** and **Apple Server Authentication CA**. Download from nowhere else.
2. Install both in the device's **trusted root** store:
   - **Windows**: double-click each file → *Install Certificate* → *Local Machine* → *Trusted Root Certification Authorities* (Chrome and Edge use this store).
   - **macOS / iOS / iPadOS**: Apple devices already trust them, so there's nothing to do.
   - **Android** (Fully Kiosk, Chrome): *Settings → Security → Encryption & credentials → Install a certificate → CA certificate*.
   - **Firefox**: *Settings → Privacy & Security → Certificates → View Certificates → Authorities → Import*, or set `security.enterprise_roots.enabled` to use the system store.
   - **Linux**: copy them to `/usr/local/share/ca-certificates/` as `.crt` and run `sudo update-ca-certificates`.
3. Reload the dashboard. To check, open `https://sylvan.apple.com/` in the same browser: you should get a "not found" page, not a certificate warning.

In direct mode the `macos` feed doesn't work, because Apple's configuration server doesn't let browsers read it. Use `feed: tvos`.

## Bandwidth

Each 1080p video is 150 to 600 MB and plays for 2 to 10 minutes. HomieProxy streams it through Home Assistant chunk by chunk, so memory use stays flat. Seeking uses HTTP range requests. The package pauses when the dashboard tab is hidden, and it caches the video list in the browser (`refreshHours`, default 24), so Apple's 3 MB feed archive isn't downloaded on every page load.

**Turn on HomieProxy's disk cache** (endpoint → *Configure → Disk cache*) if several screens show the background or you watch it often. Each video is then downloaded from Apple once; later plays and seeks come from Home Assistant's disk. Suggested settings: TTL `604800` (a week; Apple doesn't change a published video), max size `20000` MB (about 70 to 100 videos; the full 1080p tvOS set of 139 is larger, and the least recently played are dropped first), max file size `1024` MB. Leave the directory empty to use `<config>/homie_proxy_cache/apple-tv`, or point it at a bigger disk.

## Feeds

| `feed` | Source | Format | Updates |
|---|---|---|---|
| `tvos` (default) | Newest tvOS feed named in [theothernt's feed list](https://gist.github.com/theothernt/57a51cade0c12c407f48a5121e0939d5), falling back to the built-in tvOS 26 feed | 1080p **H.264**, plus 1080p/4K HEVC SDR/HDR | When the list is updated for a new tvOS |
| `macos` | Apple's own `resources-config-NN-0.plist` pointer, newest macOS version first | 4K **HEVC** 240 fps only | Automatically, whenever Apple updates the pointer |
| `custom` | `feedUrl`: any Apple `resources*.tar` or `entries.json` | depends | You decide |

`tvos` with `quality: 1080-H264` plays on every browser. The HEVC variants (`1080-SDR`, `4K-*`, and everything in the `macos` feed) need hardware HEVC decoding: Safari, most Android TV and Fire tablets, and Windows only with the HEVC Video Extensions installed.

## All parameters

| Parameter | Default | Description |
|---|---|---|
| `proxyUrl` | — | HomieProxy endpoint, e.g. `/api/homie_proxy/apple-tv`, or a full URL to a standalone HomieProxy. Empty = [direct mode](#why-it-uses-homieproxy) |
| `proxyToken` | — | Endpoint token (not used in direct mode) |
| `signUrls` | `auto` | `auto` / `always` / `never`: sign proxy URLs with Home Assistant |
| `feed` | `tvos` | `tvos` / `macos` / `custom` |
| `feedUrl` | — | For `feed: custom` |
| `quality` | `1080-H264` | `1080-H264`, `1080-SDR`, `1080-HDR`, `4K-SDR`, `4K-HDR`, `4K-SDR-240FPS`. Falls back to the closest available variant |
| `categories` | `[]` | `Landscape`, `Cityscape`, `Underwater`, `Earth` (macOS feed also has `Dynamic`, `Mac`) |
| `subcategories` | `[]` | Places, e.g. `Hawaii`, `Iceland`, `London`, `Palau Jellies` |
| `include` / `exclude` | `[]` | Words matched against video names (exclude also matches places and categories) |
| `appleShuffleOnly` | `true` | Use only the videos Apple puts in its own shuffle (about 100 of 139). Videos outside it still play when named in `subcategories` or `include`. `false` = every video |
| `order` | `shuffle` | `shuffle` / `sequence` |
| `clipDuration` | `0` | Seconds per video; `0` = to the end |
| `randomStart` | `false` | Start each video at a random point |
| `transitionDuration` | `2000` | Crossfade in ms |
| `playbackRate` | `1` | 0.25 – 2 |
| `fit` | `cover` | `cover` / `contain` / `fill` |
| `showTitle` / `showCaptions` | `true` | Video name and place / Apple's location captions |
| `textPosition` | `bottom-left` | `bottom-left`, `bottom-right`, `top-left`, `top-right` |
| `textColor` / `textScale` | `#ffffff` / `1` | Text styling |
| `language` | `en` | Apple's language codes: `en`, `en_GB`, `de`, `fr`, `es`, `it`, `ja`, `zh_CN`, `nl`, `pt_BR`, … |
| `refreshHours` | `24` | How often to re-check the feed |
| `skipTlsChecks` | `cert_authority` | Sent to HomieProxy for `sylvan.apple.com` only |
| `backgroundColor` | `#000000` | Shown while the first video loads |

## Troubleshooting

The package explains problems on screen:

| Message | Fix |
|---|---|
| *can't reach Apple* | Direct mode (`proxyUrl` empty) and this browser doesn't trust Apple's certificate. Set up HomieProxy or [trust the certificate](#trusting-apples-certificate-direct-mode) |
| *HomieProxy token missing* | `proxyUrl` is set but `proxyToken` is empty |
| *401* | Wrong token, or the endpoint requires Home Assistant auth but the URL couldn't be signed (`signUrls: never`, or the proxy is on another origin) |
| *403* | Add the three hostnames to **Allowed hostnames**; outbound mode must be `external` or `any` |
| *404* | `proxyUrl` doesn't match the endpoint name |
| *502 / 504* | Home Assistant can't reach Apple |
| *can't decode the video* | Use `quality: 1080-H264` (and `feed: tvos`) |

### Standalone HomieProxy (without Home Assistant)

```json
{
  "instances": {
    "apple-tv": {
      "tokens": ["a-long-random-token"],
      "restrict_out": "external",
      "allowed_hosts": ["sylvan.apple.com", "configuration.apple.com", "gist.githubusercontent.com"],
      "restrict_in_cidrs": ["192.168.1.0/24"]
    }
  }
}
```

Set `proxyUrl: http://your-proxy-host:8080/apple-tv`. Standalone servers can't verify Home Assistant signatures, so rely on `allowed_hosts`, `restrict_in_cidrs` and a token you don't share.
