import {
    Injectable,
    Logger,
    UnauthorizedException,
    BadRequestException,
} from '@nestjs/common';

import {KnexService} from 'src/knex/knex.service';
import {RESPONSE_CODES} from 'src/response/response-codes';


@Injectable()
export class NotesService {
    private readonly log = new Logger(NotesService.name);
    private readonly notes_table = 'notes';
    private readonly knex;

    constructor(
        protected readonly knexService: KnexService
    ) {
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
                message: RESPONSE_CODES.FETCH_NOTES_SUCCESS,
            };
        } catch (error) {
            this.log.warn(error);

            if (error instanceof UnauthorizedException) {
                throw error;
            }

            throw new BadRequestException(RESPONSE_CODES.FETCH_NOTES_FAILED);
        }
    }

    // save notes
    async add_note(data): Promise<any> {
        return await this.knex(this.notes_table)
            .insert(data);
    }

}
