node('built-in') {
    checkout scm

    def nodeHome = tool name: 'node26', type: 'nodejs'

    withEnv(["PATH+NODE=${nodeHome}/bin"]) {
        stage('Install') {
            println "Installing dependencies..."
            sh 'npm ci'
        }

        stage('Build') {
            println "Building..."
            sh 'npm run build'
        }

        stage('Test') {
            println "Running tests..."
            sh 'npm test'
            println "Publish results..."
            junit testResults: 'test-results.xml', allowEmptyResults: false
        }
    }
}
