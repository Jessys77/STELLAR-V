import "dotenv/config";
import cors from "cors";
import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { chatRouter } from "./routes/chat.js";
import { migrationRouter } from "./routes/migration.js";
import { academicRouter } from "./routes/academic.js";

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_ORIGIN.split(",").map((o) => o.trim()),
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));

app.get("/", (_req, res) => {
  res.json({
    name: "ESTELLAR API",
    hint: "Frontend UI → http://localhost:5173 | Esta API solo devuelve JSON.",
    endpoints: {
      "GET /api/health": "Estado",
      "POST /api/chat": "{ prompt, role, currentPath }",
      "POST /api/migration/analyze": "{ oldSchema, targetTables }",
      "GET /api/academic/cardex/:studentId": "Ej: usr-est",
      "GET /api/academic/teacher/:id": "Ej: usr-prof",
    },
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    env: process.env.NODE_ENV ?? "development",
    ai: process.env.GROQ_API_KEY ? "groq" : "mock",
  });
});

app.use("/api/chat", chatRouter);
app.use("/api/migration", migrationRouter);
app.use("/api/academic", academicRouter);

// Alias cortos para pruebas rápidas
app.get("/api/cardex/:studentId", (req, res) => {
  res.redirect(307, `/api/academic/cardex/${req.params.studentId}`);
});
app.get("/api/teacher/:id", (req, res) => {
  res.redirect(307, `/api/academic/teacher/${req.params.id}`);
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`✅ API corriendo en puerto ${PORT}`);
  console.log(`   CORS → ${CLIENT_ORIGIN}`);
  console.log(`   IA   → ${process.env.GROQ_API_KEY ? "Groq activo" : "modo mock (sin GROQ_API_KEY)"}`);
});
