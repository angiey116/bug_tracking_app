# Bug Tracking Application

## Project Overview

This project is a web application that allows software testers
and developers to report, manage, and track software bugs.
The application helps users organize bug reports, assign
severity levels, update bug statuses, and monitor progress
through a statistics dashboard.

## Live Application

https://bug-tracking-app-704935567219.us-central1.run.app

## Features

- Submit bug reports with a title and description
- View and edit existing bug reports
- Delete bug reports
- Assign and update severity levels
- Update bug statuses
- Filter bugs by severity and status
- Search bugs by title or description
- Generate suggested severity levels
- View bug statistics through a dashboard
- Save bug reports using browser localStorage

## Technologies Used

- HTML
- CSS
- JavaScript
- Browser localStorage
- Node.js and npm
- Vitest
- Docker
- Nginx
- Git and GitHub
- GitHub Actions
- Google Cloud Run
- Google Artifact Registry
- Jira
- Confluence

## Project Structure

```text
bug_tracking_app/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   ├── script.test.js
│   ├── package.json
│   └── package-lock.json
├── Dockerfile
├── .gitignore
└── README.md
```

## Running the Application Locally

### Prerequisites

- Git
- A web browser
- Node.js and npm for automated testing
- Docker for containerized execution

### Installation

Clone the repository:

```bash
git clone https://github.com/angiey116/bug_tracking_app.git
```

Navigate to the project directory:

```bash
cd bug_tracking_app
```

Open frontend/index.html in a web browser to use
the application.

## Running with Docker

Build the Docker image from the project root:

```bash
docker build -t bug-tracking-app .
```

Run the Docker container:

```bash
docker run --rm -p 8080:8080 bug-tracking-app
```

Open the application in a browser:

http://localhost:8080

The Docker container uses Nginx to serve the application
on port 8080.

## Automated Testing

The project uses Vitest to perform automated tests
and verify application functionality.

To run the tests locally:

```bash
cd frontend
npm ci
npm test
```

The project contains 10 automated tests.
All 10 tests passed successfully in GitHub Actions.

## CI/CD Pipeline

The project uses GitHub Actions to automate testing,
building, and deployment.

The pipeline performs the following steps:

1. Checks out the GitHub repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Runs automated tests.
5. Builds the Docker image.
6. Authenticates with Google Cloud.
7. Configures Docker authentication.
8. Pushes the Docker image to Artifact Registry.
9. Deploys the application to Google Cloud Run.

Testing and building occur on the configured branches
and pull requests. Deployment occurs when changes are
pushed to the main branch after successful testing
and building.

## Cloud Deployment

The application is deployed using Google Cloud Run.

- Service name: bug-tracking-app
- Region: us-central1
- Container registry: Google Artifact Registry
- Deployment method: GitHub Actions

The automated deployment pipeline was successfully
tested after merging the CI/CD feature branch into main.

## Data Storage

Bug reports are stored using browser localStorage.
This allows users to retain their bug reports when
refreshing the application in the same browser.

The current version does not require an external
database or backend server. Bug reports are not
shared between different browsers or devices.

## Project Management

Jira was used to organize project tasks, user stories,
and sprint activities.

Confluence was used to document project planning,
development progress, and technical information.

GitHub was used for version control, feature branches,
commits, pull requests, and automated deployment.

## Future Improvements

- Add user authentication
- Implement a backend server and database
- Support multiple users
- Add bug assignment to individual developers
- Expand automated test coverage

## Project Status

The current version of the application has been
implemented, tested, containerized, and successfully
deployed to Google Cloud Run.