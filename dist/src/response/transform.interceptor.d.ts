import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { ResponseResult } from 'src/filters/response.result';
export declare class TransformInterceptor<T> implements NestInterceptor<Text, ResponseResult> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<ResponseResult>;
    private isPaginatedData;
}
