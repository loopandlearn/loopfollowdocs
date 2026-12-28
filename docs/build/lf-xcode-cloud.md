## Build with Xcode Cloud

Xcode Cloud is Apple's build service. Apple builds *LoopFollow* from your copy (fork) at *GitHub* and sends it to *TestFlight*. You do the setup once, on your *iPhone*. You do not need a Mac, and it does not use *GitHub*'s Macs. It is included with a paid *Apple Developer* account.

**While *GitHub* is short of Macs, we suggest that you start with this method.** For the other methods, see [Building Options](build-options.md).

!!! warning "This Method Is New, December 2026"
    Only a few people have used it so far, and the steps may change. We know of one *LoopFollow* setup that was finished with the guide, using the development version. The setup uses parts of Apple's websites that Apple has not published, so it could stop working. If you get stuck, [ask for help](../index.md#community-support-and-build-help).

- - -

## Know This Before You Start

* **You need *LoopFollow* 9.1.0 or newer in your fork.** If you already have a fork, sync it first
* **It is for *LoopFollow* only.** The guide does not cover LoopFollow_Second or LoopFollow_Third. See [LoopFollow_Second and LoopFollow_Third](#loopfollow_second-and-loopfollow_third)
* **The app expires 90 days after it was built.** Put a reminder in your calendar to build again every month. *LoopFollow* shows the date under [Build Information](../setup/lf-setup.md#build-information), at the bottom of the Settings screen
* **No build starts by itself.** You sync your fork and start each build
* **If you already build with a browser, do not keep using both methods.** Two builds could get the same number, and *TestFlight* refuses the second one. See [Turn Off the *GitHub* Build](#turn-off-the-github-build)

If you already use *LoopFollow*, install over it. Do not delete the app first. Use the same *Apple Developer* account to keep your settings.

- - -

## Set Up Xcode Cloud

You need:

* A paid [*Apple Developer* account](https://developer.apple.com/programs/enroll/). Apple can take a few days to approve it
* A free [*GitHub* account](https://github.com/signup)
* An *iPhone*, to follow the guide

**Start here: [Build *LoopFollow* with Xcode Cloud](https://loopkit.github.io/xcode-cloud-setup/loopfollow/)**

* Follow the steps in the guide, and choose `main` when it asks which version to build
* It is the same guide whether or not you have built *LoopFollow* before. It adds only what your Apple account is missing, including the identifiers and the App Group

Keep this page open too. The sections below help with steps where you might get stuck.

### Add the Shortcut

* After you tap **Download**, it can look as if nothing happened. You do not need to tap it again. Open the Files app, then Downloads, and tap **Set Up New LoopFollow**
* After you tap **Add Shortcut**, you may see a list of actions. Tap **Done** and do not change anything

### Connect *GitHub*

After you tap **Connect GitHub**, you go through a few pages at *GitHub*. When it asks which repositories to use, choose **Only select repositories**, then `LoopFollow`.

If Xcode Cloud is already connected for another app, such as *Loop* or *Trio*, you see a settings page instead. Scroll down to **Repository access**, add `LoopFollow`, keep what is already there, and tap **Save**.

If the form is gone when you come back, run the shortcut again; *GitHub* stays connected.

### If the Build Does Not Show Up

Wait until the build is done: in [App Store Connect](https://appstoreconnect.apple.com/apps), open your *LoopFollow* app and select the **TestFlight** tab. If the build is listed there but not in the *TestFlight* app on your phone:

1. Under **Internal Testing**, select your group
1. Check that you are in the group
1. Check that the new build is listed under **Builds**. If not, add it with the plus button

- - -

## Build Again

Build once a month, and when there is a new version:

1. Open your fork at *GitHub*. Tap **Sync fork**, then **Update branch**
1. In Safari, open [App Store Connect](https://appstoreconnect.apple.com/apps), run the shortcut, tap **Check**, then **Start a build**
1. When the build is done, install it from *TestFlight*, and set your next reminder

### Optional: Automatic Monthly Build

The guide does not set up automatic builds. If you know your way around App Store Connect, you can add one build a month yourself. See *Automatic builds* under [Building with Xcode Cloud instead](https://github.com/loopandlearn/LoopFollow/blob/main/fastlane/testflight.md#building-with-xcode-cloud-instead). It does not sync your fork.

- - -

## LoopFollow_Second and LoopFollow_Third

If you follow more than one person, build *LoopFollow* with Xcode Cloud. For LoopFollow_Second and LoopFollow_Third:

* **If you can use an up-to-date Mac**, use the [Build Script for Mac-Xcode](build-options.md#build-loopfollow-script-for-mac-xcode)
* **If not**, use [Browser Build](lf-browser-build.md) and be patient. Many builds fail right now, so start well before your app expires

Keep the *GitHub* build turned on in the LoopFollow_Second and LoopFollow_Third forks. Turn it off only in the *LoopFollow* fork.

- - -

## Switching Between Browser Build and Xcode Cloud

### Turn Off the *GitHub* Build

When the Xcode Cloud setup is finished, turn off the *GitHub* build:

1. Open your *LoopFollow* fork at *GitHub* and tap **Actions**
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
