import { getJwtToken, verifyJwtToken } from "../utils/jwt.js";


const jwtExecutePath = [
    '/api/auth/login',
];

export const JwtToken = (req, res, next) => {
    if (jwtExecutePath.includes(req.path)) {
        return next();
    }

    checkToken(req, res, next);
};

const checkToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    try {
        if (!token) {
            return res.status(401).json({ message: 'Access token is missing' });
        }
        const payload = verifyJwtToken(token);
        if (!payload) {
            return res.status(401).json({ message: 'Invalid access token' });
        }

        req.headers['authorization'] = getJwtToken(payload);

        return next();
    } catch (error) {
        return res.status(401).json({ message: 'unauthorized access' });
    }
}