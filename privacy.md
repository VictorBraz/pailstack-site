---
title: Pailstack privacy policy
---

# Pailstack privacy policy

Last updated: 2026-12-02

Pailstack is a desktop app for browsing AWS services and local AWS emulators such as LocalStack.

## Data we collect

None. Pailstack has no telemetry, analytics, crash reporting, ads or update checks. The developer receives no data from the app.

## Data stored on your computer

- **Connections**: name, endpoint, region, and either an AWS profile name or an access key. Access keys are encrypted with AES-256-GCM. On Windows the encryption key is protected with DPAPI for your Windows account.
- **Settings**: theme, window and column sizes, collapsed groups.
- **Message templates**: stored unencrypted. Do not save secrets in them.

This data stays in the app's data folder on your computer and is never uploaded. Uninstalling the Microsoft Store version deletes it.

Resource contents you open (messages, objects, logs, policies, secrets, payloads) are held in memory only while their view is open and are not written to disk, except files you choose to download.

## Network connections

Pailstack connects only to the endpoints you configure: AWS service endpoints for your connection's region, AWS STS and SSO for sign-in and connection tests, or a custom endpoint such as LocalStack. Your requests go directly from your computer to those endpoints and are governed by the provider's own privacy terms (for AWS: https://aws.amazon.com/privacy/).

## Contact

Questions about this policy: use the support contact on the Pailstack page in the Microsoft Store.
