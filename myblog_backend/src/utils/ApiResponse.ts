import type { ApiResponse as ApiResponseType, paginationMeta } from "../types";

export class ApiResponse {
  static success<T>(
    data: T,
    message?: string,
    meta?: paginationMeta
  ): ApiResponseType<T> {
    return {
      success: true,
      data,
      ...(message && { message }),
      ...(meta && { meta }),
    };
  }
  static error(
    code: string,
    message: string,
    details: any
): ApiResponseType{
    return {
        success: false,
        error:{
            code,
            message,
            ...(details && {details}),
        },
    };
}
static paginated<T>(data: T[], meta: paginationMeta, message?: string): ApiResponseType<T[]>{
    return{
        success: true,
        data,
        ...(message && {message}),
        meta,
    };
}
}

