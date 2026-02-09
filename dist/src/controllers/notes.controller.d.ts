import { NotesService } from '../services/notes.service';
export declare class NotesController {
    private readonly notesService;
    private readonly log;
    constructor(notesService: NotesService);
    get_notes(req: any): Promise<any>;
    add_note(payload: any, req: any): Promise<string>;
}
