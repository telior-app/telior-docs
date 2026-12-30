# Self-Hosted Relay

Deploy a lightweight private Telior relay (~3 MB) on your own Linux server in one line—dedicated bandwidth with no session time caps.

## Prerequisites

- A Linux server with a public IPv4 (and optional IPv6) address.
- Your relay public key `<PUBKEY_B64>` from Telior Account or client setup.
- Cloud firewall / security group rules allowing the UDP and TCP ports printed by the installer.

## Docker install (recommended)

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- -d -- '<PUBKEY_B64>'
```

## Systemd install

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- -- '<PUBKEY_B64>'
```

## Uninstall

```bash
curl -fsSL https://remote.telior.app/relay.sh | sudo bash -s -- --uninstall
```

## Security notes

- All sessions passing through a private relay keep **X25519 + ML-KEM-768** post-quantum hybrid end-to-end encryption.
- The relay forwards encrypted packets and assists NAT hole-punching without storing frames, keystrokes, or files.
- Never commit private keys or raw production IP addresses to public repositories.
