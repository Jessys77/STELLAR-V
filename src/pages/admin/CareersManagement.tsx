import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit2 } from "lucide-react";

const mockCareers = [
  {
    id: "1",
    name: "Ingeniería en Sistemas",
    code: "ING-SIS",
    semesters: 8,
    students: 95,
    status: "active"
  },
  {
    id: "2",
    name: "Ingeniería Industrial",
    code: "ING-IND",
    semesters: 8,
    students: 87,
    status: "active"
  }
];

export function CareersManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestión de Carreras</h2>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Nueva Carrera
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Carreras Activas</CardTitle>
          <CardDescription>Programas académicos disponibles en el sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 px-4">Nombre</th>
                  <th className="text-left py-3 px-4">Código</th>
                  <th className="text-center py-3 px-4">Semestres</th>
                  <th className="text-center py-3 px-4">Estudiantes</th>
                  <th className="text-center py-3 px-4">Estado</th>
                  <th className="text-center py-3 px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {mockCareers.map(career => (
                  <tr key={career.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{career.name}</td>
                    <td className="py-3 px-4 text-gray-600">{career.code}</td>
                    <td className="py-3 px-4 text-center">{career.semesters}</td>
                    <td className="py-3 px-4 text-center">{career.students}</td>
                    <td className="py-3 px-4 text-center">
                      <Badge className="bg-green-100 text-green-800">Activa</Badge>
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
            Utiliza datos simulados. Para agregar nuevas carreras en producción, conecta una base de datos real.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

