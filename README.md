<p align="center">
  <img src="assets/img/icon.svg" alt="Pailstack icon" width="112" height="112">
</p>

<h1 align="center">Pailstack</h1>

<p align="center">
  <b>Your AWS, in one window.</b><br>
  A fast desktop explorer for Amazon Web Services and LocalStack.
</p>

<p align="center">
  <a href="https://victorbraz.github.io/pailstack-site/#download"><b>Download</b></a> ·
  <a href="https://victorbraz.github.io/pailstack-site/">Website</a> ·
  <a href="https://victorbraz.github.io/pailstack-site/privacy.html">Privacy</a> ·
  <a href="https://github.com/VictorBraz/pailstack-site/issues">Report an issue</a>
</p>

<p align="center">
  <img src="assets/img/01-s3-details.webp" alt="Pailstack showing an S3 bucket with an object open in the details pane" width="880">
</p>

## Download

| Platform | File | |
| --- | --- | --- |
| 🐧 Linux, x86_64 | AppImage | [**Download**](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-linux-x86_64.AppImage) |
| 🍎 macOS, Apple Silicon (M1 and later) | `.dmg`, arm64 | [**Download**](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-arm64.dmg) |
| 🍎 macOS, Intel | `.dmg`, x64 | [**Download**](https://github.com/VictorBraz/pailstack-site/releases/latest/download/Pailstack-macOS-x64.dmg) |
| 🪟 Windows 10 and 11 | Microsoft Store | [**Get it**](https://apps.microsoft.com/detail/9NBXNM3ZXD3P) |

Every link always serves the newest build.

## What you can do

- **S3:** browse buckets, preview text, JSON and images, upload and download with a transfer queue, copy presigned URLs.
- **SQS:** peek messages without hiding them, send, delete, purge and redrive dead-letter queues.
- **DynamoDB:** scan and query tables.
- **Lambda and CloudWatch:** invoke functions, tail logs live, chart metrics, check alarms.
- **Secrets Manager and Parameter Store:** browse, reveal, edit.
- **And more:** SNS, EventBridge, Scheduler, SES, Kinesis, Firehose, Step Functions, CloudFormation, IAM, KMS, ACM, API Gateway, Route 53, EC2 and Tag Search.
- **Ctrl+K** jumps to any resource on the connection.

<table>
  <tr>
    <td><img src="assets/img/02-sqs-message.webp" alt="An SQS message open in Pailstack"></td>
    <td><img src="assets/img/04-cloudwatch.webp" alt="A CloudWatch metric chart in Pailstack"></td>
  </tr>
  <tr>
    <td align="center">Peek and inspect SQS messages</td>
    <td align="center">Chart CloudWatch metrics</td>
  </tr>
</table>

## Connect your way

- AWS access keys, stored encrypted on your computer.
- Named profiles from your AWS CLI configuration, including IAM Identity Center (SSO).
- LocalStack or any local emulator through a custom endpoint.

## Safe by design

- Destructive actions on real AWS accounts ask you to type the resource name first.
- No telemetry, analytics or ads. Pailstack talks only to the endpoints you configure. See the [privacy policy](https://victorbraz.github.io/pailstack-site/privacy.html).

## First run

Builds are unsigned, so the first launch needs one extra step.

**Linux**

```bash
chmod +x Pailstack-linux-x86_64.AppImage
./Pailstack-linux-x86_64.AppImage
```

**macOS:** open the `.dmg` and drag Pailstack to Applications. If the first open is blocked, go to System Settings > Privacy & Security and click **Open Anyway**, or run:

```bash
xattr -cr /Applications/Pailstack.app
```

---

<sub>Pailstack is an independent app, not affiliated with or endorsed by Amazon Web Services. AWS and related marks are trademarks of Amazon.com, Inc. or its affiliates. LocalStack is a trademark of LocalStack GmbH.</sub>
