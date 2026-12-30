# Quick Start

Telior turns your own Mac, Windows PC, or Linux workstation into a **personal mobile PC**. Connect from your phone, tablet, or laptop and pick up right where you left off—no shared cloud VMs required.

## Connect in three steps

1. **Install the apps**: Visit [Downloads](https://telior.app/download) and install Telior on both your main computer and the device you carry with you. See [Platforms & Permissions](/en/guide/platforms) for OS requirements.
2. **Sign in with your own account**: Sign in to the same Telior account on both ends. Telior is built strictly for your own signed-in devices, with no stranger temporary assist codes.
3. **Grant permissions and connect**: Allow Screen Recording and input control when prompted on your host computer, keep it awake and online, then select it in Devices and tap **Connect**.

## Recommended first steps

- **Enable an adaptive virtual display**: Keep desktop text readable on a phone without constant panning and zooming. See [Display & Native Engine](/en/guide/display-and-engine).
- **Transfer files directly**: Browse folders and pull documents from a computer card without opening a full desktop session.
- **Tune networking or self-host a relay**: Same-network sessions connect over LAN automatically. For Tailscale or your own relay, see [Connection Paths](/en/network/connections).
- **Try CLI & AI workflows**: Run `telior --demo devices` to test all seven commands offline without touching live sessions. See [CLI Guide](/en/developer/cli).

## Quick troubleshooting

- Confirm your host computer is awake, online, and running Telior.
- Confirm both devices use the same account; LAN discovery requires the same Wi-Fi network and discovery enabled on the host.
- On macOS, verify **Screen Recording** and **Accessibility** under **System Settings → Privacy & Security**.
- On Linux hosts, verify an active X11 session with OpenH264 installed.
