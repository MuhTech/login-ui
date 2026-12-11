# Security Policy

## Scope

This repository is currently a demonstration login UI. It is not approved for production authentication.

## Important limitations

- The login form currently calls the public Reqres demo API.
- The demo token is stored in browser `localStorage`.
- The dashboard checks token presence only; it does not verify token validity or permissions with a trusted server.

Do not enter real passwords, customer data, or production credentials into this prototype.

## Reporting

Please do not publish exploitable vulnerabilities, credentials, tokens, or personal data in public issues. Contact the repository owner privately through GitHub's repository security reporting feature when available.
