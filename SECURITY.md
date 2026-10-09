# Security Policy

## Supported Versions

We actively maintain the latest release branch of the Invictus Warrior Taekwondo Academy project.

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0.0 | :x:                |

---

## Reporting a Vulnerability

The security of our users and student records is of paramount importance. If you discover a security vulnerability within this repository, please do **NOT** open a public issue.

Instead, please send an email directly to the project maintainers at:
**[invictuswarriortkd@gmail.com](mailto:invictuswarriortkd@gmail.com)**

Please include:
1. A summary of the vulnerability and its potential impact.
2. Step-by-step instructions or proof-of-concept to reproduce the behavior.
3. Relevant environment details.

You can expect an initial acknowledgement within **48 hours**. We will keep you updated as we work on a fix and coordinate a responsible disclosure schedule.

---

## Security Best Practices for Deployments

1. **Environment Variables & Secrets**:
   - Never commit `.env` files, database connection strings, or secret keys to version control.
   - Always use `.env.example` as a template and provide secrets via environment variables in your hosting provider (e.g., Render, Railway).
2. **Default Admin Credentials**:
   - Change the default administrator credentials (`admin` / `admin123`) immediately after deployment via the **Admin Control Panel -> Security / Settings** tab.
3. **Database Security (MongoDB Atlas)**:
   - Use IP Access Lists in MongoDB Atlas (e.g., restrict to your server's IP address or only allow necessary outgoing IPs).
   - Ensure the database user has the least privilege needed (readWrite on `invictus_warrior_academy`).
4. **File Uploads**:
   - The platform limits single uploads to 10MB. Ensure disk space is monitored if hosting on persistent servers.
