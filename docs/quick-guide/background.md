## Background Refresh

Pick a Background Refresh type so alarms keep working when the phone is locked.

!!! info "Why"
    iOS stops apps that sit in the background. Without this setting, alarms and the Live Activity stop updating when the phone is locked.

- - -

## Steps

### Step 1 – Open Background Refresh

Go to **Settings → Background Refresh** and tap **Background Refresh Type**.

![Background Refresh Type picker](../setup/img/lf-background-refresh-type.png){width="250"}
{align="center"}

### Step 2 – Pick a type

| Type | Choose it when |
|:--|:--|
| **Silent Tune** | You have no spare device. Simplest. Uses more battery, and another app that plays audio (a timer, a call) can interrupt it. |
| **RileyLink** | You have a RileyLink, OrangeLink or EmaLink nearby. |
| **Dexcom** | You have a Dexcom transmitter or G7 sensor nearby. A used one keeps working for months. |
| **Omnipod Dash** | A DASH pod is within Bluetooth range of this phone. |

### Step 3 – Connect the device

Bluetooth types only. *LoopFollow* scans and lists what it finds. Tap your device. Skip this step for Silent Tune.

![scanning for a heartbeat device](../setup/img/lf-background-refresh-scanning.png){width="250"}
{align="center"}

### Step 4 – Check that it is connected

The **Selected Device** card shows the name, status and signal strength. A Dexcom device disconnects and reconnects regularly. That is normal.

### Step 5 – Leave the app open in the background

Do not swipe *LoopFollow* away in the app switcher. That stops everything until you open it again.

- - -

## If you get "App inactive for X minutes"

* **Silent Tune:** another app took over audio, or *LoopFollow* was swiped away. Tap the notification to reopen it.
* **Bluetooth:** the device is out of range, Bluetooth is off, or the device battery is empty.
* Happens often? Switch to a Bluetooth type, or use [LF Hub](hub.md), which does the watching online.

- - -

## Read more

* [Background Refresh](../setup/lf-features.md#background-refresh)
* [Bluetooth Heartbeat](../setup/lf-features.md#bluetooth-heartbeat)
* [FAQ: "App inactive … Open to resume"](../faqs/lf-faqs.md#app-inactive-silent-tune)
* [FAQ: "App inactive … Verify Bluetooth connectivity"](../faqs/lf-faqs.md#app-inactive-bluetooth)
* Quick guides: [Alarms](alarms.md), [Live Activity](live-activity.md), [LF Hub](hub.md)
