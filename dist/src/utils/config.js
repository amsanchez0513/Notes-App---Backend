"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db_config = void 0;
const moment = require('moment');
const fs = require("fs");
const yaml = require("js-yaml");
const configPath = '/var/www/klika-backend/src/config/config.yml';
const config = yaml.load(fs.readFileSync(configPath, 'utf8'));
console.log('Loaded YAML Config:', config);
exports.db_config = {
    client: 'mysql2',
    connection: {
        host: config.app.db.host,
        user: config.app.db.user,
        password: config.app.db.password,
        database: config.app.db.name,
        timezone: config.app.db.timezone || 'UTC',
        typeCast: function (field, next) {
            if (field.type == 'DATETIME') {
                return moment(field.string()).format('YYYY-MM-DD');
            }
            return next();
        }
    }
};
//# sourceMappingURL=config.js.map