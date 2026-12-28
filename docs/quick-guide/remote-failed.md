## A Remote Command Failed

Find the message you got and do what it says.

!!! warning "A rejected command was not enacted"
    No insulin was delivered and no carbs were recorded. Before sending again, look at the graph and remember that the looper may have treated in the meantime.

- - -

## Find your case

### A red message right away

The command never left for the looper's phone.

| Message | Fix |
|:--|:--|
| Authentication error / JWT error | APNS Key ID, APNS Key or Team ID is wrong. Paste the whole key again, including the `BEGIN` and `END` lines. The key must belong to the developer account that built *Loop* or *Trio*. |
| Bad request | APNS Environment does not match how *Loop* was installed: Production for *TestFlight*, Development for *Xcode*. |
| The device token is no longer active | *Loop* was rebuilt or moved. Open *Loop* on the looper's phone and wait for it to upload. |
| Too many requests | Wait a few minutes, then try again. |

### A gray dot or notification: "Password … has expired"

*Loop* only: the command reached *Loop* too late. The code is valid for about 30 to 60 seconds. On the looper's phone:

* Turn off **Low Power Mode** and charge it.
* Check that it has working internet.
* Make sure *Loop* is not swiped away. Open in the foreground is fastest.

Then send again. If the code has only a few seconds left, wait for the next one.

![gray dot message showing an expired one-time password](../remote/img/lf-lrc-error-otp-expired.png){width="500"}
{align="center"}

### It keeps expiring

* On both phones: iPhone **Settings → General → Date & Time → Set Automatically**.
* Restart the looper's phone.
* *Loop* builders can add the [Remote Window customization](../remote/remote-command-errors.md#remote-window-customization), which accepts commands for up to 12 minutes.

### "Command rejected: … you had not seen"

Insulin or carbs were added after you opened the screen. Go back to the graph, wait for it to refresh, decide again and send a new command if it is still needed.

### "Exceeds maximum" or "exceeds the maximum allowed"

The amount is above the limit in *Loop* or *Trio*. Send less, and set the guardrails under **Settings → Remote** at or below the looper app's limits.

### Nothing happens, or the remote option is gone

Go to **Settings → Remote**, scroll to **Debug / Info** and tap **Run diagnostics**. It warns when:

* the *Nightscout* profile was uploaded by a different app (*Loop* and *Trio* on one site overwrite each other),
* more than one phone uploads profiles (remove the app from spare phones),
* a profile is dated in the future (wrong clock on a phone).

*Trio*: also check that **Enable Remote Control** is still on in *Trio*.

![remote diagnostics](../remote/img/lf-lrc-diagnostics.png){width="250"}
{align="center"}

- - -

## Read more

* [Remote Command Errors](../remote/remote-command-errors.md)
* ["Password … has expired"](../remote/remote-command-errors.md#loop-password-expired)
* [*Loop*: Troubleshooting](../remote/remote-control-loop.md#troubleshooting)
* [*Trio*: Troubleshooting](../remote/remote-control-trio.md#troubleshooting)
* [Apple Push Notifications System (APNS)](../remote/remote-control-overview.md#apple-push-notifications-system-apns)
