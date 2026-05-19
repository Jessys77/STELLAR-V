import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { AuthGuard, RoleRouteGuard } from "@/components/guards/AuthGuard";
import { GuestGuard } from "@/components/guards/GuestGuard";
import { RoleGuard } from "@/components/guards/RoleGuard";
import { CardexView } from "@/components/cardex/CardexView";
import { TeacherMultiCareer } from "@/components/teacher/TeacherMultiCareer";
import { MigrationWizard } from "@/components/migration/MigrationWizard";
import { EstudianteDashboard } from "@/pages/estudiante/EstudianteDashboard";
import { PlaceholderPage } from "@/pages/estudiante/PlaceholderPage";
import { ProfesorDashboard } from "@/pages/profesor/ProfesorDashboard";
import { ProfesorPlaceholder } from "@/pages/profesor/ProfesorPlaceholder";
import { ComputacionDashboard } from "@/pages/computacion/ComputacionDashboard";
import { AdminDashboard } from "@/pages/admin/AdminDashboard";
import { CareersManagement } from "@/pages/admin/CareersManagement";
import { TeachersManagement } from "@/pages/admin/TeachersManagement";
import { GroupsManagement } from "@/pages/admin/GroupsManagement";
import { StudentsManagement } from "@/pages/admin/StudentsManagement";
import { AspiranteDashboard } from "@/pages/aspirante/AspiranteDashboard";
import { AspiranteDocumentos } from "@/pages/aspirante/AspiranteDocumentos";
import { LoginPage } from "@/pages/auth/LoginPage";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuthStore } from "@/store/useAuthStore";
import { roleBasePath } from "@/data/mock/navigation";

function HomeRedirect() {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }
  return <Navigate to={roleBasePath[user.role]} replace />;
}

export default function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeRedirect />} />

          <Route element={<GuestGuard />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          <Route element={<AuthGuard />}>
            <Route element={<AppLayout />}>
              <Route path="/estudiante" element={<RoleRouteGuard allowed="estudiante" />}>
                <Route element={<RoleGuard allowed="estudiante" />}>
                  <Route index element={<EstudianteDashboard />} />
                  <Route path="cardex" element={<CardexView />} />
                  <Route
                    path="calificaciones"
                    element={
                      <PlaceholderPage
                        title="Calificaciones"
                        description="Consulta calificaciones por periodo y materia."
                      />
                    }
                  />
                  <Route
                    path="horario"
                    element={
                      <PlaceholderPage
                        title="Horario"
                        description="Horario semanal actual y cambios de salon."
                      />
                    }
                  />
                  <Route
                    path="tramites"
                    element={
                      <PlaceholderPage
                        title="Trámites"
                        description="Solicitudes, constancias y seguimiento de trámites."
                      />
                    }
                  />
                  <Route
                    path="recursos"
                    element={
                      <PlaceholderPage
                        title="Recursos"
                        description="Biblioteca digital, tutoriales y material de apoyo."
                      />
                    }
                  />
                </Route>
              </Route>

              <Route path="/profesor" element={<RoleRouteGuard allowed="profesor" />}>
                <Route element={<RoleGuard allowed="profesor" />}>
                  <Route index element={<ProfesorDashboard />} />
                  <Route path="materias" element={<TeacherMultiCareer />} />
                  <Route
                    path="calificaciones"
                    element={
                      <ProfesorPlaceholder
                        title="Captura de calificaciones"
                        description="Registro por grupo y materia con validación."
                      />
                    }
                  />
                  <Route
                    path="agenda"
                    element={
                      <ProfesorPlaceholder
                        title="Agenda unificada"
                        description="Calendario multicarrera con código de colores."
                      />
                    }
                  />
                  <Route
                    path="reportes"
                    element={
                      <ProfesorPlaceholder
                        title="Reportes analíticos"
                        description="Comparativos de rendimiento entre grupos y periodos."
                      />
                    }
                  />
                </Route>
              </Route>

              <Route path="/computacion" element={<RoleRouteGuard allowed="computacion" />}>
                <Route element={<RoleGuard allowed="computacion" />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="migracion" element={<MigrationWizard />} />
                  <Route path="admin" element={<AdminDashboard />}>
                    <Route path="carreras" element={<CareersManagement />} />
                    <Route path="grupos" element={<GroupsManagement />} />
                    <Route path="maestros" element={<TeachersManagement />} />
                    <Route path="alumnos" element={<StudentsManagement />} />
                    <Route
                      path="usuarios"
                      element={
                        <PlaceholderPage
                          title="Gestión de usuarios"
                          description="Altas, bajas, roles y permisos del sistema."
                        />
                      }
                    />
                    <Route
                      path="monitoreo"
                      element={
                        <PlaceholderPage
                          title="Monitoreo de BD"
                          description="Métricas de rendimiento y alertas de infraestructura."
                        />
                      }
                    />
                    <Route
                      path="logs"
                      element={
                        <PlaceholderPage
                          title="Logs del sistema"
                          description="Auditoría, errores y eventos de seguridad."
                        />
                      }
                    />
                  </Route>
                </Route>
              </Route>

              <Route path="/aspirante" element={<RoleRouteGuard allowed="aspirante" />}>
                <Route element={<RoleGuard allowed="aspirante" />}>
                  <Route index element={<AspiranteDashboard />} />
                  <Route path="documentos" element={<AspiranteDocumentos />} />
                  <Route
                    path="estado"
                    element={
                      <PlaceholderPage
                        title="Estado de solicitud"
                        description="Seguimiento detallado de tu proceso de inscripción."
                      />
                    }
                  />
                  <Route
                    path="simulador"
                    element={
                      <PlaceholderPage
                        title="Simulador de requisitos"
                        description="Evalúa elegibilidad con asistencia de IA contextual."
                      />
                    }
                  />
                </Route>
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<HomeRedirect />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  );
}
