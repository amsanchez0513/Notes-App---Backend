"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.apply_template = apply_template;
function apply_template(template, data) {
    return template.replace(/{{(.*?)}}/g, (_, key) => data[key.trim()] || '');
}
//# sourceMappingURL=index.js.map