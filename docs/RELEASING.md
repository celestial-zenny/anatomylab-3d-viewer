# Releasing the Android app

Releases are built by GitHub Actions (`.github/workflows/android-release.yml`). You don't need Android Studio or any disk space.

## Signing key (do this once)

Android only installs updates that are signed with the same key as the first version, so make one key, back it up, and keep using it.

You need `keytool`, which comes with Java. If you don't have Java, the quickest place with no installs is **GitHub Codespaces**, or **Google Cloud Shell** (shell.cloud.google.com), which both have `keytool` already.

### 1. Create the keystore

```bash
keytool -genkeypair -v -keystore anatomylab-release.jks -alias anatomylab -keyalg RSA -keysize 4096 -validity 10000
```

- It asks for a **keystore password**. Choose a long one and write it down.
- It asks for your name, organisation and so on. You can fill these in or press Enter; they are stored in the certificate.
- Recent `keytool` versions use the keystore password for the key too. If it asks for a separate **key password**, press Enter to reuse the same one.

### 2. Back it up

Save `anatomylab-release.jks` and the password somewhere safe that isn't this repository (a password manager is ideal). **If you lose either, you can't publish updates that install over the old app**; students would have to uninstall and lose their progress.

### 3. Turn the keystore into text

```bash
base64 -w0 anatomylab-release.jks > keystore.b64
```

On a Mac use `base64 -i anatomylab-release.jks -o keystore.b64`.

### 4. Add four repository secrets

On GitHub: **Settings > Secrets and variables > Actions > New repository secret**.

| Name | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | the whole contents of `keystore.b64` (one long line) |
| `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
| `ANDROID_KEY_ALIAS` | `anatomylab` (the `-alias` you used) |
| `ANDROID_KEY_PASSWORD` | the key password (the same as the keystore password unless you chose a different one) |

Or with the GitHub CLI, from the folder with the files:

```bash
gh secret set ANDROID_KEYSTORE_BASE64 -R celestial-zenny/anatomylab-3d-viewer < keystore.b64
```

```bash
gh secret set ANDROID_KEYSTORE_PASSWORD -R celestial-zenny/anatomylab-3d-viewer
```

```bash
gh secret set ANDROID_KEY_ALIAS -R celestial-zenny/anatomylab-3d-viewer --body anatomylab
```

```bash
gh secret set ANDROID_KEY_PASSWORD -R celestial-zenny/anatomylab-3d-viewer
```

(The two password commands ask you to type the value, so it never ends up in your shell history.)

### 5. Delete the temporary copies

Delete `keystore.b64`, and the `.jks` file if it's on a shared machine (after you've backed it up). Never commit either; `.gitignore` already blocks `*.jks`, `*.keystore` and `keystore.b64`.

## Publishing a version

Change the version number in `js/version.js` (for example `"1.0.0"` to `"1.0.1"`) and push it to `main`. You can do this on github.com: open the file, click the pencil icon, change the number and click **Commit changes**. (Pushing a tag such as `v1.0.1` also works.)

The workflow then:

1. copies the website, fonts, 3D models and three.js into the app, so it needs no network at all;
2. builds a release APK signed with your key, with version name `1.0.0` and version code `10000` (from `js/version.js`);
3. creates the GitHub Release **v1.0.0** with `AnatomyLab.apk`, `AnatomyLab-1.0.0.apk` and `SHA256SUMS.txt`.

The README's download link points at `releases/latest/download/AnatomyLab.apk`, so it always gets the newest release. Each new version must be higher (1.0.1, 1.1.0, ...). Pushing a version that is already released does nothing.

To try a build without publishing, open **Actions > Android app > Run workflow**. The APK is kept as a downloadable artifact for 7 days. Without the secrets it is unsigned and won't install.

## Changing the icon or splash screen

Edit `app/scripts/make-icons.mjs`, then run it from the `app` folder (`npm ci` first) with `node scripts/make-icons.mjs` and commit the PNGs it writes.

## Students need the releases to be public

GitHub only lets people who can see the repository download release files. While the repository is private, students will get a 404 from the download link. Either make this repository public (Settings > General > Danger Zone > Change visibility), or publish releases from a separate public repository.
