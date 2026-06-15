import express from 'express';

import cors from 'cors';
const app = express();
import userRoutes from './routes/userRoutes.js';


app.use(cors())
app.use(express.json())
app.use(
  express.urlencoded({
    extended: true,
  })
)

app.use('/users', userRoutes);


// // Racine
// app.get('/', (request, response) => {
//   response.json({ info: 'Node.js, Express, and Postgres API' })
// })
// // ------

export default app;