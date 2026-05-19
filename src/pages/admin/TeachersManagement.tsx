import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Edit2, Mail, Phone } from "lucide-react";

const mockTeachers = [
  {
    id: "usr-prof",
    name: "Dr. Carlos Mendoza",
    email: "profesor@estellar.edu",
    phone: "+1-555-0123",
    subjects: 3,
    status: "active"
  }
];

export function TeachersManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Gestión de Maestros</h2>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Nuevo Maestro
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Docente</CardTitle>
          <CardDescription>Maestros activos en el sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTeachers.map(teacher => (
              <div key={teacher.id} className="border rounded-lg p-4 hover:bg-gray-50 transition">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{teacher.name}</h3>
                    <div className="mt-2 space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        {teacher.phone}
                      </div>
                      <div>Asignaturas: {teacher.subjects}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-green-100 text-green-800">Activo</Badge>
                    <button className="p-1 hover:bg-blue-100 rounded">
                      <Edit2 className="w-4 h-4 text-blue-600" />
                    </button>
                    <button className="p-1 hover:bg-red-100 rounded">
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">
            Utiliza datos simulados. Para gestionar maestros en producción, conecta una base de datos real.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

