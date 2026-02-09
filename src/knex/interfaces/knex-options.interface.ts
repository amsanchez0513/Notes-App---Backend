// tslint:disable: no-empty-interface
export interface KnexOptions {
    client: string;
    connection: {
        user: string;
        password: string;
        host: string;
        database: string;
    }
}
