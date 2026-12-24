# Security Policy

## Reporting

Do not publish API keys, tokens, personal information, or exploitable vulnerability details in public issues.

Use GitHub private vulnerability reporting if enabled. Otherwise, contact the repository maintainer privately through their GitHub profile. Include a concise impact summary and safe reproduction steps with secrets removed.

## API key safety

- Store Gemini credentials in local environment configuration.
- Do not commit `.env.local` or other populated secret files.
- Rotate credentials if they may have been exposed.
