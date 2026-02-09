"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const nestjs_i18n_1 = require("nestjs-i18n");
const yaml = require("js-yaml");
const fs = require("fs");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const transform_interceptor_1 = require("./response/transform.interceptor");
const knex_module_1 = require("./knex/knex.module");
const message_dictionary_service_1 = require("./services/message-dictionary.service");
const http_exception_filter_1 = require("./filters/http-exception.filter");
const notes_module_1 = require("./modules/notes.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [() => {
                        const config = yaml.load(fs.readFileSync('src/config/config.yml', 'utf8'));
                        console.log('Loaded Config:', config);
                        return config;
                    }],
            }),
            knex_module_1.KnexModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (config) => {
                    const dbConfig = config.get('app.db');
                    console.log('Using DB Config:', dbConfig);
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
                inject: [config_1.ConfigService],
            }),
            nestjs_i18n_1.I18nModule.forRoot({
                fallbackLanguage: 'en',
                fallbacks: {
                    'en-*': 'en',
                },
                loader: nestjs_i18n_1.I18nJsonLoader,
                loaderOptions: {
                    path: 'src/i18n',
                    watch: true,
                },
                resolvers: [
                    { use: nestjs_i18n_1.QueryResolver, options: ['lang'] },
                    nestjs_i18n_1.AcceptLanguageResolver,
                ],
            }),
            notes_module_1.NotesModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            message_dictionary_service_1.MessageDictionaryService,
            { provide: core_1.APP_INTERCEPTOR, useClass: transform_interceptor_1.TransformInterceptor },
            { provide: core_1.APP_FILTER, useClass: http_exception_filter_1.HttpExceptionFilter },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map