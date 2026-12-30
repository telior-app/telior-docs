# Security & Privacy

Telior is designed around the **personal mobile PC** model: only you can connect to your own computers.

## Post-quantum encryption & account isolation

- **Post-quantum hybrid E2EE**: every session negotiates keys with `X25519 + ML-KEM-768`. Relays forward opaque ciphertext only.
- **Same-account binding**: connections are strictly limited to authorized devices signed in to your own account—**no stranger temporary assist codes** exist anywhere in the product.

## Local visibility & instant disconnect

- **Always-on Mac Host Security Center**: whenever an interactive remote session connects—even from a trusted device on your own account—the Mac opens the non-stealing Host Security Center window with live status and one-click disconnect.
- **Owner-only physical privacy screen**: blank the remote physical monitor on supported Mac and Windows hosts while you work privately; it restores automatically on disconnect.
- **Host-first MCP locks**: pause MCP writes anytime on Mac; manual takeover immediately triggers `423 Locked`.

## Suspected remote-access scams

If a caller, text message, or stranger asks you to install software, share your screen, or read out a sign-in code, **hang up and disconnect immediately**.

- Disconnect immediately from the Host Security Center or menu bar icon and change your password.
- Report suspected fraud to local authorities (in Mainland China, call **96110**).
- Report abuse or impersonation to **abuse@telior.app** (general support: **support@telior.app**).

See the full [Safety & Anti-Fraud Statement](https://telior.app/anti-fraud).
