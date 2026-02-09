import { Module, DynamicModule, Provider, Global } from '@nestjs/common';
import { KnexService } from 'src/knex/knex.service';
import { KNEX_OPTIONS } from 'src/knex/constants';
import {
    KnexOptions,
    KnexAsyncOptions,
    KnexOptionsFactory,
} from 'src/knex/interfaces';
import { createKnexProviders } from 'src/knex/knex.providers';

@Global()
@Module({
    providers: [ KnexService ],
    exports: [ KnexService ],
})
export class KnexModule {
    /**
     * Registers a configured Knex Module for import into the current module
     */
    public static register(options: KnexOptions): DynamicModule {
        return {
            module: KnexModule,
            providers: createKnexProviders(options),
        };
    }

    /**
     * Registers a configured Knex Module for import into the current module
     * using dynamic options (factory, etc)
     */
    public static registerAsync(options: KnexAsyncOptions): DynamicModule {
        return {
            module: KnexModule,
            providers: [ ...this.createProviders(options) ],
        };
    }

    private static createProviders(options: KnexAsyncOptions): Provider[] {
        if (options.useExisting || options.useFactory) {
            return [ this.createOptionsProvider(options) ];
        }

        return [
            this.createOptionsProvider(options),
            {
                provide: options.useClass,
                useClass: options.useClass,
            },
        ];
    }

    private static createOptionsProvider(options: KnexAsyncOptions): Provider {
        if (options.useFactory) {
            return {
                provide: KNEX_OPTIONS,
                useFactory: options.useFactory,
                inject: options.inject || [],
            };
        }

        // For useExisting...
        return {
            provide: KNEX_OPTIONS,
            useFactory: async (optionsFactory: KnexOptionsFactory) =>
                await optionsFactory.createKnexOptions(),
            inject: [ options.useExisting || options.useClass ],
        };
    }
}
