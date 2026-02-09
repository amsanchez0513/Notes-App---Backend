const moment = require('moment');
import * as fs from 'fs';
import * as yaml from 'js-yaml';

const configPath = '/var/www/klika-backend/src/config/config.yml';
const config = yaml.load(fs.readFileSync(configPath, 'utf8')) as any;

console.log('Loaded YAML Config:', config); // Debugging output

// Called from services
export const db_config = {
    client: 'mysql2',
    connection: {
        host: config.app.db.host, // Change from config.database to config.app.db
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
