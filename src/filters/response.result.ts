export class ResponseResult {
    success: boolean;
    message: string;
    data: any;
    code: number;

    constructor(success: boolean, message: string, data: any, code: number) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.code = code;
    }
}
