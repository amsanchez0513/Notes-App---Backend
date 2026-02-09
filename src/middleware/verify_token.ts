import { verifyJwt } from '../utils/jwt';

export function verifyToken(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'Authorization token missing' });

    try {
        const token = authHeader.split(' ')[1]; // Bearer token
        const payload = verifyJwt(token); // Verify the token
        req.user = payload; // Attach user info to request object
        next(); // Proceed to next middleware or route handler
    } catch {
        res.status(401).json({ message: 'Invalid or expired token' });
    }
}
