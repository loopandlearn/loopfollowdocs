## Add the App Group

*LoopFollow* has five parts that share data through an App Group. Each part has its own identifier at Apple, and all five need the group. You do this once per identifier.

!!! info "You need"
    * The login for the **Apple Developer account** the app is built with
    * Your **Team ID**, ten characters, for example `AB12CD34EF`. It is shown at the top right when you are signed in to Apple Developer.
    * A computer. The pages work poorly on a phone.

!!! note "When you need this page"
    The build stops with an error such as **doesn't support the group.com.TEAMID.LoopFollow App Group** or **identifier is not set up yet**. The error names the identifier it is about.

<div class="lfab-box" markdown>
<label class="lfab-label" for="lftid-input">Your Team ID</label>
<input class="lfab-input" type="text" id="lftid-input" maxlength="10" placeholder="AB12CD34EF" autocomplete="off" autocapitalize="characters" spellcheck="false">
<span class="lfab-msg" id="lftid-hint" style="margin-left:0">Type it once. The page then fills it in everywhere and the Copy buttons give you the exact text. It stays in your browser and is not sent or saved anywhere.</span>
</div>

- - -

## The identifiers that need the group

Look at the **Bundle ID**, not at the name. The names can differ, and start with **XC** if the app was built with *Xcode* before.

| Part of the app | Bundle ID | |
|:--|:--|:--|
| LoopFollow | <code class="lftid-copy">com.<span class="lftid">TEAMID</span>.LoopFollow</code> | |
| Live Activity Extension | <code class="lftid-copy">com.<span class="lftid">TEAMID</span>.LoopFollow.LoopFollowLAExtension</code> | |
| Watch App | <code class="lftid-copy">com.<span class="lftid">TEAMID</span>.LoopFollow.watchkitapp</code> | |
| Watch Complications | <code class="lftid-copy">com.<span class="lftid">TEAMID</span>.LoopFollow.watchkitapp.widgets</code> | often missing |
| Notification Service | <code class="lftid-copy">com.<span class="lftid">TEAMID</span>.LoopFollow.LoopFollowNotificationService</code> | often missing |

The last two are the newest and most often lack the group. Do the steps below for every identifier the error names.

- - -

## Part 1: Open the identifier

### Step 1 – Open the list of identifiers

Go to [Apple Developer → Identifiers](https://developer.apple.com/account/resources/identifiers/list){: target="_blank" } and sign in.

Check that the menu at the top right of the list says **App IDs**.

### Step 2 – Click the identifier

Find the row whose **Identifier** ends in, for example, `.LoopFollowNotificationService` and click it.

The page **Edit your App ID Configuration** opens. Check the **Bundle ID** on the right to make sure you are on the right identifier.

![the notification service identifier: the Bundle ID ends in .LoopFollowNotificationService](../build/img/notification-service-identifier-edit.png){width="700"}
{align="center"}

- - -

## Part 2: Add the group

### Step 3 – Tick App Groups

Scroll down the **Capabilities** list to the **App Groups** row. It is near the top; the list is in alphabetical order.

Tick the box on the left of the row. The **Configure** button then appears on the right.

If the box is already ticked, the button says **Edit** instead. Continue anyway, and check in step 5 that the right group is selected.

![the App Groups row of the notification service identifier](../build/img/notification-service-identifier-app-groups.png){width="700"}
{align="center"}

### Step 4 – Click Configure

Click **Configure** (or **Edit**). The **App Group Assignment** box opens.

The picture shows the whole order: **1** tick the box, **2** Configure, **3** select the group, **4** Continue, **5** Save. Steps 5 and 6 below cover the last three.

![five marked steps to add the LoopFollow App Group](../build/img/update-identifier-loopfollow-app-group.svg){width="700"}
{align="center"}

### Step 5 – Select the LoopFollow group

Tick the row whose identifier in the right column is exactly this, with your Team ID in place of TEAMID:

<code class="lftid-copy">group.com.<span class="lftid">TEAMID</span>.LoopFollow</code>

* Look at the right column, not at the name. The name on the left is often **not** "LoopFollow App Group". If the app was built with *Xcode*, the group is called something like `group com TEAMID LoopFollow`, as in the picture.
* Select **only** that row. Groups ending in `.LoopFollow.Second`, `.loopkit.LoopGroup` or `.trio.trio-app-group` belong to other apps.

![the LoopFollow App Group selected for the notification service identifier](../build/img/notification-service-identifier-app-group-assignment.png){width="600"}
{align="center"}

!!! warning "Is the group not in the list?"
    If no row has the group identifier above in the right column, the group was never created. Create it like this:

    1. Click **Cancel** in the App Group Assignment box.
    1. Open [Register an App Group](https://developer.apple.com/account/resources/identifiers/applicationGroup/add/){: target="_blank" }.
    1. **Description:** `LoopFollow App Group`
    1. **Identifier:** <code class="lftid-copy">group.com.<span class="lftid">TEAMID</span>.LoopFollow</code>, with your Team ID in place of TEAMID. A mistake here means the app cannot be built.
    1. Click **Continue**, then **Register**.
    1. Go back to [Identifiers](https://developer.apple.com/account/resources/identifiers/list){: target="_blank" }, open the identifier again and start over from step 3. The group is now in the list.

    If Apple says **An Application Group with Identifier … is not available**, the group already exists. It is then in the list under another name. Look once more in the right column.

    A newly created group is not on any identifier yet. Then **all five** in the table at the top need it, not only the ones the error named.

### Step 6 – Save

* Click **Continue** at the bottom right of the box.
* Click **Save** at the top right of the page.
* A warning **Modify App Capabilities** appears. Click **Confirm**.

The warning says existing profiles become invalid. That is expected; the build creates new ones.

If **Save** is gray, nothing was changed. The group was already selected, and you can move on.

- - -

## Part 3: The next identifier

### Step 7 – Repeat for the others

Click **All Identifiers** at the top left and do steps 2 to 6 for the next identifier, for example the one ending in `.watchkitapp.widgets`.

The two watch identifiers are easy to mix up. `.watchkitapp` and `.watchkitapp.widgets` are two different ones, and both need the group.

![a watch identifier: the Bundle ID ends in .watchkitapp](../build/img/watch-identifier-edit.png){width="700"}
{align="center"}

- - -

## Part 4: Build again

### Step 8 – Start the build again

* **Building with the script on a Mac:** run the script again. It renews the profiles itself.
* **Building in the browser on *GitHub*:** run **Create Certificates** and then **Build LoopFollow** on the Actions tab.

- - -

## If it does not work

* **The group is not in the list in step 5.** Follow the warning box under step 5.
* **The identifier is not in the list in step 2.** The build creates it. Run the script, or **Add Identifiers** on *GitHub*, once and look again.
* **The same error after you saved.** The error names the identifier that lacks the group. Open it again and check that the App Groups row says **Enabled App Groups (1)**.

- - -

## Read more

* [Add `App Group`](../build/lf-browser-build.md#add-app-group)
* [Create the LoopFollow Group](../build/lf-browser-build.md#create-the-loopfollow-group)
* [Update to *LoopFollow* v9](../build/lf-browser-build.md#update-to-loopfollow-v9)
* [Update to *LoopFollow* v8](../build/lf-browser-build.md#update-to-loopfollow-v8)
