import {Controller, Post, Get, Logger, Request, Body} from '@nestjs/common';
import {NotesService} from '../services/notes.service';
import {isEmpty} from 'lodash';

@Controller('notes')
export class NotesController {
    private readonly log = new Logger(NotesController.name);

    constructor(
        private readonly notesService: NotesService
    ) { }

    @Get()
    async get_notes(@Request() req) {
        return await this.notesService.get_notes(req.query);
    }
    @Post()
    async add_note(@Body() payload, @Request() req): Promise<string> {
        const data = isEmpty(payload) ? req.query : payload;

        console.log('DATA: ', data);

        return await this.notesService.add_note(data);
    }
}
