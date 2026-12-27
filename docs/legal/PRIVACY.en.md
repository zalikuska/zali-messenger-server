# PRIVACY POLICY
## and processing of personal data of Zali Messenger users

Version of November 17, 2026.

This is a translation for convenience. If it differs from the [Russian version](PRIVACY.md), the Russian version prevails.

---

## 1. GENERAL PROVISIONS

1.1. This Privacy Policy (the “Policy”) sets out how the personal data of Users
of the Zali Messenger Service is processed and what measures keep it secure.

1.2. The Policy is an integral part of the [Terms of Service](TERMS.en.md) (the
“Terms”). Terms are used with the meanings defined there.

1.3. The Policy applies to data processed by the official server
`msgs.zalikus.org`, the web client `msg.zalikus.org` and the official client
applications insofar as they interact with that server. It does not apply to
Third-party Servers and Add-ons, where data is processed by their owners and
Authors.

1.4. Using the Service means the User agrees to the Policy and to the conditions
for processing their personal data.

## 2. OPERATOR

2.1. The operator of personal data is **[OPERATOR NAME]** (the “Operator”, the
“Administration”).

2.2. Contact address for questions about personal data processing:
**[CONTACT EMAIL]**.

## 3. PRINCIPLES OF PROCESSING

3.1. The Operator processes personal data according to these principles:
- **minimization**: only the data needed for the Service to work is processed;
  no phone number, email address, passport data or location is requested at
  registration;
- **purpose limitation**: data is not used for advertising or profiling and is
  not sold to third parties;
- **no third-party trackers**: the Service uses no third-party analytics and no
  advertising identifiers;
- **end-to-end encryption**: the contents of Direct Messages are encrypted on
  Users' devices and are not accessible to the Operator.

## 4. DATA, PURPOSES AND GROUNDS FOR PROCESSING

4.1. The Operator processes the following categories of data:

| No. | Data category | Purpose | Ground | Retention |
|---|---|---|---|---|
| 1 | Username, password hash (bcrypt), registration date | Creating the Account and authentication | Performance of the Terms | Until the Account is deleted |
| 2 | Profile details the User provides voluntarily: display name, avatar, description, status, city, links, appearance, profile access settings; comments and autographs on the profile | Showing the profile to other Users | Performance of the Terms; User's consent (voluntary input) | Until changed or deleted by the User, but no longer than the Account exists |
| 3 | Encrypted Direct Messages and files | Storing and delivering messages | Performance of the Terms | Until the message or Account is deleted |
| 4 | Messages and files in Server channels (stored encrypted, see clause 4.3) | Storing and delivering messages | Performance of the Terms | Until the message, channel, Server or Account is deleted |
| 5 | Message metadata: sender, recipient or channel, time, size, reactions, integrity hash chain | Delivering messages, syncing, verifying history integrity | Performance of the Terms | For as long as the message is stored |
| 6 | Contacts, friends, friend requests, subscriptions, Server membership, roles, invites | Communication and community features | Performance of the Terms | Until deleted by the User or the Account is deleted |
| 7 | Device details: name, public keys, dates of approval and revocation, log of changes to the device list | End-to-end encryption, protecting the Account from unauthorized devices | Performance of the Terms | Until the Account is deleted |
| 8 | Encrypted backup of keys | Syncing keys between the User's devices | User's consent (the feature can be turned off) | Until the feature is turned off or the Account is deleted |
| 9 | Time of last activity and device type (computer / phone / browser) | Routing notifications | Operator's legitimate interest in the Service working | Until the Account is deleted |
| 10 | Firebase Cloud Messaging token (Android) or Web Push subscription address | Sending push notifications | User's consent (notification permission) | Until permission is withdrawn, the token is found invalid or the Account is deleted |
| 11 | Interface settings | Syncing settings between devices | Performance of the Terms | Until the Account is deleted |
| 12 | “Online” mark, game status | Showing status to friends and members of shared Servers; quiet notifications mode during games | User's consent (the feature can be turned off) | Only in memory for the duration of the connection; not written to the database |
| 13 | ZaliCoin balances, history of transfers, gifts and giveaway entries | Keeping track of ZaliCoin | Performance of the Terms | Until the Account is deleted or ZaliCoin is discontinued |
| 14 | Data saved by Add-ons in cloud storage (up to 1 MB per User) and a log of the Add-on Author's access to it | Running the Add-on; transparency of the Author's access | User's consent (permission at Add-on installation) | Until deleted by the User, or the Add-on or Account is deleted |
| 15 | Diagnostic reports: application version, platform, log of events and failed requests | Finding and fixing bugs | Operator's legitimate interest | 30 days |
| 16 | IP address | Protection against password guessing and mass registration; running the server infrastructure | Operator's legitimate interest | In memory for as long as limits apply; in web server technical logs until they are rotated |
| 17 | Irreversible fingerprints of the IP address and of the application installation identifier (the result of cryptographic hashing with the Operator's secret key; neither the address nor the identifier can be recovered from them) and their link to the Account | Protection against evading a block: detecting a new Account created or used from the device or network of an already restricted Account; detecting mass messaging | Operator's legitimate interest | 90 days from the last occurrence |

4.2. Push notifications contain only the sender's name and the text “New
message”. Message contents are not sent through notification services.

4.3. Messages in Server channels are transmitted and stored encrypted, but the
channel key is derived from the channel identifier. This encryption protects the
data from outsiders, but it is **not end-to-end**: the Operator can technically
access channel contents. End-to-end encryption applies only to Direct Messages.

4.4. Before sending a diagnostic report, the client application removes tokens,
passwords and keys from it. Message contents and attachments are not included in
the report.

4.5. Voice calls are established directly between participants with encryption
(WebRTC, DTLS-SRTP). If a direct connection is impossible, the encrypted media
stream is relayed through the Operator's relay. The Operator does not record
calls and has no access to their contents.

4.6. The game status is determined by the client application on the User's
device. When showing the status is turned off and quiet notifications during
games are turned on, the game name is sent to the server only for that mode and
is not shown to other Users.

4.7. The Operator does not upload the address book of the User's device.

## 5. OPERATIONS ON PERSONAL DATA

5.1. The Operator collects, records, organizes, stores, updates, uses,
transfers (in the cases set out in section 6), blocks, deletes and destroys
personal data using automated means.

5.2. The Operator does not make decisions that have legal consequences for the
User solely on the basis of automated data processing.

## 6. SHARING DATA WITH THIRD PARTIES

6.1. The Operator does not sell personal data and does not share it with third
parties for advertising or marketing.

6.2. Data may become available to:
- **other Users**: the Content the User sends them and public profile details;
- **Google LLC (Firebase Cloud Messaging)** and browser push service providers:
  the device token and the notification described in clause 4.2;
- the **hosting provider** on whose equipment the server runs: to the extent
  needed to provide hosting, with no right to use the data for its own
  purposes;
- **Add-on Authors**: within the permissions granted by the User; every access
  by an Author to the User's data is recorded in a log available to the User;
- **public authorities**: only on the basis of a lawful demand binding on the
  Operator and only the data the Operator actually holds. The contents of Direct
  Messages and calls are not accessible to the Operator and cannot be handed
  over.

## 7. CROSS-BORDER TRANSFER

7.1. The server is located in **[SERVER COUNTRY]**.

7.2. When push notifications are used, the device token and the notification are
sent to push service providers, whose servers may be outside the User's country
of residence, including in the United States.

## 8. DATA ON THE USER'S DEVICE

8.1. Encryption keys, decrypted message history, the file cache, settings and
session data are stored on the User's device in the application folder, and in
the web version in the browser's storage. The Operator has no access to this
data.

8.2. Cookies and browser local storage are used only to keep the session and
save settings; they are not used for advertising or tracking.

8.3. Removing the application or clearing site data deletes this data from the
device.

## 9. USER'S RIGHTS

9.1. The User may:
- obtain information about the processing of their personal data;
- require data to be corrected, blocked or deleted if it is incomplete,
  outdated, inaccurate or processed without lawful grounds;
- receive a copy of the data stored in connection with their Account;
- withdraw consent to the processing of data processed on the basis of consent;
- object to processing based on the Operator's legitimate interest;
- appeal the Operator's actions to the authority responsible for protecting data
  subjects' rights or to a court.

9.2. Using the Service itself, the User can change and delete profile details
and the avatar, delete their messages, leave Servers, revoke devices, turn off
key sync, game status and notifications, and delete Add-on data.

9.3. To delete an Account, the User sends a request with the username to the
address in clause 2.2. The Operator may ask for confirmation that the Account
belongs to the sender. The Account and related data are deleted within 30
calendar days of the request being confirmed.

9.4. Other User requests are handled within 30 calendar days of receipt.

9.5. Messages delivered to other Users are stored on their devices, and the
Operator cannot delete them.

## 10. SECURITY

10.1. The Operator takes the following measures to protect data:
- storing passwords only as cryptographic hashes;
- encrypting connections with TLS;
- end-to-end encryption of Direct Messages;
- limiting the rate of sign-in and registration attempts;
- digitally signing client application updates;
- publishing the source code, so that anyone can independently check how data is
  processed.

10.2. If data is stored in a server backup, it is removed from it when that
backup is overwritten.

10.3. If an incident leads to unauthorized access to Users' data, the Operator
notifies the affected Users in the Service and the competent authorities in the
manner and within the time required by applicable law.

## 11. MINORS

11.1. The Service is not intended for persons under 14. The Operator does not
knowingly process their data.

11.2. If the Operator learns that an Account was created by a person under that
age, the Account is deleted. This can be reported to the address in clause 2.2.

## 12. FINAL PROVISIONS

12.1. The Operator may change the Policy. A new version takes effect when it is
published, unless it states otherwise.

12.2. The Operator notifies Users of material changes in the Service. Changes
that worsen the User's position do not apply to previously collected data
without their consent.

12.3. The current version of the Policy is published at **[POLICY URL]** and in
the Service's source code repository.
