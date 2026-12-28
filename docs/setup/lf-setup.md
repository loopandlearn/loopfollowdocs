## Initial Configuration

!!! tip "Short version"
    For a short step-by-step version, see the quick guide [Connect *Nightscout*](../quick-guide/nightscout.md).

The first time you open *LoopFollow*, a short **onboarding guide** walks you through the essentials. It takes about five minutes, and anything you choose can be changed later in Settings. If you are already familiar with *LoopFollow* — for example when setting up a second phone — tap **Skip** at the top of any step to jump straight to the app.

!!! note "Permissions are no longer requested at launch"
    *LoopFollow* does not ask for Notifications, Calendar, or Bluetooth permission when it first starts. Each is requested only when you first use the feature that needs it — see [Deferred permissions](#deferred-permissions) below — so a fresh install opens with the guide instead of a stack of prompts.

### The Onboarding Guide

![Welcome step](img/onboarding-welcome.png){width="280"}
![Overview step](img/onboarding-overview.png){width="280"}
{align="center"}

The guide steps through:

1. **Welcome** — a short introduction with a **Get Started** button.
2. **Overview** — *"Here's what we'll do"*: connect your data, units & metrics, recommended alarms, and finish up.
3. **Choose a data source** — *LoopFollow* needs a glucose source. Pick one (you can change or add more later):
    * **Nightscout**
    * **Dexcom Share**
    * **Copy from another phone** — scan a QR code exported from a phone that is already set up
4. **Connect** — enter credentials for the source you picked:
    * *Nightscout*: enter or paste your **Site URL**. For the access token, choose **I have a token** (paste a token, or a URL that already includes one) or **Create one for me**, which uses your Nightscout **API secret** once to create a read-only token. The API secret only authorizes that request and is never stored.
    * *Dexcom Share*: enter your **Username** and **Password**, and choose **US** or **Outside US**.
5. **Units & metrics** — choose your glucose unit and how statistics are measured and displayed. See [Units and Metrics](#units-and-metrics).
6. **Alarm basics** — set when your day and night begin, and how alarm sound behaves (for example, overriding the system volume so alarms are heard when the phone is silenced or in a Focus mode).
7. **Recommended alarms** — a set of useful alarms is offered with sensible defaults and a single control each: **Low glucose**, **Urgent low**, **High glucose**, **Fast drop**, and **Missed readings**. When following *Nightscout*, alarms that rely on loop/uploader data are also offered: **Not looping**, **Looping phone battery**, **IOB**, **COB**, **Sensor change**, **Pump change**, and **Pump insulin**. Alarm types you already have are not offered again.
8. **Tabs** — arrange which features sit in the tab bar. You can always reach everything through the [Menu](#menu-screen).
9. **Notifications** — *LoopFollow* explains why it needs notifications for alarms, then asks iOS for permission. Choose **Enable Notifications** or **Not now**.
10. **You're all set** — a summary with a **Finish** button, plus a few features worth exploring next.

![Choose a data source step](img/onboarding-data-source.png){width="280"}
![Nightscout connect step](img/onboarding-nightscout.png){width="280"}
{align="center"}

### Deferred Permissions

*LoopFollow* asks for each system permission only when it is first needed:

* **Notifications** — requested when you set up alarms in the guide, or the first time you add an alarm.
* **Camera** — requested when you need to scan a QR code, for example to import a configuration from a different phone or set up Loop remote control
* **Calendar** — requested from the [Calendar](#calendar) settings screen when you enable calendar updates for CarPlay.
* **Bluetooth** — requested only when you choose a Bluetooth [Background Refresh](lf-features.md#background-refresh){: target="_blank" } mode (an expired Dexcom sensor or a RileyLink device).

### Setup Your Data Source

If you skip the guide, or finish it without adding a source, you land on the home screen below. Tap the **Setup Nightscout** button or **Setup Dexcom Share** button to enter your credentials for your preferred service.

![initial screen for LoopFollow](img/initial-screen-no-credentials.png){width="300"}
{align="center"}

For more information about how to configure your data source, refer to these sections:

* [Setup Nightscout](#setup-nightscout)
* [Setup Dexcom](#setup-dexcom)

Once a Data Source is entered, you have access to a variety of *LoopFollow* features.

The default settings are a fine place to start. As you learn to use *LoopFollow*, you can explore the adjustable Settings and Features.

- - -

## Home

The home screen provides a dashboard of important information.  

* Supports Glucose display when Dexcom is available but Nightscout is not
* Supports Information Display from *Loop* and *Trio* when Nightscout Site is provided
    * *Loop* & *Trio*: common features like status, basal, bolus, carbs and eventual glucose forecast
    * *Loop*: *Loop* specific features like Profile Name, remote control
    * *Trio*: *Trio* specific features like Autosens, TDD, remote control

Once you’ve configured your settings, your Home screen will look as beautiful as the example below!

![overview graphic of home screen](img/lf-table-overview.png){width="700"}
{align="center"}

### Main Graph

* **Move through time:** drag left or right. If you leave the graph in the past, it returns to the latest data after about 5 minutes, or right away when you tap the jump to now button at the lower right.
* **Zoom:** pinch to show between 15 minutes and 24 hours, or double tap to step through 1, 3, 6, 12 and 24 hours.
* **Tap** a glucose reading, treatment, override or temporary target to see its value and time. Tap an empty spot to close it.
    * Carbs, boluses, overrides and temporary targets that are listed on the [Treatments](lf-features.md#treatments) screen get a label with an arrow. Tap the label to open the treatment's details (*LoopFollow* 8.0 and newer).

    ![label for a carb entry on the main graph](img/lf-graph-treatment-pill.png){width="350"}

* **Press and hold, then drag** to look back in time. While your finger is down:
    * The glucose display and the Information Display show the values at that time. They are shaded gray and the time is shown with a clock symbol, so they are not mistaken for current values.
    * The forecast the looping app made at that time is drawn on the graph.
    * Rows with no stored value for that time show `—`. For *Loop*, ISF, CR and Target come from the current profile at that time of day.
    * The Basal row shows the rate drawn on the graph at that time, including a temp basal that was running then.
    * Lift your finger to return to the current values. Alarms and the Live Activity always use the current values.

To show these past values, *LoopFollow* keeps a copy of the looping app's *Nightscout* status records for the [Show Days Back](#graph) period on the phone. It downloads them once and after that only what is new. Changing the *Nightscout* address clears the copy. When an update of *LoopFollow* stores more values in the copy, as the update that adds [insulin activity](#insulin-activity) does, the whole period is downloaded again once after updating.

### Loop Status

A symbol below the glucose age shows the status of the last `loop`, next to the eventual glucose forecast:

| Symbol | Meaning |
|:-:|:--|
| ↻ | The last `loop` completed |
| ⏀ | Open loop: Closed Loop is turned off in the looping app, so it suggests changes but does not adjust insulin automatically |
| X | The last `loop` failed |
| ⚠️ Not Looping! | No `loop` has been reported for 15 minutes or more. For *Trio*, see [When Trio Counts as Looping](#when-trio-counts-as-looping) |

*LoopFollow* reads open loop from what the looping app uploads to *Nightscout*: *Trio* reports it in each status record, and *Loop* reports its Closed Loop setting in the *Nightscout* profile.

While in open loop, *Trio* does not upload its full insulin-on-board details, so the IOB row shows the value from *Trio*'s latest suggestion. No temporary basals are set in open loop, so the Basal row shows the scheduled basal from the profile.

#### When *Trio* Counts as Looping

*Trio* uploads a status record to *Nightscout* after every `loop`, also when it could not reach the pump. So *LoopFollow* (9.0 and newer) counts a *Trio* `loop` as completed only when one of these shows it:

* *Trio* reports that it enacted a change on the pump
* *Trio* uploads a temp basal or an automatic bolus (SMB) treatment, which shows the pump was reached
* *Trio* keeps the temp basal it set and gives no bolus, while that temp basal is still running. This needs nothing from the pump, so *Trio* often uploads nothing else

What this means:

* A suspended pump counts as not looping, because *Trio* enacts nothing while the pump is suspended.
* When the pump cannot be reached, Not Looping shows once *Trio* needs a change from the pump, or when the running temp basal ends.
* A temp basal set by hand in *Trio* is uploaded like one *Trio* set, but *Trio* enacts nothing while it runs. The ⚠️ Not Looping! symbol shows about 15 minutes after a manual temp basal starts, and the Not Looping alarm after the time set in the alarm.

The temp basals and automatic boluses are read with the other treatments, so keep [Download Treatments](#advanced-settings) enabled. With it off, a *Trio* loop that works but needs no pump change can show Not Looping.

### CGM Sensor States

When the CGM has no reliable reading, *Loop* and *Trio* can upload a note to *Nightscout* with the state the CGM reported, for example `CGM: temporarySensorIssue`. *LoopFollow* (8.0 and newer) shows these states:

* On the main graph, as an orange triangle at the last reading before the note. Tap it to see the state and its time. The markers are shown when [Graph Other Treatments](#advanced-settings) is enabled.
* Under the glucose on the Home screen, on the [Snoozer](lf-features.md#snoozer) and on the [Live Activity](#live-activity), in orange, for example *CGM: Temporary sensor issue at 22:33*. The state is shown until a newer reading arrives.
* In the Missed Reading and Not Looping notifications, as an extra line.

The notes are read with the other treatments, so [Download Treatments](#advanced-settings) must be enabled. The state is information only. Alarms work the same as without it.

- - -

## Toolbar

The toolbar (tab bar) at the bottom of the Home and Menu screens is configurable using [Settings: Tabs](#tabs). Four icons are displayed at a time — choose from the options below. The features that can be selected are:

| Name | Description |
|:--|:--|
| Home | Plots and summary display |
| Alarms | Select and configure Alarms |
| Remote | Send remote commands to an OS-AID app (*Loop* or *Trio*), requires Nightscout and secure configuration |
| Nightscout | Display your Nightscout Site |
| Snoozer | Allows quick "snooze" of alarms, great screen for night use or monitoring | 
| Treatments | Display Treatments, selectable by type |
| Statistics | Display Statistics for up to 90 days, requires Nightscout Site |


## Menu Screen

The following graphic shows the menu screen. The menu can always be reached using the right button of the toolbar on the Home and Menu screens.

* The features on this screen are described on the [*LoopFollowDocs* Features page](lf-features.md){: target="_blank" }
* Settings, Logging and Build Information are covered below
* [Support & Community](../index.md#community-support-and-build-help){: target="_blank" } are discussed on the *LoopFollowDocs* home page

The Menu has a search field. Type to filter the menu's own rows (Settings, the tab features, View Log / Share Logs, and the support links) as well as the rows inside the Settings screen (General, Graph, Units and Metrics, Alarms, …). Selecting a Settings result opens that screen directly. An empty search shows the normal menu; a query with no matches shows a **No Results** state.


![Menu screen for *LoopFollow*](img/lf-menu.svg){width=400}
{align="center"}

- - -

## Settings Screen

The Settings Screen is accessed by tapping on the Menu icon and selecting the Settings row.

* The `Information Display` and `Remote` rows are only available with [Nightscout Credentials](#setup-nightscout).


![Settings screen for LoopFollow](img/lf-settings.svg){width="350"}
{align="center"}

### *LoopFollow* Data Source

> Make sure you have access to the internet when filling out credentials.

You provide *LoopFollow* with information about the person you are following. At least one of these must be entered:

* [*Nightscout* URL](#setup-nightscout)
* [*Dexcom* Share credentials](#setup-dexcom)

#### Setup *Nightscout*

The graphic below shows the display when you tap on the *Nightscout* row. For more information about tokens, keep reading the details below the graphic.


When adding the Nightscout information to monitor, you can copy your *Nightscout* URL (including the token) from the [Admin Tools in *Nightscout*](https://nightscout.github.io/nightscout/admin_tools/#subjects-and-roles). When pasted into *LoopFollow* URL row, the app will automatically extract and fill in both the URL and token.

!!! note "Setting up a second device"
    With version 4.3 and newer, you can set up a second device by scanning a QR code from another LoopFollow user. See this section [Import/Export](#importexport).


![enter nightscout credentials](img/lf-data-source-ns.png){width="300"}
{align="center"}

!!! tip "*Nightscout* Access"
    It is possible to have your *Nightscout* site readable by the world, in which case you do not need to add a token. If you choose to do that, just ignore references to entering the token. The status will show up as `OK (Read)`.

    For more information about tokens with *Nightscout*, refer to [Admin Tools in *Nightscout*](https://nightscout.github.io/nightscout/admin_tools/#subjects-and-roles).

If your Nightscout site is protected, which is recommended, you need to create a **readable** token to use with *LoopFollow*.
When you enter your credentials, *LoopFollow* tries to reach the site and then provides the status. 

For a full summary of version requirements for *Loop* and *Trio* remote control, see [Version Compatibility](../faqs/lf-history.md#version-compatibility){: target="_blank" }.

| *LoopFollow* Remote Type | Minimum Token Access| *LoopFollow* Status |
|:--|:--|:--|
| **None** | Read | OK (Read) |
| ***Loop* Remote Control**| Read | OK (Read) |
| ***Trio* Remote Control**| Read | OK (Read) |

##### WebSocket

Below the URL and Token rows, the *Nightscout* setup screen has an **Enable WebSocket** toggle. When enabled, *LoopFollow* opens a live connection to your *Nightscout* server while the app is in the foreground, so new readings, treatments, and device status arrive within seconds of being posted to *Nightscout* — close to real-time. The status row underneath the toggle shows whether the connection is *Connecting…*, *Connected*, *Disconnected*, or in *Error*.

When *LoopFollow* moves to the background, the WebSocket disconnects and the app falls back to its normal scheduled polling so the persistent connection doesn't drain the battery. The connection is re-established automatically when you return to the app. If the connection drops while you are still in the foreground, normal polling resumes immediately as a safety net.

#### Setup *Dexcom*

The graphic below shows the display when you tap on the *Dexcom* row.

> The *Dexcom* Share credentials are optional, but can be useful when the *Nightscout* URL is unavailable.

!!! note "Setting up a second device"
    With version 4.3 and newer, you can set up a second device by scanning a QR code from another LoopFollow user. See this section [Import/Export](#importexport).

- - -

![enter dexcom credentials](img/lf-data-source-dexcom.png){width="300"}
{align="center"}


- - -

### Display Settings

There are a number of display options the user can configure to customize the appearance of the plots, tables and navigation tabs. These are summarized in the table below along with quick links to a more detailed description.

* The `Information Display` row is only displayed with [Nightscout Credentials](#setup-nightscout).


| Name | Description | Link |
|:--|:--|:--|
| General | Adjust settings that affect the general app behavior | [General](#general) | 
| Graph | Adjust settings that affect the plots on the Home screen | [Graph](#graph) | 
| Information Display | Select which items to display in the Home screen Information Table<br>Requires Nightscout Data Source | [Information Display](#information-display) |
| Units and Metrics | Choose glucose unit, Time in Range mode, and how glycemic and variability metrics are reported | [Units and Metrics](#units-and-metrics) |
| Tabs | Configure the toolbar displayed on the Home and Menu screens |[Tabs](#tabs) | 

### App Settings

There are a number of application settings the user can configure. These are summarized in the table below along with quick links to a more detailed description.

* The `Remote` row is only displayed with [Nightscout Credentials](#setup-nightscout).


| Name | Description | Link |
|:--|:--|:--|
| Background Refresh | Configure to keep *LoopFollow* always alive or allow it to sleep and thus conserve phone battery | [Background Refresh](lf-features.md#background-refresh){: target="_blank" } |
| Import/Export | Share configurations among Caregiver phones | [Import/Export](#importexport) |
| APN | Enter Apple Push Notification Credentials for Remote Control and Live Activity | [APN](#apn)|
| Live Activity | Enable and Configure Live Activity | [Live Activity](#live-activity) |
| Remote | Configure for secure remote control<br>Requires Nightscout Data Source | [Remote Control Overview](../remote/remote-control-overview.md){: target="_blank" } |

### Other Settings

There are a few more sections on the Settings screen. These are summarized in the table below along with quick links to a more detailed description.

| Name | Description | Link |
|:--|:--|:--|
| Alarms | Control overall alarm behavior; individual alarms are configured in the Alarms feature | [Alarms](#alarms) |
| Calendar | Configure calendar updates for CarPlay | [Calendar](#calendar) |
| Contact | Configure real-time glucose updates on Apple Watch | [Contact](#contact) |
| Advanced | Control which data is downloaded from Nightscout and adjust graph options | [Advanced](#advanced-settings) |

- - -

## Settings Details

### General

These settings are accessed through the General row in the Settings screen.

| Name | Description |
|:--|:--|
| Display App Badge | When enabled<br>- current glucose is displayed with app icon<br>- select a Background Refresh option or badge will be stale. | 
| Persistent Notification | Typically disabled<br> When enabled, glucose is reported with every update |
| Appearance | Choose Light, Dark or System for appearance |
| App Icon | Choose the Home Screen icon: Classic, Pink, Lavender, Mint, Midnight, Spring, Summer, Autumn or Winter<br>Each icon follows the Home Screen's light, dark or tinted style<br>The Apple Watch app keeps the classic icon<br>See [App Icon](#app-icon) |
| Display Small Graph | When enabled, a full history graph is displayed under the main plot. The history is determined by the Number of Days Back chosen in the Graph screen. Tap the small graph to move the main graph to that point in time; drag your finger across it to scrub the main graph in real time |
| Color BG Text | When enabled, use colors to highlight low, in-range and high values |
| Keep Screen Active | When enabled, override the auto-lock setting<br>This works whether the phone is plugged in or not, so be sure to lock screen manually|
| Show Display Name | When enabled, the app name is shown on the Home screen<br>Very useful if more than one person is being followed|
| Snoozer Emoji | When enabled, the snoozer screen shows emojis in addition to glucose values |
| Force Portrait Mode | When enabled, aspect ratio is not affected by phone orientation |
| Statistics: Display Stats | When enabled, statistics are displayed at the bottom of the home screen<br>Ranges are chosen under [Settings->Units and Metrics](#units-and-metrics){: target="_blank" } |
| Statistics: Stats Style | Shown when Display Stats is enabled. Options are<br>- Statistics Box: original pie-chart with table<br>- Time in Range Band: graphical, colored bar |
| Statistics: Stats Period | Shown when Display Stats is enabled. Options are<br>- Last 24 Hours<br>- Today (since midnight): midnight in your time zone, or in the Time Zone Override when it is on<br>The [Apple Watch](apple-watch.md#statistics) statistics use the same period |
| Time Zone Override | When enabled, another row is displayed<br>Select the time zone for the T1D who is being followed |
| Speak BG | When enabled, glucose is spoken aloud in selected language<br>Options are available to limit this but see also Persistent Notification |

#### App Icon

To change the icon on the Home Screen:

1. Tap the [Menu](#menu-screen) icon, then **Settings**
2. Tap **General**
3. Under Display, tap **App Icon**
4. Tap the icon you want

The icon on the Home Screen changes right away, and iOS shows a short confirmation.

![App Icon settings](img/lf-app-icon.png){width="300"}
{align=center}


### Graph

These settings are accessed through the Graph row in the Settings screen.

| Name | Description |
|:--|:--|
| Display Dots | Enable or Disable |
| Display Lines | Enable or Disable |
| Show DIA Lines | Enable or Disable |
| Show -30 min Line | Enable or Disable, with respect to carb entry |
| Show -90 min Line | Enable or Disable, with respect to carb entry |
| Show Midnight Lines | Enable or Disable |
| Show Calibration | Enable or Disable |
| Show Carb Absorption | Enable or Disable |
| Show Yesterday's BG | When enabled, yesterday's glucose is overlaid on the main graph as a dimmed gray line, time-shifted 24 hours so it aligns with the same clock time today, for visual comparison<br>*Nightscout* only (Dexcom Share does not return enough history); default off |
| Treatments on Small Graph | Enable or Disable |
| Show IOB Graph | Graph of insulin on board over time; default off |
| Show COB Graph | Graph of carbs on board over time; default off |
| Show Insulin Activity Graph | Graph of [insulin activity](#insulin-activity) over time, in U/h; default off |
| Insulin Model | The insulin model *LoopFollow* uses to compute insulin activity and the IOB forecast for *Loop*. Choose the same model that is selected in *Loop*<br>`Loop` only; default Rapid-Acting – Adults |
| Show Smoothed BG | Line on the main graph with the glucose value the algorithm used at each `loop`. In *Trio* this is the smoothed glucose<br>`Trio` only; default off |
| Show Sensitivity Ratio Graph | Graph of the sensitivity ratio over time. This is the autosens ratio, or the Dynamic ISF ratio when Dynamic ISF is on. Above 100% the looping app is more aggressive than your profile settings (it uses a lower ISF); below 100% it is less aggressive<br>`Trio` only; default off |
| Curve Placement | Shown when an IOB, COB, Insulin Activity or Sensitivity Ratio graph is on<br>**Separate Graphs**: each curve gets its own small graph with its own scale under the main graph<br>**In Main Graph**: the curves are drawn as lines at the bottom of the main graph, below the low line, each scaled to its own range. Negative IOB is drawn upward in pink and negative insulin activity upward in brown |
| Height | Select height of small Graph |
| Hours of Prediction | Select prediction extent on main plot |
| Min Basal | clamp the minimum displayed range for basal rate plot |
| Min BG Scale | clamp the minimum displayed range for glucose scale |
| Show Days Back | Affects the small graph display and adjusts fetch from Nightscout Site, including how much looping app history is kept on the phone for the [Main Graph](#main-graph) |

#### Insulin Activity

IOB (insulin on board) is how much insulin is still left to act. It jumps up as soon as a bolus is given. Insulin activity is how much insulin is acting right now, in units per hour (U/h). After a bolus it starts at zero, peaks later and then slowly tails off.

Like IOB, insulin activity is shown relative to your scheduled basal rate. Zero means insulin is acting the same as it would with your scheduled basal alone. Negative values mean less than that, for example while the looping app has lowered or stopped basal. With an unchanged basal rate, insulin activity can go no lower than minus the basal rate, which means almost no insulin is acting.

* *Trio* uploads insulin activity to *Nightscout*.
* *Loop* does not, so *LoopFollow* computes it from the boluses and temp basals in *Nightscout* with the **Insulin Model** you choose. Choose the same model that is selected in *Loop*. This needs [Download Treatments](#advanced-settings) to be enabled; with it off, the Insulin Activity graph, the Ins. Activity row and the forecast stay empty for *Loop*.
    * For *Loop*, the oldest 6 hours 10 minutes of the [Show Days Back](#graph) period stay empty (5 hours 10 minutes with Afrezza). Insulin given before that period may still be acting then, and *LoopFollow* has not downloaded it.

The IOB and Insulin Activity graphs also show a dashed forecast, out to **Hours of Prediction**. It shows where IOB and insulin activity are heading if no more insulin is given, counting the insulin already delivered and the temp basal that is running until it ends. *LoopFollow* computes the forecast for *Loop*. For *Trio* it is shown when *Trio* uploads it to *Nightscout*; versions that do not upload it show no forecast.

!!! warning "Not medical advice"
    Insulin activity and the forecast are calculated from a model of how insulin is usually absorbed, not measured in the body. How fast insulin acts varies with injection site, exercise, temperature and more. Talk with your care team about questions on dosing.

### Information Display

These items can be chosen for display on the Home screen. A Nightscout Site is required and must be accessible or the table is blank. 

> A lower case `loop` is used to denote a `closed-loop` cycle for both `Trio` and `Loop`.

!!! note ""
    The order of rows in the Settings: Information Display screen is reflected in the Information Table on your Home screen.
    
    * The order in the table below is the order in the LoopFollow code
    * You can drag the rows up and down to suit your preferred order
    * Tap a row to open its detail, where you set its visibility and, for supported rows, [color thresholds](#color-thresholds)

When the Information Table has more rows than fit next to the glucose display, swipe up and down on the table to see the rest. It scrolls row by row: it stops with a whole row at the top, and a row that only partly fits is hidden until you scroll.

| Name | Description | `Loop` / `Trio` / Both |
|:--|:--|:-:|
| IOB | Active Insulin, also known as Insulin on Board | Both |
| COB | Active Carbohydrates, also known as Carbs on Board | Both |
| Basal | Current Basal Rate running on the pump<br>The scheduled rate from the profile when no temporary basal is running | Both |
| Override | Sensitivity (if not 100%) and Target (for `Loop`) <br>Name (for `Trio`)| Both |
| Battery | Battery level on the OS-AID Phone<br>*Trio* indicates if currently plugged in | Both |
| Pump | Reservoir Level | Both |
| Pump Battery | Battery level on pumps that report levels | Both |
| SAGE | Sensor Age | Both |
| CAGE | Cannula Age | Both |
| Rec. Bolus | Recommended bolus<br>from last `loop`, shown using the pump's bolus increment | Both |
| Min/Max | Minimum and maximum values for glucose from current OS-AID forecast | Both |
| Carbs today | Total grams of Carbs since Midnight | Both |
| Autosens | `Trio`: autosens value | `Trio` |
| Profile | Named Profile<br>`Loop` requires Profile Customization | Both |
| Target | Correction Range used by OS-AID | Both |
| ISF | Insulin Sensitivity Factor in therapy settings with modification if appropriate | Both |
| CR | Carbohydrate Ratio in therapy settings with modification if appropriate | Both |
| Updated | Time of last `loop` | `Trio` |
| TDD | Total Daily Dose in the last 24 hours | `Trio` |
| IAGE | Insulin Age | Both |
| DB Size | *Nightscout* database size: mebibytes (MiB) used and the percentage of the site's configured limit, for example `123 MiB (25%)`. Hidden by default | Both |
| Smoothed BG | Glucose value the algorithm used in the last `loop`. In *Trio* this is the smoothed glucose. Hidden by default | `Trio` |
| Ins. Activity | [Insulin activity](#insulin-activity) right now, in U/h. Hidden by default | Both |

!!! note "DB Size"
    The **DB Size** row and the [*Nightscout* Database Size alarm](lf-features.md#alarms){: target="_blank" } both read from *Nightscout*'s `dbsize` plugin, so your site must have that plugin enabled. The percentage is measured against the site's `DBSIZE_MAX` setting, which is **496 MiB** unless the site owner changed it. Because that setting may not match your hosting plan's real limit, the row leads with the absolute used MiB figure, which is always meaningful.

#### Color Thresholds

Rows that show a single number can optionally turn **yellow** or **red** when their value crosses a threshold you set. This is a purely visual cue — it never triggers an alarm. Values that are in range stay green.

To set them up, open a row's detail from the Information Display screen, turn on **Coloring**, and set the **Yellow at** and **Red at** thresholds. Each supported row starts with sensible defaults you can adjust.

The "concerning" direction is fixed per row: battery and reservoir rows color when the value is **low**, while insulin/carb load and the age rows color when the value is **high**. *LoopFollow* keeps the Red threshold on the correct side of Yellow for that direction.

Rows that support color thresholds:

| Row | Colors when | Default Yellow / Red |
|:--|:-:|:--|
| IOB | high | 3 / 5 U |
| Ins. Activity | high | 2 / 4 U/h |
| COB | high | 30 / 60 g |
| Battery (phone) | low | 30 / 15 % |
| Pump Battery | low | 30 / 15 % |
| Pump (reservoir) | low | 20 / 10 U |
| TDD | high | 60 / 80 U |
| Rec. Bolus | high | 1 / 2 U |
| Carbs today | high | 150 / 250 g |
| SAGE (sensor age) | high | 9 / 9.5 days |
| CAGE (cannula age) | high | 2.5 / 3 days |
| IAGE (insulin age) | high | 2.5 / 3 days |

### Units and Metrics

These settings are accessed through the *Units and Metrics* row in the Settings screen. They control how glucose is displayed throughout the app, the range used for Time in Range, and how long-term glycemic and variability metrics are reported.

![Units and Metrics screen](img/lf-units-and-metrics.png){width="300"}
{align="center"}

#### Glucose

Selects the unit used everywhere in *LoopFollow* for glucose values, target ranges and graphs.

| Option | Example reading |
|:--|:--|
| `mg/dL` | `120 mg/dL` |
| `mmol/L` | `6.7 mmol/L` |

The same reading is shown in either unit — switching the unit does not change any underlying data.

#### Range

Selects the Low and High thresholds that define your target interval. The percentage of readings within this interval is shown on the Home screen. The row shows the selected range with its Low and High values; tap it to open the list of ranges. Tapping the Time in Range card on the Statistics screen cycles through the same options.

| Range                | Low – High                          |
|:--|:--|
| Time in Range        | 70 – 180 mg/dL (3.9 – 10.0 mmol/L)  |
| Time in Tight Range  | 70 – 140 mg/dL (3.9 – 7.8 mmol/L)   |
| Extended Tight Range | 63 – 140 mg/dL (3.5 – 7.8 mmol/L)   |
| Custom Range         | Values you enter                    |

When `Custom Range` is selected, the list stays open and shows two extra rows — **Low** and **High** — entered in the glucose unit you chose above. These same Low and High values also drive the Low and High BG lines drawn on the main graph.

A reading exactly on the Low or High line counts as in range and is shown in green, the same as in Time in Range. *LoopFollow* (9.0 and newer) compares the reading and the lines at the precision shown: whole numbers in mg/dL, one decimal in mmol/L. Readings that show the same number always get the same color, on the Home screen and graph, the Live Activity, the watch and in the statistics.

#### Glycemic Metrics

A long-term estimate of average glycemia, computed from the average glucose for the displayed period.

| Metric | What it is |
|:--|:--|
| `eHbA1c` | Estimated HbA1c, derived from average glucose using the ADAG-style formula |
| `GMI`    | Glucose Management Indicator, derived from average CGM glucose |

Either metric can be reported in:

* `%` — for example `7.0 %`
* `mmol/mol` — for example `53 mmol/mol`

Example values for three different average glucose levels:

| Mean glucose | eHbA1c (%) | GMI (%) | eHbA1c (mmol/mol) | GMI (mmol/mol) |
|:--|:--|:--|:--|:--|
| 120 mg/dL  /  6.7 mmol/L | 5.8 | 6.2 | 40 | 44 |
| 154 mg/dL  /  8.6 mmol/L | 7.0 | 7.0 | 53 | 53 |
| 180 mg/dL  / 10.0 mmol/L | 7.9 | 7.6 | 63 | 60 |

#### Variability

Selects how variability of glucose is reported.

| Option | What it is | Example |
|:--|:--|:--|
| `Std Dev` | Standard deviation of glucose, in the selected glucose unit | `40 mg/dL` or `2.2 mmol/L` |
| `CV`      | Coefficient of Variation — standard deviation divided by mean glucose, expressed as a percent | `35 %` |

CV is reported as a percentage and is independent of the glucose unit.

### Tabs

The user can modify which icons are displayed in the tab bar at the bottom of the screen.

In the Settings screen, select Tabs. Drag any of the options up or down to your preferred configuration.

![tab customization](img/lf-tab-configuration.png){width=400}
{align="center"}


### Background Refresh

There are several options for keeping *LoopFollow* up to date. If you rely on *LoopFollow* Alarms or Live Activity, you must configure a Background Refresh setting.

For more information, see [Background Refresh](lf-features.md#background-refresh){: target="_blank" }.


### Import/Export

!!! tip "Short version"
    For a short step-by-step version, see the quick guide [Second Phone](../quick-guide/second-phone.md).

When setting up LoopFollow for another caregiver that will use some or all of the same configuration settings, you can export or scan a QR code to transfer settings between phones.

* Nightscout Site and token
* Dexcom Share
* Remote Configuration
* APNS credentials (APNS Key ID and Key)
* Alarms 


!!! important "QR Codes Contain Secret Information"
    Never share a QR code as a screenshot online or send it to someone that is not supposed to have access to your looper's information.
    
    In particular, only share a remote configuration QR code with a caregiver authorized and trained to send remote control commands to the looper's phone!
    
    If in doubt, you can revoke access to the APNS key at [https://developer.apple.com/account/resources/authkeys/list](https://developer.apple.com/account/resources/authkeys/list)


#### Export Settings

To export settings, select one of the options for

*  Export Nightscout Settings
*  Export Dexcom Share Settings
*  Export Remote Settings
*  Export APNS Settings
*  Export Alarm Settings

![Export settings](img/import-settings.png){width="300"}
{align="center"}

Export Nightscout Settings, Export Dexcom Share Settings, Export Remote Settings and Export APNS Settings will show a QR code directly that you can scan with the receiving phone.

> Export APNS Settings requires a valid APNS Key ID and APNS Key to be configured first. It transfers only the APNS credentials, so a caregiver setting up a second device can reuse the same key without re-entering it. Importing APNS settings overwrites the existing APNS Key ID and APNS Key on the receiving phone.

> An APN key only works for apps of the Apple Developer account (team) it belongs to. With *LoopFollow* 9.0 and newer:
>
> * An APNS settings export carries its team. A *LoopFollow* built with another Apple Developer account refuses it with "The APNS settings … belong to a LoopFollow built with another Apple Developer account".
> * When the looping app is built with another Apple Developer account than *LoopFollow*, Export Remote Settings also carries *LoopFollow*'s own key, so a phone with a *LoopFollow* from the same build gets it. That key never replaces a key the receiving phone already has.

Export Alarm Settings will let you select up to 5 alarms at a time to export. If you re-enter the export screen after a successful export, it will mark the exported alarms so that you can export more alarms if needed

![Alarm Export](img/alarms-export-first.png){width="300"}
![Alarm Export](img/alarms-export-second.png){width="300"}
{align="right"}

#### Import Settings

On the phone that will receive the settings from the QR code, choose the option:
"Scan QR Code to Import Settings"

The first time you import settings with LoopFollow, you will be required to give permission to use the camera. Once permission is granted, hold the importing phone to view the QR code presented by the exporting phone. 

When the QR code is accepted, you will see a screen indicating what type of settings is being imported. You will be warned that if you accept the import, your current settings will be overwritten.

> Note the QR code for alarms may be slow to import. Just move the phone closer and further away until the code is accepted.

![Import confirmation](img/lf-import-confirm.svg){width="600"}
{align=center}

### APN

You must create and enter Apple Push Notification (APN) credentials if you want to make use of several features offered by *LoopFollow*. If you choose not to use these features, no credentials are required.

Features which need APN:

* Live Activity
* Remote Control
* [LF Hub](../hub/lf-hub-overview.md){: target="_blank" } (on the phone that sets up the hub)

A phone that joined *LF Hub* with an invite gets the *Live Activity* and alarms through the key an admin shares, and its APN settings show *Shared by LF Hub*. Remote control still needs a key entered on that phone.

Details about creating APN credentials are found in the [Remote Control Overview](../remote/remote-control-overview.md#apple-push-notifications-system-apns){: target="_blank" }

### Live Activity

!!! tip "Short version"
    For a short step-by-step version, see the quick guide [Live Activity](../quick-guide/live-activity.md).

The Live Activity feature for *LoopFollow* has the following requirements or it will not update reliably and should not be used.

* **APN Credentials** must be entered, or, on a phone that joined [LF Hub](../hub/lf-hub-overview.md){: target="_blank" } with an invite, shared by the hub
* **Background Refresh** must be enabled
    * Caregivers use Silent Tune or a Bluetooth heartbeat to keep the app alive in the background, or [LF Hub](../hub/lf-hub-overview.md){: target="_blank" }, which keeps the Live Activity up to date while *LoopFollow* is closed
    * If background refresh is not working, the app notifies the user and they should assume Live Activity is also not refreshing
* **Live Activity** must be enabled

#### Live Activity Options

The Live Activity screen allows the following selections:

* Enable Live Activity (slider)
* Restart Live Activity (manual button if needed)
* Grid Slots for Live Activity
    * There are 4 slots available, plus 1 additional slot for the small widget (CarPlay / Watch Smart Stack)
    * The options are the same as are found in the [Information Display](#information-display)
    * Each option can only appear in one slot at a time
    * The default slots are: IOB (top left), COB (bottom left), Projected BG (top right), Empty (bottom right)

While an override or temp target is active, the Live Activity shows a row below the grid with its name or target value. When 2 hours or less remain, a live countdown is shown next to it; longer or indefinite overrides show just the name. The same row appears in the expanded Dynamic Island. Because of this row, the Override option is not offered for the 4 grid slots; it is still available for the small widget slot.

The following options are available for each grid slot:

| Option | Description |
|:--|:--|
| Empty | Leave the slot blank |
| Delta | Change in glucose since previous reading |
| Projected BG | Projected glucose value |
| Min/Max | Minimum and maximum values from the current OS-AID forecast |
| IOB | Insulin on Board |
| COB | Carbs on Board |
| Rec. Bolus | Recommended bolus from last loop |
| Autosens | Autosens value (*Trio* only) |
| TDD | Total Daily Dose in the last 24 hours (*Trio* only) |
| Basal | Current basal rate |
| Pump | Reservoir level |
| Pump Battery | Pump battery level |
| Battery | Phone battery level |
| Target | Correction range used by OS-AID |
| ISF | Insulin Sensitivity Factor |
| CR | Carbohydrate Ratio |
| SAGE | Sensor Age |
| CAGE | Cannula Age |
| IAGE | Insulin Age |
| Carbs today | Total grams of carbs since midnight |
| Override | Active override information (small widget slot only) |
| Profile | Named profile |

### Remote

Detailed instructions for configuring a phone for remote control are found on the [Remote Control Overview](../remote/remote-control-overview.md){: target="_blank" } page.

If you are configuring a second device and already have one device configured for remote control, be sure to review:

* [Export Remote Settings with QR Code](../remote/remote-control-overview.md#export-remote-settings-with-qr-code){: target="_blank" }
* [Import from QR Code](../remote/remote-control-overview.md#import-from-qr-code){: target="_blank" }


### Alarms

The Alarms settings allow you to control the behavior of all active alarms. Individual alarms are selected and configured with the [Alarms Feature](lf-features.md#alarms).

* One nice feature you may want to enable is the Volume Buttons Snooze Alarms option.

![overall alarm settings](img/lf-settings-alarms.svg){width="350"}
{align="center"}

### Calendar

The calendar entry used to update on the watch in real time, but with iOS 18, the update rate has been throttled. 
It is still useful for Carplay.

### Contact

The Contact image trick added with v2.2.8 currently works to provide real-time updates on an Apple Watch.

For more detailed instructions, see [Real-Time Watch Updates using Contact](lf-features.md#real-time-watch-updates-using-contact){: target="_blank" }

- - -

### Advanced Settings

A number of different options can be adjusted in this screen.

| Advanced Setting | Default | Description |
|:--|:-:|:--|
| Download Treatments | enabled | Treatments from Nightscout, if available, are downloaded and displayed |
| Graph Basal | enabled | Actual Basal Rates, if available, are downloaded and displayed |
| Graph Bolus | enabled | Manual and Automatic Bolus values, if available, are downloaded and displayed |
| Graph Carbs | enabled | Meal Entries, if available, are downloaded and displayed |
| Graph Other Treatments | enabled | Treatment notes, if available, are downloaded and displayed, including [CGM Sensor States](#cgm-sensor-states) |
| BG Update Delay | 10 sec | how many seconds *LoopFollow* waits before it fetches it from your data source<br>See [Update Delay Explained](#update-delay-explained)|
| Debug Log Level | enabled | Allows you to enable or disable debug logging<br>See [Debug Log Level](#debug-log-level) |

#### Update Delay Explained

The Update Delay is how many seconds *LoopFollow* waits, after a new reading is expected (about every 5 minutes), before it fetches it from your data source. *LoopFollow* is a follower, so a reading must first reach your source (*Nightscout* / *Dexcom Share*) before it can be pulled — this short buffer gives the value time to land before *LoopFollow* polls. The default is **10 seconds**, and the range is 1–30 seconds.

* Lowering it does not reliably make updates faster. If *LoopFollow* polls before the new value has arrived, it just re-reads the previous value and retries a few seconds later, which mainly adds extra polls (battery and network) without helping.
* When *Nightscout* is your source with [WebSocket](#websocket) enabled and the app in the foreground, new values are pushed to *LoopFollow* as soon as they arrive, so this delay is not applied. It only affects background polling.

#### Debug Log Level

The debug log option is enabled by default so that detailed information is available if you need to ask for help. The setting is found in the Advanced section and can be turned off if the logs seem too verbose.

- - -

## Logging

### View Log

LoopFollow logs activity to a file that can be viewed within the app, and can be shared if needed. Example ways to share are email, a Notes file or Facebook messenger.  The log can be filtered and searched. This will aid in troubleshooting and diagnostics. 

When you select View Log, you see the entire log but can also filter for particular types of activities.

If you want to modify whether Debug Log Level is enabled, go to [Settings, Advanced](#advanced-settings). But please read [Debug Log Level](#debug-log-level) before disabling this option.

### Share Logs

When you choose Share Logs, *LoopFollow* first asks you to describe the problem — what time it happened, what you did, and what you expected to happen that didn't. A short description makes it much easier for someone to help.

After you tap **Share**, the description is saved to a small notice file (with the current date, app version, and build identifier) and the iOS share sheet opens with that file together with today's and yesterday's log files. You can then send everything to the device or app of your choice. Leaving the description empty is allowed; the notice file simply records that no description was provided.

The log files are named `LoopFollow YYYY-MM-DD`.

*LoopFollow* (9.0 and newer) keeps only today's and yesterday's log files. Older files are removed when the day changes, and the log files are kept out of iCloud and device backups.

- - -

## Build Information

This section reports the `Version` you are using, indicates the `Latest Version`. In addition, it reports when this app will expire, when it was built and provides details of the branch name and commit identifier.

