const scanner = require('sonarqube-scanner');

scanner({
    serverUrl: process.env.SONAR_HOST_URL || 'http://localhost:9000',
    token: process.env.SONAR_TOKEN || '',
    options: {
        'sonar.projectKey': 'shopshop-api',
        'sonar.sources': 'src',
        'sonar.tests': 'src,tests',
        'sonar.typescript.lcov.reportPaths': 'coverage/lcov.info',
        'sonar.sourceEncoding': 'UTF-8'
    }
}, () => process.exit());
