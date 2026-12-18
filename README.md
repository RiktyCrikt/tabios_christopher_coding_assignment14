# Assignment 14 - Portfolio Website

## Description

This project is a portfolio website showcasing the coursework, skills, resources, and developer setup I have developed throughout my web development program.

The website was built using Create React App, TypeScript, and the reusable React component library developed in previous assignments.

## Technologies Used

- React
- TypeScript
- CSS
- Styled Components
- Docker
- Nginx
- GitHub Actions

## Running the Application

### Prerequisites

- Docker Desktop installed and running.

### Step 1: Build the Docker Image

```bash
docker build -t assignment14 .
```

### Step 2: Run the Docker Container

```bash
docker run -d --name tabios_christopher_coding_assignment14 -p 127.0.0.1:5575:5575 assignment14
```

### Step 3: Access the Website

Open a web browser and navigate to:

http://localhost:5575

### Step 4: Stop and Remove the Container

```bash
docker stop tabios_christopher_coding_assignment14
docker rm tabios_christopher_coding_assignment14
```

## Docker Configuration

- Container name: `tabios_christopher_coding_assignment14`
- Working directory: `/tabios_christopher_final_site`
- Port: `5575`

Docker uses a multi-stage build to generate an optimized React production build and serve it using Nginx.

## CI/CD Process

GitHub Actions automates the continuous integration process whenever code is pushed to the main branch or a pull request is created.

The pipeline performs the following steps:

1. Checks out the repository.
2. Installs project dependencies.
3. Checks TypeScript for errors.
4. Runs automated tests.
5. Generates an optimized production build.

Docker provides a consistent and repeatable delivery process by packaging and serving the production application in a container. The container is built and deployed locally using the commands above.

## Author

Christopher Tabios