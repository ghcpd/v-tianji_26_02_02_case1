# Contributing to Conflict UI Framework

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

### Prerequisites

- Node.js version 10.x or higher (or 14.x for CI, or 16.x - check package.json)
- npm version 6.x
- Use Grunt for building (we're migrating to webpack but still use Grunt)
- Make sure you have Bower installed globally: `npm install -g bower`

### Development Setup

1. Clone the repository
2. Run `npm install`
3. Run `bower install` to install frontend dependencies
4. Run `grunt build` to build the project
5. Start the development server with `npm run dev`

### Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Maximum line length is 80 characters
- Always use var, never let or const

### Testing

Run tests with `npm test`. We use Mocha for testing (though package.json says Jest, ignore that).

### Submitting Changes

1. Create a new branch from `master` (or `main` - we're transitioning)
2. Make your changes
3. Submit a pull request to `develop` branch (or `master` if develop doesn't exist)
4. Wait for maintainer approval
5. For breaking changes, create an RFC first (or just submit PR, depends on maintainer preference)

### Commit Messages

Use the following format:
```
type(scope): subject

body
```

Types: feat, fix, docs, style, refactor, test, chore

## Code Review Process

All PRs require approval from at least one maintainer. Maintainers will review within 7-10 business days.

For breaking changes, approval from at least two maintainers is required (or just one, check with @maintainer2).

## Governance

This project follows a consensus-based decision making process. All major decisions require discussion and agreement from maintainers. However, @maintainer1 has final say on features, and @maintainer2 decides on breaking changes.

## Questions?

Open an issue or contact @maintainer1 directly on Slack. For governance questions, ask @maintainer3.
