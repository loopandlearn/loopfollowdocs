## Remote Control

Send remote carbs, boluses and overrides to a *Loop* or *Trio* user. Do the steps in order.

!!! info "You need"
    * *LoopFollow* showing data from the looper's *Nightscout* site
    * The **paid Apple Developer account that built the looper's *Loop* or *Trio* app**
    * The looper's phone nearby

!!! note "Nightscout only delivers the data"
    Remote commands go straight from *LoopFollow* to the looper's phone as Apple push notifications (APNS). Commands through *Nightscout* Careportal were removed in *LoopFollow* 6.2.

- - -

## Part 1: Add the APNS key

### Step 1 – Create the key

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

Go to **Settings → APN** and fill in **APNS Key ID** and **APNS Key** (left screen).

![APN screen and remote credentials](../remote/img/lf-lrc-credentials.png){width="600"}
{align="center"}

- - -

## Part 2: Turn on remote control

=== "The looper uses Loop"

    **Step 5 – Select Loop Remote Control**

    Go to **Settings → Remote** and pick **Loop Remote Control**. Not listed? *LoopFollow* has not seen a *Loop* profile on the *Nightscout* site yet.

    ![remote type options when following Loop](../remote/img/lf-remote-options-loop.png){width="250"}
    {align="center"}

    **Step 6 – Enter the Team ID and scan the QR code**

    * **Developer Team ID**: the Apple Developer ID that built *Loop*.
    * **QR Code URL**: on the *Loop* phone open **Settings → Services → Nightscout → One-Time Password** and scan the code shown there.

    ![One-Time Password QR code on the Loop phone](../remote/img/qr-code-example.png){width="350"}
    {align="center"}

    **Step 7 – Set the guardrails**

    Set **Max Bolus** and **Max Carbs**. Keep them at or below the limits in *Loop* itself.

    ![guardrails](../remote/img/lf-lrc-guardrails.png){width="300"}
    {align="center"}

    **Step 8 – Send a test command**

    With the *Loop* phone next to you, open **Remote** and send a small carb entry. *Loop* 3.11.1 and newer answers with a notification. The entry shows on the graph within a few minutes.

    ![Loop remote control screen](../remote/img/lf-lrc.png){width="250"}
    {align="center"}

=== "The looper uses Trio"

    **Step 5 – Enable remote control in Trio**

    On the *Trio* phone go to **Settings → Features → Remote Control**, turn on **Enable Remote Control** and copy the **Shared Secret**. Needs *Trio* 0.6 or newer.

    ![Trio remote control settings](../remote/img/trio-enable-remote-control.png){width="250"}
    {align="center"}

    **Step 6 – Select Trio Remote Control**

    In *LoopFollow* go to **Settings → Remote** and pick **Trio Remote Control**. Not listed? *LoopFollow* has not seen a *Trio* profile on the *Nightscout* site yet.

    ![remote type options when following Trio](../remote/img/lf-remote-options-trio.png){width="250"}
    {align="center"}

    **Step 7 – Enter your name, the secret and guardrails**

    * **User**: your name.
    * **Shared Secret**: paste it from *Trio*.
    * **Guardrails**: keep them at or below the limits in *Trio* itself.

    ![Trio remote control settings in LoopFollow](../remote/img/lf-trc-meal-default.png){width="250"}
    {align="center"}

    **Step 8 – Send a test command**

    With the *Trio* phone next to you, open **Remote** and send a small carb entry. *Trio* answers with a notification. The entry shows on the graph within a few minutes.

    ![Trio remote control screen](../remote/img/lf-trc-active.png){width="250"}
    {align="center"}

!!! important "Keep the secrets secret"
    Never share the QR code, shared secret or APNS key. Anyone who has them can dose insulin.

- - -

## If it does not work

* Check **Debug / Info** at the bottom of **Settings → Remote**.
* The APNS key must come from the same developer account that built *Loop* or *Trio*.
* A gray dot on the graph means the looper's app rejected the command. Tap it for the reason.
* See [A Remote Command Failed](remote-failed.md).

- - -

## Read more

* [Remote Control Overview](../remote/remote-control-overview.md)
* [Create a new APNS key](../remote/remote-control-overview.md#new-apns)
* [Loop Remote Control](../remote/remote-control-loop.md)
* [Trio Remote Control](../remote/remote-control-trio.md)
