export class PaginatedData {
    data: any[];
    pagination: any;
    message: any;

    constructor(data: any[], pagination: any, message: string) {
        this.data = data;
        this.pagination = pagination;
        this.message = message;
    }
}
