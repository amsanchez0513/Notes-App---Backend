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
var NotesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotesService = void 0;
const common_1 = require("@nestjs/common");
const knex_service_1 = require("../knex/knex.service");
const response_codes_1 = require("../response/response-codes");
let NotesService = NotesService_1 = class NotesService {
    constructor(knexService) {
        this.knexService = knexService;
        this.log = new common_1.Logger(NotesService_1.name);
        this.notes_table = 'notes';
        this.knex = this.knexService.get_knex();
    }
    async get_notes(payload) {
        this.log.debug('Getting list of notes..');
        try {
            const query = this.knex(this.notes_table)
                .select();
            const result = await query.paginate({
                perPage: payload.per_page,
                currentPage: payload.page,
                isLengthAware: true,
            });
            return {
                ...result,
                message: response_codes_1.RESPONSE_CODES.FETCH_NOTES_SUCCESS,
            };
        }
        catch (error) {
            this.log.warn(error);
            if (error instanceof common_1.UnauthorizedException) {
                throw error;
            }
            throw new common_1.BadRequestException(response_codes_1.RESPONSE_CODES.FETCH_NOTES_FAILED);
        }
    }
    async add_note(data) {
        return await this.knex(this.notes_table)
            .insert(data);
    }
};
exports.NotesService = NotesService;
exports.NotesService = NotesService = NotesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [knex_service_1.KnexService])
], NotesService);
//# sourceMappingURL=notes.service.js.map