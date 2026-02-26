import jwt from 'jsonwebtoken';

export const getJwtToken = (payload) => {
    const jwtKey = checkJwtKey();
    return jwt.sign(payload, jwtKey);
}

export const verifyJwtToken = (token) => {
    const jwtKey = checkJwtKey();
    return jwt.verify(token, jwtKey);
}

const checkJwtKey = () => {
    const { JWT_SECRET_KEY } = process.env;

    if (!JWT_SECRET_KEY) {
        throw new Error('JWT secret key is missing in environment variables');
    }
    return JWT_SECRET_KEY;
}