"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransformInterceptor = void 0;
const common_1 = require("@nestjs/common");
const operators_1 = require("rxjs/operators");
const helpers_1 = require("../helpers");
let TransformInterceptor = class TransformInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.map)((data) => {
            let respData = {
                ...data,
                pagination: data ? data.pagination : null,
                message: data ? data.message : null,
            };
            if (Array.isArray(data)) {
                respData.data = data;
            }
            if (this.isPaginatedData(data)) {
                respData = data;
            }
            let updated_data;
            if (respData.pagination) {
                updated_data = (0, helpers_1.to_snake_case_keys)({
                    items: respData.data,
                    pagination: respData.pagination,
                    ...Object.keys(respData)
                        .filter(key => key !== 'data' && key !== 'pagination' && key !== 'message')
                        .reduce((acc, key) => {
                        acc[key] = respData[key];
                        return acc;
                    }, {})
                });
            }
            else {
                updated_data = respData.data;
            }
            return {
                success: true,
                code: 200,
                message: respData.message,
                data: updated_data
            };
        }));
    }
    isPaginatedData(object) {
        return (object &&
            Object.prototype.hasOwnProperty.call(object, 'items') &&
            Object.prototype.hasOwnProperty.call(object, 'total'));
    }
};
exports.TransformInterceptor = TransformInterceptor;
exports.TransformInterceptor = TransformInterceptor = __decorate([
    (0, common_1.Injectable)()
], TransformInterceptor);
//# sourceMappingURL=transform.interceptor.js.map