import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'default-secret'; // Ensure you use a real secret

// Sign JWT token
export function signJwt(payload: any, expiresIn = '15m') {
    return jwt.sign(payload, SECRET, { expiresIn });
}

// Verify JWT token
export function verifyJwt(token: string) {
    return jwt.verify(token, SECRET);
}
