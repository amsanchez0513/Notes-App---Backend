// tslint:disable: variable-name
import { Injectable, Inject, Logger } from '@nestjs/common';
import { KNEX_OPTIONS } from 'src/knex/constants';
import { KnexOptions } from 'src/knex/interfaces';
import knex, { Knex } from 'knex';
import { attachPaginate } from 'knex-paginate';

interface IKnexService {
    get_knex(): knex.Knex<any, unknown[]>;
}

@Injectable()
export class KnexService implements IKnexService {
    private readonly logger: Logger;
    private _knex_con: any;

    constructor(@Inject(KNEX_OPTIONS) private _knex_options: KnexOptions) {
        this.logger = new Logger('KnexService');
        this.logger.log(`Options: ${JSON.stringify(this._knex_options)}`);

        // Attach pagination once during initialization
        attachPaginate();
        this.logger.log('Pagination attached to Knex instance');
    }

    get_knex() {
        if (!this._knex_con) {
            this.logger.log('Initializing Knex connection...');
            this._knex_con = knex(this._knex_options);
            this.logger.log('Knex connection established');
        }

        return this._knex_con;
    }
}
