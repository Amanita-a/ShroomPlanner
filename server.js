import * as db from './config/database.js';
import express from 'express';
import cors from 'cors';
import { SignJWT } from 'jose';
const app = express();
const port = Number(process.env.SERVER_PORT);


app.use(cors())
app.use(express.json())
app.use(
  express.urlencoded({
    extended: true,
  })
)

// Racine
app.get('/', (request, response) => {
  response.json({ info: 'Node.js, Express, and Postgres API' })
})
// ------

// CRUD
app.get('/users', db.getUsers)
app.get('/users/:id', db.getUserById)
app.post('/users', db.createUser)
app.put('/users/:id', db.updateUser)
app.put('/users/:id/password', db.updateUserPassword)
app.delete('/users/:id', db.deleteUser)
// ---------

// JWT
const secret = new TextEncoder().encode(process.env.JWT_SECRET);

const token = await new SignJWT({ sub: '12345', role: 'user' })
  .setProtectedHeader({ alg: 'HS256' })
  .setIssuedAt()
  .setExpirationTime('15m')
  .sign(secret);

console.log('Access Token:', token);



//-------------------

app.listen(port, () => {
  console.log(`App running on port ${port}.`)
})