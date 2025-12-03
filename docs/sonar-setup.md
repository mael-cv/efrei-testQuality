**SonarQube Local Setup & Analysis**

1. Start SonarQube and its DB (docker-compose already configured):

```powershell
docker-compose up -d sonardb sonarqube
```

2. Open SonarQube UI: `http://localhost:9000` (default admin/admin on first use)

3. Generate test coverage locally (the repo already uses `jest`):

```powershell
npm run test -- --coverage
```

4. Run Sonar analysis using the included runner:

Set environment variables if you have a token or custom URL. For local evaluation you can leave `SONAR_TOKEN` empty.

```powershell
# optional: export token and custom URL
#$env:SONAR_TOKEN = "<your-token>"
#$env:SONAR_HOST_URL = "http://localhost:9000"
npm run sonar
```

5. The runner uses `coverage/lcov.info`; after the analysis completes the project will appear in the SonarQube UI with issues, coverage and duplications.

Notes:
- If you prefer the `sonar-scanner` CLI, install it separately and run `npx sonar-scanner` — the `sonar-project.properties` file is already configured.
- CI integration: export `SONAR_TOKEN` as a secret in your CI and run `npm run sonar` after test/coverage steps.