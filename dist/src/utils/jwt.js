"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signJwt = signJwt;
exports.verifyJwt = verifyJwt;
const jsonwebtoken_1 = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || 'default-secret';
function signJwt(payload, expiresIn = '15m') {
    return jsonwebtoken_1.default.sign(payload, SECRET, { expiresIn });
}
function verifyJwt(token) {
    return jsonwebtoken_1.default.verify(token, SECRET);
}
//# sourceMappingURL=jwt.js.map