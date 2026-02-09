import { I18nService } from 'nestjs-i18n';
export declare class MessageDictionaryService {
    private readonly i18n;
    constructor(i18n: I18nService);
    getMessage(code: string, lang?: string): Promise<string>;
}
