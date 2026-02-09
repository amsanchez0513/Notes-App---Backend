"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jwt_1 = require("../utils/jwt");
const router = express_1.default.Router();
router.post('/auth/refresh', (req, res) => {
    const { refresh_token } = req.body;
    try {
        const payload = (0, jwt_1.verifyJwt)(refresh_token);
        const new_access_token = (0, jwt_1.signJwt)({ id: payload.id });
        res.json({ access_token: new_access_token });
    }
    catch (e) {
        res.status(401).json({ message: 'Invalid or expired refresh token' });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map