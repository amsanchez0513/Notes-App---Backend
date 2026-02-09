"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var HttpExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const message_dictionary_service_1 = require("../services/message-dictionary.service");
const nestjs_i18n_1 = require("nestjs-i18n");
let HttpExceptionFilter = HttpExceptionFilter_1 = class HttpExceptionFilter {
    constructor(messageDictionaryService, i18nService) {
        this.messageDictionaryService = messageDictionaryService;
        this.i18nService = i18nService;
        this.log = new common_1.Logger(HttpExceptionFilter_1.name);
    }
    async catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const lang = request.headers['accept-language'];
        const status = exception.getStatus();
        const exception_response = exception.getResponse();
        const exception_code = (0, lodash_1.isString)(exception_response)
            ? exception_response
            : (0, lodash_1.get)(exception, 'message') || (0, lodash_1.get)(exception, 'code', 'UNKNOWN_ERROR');
        const error = (0, lodash_1.isString)(exception_response)
            ? exception_response
            : (0, lodash_1.get)(exception_response, 'error') || (0, lodash_1.get)(exception_response, 'code', 'UNKNOWN_ERROR');
        this.log.debug(exception);
        let message;
        try {
            message = await this.messageDictionaryService.getMessage(exception_code, lang);
        }
        catch (error) {
            if ((0, lodash_1.get)(exception, 'code.isAxiosError')) {
                const data = (0, lodash_1.get)(exception, 'code.response.data');
                this.log.error({ exception, data });
                message = (0, lodash_1.get)(data, 'error.message') || (0, lodash_1.get)(data, 'error') || data;
            }
            else {
                this.log.error(error);
                message = exception_code;
            }
        }
        response
            .status(status)
            .json({
            statusCode: status,
            message,
            error,
            path: request.url,
        });
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = HttpExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(common_1.HttpException),
    __metadata("design:paramtypes", [message_dictionary_service_1.MessageDictionaryService,
        nestjs_i18n_1.I18nService])
], HttpExceptionFilter);
//# sourceMappingURL=http-exception.filter.js.map