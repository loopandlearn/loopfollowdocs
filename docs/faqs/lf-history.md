- - -

## New Feature Highlights

### Version 9.1.0

Release date: 28 December 2026

!!! tip ""
    New with *LoopFollow* v9.1.0:

    * [Build with Xcode Cloud](../build/lf-xcode-cloud.md){: target="_blank" }, Apple's build service. It is new, and suggested first while *GitHub* is short of Macs. A guide takes you through the setup on your *iPhone*
    * With [LF Hub](../hub/lf-hub-overview.md){: target="_blank" }, the label above the glucose value shows where the hub got the latest reading, *Dexcom* or *Nightscout*. If your hub's version does not send this yet, the label says LF Hub
    * `Add Identifiers` names the identifiers for LoopFollow_Second and LoopFollow_Third after the app, so they are easier to tell apart
    * Fixes:
        * A wrong clock no longer holds off the Not Looping alarm: `loop` times more than a minute ahead of the current time are ignored
        * The scheduled basal line is drawn as soon as the graph appears when the app starts; before, it could take several minutes
        * The alert when a Live Activity starts is silent on iOS 27
        * A *Dexcom* warning goes away when LF Hub provides the glucose data
        * When LF Hub renews the Live Activity while *LoopFollow* is not running, the old card no longer stays on the lock screen next to the new one
        * Statistics shows glucose data for *Nightscout* sites whose readings carry only a date in milliseconds, such as those uploaded by AndroidAPS. The total daily dose is also no longer wrong on such a site when temp basal records are very short
        * Confirm is shown in blue when you cancel an override (*Loop* and *Trio*) or activate one (*Trio*), so it stands out from Cancel

### Version 9.0.0

!!! important "Browser Builders: one-time update"
    LF Hub adds one identifier. Before your first build of v9.0.0, run `Add Identifiers`, add the LoopFollow App Group to the `LoopFollow Notification Service` identifier and run `Create Certificates`, as described in [Update to LoopFollow v9](../build/lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }. Until then, the automatic build fails with `The LoopFollow Notification Service identifier is not set up yet`. For LoopFollow_Second and LoopFollow_Third, the App Group, the identifier and the message use `LoopFollowSecond` or `LoopFollowThird`.

!!! tip ""
    New with *LoopFollow* v9.0.0:

    * [LF Hub](../hub/lf-hub-overview.md){: target="_blank" }: a service that runs online sends the alarms, badge, Live Activity and Speak BG to every phone in the family, so *LoopFollow* does not have to stay running (needs iOS 26 or newer and a hub)
    * [Remote Profiles](../remote/remote-profiles.md){: target="_blank" }: create, edit, rename, delete and activate *Loop* and *Trio* profiles, and change their scheduled switches
        * Needs *Loop* built with the [Profiles Customization](https://www.loopandlearn.org/loop-features-in-development/#profiles){: target="_blank" }, or *Trio* 1.1.0 or newer. See [What you need](../remote/remote-profiles.md#what-you-need){: target="_blank" }
        * Profiles that no longer fit the limits from *Loop* or *Trio* are marked [Outside Limits](../remote/remote-profiles.md#profiles-outside-the-limits){: target="_blank" }
        * A sent profile switch shows as waiting in the profile list
    * [Insulin activity graph and IOB forecast](../setup/lf-setup.md#insulin-activity){: target="_blank" }, with an Ins. Activity row for the Home screen
    * A [Snooze page](../setup/apple-watch.md#snooze){: target="_blank" } in the Apple Watch app snoozes all alarms ahead of time
    * [App Icon](../setup/lf-setup.md#app-icon){: target="_blank" }: choose one of 9 Home Screen icons
    * *Loop* [Meal Settings](../remote/remote-control-loop.md#meal-settings){: target="_blank" }: the 🍭 absorption time and how far ahead carbs can be entered
    * *Trio* remote meals: **Adjust meal time** replaces Schedule for later, so a meal can be entered earlier or later than now
    * Remote bolus and carb commands carry the newest treatment *LoopFollow* had seen, so the AID app can refuse a command when insulin or carbs were added that you had not seen. *Loop* commands now expire after 12 minutes; *Loop* needs the [Remote Window customization](../remote/remote-command-errors.md#remote-window-customization){: target="_blank" } to use the extra time and the check. *Trio* 1.1.0 and newer has the [same check](../remote/remote-command-errors.md#trio-110-and-newer){: target="_blank" } built in
    * Anonymous [usage stats](../privacy/lf-telemetry.md){: target="_blank" } are on by default; turn them off in Settings → General Settings → Diagnostics
    * The running temp basal is shown in the info table while scrubbing the main graph
    * The info table scrolls row by row and hides rows that only partly fit
    * A glucose value exactly on the low or high range line shows in range, and alarm thresholds are compared at the displayed precision
    * [Not Looping for *Trio*](../setup/lf-setup.md#when-trio-counts-as-looping){: target="_blank" } follows the last enacted determination, temp basal and SMB treatments, and cycles that keep a temp basal *Trio* set. A manual temp basal shows Not Looping again about 15 minutes after it starts
    * The DASH heartbeat is expected every 5 minutes
    * The Live Activity restarts when iOS removes it after an app update
    * Smaller log files, kept out of backups
    * Fixes:
        * Other audio is no longer ducked after an alarm
        * A zero-duration temp basal is treated as ended at its start
        * Night ends at day start when night starts after midnight
        * The Remote screens stay open while data reloads when Remote is a tab
        * Sensor and pump change reminders are shown in hours during onboarding
        * The Apple Watch app no longer stops when it fetches from Nightscout on its own on some watches

### Version 8.0.0

!!! important "Browser Builders: one-time update"
    The Apple Watch app adds two identifiers. Before your first build of v8.0.0, run `Add Identifiers` and add the LoopFollow App Group to the `LoopFollow Watch App` and `LoopFollow Watch Complications` identifiers, as described in [Update to LoopFollow v8](../build/lf-browser-build.md#update-to-loopfollow-v8){: target="_blank" }. Until then, the automatic build fails with `The Apple Watch app identifiers are not set up yet`.

!!! tip ""
    New with *LoopFollow* v8.0.0:

    * An [Apple Watch app](../setup/apple-watch.md){: target="_blank" } with glucose, graph, statistics and info pages, [complications](../setup/apple-watch.md#complications){: target="_blank" }, and [remote boluses and meals](../setup/apple-watch.md#remote-commands){: target="_blank" } from the watch
    * Edit or delete meals and carbs remotely from the Treatments view, for [Loop](../remote/remote-control-loop.md#edit-or-delete-carbs){: target="_blank" } and [Trio](../remote/remote-control-trio.md#edit-or-delete-a-meal){: target="_blank" }
    * [Switch Loop profiles](../remote/remote-control-loop.md#profiles){: target="_blank" } from the Loop remote screen
    * Remote command results show sooner on the phone, watch and Live Activity
    * A bolus recommendation is not offered when a bolus has been given since it was calculated
    * Tap a pill in the main graph to open the treatment's details
    * History graphs for device status values, with values at a scrubbed time
    * [CGM sensor states](../setup/lf-setup.md#cgm-sensor-states){: target="_blank" } from Nightscout notes are shown on the graph, Home screen, Snoozer and Live Activity
    * Home screen statistics: choose the Statistics Box or the Time in Range Band with *Stats Style*, for the last 24 hours or since midnight with *Stats Period*
    * Optional [early warning](../setup/lf-features.md#override-target){: target="_blank" } before an override or temp target ends
    * Basal follows the scheduled basal after a temp basal ends, and shows 0 while a *Trio* pump is suspended
    * The previous pod's reservoir is ignored after a pod change
    * Larger text on the Snoozer
    * Loop automatic boluses are labeled Auto Bolus in the graph
    * The Loop APNS environment is shown as information, read from Nightscout
    * Live Activity: fits narrow lock screens, uses the selected range colors, and updates without being postponed by frequent polling
    * Fixes:
        * The Missed Bolus alarm fires again
        * The predictive Low BG alert looks ahead over its full window
        * Loop IOB and COB stay visible when a loop fails
        * Statistics no longer hang on daylight saving fall-back days
        * Crashes on unexpected Nightscout values are fixed

### Version 7.1.0

!!! tip ""
    New with *LoopFollow* v7.1.0:

    * Optional "This Time" guide lines on previous days in the main and small graphs
    * Shortcuts actions to turn spoken BG readings on or off
    * Choose the duration when sending a remote override to *Loop*
    * Share Logs sends a single ZIP file
    * Remote commands report "Command Sent": the command was sent, not yet confirmed as carried out by the Looper's phone
    * Fixes:
        * Graph display toggles, prediction style changes and Yesterday BG updates work again after the 7.0 chart rebuild
        * Fixes cases where the main graph could become unresponsive
        * *Trio* fat and protein entries are shown
        * Omnipod reservoir handling avoids incorrect "50+U" readings and missed low reservoir alerts
        * Better recovery when the Silent Tune stops, for example after audio interruptions or CarPlay disconnects; iOS can still stop background apps

### Version 7.0.0

!!! tip ""
    New with *LoopFollow* v7.0.0:

    * Requires iOS 18 or newer
    * A [first-run onboarding guide](../setup/lf-setup.md#the-onboarding-guide){: target="_blank" } walks new users through setup; system permissions are requested only when first needed
    * A [status banner](../setup/lf-features.md#status-banner){: target="_blank" } explains Nightscout, Dexcom Share, and heartbeat problems instead of silently showing no data
    * [Custom alarm sounds](../setup/lf-features.md#custom-sounds){: target="_blank" } — use your own audio files as alarm tones
    * [Skip options](../setup/lf-features.md#skip-options){: target="_blank" } keep Low/High BG alarms silent while glucose is already correcting, and the phone battery alarm silent while charging
    * The [predictive Low BG alert](../setup/lf-features.md#predictive-low-alert){: target="_blank" } now works for *Trio* (watching all four forecast lines) and is fixed for *Loop*
    * New [*Nightscout* Database Size](../setup/lf-setup.md#information-display){: target="_blank" } information row and alarm
    * [Color thresholds](../setup/lf-setup.md#color-thresholds){: target="_blank" } for Information Display rows
    * Search added to the alarms list, the Add Alarm sheet, and the [Menu](../setup/lf-setup.md#menu-screen){: target="_blank" }
    * [APNS credentials can be exported/imported](../setup/lf-setup.md#importexport){: target="_blank" } via QR code
    * The [Live Activity](../setup/lf-setup.md#live-activity){: target="_blank" } and the [remote control](../remote/remote-control-trio.md#overrides){: target="_blank" } screens show the active override or temp target with its remaining time
    * Graph updates:
        * All graphs rebuilt on native Swift Charts
        * Dragging on the small graph moves the main chart in real time
    * Rec. Bolus is shown using the pump's bolus increment

### Version 6.2

!!! tip ""
    New with *LoopFollow* v6.2:

    * [WebSocket](../setup/lf-setup.md#websocket){: target="_blank" }, enabled by default, allows near real-time updates from Nightscout
    * [Show Yesterday's BG](../setup/lf-setup.md#graph){: target="_blank" } can be enabled using Settings: Graph
    * [Information Display](../setup/lf-setup.md#information-display){: target="_blank" } supports large fonts; when needed, the label and value are split into two rows
    * Remote Quick Pick buttons are now available for [Loop](../remote/remote-control-loop.md#quick-pick-boluses-and-meals){: target="_blank" } and [Trio](../remote/remote-control-trio.md#quick-pick-boluses-and-meals){: target="_blank" } 
    * Handle glucose duplicates to fix delta glucose always showing zero
    * Fix glucose history being truncated when multiple apps upload to the same account
    * Improve auto-restart for Live Activity
    * Suppress an audible banner that could sound during silent Live Activity renewal
    * Improve handling of profiles from Nightscout, including a new Run Diagnostics button in Remote Settings that detects common remote-command failures
    * Debug logging is now on by default, and Share Logs prompts for a short problem description that is bundled with the logs
    * Trio Updates:
        * Trio Remote Control is the only option offered for Trio (Nightscout option is removed)
        * Trio forecast cone display truncated to match Trio method
        * Trio forecast lines match Trio colors
        * Trio Override / Temp Target display colors match Trio colors

### Versions 6.0 and 6.1

!!! tip ""
    New with *LoopFollow* v6.0 and v6.1:
    
    * Live Activity and Live Activity upgrades
    * More accurate statistics with user choice of range
    * Smarter unit handling
    * Fixes for alarms, the graphs, and the remote-command UI
    * Settings rows updated for clarity
    * For Trio users: choice of cone of uncertainty or forecast lines

### Version 5.0

!!! tip ""
    New with *LoopFollow* v5.0:
    
    * [Menu Screen](../setup/lf-setup.md#menu-screen){: target="_blank"}
    * [Treatments](../setup/lf-features.md#treatments){: target="_blank"}
    * [Statistics](../setup/lf-features.md#statistics){: target="_blank"} 

- - -

## *LoopFollow* Feature History

The feature history is summarized below in reverse chronological order.

| *LoopFollow* Version | Feature Added |
|:--|:--|
| 9.1 | [Build with Xcode Cloud](../build/lf-xcode-cloud.md){: target="_blank" }, suggested first while *GitHub* is short of Macs |
| 9.0 | LF Hub - Browser Builders must add the LoopFollow App Group to one new identifier<br>see [Browser Build: Update to LoopFollow v9](../build/lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }; remote create, edit and delete of *Loop* and *Trio* profiles (*Loop* with the Profiles Customization; *Trio* 1.1.0 or newer); insulin activity graph |
| 8.0 | Apple Watch app with complications and remote commands - Browser Builders must add the LoopFollow App Group to two new identifiers<br>see [Browser Build: Update to LoopFollow v8](../build/lf-browser-build.md#update-to-loopfollow-v8){: target="_blank" }; remote edit or delete of meals and carbs |
| 7.1 | "This Time" guide lines on previous days; Shortcuts actions for spoken BG; override duration for *Loop* remote overrides |
| 7.0 | Requires iOS 18 or newer; first-run onboarding guide; graphs rebuilt on native Swift Charts |
| 6.2 | WebSocket for near real-time *Nightscout* updates; Quick Pick remote buttons; Run Diagnostics for remote setup |
| 6.1 | Live Activity requires APN credentials<br>see [APN Settings](../setup/lf-setup.md#apn){: target="_blank" } |
| 6.0 | Live Activity added - Browser Builders must use LoopFollow App Group to build<br>see [Browser Build: Add LoopFollow App Group](../build/lf-browser-build.md#create-app-group){: target="_blank" } |
| 4.6 | Real-time APNS notifications returned from the *Loop* phone (requires *Loop* v3.11.1 or newer) |
| 4.3 | Separate QR codes for *Nightscout* Site, Dexcom Share, Remote Settings, and Alarm Settings |
| 4.0 | *Trio* 0.6 remote control support; share remote configuration via QR code |
| 3.2 | *Loop* remote commands (Meal, Bolus, Override) sent directly via APNS; APNS credentials no longer required in *Nightscout* |

- - -

## APNS Keys Do Not Need to Be in Nightscout

With *LoopFollow* 3.2 and newer, the APNS credentials are entered directly in the *LoopFollow* app. They do **not** need to be embedded in the *Nightscout* site for remote control to work. This simplifies *Nightscout* configuration.

The APNS credentials only need to be in *Nightscout* if you also use *Nightscout* Careportal or the *LoopCaregiver* app to send remote commands.

- - -

## Version Compatibility

This section consolidates version requirements for *LoopFollow* to work with *Loop* and *Trio*, and provides historical context for how remote control has evolved.

It also lists updates to the method for using Browser Build.

### *LoopFollow* Version 9.0 and newer

With the addition of LF Hub to *LoopFollow*, the build directions for browser build were updated.

* If you use Browser Build, your automatic build will fail until you run `Add Identifiers` again, add the `LoopFollow App Group` to the new `LoopFollow Notification Service` identifier and run `Create Certificates`.
* Instructions start here: [Update to LoopFollow v9](../build/lf-browser-build.md#update-to-loopfollow-v9){: target="_blank" }
* The *iPhone* app still requires iOS 18 or newer. [LF Hub](../hub/lf-hub-overview.md){: target="_blank" } requires iOS 26 or newer on every phone that uses it.

### *LoopFollow* Version 8.0 and newer

With the addition of the Apple Watch app to *LoopFollow*, the build directions for browser build were updated.

* If you use Browser Build, your automatic build will fail until you run `Add Identifiers` again and add the `LoopFollow App Group` to the two new identifiers: `LoopFollow Watch App` and `LoopFollow Watch Complications`.
* Instructions start here: [Update to LoopFollow v8](../build/lf-browser-build.md#update-to-loopfollow-v8){: target="_blank" }
* The Apple Watch app requires watchOS 10 or newer. The *iPhone* app still requires iOS 18 or newer.

### *LoopFollow* Version 6.1 and newer

After testing *LoopFollow* Live Activity in version 6.0.0 and doing extensive research, it became clear that Live Activity with *LoopFollow* is not reliable without the use of Apple Push Notification credentials.

This means that if you want to use Live Activity with *LoopFollow*, you need to create those credentials and enter them in *LoopFollow* [APN Settings](../setup/lf-setup.md#apn){: target="_blank" }.

### *LoopFollow* Version 6.0 and newer

With the addition of Live Activity to *LoopFollow*, the build directions for browser build were updated.

* If you use Browser Build, your automatic build will fail until you add the new Identifier, create the `LoopFollow App Group` and include the `LoopFollow App Group` in the capabilities for the *LoopFollow* Identifiers.
* Instructions start here: [Add LoopFollow App Group](../build/lf-browser-build.md#create-app-group){: target="_blank" } 

### *LoopFollow* and *Loop* Compatibility

| Feature | Minimum Versions Required |
|:--|:--|
| *Loop* Remote Control via APNS | *LoopFollow* 3.2 or newer; any version of *Loop* |
| Real-time APNS response from *Loop* phone | *LoopFollow* 4.6 or newer; *Loop* v3.11.1 or newer |

With *LoopFollow* 3.2 and newer, *Loop* remote commands include Meal, Bolus and Override control. *LoopFollow* no longer requires the *Nightscout* site to be configured with the APNS credentials — Read access for the *Nightscout* URL is sufficient.

With *LoopFollow* 3.1 and older, *Loop* remote commands were limited to Overrides, required the *Nightscout* site to be configured with the APNS credentials, and required a token with `careportal` access.

### *LoopFollow* and *Trio* Compatibility

!!! important "Breaking Change: *Trio* Remote Command Users"
    *Trio* users must have matching versions of *LoopFollow* and *Trio* for remote control to work.

    * *Trio* 0.6 (or newer) requires *LoopFollow* 4.0 (or newer)
    * *Trio* 0.5.1.28 (or older) requires *LoopFollow* 3.2.11 (or older)

    Remote control commands stop working if versions are not matched. You do **not** need to reconfigure your credentials when upgrading — your existing settings continue to work. However, *LoopFollow* Browser Build users had to update their Identifiers when upgrading from v3.x to add Push Notification capability. This is automatic when running Add Identifiers.

| Feature | Minimum Versions Required |
|:--|:--|
| *Trio* Remote Control via APNS | *LoopFollow* 4.0 or newer; *Trio* 0.6 or newer |
| Real-time APNS response from *Trio* phone | *LoopFollow* 4.0 or newer; *Trio* 0.6 or newer |
| Remote edit and delete of meals | *LoopFollow* 8.0 or newer; *Trio* 1.1.0 or newer |
| Remote Profiles | *LoopFollow* 9.0 or newer; *Trio* 1.1.0 or newer |
| Refusing remote boluses and carbs you had not seen | *LoopFollow* 9.0 or newer; *Trio* 1.1.0 or newer |
| Nightscout Careportal (Temp Targets only) | Available for all *Trio* versions |
| *Nightscout* OpenAPS pill display | *Nightscout* 15.0.2 or newer with *Trio* 0.5.x or newer |

#### Very Old Configurations

The information below is of historical interest only.

With *Trio* 0.2.x, *LoopFollow* only supported Temp Targets via the *Nightscout* Careportal, which required a token with `careportal` access. Once updated to *Trio* 0.5.x or newer, the full *Trio* Remote Control options are available.

For those following a looper using *Trio* 0.2.x, the only remote setting option in *LoopFollow* is *Nightscout* (Careportal). With this selection:

* The *LoopFollow* phone sends commands to *Nightscout*, which then forwards commands to the *Trio* phone
* The *Nightscout* display will be updated first
* If there is an issue sending the Careportal request, it might not reach the *Trio* phone
* After the next *Nightscout* download, *LoopFollow* display will reflect whether commands completed the full round trip

