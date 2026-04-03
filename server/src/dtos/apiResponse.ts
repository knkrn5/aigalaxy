/* export class ApiResponse<T> {
  constructor(
    public statusCode: number,
    public success: boolean,
    public message: string,
    public data: T
  ) {}
} */

export class ApiResponse {
  constructor(
    public statusCode: number,
    public success: boolean,
    public message: string,
    public data: any
  ) {}
}
