import http from 'http';
import express from 'express';
import userRoutes from './service/user/user.routes.js';
import authRoutes from './service/auth/auth.routes.js';
import roleRoutes from './service/role/role.routes.js';
import { connectionDB } from './database.js';
import { JwtToken } from './middleware/jwt.js';


const app = express();



await connectionDB();
app.use(express.json());


const port = process.env.PORT;

app.use(JwtToken);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/role', roleRoutes);


const server = http.createServer(app);

server.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});