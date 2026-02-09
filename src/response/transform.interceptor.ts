import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { PaginatedData } from 'src/filters/paginated.data';
import { ResponseResult } from 'src/filters/response.result';
import { to_snake_case_keys } from 'src/helpers';

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<Text, ResponseResult> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<ResponseResult> {
        return next.handle().pipe(
            map((data: PaginatedData | [] | any) => {
                let respData: PaginatedData = {
                    ...data,
                    pagination: data ? data.pagination : null,
                    message: data ? data.message : null,
                };

                if (Array.isArray(data)) {
                    respData.data = data;
                }
                if (this.isPaginatedData(data)) {
                    respData = data;
                }

                let updated_data;
                if (respData.pagination) {
                    updated_data = to_snake_case_keys({
                        items: respData.data,
                        pagination: respData.pagination,
                        ...Object.keys(respData)
                            .filter(key => key !== 'data' && key !== 'pagination' && key !== 'message')
                            .reduce((acc, key) => {
                                acc[key] = respData[key];
                                return acc;
                            }, {})
                    });
                } else {
                    updated_data = respData.data;
                }

                return {
                    success: true,
                    code: 200,
                    message: respData.message,
                    data: updated_data
                };
            }));
    }

    private isPaginatedData(object: unknown): object is PaginatedData {
        return (
            object &&
            Object.prototype.hasOwnProperty.call(object, 'items') &&
            Object.prototype.hasOwnProperty.call(object, 'total')
        );
    }
}
