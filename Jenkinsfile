pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                sh 'cd backend && npm install'
            }
        }

        stage('Run Test') {
            steps {
                sh 'node backend/test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t parking-app -f docker/Dockerfile .'
            }
        }

        stage('Stop Old Container') {
            steps {
                sh 'docker stop parking-app-container || true'
                sh 'docker rm parking-app-container || true'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker run -d -p 4000:4000 --name parking-app-container parking-app'
            }
        }
    }
}