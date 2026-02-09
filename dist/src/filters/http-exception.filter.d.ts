import { ArgumentsHost, ExceptionFilter, HttpException } from '@nestjs/common';
import { MessageDictionaryService } from 'src/services/message-dictionary.service';
import { I18nService } from 'nestjs-i18n';
export declare class HttpExceptionFilter implements ExceptionFilter {
    private readonly messageDictionaryService;
    private readonly i18nService;
    private log;
    constructor(messageDictionaryService: MessageDictionaryService, i18nService: I18nService);
    catch(exception: HttpException, host: ArgumentsHost): Promise<void>;
}
