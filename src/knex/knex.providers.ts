import { KnexOptions } from 'src/knex/interfaces';

import { KNEX_OPTIONS } from 'src/knex/constants';

export function createKnexProviders(options: KnexOptions) {
    return [
        {
            provide: KNEX_OPTIONS,
            useValue: options,
        },
    ];
}
