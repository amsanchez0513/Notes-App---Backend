import { I18nService } from 'nestjs-i18n';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MessageDictionaryService {
    constructor(private readonly i18n: I18nService) {}
    public getMessage(code: string, lang: string = undefined): Promise<string> {
        return this.i18n.translate(code, { lang });
    }
}
