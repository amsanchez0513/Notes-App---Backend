"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.to_snake_case_keys = to_snake_case_keys;
function to_snake_case_keys(data) {
    if (Array.isArray(data)) {
        return data.map(item => to_snake_case_keys(item));
    }
    else if (data !== null && data.constructor === Object) {
        return Object.keys(data).reduce((result, key) => {
            const snakeKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
            result[snakeKey] = to_snake_case_keys(data[key]);
            return result;
        }, {});
    }
    return data;
}
//# sourceMappingURL=index.js.map