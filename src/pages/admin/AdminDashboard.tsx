import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, Users2, GraduationCap } from "lucide-react";

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Panel de Administración (IT)</h1>
        <p className="text-gray-500">Gestión del sistema STELLA</p>
      </div>

      {/* Estadísticas rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4" />
              Usuarios
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-gray-500">Total en sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Carreras
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-gray-500">Programas activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users2 className="w-4 h-4" />
              Maestros
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-gray-500">Activos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Estudiantes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-gray-500">Matriculados</p>
          </CardContent>
        </Card>
      </div>

      {/* Módulos de administración */}
      <Card>
        <CardHeader>
          <CardTitle>Módulos de Administración</CardTitle>
          <CardDescription>Accede a las diferentes secciones de gestión</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a href="/computacion/admin/carreras" className="block p-4 border rounded-lg hover:bg-gray-50 transition">
              <h3 className="font-semibold">📚 Carreras</h3>
              <p className="text-sm text-gray-600">Gestión de programas académicos</p>
            </a>
            <a href="/computacion/admin/maestros" className="block p-4 border rounded-lg hover:bg-gray-50 transition">
              <h3 className="font-semibold">👨‍🏫 Maestros</h3>
              <p className="text-sm text-gray-600">Administración del personal docente</p>
            </a>
            <a href="/computacion/admin/alumnos" className="block p-4 border rounded-lg hover:bg-gray-50 transition">
              <h3 className="font-semibold">👨‍🎓 Alumnos</h3>
              <p className="text-sm text-gray-600">Gestión de estudiantes y matrículas</p>
            </a>
            <a href="/computacion/admin/grupos" className="block p-4 border rounded-lg hover:bg-gray-50 transition">
              <h3 className="font-semibold">👥 Grupos</h3>
              <p className="text-sm text-gray-600">Configuración de secciones y horarios</p>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Status del sistema */}
      <Card>
        <CardHeader>
          <CardTitle>Estado del Sistema</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span>Base de Datos (Mock)</span>
            <Badge className="bg-green-100 text-green-800">Operativo</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Servidor API</span>
            <Badge className="bg-green-100 text-green-800">En línea</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Servicio de IA</span>
            <Badge className="bg-blue-100 text-blue-800">Disponible (Opcional)</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

