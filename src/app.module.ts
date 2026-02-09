import {Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {APP_FILTER, APP_INTERCEPTOR} from '@nestjs/core';
import {AcceptLanguageResolver, I18nJsonLoader, I18nModule, QueryResolver} from 'nestjs-i18n';
import * as yaml from 'js-yaml';
import * as fs from 'fs';

import {AppController} from './app.controller';
import {AppService} from './app.service';
import {TransformInterceptor} from 'src/response/transform.interceptor';
import {KnexModule} from 'src/knex/knex.module';
import {MessageDictionaryService} from 'src/services/message-dictionary.service';
import {HttpExceptionFilter} from 'src/filters/http-exception.filter';

import {NotesModule} from 'src/modules/notes.module';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [() => {
                const config = yaml.load(fs.readFileSync('src/config/config.yml', 'utf8')) as Record<string, any>;
                console.log('Loaded Config:', config); // Debugging output
                return config;
            }],
        }),

        KnexModule.registerAsync({
            imports: [ConfigModule], // Remove ConfigService from imports
            useFactory: async (config: ConfigService) => {
                const dbConfig = config.get('app.db');
                console.log('Using DB Config:', dbConfig); // Debugging output

                if (!dbConfig) {
                    throw new Error('Database configuration is missing!');
                }

                return {
                    client: 'mysql2',
                    connection: {
                        host: dbConfig.host,
                        user: dbConfig.user,
                        password: dbConfig.password,
                        database: dbConfig.name,
                        timezone: '+00:00',
                    },
                };
            },
            inject: [ConfigService], // Keep ConfigService here
        }),

        I18nModule.forRoot({
            fallbackLanguage: 'en',
            fallbacks: {
                'en-*': 'en',
            },
            loader: I18nJsonLoader,
            loaderOptions: {
                path: 'src/i18n',
                watch: true,
            },
            resolvers: [
                {use: QueryResolver, options: ['lang']},
                AcceptLanguageResolver,
            ],
        }),
        NotesModule,
    ],
    controllers: [AppController],
    providers: [
        AppService,
        MessageDictionaryService,
        {provide: APP_INTERCEPTOR, useClass: TransformInterceptor},
        {provide: APP_FILTER, useClass: HttpExceptionFilter},
    ],
})
export class AppModule { }
