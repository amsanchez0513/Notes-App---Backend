import { KnexService } from 'src/knex/knex.service';
export declare class NotesService {
    protected readonly knexService: KnexService;
    private readonly log;
    private readonly notes_table;
    private readonly knex;
    constructor(knexService: KnexService);
    get_notes(payload: any): Promise<any>;
    add_note(data: any): Promise<any>;
}
