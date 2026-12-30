# Connection Paths

Telior picks the fastest verified transport path automatically—preferring direct connections and falling back seamlessly to encrypted relays only when required.

## Four scenarios

| Scenario | Transport path | Behavior |
| --- | --- | --- |
| At home (same LAN) | LAN UDP/QUIC direct | Instant discovery on the same Wi-Fi, free and untimed |
| Within Mainland China | P2P direct priority | Prioritizes verified direct P2P links; falls back to relay if unavailable |
| Cross-border / unknown | Direct vs. relay race | Compares real performance on both paths and falls back if direct degrades |
| Relay forwarding | Multi-relay parallel race | Probes candidate relays in parallel; a single route carries the session |

## Prewarming & parallel racing

- Clients prewarm local STUN and public candidates for authorized online hosts at launch to minimize time-to-first-frame.
- All eligible relays participate in candidate evaluation, selecting multiple routes based on both endpoints' real measurements.
- Traffic remains end-to-end encrypted even across relays; relay nodes cannot decrypt screen frames, input, or clipboard data.

## Tailscale / Headscale direct

Already running Tailscale or Headscale? Discover and connect directly to your computers inside your private overlay network with zero extra port forwarding.

## Zero-TUN port forwarding & encrypted RDP

- **Zero-TUN port forwarding**: expose a remote TCP port securely onto local `127.0.0.1` without system VPN adapters.
- **Encrypted RDP tunnel**: launch native Windows RDP sessions cleanly through Telior's built-in encrypted tunnel.
