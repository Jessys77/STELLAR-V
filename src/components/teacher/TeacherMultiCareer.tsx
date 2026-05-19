import { BarChart } from "@tremor/react";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { PageHeader } from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { mockCareers, mockGroupPerformance, mockTeacherGroups } from "@/data/mock/teacher";
import { useAppStore } from "@/store/useAppStore";

const weekDays = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const scheduleSlots = [
  { day: 0, hour: "08:00", careerId: "career-isc", label: "BD 3A" },
  { day: 1, hour: "10:00", careerId: "career-ind", label: "Est 2C" },
  { day: 2, hour: "12:00", careerId: "career-isc", label: "ED 5B" },
  { day: 3, hour: "16:00", careerId: "career-adm", label: "Fin 4A" },
  { day: 4, hour: "09:00", careerId: "career-isc", label: "Asesoría" },
];

export function TeacherMultiCareer() {
  const { selectedCareerId, setSelectedCareerId } = useAppStore();

  const filteredGroups = useMemo(
    () =>
      selectedCareerId
        ? mockTeacherGroups.filter((g) => g.careerId === selectedCareerId)
        : mockTeacherGroups,
    [selectedCareerId],
  );

  const selectedCareer = mockCareers.find((c) => c.id === selectedCareerId);

  return (
    <motion.div className="space-y-6" layout>
      <PageHeader
        title="Materias y grupos"
        description="Selector de carrera, tabla responsiva y agenda unificada con código de colores."
      />

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-base">Carrera activa</CardTitle>
          <Select
            value={selectedCareerId ?? "all"}
            onValueChange={(v) => setSelectedCareerId(v === "all" ? null : v)}
          >
            <SelectTrigger className="w-full sm:w-72" aria-label="Seleccionar carrera">
              <SelectValue placeholder="Todas las carreras" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas las carreras</SelectItem>
              {mockCareers.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3" scope="col">
                    Materia
                  </th>
                  <th className="px-4 py-3" scope="col">
                    Grupo
                  </th>
                  <th className="px-4 py-3" scope="col">
                    Semestre
                  </th>
                  <th className="px-4 py-3" scope="col">
                    Alumnos
                  </th>
                  <th className="px-4 py-3" scope="col">
                    Promedio
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredGroups.map((group) => (
                    <tr key={group.id} className="border-t border-border hover:bg-muted/30">
                      <td className="px-4 py-3 font-medium">{group.subject}</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline">{group.group}</Badge>
                      </td>
                      <td className="px-4 py-3">{group.semester}</td>
                      <td className="px-4 py-3">{group.students}</td>
                      <td className="px-4 py-3">{group.avgGrade.toFixed(1)}</td>
                    </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Rendimiento por grupo</CardTitle>
          </CardHeader>
          <CardContent className="h-56">
            <BarChart
              className="h-56"
              data={mockGroupPerformance}
              index="grupo"
              categories={["promedio"]}
              colors={["emerald"]}
              yAxisWidth={48}
              maxValue={10}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Agenda unificada
              {selectedCareer && (
                <span
                  className="ml-2 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: selectedCareer.color }}
                  aria-hidden
                />
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2 text-center text-xs">
              {weekDays.map((d) => (
                <div key={d} className="font-medium text-muted-foreground">
                  {d}
                </div>
              ))}
              {weekDays.map((_, dayIndex) => (
                <div
                  key={`col-${dayIndex}`}
                  className="min-h-[80px] rounded-lg border border-dashed border-border p-2"
                >
                  {scheduleSlots
                    .filter((s) => s.day === dayIndex)
                    .map((slot) => {
                      const career = mockCareers.find((c) => c.id === slot.careerId);
                      return (
                        <div
                          key={`${slot.hour}-${slot.label}`}
                          className="mb-1 rounded-md px-1 py-1 text-[10px] text-white"
                          style={{ backgroundColor: career?.color ?? "#64748b" }}
                        >
                          {slot.hour}
                          <br />
                          {slot.label}
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}
