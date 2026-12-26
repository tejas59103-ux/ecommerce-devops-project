pipeline {
    agent any

    tools {
        nodejs 'node18'
    }

    options {
        skipDefaultCheckout(true)
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Backend Build') {
            steps {
                dir('backend') {
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }

        stage('Frontend Build') {
            steps {
                dir('frontend') {
                    sh 'npm ci'
                    sh 'npm run build'
                }
            }
        }
        stage('Docker Build') {
            steps {
                sh 'docker build -t ecommerce-backend:jenkins-$BUILD_NUMBER ./backend'
                sh 'docker build -t ecommerce-frontend:jenkins-$BUILD_NUMBER ./frontend'
            }
        }
    }
}
