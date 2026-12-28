## Browser Builds Are Failing Right Now {: #github-mac-shortage }

**New to *LoopFollow*? Do not start with this method right now.** Use [Build with Xcode Cloud](lf-xcode-cloud.md) instead. It is new, but it is much easier to set up, and it does not use *GitHub*'s Macs.

!!! warning "Temporary Notice, December 28, 2026"
    **What you see**

    The action waits about 15 minutes, then fails with this message: "The job was not acquired by Runner of type hosted even after multiple attempts".

    **What it means**

    *GitHub* had no Mac free for you. This message does not mean there is a problem with your secrets, certificates or fork.

    **What to do**

    * Keep the *LoopFollow* app that is on your phone. Do not delete it.
    * Do not change or delete your secrets or certificates because of this message.
    * Check when your app expires: in *LoopFollow*, look under [Build Information](../setup/lf-setup.md#build-information), at the bottom of the Settings screen.
    * **Best choice: change to [Build with Xcode Cloud](lf-xcode-cloud.md).** Read the whole page before you start.
    * If you can use an up-to-date Mac, you can [build with the Mac script](build-options.md#build-loopfollow-script-for-mac-xcode) instead. Use the same *Apple Developer* account to keep your settings.
    * If you want to keep trying with a browser, start well before your app expires. Try again each time it fails. It may take many tries.

    **LoopFollow_Second and LoopFollow_Third**

    The Xcode Cloud guide does not cover them. Use a Mac if you can, or keep trying with a browser.

- - -

## Overview

**This page is for users who have configured an organization with their build credentials.**

* If you don't know what that means, please review the entire Browser Build section in LoopDocs starting with [Browser Build Overview](https://loopkit.github.io/loopdocs/browser/bb-overview)

### Multiple Copies of `LoopFollow`

For the convenience of caregivers who follow more than one person, you can build up to three instances of `LoopFollow`.

### Customize `LoopFollow`

If you choose, you can:

* Customize the name of the app that appears on your phone
* Display the custom name in the main `LoopFollow` screen

### Prerequisites

* This page is only for users who have built using Browser Build method before and who have configured an organization that already contains their Secrets.

- - -

## Summary of Steps to Build *LoopFollow*

Detailed directions are found in the next sections, this is the summary of what you will do:

1. `Fork` the repository to your organization ([link](#fork-loopfollow))
1. `Add Identifiers` ([link](#add-identifiers))
1. Create a `LoopFollow App Group` ([link](#create-app-group))
    * New with LoopFollow version 6.0 and newer
1. Add the App Group to the Identifiers ([link](#add-app-group))
    * New with LoopFollow version 8.0 and newer: the Apple Watch app adds two identifiers ([link](#update-to-loopfollow-v8))
    * New with LoopFollow version 9.0 and newer: LF Hub adds one identifier ([link](#update-to-loopfollow-v9))
1. Create the App in App Store Connect and configure TestFlight users ([link](#create-app-in-app-store-connect))
1. Configure TestFlight users for the *LoopFollow* app ([link](#add-users-to-testflight-for-app))
1. `Build LoopFollow` ([link](#build-app))

!!! tip "What About Other Actions"
    * You already have your organization configured, there is no need to run `Validate Secrets`
    * The Build action includes a `Create Certificates` step - you can run it separately but it is not necessary


## <span translate="no">Fork LoopFollow</span>

You start by opening a browser using the URL from the table below. Most people only need the *LoopFollow* app to follow one person. If you need to follow more than one person, then repeat the steps for each of the URL in the table. If you need to follow more than three people, reach out to the developers for help.

* Click on the link to open the repository in your browser
* Follow the directions to [Create the Fork](#create-the-fork)

### Table of App `Repositories`

| App | Fork from this Address | 
|---|---|
| <span translate="no">LoopFollow</span> | [https://github.com/loopandlearn/LoopFollow](https://github.com/loopandlearn/LoopFollow) |
| <span translate="no">LoopFollow_Second</span> | [https://github.com/loopandlearn/LoopFollow_Second](https://github.com/loopandlearn/LoopFollow_Second) |
| <span translate="no">LoopFollow_Third</span> | [https://github.com/loopandlearn/LoopFollow_Third](https://github.com/loopandlearn/LoopFollow_Third) | 

??? tip "LoopFollow Display Name Customization (Click to Open/Close)"
    * Would you like the name of your LoopFollow app to be personalized?
    * Do you have more than one Looper, so you are using LoopFollow_Second or LoopFollow_Third?
    * The 3 LoopFollow repositories enable you to customize the name shown on your phone

    After you `fork` your *LoopFollow* repository, find the file named: `LoopFollowDisplayNameConfig.xcconfig`

    * Open it in your browser
    * Follow the directions for [Display Name Customization for `LoopFollow`](#display-name-customization-for-loopfollow){: target="_blank" }
        * "Save the file" means commit the change to your `main` branch
        * It is recommended that you use LF_name, where name is the customized name - that way you can find it in an alphabetic list of apps


### Create the `Fork`

1. At the upper right side of the screen, click on the word `Fork`

    ![fork information for LoopFollow](img/fork-loopfollow.svg){width="700"}
    {align="center"}

1. Refer to the GIF below:
    * You will see the display shown in the GIF below where you will choose your organization as the owner
        * This GIF is copied from LoopDocs, your screen will show `loopandlearn/LoopFollow` instead of `LoopKit/LoopWorkspace`
    * The repository name is already filled in
        * **It is best not to rename the repository to something else**
        * It can be confusing if you need to reach out to a mentor for help
        * However, if you have 3 people you follow it's fine to use names like:
            * LoopFollow_Mary
            * LoopFollow_Second_Joe
            * LoopFollow_Third_Tom
    * Leave the selection that says "`Copy the main branch only`" checked
    * Click on the green `Create fork` button

    ![fork information for LoopWorkspace](img/fork-org.gif){width="700"}
    {align="center"}

#### Successful Fork

After creating the &nbsp;<span class="notranslate">fork</span>, your screen should be similar to the next graphic.

!!! info "Dismiss Messages"
    You may or may not see the messages described in the next two bullets. If you see them, dismiss them. No worries if you don't see them. They are not seen in the example screenshot below.

    * Near the top right, click on the close button :octicons-x-16: (`x`) to dismiss the `Successfully fetched` message
    * In the middle, click on the `Dismiss` button to remove the "`Your branch is not protected`" message

![after creating the fork LoopFollow](img/lf-initial-fork.png){width="750"}
{align="center"}

* Note that your URL is `https://github.com/my-name-org/LoopFollow`
* The comment on the second row indicates where the &nbsp;<span class="notranslate">fork</span>&nbsp; came from (that is a clickable link)
* The branch :octicons-git-branch-16: selected is `main`
* The message says "`This branch is up to date with loopandlearn/LoopFollow:main`"

## Add Identifiers

Near the top middle of your Repository fork, click on the "Actions" tab.

* If this is the first `Action` you run with this repository you'll be informed that `Workflows aren't being run on this forked repository`
    * Tap on the green button that says: `I understand my workflows, go ahead and enable them`

Refer to the graphic below for the numbered steps:

1. Click on the "Actions" tab of your repository
1. On the left side, click on "Add Identifiers"
1. On the right side, click "Run Workflow" to show a dropdown menu
    * You will see your default branch (`main`)
    * You can select a different branch, but typically, you run the default
1. Tap the green button that says "Run workflow"

    ![add identifiers using github actions](img/action-02-add-identifiers.svg){width="700"}
    {align="center"}

The `Add Identifier` &nbsp;<span class=notranslate>Action</span>&nbsp; should succeed or fail in a few minutes.

* If you see the green check (:octicons-check-circle-fill-16:{: .passed })  continue to the next section
* If you see the red `X` (:octicons-x-circle-fill-16:{: .failed }):
    * Use the Browser Build Errors page to resolve the error, then repeat the Action
    * [Quick Reference for Browser Build Errors](https://loopkit.github.io/loopdocs/browser/bb-errors/#quick-reference-for-browser-build-errors)


## Create `App Group`

New builders - just continue with the instructions as provided on this page. Skip ahead to [Create the LoopFollow Group](#create-the-loopfollow-group).

Existing Browser Builders who have not updated:

* since version 5.x or older need to follow all three sets of update instructions below
* since version 6.x or 7.x should skip to [Update to *LoopFollow* v8](#update-to-loopfollow-v8) and then follow [Update to *LoopFollow* v9](#update-to-loopfollow-v9)
* since version 8.x should skip to [Update to *LoopFollow* v9](#update-to-loopfollow-v9)

<a id="update-from-v6-or-v7"></a>
!!! tip "Updating from version 6.x or 7.x straight to 9.0"
    You can do the v8 and v9 steps together. **Sync your fork** and then:

    1. Run the `Add Identifiers` action once: it creates all the identifiers 9.0 needs
    2. Add the LoopFollow App Group to these three identifiers, as described in [Add `App Group`](#add-app-group):
        * LoopFollow Watch App (Bundle ID ends in `.watchkitapp`)
        * LoopFollow Watch Complications (Bundle ID ends in `.watchkitapp.widgets`)
        * LoopFollow Notification Service (Bundle ID ends in `.LoopFollowNotificationService`)
    3. Run the `Create Certificates` action
    4. Run the `Build LoopFollow` action

    The screenshots for each identifier are in [Update to *LoopFollow* v8](#update-to-loopfollow-v8) and [Update to *LoopFollow* v9](#update-to-loopfollow-v9).

### Update to *LoopFollow* v6

!!! important "Updating LoopFollow to version 6.0 and newer"
    This section is for existing builders who need to update from version 5.x or older.

    The addition of Live Activity requires adding the LoopFollow App Group. Your build will fail until you take these one-time steps.
    
    If you are updating from an earlier version, **sync your fork** and then:
    
    1. Run the `Add Identifiers` action again
    2. [Create the LoopFollow App Group](#create-the-loopfollow-group){: target="_blank" }
    3. Add the LoopFollow App Group to the two identifiers:
        * LoopFollow
        * LoopFollow Live Activity Extension


<a id="update-for-the-apple-watch-app"></a>
### Update to *LoopFollow* v8

!!! important "Updating LoopFollow to version 8.0 and newer"
    This section is for existing builders who need to update from version 6.x or 7.x.

    The addition of the [Apple Watch app](../setup/apple-watch.md) requires two new identifiers with the LoopFollow App Group. Your build will fail until you take these one-time steps.

    If you are updating from an earlier version, **sync your fork** and then:

    1. Run the `Add Identifiers` action again
    2. Add the LoopFollow App Group to the two new identifiers, as described in [Add `App Group`](#add-app-group):
        * LoopFollow Watch App
        * LoopFollow Watch Complications
    3. Run the `Build LoopFollow` action

    If you build LoopFollow_Second or LoopFollow_Third, use that app's App Group and identifier names, such as `LoopFollowSecond App Group` and `LoopFollowSecond Watch App`. See [LoopFollow Second and Third](#loopfollow-second-and-third).

    In the [Identifiers list](https://developer.apple.com/account/resources/identifiers/list), open each watch identifier. Its Bundle ID ends in `.watchkitapp` or `.watchkitapp.widgets`:

    ![a watch identifier: the Bundle ID ends in .watchkitapp](img/watch-identifier-edit.png){width="700"}

    Scroll down to `App Groups`. When the box is checked and the notes say `Enabled App Groups (1)`, tap `Edit` to check that it is the LoopFollow App Group:

    ![the App Groups row of a watch identifier](img/watch-identifier-app-groups.png){width="700"}

    ![the LoopFollow App Group selected for the watch identifier](img/watch-identifier-app-group-assignment.png){width="600"}

    If you changed anything, tap `Continue`, then `Save` and `Confirm`. If you only checked, tap `Cancel`.

    If you already built this version of *LoopFollow* with *Xcode*, *Xcode* created the two watch identifiers for you, and `Add Identifiers` keeps their names. Their names start with `XC`, see [Previous Xcode Builders](#previous-xcode-builders). You do not need to delete them, but check that they have the LoopFollow App Group.

    If you skip these steps, the build log says `The Apple Watch app identifiers are not set up yet` with a link to this section.

<a id="update-for-lf-hub"></a>
### Update to *LoopFollow* v9

!!! important "Updating LoopFollow to version 9.0 and newer"
    This section is for existing builders who need to update from version 8.x or older.

    [LF Hub](../hub/lf-hub-overview.md) alarms are rung by a new notification service extension, which needs one new identifier with the LoopFollow App Group. Your build will fail until you take these one-time steps.

    If you are updating from an earlier version, **sync your fork** and then:

    1. Run the `Add Identifiers` action again
    2. Add the LoopFollow App Group to the new identifier, as described in [Add `App Group`](#add-app-group):
        * LoopFollow Notification Service
    3. Run the `Create Certificates` action
    4. Run the `Build LoopFollow` action

    If you build LoopFollow_Second or LoopFollow_Third, use that app's App Group and identifier names, such as `LoopFollowSecond App Group` and `LoopFollowSecond Notification Service`. See [LoopFollow Second and Third](#loopfollow-second-and-third).

    In the [Identifiers list](https://developer.apple.com/account/resources/identifiers/list), open the notification service identifier. Its Bundle ID ends in `.LoopFollowNotificationService`:

    ![the notification service identifier: the Bundle ID ends in .LoopFollowNotificationService](img/notification-service-identifier-edit.png){width="700"}

    Scroll down to `App Groups`. When the box is checked and the notes say `Enabled App Groups (1)`, tap `Edit` to check that it is the LoopFollow App Group:

    ![the App Groups row of the notification service identifier](img/notification-service-identifier-app-groups.png){width="700"}

    ![the LoopFollow App Group selected for the notification service identifier](img/notification-service-identifier-app-group-assignment.png){width="600"}

    If you changed anything, tap `Continue`, then `Save` and `Confirm`. If you only checked, tap `Cancel`.

    If you already built a version with LF Hub with *Xcode*, *Xcode* created the identifier for you, and `Add Identifiers` keeps its name. Its name starts with `XC`, see [Previous Xcode Builders](#previous-xcode-builders). You do not need to delete it, but check that it has the LoopFollow App Group.

    If you skip these steps, the build log says `The LoopFollow Notification Service identifier is not set up yet` with a link to this section. For LoopFollow_Second and LoopFollow_Third, the message names `LoopFollowSecond` or `LoopFollowThird`.

The `LoopFollow` *App Group* already exists if you previously built the *LoopFollow* app using *Xcode* with this *Apple Developer ID*. In that case, skip ahead to [Optional: App Group Description Modification](#optional-app-group-description-modification) to update the description.

## Create the LoopFollow Group

If you have never built the *LoopFollow* app with *Xcode* using your `TEAMID`, you need to create an *App Group* associated with your `TEAMID`.

1. Open this link: [Register an App Group](https://developer.apple.com/account/resources/identifiers/applicationGroup/add/) on the *Apple Developer* site.
1. For **`Description`**, use `LoopFollow App Group`
1. For **`Identifier`**, enter `group.com.TEAMID.LoopFollow`, substituting your Team ID for `TEAMID`
    * **You must replace `TEAMID` with your 10-character Apple Developer ID - do not just copy the App Group Identifier above**
    * A mistake here means you will not be able to build the *LoopFollow* app until you fix it
1. Click `Continue` and then `Register`.

> If you are building Second or Third versions, use the Name (Description) found in the [App Groups](#app-groups) table.

If this is successful, then [<span class="loop-bigger">:material-skip-forward:</span>](#add-app-group) skip ahead to [Add `App Group`](#add-app-group)

If you get an error saying `An Application Group with Identifier 'group.com.TEAMID.LoopFollow' is not available. Please enter a different string`, that means you already have the `LoopFollow App Group` assigned to your account. Continue with the next section.

#### Optional: App Group Description Modification

> This step is not required, but if you previously built using a Mac with Xcode, it is a good idea to update the Name associated with the Identifier for the LoopFollow App Group. Then what you see on your display will match the directions as you continue.

??? tip "Optional Rename Step (click to open/close)"
    Click to display the [App Group List](https://developer.apple.com/account/resources/identifiers/list/applicationGroup)
    
    Tap on the Identifier that shows `group.com.TEAMID.LoopFollow` where TEAMID is your Developer ID.

    * This opens the `Edit your Identifier Configuration` screen
    * In the Description box in the upper left, edit the Description to match the **NAME**
    * Tap Save in the upper right and confirm the the change for that identifier._

    Notice in the table below that the Xcode version of the **NAME** for the `App Group` is the same as the **IDENTIFIER** but with the `.` replaced with a space.

    | NAME | Xcode version | IDENTIFIER |
    |:--|:--|:--|
    | LoopFollow App Group | group com TEAMID LoopFollow| group.com.TEAMID.LoopFollow |

## Add `App Group`

You will need to add the `LoopFollow App Group` to the App Group capability for each Identifier.

### Identifiers for the *LoopFollow* app

For each Identifier in the table below, click on the Identifier and then add the LoopFollow App Group to the App Group capability.

| Name (Description) | Bundle ID |
| --- | --- |
| <span translate="no">LoopFollow</span> | <span translate="no">com.TEAMID.LoopFollow</span> |
| <span translate="no">LoopFollow Live Activity Extension</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowLAExtension</span> |
| <span translate="no">LoopFollow Notification Service</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowNotificationService</span> |
| <span translate="no">LoopFollow Watch App</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp</span> |
| <span translate="no">LoopFollow Watch Complications</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp.widgets</span> |

> If you are building Second or Third versions, use the Name (Description) found in the [Identifiers](#identifiers) table.

#### Previous Xcode Builders

If you previously built *LoopFollow* with *Xcode*, the NAME of an identifier may be the *Xcode* version instead of the name in the table above. The *Xcode* version starts with `XC`, followed by the Bundle ID with the `.` replaced by a space. Only the Bundle ID matters for the build, so look for the Bundle ID.

| NAME | Xcode version | IDENTIFIER |
|:--|:--|:--|
| <span translate="no">LoopFollow</span> | <span translate="no">XC com TEAMID LoopFollow</span> | <span translate="no">com.TEAMID.LoopFollow</span> |
| <span translate="no">LoopFollow Live Activity Extension</span> | <span translate="no">XC com TEAMID LoopFollow LoopFollowLAExtension</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowLAExtension</span> |
| <span translate="no">LoopFollow Notification Service</span> | <span translate="no">XC com TEAMID LoopFollow LoopFollowNotificationService</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowNotificationService</span> |
| <span translate="no">LoopFollow Watch App</span> | <span translate="no">XC com TEAMID LoopFollow watchkitapp</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp</span> |
| <span translate="no">LoopFollow Watch Complications</span> | <span translate="no">XC com TEAMID LoopFollow watchkitapp widgets</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp.widgets</span> |

??? tip "Optional Rename Step (click to open/close)"
    For each identifier with an *Xcode* version NAME, tap on it to open the `Edit your App ID Configuration` screen, edit the Description to match the **NAME** in the table, and tap `Save`. The Bundle ID cannot be changed.

The example graphic below has numbered steps that match these directions. The columns from left to right are `Capabilities`, `App Services` and `Capability Requests`. The check box under `Capabilities` will already be checked for you.:

1. Looking at the `App Services` column, scroll down to the `App Groups` row and ensure the check box (under the `Capabilities column`) for `App Groups` is checked
2. If the word `Configure` shows up, tap on it
    * This opens the `App Group Assignment` screen
    * If it said `Edit` instead of `Configure` - you can click to confirm you have the correct App Group but won't need to continue or save if it is correct
3. Check the box by `LoopFollow App Group` that uses your `TEAMID` in `group.com.TEAMID.LoopFollow`
    * Note that if you previously built with Xcode, the name may be different, i.e., `XC group com TEAMID LoopFollow`
4. Tap `Continue`
5. Tap `Save`
6. Tap `Confirm`

![graphic showing selection of the correct App Group](img/update-identifier-loopfollow-app-group.svg){width="700"}
{align="center"}

If you did not need to make changes, the `Save` button will not be active.

* Tap on the `< All Identifiers` link at the top left

The full list of Identifiers should be displayed again.

Repeat until the 5 Identifiers have the `LoopFollow App Group` configured.

* If you miss an identifier, the `Create Certificates` step will succeed but `Build LoopFollow` will fail.

### LoopFollow Second and Third

If you build LoopFollow Second or Third, each has their own identifiers and their own App Group.
Refer to the table below to see how the App Group and Identifiers for LoopFollow are modified when building the Second or Third version of the app.

#### App Groups

| Name (Description) | App Group |
| --- | --- |
| <span translate="no">LoopFollow App Group</span> | <span translate="no">group.com.TEAMID.LoopFollow</span> |
| <span translate="no">LoopFollowSecond App Group</span> | <span translate="no">group.com.TEAMID.LoopFollow.Second</span> |
| <span translate="no">LoopFollowThird App Group</span> | <span translate="no">group.com.TEAMID.LoopFollow.Third</span> |

#### Identifiers


| Name (Description) | Bundle ID |
| --- | --- |
| ***LoopFollow*** | |
| <span translate="no">LoopFollow</span> | <span translate="no">com.TEAMID.LoopFollow</span> |
| <span translate="no">LoopFollow Live Activity Extension</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowLAExtension</span> |
| <span translate="no">LoopFollow Notification Service</span> | <span translate="no">com.TEAMID.LoopFollow.LoopFollowNotificationService</span> |
| <span translate="no">LoopFollow Watch App</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp</span> |
| <span translate="no">LoopFollow Watch Complications</span> | <span translate="no">com.TEAMID.LoopFollow.watchkitapp.widgets</span> |
| ***LoopFollowSecond*** | |
| <span translate="no">LoopFollowSecond</span> | <span translate="no">com.TEAMID.LoopFollow.Second</span> |
| <span translate="no">LoopFollowSecond Live Activity Extension</span> | <span translate="no">com.TEAMID.LoopFollow.Second.LoopFollowLAExtension</span> |
| <span translate="no">LoopFollowSecond Notification Service</span> | <span translate="no">com.TEAMID.LoopFollow.Second.LoopFollowNotificationService</span> |
| <span translate="no">LoopFollowSecond Watch App</span> | <span translate="no">com.TEAMID.LoopFollow.Second.watchkitapp</span> |
| <span translate="no">LoopFollowSecond Watch Complications</span> | <span translate="no">com.TEAMID.LoopFollow.Second.watchkitapp.widgets</span> |
| ***LoopFollowThird*** | |
| <span translate="no">LoopFollowThird</span> | <span translate="no">com.TEAMID.LoopFollow.Third</span> |
| <span translate="no">LoopFollowThird Live Activity Extension</span> | <span translate="no">com.TEAMID.LoopFollow.Third.LoopFollowLAExtension</span> |
| <span translate="no">LoopFollowThird Notification Service</span> | <span translate="no">com.TEAMID.LoopFollow.Third.LoopFollowNotificationService</span> |
| <span translate="no">LoopFollowThird Watch App</span> | <span translate="no">com.TEAMID.LoopFollow.Third.watchkitapp</span> |
| <span translate="no">LoopFollowThird Watch Complications</span> | <span translate="no">com.TEAMID.LoopFollow.Third.watchkitapp.widgets</span> |

In LoopFollow_Second and LoopFollow_Third, `Add Identifiers` from version 7.0.0 through 9.0.0 gave the identifiers it created the same names as the *LoopFollow* identifiers, such as `LoopFollow Watch App`. Their Bundle IDs are correct. When you run `Add Identifiers` again, it renames each identifier that still has one of those names to the name in the table above. Names that start with `XC` and names you changed yourself stay as they are.

- - -

## Create App in App Store Connect

You must create an App in App Store Connect if you don't already have one.

Examine the table below for the bundle ID associated with your app.

| App Name | Bundle ID |
| --- | --- |
| <span translate="no">LoopFollow</span> | <span translate="no">com.TEAMID.LoopFollow</span> |

> If you build from a second or third `repository` for `LoopFollow`, the Bundle ID will have `.Second` or `.Third` at the end.

1. Open this link: [App Store Connect / Apps](https://appstoreconnect.apple.com/apps) to view your apps; log in if needed.

1. If this App already exists, you can continue to the build step
1. Click the Add Apps button or the blue "plus" icon and select New App as shown in the graphic below

    ![choose to add a new app](img/new-app-in-store.png){width="300"}
    {align="center"}

1. The New App dialog box opens and should appear similar to the graphic below. Before you fill anything out, make sure your Bundle ID is available in the dropdown menu. If you do not see the Bundle ID for your app; you should ask a mentor for help.
    * Select "iOS". For LoopFollow you can also select "macOS" if you own a Mac with macOS 11 or later.
    * Enter a name: this will have to be unique
        * You could start with "App Name ABC" where ABC are your initials
        * If that is already taken, you can add a number, for example, "App Name ABC 123"
        * This name is what you see on the App Store Connect list and in the *TestFlight* app
        * Once installed on your phone, you will see the actual app name
        * You can [Change the App Store Connect Name](https://loopkit.github.io/loopdocs/browser/phone-install/#change-the-app-store-connect-name) later if you want
    * Select your primary language.
    * Choose the bundle ID for your app
    * SKU can be anything; for example "123" but must be unique across all your apps, so try 1234 or 12345 depending on how many apps you build with this method
    * Select "Full Access".

    ![create loop app in store connect - with missing bundle id](img/create-app-in-store.svg){width="600"}
    {align="center"}

1. Click Create but do not fill out the next form. That is for submitting to the app store and you will not be doing that.

You are done with the create app step. 

**You will use this same browser location to complete the next step. Tap on the *TestFlight* tab at the top of the page.**

## Add Users to *TestFlight* for App

> If you are not already on your app page because you just created it, use this link to get there: [App Store Connect / Apps](https://appstoreconnect.apple.com/apps). Find your app and click on it and then select the *TestFlight* tab at the top of the page.

You need to configure a *TestFlight* Internal Testing Group for each app you build and invite the users (including yourself).

* Each person added to the Internal Testing Group gets an invitation to join the group for this app
* Then after each successful build of the app, group members will get a notification when the new build is transferred to *TestFlight* and is available for use
* They open the *TestFlight* app on their phone to install the new build

If you need detailed instruction, visit [Configure to Use Browser: *TestFlight* Users Overview](https://loopkit.github.io/loopdocs/browser/tf-users/#testflight-overview).


## Build App

### Display Name Customization for `LoopFollow`

If you build `LoopFollow` for one, two or three loopers, you may choose to customize your `fork` or `forks` to insert a custom display name.

* Find and click on the file `LoopFollowDisplayNameConfig.xcconfig`
* Tap the pencil icon so you can edit the file
* The last line says `display_name = LoopFollow` (or `LoopFollow_Second` or `LoopFollow_Third`)
* Insert your custom name so the last line says `display_name = LF custom name`
* Click on commit changes and choose to commit directly into the `main` branch

Continue to build as instructed below. After you install the app on your phone, iPad or Mac via *TestFlight*, that custom name is what is displayed. The prefix LF is suggested to make it easier to find the custom named `LoopFollow` app in the list of apps, but is not required.

### Build Action

1. Click on the Actions tab of your *LoopFollow* repository
2. On the left side, click on `4. Build LoopFollow`
3. On the right side, click Run Workflow to show a dropdown menu
4. Tap the green button that says Run workflow.

> ![add identifiers](img/action-04-build.svg){width="700"}

**Once this completes, be sure to update from TestFlight to get the updated version of *LoopFollow* on your phone.**

Repeat the build and install from TestFlight steps if you use LoopFollow_Second or LoopFollow_Third.

> Your app should eventually appear on [App Store Connect](https://appstoreconnect.apple.com/apps).

### Build Errors

Refer to the [Browser Build: Build Errors](https://loopkit.github.io/loopdocs/browser/bb-errors) to find your error.

Please do not remove an existing app if you have trouble building a new one. Your build error is not caused by any existing app.

!!! Important "Removing App Warning"
    If you remove an app and later want to restore that app, you might not be able to.


## Install on Phone

The [LoopDocs instructions: Install on Phone](https://loopkit.github.io/loopdocs/browser/phone-install) walk you through the steps to install the app to a phone. When going through those steps, replace your App Name for&nbsp;_<span translate="no">Loop</span>_. Everything else is the same.
