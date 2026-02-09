/* Dependencies */
import { ModuleMetadata, Type } from '@nestjs/common/interfaces';

/* Interfaces */
import { KnexOptions } from 'src/knex/interfaces/knex-options.interface';
import { KnexOptionsFactory } from 'src/knex/interfaces/knex-options-factory.interface';

export interface KnexAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
    inject?: any[];
    useExisting?: Type<KnexOptionsFactory>;
    useClass?: Type<KnexOptionsFactory>;
    useFactory?: (...args: any[]) => Promise<KnexOptions> | KnexOptions;
}
