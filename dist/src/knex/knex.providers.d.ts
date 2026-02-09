import { KnexOptions } from 'src/knex/interfaces';
export declare function createKnexProviders(options: KnexOptions): {
    provide: string;
    useValue: KnexOptions;
}[];
