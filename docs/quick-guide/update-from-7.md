## Update from Version 6 or 7

You are on version 6 or 7. Since then the app got three new parts: the watch app, the watch complications and the notification service. Each needs the LoopFollow App Group. You do steps 2 to 6 once.

!!! info "You need"
    * Your *GitHub* account with your *LoopFollow* fork
    * The login for your Apple Developer account

- - -

## Steps

### Step 1 – Sync your fork

Open your *LoopFollow* fork on *GitHub*. On the **Code** tab click **Sync fork**, then **Update branch**.

![fork status on GitHub](../build/img/github-build-check-fork-status.svg){width="700"}
{align="center"}

### Step 2 – Run Add Identifiers

Open the **Actions** tab. Click **2. Add Identifiers**, then **Run workflow** and the green button. Wait for the green check.

![Add Identifiers action](../build/img/action-02-add-identifiers.svg){width="700"}
{align="center"}

### Step 3 – Open the first new identifier

Go to the [Identifiers list](https://developer.apple.com/account/resources/identifiers/list){: target="_blank" } at Apple. Three identifiers are new. Look at the end of the Bundle ID:

| Identifier | Bundle ID ends in |
|:--|:--|
| LoopFollow Watch App | `.watchkitapp` |
| LoopFollow Watch Complications | `.watchkitapp.widgets` |
| LoopFollow Notification Service | `.LoopFollowNotificationService` |

Click the first one.

![a watch identifier: the Bundle ID ends in .watchkitapp](../build/img/watch-identifier-edit.png){width="700"}
{align="center"}

### Step 4 – Add the LoopFollow App Group

* Scroll to **App Groups** and tick the box.
* Click **Configure** (or **Edit**) and select the **LoopFollow** group. Select only that one.
* Click **Continue**, **Save**, **Confirm**.

If the group was already selected, click **Cancel** and move on.

![the LoopFollow App Group selected for the watch identifier](../build/img/watch-identifier-app-group-assignment.png){width="600"}
{align="center"}

### Step 5 – Do the same for the other two

Click **All Identifiers** at the top left. Open the next identifier in the table and repeat step 4. Then the third.

The two watch identifiers are easy to mix up. `.watchkitapp` and `.watchkitapp.widgets` are two different ones, and both need the group.

### Step 6 – Run Create Certificates

Back on *GitHub* **Actions**, click **3. Create Certificates**, then **Run workflow** and the green button. Wait for the green check.

### Step 7 – Run Build LoopFollow

On *GitHub* **Actions**, click **4. Build LoopFollow**, then **Run workflow** and the green button. Wait for the green check.

![Build LoopFollow action](../build/img/action-04-build.svg){width="700"}
{align="center"}

### Step 8 – Install from *TestFlight*

Open *TestFlight* on the phone and tap **Update** next to *LoopFollow*.

- - -

## Good to know

* ***LoopFollow_Second* or *_Third*:** repeat all steps in each of those forks.
* **The build fails:** open the failed run on the **Actions** tab. The error names what is missing.

- - -

## Read more

* [Updating from version 6.x or 7.x straight to 9.0](../build/lf-browser-build.md#update-from-v6-or-v7)
* [Update to *LoopFollow* v8](../build/lf-browser-build.md#update-to-loopfollow-v8)
* [Update to *LoopFollow* v9](../build/lf-browser-build.md#update-to-loopfollow-v9)
* [Add `App Group`](../build/lf-browser-build.md#add-app-group)
* [Build Errors](../build/lf-browser-build.md#build-errors)
