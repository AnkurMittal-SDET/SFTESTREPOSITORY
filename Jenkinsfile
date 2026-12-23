pipeline {
  agent any

  options { timeout(time: 20, unit: 'MINUTES') }

  triggers { pollSCM('H/5 * * * *') }

  environment {
    BASE_URL      = credentials('base-url')
    TEST_USER     = credentials('test-user')
    TEST_PASSWORD = credentials('test-password')
  }

  stages {
    stage('Install dependencies') {
      steps { bat 'npm ci' }
    }
    stage('Install browsers') {
      steps { bat 'npx playwright install chromium' }
    }
    stage('Run tests') {
      steps { bat 'npm run test:ci' }
    }
  }

  post {
    always {
      node('built-in') {
        junit allowEmptyResults: true, testResults: 'results/junit.xml'
        publishHTML(target: [
          reportDir: 'playwright-report',
          reportFiles: 'index.html',
          reportName: 'Playwright Report',
          keepAll: true,
          allowMissing: true,
          alwaysLinkToLastBuild: true
        ])
        archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
      }
    }
  }
}