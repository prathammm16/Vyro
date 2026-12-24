# Vyro

Vyro is an AI-powered application scaffolded with Google AI Studio. This repository contains the source needed to run the project locally.

> **Project note:** The current repository documentation identifies Google AI Studio and a Gemini API key as the app's setup path. Review the implementation before relying on this project in production.

## Run locally

### Prerequisites

- Node.js
- npm

### Setup

1. Clone this repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a local `.env.local` file and add your Gemini API key:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

Use the local URL printed by the development server.

## Google AI Studio

The original project scaffold links to its Google AI Studio app:
https://ai.studio/apps/8c43fde5-33d5-46b5-956c-e378b0eb6833

## Configuration and security

- Keep `.env.local` private and out of version control.
- Never paste API keys into source files, screenshots, issues, or pull requests.
- If a key is exposed, revoke or rotate it through the provider.
- Review the provider's current API terms, quotas, and billing before deployment.

## Project status

This README documents the setup currently described by the repository. Add verified details about the app's features, architecture, tests, and deployment only after confirming them in the source code.

## Licence

See [LICENSE](LICENSE) for the licence covering original repository code and documentation. Third-party dependencies, assets, and services remain subject to their own terms.
