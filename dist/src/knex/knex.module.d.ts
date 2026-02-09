import { DynamicModule } from '@nestjs/common';
import { KnexOptions, KnexAsyncOptions } from 'src/knex/interfaces';
export declare class KnexModule {
    static register(options: KnexOptions): DynamicModule;
    static registerAsync(options: KnexAsyncOptions): DynamicModule;
    private static createProviders;
    private static createOptionsProvider;
}
