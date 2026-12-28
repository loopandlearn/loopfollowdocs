## Live Activity

Show glucose on the Lock Screen, in the Dynamic Island, in CarPlay and in the watch Smart Stack.

!!! info "You need"
    * An APNS key from a paid Apple Developer account
    * A working Background Refresh type

- - -

## Steps

### Step 1 – Create the APNS key

Already entered a key under **Settings → APN**, for example for remote control? Go to step 5.

* Open [Apple Developer → Keys](https://developer.apple.com/account/resources/authkeys/list){: target="_blank" } and click **+**.
* Name it **Nightscout** and tick **Apple Push Notifications service (APNs)**.
* Click **Configure**, choose **Sandbox & Production**, then **Save**.
* Click **Continue**, then **Register**.

![creating and configuring an APNS key](../remote/img/key-apns.svg){width="700"}
{align="center"}

### Step 2 – Download the key file

Click **Download**. You get `AuthKey_AAAAAAAAAA.p8`. The 10 characters in the name are your **APNS Key ID**. Keep the file safe.

![download the APNS key](../remote/img/apns-download.png){width="700"}
{align="center"}

### Step 3 – Copy the key text

Open the `.p8` file in a text editor and copy **everything**, including the `BEGIN` and `END` lines.

![copy the whole key](../remote/img/apns-copy-key.png){width="700"}
{align="center"}

### Step 4 – Paste both into *LoopFollow*

Go to **Settings → APN** and fill in **APNS Key ID** and **APNS Key**.

### Step 5 – Set Background Refresh

Go to **Settings → Background Refresh** and tap **Background Refresh Type**.

* No spare Bluetooth device: pick **Silent Tune**.
* A RileyLink, a Dexcom transmitter or G7 sensor, or a DASH pod nearby: pick **RileyLink**, **Dexcom** or **Omnipod Dash**, then tap your device in the list.

![Background Refresh Type picker](../setup/img/lf-background-refresh-type.png){width="250"}
{align="center"}

### Step 6 – Turn it on

Go to **Settings → Live Activity** and turn on **Enable Live Activity**.

### Step 7 – Choose what it shows

Fill the 4 grid slots, for example IOB, COB and Projected BG. A fifth slot is for the small version in CarPlay and the watch Smart Stack.

### Step 8 – Stuck or missing?

Tap **Restart Live Activity** on the same screen. If it still does not update, Background Refresh is not working.

!!! note "No home screen widget"
    iOS does not refresh widgets reliably, so the Live Activity is used instead.

- - -

## Read more

* [Live Activity](../setup/lf-setup.md#live-activity)
* [APN](../setup/lf-setup.md#apn)
* [Create a new APNS key](../remote/remote-control-overview.md#new-apns)
* [FAQ: Does *LoopFollow* have a home screen widget?](../faqs/lf-faqs.md#widget)
* Quick guides: [Background Refresh](background.md), [LF Hub](hub.md), [Apple Watch](watch.md)
