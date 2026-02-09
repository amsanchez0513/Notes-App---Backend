import { KnexOptions } from 'src/knex/interfaces';
import knex from 'knex';
interface IKnexService {
    get_knex(): knex.Knex<any, unknown[]>;
}
export declare class KnexService implements IKnexService {
    private _knex_options;
    private readonly logger;
    private _knex_con;
    constructor(_knex_options: KnexOptions);
    get_knex(): any;
}
export {};
