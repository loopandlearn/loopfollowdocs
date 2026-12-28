## Second Phone

Copy the settings from a phone that already works, using QR codes.

!!! important "QR codes contain secret information"
    Never post a screenshot of one. Share **Remote Settings** only with someone who should be able to send insulin commands.

- - -

## Steps

### Step 1 – Show the QR code on the first phone

Go to **Settings → Import/Export Settings** and tap **Export Nightscout Settings**.

![Export settings](../setup/img/import-settings.png){width="250"}
{align="center"}

### Step 2 – Scan it on the new phone

* New install: in the onboarding guide choose **Copy from another phone**.
* Otherwise: **Settings → Import/Export Settings → Scan QR Code to Import Settings**.
* Allow the camera and point it at the code.

![Choose a data source step](../setup/img/onboarding-data-source.png){width="250"}
{align="center"}

### Step 3 – Confirm the import

Check what is being imported and accept. It replaces the current settings of that type.

![Import confirmation](../setup/img/lf-import-confirm.svg){width="600"}
{align="center"}

### Step 4 – Copy the alarms

Tap **Export Alarm Settings**, select up to 5 alarms and scan. Repeat for the rest. If the code is slow to scan, move the phone closer and further away.

![Alarm Export](../setup/img/alarms-export-first.png){width="250"}
{align="center"}

### Step 5 – Only for remote control: copy the keys

* **Export APNS Settings**
* **Export Remote Settings**

Skip this step for someone who only watches and gets alarms.

### Step 6 – Set Background Refresh on the new phone

It is not copied.

Go to **Settings → Background Refresh** and tap **Background Refresh Type**.

* No spare Bluetooth device: pick **Silent Tune**.
* A RileyLink, a Dexcom transmitter or G7 sensor, or a DASH pod nearby: pick **RileyLink**, **Dexcom** or **Omnipod Dash**, then tap your device in the list.

- - -

## Read more

* [Import/Export](../setup/lf-setup.md#importexport)
* [Export Remote Settings with QR Code](../remote/remote-control-overview.md#export-remote-settings-with-qr-code)
* [Import from QR Code](../remote/remote-control-overview.md#import-from-qr-code)
* [LF Hub: invite a family member](../hub/lf-hub-onboarding.md#part-2-invite-a-family-member)
