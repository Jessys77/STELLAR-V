import { Router } from "express";
import { AppError } from "../middleware/errorHandler.js";
import { cardexByStudentId, teacherById } from "../data/mock.js";

export const academicRouter = Router();

/** GET /api/academic/cardex/:studentId */
academicRouter.get("/cardex/:studentId", (req, res, next) => {
  try {
    const { studentId } = req.params;
    const cardex = cardexByStudentId[studentId];

    if (!cardex) {
      throw new AppError(404, `Cardex no encontrado: ${studentId}`, "CARDEX_NOT_FOUND");
    }

    res.json(cardex);
  } catch (error) {
    next(error);
  }
});

/** GET /api/academic/teacher/:id */
academicRouter.get("/teacher/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const teacher = teacherById[id];

    if (!teacher) {
      throw new AppError(404, `Docente no encontrado: ${id}`, "TEACHER_NOT_FOUND");
    }

    res.json(teacher);
  } catch (error) {
    next(error);
  }
});
