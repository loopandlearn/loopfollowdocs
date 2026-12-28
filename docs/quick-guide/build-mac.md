## Build on a Mac

Build *LoopFollow* with the build script on a Mac with *Xcode*.

!!! info "You need"
    * A Mac with *Xcode*
    * An *iPhone* on iOS 18 or newer

- - -

## Part 1: Build with the script

### Step 1 – Open Terminal

Press ++cmd+space++, type **term** and press ++enter++.

### Step 2 – Paste the command

Copy the whole command, paste it into Terminal and press ++enter++.

``` { .bash .copy title="Copy and Paste to start the Build LoopFollow Script" }
/bin/bash -c "$(curl -fsSL \
  https://raw.githubusercontent.com/loopandlearn/lnl-scripts/main/BuildLoopFollow.sh)"
```

### Step 3 – Choose what to build

Read what the Terminal says before you choose.

| Option | Choose it when |
|:--|:--|
| **1** | You follow one person. This is the latest release. |
| **1, 2 or 3** | You follow up to three people. Build one app for each. |
| **4** | You want to test a feature that is only in the dev branch. Not typical, and little support. |

### Step 4 – Name the app

Type a custom name, or continue with **LoopFollow**. With more than one person, give each app its own name. The script remembers the name next time.

### Step 5 – Follow the Terminal to the end

The script downloads the code and tells you what to do next.

!!! warning "If the build fails on the App Group"
    The build stops with **doesn't support the group.com.TEAMID.LoopFollow App Group**? Follow [Add the App Group](identifiers.md), then run the script again.

- - -

## Part 2: Run *LoopFollow* on a Mac (optional)

### You built with the browser

* Install the *TestFlight* app on the Mac.
* Install *LoopFollow* from *TestFlight*, the same way as on a phone.
* Enter the data source and settings in the app on the Mac.

### You built with *Xcode*

1. In *Xcode* choose **My Mac (Mac Catalyst)** as the device and build.
1. Click **Stop** to close the app *Xcode* started.
1. On the left, click the folder icon and open **LoopFollow → Products**.
1. Right-click **LoopFollow.app** and choose **Show in Finder**.
1. Drag **LoopFollow.app** to the **Applications** folder. When updating, close the running app first and choose to replace it. Settings are kept.

### Turn on notifications

In Mac **System Settings → Notifications**, scroll to *LoopFollow* and turn them on.

- - -

## Good to know

* **main or dev?** Build **main**. New features are tested in dev first and get little support.
* **When to update:** wait for the release message at [*LoopFollow* Releases](https://github.com/loopandlearn/LoopFollow/releases){: target="_blank" }. Activity on *GitHub* alone is not a release.
* **Version numbers:** a release ends in 0, for example 9.0.0. Dev builds count up in the last number: 9.0.1, 9.0.2.
* **Build help:** see [Community Support and Build Help](../index.md#community-support-and-build-help). For Browser Build, include the address of your fork.

- - -

## Read more

* [Build *LoopFollow* Script for Mac-Xcode](../build/build-options.md#build-loopfollow-script-for-mac-xcode)
* [Run *LoopFollow* on Mac](../build/build-options.md#run-loopfollow-on-mac)
* [Selection of Branch to Build](../build/build-options.md#selection-of-branch-to-build)
