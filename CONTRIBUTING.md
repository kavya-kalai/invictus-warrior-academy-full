# Contributing to Invictus Warrior Taekwondo Academy

Thank you for your interest in contributing to the **Invictus Warrior Taekwondo Academy** project! We welcome contributions from developers, designers, and martial arts enthusiasts alike.

Please take a moment to review this document before submitting issues or pull requests.

---

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please treat all contributors and community members with respect and kindness.

---

## How Can I Contribute?

### 1. Reporting Bugs
If you encounter a bug or unexpected behavior:
1. Check the [Issues tab](https://github.com/kavya-kalai/invictus-warrior-academy-full/issues) to verify if the issue has already been reported.
2. If not, open a new issue using the **Bug Report** template.
3. Provide:
   - A clear and descriptive title.
   - Exact steps to reproduce the issue.
   - Expected vs. actual behavior.
   - Device, browser, and OS specifications.
   - Relevant screenshots or console error traces.

### 2. Suggesting Features
Have an idea to improve the academy portal, student dashboard, or administrative tools?
1. Open an issue using the **Feature Request** template.
2. Clearly describe the motivation and user benefit.
3. Include mockup sketches or UI references where applicable.

### 3. Submitting Pull Requests
We welcome pull requests for bug fixes, design polish, optimizations, and new features:
1. **Fork the repository** on GitHub.
2. **Clone your fork locally**:
   ```bash
   git clone https://github.com/<your-username>/invictus-warrior-academy-full.git
   cd invictus-warrior-academy-full
   ```
3. **Create a dedicated feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   # or for bug fixes:
   git checkout -b fix/issue-description
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Set up local environment**:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - (Optional) Provide your MongoDB Atlas URI for persistent cloud storage testing, or use the local in-memory fallback.
6. **Make your changes** following our coding standards.
7. **Verify your code**:
   ```bash
   npm run lint
   npm run build
   ```
8. **Commit your changes** with clear, descriptive commit messages:
   ```bash
   git commit -m "feat(portal): add student belt progress indicator"
   ```
9. **Push to your branch**:
   ```bash
   git push origin feature/your-feature-name
   ```
10. **Open a Pull Request** against the `main` branch of this repository.

---

## Branch Naming Guidelines

- `feature/<name>` - New capabilities or UI enhancements
- `fix/<name>` - Bug fixes and corrections
- `docs/<name>` - Documentation improvements
- `refactor/<name>` - Code restructuring without behavior changes
- `chore/<name>` - Maintenance, dependencies, or configuration updates

---

## Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` Adds a new feature
- `fix:` Solves a bug
- `docs:` Documentation changes only
- `style:` Formatting, missing semi-colons, whitespace
- `refactor:` Code refactoring without behavior modification
- `perf:` Performance improvements
- `test:` Adding or updating tests
- `chore:` Tooling, build config, or dependency updates

---

## Code Style & Standards

- **React / JSX**: Follow functional components with React Hooks (`useState`, `useEffect`).
- **Styling**: Ensure responsive design across mobile (320px+), tablet, and desktop viewports.
- **Backend API**: Keep Express routes well-documented and consistent with existing REST conventions in `server/server.js`.
- **Linter**: Ensure all code passes `npm run lint` cleanly without syntax or linting errors.

---

## Pull Request Checklist

Before submitting your PR, confirm:
- [ ] Code builds without errors (`npm run build`).
- [ ] Linter passes (`npm run lint`).
- [ ] No private keys, passwords, or `.env` files are committed.
- [ ] The PR description clearly explains the changes and references any related issue.
- [ ] Screenshots or recordings are included for visual UI modifications.

Thank you for helping make the Invictus Warrior Taekwondo Academy platform better! 🥋
