# Security and privacy

The current web edition stores a character and progress locally under `migrantmania_save`. Anyone with access to that browser profile may be able to read the save. Choose a fictional name. Clearing site data removes local progress.

## Reporting a concern

Use **Security → Report a vulnerability** on GitHub if available. If private reporting is unavailable, open a public issue asking the maintainer for a private channel. Leave the details out of that issue. Never post credentials, private URLs, real save data or personal details.

In the private report, identify the affected version, platform, expected behavior, observed behavior and impact. Use a fictional save and redact screenshots. The default branch is the target for fixes.

## Maintainers

- Keep credentials, signing files and local configuration outside version control. The web game needs none of them.
- Use only the output of `npm run build` for static hosting. Review any new runtime dependency or external connection.
- If a credential is committed, revoke or rotate it at the provider immediately. Review access logs and affected releases, then coordinate repository cleanup with contributors. Removing a file alone leaves earlier commits intact.
- Check staged files, history, release archives and public metadata before publishing. Avoid including private support links or identifiers in commits.
