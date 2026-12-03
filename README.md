# Pailstack

A desktop app for browsing and managing AWS services, on AWS or on a local emulator such as [LocalStack](https://www.localstack.cloud/). Runs on Linux and macOS. Windows is coming via the Microsoft Store.

Website: https://victorbraz.github.io/pailstack-site/

## Download

| Platform | File |
|---|---|
| Linux (x86_64) | [Pailstack-linux-x86_64.AppImage](https://drive.usercontent.google.com/download?id=1f1WiiAAIxVYX-fJvPHMHstIQM2gb_0KE&export=download&confirm=t) |
| macOS, Apple Silicon (M1 and later) | [Pailstack-macOS-arm64.dmg](https://drive.usercontent.google.com/download?id=1hbVFCYXLbimoN20C07ELGR_9DgrMF88G&export=download&confirm=t) |
| macOS, Intel | [Pailstack-macOS-x64.dmg](https://drive.usercontent.google.com/download?id=1Lqa3Ty1UFkn7yuqglJxx96jmq70DltOA&export=download&confirm=t) |
| Windows | Coming soon via the Microsoft Store |

These links always point to the newest build.

## Install

**Linux**

```bash
chmod +x Pailstack-linux-x86_64.AppImage
./Pailstack-linux-x86_64.AppImage
```

**macOS**

1. Open the `.dmg` and drag Pailstack to Applications.
2. The app is not notarized, so the first open is blocked. Go to **System Settings > Privacy & Security** and click **Open Anyway**. Or run this in Terminal:

   ```bash
   xattr -cr /Applications/Pailstack.app
   ```

## Connect

Click **Add connection** (Ctrl+N), then pick one:

- **AWS profile**: uses the profiles in `~/.aws/config` and `~/.aws/credentials`, the same ones the AWS CLI uses. SSO profiles work after `aws sso login`. Pailstack stores only the profile name.
- **Access key**: enter a key ID and secret. They are stored encrypted on your computer.
- **LocalStack**: switch on **LocalStack**. The form fills in `http://localhost:4566` and the `test` credentials. Start LocalStack first:

  ```bash
  docker run --rm -p 4566:4566 localstack/localstack
  ```

Click **Test** to check the connection, then **Save**.

## What you can do

- **S3**: browse buckets, preview files, upload and download (drag and drop), copy presigned URLs.
- **SQS and SNS**: peek, send and delete messages, redrive dead-letter queues, publish to topics, subscribe queues.
- **DynamoDB**: scan and query tables and indexes, edit items as JSON.
- **CloudWatch**: search and live-tail logs, chart metrics, manage alarms.
- **And more**: Lambda, EventBridge and Scheduler, Step Functions, Secrets Manager, Parameter Store, CloudFormation, IAM, API Gateway, KMS, Kinesis, Firehose, SES, Route 53, EC2, ACM, and Tag Search.

Press **Ctrl+K** to jump to any connection or service.

On AWS, destructive actions (deleting a bucket, purging a queue) ask you to type the resource name to confirm.

## Your data

Connections and credentials stay on your computer. Pailstack has no account, no telemetry and no server of its own. It talks only to the AWS or LocalStack endpoints you configure. Details: [privacy policy](https://victorbraz.github.io/pailstack-site/privacy.html).

Data folder:

- Linux: `~/.local/share/Pailstack`
- macOS: `~/Library/Application Support/Pailstack`

## Help

Found a bug or have a request? [Open an issue](https://github.com/VictorBraz/pailstack-site/issues).
