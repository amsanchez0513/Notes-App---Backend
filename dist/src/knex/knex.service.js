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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnexService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("./constants");
const knex_1 = require("knex");
const knex_paginate_1 = require("knex-paginate");
let KnexService = class KnexService {
    constructor(_knex_options) {
        this._knex_options = _knex_options;
        this.logger = new common_1.Logger('KnexService');
        this.logger.log(`Options: ${JSON.stringify(this._knex_options)}`);
        (0, knex_paginate_1.attachPaginate)();
        this.logger.log('Pagination attached to Knex instance');
    }
    get_knex() {
        if (!this._knex_con) {
            this.logger.log('Initializing Knex connection...');
            this._knex_con = (0, knex_1.default)(this._knex_options);
            this.logger.log('Knex connection established');
        }
        return this._knex_con;
    }
};
exports.KnexService = KnexService;
exports.KnexService = KnexService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(constants_1.KNEX_OPTIONS)),
    __metadata("design:paramtypes", [Object])
], KnexService);
//# sourceMappingURL=knex.service.js.map