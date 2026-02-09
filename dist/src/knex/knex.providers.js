"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createKnexProviders = createKnexProviders;
const constants_1 = require("./constants");
function createKnexProviders(options) {
    return [
        {
            provide: constants_1.KNEX_OPTIONS,
            useValue: options,
        },
    ];
}
//# sourceMappingURL=knex.providers.js.map