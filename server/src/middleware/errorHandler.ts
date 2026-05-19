import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export function notFoundHandler(_req: Request, res: Response) {
  res.status(404).json({
    error: "Not Found",
    message: "Ruta no encontrada",
  });
}

/** Manejo centralizado 404 + 500 */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Validation Error",
      message: "Datos de entrada inválidos",
      details: err.flatten().fieldErrors,
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: err.code ?? "App Error",
      message: err.message,
    });
    return;
  }

  console.error(err);
  const message = err instanceof Error ? err.message : "Error desconocido";

  res.status(500).json({
    error: "Internal Server Error",
    message: process.env.NODE_ENV === "development" ? message : undefined,
  });
}
