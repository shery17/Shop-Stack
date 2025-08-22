# Shop-Stack
Integrating new tech as I learn them to this shopping cart project.

## Technologies used
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL (pg), Adminer
- **Infrastructure**: Docker, Docker Compose, dotenv
- **Validation**: Zod
- **Developer Tools & Testing**: Jest, Supertest, Nodemon

### Installation/Running instructions

Prerequisites:
- Node.js and npm (comes with node)
- Docker Desktop and Docker compose

1. clone/download the repo, unzip and open it in VS code
2. Open the VS code terminal and run 'npm install' to install the dependencies
3. Start up Docker Desktop, then run the command 'docker compose up -d'

Database will be available at localhost:1234
Adminer UI at http://localhost:8080
System: PostgreSQL
Server: db
Username: app
Password: app
Database: shopstack

4. from VS code terminal, run 'npm run dev'

Node API and docker containers should be running.

You can take a look at server.js file for endpoints (mvc design yet to be implemented)
I also included jest script for testing.

To take down docker containers, run 'docker compose down -v'
