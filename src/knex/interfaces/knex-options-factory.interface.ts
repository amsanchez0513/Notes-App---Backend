import { KnexOptions } from 'src/knex/interfaces/knex-options.interface';

export interface KnexOptionsFactory {
    createKnexOptions(): Promise<KnexOptions> | KnexOptions;
}
