import express from 'express';
import { signJwt, verifyJwt } from '../utils/jwt';

const router = express.Router();

// Refresh JWT token
router.post('/auth/refresh', (req, res) => {
    const { refresh_token } = req.body;

    try {
        const payload = verifyJwt(refresh_token); // Verify the refresh token
        const new_access_token = signJwt({ id: payload.id }); // Create a new access token
        res.json({ access_token: new_access_token });
    } catch (e) {
        res.status(401).json({ message: 'Invalid or expired refresh token' });
    }
});

export default router;
