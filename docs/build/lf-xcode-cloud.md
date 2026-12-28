## Build with Xcode Cloud

!!! info "Available in *LoopFollow* 9.1 and newer"
    Your fork must be at version 9.1.0 or newer. If you already have a fork, sync it first.

Xcode Cloud is Apple's build service. It builds *LoopFollow* on Apple's servers and sends it to *TestFlight*, so you do not need a Mac. It is an alternative to the [*GitHub* Browser Build](lf-browser-build.md), and is useful when *GitHub*'s Mac computers are slow to start.

### What You Need

* A paid [Apple Developer account](https://developer.apple.com/programs/enroll/)
* A free [*GitHub* account](https://github.com/signup)
* An *iPhone*, to follow the guide

### Follow the Guide

The step-by-step guide does the whole setup from your *iPhone*:

* **[Build *LoopFollow* with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/loopfollow/)**

It works whether or not you have built *LoopFollow* before, and adds only what your Apple account is missing.

!!! warning "Not for LoopFollow_Second or LoopFollow_Third"
    The guide covers *LoopFollow* only. Keep using [Browser Build](lf-browser-build.md) for LoopFollow_Second and LoopFollow_Third.

- - -

## Differences from Browser Build

| | Browser Build | Xcode Cloud |
|:--|:--|:--|
| Starting a build | Automatic, or when you start one | Only when you start one, if you set it up with the guide |
| Updating your fork | Automatic | You sync your fork yourself |
| Secrets in *GitHub* | Needed | Not needed |

!!! important "Build again within 90 days"
    A *TestFlight* build expires after 90 days, and no new build starts by itself. Set a reminder.

### Update *LoopFollow*

1. Open your fork on *GitHub* and tap **Sync fork**
2. Start a build, as described at the end of the [guide](https://loopkit.github.io/xcode-cloud-setup/loopfollow/)
3. When the build finishes, install it from *TestFlight*

### Optional: Automatic Monthly Build

The guide does not set up automatic builds. If you know your way around App Store Connect, you can add one build a month yourself. See *Automatic builds* under [Building with Xcode Cloud instead](https://github.com/loopandlearn/LoopFollow/blob/main/fastlane/testflight.md#building-with-xcode-cloud-instead). It does not sync your fork.

- - -

## Switching Between Browser Build and Xcode Cloud

### Turn Off the *GitHub* Build

If you switch to Xcode Cloud, turn off the *GitHub* build. If both run, they can pick the same build number, and *TestFlight* refuses the second one.

1. Open your *LoopFollow* fork on *GitHub* and tap **Actions**
2. Choose `4. Build LoopFollow`
3. Tap the **...** menu and choose **Disable workflow**

To go back to Browser Build, choose **Enable workflow** in the same place. The *GitHub* build picks the next free build number by itself.

### Build Numbers

*TestFlight* refuses a build unless its number is higher than the ones already uploaded for that version. The guide sets the right number during setup, but not for later builds.

If you make a *GitHub* build after that and then return to Xcode Cloud, set the number yourself before you start a build:

1. Find the highest build number for *LoopFollow* in *TestFlight*
2. In [App Store Connect](https://appstoreconnect.apple.com/apps), open your app and go to Xcode Cloud → Settings → Build Number
3. Set **Next Build Number** to a higher number

- - -
