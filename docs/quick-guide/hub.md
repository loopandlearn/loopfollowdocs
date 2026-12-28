## LF Hub

Let an online service send alarms and the Live Activity, so *LoopFollow* does not have to stay awake.

!!! info "You need"
    * *LoopFollow* 9.0 or newer and iOS 26 or newer on every phone
    * A hub, hosted for you or one you run yourself, see [Get a Hub](../hub/lf-hub-get.md). You get an address and a setup token.
    * A phone where *LoopFollow* already shows data and has an APNS key under **Settings → APN**
    * All phones on a *LoopFollow* built with the same Apple Developer account

- - -

## Part 1: The first phone

### Step 1 – Open LF Hub

Go to **Menu → Settings → LF Hub**.

![the LF Hub page before the phone is connected](../hub/img/hub-settings-empty.png){width="250"}
{align="center"}

### Step 2 – Enter the address and setup token

* Under **Set Up as Owner**, enter the hub's address and the setup token. Tap **Continue**.
* Enter the name of the person you follow and a name for this phone. Tap **Connect**.

Keep the setup token to yourself. Family members join with an invite.

![the Set Up as Owner form](../hub/img/hub-owner-connect.png){width="250"}
{align="center"}

### Step 3 – Let the hub take over

Tap **Use LF Hub**. When iOS asks if *LoopFollow* may schedule alarms, tap **Allow**.

![the question to use LF Hub for Background Refresh](../hub/img/hub-use-hub-mode.png){width="250"}
{align="center"}

### Step 4 – Make every row green

Scroll to the **Ready** list. A row that is not done says what is missing, often with a button that fixes it.

![the Ready list with every row green](../hub/img/hub-ready-green.png){width="250"}
{align="center"}

### Step 5 – Test it

Tap **Send Test Alarm in 30 s** and lock the phone. The alarm should ring, even when the phone is silenced.

![the LF Hub test alarm on the locked phone](../hub/img/hub-test-alarm-locked.png){width="250"}
{align="center"}

- - -

## Part 2: The rest of the family

### Step 6 – Make an invite

On your phone tap **Invite Family Member**. Each invite works once, for 24 hours.

![the invite QR code](../hub/img/hub-invite.png){width="250"}
{align="center"}

### Step 7 – Join on the other phone

Go to **Settings → LF Hub → Join with Invite** and scan the code. Name the phone and allow notifications and alarms.

![joining with an invite](../hub/img/hub-join-invite.png){width="250"}
{align="center"}

!!! tip "Alarms"
    Alarms are still added and changed in the **Alarms** tab on each phone, as before. The hub does the checking and rings them. See [Alarms](alarms.md).

- - -

## Read more

* [What is LF Hub](../hub/lf-hub-overview.md)
* [Get a Hub](../hub/lf-hub-get.md)
* [Set Up and Invite](../hub/lf-hub-onboarding.md), every step
* [How LF Hub Works](../hub/lf-hub-how-it-works.md)
* [When Something Stops Working](../hub/lf-hub-how-it-works.md#when-something-stops-working)
