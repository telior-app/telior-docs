# Platforms & Permissions

Telior runs on macOS, Windows, and Linux as host or controller computers, and on iOS, iPadOS, iPhone Duo, and Android as portable controllers.

## Platform matrix

| Platform | Host | Controller | Download |
| --- | :---: | :---: | --- |
| macOS | Supported | Supported | [Downloads](https://telior.app/download#macos) |
| Windows | Supported | Supported | [Downloads](https://telior.app/download#windows) |
| Linux | Supported (X11 + OpenH264) | Supported | One-line script or [Downloads](https://telior.app/download#linux) |
| iOS / iPadOS / Duo | View-only | Supported | [TestFlight](https://testflight.apple.com/join/st9Cb9XT) |
| Android | Screen & audio share | Supported | [Downloads](https://telior.app/download#android) |

## macOS permissions & closed-lid access

On your host Mac, open **System Settings → Privacy & Security** and enable:

- **Screen Recording**: captures and encodes your display.
- **Accessibility**: delivers pointer, trackpad, and keyboard input.

To keep a MacBook reachable with the lid closed:

1. Connect power to the MacBook.
2. Enable **Remote access with lid closed** in Telior Settings.
3. Open an adaptive virtual display while connected.

## Windows setup & in-session updates

Telior for Windows supports driverless virtual displays and the owner-only physical privacy screen. From a phone or Mac remote session, you can also check for and confirm updates on the remote Windows host directly inside Control Center.

## Linux one-line installer

On a supported X11 Linux desktop with OpenH264:

```bash
# Base install
curl -fsSL https://remote.telior.app/install | bash

# Include desktop environment support
curl -fsSL https://remote.telior.app/install | bash -s -- --with-desktop
```

Sign in and check status:

```bash
telior-linux login --qr        # QR sign-in (recommended)
telior-linux login -u <user>   # Password sign-in
telior-linux status            # Check online status
telior-linux logout            # Sign out
```

## iOS, iPadOS & Android

- **iOS / iPadOS / iPhone Duo**: install via the official [TestFlight link](https://testflight.apple.com/join/st9Cb9XT).
- **Android**: download the installer from Downloads; system screen capture prompts confirm screen and optional playback audio sharing.
