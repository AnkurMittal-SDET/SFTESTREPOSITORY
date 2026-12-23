pipeline {
  agent any

  //tools { nodejs 'node20' }

  options { timeout(time: 20, unit: 'MINUTES') }

  triggers { pollSCM('H/5 * * * *') }   // checks GitHub every ~5 minutes

  environment {
    BASE_URL      = credentials('https://forms.test.sfa.digital/')
    TEST_USER     = credentials('ankurmittal14dec@gmail.com')
    TEST_PASSWORD = credentials('Jenkins')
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