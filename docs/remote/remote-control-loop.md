## Remote Control of the *Loop* App

This option is available for remote control of a *Loop* phone using *LoopFollow* 4.6 and newer. The real-time notifications require *Loop* v3.11.1 and newer.

* *Loop* Remote Control with Real-Time Notifications
    * Remote control with *LoopFollow* includes adding remote carbs, enacting remote bolus, and starting and canceling Overrides
    * The *LoopFollow* phone sends directly through APNS to the *Loop* phone
    * The *Loop* phone, if it gets the APNS message, returns an APNS response with success or error message for carb or bolus commands for *Loop* version v3.11.1 or newer
    * The override commands do not get an APNS message returned

### Quick Access

The bullets below take you to the indicated topics.

* [Configure *LoopFollow* for Remote Control](#configure-loopfollow-for-remote-control)
* [Use *LoopFollow* *Loop* Remote Control](#use-loopfollow-loop-remote-control)
* [FAQs for Remote Commands](#faqs-for-remote-commands)

- - -

## Use *LoopFollow* *Loop* Remote Control

Once the *LoopFollow* phone is [configured](#configure-loopfollow-for-remote-control), and while the *Loop* phone is handy, test sending Remote Commands. It is good to also have a browser open with the *Nightscout* URL displayed.

![loopfollow loop remote control choices](img/lf-lrc.png){width="300"}
{align=center}

### Remote Sequence Steps

!!! info "Wait for the Result"

    The remote control sequence requires several steps:

    1. *LoopFollow* device to *Apple Push Notifications*
        * *LoopFollow* provides an immediate success or failure message
    1. *Apple Push Notifications* to *Loop* phone where the message could be:
        * handled promptly
        * discarded, ignored by *Apple* or the phone
        * significantly slowed down due to network connectivity
    1. The *Loop* app processes the remote command and either **enacts** it or **rejects** it
    1. For *Loop* v3.11.1 or newer, an APNS message is returned to the originating *LoopFollow* phone where it is presented as a real-time notification
    1. The *Loop* app uploads to *Nightscout* with result shown on *LoopFollow* main screen in a few minutes
        * If the remote request was **enacted**, the result is visible on the *LoopFollow* main plot
        * If the remote request was **rejected**, a gray dot is visible on the *LoopFollow* main plot - touch it to see the reason why the request was rejected

    > If no result shows up at *LoopFollow* (no APNS message, no gray dot, no response to remote request), then it is most likely step 2 that failed. We have limited control over that.

### Real-Time Notifications

To improve your ability to see the APNS real-time notifications returned by *Loop* v3.11.1 or newer, be sure to enable persistent notifications.

* iPhone Settings, Apps, *LoopFollow*
* Notifications, make sure Banner Style is Persistent

Example messages are highlighted by red rectangles in the composite below for remote carb and remote bolus. The example on the right is an example error message that was returned.

![remote real-time-notifications ](img/lf-loop-remote-apns-real-time.png){width="650"}
{align="center"}


### Remote Meal

The Meal screen sends remote carbs to *Loop*:

* **Carbs Amount** — up to the **Max Carbs** guardrail set in Remote Settings.
* **Time** — defaults to now; the − / + buttons move it in 5-minute steps, or tap the time to pick it directly. Entries can be backdated up to 12 hours or set up to 1 hour into the future (the default; see [Meal Settings](#meal-settings) to allow up to 4 hours).
* **Food Type** — the emoji shortcuts also set the absorption time: 🍭 30 minutes (adjustable in [Meal Settings](#meal-settings)), 🌮 3 hours, 🍕 5 hours. The plate opens a custom picker; absorption time can be set between 0.5 and 8 hours.
* **Security** — the current one-time password (OTP) is displayed with its remaining lifetime. Codes rotate every 30 seconds, and each code can authorize only **one** command — after sending, the Send button stays disabled until the next code is issued.

Tapping **Send Carbs** shows a confirmation of the entry before anything is sent.

![ remote carb entries](img/lf-lrc-meal.png){width="300"}
{align=center}

### Edit or Delete Carbs

!!! info "Available in *LoopFollow* 8.0 and newer"

Carb entries from *Loop* can be edited or deleted on the [Treatments](../setup/lf-features.md#treatments){: target="_blank"} screen when the associated *Loop* app is built using the [remote_carb_edit Customization](#remote-carb-edit-customization).

Tap the entry to open its details; with the proper configuration, the **Remote actions** section displays **Edit carbs** and **Delete carbs**.

![carb entry details with remote actions](img/lf-lrc-carb-detail.png){width="300"}
{align=center}

* **Edit carbs** shows the current values and lets you enter new carbs, absorption time, food type and time. Tapping **Update Carbs** asks for confirmation before the change is sent. *Loop* replaces the entry with the new values and keeps its history.
    * The **Max Carbs** value configured in the *LoopFollow*, Settings, Remote screen is enforced
    * Even when the original entry is greater than your *LoopFollow* limit, you cannot exceed that limit
* **Delete carbs** asks for confirmation. It removes the carb entry from *Loop*, and *Loop* recalculates carbs on board right away.

| ![Edit Carbs screen](img/lf-lrc-carb-edit.png){width="300"} | ![delete carbs confirmation](img/lf-lrc-carb-delete.png){width="300"} |
|:--:|:--:|

Carb entries can be edited or deleted from 23 hours after their time to 1 hour before it, so an entry set up to 1 hour into the future can be changed as well. When **Max Future Carbs** in [Meal Settings](#meal-settings) is longer, the same limit applies to editing.

#### remote-carb-edit Customization

The capability described above requires the remote_carb_edit customization in the *Loop* app as well as *LoopFollow* version 8.0 or newer. When the customization is not applied, the carb entry details show "Editing carbs needs the remote carb edit customization in Loop."

* [Remote Carb Edit Customization](https://www.loopandlearn.org/custom-code/#remote-carb-edit)

### Remote Bolus

The Insulin screen sends a remote bolus to *Loop*:

* **Recommended Bolus** — when the last recommendation *Loop* uploaded is less than 12 minutes old, it is shown at the top; tap the arrow to fill it into the amount field. A warning reminds you that new treatments may have occurred since it was calculated. A recommendation is not shown when a manual bolus has been given since the loop cycle that calculated it, from *Loop*, *LoopFollow* or the watch, since it does not count that bolus. The next loop cycle makes a new one.
* **Insulin Amount** — from 0.025 U up to the **Max Bolus** guardrail set in Remote Settings.
* **Security** — the same one-time password rules as Remote Meal apply: the code rotates every 30 seconds and each code can be used only once.

After the confirmation, you must authenticate with Face ID or your passcode before the bolus command is sent.

![ remote bolus screen](img/lf-lrc-bolus.png){width="300"}
{align=center}

!!! tip "Make sure *Loop* information is up to date"
    The insulin amount is filled out with the last recommended bolus that *LoopFollow* downloaded from the *Nightscout* site, which in turn was uploaded from the *Loop* phone.

    Read the warning in the Remote Bolus screen and make sure the Insulin Amount value is recent.

    If the last update was more than 12 minutes ago, that line is not prefilled.


### Quick-Pick Boluses and Meals

!!! info "Available in *LoopFollow* 6.2 and newer"

To save a step when sending a remote command, *LoopFollow* shows **Quick-Pick**
buttons at the top of the Bolus and Carbs screens. Each button fills in the
amounts from one of your recent entries with a single tap.

* **Quick-Pick Boluses** appear on the Bolus screen and fill in an insulin amount.
* **Quick-Pick Meals** appear on the Carbs screen and fill in **carbs only**.

| Quick-Pick Boluses | Quick-Pick Meals |
|:--:|:--:|
| ![Quick-Pick Boluses on the remote Bolus screen](img/lf-quick-pick-bolus.png){width="300"} | ![Quick-Pick Meals on the remote Carbs screen](img/lf-quick-pick-carbs.png){width="300"} |

Tapping a button only **fills in** the fields — nothing is sent until you review
the values and tap **Send Bolus** / **Send Carbs**, exactly as with a manual entry.
Guardrails still apply.

#### How the suggestions are chosen

Every bolus or carb entry you successfully send is stored **locally on your
phone**. When you open a remote screen, that history is scored to surface the
most relevant options for the current moment, considering:

* **Time of day** — entries sent around this time of day score higher
* **Day of week** — weekday and weekend patterns are kept separate
* **Recency** — older entries gradually fade out

Up to five buttons are shown, and the Quick-Pick section is hidden entirely
until you have history to draw from. So if you usually send the same breakfast
on weekday mornings, that entry tends to appear as an option on weekday mornings.

!!! note
    The history is private to the device and stored in *LoopFollow* only.
    *Nightscout* cannot tell remote entries apart from manual ones, so it is not
    used as a source — a freshly installed or reset phone starts with no
    Quick-Pick suggestions until you send a few commands.

Tap the :material-information-outline: info icon next to **Quick-Pick Boluses**
or **Quick-Pick Meals** in the app for a short in-screen explanation.

### Overrides

The override presets listed on this screen are defined in *Loop* — *LoopFollow* reads them (name, symbol, target range, overall insulin needs, and duration) from the profile that *Loop* uploads to *Nightscout*. New presets cannot be created from *LoopFollow*.

![ remote overrides](img/lf-lrc-override.png){width="300"}
{align=center}

Tap a preset to open the activation sheet:

* Presets with a set duration are activated for that duration.
* Presets defined as indefinite in *Loop* offer a choice: leave **Enable indefinitely** on, or turn it off and pick a duration with the slider (15 minutes up to 24 hours, in 15-minute steps).

![ override activation sheet](img/lf-lrc-override-modal.png){width="300"}
{align=center}

While an override is active, it is listed in an **Active Override** section with its remaining time and a button to cancel it. The remaining time is a live countdown when 2 hours or less remain; otherwise it is shown as a duration, such as 5h 30m. Overrides enabled indefinitely show no remaining time.

### Profiles

!!! info "Available in *LoopFollow* 8.0 and newer"
    Creating, editing, renaming and deleting profiles and changing scheduled switches are available in *LoopFollow* 9.0 and newer.

The **Profiles** button opens the profiles saved in *Loop*. With *Loop* built with the [Profiles Customization](https://www.loopandlearn.org/loop-features-in-development/#profiles), you can review, activate, create, edit, rename and delete them, and change the weekly scheduled switches. With a *Loop* built with an earlier version of the customization, you can only review and activate them.

Activating a profile, editing the active profile, or a scheduled switch changes insulin dosing right away. Agree on profiles and any change to them with the care team.

See [Remote Profiles](remote-profiles.md) for how it works, what *Loop* needs, and what the replies mean.

- - -

## FAQs for Remote Commands

1. **If I follow more than one person with *LoopFollow*, do I need multiple APNs Keys?**  
   **Answer**: No. If you support multiple people, you only need one APNS key.

    * You can follow someone who is using the *Trio* app and another person who is using the *Loop* app. 
    * You enter the same APNS credentials for each instance of *LoopFollow* that you are using for your multiple loopers.

1. **How can I tell if it worked?**  
   **Answer**: You will get an immediate response on *LoopFollow* whether it successfully sent an APNS command. 
   
    * It is still possible that the command won't go through to the *loop* phone - so wait until you see the remote entry on the *LoopFollow* display
    * If the command was sent but there was an error, you will see a gray dot on the *LoopFollow* plot instead of the desired remote entry. If you tap on the gray dot, the error message will be displayed.

    >   ![apns command failed to complete](img/lf-lrc-error.png){width="300"}
    >   {align=center}


### FAQs on Remote Overrides

Don't forget to read [*Loopdocs*: Overrides](https://loopkit.github.io/loopdocs/operation/features/overrides/). 

For remote overrides in particular:

1. **Can I set a different override in *LoopFollow* than I have programmed into&nbsp;_<span translate="no">Loop</span>_&nbsp;app?**  
   **Answer**: No. You will only be able to enact override presets already programmed into the *Loop* app.

1. **If I didn't start the override in *LoopFollow* (it was started in&nbsp;_<span translate="no">Loop</span>_&nbsp;itself), can I still use *LoopFollow* to cancel it?**  
   **Answer**: Yes. You can cancel an override set in&nbsp;_<span translate="no">Loop</span>_&nbsp;with *LoopFollow*.

1. **Can I replace an override set in&nbsp;_<span translate="no">Loop</span>_&nbsp;with an override set in *LoopFollow*?**  
   **Answer**: Yes.

1. **Can I see on *LoopFollow* when a temporary override has been set using the looper’s phone?**  
   **Answer**: Yes. 
   
    * There will be a green bar on the *LoopFollow* display within a few minutes. 
    * Once you see the bar, you can tap on Remote, Overrides to view the active override
        * If it is a named preset (override), the name is listed at the top of the screen in the Active Override row
        * If you want to see the details, you may need to scroll down to find that override in the list
        * A custom override (not named) shows up as "Custom Override" in the Active Override row - the details can be observed in the Information Table on the main *LoopFollow* screen
    * With *LoopFollow* 8.0 and newer, *LoopFollow* checks *Nightscout* several times during the first 2 minutes after a remote command, so the values set for the override usually appear in the Information Table Display within a minute or two, once *Loop* has uploaded them. With older versions, this may take up to 5 minutes.

1. **Can a looper cancel a remote override**?  
   **Answer**: Yes. They can tap the heart icon <font color="blue">:fontawesome-solid-heart-pulse:</font> in&nbsp;_<span translate="no">Loop</span>_&nbsp;so that it is no longer highlighted. This turns off the override, regardless of where it was initiated.

1. **I set a remote override in *LoopFollow* but the Looper tapped the heart symbol <font color="blue">:fontawesome-solid-heart-pulse:</font> in the *Loop* app, so the override turned off. Will the override get reinstated  the next time&nbsp;_<span translate="no">Loop</span>_&nbsp;completes with internet access?**  
   **Answer**: No. The *APN* is only sent once. You can set the remote override again if need be.

1. **Can I schedule a remote override ahead of time using Nightscout?**    
   **Answer**: No. When you set a remote override in *LoopFollow*, it starts immediately and lasts for the duration programmed for that override in the *Loop* app. You can only set an override in advance using the *Loop* app.

### Warnings on Remote Commands

!!! danger "**Duplicate Delivery Risk**"
    We want to highlight a very important risk before you get started.

    For safety, always assume a previous remote carbs/bolus was delivered. For motivation think of the following example:
    
    * You send a 5-unit remote bolus.
    * The bolus is delivered to the Looper.
    * *Nightscout* is having a temporary technical issue and doesn't show the bolus was received.
    * The *LoopFollow* display echoes what is shown in the *Nightscout* so you don’t see a delivery and you assume it failed.
    * You send another remote 5-unit bolus.
    * The second 5-unit bolus is delivered to the Looper (10 Units total).

You can see the danger of sending duplicate bolus/carbs so be careful. If a remote bolus/carb entry doesn’t show in *Nightscout* or *LoopFollow*, use your own judgment on whether enough time has passed to try again.

### Remote Bolus, Then Remote Carb

!!! warning "If sending both, choose Bolus then Carbs"
    If you plan to send a carb command remotely and later decide to issue a bolus command - STOP and consider.

    There are 2 scenarios of concern that could lead to too much insulin:
    
    * Dosing Strategy is **Temp Basal Only** (temporary basal)
        * _<span translate="no">Loop</span>_&nbsp;will initiate a max Temp Basal when it receives the carbs remote command
        * Your bolus is accepted next and takes place in addition to the high temporary basal
    * Dosing Strategy is **Automatic Bolus** 
        * _<span translate="no">Loop</span>_&nbsp;will initiate a percentage of the recommended dose when it receives the carbs remote command
        * Your bolus will be accepted and take place in addition to an automatic boluses or be rejected because a bolus is already in progress
    
    Typically, sending a remote carb entry alone is sufficient for&nbsp;_<span translate="no">Loop</span>_&nbsp;to know about the carbs and begin to dose for them.
    
    If you really want to both bolus for carbs and enter carbs, then do it in that order.
    
    1. The bolus, when accepted, may start a zero Temp Basal (temporary basal) (which is "safer")
    2. The carbs, when accepted, will cause the app to respond to the carbs
    3. In this case, the prediction includes both carbs and bolus
    
    ❗️ Remember - you must wait at least 30 seconds between remote commands or the One-Time-Password (OTP) will be rejected as having already been used.

     ❗️ *Apple* can decide to limit the number of APNS commands it services. Make your remote requests count.
   

- - -

## Configure *LoopFollow* for Remote Control

### *LoopFollow* Remote Setting Type 

The Remote Settings row in the *LoopFollow* Settings screen is used to select the type of remote access you wish to use.

![LoopFollow remote settings type](img/lf-remote-options-loop.png){width="300"}
{align="center"}

!!! question "The *Loop* Remote Control option is not available"
    The `Loop Remote Control` option is only available in *LoopFollow* if you have already entered a [*Nightscout* Site](../setup/lf-setup.md#setup-nightscout){: target="_blank" } with a default profile recognized as a *Loop* profile. 

### Guardrails

The maximum allowed entries for Bolus and Carbs are configured in the guardrails section. The default values are shown in the graphic below. Adjust this to what is appropriate for the individual.

![default guardrails](img/lf-lrc-guardrails.png){width="300"}
{align=center}

These guardrails are for sending remote commands with *LoopFollow*. There are separate guardrails in the *Loop* app itself. Be sure the *LoopFollow* guardrails are at least as conservative as the *Loop* guardrails.

!!! warning "Do not exceed *Loop* Guardrails"
    Example:

    * *LoopFollow* guardrail is 10 U bolus
    * *Loop* guardrail is 8 U bolus
    * Send remote bolus amount of 10 U from *LoopFollow*
        * *LoopFollow* shows a success message, meaning the APNS request was successfully sent to the *Loop* phone
        * The *Loop* phone rejects the request because it exceeds the guardrail
        * A gray dot shows up on the *LoopFollow* screen, tapping it shows the message "Exceeds Maximum allowed bolus in settings"


### Meal Settings

!!! info "Available in *LoopFollow* 9.0 and newer"

The Meal Settings section in the *LoopFollow* Settings, Remote screen has two settings for [Remote Meal](#remote-meal). Change them only when the *Loop* app is built with the matching customization.

![Loop meal settings in Remote Settings](img/lf-lrc-meal-settings.png){width="400"}
{align=center}

| Name | Description |
|:--|:--|
| 🍭 Absorption Time | The absorption time set by the 🍭 button. 30 min by default, which matches *Loop*. Choose 2 hr if *Loop* is built with the [2hlollipop Customization](https://www.loopandlearn.org/custom-code/#2hlollipop). |
| Max Future Carbs | How far into the future carbs can be entered or moved when editing. 1 hr by default, up to 4 hr. Choose 4 hr if *Loop* is built with the [future_carbs_4h Customization](https://www.loopandlearn.org/custom-code/#future-carbs). |

!!! warning "Match the *Loop* app"
    *Loop* without the future_carbs_4h customization refuses carbs more than 1 hour into the future, even when *LoopFollow* allows them.

Both settings are included when you [export remote settings](../setup/lf-setup.md#export-settings){: target="_blank" }. The watch app keeps 30 minutes for 🍭.

### Credentials to Enable Loop Remote Control

When you select *Loop* Remote Control as the Remote Type in the *LoopFollow* app, you must fill in the following under *LoopFollow* Settings, APN and *LoopFollow* Settings, Remote Control.

* Settings: APN
    * [APNS Key ID](#apns-key-id)
    * [APNS Key](#apns-key)

* Settings: Remote Control

    * [Developer Team ID](#developer-team-id)
    * [QR Code URL](#qr-code-url)

![remote lrc settings ](img/lf-lrc-credentials.png){width="700"}
{align="center"}

### APNS Key ID

If you previously configured remote control with the *Loop* app, you already have an *Apple* Push Notification System (APNS) Key ID and Key. These were added to the config vars in your *Nightscout* site. See [Existing APNS](remote-control-overview.md#existing-apns){: target="_blank" }. The value of the `LOOP_APNS_KEY_ID` goes here. 

If you have never created an APNS (or have lost the credentials), follow the directions in [New APNS](remote-control-overview.md#new-apns){: target="_blank" } and copy the APNS Key ID into *LoopFollow* and save the value in your Secrets Reference file.

The APNS Key ID and APNS Key only need to be added to *LoopFollow* to enable *Loop* Remote Control. They do not need to be added to the *Nightscout* site if they are not already there. However, if you plan to use *Nightscout* `Careportal` or *LoopCaregiver*, then the APNS `config` vars must be added to *Nightscout*.

> When creating the APNS, you must be logged in as a developer. The developer ID for the APNS must be the same as the one used for creating your *Loop* app or remote control will not work.

### APNS Key

If you previously configured remote control with the *Loop* app, you already have an *Apple* Push Notification System (APNS) Key ID and Key. These were added to the config vars in your *Nightscout* site. See [Existing APNS](remote-control-overview.md#existing-apns){: target="_blank" }. The value of the `LOOP_APNS_KEY` goes here.

If you have never created an APNS (or have lost the credentials), follow the directions in [New APNS](remote-control-overview.md#new-apns){: target="_blank" } and copy the APNS Key into *LoopFollow* and save the value in your Secrets Reference file.

### Developer Team ID

This is the *Apple* Developer ID for whoever created the APNS Key. The developer must be the same as the developer who built the *Loop* app.

Note that the *Nightscout* app and the *LoopFollow* app do not need to be built by this developer. It is only the *Loop* app that has this requirement.

### QR Code URL

This provides the One-Time Password needed for the *Loop* app to accept the APNS input as valid.

On the&nbsp;_<span translate="no">Loop</span>_&nbsp;phone, *Nightscout* must be included under the `Loop` -> Settings -> Services section. Navigate to Services and select *Nightscout*. Tap on the One-Time Password row to view the QR code.

When you need to configure your authentication method, you can either use a saved QR screenshot or scan the QR on the&nbsp;_<span translate="no">Loop</span>_&nbsp;phone.

Options:

* Have your Looper (or at least their phone) available
* Save a screenshot of their QR code
    * Keep this secure
    * Do not share the QR screenshot when asking for help

![example screen for nightscout and qr code](img/qr-code-example.png ){width="650"}
{align="center"}

While you are on the *Loop* Settings -> Services -> NightScout screen, notice that the 6-digit number on the One-Time Password row updates every 30 seconds.

### APNS Environment

!!! info "Available in *LoopFollow* 8.0 and newer"

*Loop* uploads its APNS environment to *Nightscout*, and *LoopFollow* reads it from there. It is shown in the [Debug / Info](#debug-info) section as **APNS Environment**: Production when *Loop* was installed with TestFlight, Development when it was installed directly from Xcode to the phone.

*Loop* uploads this value for version 3.14.7 or newer. Until it reads this information from *Nightscout*, *LoopFollow* keeps the setting from the earlier Production toggle, or uses Development on a new install.

### Debug / Info

This section indicates if *Loop* has uploaded required information to *Nightscout*.

The graphic below shows a properly configured *LoopFollow* when *Loop* was installed with TestFlight.

![shows credentials entered into loopfollow are correct](img/lf-lrc-debug.png){width="300"}
{align=center}

- - -

## Troubleshooting

* [Commands are sent but nothing happens](#commands-are-sent-but-nothing-happens)
* [Loop Remote Control is not available or stopped working](#loop-remote-control-is-not-available-or-stopped-working)
* [Run Diagnostics](#run-diagnostics)
* [Common send errors](#common-send-errors)
* [Remote Command Errors](remote-command-errors.md){: target="_blank" } for messages returned by the *Loop* phone after the command was sent

### Commands Are Sent but Nothing Happens

If *LoopFollow* reports that the command was sent, but nothing shows up in *Loop* or *Nightscout* and no error comes back, check that notifications are allowed for *Loop*.

On the *Loop* phone, go to *iOS* Settings > Apps > Loop > Notifications and make sure **Allow Notifications** is on. Remote commands arrive as push notifications, so *Loop* may never receive them when notifications are off.

Before you send a command again, check in *Loop* or *Nightscout* that the first one was not carried out.

### Loop Remote Control is not available or stopped working

*LoopFollow* addresses commands to the *Loop* phone using the **device token** and **bundle ID** found in the profile that *Loop* uploads to your *Nightscout* site. Both are shown in the **Debug / Info** section at the bottom of Remote Settings. If they are empty or outdated — for example after the *Loop* app was rebuilt or moved to a new phone — commands cannot reach the *Loop* phone until *Loop* uploads a fresh profile.

### Run Diagnostics

The **Run diagnostics** button in the Debug / Info section of Remote Settings scans the recent profile uploads on your *Nightscout* site and warns about the most common causes of failing remote commands:

* **Profile uploaded by a different app** — the current *Nightscout* profile was uploaded by another app than the one you are configured for. When *Loop* and *Trio* share one *Nightscout* site, they overwrite each other's profile.
* **Multiple devices uploading profiles** — device tokens are alternating between recent profile uploads, which usually means more than one installation of the app is uploading to the same *Nightscout*. Remove the app from spare or unused phones.
* **Future-dated profile record found** — *LoopFollow* ignores profile records dated in the future; they usually come from a phone with the wrong system clock. Consider deleting the record.

![ remote diagnostics](img/lf-lrc-diagnostics.png){width="300"}
{align=center}

### Common send errors

If sending a command fails immediately, *LoopFollow* shows the reason:

| Message | Usual cause |
|:--|:--|
| Authentication error / JWT error | The APNS Key ID, APNS Key, or Team ID is wrong |
| Bad request | The [APNS Environment](#apns-environment) does not match how *Loop* was installed — Production for TestFlight, Development for a direct install from Xcode |
| The device token is no longer active | *Loop* was rebuilt or moved; wait for *Loop* to upload a fresh profile with the new token |
| Too many requests | APNS is rate-limiting; wait before retrying |

If the command was sent successfully but the *Loop* phone rejected it, the reason is shown on a gray dot on the main graph or in a returned notification. These messages are explained on the [Remote Command Errors](remote-command-errors.md){: target="_blank" } page.

