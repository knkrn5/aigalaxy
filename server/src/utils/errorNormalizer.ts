import { ZodError } from "zod";
import { AppError } from "../dtos/appError.js";

export type NormalizedError = {
  name: string;
  message: string;
  statusCode: number;
  stack?: string;
  cause?: unknown;
  rawErr?: unknown;
};

export function normalizeError(err: unknown): NormalizedError {
  if (err instanceof AppError) {
    const normalized: NormalizedError = {
      name: err.name,
      message: err.message,
      statusCode: err.statusCode,
      cause: {
        ...(err.cause && typeof err.cause === "object" ? err.cause : {}),
        name: err.cause instanceof Error ? err.cause.name : "UnknownCause",
        message: err.cause instanceof Error ? err.cause.message : String(err.cause),
        stack: err.cause instanceof Error && typeof err.cause.stack === "string" ? err.cause.stack : undefined,
      },
      rawErr: {
        extraDetails: err.extraDetails,
      },
    };

    if (typeof err.stack === "string") {
      normalized.stack = err.stack;
    }

    return normalized;
  }

  if (err instanceof ZodError) {
    const errStr = err.issues
      .map((issue) => {
        const pathName = issue.path.length > 0 ? issue.path.join(".") : "request";
        return `${pathName}: ${issue.message}`;
      })
      .join("; ");

    const normalized: NormalizedError = {
      name: err.name,
      message: errStr || "Validation failed",
      statusCode: 400,
      cause: {
        issues: err.issues,
      },
    };

    if (typeof err.stack === "string") {
      normalized.stack = err.stack;
    }

    return normalized;
  }

  if (err instanceof Error) {
    const normalized: NormalizedError = {
      name: err.name,
      message: err.message,
      statusCode: 500,
    };

    if (typeof err.stack === "string") {
      normalized.stack = err.stack;
    }

    const cause = (err as Error & { cause?: unknown }).cause;
    if (cause !== undefined) {
      normalized.cause = {
        ...(cause && typeof cause === "object" ? cause : {}),
        name: cause instanceof Error ? cause.name : "UnknownCause",
        message: cause instanceof Error ? cause.message : String(cause),
        stack: cause instanceof Error && typeof cause.stack === "string" ? cause.stack : undefined,
      };
    }

    return normalized;
  }

  if (typeof err === "string") {
    return {
      name: "NonErrorThrow",
      message: err,
      statusCode: 500,
      rawErr: err,
    };
  }

  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    const normalized: NormalizedError = {
      name: typeof e.name === "string" ? e.name : "NonErrorObjectThrow",
      message: typeof e.message === "string" ? e.message : "Object thrown without message",
      statusCode: e.statusCode && typeof e.statusCode === "number" ? e.statusCode : 500,
      rawErr: e,
    };

    if (typeof e.stack === "string") {
      normalized.stack = e.stack;
    }

    if (e.cause !== undefined) {
      normalized.cause = e.cause;
    }

    return normalized;
  }

  return {
    name: "UnknownThrow",
    message: String(err),
    statusCode: 500,
    rawErr: err,
  };
}
