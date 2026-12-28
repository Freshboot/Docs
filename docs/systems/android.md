---
title: "Android"
---

# Android

Android 16 and 17, each as a phone and as a tablet, run by Google's emulator.

## The license

Neither the emulator nor Android is in the Freshboot image. Your server downloads both from Google after you accept the [Android SDK license](https://developer.android.com/studio/terms) in the app.

## What you get

- Android with Google Play services, but without the Play Store. Google locks the image with the store, so nobody can set it up for tests.
- Android 16 with 2.5 GB of memory, Android 17 with 4 GB, both with 4 cores
- Rotate, back, home, recent apps, volume and power buttons, and settings for dark mode, text size, language and location
- A new `ANDROID_ID` and name in every phone

The phone and the tablet of one Android version share their files, so the second one costs almost no disk.

## Apps

`.apk` files are installed as they are. `.apks`, `.xapk` and `.apkm` files are unpacked in the phone and only the parts that fit are installed. `.aab` files are only for app stores, so build an APK instead.

Apps made only for ARM: a 64 bit ARM APK opens, a 32 bit ARM one does not, and the result says why. See [installing](/use/installing/).

## What an emulator can't show

- No camera
- No fingerprint reader, NFC or mobile network, and Bluetooth is off
- Nothing about one brand, like the changes Samsung or Xiaomi make to Android

Test those on a real phone.

## What it takes on the server

Linux 5.9 or newer. A phone takes some seconds to open from nothing, up to about 10 on a slow server, so the host keeps one ready for each Android system when it has room. Then it opens in under a second. `FRESHBOOT_SPARES=android-17-phone=0` turns that off for one system.

If the server's kernel does not let the host watch the emulator, there are no phones on that host. `freshboot-host check` says so in the `android` line. It needs `kernel.yama.ptrace_scope` to be 0 or 1.

Phones need no extra Compose lines and no extra rights. The normal setup with `/dev/kvm` runs them.
