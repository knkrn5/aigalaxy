export type AppErrorCode = 'VALIDATION_ERROR' | 'DUPLICATE_EMAIL' | 'MODEL_NOT_FOUND' | 'AI_PROVIDER_ERROR';

export class AppError extends Error {
  statusCode: number;
  // code: AppErrorCode;
  isOperational: boolean;
  extraDetails?: Record<string, unknown>;
  override cause?: unknown;

  constructor(params: {
    statusCode: number;
    // code: AppErrorCode;
    message: string;
    cause?: unknown;
    extraDetails?: Record<string, unknown>;
    isOperational?: boolean;
  }) {
    super(params.message);
    this.name = 'AppError';
    this.statusCode = params.statusCode;
    // this.code = params.code;
    this.cause = params.cause;
    this.extraDetails = params.extraDetails ?? {};
    this.isOperational = params.isOperational ?? true;
  }
}
