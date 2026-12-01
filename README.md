# REST and SOAP Integration Lab

An academic Node.js project that exposes two styles of service interface.

- **REST** uses Express. List users with `GET /api/users` and create a user with `POST /api/users`. The list lives in memory and resets on restart.
- **SOAP** exposes `GetUser` and `CreateUser` using a WSDL. These operations return demonstration responses and use separate sample data.

## Run locally

```sh
npm ci
npm start
```

REST listens on port 3000. SOAP listens on port 3001. No database or credentials are needed.

```sh
curl http://localhost:3000/api/users
curl http://localhost:3001/wsdl?wsdl
```
