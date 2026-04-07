pipeline {
    agent any

    stages {

        stage('Install Dependencies') {
            steps {
                echo 'Installing dependencies...'
                sh 'cd backend && npm install'
            }
        }

        stage('Run Tests') {
            steps {
                echo 'Running tests...'
                sh 'node backend/test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t parking-app -f docker/Dockerfile .'
            }
        }

        stage('Stop Old Container') {
            steps {
                echo 'Stopping old container if exists...'
                sh 'docker stop parking-app-container || true'
                sh 'docker rm parking-app-container || true'
            }
        }

        stage('Deploy Application') {
            steps {
                echo 'Deploying new container...'
                sh 'docker run -d -p 4000:4000 --name parking-app-container parking-app'
            }
        }
    }

    post {
        success {
            echo 'Pipeline executed successfully! Application deployed.'
        }
        failure {
            echo 'Pipeline failed! Please check logs.'
        }
    }
}