pipeline {
    agent any

    stages {

        stage('Clone Code') {
            steps {
                git 'https://github.com/your-username/parking-system.git'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'node test.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t parking-app .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker run -d -p 4000:4000 parking-app'
            }
        }
    }
}