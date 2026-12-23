## Update from Version 8

You are on version 8. Version 9 has one new part, the notification service, which needs the LoopFollow App Group. You do steps 2 to 5 once.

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

### Step 3 – Open the new identifier

Go to the [Identifiers list](https://developer.apple.com/account/resources/identifiers/list){: target="_blank" } at Apple. Click **LoopFollow Notification Service**. Its Bundle ID ends in `.LoopFollowNotificationService`.

![the notification service identifier](../build/img/notification-service-identifier-edit.png){width="700"}
{align="center"}

### Step 4 – Add the LoopFollow App Group

* Scroll to **App Groups** and tick the box.
* Click **Configure** (or **Edit**) and select the **LoopFollow** group. Select only that one.
* Click **Continue**, **Save**, **Confirm**.

If the group was already selected, click **Cancel** and move on.

![the LoopFollow App Group selected](../build/img/notification-service-identifier-app-group-assignment.png){width="600"}
{align="center"}

### Step 5 – Run Create Certificates

Back on *GitHub* **Actions**, click **3. Create Certificates**, then **Run workflow** and the green button. Wait for the green check.

### Step 6 – Run Build LoopFollow

On *GitHub* **Actions**, click **4. Build LoopFollow**, then **Run workflow** and the green button. Wait for the green check.

![Build LoopFollow action](../build/img/action-04-build.svg){width="700"}
{align="center"}

### Step 7 – Install from *TestFlight*

Open *TestFlight* on the phone and tap **Update** next to *LoopFollow*.

- - -

## Good to know

* ***LoopFollow_Second* or *_Third*:** repeat all steps in each of those forks.
* **The build fails:** open the failed run on the **Actions** tab. The error names what is missing.

- - -

## Read more

* [Update to *LoopFollow* v9](../build/lf-browser-build.md#update-to-loopfollow-v9)
* [Add `App Group`](../build/lf-browser-build.md#add-app-group)
* [Build Errors](../build/lf-browser-build.md#build-errors)
