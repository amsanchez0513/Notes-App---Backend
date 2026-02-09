import { get, isString } from 'lodash';
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import { MessageDictionaryService } from 'src/services/message-dictionary.service';
import { Response, Request } from 'express';
import { I18nService } from 'nestjs-i18n';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    private log: Logger = new Logger(HttpExceptionFilter.name);

    constructor(
        private readonly messageDictionaryService: MessageDictionaryService,
        private readonly i18nService: I18nService,
    ) {}

    async catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();
        const lang = request.headers['accept-language'];
        const status = exception.getStatus();
        const exception_response = exception.getResponse();
        const exception_code = isString(exception_response)
            ? exception_response
            : get(exception, 'message') || get(exception, 'code', 'UNKNOWN_ERROR');
        const error = isString(exception_response)
            ? exception_response
            : get(exception_response, 'error') || get(exception_response, 'code', 'UNKNOWN_ERROR');

        this.log.debug(exception);

        let message;
        try {
            // try to translate code based on passed lang
            message = await this.messageDictionaryService.getMessage(exception_code, lang);
        } catch (error) {
            // error was encountered fetching from translation, fallback to code passed
            if (get(exception, 'code.isAxiosError')) {
                const data = get(exception, 'code.response.data');

                this.log.error({ exception, data });

                message = get(data, 'error.message') || get(data, 'error') || data;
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
}
