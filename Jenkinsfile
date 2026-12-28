pipeline {
  agent any

  options { timeout(time: 20, unit: 'MINUTES') }

  stages {
    stage('Check environment') {
      steps {
        bat 'node --version'
        bat 'npm --version'
        bat 'dir'
      }
    }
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

    allure includeProperties: false, jdk: '',commandline: 'allure', results: [[path: 'allure-results']]

    archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
  }
}
}