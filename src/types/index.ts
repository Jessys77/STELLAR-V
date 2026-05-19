export type UserRole = "estudiante" | "profesor" | "computacion" | "aspirante";

export type ThemeMode = "light" | "dark" | "system";

export type CourseStatus = "aprobada" | "reprobada" | "cursando" | "pendiente";

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  matricula?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  semester: number;
  grade?: number;
  status: CourseStatus;
  /** Indica si la recomendación/plan fue generado por IA */
  aiSuggested?: boolean;
}

export interface CardexSummary {
  totalCredits: number;
  completedCredits: number;
  gpa: number;
  semesters: SemesterBlock[];
}

export interface SemesterBlock {
  number: number;
  label: string;
  courses: Course[];
}

export interface Career {
  id: string;
  name: string;
  color: string;
}

export interface TeacherGroup {
  id: string;
  careerId: string;
  subject: string;
  group: string;
  semester: string;
  students: number;
  avgGrade: number;
}

export interface MigrationStep {
  id: number;
  title: string;
  description: string;
}

export interface FieldMapping {
  source: string;
  target: string;
  confidence: number;
  aiMapped?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  aiGenerated?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface AspiranteDocument {
  id: string;
  name: string;
  required: boolean;
  uploaded: boolean;
  aiVerified?: boolean;
}
