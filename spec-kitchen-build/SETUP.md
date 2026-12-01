# Install SpecKit Companion with Spec Kitchen

This folder holds a custom build of the SpecKit Companion VS Code extension, plus these instructions. Follow them in order. Each step says how to check it worked.

## What this is

- `speckit-companion-0.42.0-kitchen.vsix` is SpecKit Companion 0.42.0 built from the owner's fork (github.com/dylanlane061/speckit-companion, commit `7c1804d`). It adds Spec Kitchen, an optional skin for the spec viewer, behind the setting `speckit.viewer.skin`. With that setting at `classic` (the default), the viewer looks exactly like the Marketplace version.
- It has the **same extension ID** as the Marketplace extension, `alfredoperez.speckit-companion`, and the same version number. Installing it replaces the existing SpecKit Companion in place. Settings carry over.
- The separate spec-kit extension (the `companion` extension installed with `specify`) is unchanged. Do not reinstall or modify it.

## Before you start

1. Check the file arrived intact. Its SHA-256 must be:

   ```
   b78c36fd432318dd33b4357ad5eda46c1a8752249f8c9f438fd9febc68da62c5
   ```

   - macOS or Linux: `shasum -a 256 speckit-companion-0.42.0-kitchen.vsix`
   - Windows PowerShell: `Get-FileHash speckit-companion-0.42.0-kitchen.vsix -Algorithm SHA256`

   If it differs, stop and tell the user.

2. Find out where VS Code runs the extension. If the user works through Remote-SSH, WSL or a dev container, run the install command from a terminal inside that remote session, or use the Extensions view of a window connected to it.

3. Note the currently installed version, so it can be restored:

   ```bash
   code --list-extensions --show-versions | grep -i speckit-companion
   ```

## Step 1: Install over the existing extension

```bash
code --install-extension speckit-companion-0.42.0-kitchen.vsix --force
```

If `code` is not on PATH, use the VS Code UI instead: Extensions view, then the `…` menu at its top, then **Install from VSIX…**, then pick the file.

Then reload VS Code (Command Palette: **Developer: Reload Window**).

**Check:** `code --list-extensions --show-versions | grep -i speckit-companion` prints `alfredoperez.speckit-companion@0.42.0`. The Command Palette offers **SpecKit: Toggle Kitchen Words**. That command exists only in this build.

## Step 2: Stop VS Code from replacing it

Because the ID matches the Marketplace extension, VS Code will auto-update it to the next upstream release and remove Spec Kitchen. Prevent that with one of these:

- **Preferred:** in the Extensions view, right-click **SpecKit Companion** and untick **Auto Update**. This affects only this extension.
- **Alternative:** if that option is missing or company policy controls updates, set this in the user `settings.json`. It turns off auto-update for every extension, so ask the user first:

  ```json
  "extensions.autoUpdate": false
  ```

**Check:** the extension's page in the Extensions view no longer shows auto-update as on.

## Step 3: Turn on Spec Kitchen

Add to the user `settings.json` (Command Palette: **Preferences: Open User Settings (JSON)**):

```json
"speckit.viewer.skin": "kitchen"
```

To apply it to one project only, put the same line in that project's `.vscode/settings.json` instead.

**Check:** open any spec in the SpecKit viewer.
- The page has a pale green tiled background.
- The left rail is a dark panel titled **The stove**, with pictures for **Recipe card**, **Meal plan** and **Prep list**.
- A **Kitchen words** switch sits at the foot of the rail.
- In the sidebar, the Specs pane is titled **Recipe Box**.

## Using it

- Flip between kitchen and classic with the **Kitchen words** switch on the viewer's rail, or **SpecKit: Toggle Kitchen Words** from the Command Palette. Off means `speckit.viewer.skin` is `classic`.
- The workflow, files and commands are unchanged; only the viewer's look and wording differ. Every kitchen word shows the plain Spec Kit term underneath it.
- Dark VS Code themes get a dark version automatically. With reduced motion turned on in the operating system, nothing animates.

## Undo

1. Uninstall SpecKit Companion: Extensions view, then **Uninstall**, or `code --uninstall-extension alfredoperez.speckit-companion`.
2. Install it again from the Marketplace: `code --install-extension alfredoperez.speckit-companion`.
3. Turn **Auto Update** back on for it, or remove `"extensions.autoUpdate": false` if you added it.

A leftover `"speckit.viewer.skin"` line does nothing in the Marketplace build; remove it if you like.

## Rebuilding from source

If you rebuild instead of using the provided file, for example after the fork pulls in upstream changes:

```bash
git clone https://github.com/dylanlane061/speckit-companion.git
cd speckit-companion
npx -y npm@11 ci     # npm 10 rejects this lockfile; npm 11 installs it cleanly
npx vsce package     # writes speckit-companion-<version>.vsix in the repo root
```

Then repeat Steps 1 to 3 with the new file.

## Do not

- Do not edit files under `.specify/` or `.claude/` in the user's projects for this. The skin is entirely inside the VS Code extension.
- Do not install the build from the upstream repository (alfredoperez/speckit-companion). It does not have Spec Kitchen.
