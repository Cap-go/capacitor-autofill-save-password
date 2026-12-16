# Capacitor Autofill Save Password Plugin: Native Password Manager Prompt

<a id="capgocapacitor-autofill-save-password"></a>

Show the native save password prompt after login in your Capacitor app, so credentials land in the user's password manager, such as iCloud Keychain or Google Password Manager. Users sign in faster next time with autofill.

`@capgo/capacitor-autofill-save-password` is a Capacitor plugin for iOS and Android, usable in Ionic and plain Capacitor apps.

<a href="https://capgo.app/?ref=plugin_autofill_save_password"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-autofill-save-password" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_autofill_save_password">➡️ Get started for free</a></h2>
  <p>14-day unlimited free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_autofill_save_password) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-autofill-save-password` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-autofill-save-password to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_autofill_save_password) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_autofill_save_password)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-autofill-save-password/main/assets/github-social-preview.png" alt="@capgo/capacitor-autofill-save-password for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Save prompt**: `promptDialog()` asks the OS to save the username and password.
- **Read back**: `readPassword()` lets the user pick a saved password for your app.
- **iOS**: uses AuthenticationServices. On iOS 26.2 and later the credential goes to the user's chosen credential provider through `ASCredentialDataManager`.
- **Android**: uses the AndroidX Credential Manager.
- **Platforms**: iOS and Android. Not available on web.

Prompt to display dialog for saving password to keychain from webview app

Fork of original plugin to work with Capacitor 7+

## Documentation

Read the full [Capacitor Autofill Save Password plugin documentation](https://capgo.app/docs/plugins/autofill-save-password/) on the Capgo docs, or start with the [Capacitor Autofill Save Password getting started guide](https://capgo.app/docs/plugins/autofill-save-password/getting-started/).

<a id="compatibility"></a>

## Capacitor version compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.\*.\* | v9.\*.\* | ✅ |
| v8.\*.\* | v8.\*.\* | On demand |
| v7.\*.\*       | v7.\*.\*                | On demand   |
| v6.\*.\*       | v6.\*.\*                | ❌          |
| v5.\*.\*       | v5.\*.\*                | ❌          |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

Upgrading an existing app from v8? Read [Migrating from v8 to v9](#migrating-from-v8-to-v9) before you run the install command, because v9 needs Capacitor 9 installed in the same step.

<a id="install"></a>

## Install the Capacitor Autofill Save Password plugin

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-autofill-save-password` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
npm install @capgo/capacitor-autofill-save-password
npx cap sync
```

<a id="prerequisite"></a>

## iOS associated domains setup
You must set up your app’s associated domains. To learn how to set up your app’s associated domains, see [Supporting Associated Domains](https://developer.apple.com/documentation/safariservices/supporting_associated_domains) in Apple Developer document.

Then add in your `App.entitlements`

```xml
	<key>com.apple.developer.associated-domains</key>
	<array>
		<string>webcredentials:YOURDOMAIN</string>
	</array>
```

To associate your domain to your app.

<a id="how-to-use"></a>

## Usage: save a password after login
```ts
import { Capacitor } from '@capacitor/core';
import { SavePassword } from '@capgo/capacitor-autofill-save-password';
    
login(username: string, password: string) {
    // your login logic here
        
        SavePassword.promptDialog({
            username: username,
            password: password,
        })
        .then(() => console.log('promptDialog success'))
        .catch((err) => console.error('promptDialog failure', err));
}
```


### Android

Add `apply plugin: 'com.google.gms.google-services'` beneath `apply plugin: 'com.android.application'` in `android/app/build.gradle`

this will allow the plugin to import the proper lib.

Then you need to make sure you did set properly your domain and did add google-services.json.

guide here https://developer.android.com/identity/sign-in/credential-manager

You need to have the file at this path `android/google-services.json` set, if you dont use firebase add empty json

then add your domain in `example-app/android/app/src/main/res/values/strings.xml`

with 
```xml
    <string name="asset_statements" translatable="false">
    [{
    \"include\": \"https://YOURDOMAIN/.well-known/assetlinks.json\"
    }]
    </string>
```

### iOS

On iOS 26.2 and later, `promptDialog` saves through [`ASCredentialDataManager`](https://developer.apple.com/documentation/authenticationservices/ascredentialdatamanager), which routes the save to whichever credential provider the user has chosen, iCloud Keychain or a third-party manager. Below 26.2 it falls back to `SecAddSharedWebCredential`, which Apple deprecated in 26.2 and which only ever writes to iCloud Keychain.

Either way the `url` option names the domain the credential is saved against, and it must be one of the `webcredentials:` associated domains you set up above.

Note the two paths differ in what they report back. `SecAddSharedWebCredential` surfaces a dismissed prompt as an error, so `promptDialog` rejects. `ASCredentialDataManager` only throws when the system rejects the update, Apple describe it as equivalent to submitting a password form, so the user's choice never reaches the app. On 26.2 and later, treat a resolved promise as "the system accepted the request", not as confirmation that the password was saved.

On 26.2 and later you can also pass `title` to control the name the credential is filed under. Without it the password manager falls back to the bare domain, so users see `app.example.com` rather than your product name. The old API has no equivalent, so `title` is ignored below 26.2.

## Migrating from v8 to v9

v9 of `@capgo/capacitor-autofill-save-password` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-autofill-save-password@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Related & complementary Capgo plugins

- [`@capgo/capacitor-native-biometric`](https://github.com/Cap-go/capacitor-native-biometric) ([docs](https://capgo.app/docs/plugins/native-biometric/)) — Native OS password-manager autofill save/read dialog (`promptDialog` / `readPassword`). Integrates with OS AutoFill password managers rather than app-private Keychain KV storage.
- [`@capgo/capacitor-secure-storage`](https://github.com/Cap-go/capacitor-secure-storage) ([docs](https://capgo.app/docs/plugins/secure-storage/)) — Use `capacitor-secure-storage` for app-private encrypted tokens/secrets, or `capacitor-autofill-save-password` to save/read credentials via the OS AutoFill password manager.

<!-- capgo-related-plugins:end -->

<a id="api"></a>

## Capacitor Autofill Save Password plugin API

<docgen-index>

* [`promptDialog(...)`](#promptdialog)
* [`readPassword()`](#readpassword)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### promptDialog(...)

```typescript
promptDialog(options: Options) => Promise<void>
```

Save a password to the keychain.

On iOS 26.2 and later, resolving means the system accepted the request,
not that the credential was stored. The save prompt belongs to the system
and the user's choice is not reported back, so do not treat a resolved
promise as confirmation. Below 26.2, and on Android, dismissing the prompt
rejects.

| Param         | Type                                        | Description                     |
| ------------- | ------------------------------------------- | ------------------------------- |
| **`options`** | <code><a href="#options">Options</a></code> | - The options for the password. |

--------------------


### readPassword()

```typescript
readPassword() => Promise<ReadPasswordResult>
```

Read a password from the keychain. Requires the developer to setup associated domain for the app for iOS.

**Returns:** <code>Promise&lt;<a href="#readpasswordresult">ReadPasswordResult</a>&gt;</code>

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version.

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

**Since:** 1.0.0

--------------------


### Interfaces


#### Options

| Prop           | Type                | Description                                                                                                                                         |
| -------------- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`username`** | <code>string</code> | The username to save.                                                                                                                               |
| **`password`** | <code>string</code> | The password to save.                                                                                                                               |
| **`url`**      | <code>string</code> | The url to save the password for. (For example: "console.capgo.app") iOS only.                                                                      |
| **`title`**    | <code>string</code> | The name the credential is filed under in the password manager. (For example: "Capgo"). Defaults to the domain from `url`. iOS 26.2 and later only. |


#### ReadPasswordResult

| Prop           | Type                | Description                   |
| -------------- | ------------------- | ----------------------------- |
| **`username`** | <code>string</code> | The username of the password. |
| **`password`** | <code>string</code> | The password of the password. |

</docgen-api>
