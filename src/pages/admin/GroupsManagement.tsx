import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit2, Users } from "lucide-react";

const mockGroups = [
  {
    id: "1",
    name: "3A",
    subject: "Bases de Datos",
    teacher: "Dr. Carlos Mendoza",
    students: 32,
    semester: "2026-1"
  },
  {
    id: "2",
    name: "5B",
    subject: "Estructuras de Datos",
    teacher: "Dr. Carlos Mendoza",
    students: 28,
    semester: "2026-1"
  },
  {
    id: "3",
    name: "2C",
    subject: "Estadística Aplicada",
    teacher: "Dr. Carlos Mendoza",
    students: 35,
    semester: "2026-1"
  }
];

export function GroupsManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestión de Grupos</h2>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Nuevo Grupo
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Grupos Activos</CardTitle>
          <CardDescription>Secciones y horarios de clases</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 px-4">Grupo</th>
                  <th className="text-left py-3 px-4">Asignatura</th>
                  <th className="text-left py-3 px-4">Maestro</th>
                  <th className="text-center py-3 px-4">Estudiantes</th>
                  <th className="text-center py-3 px-4">Semestre</th>
                  <th className="text-center py-3 px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockGroups.map(group => (
                  <tr key={group.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{group.name}</td>
                    <td className="py-3 px-4">{group.subject}</td>
                    <td className="py-3 px-4 text-gray-600">{group.teacher}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Users className="w-4 h-4" />
                        {group.students}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge className="bg-blue-100 text-blue-800">{group.semester}</Badge>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1 hover:bg-blue-100 rounded">
                          <Edit2 className="w-4 h-4 text-blue-600" />
                        </button>
                        <button className="p-1 hover:bg-red-100 rounded">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            Utiliza datos simulados. Para gestionar grupos en producción, conecta una base de datos real.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

