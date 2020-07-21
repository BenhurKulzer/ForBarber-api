<h3 align="center">
  ForBarber - API Application
</h3>

<p align="center">The best way to schedule your service!</p>

## 💻 Getting started

### Requirements

- [Node.js](https://nodejs.org/en/)
- [Yarn](https://classic.yarnpkg.com/) or [npm](https://www.npmjs.com/)
- One instance of [PostgreSQL](https://www.postgresql.org/)

> Obs.: I recommend use docker

**Clone the project and access the folder**

```bash
$ git clone https://github.com/BenhurKulzer/ForBarber-api.git && cd ForBarber-api
```

**Follow the steps below**

```bash
# Install the dependencies
$ yarn

# Make a copy of '.env.example' to '.env'
$ cp .env.example .env

# Create the instance of postgreSQL using docker
$ docker run --name forbarber-postgres -e POSTGRES_USER=forbarber \
              -e POSTGRES_DB=forbarber -e POSTGRES_PASSWORD=docker \
              -p 5432:5432 -d postgres

# Create the instance of mongoDB using docker
$ docker run --name forbarber-mongodb -p 27017:27017 -d -t mongo

# Create the instance of redis using docker
$ docker run --name forbarber-redis -p 6379:6379 -d -t redis:alpine

# Make a copy of 'ormconfig.example.json' to 'ormconfig.json'
$ cp ormconfig.example.json ormconfig.json

# Once the services are running, run the migrations
$ yarn typeorm migration:run

# To finish, run the api service
$ yarn dev:server

# Well done, project is started!
```
