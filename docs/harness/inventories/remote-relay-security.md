# F0 inventory — remote / relay security vs Syn architecture §5.10

Syn architecture `workbench-system-architecture-v1.md` §5.10 says: if
remote / mobile / relay enter the blueprint, pairing, E2E encryption,
host allowlist, password auth, DNS-rebinding protection, and daemon
exposure diagnostics must be modeled first. Relay / direct daemon
details must not be the default ordinary-user surface.

This file records **observed upstream facts** in this tree. It does not
adopt Poracode remote as Syn remote, does not start a server, and does
not certify the surface.

Default product setting: `remoteAccessEnabled: false`
(`src/shared/settings.ts`). F0 did not enable it.

## Constraint matrix

| Syn §5.10 item              | Observed upstream fact                                                                                                                                                                                                                                                                                                                                                                          | F0 verdict                                                                                                                           |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Pairing                     | One-time `lc_pair_…` credential, SHA-256 at rest, default 10 min TTL, URL fragment `#token=`, QR + local pairing page + hosted pairing app                                                                                                                                                                                                                                                      | **Present** as Poracode pairing. Not Syn RoleSession identity.                                                                       |
| E2E encryption              | Relay comments call auth “end-to-end” because the relay is a framed HTTP/WS pipe and does not mint tokens. The relay **forwards `Authorization`**. Visitor traffic at the relay is plain HTTP/WS; host loopback is `http://127.0.0.1`. TLS exists only if the advertised URL is `https`/`wss` (Tailscale HTTPS or an external terminator). No payload-level E2E crypto between device and host. | **Not cryptographic E2E.** “Auth stays on the host” ≠ E2E encryption.                                                                |
| Host allowlist              | CORS origin allowlist: native webview origins, any loopback web origin, `httpBaseUrl`, `pairingAppUrl`, `devMobileAppUrl`, optional `trustedCorsOrigins`. Default bind host `0.0.0.0` (`DEFAULT_REMOTE_ACCESS_HOST`). Advertised host is LAN IPv4 or env override. No general dest-host allowlist for who may connect.                                                                          | **CORS allowlist ≠ host allowlist.** Wildcard bind is the opposite of a tight host allowlist.                                        |
| Password auth               | No remote password. Pairing token → hashed bearer access token (default 30d) → short WS ticket (30s).                                                                                                                                                                                                                                                                                           | **Absent.**                                                                                                                          |
| DNS-rebinding protection    | CORS origin filtering. Loopback web origins are trusted. No dedicated `Host` header allowlist / DNS-rebinding guard found on `RemoteAccessServer`. Port-forward proxy mentions Vite `allowedHosts` only as a forwarded-app concern.                                                                                                                                                             | **No dedicated DNS-rebinding control** found.                                                                                        |
| Daemon exposure diagnostics | Tailscale serve status: `not-installed` / `not-running` / `needs-login` / `error` / `running`. Sidebar Remote Access icon. Headless `pnpm run server` and `pnpm run relay` are first-class scripts. Settings expose Remote Access + Remote Environments.                                                                                                                                        | **Partial.** Status exists; relay/server are easy to expose. Syn forbids making relay/daemon detail a default ordinary-user surface. |

## Pairing (detail)

- Implementation: `src/main/remote/auth.ts`, `pairingUrl.ts`,
  `pairingPage.ts`, `pairingInfo.ts`, `src/server/pairingControl.ts`,
  `src/mobile/pairing.ts`
- Credential prefix `lc_pair_`, 32 random bytes, SHA-256 stored
- Pairing app URL may be hosted (`PRODUCTION_PAIRING_APP_URL` by
  channel) or the desktop’s own HTTP base
- Token is placed in the URL **fragment** so a hosted pairing app is
  not supposed to log it
- Headless SIGUSR2 pairing uses `server-pairing-request.json` + lock
  files under the data dir (mode `0o600` on the lock)

This is device-to-Poracode-host pairing. It is not Syn owner pairing
and must not become a RoleSession mint.

## Auth scopes (protocol v2)

`PORACODE_REMOTE_PROTOCOL_VERSION = 2`. Scopes:

`session:read`, `session:operate`, `terminal:read`, `terminal:operate`,
`requests:resolve`, `projects:manage`, `ports:forward`.

`projects:manage` can add/create/clone/remove projects on the host.
`ports:forward` opens LAN TCP forwards to loopback ports.

## Relay (detail)

- `PORACODE_RELAY_PROTOCOL_VERSION = 1`
- Host dials out, registers `serverId` + secret; visitors use
  `/s/<serverId>/…`
- Relay binds serverId→secret (24h TTL default) to reduce hijack
- Host adapter proxies framed requests to **its own loopback**
- Rate-limit code trusts `x-forwarded-for` when the socket is loopback
  (`src/main/remote/server/security.ts`); relay synthesizes
  `x-forwarded-for: relay:<channelId>`
- Managed cloud subscription / account routing is explicitly out of
  upstream repo scope

F0 must not start `pnpm run server` or `pnpm run relay`.

## Other exposure surfaces (inventory)

| Surface                       | Fact                                                                         |
| ----------------------------- | ---------------------------------------------------------------------------- |
| Default bind                  | `0.0.0.0` / port 49152+                                                      |
| Headless secret               | file-backed `PORACODE_SECRET_STORAGE_KEY` (no OS keychain)                   |
| Desktop renderer → remote     | `remoteHttpRequest` IPC (main process bypasses CORS)                         |
| Port forward                  | LAN bind to `127.0.0.1:<port>` of host                                       |
| Push                          | Web Push registration store under user data                                  |
| Mobile token vault            | OS keystore on native; WebCrypto-encrypted Dexie on web                      |
| Renderer window               | `windowHardening.ts` blocks off-app navigation (local privilege, not remote) |
| Chrome / computer-use bridges | additional local listeners; first-period prune candidates                    |

## F0 / later implications

- F0: do not enable remote access, do not listen, do not pair, do not
  run relay.
- F2+: if Syn consumes this shell’s remote channel, it must add the
  missing §5.10 model (true E2E or an explicit non-E2E accept, host
  allowlist, password or equivalent user secret, DNS-rebinding Host
  checks, daemon-exposure grading) rather than inherit Poracode
  comments as compliance.
- Shell thread IDs and pairing tokens must stay external references.
  Syn identity remains in Syn-core.
