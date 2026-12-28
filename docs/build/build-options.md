## Building Options

You build *LoopFollow* yourself. There are three ways to do it. **Right now, start with [Xcode Cloud](#xcode-cloud).** It is new, but it is much easier to set up than Browser Build, and it works while *GitHub* is short of Macs.

You get the same *LoopFollow* app with every method, and you can change to another method later. If you use the same *Apple Developer* account and install over the app on your phone, your settings are kept.

### Which One Is for Me?

1. **Most people: [Xcode Cloud](#xcode-cloud).** You need an *iPhone*, a paid *Apple Developer* account and a free *GitHub* account. You do not need a Mac
1. **You have an up-to-date Mac: [Mac-Xcode](#build-loopfollow-script-for-mac-xcode)** is also a good choice. The app lasts a year instead of 90 days
1. **Not for a new setup right now: [Browser Build](#browser-build).** Most of these builds fail, because *GitHub* does not have enough Macs

If you already use *LoopFollow* and your method works for you, you do not need to change.

!!! info "Do you use LoopFollow_Second or LoopFollow_Third?"
    The Xcode Cloud guide does not cover them. Use a Mac if you can. If not, use Browser Build and be patient: it may take many tries.

### Compare the Methods

| | Xcode Cloud | Mac-Xcode | Browser Build |
|:--|:--|:--|:--|
| **Status** | New, still in testing | Works | Most builds fail right now |
| **What you need** | An *iPhone* | A Mac with recent *macOS* and *Xcode* | Any computer or tablet |
| ***Apple Developer* account** | Paid | Paid | Paid |
| ***GitHub* account** | Yes | No | Yes |
| **First setup** | One guide, on your *iPhone* | Install *Xcode*, then run a script | Many steps |
| **Where the app is built** | On a Mac at Apple | On your Mac | On a Mac at *GitHub* |
| **The app expires after** | 90 days | 1 year (90 days if you install with *TestFlight*) | 90 days |
| **New versions** | You sync your fork and start a build | You run the script again | Automatic, when the build works |
| **LoopFollow_Second and LoopFollow_Third** | No | Yes | Yes |

Whichever method you use, you can customize your *LoopFollow* app’s name.

- - -

## Xcode Cloud

Apple builds the app from your copy of *LoopFollow* at *GitHub* and sends it to *TestFlight*.

!!! warning "This Method Is New"
    Only a few people have used it so far, and the steps may change. Know this before you start:

    * The app expires after 90 days, so set a reminder to build every month
    * No build starts by itself
    * You need *LoopFollow* 9.1.0 or newer

**Start here:** [Build with Xcode Cloud](lf-xcode-cloud.md)

- - -

## Mac-Xcode

You use a script and Apple's free *Xcode* app on your own Mac. The shortage at *GitHub* does not affect you.

* You must keep *macOS* and *Xcode* up to date, so an older Mac may not work

### Build *LoopFollow* Script for Mac-Xcode

Carefully read the information in the terminal before making any choices.

Step 1: Open Terminal

> Tip: Press Command-Space to open spotlight search. Start typing “term” (without the quotes) and you will see the Terminal application icon in the box. Hit enter to open.

Step 2: Copy the entire line starting with /bin/bash and then Paste the line into Terminal and enter

Click on the copy icon at right of the box below to copy it. You’ll see Copied to Clipboard briefly.

``` { .bash .copy title="Copy and Paste to start the Build LoopFollow Script" }
/bin/bash -c "$(curl -fsSL \
  https://raw.githubusercontent.com/loopandlearn/lnl-scripts/main/BuildLoopFollow.sh)"
```

Step 3: Choose from one of the options presented by the script

> If you are not following multiple Loopers, always choose 1 for the latest release.

You are prompted to enter a custom name if you want or you can continue using the LoopFollow default name

> If you are following up to 3 Loopers, choose option 1, 2 or 3.

* Each Looper can have a unique name displayed for the app
* Each time you download using the script, the name you selected the first time is remembered, but editing instructions are provided

To test a specific feature that is only found in the dev branch, choose option 4. This is not typical, and only builds to the app associated with Looper #1

- - -

## Browser Build

You use a web browser to start the build at *GitHub*. The app comes to your phone with *TestFlight*.

!!! warning "Most Builds Fail Right Now"
    *GitHub* does not have enough Macs. This is temporary. We do not suggest that you set up this method now. See [Browser Builds Are Failing Right Now](lf-browser-build.md#github-mac-shortage).

**More about this method:** [*LoopFollow* Browser Build](lf-browser-build.md)

If you use Browser Build and update from an older version, there are one-time steps:

* If you are updating from v8.x, you need to follow the one-time steps to [Update to *LoopFollow* v9](lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }
* If you are updating from v6.x or v7.x, you need to follow the one-time steps to [Update to *LoopFollow* v8](lf-browser-build.md#update-to-loopfollow-v8){: target="_blank" } and [Update to *LoopFollow* v9](lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }
* If you are updating from v5.x or older, you must follow the one-time steps to [Update to *LoopFollow* v6](lf-browser-build.md#update-to-loopfollow-v6){: target="_blank" }, [Update to *LoopFollow* v8](lf-browser-build.md#update-to-loopfollow-v8){: target="_blank" } and [Update to *LoopFollow* v9](lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }

If you change to Xcode Cloud, you do not need these steps for *LoopFollow*: the guide adds what is missing.

- - -

## Run *LoopFollow* on Mac

You can run *LoopFollow* on your Mac if you choose.

* [Run *LoopFollow* on Mac using TestFlight](#run-loopfollow-on-mac-using-testflight)
* [Run *LoopFollow* on Mac with Mac-Xcode Build](#run-loopfollow-on-mac-with-mac-xcode-build)


### Run *LoopFollow* on Mac using TestFlight

If you used the Browser Build or Xcode Cloud method, follow these instructions to run *LoopFollow* on your Mac computer using TestFlight. (You can also use an iPad.)

* You need to install the TestFlight app on your computer
* The TestFlight app on the Mac shows the same set of builds and uses the same installation procedure as shown in LoopDocs for installing apps on a phone from TestFlight
* Install on computer from TestFlight
* You need to enter the data source and configuration values into the app on your computer

From Mac system settings/notifications, scroll down to *LoopFollow* and enable notifications with the options you want.

### Run *LoopFollow* on Mac with Mac-Xcode Build

1. Build *LoopFollow* to your Mac with Xcode (choose My Mac (Mac Catalyst) as the device)
2. Click Stop to close the running app that is started by Xcode
3. On the left side of Xcode, click on the Folder icon
4. Click to open the *LoopFollow* folder list
5. Click to open the *LoopFollow*/Products folder
6. Right-click (or Control-click) on “LoopFollow.app” and select Show in Finder
7. First time on the Mac:
    * Drag the LoopFollow.app icon to your Applications folder in Finder
    * From Mac system settings/notifications, scroll down to *LoopFollow* and enable notifications with the options you want
8. When updating on your Mac
    * Make sure you close the *LoopFollow* app currently running on your computer
    * Drag the LoopFollow.app icon to your Applications folder in Finder
    * Most people choose to replace the application, but you can keep both if you prefer
    * All configurations and settings are maintained

### Selection of Branch to Build

`main` vs. `dev`

*LoopFollow* users should build *LoopFollow*-main.  New features are tested in the dev branch. Once they are thoroughly tested, they are merged into main.  Experienced users can test *LoopFollow*-dev, but there will be minimal support. Any issues found with *LoopFollow*-dev should be reported in GitHub.   

### Updates

When modifications and versions are updated, you might see activity at GitHub. Please wait for the release message to be posted at [*LoopFollow* Releases](https://github.com/loopandlearn/LoopFollow/releases) before using the updated versions for the `main` branch of *LoopFollow*, *LoopFollow_Second* and *LoopFollow_Third*.

### Version Numbers

Updates to the `main` branch (releases) have a version number that ends in 0; for example, 3.1.0.

* Immediately following the release, the `dev` branch is at the same version as `main` indicating the code is identical
* Each time a feature is merged into the `dev` branch, the final number increments; for example, 3.1.1, 3.1.2
* When the next release is made, the second digit is incremented and the final digit is restored to 0 for both `main` and `dev`; for example, 3.2.0

