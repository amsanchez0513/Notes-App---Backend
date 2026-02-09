const Sequelize = require("sequelize");
const fs = require("fs");
const yaml = require("js-yaml");
const moment = require("moment");

const configPath = "/var/www/klika-backend/src/config/config.yml";
const config = yaml.load(fs.readFileSync(configPath, "utf8"));

const dbConfig = config.app.db;

const sequelize = new Sequelize(
    dbConfig.name,
    dbConfig.user,
    dbConfig.password,
    {
        host: dbConfig.host,
        dialect: dbConfig.dialect,
        timezone: dbConfig.timezone,
        typeCast: function (field, next) {
            if (field.type == "DATETIME") {
                return moment(field.string()).format("YYYY-MM-DD");
            }
            return next();
        },
    }
);

sequelize.authenticate()
    .then(() => {
        console.log("Connection has been established successfully.");
    })
    .catch((error) => {
        console.error("Unable to connect to the database: ", error);
    });

module.exports = sequelize;
